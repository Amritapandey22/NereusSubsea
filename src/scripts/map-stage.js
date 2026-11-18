// Tilted map stage shared by the homepage ports map (ports.js) and the UAE ports map (uae-map.js): a plane (SVG land
// over a sea grid) tilted in perspective, upright pins projected onto it every frame, and a live camera that drifts,
// follows the pointer, unfolds as the section scrolls in and glides to the chosen place. Markup and styles: the
// .ports__map / .ports__plane / .ports__pins / .ports__ground / .mpin blocks in styles.css.

// Must match .ports__map perspective / perspective-origin in styles.css.
const PERSPECTIVE = { d: 1150, x: 0.5, y: 0.35 };
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const narrow = () => window.matchMedia("(max-width: 900px)").matches;

export const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * root: the section (gets .is-ready, and .is-inview once seen). width/height: the plane's size in px; positions given
 * to marker() and focus() are in plane px. zoom: camera scale on wide and narrow screens, and where the scroll-in
 * unfold starts from.
 */
export function createMapStage({ root, width, height, zoom = { wide: 0.98, narrow: 0.78, from: 0.58 } }) {
  const stage = root.querySelector(".ports__map");
  const plane = root.querySelector(".ports__plane");
  const pinsLayer = root.querySelector(".ports__pins");
  const groundLayer = root.querySelector(".ports__ground");
  plane.style.width = `${width}px`;
  plane.style.height = `${height}px`;

  // Each marker has two halves: a ground ring lying on the tilted plane, and an upright stand in a flat overlay,
  // placed every frame by projecting the anchor through the plane's transform. (Nesting the stands inside the 3D
  // plane made Chrome's layer sorting drop most of them.)
  const anchors = [];
  const marker = (pos, cls) => {
    const ground = el("span", `mpin__ground ${cls}`);
    ground.style.left = `${pos.x}px`;
    ground.style.top = `${pos.y}px`;
    ground.append(el("i"), el("i"), el("i")); // sonar rings, staggered in CSS
    groundLayer.append(ground);
    const node = el("div", `mpin ${cls}`);
    const stand = el("div", "mpin__stand");
    node.append(stand);
    pinsLayer.append(node);
    anchors.push({ pos, node });
    return { node, ground, stand };
  };

  /* ---------- Live camera: idle drift, pointer parallax, scroll-in unfold, glide between places ---------- */
  const cam = { fx: 0, fy: 0, tx: 0, ty: 0 };
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let size = { w: stage.clientWidth, h: stage.clientHeight };
  let last = 0;
  let raf = 0;
  let visible = false;

  const pose = (now, entrance) => {
    const t = now / 1000;
    const tiltX = narrow() ? 44 : 47;
    const s0 = narrow() ? zoom.narrow : zoom.wide;
    if (reduceMotion) return { ax: tiltX, az: -8, s: s0 };
    return {
      ax: lerp(14, tiltX, entrance) + Math.sin(t * 0.32) * 2.4 + pointer.y * 4,
      az: lerp(4, -8, entrance) + Math.sin(t * 0.21) * 3.2 + pointer.x * 5,
      s: lerp(zoom.from, s0, entrance) * (1 + Math.sin(t * 0.27) * 0.015),
    };
  };

  function render(now = performance.now()) {
    const r = root.getBoundingClientRect();
    const vh = window.innerHeight;
    const entrance = reduceMotion ? 1 : easeOut(clamp((vh - r.top) / (vh * 0.95)));
    const { ax, az, s } = pose(now, entrance);
    const focusY = narrow() ? 0.58 : 0.52;
    const transform =
      `translate3d(${size.w * 0.5}px, ${size.h * focusY}px, 0) rotateX(${ax}deg) rotateZ(${az}deg) ` +
      `scale(${s}) translate3d(${-cam.fx}px, ${-cam.fy}px, 0)`;
    plane.style.transform = transform;

    // Same projection the browser applies: plane transform, then the stage's perspective about its origin.
    const m = new DOMMatrix(transform);
    const ox = size.w * PERSPECTIVE.x;
    const oy = size.h * PERSPECTIVE.y;
    for (const { pos, node } of anchors) {
      const p = m.transformPoint(new DOMPoint(pos.x, pos.y, 0, 1));
      const k = PERSPECTIVE.d / (PERSPECTIVE.d - p.z);
      if (!(k > 0 && k < 4)) {
        node.style.visibility = "hidden";
        continue;
      }
      const x = ox + (p.x - ox) * k;
      const y = oy + (p.y - oy) * k;
      node.style.visibility = "";
      node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${clamp(k, 0.6, 1.25).toFixed(3)})`;
      node.style.zIndex = String(Math.round(y));
    }
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    const k = 1 - Math.exp(-dt * 2.4);
    cam.fx += (cam.tx - cam.fx) * k;
    cam.fy += (cam.ty - cam.fy) * k;
    const kp = 1 - Math.exp(-dt * 3);
    pointer.x += (pointer.tx - pointer.x) * kp;
    pointer.y += (pointer.ty - pointer.y) * kp;
    render(now);
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  }

  const run = () => {
    if (reduceMotion || raf || !visible || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  stage.addEventListener("pointerleave", () => {
    pointer.tx = 0;
    pointer.ty = 0;
  });
  window.addEventListener("resize", () => {
    size = { w: stage.clientWidth, h: stage.clientHeight };
    render();
  });
  document.addEventListener("visibilitychange", run);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.classList.toggle("is-inview", visible || root.classList.contains("is-inview"));
    run();
  }).observe(root);

  root.classList.add("is-ready");

  return {
    marker,
    render,
    /** Glide the camera to a plane position; `jump` (or reduced motion) moves it there at once. */
    focus(pos, jump = false) {
      cam.tx = pos.x;
      cam.ty = pos.y;
      if (jump || reduceMotion) {
        cam.fx = cam.tx;
        cam.fy = cam.ty;
        render();
      }
    },
  };
}
