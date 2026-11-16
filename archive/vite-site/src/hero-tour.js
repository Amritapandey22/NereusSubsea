// Hero island tour: the film (public/media/hero-tour.mp4, 1280×720, 10 s) flies over the three hubs. At each hub
// it pauses and an "Explore" pin appears on the island; the film only carries on once the visitor has opened it:
//   pin click → the stage zooms onto the island and the hub card opens (beside it on desktop, bottom sheet on phones)
//   "Next", × or Esc → the card closes, the stage zooms back out and the film plays on to the next hub.
// After the closing overview the film loops back to the start and the tour repeats.
// Stop times and focus points are read off the film's frames: re-check them if the video changes.
import { reduceMotion } from "./site.js";

const VIDEO_W = 1280;
const VIDEO_H = 720;

// DUMMY CONTENT: placeholder copy until the real hub content is written.
// t = pause time (s); focus = island centre as a fraction of the video frame (x, y).
const STOPS = [
  {
    t: 3.0,
    focus: [0.6, 0.5],
    label: "UAE",
    eyebrow: "Operations hub · UAE",
    title: "Nereus Subsea UAE",
    text: "Placeholder copy: a short introduction to the UAE team, the ports it covers across the Gulf and how quickly divers can be on site.",
    facts: ["Diver teams on call 24/7", "Hull cleaning, inspection & repair", "Port coverage: to be confirmed"],
  },
  {
    t: 5.0,
    focus: [0.62, 0.55],
    label: "Singapore",
    eyebrow: "Asia Pacific operations hub",
    title: "Nereus Subsea Singapore",
    text: "Placeholder copy: what the Singapore branch handles for vessels calling across Asia Pacific, and the services it runs from the island.",
    facts: ["Anchorage & berth operations", "Class-approved inspections", "Port coverage: to be confirmed"],
  },
  {
    t: 6.8,
    focus: [0.27, 0.52],
    label: "Greece",
    eyebrow: "Global commercial & communication",
    title: "Nereus Subsea Greece",
    text: "Placeholder copy: the Greek office's role as the commercial and communication centre for owners and managers across Europe.",
    facts: ["Commercial & client desk", "European coordination", "Details to be confirmed"],
  },
];

