// Water surface: a thin, glossy layer of water over an element (the homepage Services stage), stirred only where
// the caller drops into it (home.js: the service buttons as the cursor reaches and moves over them). The water is
// drawn as light only (specular highlights with a faint aqua fringe, and darker shading on the slopes facing away
// from the light), so the content beneath stays sharp, and it is heavily damped, so each ripple stays small around
// where it began and dies away quickly.
//
// The ripples are a height field on a small grid, stepped on the CPU each frame (the classic two-buffer wave
// equation, damped), then drawn by a WebGL2 fragment shader that reads the field as a smooth texture and lights its
// normals. Nothing runs while the water is still. Returns null where WebGL2 is unavailable.

const COLS = 200; // grid columns; rows follow the element's aspect

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uHeight;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  float hx = texture(uHeight, uv + vec2(uTexel.x, 0.0)).r - texture(uHeight, uv - vec2(uTexel.x, 0.0)).r;
  float hy = texture(uHeight, uv + vec2(0.0, uTexel.y)).r - texture(uHeight, uv - vec2(0.0, uTexel.y)).r;
  vec3 n = normalize(vec3(-hx * 7.0, hy * 7.0, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.55, 0.7));
  // Specular glint, tight and bright, with a slight aqua-to-white fringe across its edge.
  float spec = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 70.0);
  float rim = pow(max(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0), 18.0) - spec;
  // Slope shading relative to flat water: lit faces brighten a touch, faces turned away darken.
  float shade = dot(n, light) - light.z;
  vec3 col = vec3(0.0);
  float a = 0.0;
  col += vec3(0.92, 0.99, 1.0) * spec;
  a += spec * 0.95;
  col += vec3(0.45, 0.86, 1.0) * rim * 0.35;
  a += rim * 0.22;
  if (shade < 0.0) a += -shade * 0.55; // darker water: colour stays black, only alpha
  else { col += vec3(0.55, 0.9, 1.0) * shade * 0.4; a += shade * 0.18; }
  a = clamp(a, 0.0, 0.9);
  outColor = vec4(col, a); // premultiplied
}`;

/** host: the element the water covers. damping: how quickly ripples fade (lower = smaller, shorter-lived). */
export function createWaterSurface(host, { damping = 0.95 } = {}) {
  const canvas = document.createElement("canvas");
  canvas.className = "water-surface";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  host.append(canvas);

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    canvas.remove();
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const uTexel = gl.getUniformLocation(prog, "uTexel");
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let cols = COLS;
  let rows = 2;
  let cur = new Float32Array(0);
  let prev = new Float32Array(0);
  let rect = host.getBoundingClientRect();

  const resize = () => {
    rect = host.getBoundingClientRect();
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    cols = COLS;
    rows = Math.max(2, Math.round((COLS * rect.height) / Math.max(1, rect.width)));
    cur = new Float32Array(cols * rows);
    prev = new Float32Array(cols * rows);
    gl.uniform2f(uTexel, 1 / cols, 1 / rows);
  };
  resize();
  window.addEventListener("resize", resize);

  // Push the surface down in a soft disc around a point given in viewport pixels.
  const disturb = (clientX, clientY, radius, strength) => {
    const gx = ((clientX - rect.left) / rect.width) * cols;
    const gy = ((clientY - rect.top) / rect.height) * rows;
    const r = Math.max(1, radius);
    for (let y = Math.max(1, Math.floor(gy - r)); y < Math.min(rows - 1, Math.ceil(gy + r)); y++) {
      for (let x = Math.max(1, Math.floor(gx - r)); x < Math.min(cols - 1, Math.ceil(gx + r)); x++) {
        const d = Math.hypot(x - gx, y - gy) / r;
        if (d < 1) cur[y * cols + x] -= strength * (0.5 + 0.5 * Math.cos(Math.PI * d));
      }
    }
    wake();
  };

  const step = () => {
    let energy = 0;
    for (let y = 1; y < rows - 1; y++) {
      const o = y * cols;
      for (let x = 1; x < cols - 1; x++) {
        const i = o + x;
        const v = ((cur[i - 1] + cur[i + 1] + cur[i - cols] + cur[i + cols]) * 0.5 - prev[i]) * damping;
        prev[i] = v;
        energy += v < 0 ? -v : v;
      }
    }
    const t = cur;
    cur = prev;
    prev = t;
    return energy;
  };

  let raf = 0;
  const frame = () => {
    const energy = step();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, cols, rows, 0, gl.RED, gl.FLOAT, cur);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    // Still water: stop until the next disturbance.
    raf = energy > 0.02 * cols ? requestAnimationFrame(frame) : 0;
    if (!raf) {
      cur.fill(0);
      prev.fill(0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
  };
  function wake() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  return {
    /** A dip at a point in viewport pixels; radius is in grid cells (about 7px each on a wide screen). */
    drop(clientX, clientY, { radius = 2.5, strength = 0.5 } = {}) {
      rect = host.getBoundingClientRect();
      disturb(clientX, clientY, radius, strength);
    },
  };
}
