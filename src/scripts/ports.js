import { PORTS, CORE_SERVICES } from "./data/ports.js";
import { WORLD_PATH } from "./data/world-path.js";

// Equirectangular 1000x500 projection; the view crops polar regions.
const VB = { x: 150, y: 50, w: 800, h: 340 };
const PLANE_W = 2400;
const PLANE_H = (PLANE_W * VB.h) / VB.w;
const HUBS = {
  UAE: { lat: 25.12, lon: 56.33, label: "Fujairah office", city: "Fujairah, UAE", region: "Middle East", flag: "ae" },
  Singapore: { lat: 1.26, lon: 103.82, label: "Singapore office", city: "Singapore", region: "Asia", flag: "sg" },
  Greece: { lat: 37.94, lon: 23.64, label: "Athens office", city: "Athens, Greece", region: "Europe", flag: "gr" },
};
// Must match .ports__map perspective / perspective-origin in styles.css.
const PERSPECTIVE = { d: 1150, x: 0.5, y: 0.35 };
const NEAR_REGIONS = /Middle East|Southeast Asia|Mediterranean|Red Sea/;
const START = PORTS.findIndex((p) => p.name === "UAE");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => window.matchMedia("(max-width: 900px)").matches;

const svgPoint = ({ lat, lon }) => ({ x: ((lon + 180) / 360) * 1000, y: ((90 - lat) / 180) * 500 });
const planePoint = (ll) => {
  const p = svgPoint(ll);
  return { x: ((p.x - VB.x) / VB.w) * PLANE_W, y: ((p.y - VB.y) / VB.h) * PLANE_H };
};

const mobilisation = (p) =>
  p.name === p.office ? "Same day" : NEAR_REGIONS.test(p.region) ? "Within 24 h" : "48–72 h";

const summary = (p) =>
  p.name === p.office
    ? `Home port of our ${p.office} office — diver teams and equipment are based here, on call 24/7.`
    : `Served from our ${p.office} office — diver teams typically mobilise to ${p.port} ${mobilisation(p) === "Within 24 h" ? "within 24 hours" : "in 48–72 hours"}.`;

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - (1 - t) ** 3;

