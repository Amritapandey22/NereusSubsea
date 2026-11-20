// Homepage entry: hero film, About dive story, testimonials row, ports map, certification panels.
// Shared behaviour (nav, enquiry, footer, motion, ocean) lives in site.js.
import { initCoverflow } from "../coverflow.js";
import { initHeroTour } from "../hero-tour.js";
import { allowVideo, afterLoad, clamp, reduceMotion, site, startSite } from "../site.js";
import { createWaterSurface } from "../water-surface.js";

/* ---------- Hero film: pauses on each hub until it is explored, then holds its last frame ---------- */
// The hub film (public/assets/home/hero/hero-film.mp4, 10 s) visits the UAE, Greece and Singapore in that order and
// ends on the overview. t = the pause (s, a frame where the camera has settled on the hub); focus = the hub's
// island as a fraction of the video frame (x, y); tag = the film's painted hub label [x, y, w, h] in video pixels,
// covered by a crisp copy while paused. All read off the film: re-check them if the video changes.
// DUMMY CONTENT: the cards keep the hero's placeholder copy until the real hub content is written.
const HUB_STOPS = [
  {
    t: 2.6,
    focus: [0.47, 0.6],
    label: "UAE",
    still: "/assets/home/hero/stops/uae",
    tag: [440, 256, 168, 66],
    eyebrow: "Operations hub · UAE",
    title: "Nereus Subsea Dubai",
    text: "Placeholder copy: a short introduction to the Dubai team, the ports it covers across the Gulf and how quickly divers can be on site.",
    facts: ["Diver teams on call 24/7", "Hull cleaning, inspection & repair", "Port coverage: to be confirmed"],
  },
  {
    t: 4.6,
    focus: [0.55, 0.6],
    label: "Greece",
    still: "/assets/home/hero/stops/greece",
    tag: [770, 211, 179, 59],
    eyebrow: "Global commercial & communication",
    title: "Nereus Subsea Greece",
    text: "Placeholder copy: the Greek office's role as the commercial and communication centre for owners and managers across Europe.",
    facts: ["Commercial & client desk", "European coordination", "Details to be confirmed"],
  },
  {
    t: 5.4,
    focus: [0.5, 0.7],
    label: "Singapore",
    still: "/assets/home/hero/stops/singapore",
    tag: [337, 273, 302, 78],
    eyebrow: "Asia Pacific operations hub",
    title: "Nereus Subsea Singapore",
    text: "Placeholder copy: what the Singapore branch handles for vessels calling across Asia Pacific, and the services it runs from the island.",
    facts: ["Anchorage & berth operations", "Class-approved inspections", "Port coverage: to be confirmed"],
  },
];

// The poster (the film's first frame) paints first; the film loads after the page. Without video (reduced motion /
// data saver) the poster stays.
const heroVideo = document.getElementById("heroVideo");

// Picture size for this screen: the film is 1080p, 1440p on large screens, or 4K where the stage really shows that
// many pixels (large high-density screens); the pause stills are 2560 px, or the 4K master's own frames where the
// zoomed stage would show more pixels than that. Data saver and slow connections always get the lighter files.
const conn = navigator.connection;
const slow = Boolean(conn?.saveData) || /(^|-)(2g|3g)$/.test(conn?.effectiveType ?? "");
// The film covers the hero stage, so its drawn width is the stage's width or its height × 16/9, whichever is larger.
const heroStage = document.getElementById("heroStage");
const heroPx =
  Math.max(heroStage.clientWidth, (heroStage.clientHeight * 16) / 9) * Math.min(window.devicePixelRatio || 1, 2);
const filmSrc = slow
  ? heroVideo.dataset.src
  : heroPx > 2300
    ? heroVideo.dataset.srcUhd
    : heroPx > 1800
      ? heroVideo.dataset.srcHd
      : heroVideo.dataset.src;
