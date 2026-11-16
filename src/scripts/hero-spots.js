// Hero islands: once the brand film holds on its last frame, each island becomes a hotspot.
// Hover / focus → the rest of the scene dims (gently breathing) so the island stands out, and its pin shows a label.
// Click / Enter → the stage zooms onto the island and a card slides in (beside it on desktop, as a bottom
// sheet on small screens). Esc, ×, clicking elsewhere or scrolling away closes it.
// Shapes are traced on the 2752×1536 island artwork (public/media/hero-islands-*): redraw them if it changes.
import { reduceMotion } from "./site.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const VIEW_W = 2752;
const VIEW_H = 1536;

// DUMMY CONTENT: placeholder copy until the real island content is written.
const ISLANDS = [
  {
    id: "dubai",
    label: "Dubai",
    pin: [456, 783],
    points: "60,860 129,740 206,550 275,464 353,430 392,306 430,430 516,516 568,516 679,447 722,516 774,585 894,654 963,722 1015,791 998,894 946,963 808,972 722,998 482,998 206,963 69,912",
    eyebrow: "Operations hub · UAE",
    title: "Nereus Subsea Dubai",
    text: "Placeholder copy: a short introduction to the Dubai team, the ports it covers across the Gulf and how quickly divers can be on site.",
    facts: ["Diver teams on call 24/7", "Hull cleaning, inspection & repair", "Port coverage: to be confirmed"],
  },
  {
    id: "singapore",
    label: "Singapore",
    pin: [2030, 679],
    points: "1677,774 1711,654 1823,568 1901,430 2030,413 2236,399 2511,404 2528,516 2649,550 2700,688 2692,765 2580,791 2408,808 2150,808 1909,817 1806,834 1703,808",
    eyebrow: "Asia Pacific operations hub",
    title: "Nereus Subsea Singapore",
    text: "Placeholder copy: what the Singapore branch handles for vessels calling across Asia Pacific, and the services it runs from the island.",
    facts: ["Anchorage & berth operations", "Class-approved inspections", "Port coverage: to be confirmed"],
  },
  {
    id: "greece",
    label: "Greece & Europe",
    tagLeft: true,
    pin: [2477, 1307],
    points: "2064,1536 2090,1445 2219,1324 2288,1204 2683,1187 2752,1238 2752,1536",
    eyebrow: "Global commercial & communication",
    title: "Nereus Subsea Greece",
    text: "Placeholder copy: the Greek office's role as the commercial and communication centre for owners and managers across Europe.",
    facts: ["Commercial & client desk", "European coordination", "Details to be confirmed"],
  },
  {
    id: "hq",
    label: "Global network",
    pin: [1402, 886],
    points: "774,1204 894,1101 1049,1032 1101,963 1170,774 1170,688 1273,619 1445,602 1582,636 1703,722 1720,860 1720,963 1772,1032 1892,1101 2012,1187 2047,1273 1892,1359 1634,1385 1376,1393 1101,1385 877,1342",
    eyebrow: "A BCM Group company",
    title: "One network, three hubs",
    text: "Placeholder copy: how the Dubai, Singapore and Greece branches work as one team, so a vessel gets the same standard of service in any port.",
    facts: ["Three regional hubs", "One point of contact", "Figures to be confirmed"],
  },
];

const el = (tag, attrs = {}, parent) => {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.append(node);
  return node;
};

