import { NEIGHBOURS, UAE } from "./data/uae-coast.js";
import { createMapStage, el } from "./map-stage.js";

// UAE PORTS MAP (/underwater-services-uae): the homepage map's tilted stage (map-stage.js) zoomed in on the UAE, its
// outline (with its borders and islands) lit and the neighbouring countries drawn faintly and labelled. Each port's
// pin carries the flag of the country it is in. The ports, their headings and their text are in the page's markup
// (UaePortsSections): choosing a port from the list, a pin or the arrows flies the camera there and shows that port's
// heading; its "Read more" (service.js) unfolds the full text.

// Map window and projection: equirectangular, with longitude shrunk by cos(latitude) so the coast keeps its shape.
const BOUNDS = { west: 51.0, east: 57.6, north: 27.2, south: 23.3 };
const KX = Math.cos((25.2 * Math.PI) / 180);
const PLANE_W = 2400;
const PX = PLANE_W / (BOUNDS.east - BOUNDS.west);
const PLANE_H = Math.round(((BOUNDS.north - BOUNDS.south) * PX) / KX);
const toPlane = (lon, lat) => ({ x: (lon - BOUNDS.west) * PX, y: ((BOUNDS.north - lat) * PX) / KX });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");

export function initUaeMap(root) {
  const map = createMapStage({
    root,
    width: PLANE_W,
    height: PLANE_H,
    // Far enough out that the whole country's outline is in view around the chosen port.
    zoom: { wide: 0.46, narrow: 0.36, from: 0.3 },
  });
  const svg = root.querySelector(".ports__svg");
  svg.setAttribute("viewBox", `0 0 ${PLANE_W} ${PLANE_H}`);
  const pathOf = (rings) =>
    rings
      .map(
        (ring) =>
          "M" +
          ring
            .map(([lon, lat]) => {
              const p = toPlane(lon, lat);
              return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
            })
            .join("L") +
          "Z",
      )
      .join("");
  svg.querySelector(".ports__land").setAttribute("d", pathOf(NEIGHBOURS.flatMap((c) => c.rings)));
  svg.querySelector(".ports__land--home").setAttribute("d", pathOf(UAE));
  const labels = svg.querySelector(".ports__countries");
  for (const { name, label } of NEIGHBOURS) {
    const p = toPlane(...label);
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", p.x.toFixed(1));
    text.setAttribute("y", p.y.toFixed(1));
    text.textContent = name.toUpperCase();
    labels.append(text);
  }

  const listHost = root.querySelector(".ports__list");
  const items = [...root.querySelectorAll(".ports__item")];
  const articles = [...root.querySelectorAll(".uae-port")];
  const detail = root.querySelector(".port-detail");
  const index = root.querySelector("[data-port-index]");
  const mapName = root.querySelector(".ports__mapname");
  const ports = items.map((b) => ({ name: b.textContent, pos: toPlane(Number(b.dataset.lon), Number(b.dataset.lat)) }));
  let active = -1;

  /* ---------- Pins: the country's flag on each head, a card with the port's name ---------- */
  const pins = ports.map((p, i) => {
    const { node, ground, stand } = map.marker(p.pos, "mpin--port");
    node.style.setProperty("--d", `${i * 70}ms`);
    const head = el("button", "mpin__head");
    head.type = "button";
    head.tabIndex = -1;
    const flag = el("img");
    flag.src = `/assets/shared/flags/${items[i].dataset.flag}.webp`;
    flag.alt = "";
    flag.width = 28;
    flag.height = 28;
    flag.decoding = "async";
    head.append(flag);
    head.addEventListener("click", () => select(i));
    const card = el("span", "mpin__card");
    card.append(el("b", null, p.name), el("span", null, items[i].dataset.country));
    stand.append(card, el("span", "mpin__stem"), head, el("span", "mpin__label", p.name));
    return { node, ground };
  });

  /* ---------- Place list (roving focus, arrow keys), as on the homepage ---------- */
  const track = listHost.querySelector(".ports__track");
  let rowH = 0;
  const placeList = () => {
    rowH = items[0].parentElement.offsetHeight;
    listHost.scrollTop = 0;
    track.style.transform = `translateY(${-Math.max(0, active - 1) * rowH}px)`;
  };
  // The track moves by transform; focus can also scroll the clipped host, which would double the offset.
  listHost.addEventListener("scroll", () => (listHost.scrollTop = 0));
  listHost.addEventListener("keydown", (e) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      step(keys[e.key], true);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      select(e.key === "Home" ? 0 : ports.length - 1, true);
    }
  });
  items.forEach((b, i) => b.addEventListener("click", () => select(i)));

  /* ---------- Detail: the chosen port's heading; its text stays folded until "Read more" ---------- */
  const fold = (article) => {
    const rm = article.querySelector("[data-readmore]");
    if (!rm || !rm.classList.contains("is-open")) return;
    rm.classList.remove("is-open");
    const toggle = rm.querySelector(".rm__toggle");
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".rm__label").textContent = "Read more";
    rm.querySelector(".rm__more").inert = true;
  };
  const show = (i) => {
    articles.forEach((a, j) => {
      if (j !== i) fold(a);
      a.hidden = j !== i;
    });
    mapName.textContent = ports[i].name;
    index.textContent = pad(i + 1);
  };

  function select(i, focusItem = false) {
    if (i === active) return;
    const first = active < 0;
    active = i;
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
    map.focus(ports[i].pos, first);
    if (first || reduceMotion) return show(i);
    detail.classList.add("is-changing");
    setTimeout(() => {
      show(i);
      detail.classList.remove("is-changing");
    }, 260);
  }

  const step = (d, focusItem = false) => select((active + d + ports.length) % ports.length, focusItem);
  root.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => step(Number(b.dataset.step))));
  window.addEventListener("resize", placeList);

  select(0);
  placeList();
}