const stillSize = !slow && heroPx * 1.08 > 2560 ? "4k" : "2560";
if (allowVideo) {
  afterLoad(() => {
    const tour = initHeroTour(document.getElementById("top"), heroVideo, {
      stops: HUB_STOPS,
      loop: false,
      still: document.getElementById("heroStill"),
      stillSize,
      // Where the film is anchored down the frame (styles.css --film-y), so pins and labels land on the picture.
      anchorY: parseFloat(getComputedStyle(heroStage).getPropertyValue("--film-y")) / 100 || 0,
    });
    heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-playing"), { once: true });
    heroVideo.src = filmSrc;
    tour.start();
  });
}

/* ---------- Dive story ---------- */
const dive = document.getElementById("about");
const steps = [...dive.querySelectorAll(".step")];
const diveVideos = [...dive.querySelectorAll(".dive__video")].sort(
  (a, b) => a.dataset.stepVideo - b.dataset.stepVideo,
);
const diveAmbients = [...dive.querySelectorAll(".dive__ambient")];
// Company line: Communication and Operational Responsibility → "Direct Service.", Technical Expertise → "Direct
// Expertise.", Clear Accountability → "Clear Accountability."
const mottoPhrases = [...dive.querySelectorAll(".dive__motto-phrase")];
const REASON_PHRASE = [0, 0, 1, 2];
const motto = dive.querySelector(".dive__motto");
const setMottoHeight = () => dive.style.setProperty("--motto-h", `${motto.offsetHeight}px`);
new ResizeObserver(setMottoHeight).observe(motto);
setMottoHeight();
// Footage behind each reason: hull cleaning, divers with the ROV, hull inspection, then hull cleaning again.
const STEP_VIDEO = [0, 1, 2, 0];
let currentStep = -1;
let diveVisible = false;
let diveNear = false;

const ensureSrc = (v) => {
  if (allowVideo && v && !v.src) v.src = v.dataset.src;
};

function syncDiveVideos() {
  const activeIndex = STEP_VIDEO[Math.max(currentStep, 0)];
  if (diveNear) {
    ensureSrc(diveVideos[activeIndex]);
    ensureSrc(diveVideos[activeIndex + 1]);
    diveAmbients.forEach((a) => a.style.setProperty("--img", `url(${a.dataset.img})`));
    diveVideos.forEach((v) => !v.poster && (v.poster = v.dataset.poster));
  }
  diveAmbients.forEach((a, i) => a.classList.toggle("is-active", i === activeIndex));
  diveVideos.forEach((v, i) => {
    const isActive = i === activeIndex;
    v.classList.toggle("is-active", isActive);
    if (!allowVideo || !v.src) return;
    if (isActive && diveVisible && !document.hidden) v.play().catch(() => {});
    else v.pause();
  });
}

function setStep(index) {
  if (index === currentStep) return;
  currentStep = index;
  dive.classList.toggle("has-step", index >= 0);
  mottoPhrases.forEach((m, i) => {
    m.classList.toggle("is-lit", index >= 0 && i === REASON_PHRASE[index]);
    m.classList.toggle("is-past", index >= 0 && i < REASON_PHRASE[index]);
  });
  steps.forEach((s, i) => {
    s.classList.toggle("is-active", i === index);
    s.classList.toggle("is-past", i < index);
  });
  syncDiveVideos();
}

afterLoad(() =>
  new IntersectionObserver(
    ([entry]) => {
      diveNear = entry.isIntersecting;
      syncDiveVideos();
    },
    { rootMargin: "50% 0px" },
  ).observe(dive),
);

new IntersectionObserver(([entry]) => {
  diveVisible = entry.isIntersecting;
  syncDiveVideos();
}).observe(dive);

document.addEventListener("visibilitychange", syncDiveVideos);

/* ---------- Scroll-driven effects (hero fallback + dive story progress) ---------- */
const heroMedia = document.querySelector(".hero__media");
let ticking = false;

