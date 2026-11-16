// Our Purpose & Core Values page. Shared chrome (top bar + drawer, enquiry, footer, motion) comes from site.js;
// this adds the page's animations on top of the existing GSAP + ScrollTrigger: hero title characters, self-drawing
// Vision/Mission icons (arrow hits the bullseye, telescope sweeps), the lit statement, the "why" line and the core
// values accordion with its depth gauge.
import { splitChars } from "./page.js";
import "./purpose.css";
import { reduceMotion, startSite } from "./site.js";

/* ---------- [data-lit] text: split into words that light up in reading order ---------- */
const lit = [...document.querySelectorAll("[data-lit]")].map((el) => {
  const text = el.textContent.trim().replace(/\s+/g, " ");
  el.setAttribute("aria-label", text);
  const words = text.split(" ").map((w) => {
    const s = document.createElement("span");
    s.className = "lw";
    s.setAttribute("aria-hidden", "true");
    s.textContent = w;
    return s;
  });
  el.replaceChildren(...words.flatMap((w, i) => (i ? [" ", w] : [w])));
  return { el, words };
});
const light = ({ words }, p) => {
  const n = Math.round(p * words.length);
  words.forEach((w, i) => w.classList.toggle("is-lit", i < n));
};

/* ---------- Hero title: characters ---------- */
const chars = splitChars(document.querySelector("[data-chars]"));

/* ---------- "Why direct service matters": line fills, dots light ---------- */
const why = document.getElementById("pgWhy");
const reasons = [...why.querySelectorAll(".pg-reason")];
function setWhy(p) {
  why.style.setProperty("--why", p.toFixed(3));
  reasons.forEach((r, i) => r.classList.toggle("is-lit", p >= i / reasons.length + 0.02));
}

/* ---------- Core values: one open at a time, gauge follows, auto-advance while in view and untouched ---------- */
const values = [...document.querySelectorAll(".pg-value")];
const gauge = document.querySelector(".pg-gauge");
let drawIcon = () => {};
function openValue(i) {
  values.forEach((v, j) => {
    const on = j === i;
    if (on) {
      v.open = true;
      requestAnimationFrame(() => v.classList.add("is-open"));
      drawIcon(v);
    } else if (v.classList.contains("is-open")) {
      v.classList.remove("is-open");
      if (reduceMotion) v.open = false;
      else setTimeout(() => !v.classList.contains("is-open") && (v.open = false), 600);
    }
  });
  gauge.style.setProperty("--gauge", (values.length > 1 ? i / (values.length - 1) : 0).toFixed(3));
}
let current = 0;
let userTouched = false;
values.forEach((v, i) =>
  v.querySelector("summary").addEventListener("click", (e) => {
    e.preventDefault();
    userTouched = true;
    current = i;
    if (v.classList.contains("is-open")) {
      v.classList.remove("is-open");
      setTimeout(() => !v.classList.contains("is-open") && (v.open = false), 600);
    } else openValue(i);
  }),
);
values[0].classList.add("is-open");

if (!reduceMotion) {
  let timer = 0;
  new IntersectionObserver(
    ([e]) => {
      clearInterval(timer);
      if (!e.isIntersecting) return;
      timer = setInterval(() => {
        if (userTouched) return clearInterval(timer);
        current = (current + 1) % values.length;
        openValue(current);
      }, 4200);
    },
    { threshold: 0.4 },
  ).observe(document.getElementById("pgValues"));
} else {
  setWhy(1);
  lit.forEach((b) => light(b, 1));
}

/* ---------- Scroll animation (GSAP + ScrollTrigger, loaded after first paint by site.js) ---------- */
startSite({
  pageMotion({ gsap, ScrollTrigger }) {
    // Hero: characters rise in, the quote follows.
    gsap.from(chars, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.025, ease: "expo.out" });
    gsap.from(".pg-hero__quote, .pg-crumbs", { y: 24, opacity: 0, duration: 1, delay: 0.5, ease: "expo.out" });

    // Draw any line icon: every path/circle with pathLength=1 strokes in.
    const strokes = (root) => root.querySelectorAll("[pathLength]");
    gsap.set(strokes(document), { strokeDasharray: 1, strokeDashoffset: 1 });
    drawIcon = (v) =>
      gsap.fromTo(strokes(v.querySelector(".pg-value__icon")), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, stagger: 0.12, ease: "power2.inOut", overwrite: true });

    // Vision & Mission cards rise; icons draw; then the arrow flies in and the telescope sweeps the horizon.
    const vm = { trigger: ".pg-vm__grid", start: "top 75%" };
    gsap.from(".pg-vm__card", { y: 80, opacity: 0, duration: 1.2, stagger: 0.15, ease: "expo.out", scrollTrigger: vm });
    document.querySelectorAll(".pg-icon").forEach((icon) => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: icon, start: "top 80%" } });
      tl.to(strokes(icon), { strokeDashoffset: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" });
      if (icon.classList.contains("pg-icon--mission")) {
        tl.from(icon.querySelector(".pg-bull"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, "-=0.6")
          .from(icon.querySelector(".pg-arrow"), { x: -140, opacity: 0, duration: 0.7, ease: "power4.in" })
          .to(icon.querySelector(".pg-arrow"), { x: 4, duration: 0.08, yoyo: true, repeat: 3, ease: "none" })
          .fromTo(icon.querySelector(".pg-ring"), { scale: 1, opacity: 0.9 }, { scale: 6, opacity: 0, duration: 1, ease: "power2.out" }, "<");
      } else {
        tl.fromTo(icon.querySelector(".pg-scope"), { rotation: 6 }, { rotation: -4, duration: 1.4, ease: "sine.inOut" }, "-=0.4")
          .to(icon.querySelector(".pg-glint"), { opacity: 1, duration: 0.25, yoyo: true, repeat: 1 });
        // Afterwards it keeps scanning gently, and the waves keep rolling.
        tl.add(() => {
          gsap.to(icon.querySelector(".pg-scope"), { rotation: 3, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
          gsap.to(icon.querySelectorAll(".pg-wave"), { x: 8, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 });
        });
      }
    });

    // Statement lights word by word; the "why" line fills and each reason rises as it is reached.
    lit.forEach((b) =>
      ScrollTrigger.create({ trigger: b.el, start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: (s) => light(b, s.progress) }),
    );
    ScrollTrigger.create({ trigger: why, start: "top 70%", end: "bottom 60%", scrub: 0.8, onUpdate: (s) => setWhy(s.progress) });
    gsap.from(reasons, { x: 40, opacity: 0, duration: 1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: why, start: "top 80%" } });
    gsap.from(".pg-why__pledge", { y: 30, opacity: 0, scale: 0.97, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".pg-why__pledge", start: "top 90%" } });

    // Core values rise in a cascade; the first icon draws.
    gsap.from(values, {
      y: 60,
      opacity: 0,
      duration: 1.1,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: "#pgValues", start: "top 80%", onEnter: () => values.forEach((v, i) => gsap.delayedCall(i * 0.12, () => drawIcon(v))) },
    });
    gsap.from(".pg-gauge", { scaleY: 0, transformOrigin: "top", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: "#pgValues", start: "top 80%" } });

    gsap.from(".pg-about__links li", { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".pg-about", start: "top 85%" } });
  },
});