export function initHeroTour(hero, video) {
  const stage = hero.querySelector("#heroStage");
  const pin = hero.querySelector("#tourPin");
  const pinLabel = pin.querySelector(".tour-pin__label");
  const card = hero.querySelector("#heroCard");
  const nextLabel = card.querySelector(".spot-card__next-label");

  let next = 0; // index of the next stop the film will pause on
  let state = "playing"; // "playing" | "waiting" (paused on a hub, pin shown) | "open" (card open, zoomed in)
  let visible = true;
  let openScrollY = 0;
  const stop = () => STOPS[Math.min(next, STOPS.length - 1)];

  /* ---------- Geometry: video frame → stage pixels (object-fit: cover, anchored top-centre) ---------- */
  const toStage = ([fx, fy]) => {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const k = Math.max(W / VIDEO_W, H / VIDEO_H);
    return { W, H, x: (W - VIDEO_W * k) / 2 + fx * VIDEO_W * k, y: fy * VIDEO_H * k };
  };
  const small = () => window.matchMedia("(max-width: 900px)").matches;

  const placePin = () => {
    const { W, x, y } = toStage(stop().focus);
    pin.classList.toggle("is-flip", x > W * 0.55);
    pin.style.left = `${x}px`;
    pin.style.top = `${y}px`;
  };

  function zoomIn() {
    const { W, H, x, y } = toStage(stop().focus);
    let targetX = W / 2;
    let targetY = H / 2;
    if (small()) targetY = H * 0.36; // keep the island above the bottom sheet
    else {
      const cardSpace = card.offsetWidth + 2 * Math.max(24, W * 0.04);
      const room = W - cardSpace;
      targetX = card.classList.contains("is-left") ? cardSpace + room / 2 : room / 2;
    }
    const s = small() ? 1.5 : 1.6;
    // Clamp so the zoomed frame always covers the stage (no empty edges).
    const tx = Math.min(0, Math.max(W - W * s, targetX - x * s));
    const ty = Math.min(0, Math.max(H - H * s, targetY - y * s));
    stage.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
  }

  /* ---------- Film: pause on each hub; loop after the overview ---------- */
  const play = () => {
    if (state === "playing" && visible && !document.hidden) video.play().catch(() => {});
  };

  function arrive() {
    video.pause();
    video.currentTime = stop().t; // land on the exact frame the focus point was read from
    state = "waiting";
    pinLabel.textContent = `Explore ${stop().label}`;
    pin.setAttribute("aria-label", `Explore ${stop().title}`);
    placePin();
    pin.hidden = false;
    requestAnimationFrame(() => pin.classList.add("is-on"));
  }

  // Watch the playhead every frame where supported (lands within a frame of the stop), else on timeupdate.
  const check = () => {
    if (state === "playing" && next < STOPS.length && video.currentTime >= STOPS[next].t) arrive();
  };
  if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) {
    const onFrame = () => {
      check();
      video.requestVideoFrameCallback(onFrame);
    };
    video.requestVideoFrameCallback(onFrame);
  } else video.addEventListener("timeupdate", check);

  video.addEventListener("ended", () => {
    next = 0;
    video.currentTime = 0;
    play();
  });

  /* ---------- Open / continue ---------- */
  function open() {
    if (state !== "waiting") return;
    state = "open";
    openScrollY = window.scrollY;
    const s = stop();
    card.querySelector(".spot-card__eyebrow").textContent = `${next + 1} / ${STOPS.length} · ${s.eyebrow}`;
    card.querySelector(".spot-card__title").textContent = s.title;
    card.querySelector(".spot-card__text").textContent = s.text;
    card.querySelector(".spot-card__facts").replaceChildren(
      ...s.facts.map((f) => Object.assign(document.createElement("li"), { textContent: f })),
    );
    nextLabel.textContent = next + 1 < STOPS.length ? `Next: ${STOPS[next + 1].label}` : "Continue";
    card.classList.toggle("is-left", s.focus[0] > 0.5); // card on the side away from the island
    pin.classList.remove("is-on");
    pin.setAttribute("aria-expanded", "true");
    hero.classList.add("has-spot-open");
    card.classList.add("is-open");
    zoomIn();
    setTimeout(() => card.focus({ preventScroll: true }), reduceMotion ? 0 : 400);
  }

  function proceed() {
    if (state !== "open") return;
    state = "zooming-out";
    card.classList.remove("is-open");
    hero.classList.remove("has-spot-open");
    pin.setAttribute("aria-expanded", "false");
    pin.hidden = true;
    stage.style.transform = "";
    next += 1;
    // Let the zoom-out finish before the film moves again.
    setTimeout(
      () => {
        state = "playing";
        play();
      },
      reduceMotion ? 0 : 900,
    );
  }

  pin.addEventListener("click", open);
  card.querySelector(".spot-card__next").addEventListener("click", proceed);
  card.querySelector(".spot-card__close").addEventListener("click", proceed);
  card.querySelector(".spot-card__link").addEventListener("click", proceed);
  document.addEventListener("keydown", (e) => e.key === "Escape" && state === "open" && proceed());
  // Scrolling away closes the card; the film stays paused on the hub until its pin is opened again.
  window.addEventListener(
    "scroll",
    () => {
      if (state === "open" && Math.abs(window.scrollY - openScrollY) > 80) {
        state = "waiting";
        card.classList.remove("is-open");
        hero.classList.remove("has-spot-open");
        pin.setAttribute("aria-expanded", "false");
        stage.style.transform = "";
        pin.classList.add("is-on");
      }
    },
    { passive: true },
  );
  window.addEventListener("resize", () => {
    if (state === "waiting") placePin();
    if (state === "open") zoomIn();
  });

  // Only play while the hero is on screen and the tab is visible.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) play();
    else if (state === "playing") video.pause();
  }).observe(hero);
  document.addEventListener("visibilitychange", () => (document.hidden ? video.pause() : play()));

  return { start: play };
}