function onScroll() {
  ticking = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  if (reduceMotion) return;

  if (!site.motion && y < vh * 1.2) {
    const h = clamp(y / vh);
    heroMedia.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + h * 0.08})`;
  }

  const rect = dive.getBoundingClientRect();
  const p = clamp(-rect.top / (rect.height - vh));
  // Short hold before the footage opens so the About copy can be read.
  const reveal = clamp((p - 0.05) / 0.17);
  dive.style.setProperty("--p", p.toFixed(4));
  dive.style.setProperty("--reveal", reveal.toFixed(4));

  // The intro has faded by reveal 0.62; the first reason arrives as it goes, and the four reasons then share the rest
  // of the scroll equally, so there is never a moment with nothing on screen.
  if (reveal < 0.55) setStep(-1);
  else setStep(Math.min(steps.length - 1, Math.max(0, Math.floor(((p - 0.14) / 0.86) * steps.length))));
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
window.addEventListener("resize", onScroll);
onScroll();

if (reduceMotion) {
  steps.forEach((s) => s.classList.add("is-active"));
  dive.classList.add("has-step");
  mottoPhrases.forEach((m) => m.classList.add("is-lit"));
}


/* ---------- Services buttons: the water stirs where the cursor reaches a button ---------- */
// A thin layer of water over the pinned slides (water-surface.js). As the cursor reaches a service button a small
// ripple starts there, and moving over the button keeps stirring it gently; the water is heavily damped, so the
// ripples stay close to the button and fade quickly. Desktop only (where the slides are pinned), not for reduced
// motion; the buttons themselves are plain links.
const servicesEl = document.getElementById("services");
let surface = null;
let surfaceTried = false;
const water = () => {
  if (!surfaceTried && !reduceMotion && servicesEl.classList.contains("is-pinned")) {
    surfaceTried = true;
    surface = createWaterSurface(servicesEl.querySelector(".services__stage"), { damping: 0.915 });
  }
  return surface;
};
servicesEl.querySelectorAll(".svc__list a").forEach((link) => {
  const pill = link.closest("li");
  let last = 0;
  pill.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") water()?.drop(e.clientX, e.clientY, { radius: 2.5, strength: 0.6 });
  });
  pill.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.timeStamp - last < 70) return;
    last = e.timeStamp;
    water()?.drop(e.clientX, e.clientY, { radius: 1.8, strength: 0.14 });
  });
});

/* ---------- Ports map: code + map data fetched only when the section approaches ---------- */
const portsEl = document.getElementById("ports");
const portsObserver = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    portsObserver.disconnect();
    import("../ports.js").then((m) => m.initPorts(portsEl));
  },
  { rootMargin: "100% 0px" },
);
portsObserver.observe(portsEl);

/* ---------- Certifications: expanding panels (accordion under 900px) ---------- */
const certs = document.getElementById("certifications");
const cpanels = [...certs.querySelectorAll(".cpanel")];
const wide = window.matchMedia("(min-width: 901px)");
let openCert = cpanels.findIndex((p) => p.classList.contains("is-open"));

function openPanel(index) {
  if (index === openCert) return;
  openCert = index;
  cpanels.forEach((panel, i) => {
    const on = i === index;
    panel.classList.toggle("is-open", on);
    panel.querySelector(".cpanel__tab").setAttribute("aria-expanded", String(on));
    panel.querySelector(".cpanel__body").inert = !on;
  });
}

cpanels.forEach((panel, i) => {
  const tab = panel.querySelector(".cpanel__tab");
  tab.addEventListener("click", () => openPanel(i));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + cpanels.length) % cpanels.length;
    openPanel(next);
    cpanels[next].querySelector(".cpanel__tab").focus();
  });
  panel.querySelector(".cpanel__progress").addEventListener("animationend", () => openPanel((i + 1) % cpanels.length));
});

if (!reduceMotion) {
  new IntersectionObserver(([entry]) => certs.classList.toggle("is-auto", entry.isIntersecting && wide.matches), {
    threshold: 0.35,
  }).observe(certs.querySelector(".certs__panels"));
}

startSite();

/* ---------- Green initiatives: horizontal coverflow of the photos ---------- */
initCoverflow(document.getElementById("greenCover"));