export function initHeroSpots(hero) {
  const stage = hero.querySelector("#heroStage");
  const svg = hero.querySelector("#heroSpots");
  const card = hero.querySelector("#heroCard");
  const cardTitle = card.querySelector(".spot-card__title");
  let settled = false;
  let openId = null;
  let openScrollY = 0;

  /* ---------- Build the SVG: glow filter, dimming mask, one hotspot per island ---------- */
  const defs = el("defs", {}, svg);
  // Feathers the cut-out so the focused island fades into the dimmed scene instead of having a hard edge.
  const feather = el("filter", { id: "spotFeather", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "26" }, feather);

  // The dim layer covers the whole frame except the focused island (its black twin in the mask).
  const mask = el("mask", { id: "spotDimMask", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: VIEW_W, height: VIEW_H }, defs);
  el("rect", { width: VIEW_W, height: VIEW_H, fill: "#fff" }, mask);
  ISLANDS.forEach((i) =>
    el("polygon", { class: "spot-hole", "data-id": i.id, points: i.points, fill: "#000", filter: "url(#spotFeather)" }, mask),
  );
  el("rect", { class: "spot-dim", width: VIEW_W, height: VIEW_H, mask: "url(#spotDimMask)" }, svg);

  const spots = ISLANDS.map((island) => {
    const g = el(
      "g",
      {
        class: "spot",
        "data-id": island.id,
        role: "button",
        tabindex: "0",
        "aria-label": `${island.title}: show details`,
        "aria-expanded": "false",
        "aria-controls": "heroCard",
      },
      svg,
    );
    const shape = el("polygon", { class: "spot__shape", points: island.points }, g);

    // Pin: counter-scaled in resize() so it stays the same size on screen at any viewport width.
    const pin = el("g", { class: "spot__pin" }, g);
    el("circle", { class: "spot__pulse", r: 16 }, pin);
    el("circle", { class: "spot__dot", r: 6 }, pin);
    const tag = el("g", { class: "spot__tag" }, pin);
    const text = `${island.label} · Explore`;
    const w = Math.round(text.length * 7.4 + 28);
    const x = island.tagLeft ? -22 - w : 22;
    el("rect", { x, y: -15, width: w, height: 30, rx: 15 }, tag);
    el("text", { x: x + w / 2, y: 5, "text-anchor": "middle" }, tag).textContent = text;

    return { island, g, shape, pin };
  });

  /* ---------- Geometry: viewBox → stage pixels (matches the image's cover crop, anchored top-centre) ---------- */
  const fit = () => {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const k = Math.max(W / VIEW_W, H / VIEW_H);
    return { W, H, k, offX: (W - VIEW_W * k) / 2 };
  };

  const resize = () => {
    const { k } = fit();
    const pinScale = Math.min(6, 1 / k);
    spots.forEach(({ island, pin }) =>
      pin.setAttribute("transform", `translate(${island.pin[0]} ${island.pin[1]}) scale(${pinScale})`),
    );
    if (openId) zoomTo(spots.find((s) => s.island.id === openId));
  };

  const small = () => window.matchMedia("(max-width: 900px)").matches;

  function zoomTo(spot) {
    const { W, H, k, offX } = fit();
    const box = spot.shape.getBBox();
    const bw = box.width * k;
    const bh = box.height * k;
    const cx = box.x * k + offX + bw / 2;
    const cy = box.y * k + bh / 2;
    let targetX = W / 2;
    let room = W;
    if (!small()) {
      // Leave the card's side of the frame free: the island settles in the remaining space.
      const cardSpace = card.offsetWidth + 2 * Math.max(24, W * 0.04);
      room = W - cardSpace;
      targetX = card.classList.contains("is-left") ? cardSpace + room / 2 : room / 2;
    }
    const s = Math.min(2, Math.max(1.12, Math.min((room * 0.8) / bw, (H * 0.78) / bh)));
    // Clamp so the zoomed image always covers the frame (no empty edges).
    const tx = Math.min(0, Math.max(W - W * s, targetX - cx * s));
    const ty = Math.min(0, Math.max(H - H * s, H / 2 - cy * s));
    stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
  }

  /* ---------- Focus (hover) and open (click) states ---------- */
  const setFocus = (id) => {
    if (id) svg.dataset.focus = id;
    else delete svg.dataset.focus;
    svg.querySelectorAll(".spot-hole").forEach((h) => h.classList.toggle("is-on", h.dataset.id === id));
  };

  function fillCard({ eyebrow, title, text, facts }) {
    card.querySelector(".spot-card__eyebrow").textContent = eyebrow;
    cardTitle.textContent = title;
    card.querySelector(".spot-card__text").textContent = text;
    card.querySelector(".spot-card__facts").replaceChildren(
      ...facts.map((f) => Object.assign(document.createElement("li"), { textContent: f })),
    );
  }

  function open(spot, { viaKeyboard = false } = {}) {
    openId = spot.island.id;
    openScrollY = window.scrollY;
    fillCard(spot.island);
    const { k, offX, W } = fit();
    const box = spot.shape.getBBox();
    // Card goes on the side away from the island.
    card.classList.toggle("is-left", (box.x + box.width / 2) * k + offX > W / 2);
    spots.forEach((s) => {
      const on = s === spot;
      s.g.classList.toggle("is-open", on);
      s.g.setAttribute("aria-expanded", String(on));
    });
    hero.classList.add("has-spot-open");
    svg.dataset.open = openId;
    setFocus(openId);
    card.classList.add("is-open");
    zoomTo(spot);
    if (viaKeyboard) setTimeout(() => card.focus({ preventScroll: true }), reduceMotion ? 0 : 400);
  }

  function close({ returnFocus = false } = {}) {
    if (!openId) return;
    const spot = spots.find((s) => s.island.id === openId);
    openId = null;
    spots.forEach((s) => {
      s.g.classList.remove("is-open");
      s.g.setAttribute("aria-expanded", "false");
    });
    hero.classList.remove("has-spot-open");
    delete svg.dataset.open;
    setFocus(null);
    card.classList.remove("is-open");
    stage.style.transform = "";
    if (returnFocus) spot.g.focus({ preventScroll: true });
  }

  spots.forEach((spot) => {
    const { g, island } = spot;
    g.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !openId) setFocus(island.id);
    });
    g.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse" && !openId) setFocus(null);
    });
    g.addEventListener("focus", () => !openId && setFocus(island.id));
    g.addEventListener("blur", () => !openId && setFocus(null));
    g.addEventListener("click", () => (openId === island.id ? close() : open(spot)));
    g.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      if (openId === island.id) close();
      else open(spot, { viaKeyboard: true });
    });
  });

  card.querySelector(".spot-card__close").addEventListener("click", () => close({ returnFocus: true }));
  card.querySelector(".spot-card__link").addEventListener("click", () => close());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openId) close({ returnFocus: card.contains(document.activeElement) });
  });
  document.addEventListener("click", (e) => {
    if (openId && !card.contains(e.target) && !e.target.closest?.(".spot")) close();
  });
  window.addEventListener(
    "scroll",
    () => {
      if (openId && Math.abs(window.scrollY - openScrollY) > 80) close();
    },
    { passive: true },
  );
  window.addEventListener("resize", resize);
  resize();

  return {
    // Called when the film holds its last frame: the islands only line up with the still, so the hotspots
    // stay off while it plays.
    settle() {
      if (settled) return;
      settled = true;
      resize();
      hero.classList.add("is-settled");
    },
  };
}
