// Hero island tour: a 1280×720 film flies over the three hubs. At each hub it pauses and an "Explore" pin appears
// on the island; the film only carries on once the visitor has opened it:
//   pin click → the stage zooms onto the island and the hub card opens (beside it on desktop, bottom sheet on phones)
//   "Next", × or Esc → the card closes, the stage zooms back out and the film plays on to the next hub.
// After the closing overview the film either loops and the tour repeats (/abc), or holds on its last frame (the
// homepage). Each page passes the stops for its own film: stop times and focus points are read off the film's
// frames, so re-check them if a video changes. ABC_STOPS are /abc's (public/assets/abc/hero-tour.mp4).
import { reduceMotion } from "./site.js";

const VIDEO_W = 1280;
const VIDEO_H = 720;

// DUMMY CONTENT: placeholder copy until the real hub content is written.
// t = pause time (s); focus = island centre as a fraction of the video frame (x, y).
const ABC_STOPS = [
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

// endFrame: optional <img> (data-src) the film fades into when it ends, as its final still (homepage).
// still: optional <img> laid over the film while it is paused on a hub, showing that exact frame at full resolution
// (stop.still + "-" + stillSize + ".jpg"), so the hub stays sharp when the stage zooms in. Each still is fetched in
// the background while the film plays towards it.
export function initHeroTour(
  hero,
  video,
  { stops: STOPS = ABC_STOPS, loop = true, endFrame = null, still = null, stillSize = "2560", anchorY = 0 } = {},
) {
  const stage = hero.querySelector("#heroStage");
  const pin = hero.querySelector("#tourPin");
  const pinLabel = pin.querySelector(".tour-pin__label");
  const tag = hero.querySelector("#tourTag");
  const card = hero.querySelector("#heroCard");
  const nextLabel = card.querySelector(".spot-card__next-label");

  let next = 0; // index of the next stop the film will pause on
  let state = "playing"; // "playing" | "waiting" (paused on a hub, pin shown) | "open" (card open) | "done"
  let visible = true;
  let openScrollY = 0;
  const stop = () => STOPS[Math.min(next, STOPS.length - 1)];

  /* ---------- Full-resolution stills of the pause frames ---------- */
  const stillUrl = (s) => (still && s?.still ? `${s.still}-${stillSize}.jpg` : null);
  const fetched = new Set();
  const prefetch = (i) => {
    const url = stillUrl(STOPS[i]);
    if (!url || fetched.has(url)) return;
    fetched.add(url);
    new Image().src = url; // warms the cache; shown from there when the film arrives
  };
  const showStill = () => {
    const url = stillUrl(stop());
    if (!url) return;
    const at = next;
    still.classList.remove("is-on");
    still.src = url;
    // Shown once decoded, and only if the film is still paused on this hub.
    still
      .decode()
      .then(() => at === next && (state === "waiting" || state === "open") && still.classList.add("is-on"))
      .catch(() => {});
  };
  // The still and the paused film show the same frame, so it can go at once when the film moves on.
  const hideStill = () => still?.classList.remove("is-on");
  prefetch(0);

  /* ---------- Geometry: video frame → stage pixels (object-fit: cover, centred across; down the frame it is
     anchored at anchorY, the film's CSS object-position y as a fraction: 0 = top) ---------- */
  const fit = () => {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const k = Math.max(W / VIDEO_W, H / VIDEO_H);
    return { W, H, k, ox: (W - VIDEO_W * k) / 2, oy: (H - VIDEO_H * k) * anchorY };
  };
  const toStage = ([fx, fy]) => {
    const { W, H, k, ox, oy } = fit();
    return { W, H, x: ox + fx * VIDEO_W * k, y: oy + fy * VIDEO_H * k };
  };

  // The film's own hub label is soft once the frame is scaled up, so while the film is paused a crisp copy of it is
  // laid exactly over it. stop.tag = the painted label's box in video pixels [x, y, w, h].
  const placeTag = () => {
    const box = stop().tag;
    if (!tag || !box) return;
    const { k, ox, oy } = fit();
    const [x, y, w, h] = box;
    Object.assign(tag.style, {
      left: `${ox + x * k}px`,
      top: `${oy + y * k}px`,
      width: `${w * k}px`,
      height: `${h * k}px`,
      fontSize: `${h * k * 0.42}px`,
    });
  };
  const showTag = () => {
    if (!tag || !stop().tag) return;
    tag.querySelector(".tour-tag__name").textContent = stop().label;
    placeTag();
    tag.hidden = false;
  };
  const hideTag = () => tag && (tag.hidden = true);
  const small = () => window.matchMedia("(max-width: 900px)").matches;

  // The label sits on whichever side of the dot has room for it, so it never runs off a narrow screen.
  const placePin = () => {
    const { W, x, y } = toStage(stop().focus);
    pin.style.left = `${x}px`;
    pin.style.top = `${y}px`;
    pin.classList.remove("is-flip");
    const label = pin.offsetWidth;
    pin.classList.toggle("is-flip", x + label > W - 8 && x > W - x);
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
    const s = 1.08; // a gentle push-in towards the hub, not a close-up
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
    // The film already paints the hub's name on its own label, so the pin only says "Explore".
    const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrow.setAttribute("viewBox", "0 0 24 24");
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = '<path d="M9 5l7 7-7 7"/>';
    pinLabel.replaceChildren("Explore", arrow);
    pin.setAttribute("aria-label", `Explore ${stop().title}`);
    pin.hidden = false; // shown (still transparent) first, so placePin can measure its label
    placePin();
    showTag();
    showStill();
    // Fetch the final still while the visitor reads the last hub, so it is ready when the film ends.
    if (endFrame && next === STOPS.length - 1 && !endFrame.src) endFrame.src = endFrame.dataset.src;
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
    if (!loop) {
      // Hold on the closing overview, then fade into the final still once it has loaded.
      state = "done";
      if (!endFrame) return;
      const show = () => endFrame.classList.add("is-on");
      if (endFrame.complete && endFrame.naturalWidth) show();
      else endFrame.addEventListener("load", show, { once: true });
      return;
    }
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
        hideTag(); // the crisp label stays until the film moves on
        hideStill();
        prefetch(next);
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
    if (tag && !tag.hidden) placeTag();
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
