// Homepage entry: hero film, About dive story, testimonials row, ports map, certification panels.
// Shared behaviour (nav, enquiry, footer, motion, ocean) lives in site.js.
import { initCoverflow } from "../coverflow.js";
import { HERO_DESIGNS } from "../data/hero-hubs.js";
import { initHeroPorts } from "../hero-ports.js";
import { allowVideo, afterLoad, clamp, reduceMotion, site, startSite } from "../site.js";
import { createWaterSurface } from "../water-surface.js";

/* ---------- Hero: intro film, then the looping overview with a pin on each hub ---------- */
// The films load after the page; the poster (the intro's first frame) paints first. Without video (reduced motion /
// data saver) the overview shows as a still, and its pins work the same.
// The page says which design it shows (data-design on the hero: "flags" on /, "classic" on /abc).
afterLoad(() => {
  const hero = document.getElementById("top");
  initHeroPorts(hero, { hubs: HERO_DESIGNS[hero.dataset.design].hubs, playFilms: allowVideo });
});

/* ---------- Dive story ---------- */
const dive = document.getElementById("about");
const steps = [...dive.querySelectorAll(".step")];
// Company line: Communication and Operational Responsibility → "Direct Service.", Technical Expertise → "Direct
// Expertise.", Clear Accountability → "Clear Accountability."
const mottoPhrases = [...dive.querySelectorAll(".dive__motto-phrase")];
const REASON_PHRASE = [0, 0, 1, 2];
const motto = dive.querySelector(".dive__motto");
const setMottoHeight = () => dive.style.setProperty("--motto-h", `${motto.offsetHeight}px`);
new ResizeObserver(setMottoHeight).observe(motto);
setMottoHeight();
let currentStep = -1;

/* Dive film: plays by itself on a loop behind the story, while the section is on screen. It is fetched as the
   section approaches; the scroll only moves the reasons, not the film. */
const diveVideo = dive.querySelector(".dive__video");
function loadDiveFilm() {
  if (!allowVideo || diveVideo.src) return;
  diveVideo.src = window.matchMedia("(max-width: 767px)").matches ? diveVideo.dataset.srcPortrait : diveVideo.dataset.src;
  playDive();
}
function playDive() {
  if (!allowVideo || !diveVideo.src) return;
  if (diveVisible && !document.hidden) diveVideo.play().catch(() => {});
  else diveVideo.pause();
}
document.addEventListener("visibilitychange", playDive);
let diveVisible = false;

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
}

// The film is fetched as the section approaches, and plays only while it is on screen.
afterLoad(() => {
  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      loadDiveFilm();
    },
    { rootMargin: "100% 0px" },
  );
  near.observe(dive);
});

new IntersectionObserver(([entry]) => {
  diveVisible = entry.isIntersecting;
  playDive();
}).observe(dive);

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
