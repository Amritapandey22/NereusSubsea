import { PORTS, CORE_SERVICES } from "./data/ports.js";
import { WORLD_PATH } from "./data/world-path.js";
import { createMapStage, el } from "./map-stage.js";

// Equirectangular 1000x500 projection; the view crops polar regions.
const VB = { x: 150, y: 50, w: 800, h: 340 };
const PLANE_W = 2400;
const PLANE_H = (PLANE_W * VB.h) / VB.w;
const HUBS = {
  UAE: { lat: 25.12, lon: 56.33, label: "Fujairah office", city: "Fujairah, UAE", region: "Middle East", flag: "ae" },
  Singapore: { lat: 1.26, lon: 103.82, label: "Singapore office", city: "Singapore", region: "Asia", flag: "sg" },
  Greece: { lat: 37.94, lon: 23.64, label: "Athens office", city: "Athens, Greece", region: "Europe", flag: "gr" },
};
const NEAR_REGIONS = /Middle East|Southeast Asia|Mediterranean|Red Sea/;
const START = PORTS.findIndex((p) => p.name === "UAE");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const svgPoint = ({ lat, lon }) => ({ x: ((lon + 180) / 360) * 1000, y: ((90 - lat) / 180) * 500 });
const planePoint = (ll) => {
  const p = svgPoint(ll);
  return { x: ((p.x - VB.x) / VB.w) * PLANE_W, y: ((p.y - VB.y) / VB.h) * PLANE_H };
};

// Singapore-office ports share one mobilisation window, set by each port's permits.
const SG_MOBILISATION = "24 hrs – 3 days, subject to each port's permits";

const mobilisation = (p) =>
  p.office === "Singapore" ? SG_MOBILISATION : p.name === p.office ? "Same day" : NEAR_REGIONS.test(p.region) ? "Within 24 h" : "48–72 h";

// Ports served from the Greece office are covered through Nereus's worldwide coordination; they get this text and
// the enquiry button (#portCta) instead of the mobilisation summary.
const GLOBAL_COORDINATION =
  "Nereus Subsea supports its clients with Worldwide Underwater Consulting & Coordination services via its vetted providers network.";
const coordinated = (p) => p.office === "Greece";

// ROV services are offered from Singapore only: ROV survey and ROV cleaning there, neither elsewhere.
const services = (p) => [
  ...CORE_SERVICES.filter((s) => s !== "ROV survey" || p.office === "Singapore"),
  ...(p.office === "Singapore" ? ["ROV cleaning"] : []),
  ...(p.agency ? ["Ship agency"] : []),
];

const summary = (p) =>
  coordinated(p)
    ? GLOBAL_COORDINATION
    : p.name === p.office
    ? `Home port of our ${p.office} office — diver teams and equipment are based here, on call 24/7.`
    : p.office === "Singapore"
    ? `Served from our Singapore office — diver teams mobilise to ${p.port} in 24 hours to 3 days, subject to each port's permits.`
    : `Served from our ${p.office} office — diver teams typically mobilise to ${p.port} ${mobilisation(p) === "Within 24 h" ? "within 24 hours" : "in 48–72 hours"}.`;

export function initPorts(root) {
  const $ = (id) => root.querySelector(`#${id}`);
  const plane = $("portsPlane");
  const listHost = $("portsList");
  const route = $("portsRoute");
  const flow = $("portsRouteFlow");
  const detail = $("portCard");
  let active = -1;

  /* ---------- Map plane (tilt, pins and camera: map-stage.js) ---------- */
  const map = createMapStage({ root, width: PLANE_W, height: PLANE_H });
  const { marker } = map;
  const svg = plane.querySelector("svg");
  svg.setAttribute("viewBox", `${VB.x} ${VB.y} ${VB.w} ${VB.h}`);
  svg.querySelector(".ports__land").setAttribute("d", WORLD_PATH);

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
    flag.src = `/assets/shared/flags/${p.flag}.webp`;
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
    $("portFlag").src = `/assets/shared/flags/${p.flag}.webp`;
    $("portPrimary").textContent = p.port;
    $("portMob").textContent = mobilisation(p);
    $("portText").textContent = summary(p);
    $("portCta").hidden = !coordinated(p);
    $("portIndex").textContent = String(active + 1).padStart(2, "0");
    $("portServices").replaceChildren(
      ...services(p).map((s) => el("li", null, s)),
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
    $("portFlag").src = `/assets/shared/flags/${h.flag}.webp`;
    $("portFactA").textContent = "Office";
    $("portPrimary").textContent = h.city;
    $("portFactB").textContent = "Region";
    $("portMob").textContent = h.region;
    $("portText").textContent = `Diver teams from our ${name} office cover these ports:`;
    $("portCta").hidden = true;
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
    map.focus(HUBS[name]._pos);
    if (reduceMotion) {
      fillOffice(name);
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
    map.focus(p._pos, first);
    if (first || reduceMotion) {
      fill(p);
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

  window.addEventListener("resize", placeList);

  select(START);
  placeList();
}