export function initPorts(root) {
  const $ = (id) => root.querySelector(`#${id}`);
  const stage = root.querySelector(".ports__map");
  const plane = $("portsPlane");
  const pinsLayer = $("portsPins");
  const groundLayer = $("portsGround");
  const listHost = $("portsList");
  const route = $("portsRoute");
  const flow = $("portsRouteFlow");
  const detail = $("portCard");
  let active = -1;

  /* ---------- Map plane ---------- */
  plane.style.width = `${PLANE_W}px`;
  plane.style.height = `${PLANE_H}px`;
  const svg = plane.querySelector("svg");
  svg.setAttribute("viewBox", `${VB.x} ${VB.y} ${VB.w} ${VB.h}`);
  svg.querySelector(".ports__land").setAttribute("d", WORLD_PATH);

  // Each marker has two halves: a ground ring lying on the tilted plane, and an upright stand in a flat
  // overlay, placed every frame by projecting the anchor through the plane's transform. (Nesting the
  // stands inside the 3D plane made Chrome's layer sorting drop most of them.)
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

  const hubs = Object.fromEntries(
    Object.entries(HUBS).map(([name, h]) => {
      h._pos = planePoint(h);
      const { node, ground, stand } = marker(h._pos, "mpin--hub");
      stand.append(el("span", "mpin__stem"), el("span", "mpin__hub"), el("span", "mpin__label", h.label));
      return [name, { node, ground }];
    }),
  );

  const pins = PORTS.map((p, i) => {
    p._pos = planePoint(p);
    const { node, ground, stand } = marker(p._pos, "mpin--port");
    node.style.setProperty("--d", `${(i % 12) * 60}ms`);
    const head = el("button", "mpin__head");
    head.type = "button";
    head.tabIndex = -1;
    const flag = el("img");
    flag.src = `/media/flags/${p.flag}.webp`;
    flag.alt = "";
    flag.width = 28;
    flag.height = 28;
    flag.loading = "lazy";
    flag.decoding = "async";
    head.append(flag);
    head.addEventListener("click", () => select(i));
    const card = el("span", "mpin__card");
    card.append(el("b", null, p.name), el("span", null, p.region));
    stand.append(card, el("span", "mpin__stem"), head, el("span", "mpin__label", p.name));
    return { node, ground };
  });

  /* ---------- Serif place list (roving focus, arrow keys) ---------- */
  const track = el("ol", "ports__track");
  const items = PORTS.map((p, i) => {
    const li = el("li");
    const b = el("button", "ports__item", p.name);
    b.type = "button";
    b.tabIndex = -1;
    b.addEventListener("click", () => select(i));
    li.append(b);
    track.append(li);
    return b;
  });
  listHost.append(track);
  listHost.addEventListener("keydown", (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      step(keys[e.key], true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      select(e.key === "Home" ? 0 : PORTS.length - 1, true);
    }
  });

  // The track is positioned by transform; focus or scroll-into-view can also scroll the clipped host,
  // which would double the offset and leave the list blank, so the host is pinned at scrollTop 0.
  listHost.addEventListener("scroll", () => (listHost.scrollTop = 0));
  let rowH = 0;
  const placeList = () => {
    rowH = items[0].parentElement.offsetHeight;
    listHost.scrollTop = 0;
    track.style.transform = `translateY(${-Math.max(0, active - 1) * rowH}px)`;
  };

  /* ---------- Route from the serving office ---------- */
  function drawRoute(p) {
    const hub = HUBS[p.office];
    const sameSite = p.name === p.office || !hub;
    root.classList.toggle("has-route", !sameSite);
    if (sameSite) return;
    const a = svgPoint(hub);
    const b = svgPoint(p);
    // Bow the arc north (toward the far side of the tilted plane) so it reads as a route, not a straight cut.
    const bend = Math.min(55, Math.hypot(b.x - a.x, b.y - a.y) * 0.3);
    const d = `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - bend} ${b.x} ${b.y}`;
    route.setAttribute("d", d);
    flow.setAttribute("d", d);
    if (!reduceMotion) {
      route.classList.remove("is-drawing");
      void route.getBoundingClientRect();
      route.classList.add("is-drawing");
    }
  }

  /* ---------- Detail block ---------- */
  function fill(p) {
    $("portFactA").textContent = "Primary port";
    $("portFactB").textContent = "Mobilisation";
    $("portName").textContent = p.name;
    $("mapPortName").textContent = p.name;
    $("portFlag").src = `/media/flags/${p.flag}.webp`;
    $("portPrimary").textContent = p.port;
    $("portMob").textContent = mobilisation(p);
    $("portText").textContent = summary(p);
    $("portIndex").textContent = String(active + 1).padStart(2, "0");
    $("portServices").replaceChildren(
      ...[...CORE_SERVICES, ...(p.agency ? ["Ship agency"] : [])].map((s) => el("li", null, s)),
    );
  }

  /* ---------- Offices: fly to the office and show the ports it serves ---------- */
  const officeButtons = [...root.querySelectorAll("[data-office]")];
  let office = null;

  function fillOffice(name) {
    const h = HUBS[name];
    const served = PORTS.filter((p) => p.office === name);
    $("portName").textContent = `${name} office · ${h.region}`;
    $("mapPortName").textContent = `${name} office`;
    $("portFlag").src = `/media/flags/${h.flag}.webp`;
    $("portFactA").textContent = "Office";
    $("portPrimary").textContent = h.city;
    $("portFactB").textContent = "Ports served";
    $("portMob").textContent = String(served.length);
    $("portText").textContent = `Diver teams from our ${name} office cover these ports:`;
    $("portServices").replaceChildren(...served.map((p) => el("li", null, p.name)));
  }

  function setOffice(name) {
    office = name;
    root.classList.toggle("is-office", !!name);
    officeButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.office === name)));
    Object.entries(hubs).forEach(([n, hub]) => {
      hub.node.classList.toggle("is-active", n === name);
      hub.ground.classList.toggle("is-active", n === name);
    });
    // Ports served by other offices step back; the chosen office's ports stay lit.
    pins.forEach((pin, j) => {
      const dim = !!name && PORTS[j].office !== name;
      pin.node.classList.toggle("is-dim", dim);
      pin.ground.classList.toggle("is-dim", dim);
    });
  }

  function selectOffice(name) {
    if (name === office) return;
    setOffice(name);
    pins.forEach((pin) => {
      pin.node.classList.remove("is-active");
      pin.ground.classList.remove("is-active");
    });
    items.forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-pressed", "false");
    });
    root.classList.remove("has-route");
    const pos = HUBS[name]._pos;
    cam.tx = pos.x;
    cam.ty = pos.y;
    if (reduceMotion) {
      cam.fx = cam.tx;
      cam.fy = cam.ty;
      fillOffice(name);
      render();
      return;
    }
    detail.classList.add("is-changing");
    setTimeout(() => {
      fillOffice(name);
      detail.classList.remove("is-changing");
    }, 260);
  }
  officeButtons.forEach((b) => b.addEventListener("click", () => selectOffice(b.dataset.office)));

  function select(i, focusItem = false) {
    if (i === active && !office) return;
    if (office) setOffice(null);
    const first = active < 0;
    active = i;
    const p = PORTS[i];
    pins.forEach((pin, j) => {
      pin.node.classList.toggle("is-active", j === i);
      pin.ground.classList.toggle("is-active", j === i);
    });
    items.forEach((b, j) => {
      b.classList.toggle("is-active", j === i);
      b.setAttribute("aria-pressed", String(j === i));
      b.tabIndex = j === i ? 0 : -1;
    });
    if (focusItem) items[i].focus({ preventScroll: true });
    placeList();
    drawRoute(p);
    cam.tx = p._pos.x;
    cam.ty = p._pos.y;
    if (first || reduceMotion) {
      cam.fx = cam.tx;
      cam.fy = cam.ty;
      fill(p);
      render();
      return;
    }
    detail.classList.add("is-changing");
    setTimeout(() => {
      fill(p);
      detail.classList.remove("is-changing");
    }, 260);
  }

  const step = (d, focusItem = false) => select((active + d + PORTS.length) % PORTS.length, focusItem);
  $("portPrev").addEventListener("click", () => step(-1));
  $("portNext").addEventListener("click", () => step(1));
  $("mapPrev").addEventListener("click", () => step(-1));
  $("mapNext").addEventListener("click", () => step(1));

  /* ---------- Live camera: idle drift, pointer parallax, scroll-in unfold, glide between ports ---------- */
  const cam = { fx: 0, fy: 0, tx: 0, ty: 0 };
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let size = { w: 0, h: 0 };
  let last = 0;
  let raf = 0;
  let visible = false;

  const pose = (now, entrance) => {
    const t = now / 1000;
    const tiltX = narrow() ? 44 : 47;
    const zoom = narrow() ? 0.78 : 0.98;
    if (reduceMotion) return { ax: tiltX, az: -8, s: zoom };
    return {
      ax: lerp(14, tiltX, entrance) + Math.sin(t * 0.32) * 2.4 + pointer.y * 4,
      az: lerp(4, -8, entrance) + Math.sin(t * 0.21) * 3.2 + pointer.x * 5,
      s: lerp(0.58, zoom, entrance) * (1 + Math.sin(t * 0.27) * 0.015),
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

  const measure = () => {
    size = { w: stage.clientWidth, h: stage.clientHeight };
    placeList();
    render();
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
  window.addEventListener("resize", measure);
  document.addEventListener("visibilitychange", run);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.classList.toggle("is-inview", visible || root.classList.contains("is-inview"));
    run();
  }).observe(root);

  root.classList.add("is-ready");
  size = { w: stage.clientWidth, h: stage.clientHeight };
  select(START);
  measure();
}
