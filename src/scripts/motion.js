import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { linesReveal, tideReveal } from "./sea.js";

gsap.registerPlugin(ScrollTrigger);

const desktop = () => window.matchMedia("(min-width: 901px)").matches;
const HIDDEN = { opacity: 0, filter: "blur(10px)", y: 14 };
const SHOWN = { opacity: 1, filter: "blur(0px)", y: 0 };
const GONE = { opacity: 0, filter: "blur(10px)", y: -12 };

// pageMotion (optional) adds a page's own scroll animations before the triggers are sorted and measured.
export function initMotion(pageMotion) {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.documentElement.classList.add("has-motion");

  document.querySelectorAll("[data-split]").forEach(splitReveal);
  document.querySelectorAll("[data-parallax]").forEach(parallax);
  document.querySelectorAll("[data-dive]").forEach(diveSection);
  document.querySelectorAll("[data-tide]").forEach((frame) => tideReveal(gsap, frame));
  document.querySelectorAll("[data-lines]").forEach((el) => linesReveal(gsap, el));
  document.querySelectorAll("[data-dive] .eyebrow").forEach(eyebrowReveal);
  cardGlow();
  heroScroll(document.getElementById("top"));
  servicesSlides(document.getElementById("services"));
  greenReveal(document.getElementById("green"));
  certsReveal(document.getElementById("certifications"));
  portsReveal(document.getElementById("ports"));
  document.querySelectorAll(".voices").forEach(voicesTrack);
  closingSections();
  insightsReveal(document.getElementById("insights"));
  pageMotion?.({ gsap, ScrollTrigger, lenis });

  // Pinned sections add spacing, so triggers must be measured in page order.
  ScrollTrigger.sort();
  ScrollTrigger.refresh();

  // Lazy images, the ports list and web fonts change the page height after the pins were measured, which
  // leaves every pin point stale (the pinned sections then jump when they engage). Re-measure whenever the
  // height really changes; the guard ignores the small shifts a refresh itself causes.
  let measuredH = document.documentElement.scrollHeight;
  let remeasure = 0;
  ScrollTrigger.addEventListener("refresh", () => (measuredH = document.documentElement.scrollHeight));
  new ResizeObserver(() => {
    clearTimeout(remeasure);
    remeasure = setTimeout(() => {
      if (Math.abs(document.documentElement.scrollHeight - measuredH) > 2) ScrollTrigger.refresh();
    }, 250);
  }).observe(document.body);
  // Go straight to a scroll position (site.js uses this for far-off in-page links) and leave everything as if it
  // had been there all along: scroll-linked animations skip their catch-up, and entrances in sections now above
  // the screen are finished. Those at the destination still play as it appears.
  const jump = (y) => {
    lenis.scrollTo(y, { immediate: true, force: true });
    ScrollTrigger.update();
    ScrollTrigger.getAll().forEach((st) => {
      const catchUp = st.getTween?.(); // a smoothed scrub still easing towards its new place (0 when there is none)
      if (catchUp) catchUp.progress(1);
      if (!st.vars.scrub && st.end < y && st.animation) st.animation.progress(1);
    });
  };

  if (process.env.NODE_ENV !== "production") window.__motion = { gsap, ScrollTrigger, lenis };
  return { lenis, gsap, ScrollTrigger, desktop, jump };
}

// Replaces an element's text with per-word or per-char spans; a hidden copy keeps it readable for assistive tech.
function split(el, unit) {
  const text = el.textContent.trim().replace(/\s+/g, " ");
  const label = document.createElement("span");
  label.className = "sr-only";
  label.textContent = text;
  const pieces = unit === "char" ? [...text] : text.split(" ");
  const nodes = pieces.map((t) => {
    const s = document.createElement("span");
    s.className = unit === "char" ? "cc" : "cw";
    s.setAttribute("aria-hidden", "true");
    s.textContent = t;
    return s;
  });
  const visual = unit === "char" ? nodes : nodes.flatMap((n, i) => (i ? [document.createTextNode(" "), n] : [n]));
  el.replaceChildren(label, ...visual);
  return nodes;
}

// Hero → About as one dive: the camera pushes in and sinks while a waterline rises over the footage,
// ending in the same water colour the About section opens on.
function heroScroll(hero) {
  if (!hero) return;
  const media = hero.querySelector(".hero__media");
  const frame = hero.querySelector(".hero__frame");
  const plunge = hero.querySelector(".hero__plunge");
  gsap.set(media, { clearProps: "transform" });

  // At rest the frame is untouched (scale 1); the push-in only happens while scrolling away.
  const tl = gsap
    // From the very top of the page (the hero starts below the top bar), so the starting state is always applied
    // and the waterline waits below the hero until scrolling begins.
    .timeline({ scrollTrigger: { trigger: hero, start: 0, end: "bottom top", scrub: 0.6 } })
    .fromTo(media, { yPercent: 0 }, { yPercent: 22, ease: "none" }, 0)
    .fromTo(frame, { scale: 1 }, { scale: 1.16, ease: "none" }, 0);
  // Pages may leave the waterline out (service pages).
  if (plunge) {
    gsap.set(plunge, { yPercent: 115 });
    tl.fromTo(plunge, { yPercent: 115 }, { yPercent: 0, ease: "power1.in" }, 0);
  }
}

// Services (Belgrade Arbor intro style): pinned stage; eyebrow types in, lead resolves word-by-word from blur,
// and a two-shape image cluster crossfades then glides to the opposite side for the next service.
function servicesSlides(section) {
  if (!section) return;
  const stage = section.querySelector(".services__stage");
  const slides = [...section.querySelectorAll(".svc")];
  const bar = section.querySelector("#svcBar");
  const counter = section.querySelector("#svcIndex");
  const parts = slides.map((s) => ({
    chars: split(s.querySelector(".svc__eyebrow"), "char"),
    words: split(s.querySelector(".svc__lead"), "word"),
    extra: [...s.querySelectorAll(".svc__list li")],
  }));
  const n = slides.length;
  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px)", () => {
    section.classList.add("is-pinned");
    const cluster = document.createElement("div");
    cluster.className = "svc-cluster";
    cluster.setAttribute("aria-hidden", "true");
    const shapes = ["a", "b"].map((k) => {
      const shape = document.createElement("div");
      shape.className = `shape shape--${k}`;
      slides.forEach((s, i) => {
        const img = document.createElement("img");
        img.src = s.querySelector("img").getAttribute("src");
        img.alt = "";
        img.decoding = "async";
        img.loading = "lazy";
        if (i) img.style.opacity = "0";
        shape.append(img);
      });
      cluster.append(shape);
      return shape;
    });
    stage.prepend(cluster);

    const W = () => window.innerWidth;
    const H = () => window.innerHeight;
    const pose = (side) => ({
      cluster: { x: () => (side ? -0.45 * W() : 0) },
      a: { x: () => (side ? -0.19 * W() : 0), rotationY: side ? 14 : -14, rotationZ: side ? -3 : 3 },
      b: { x: () => (side ? 0.29 * W() : 0), y: () => (side ? -0.36 * H() : 0), rotationY: side ? -20 : 20, rotationZ: side ? 6 : -6 },
    });

    parts.forEach((p) => gsap.set([...p.chars, ...p.words, ...p.extra], HIDDEN));
    gsap.set(shapes, { transformPerspective: 1400 });
    gsap.set(cluster, { ...pose(0).cluster, opacity: 0, y: 90 });
    gsap.set(shapes[0], pose(0).a);
    gsap.set(shapes[1], pose(0).b);

    // Water ripple over the photos while one service hands off to the next (SVG displacement, only applied
    // while it's actually distorting, since the filter is costly on large images).
    const rippleMap = document.getElementById("waterRippleMap");
    const rippleNoise = document.getElementById("waterRippleNoise");
    const ripple = { s: 0 };
    const applyRipple = () => {
      rippleMap.setAttribute("scale", (ripple.s * 16).toFixed(1));
      rippleNoise.setAttribute("baseFrequency", `${(0.005 + ripple.s * 0.002).toFixed(4)} ${(0.014 + ripple.s * 0.008).toFixed(4)}`);
      const f = ripple.s > 0.02 ? "url(#waterRipple)" : "";
      shapes.forEach((sh) => {
        if (sh.style.filter !== f) sh.style.filter = f;
      });
    };

    let current = -1;
    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      scrollTrigger: {
        trigger: stage,
        pin: true,
        start: "top top",
        end: () => `+=${n * window.innerHeight * 1.35}`,
        scrub: 1.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          bar.style.transform = `scaleX(${self.progress})`;
          const i = Math.min(n - 1, Math.floor(self.progress * n));
          if (i === current) return;
          current = i;
          counter.textContent = String(i + 1).padStart(2, "0");
          slides.forEach((s, j) => s.classList.toggle("is-current", j === i));
        },
      },
    });

    const reveal = (i, at) => {
      const p = parts[i];
      tl.addLabel(`in${i}`, at)
        .to(p.chars, { ...SHOWN, stagger: 0.018, duration: 0.4 }, `in${i}`)
        .to(p.words, { ...SHOWN, stagger: 0.04, duration: 0.55 }, `in${i}+=0.12`)
        .to(p.extra, { ...SHOWN, stagger: 0.06, duration: 0.4 }, `in${i}+=0.55`)
        .to({}, { duration: 0.9 });
    };
    const hide = (p, at) =>
      tl
        .to(p.extra, { ...GONE, duration: 0.35, stagger: { each: 0.04, from: "end" } }, at)
        .to(p.words, { ...GONE, duration: 0.45, stagger: { each: 0.018, from: "end" } }, at)
        .to(p.chars, { opacity: 0, duration: 0.35, stagger: { each: 0.012, from: "end" } }, at);

    tl.to(cluster, { opacity: 1, y: 0, duration: 1 }, 0);
    reveal(0, 0.25);

    for (let i = 1; i < n; i++) {
      const at = `out${i}`;
      const side = i % 2;
      tl.addLabel(at);
      hide(parts[i - 1], at);
      tl.fromTo(ripple, { s: 0 }, { s: 1, duration: 0.5, ease: "sine.in", immediateRender: false, onUpdate: applyRipple }, `${at}+=0.1`)
        .fromTo(ripple, { s: 1 }, { s: 0, duration: 0.8, ease: "sine.out", immediateRender: false, onUpdate: applyRipple }, `${at}+=0.6`);
      tl.to(shapes.map((s) => s.children[i]), { opacity: 1, duration: 0.9, ease: "sine.inOut" }, `${at}+=0.15`)
        .to(cluster, { ...pose(side).cluster, duration: 1.6, ease: "sine.inOut" }, `${at}+=0.2`)
        .to(shapes[0], { ...pose(side).a, duration: 1.6, ease: "sine.inOut" }, "<")
        .to(shapes[1], { ...pose(side).b, duration: 1.6, ease: "sine.inOut" }, "<");
      reveal(i, `${at}+=1.1`);
    }

    tl.addLabel("end");
    // Where each service is fully shown: just before the next one starts to hand over. glideTo (site.js) scrolls
    // here when a link points at a slide, since the slide itself sits inside the pinned stage.
    const shownAt = slides.map((_, i) => (i < n - 1 ? tl.labels[`out${i + 1}`] : tl.labels.end) - 0.05);
    slides.forEach((s, i) => {
      s.scrollTarget = () => {
        const st = tl.scrollTrigger;
        return st.start + (st.end - st.start) * (shownAt[i] / tl.duration());
      };
    });
    hide(parts[n - 1], "end");
    tl.to(cluster, { opacity: 0, y: -90, duration: 1 }, "end+=0.15");
    // Slow drift inside the shapes spans the whole sequence; added last so it doesn't stretch earlier holds.
    tl.fromTo(shapes.flatMap((s) => [...s.children]), { yPercent: -6 }, { yPercent: 6, ease: "none", duration: tl.duration() }, 0);

    return () => {
      slides.forEach((s) => delete s.scrollTarget);
      cluster.remove();
      section.classList.remove("is-pinned");
      slides.forEach((s) => s.classList.remove("is-current"));
    };
  });

  mm.add("(max-width: 900px)", () => {
    slides.forEach((s) => tideReveal(gsap, s.querySelector(".svc__media"), { trigger: s, start: "top 85%" }));
    slides.forEach((s) =>
      gsap.from(s.children, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: s, start: "top 85%" },
      }),
    );
  });
}

// Certifications: panels rise in sequence from a clipped base; the open panel's plate settles last.
function certsReveal(section) {
  if (!section) return;
  const list = section.querySelector(".certs__panels");
  gsap.fromTo(
    list.querySelectorAll(".cpanel"),
    { y: 120, opacity: 0, clipPath: "inset(30% 0% 0% 0% round 18px)" },
    {
      y: 0,
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0% round 18px)",
      clearProps: "clipPath",
      duration: 1.4,
      stagger: 0.07,
      ease: "expo.out",
      scrollTrigger: { trigger: list, start: "top 85%" },
    },
  );
}

// Green initiatives: the coverflow rises into place as it scrolls into view, then its controls follow. (Which photo
// faces the viewer is coverflow.js; the photos' own 3D placement is CSS, so only the whole gallery is moved here.)
function greenReveal(section) {
  if (!section) return;
  const cover = section.querySelector(".cover");
  gsap
    .timeline({ scrollTrigger: { trigger: cover, start: "top 82%", once: true } })
    .from(cover.querySelector(".cover__track"), { y: 90, scale: 0.9, opacity: 0, duration: 1.4, ease: "expo.out" })
    .from(cover.querySelector(".cover__nav"), { y: 20, opacity: 0, duration: 0.8, ease: "expo.out" }, 0.5);
  gsap.from(section.querySelectorAll(".green__tags li"), {
    y: 20,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "expo.out",
    scrollTrigger: { trigger: section.querySelector(".green__tags"), start: "top 90%" },
  });
}

// Testimonials: desktop pins the section and scrolling moves the card row sideways in one straight line until the
// counter reaches SCROLL_CARDS, then the page moves on; the arrows bring in the rest one at a time (and back). The
// row's travel is split into one step per testimonial, so the counter moves by exactly one per arrow press and reads
// n at the end. Only the track's x moves: the scroll part eased by the scrub, the arrow part by its own tween. Narrow
// screens keep the native swipe row (site.js runs its counter and arrows).
const SCROLL_CARDS = 3;

function voicesTrack(section) {
  const stage = section.querySelector(".voices__stage");
  const track = section.querySelector(".voices__track");
  const cards = [...track.children];
  const bar = section.querySelector(".voices__progress b");
  const counter = section.querySelector(".voices__progress span");
  const [prev, next] = [-1, 1].map((d) => section.querySelector(`[data-voices-step="${d}"]`));
  const n = cards.length;
  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px)", () => {
    section.classList.add("is-pinned");
    const maxShift = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const step = () => maxShift() / (n - 1);
    const scrollShift = () => Math.min(maxShift(), step() * (SCROLL_CARDS - 1));
    const state = { scroll: 0, extra: 0 };

    const apply = () => {
      const max = maxShift();
      const shift = Math.min(max, Math.max(0, state.scroll + state.extra));
      gsap.set(track, { x: -shift });
      const p = max > 0 ? shift / max : 0;
      bar.style.transform = `scaleX(${(1 + p * (n - 1)) / n})`;
      counter.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, "0");
      prev.disabled = shift <= 1;
      next.disabled = shift >= max - 1;
    };

    gsap.to(state, {
      scroll: () => scrollShift(),
      ease: "none",
      onUpdate: apply,
      scrollTrigger: {
        trigger: stage,
        pin: true,
        start: "top top",
        end: () => `+=${scrollShift()}`,
        scrub: 1.2,
        invalidateOnRefresh: true,
        onRefresh: apply,
        // Scrolling back above the section returns the row to its start.
        onLeaveBack: () => gsap.to(state, { extra: 0, duration: 0.8, ease: "expo.out", onUpdate: apply }),
      },
    });

    // Arrows: one step further along (or back) from wherever the row is, snapped to a step.
    section.voicesStep = (d) => {
      const target = Math.min(maxShift(), Math.max(0, (Math.round((state.scroll + state.extra) / step()) + d) * step()));
      gsap.to(state, { extra: target - state.scroll, duration: 0.9, ease: "expo.out", overwrite: true, onUpdate: apply });
    };
    apply();

    return () => {
      section.classList.remove("is-pinned");
      delete section.voicesStep;
      gsap.set(track, { x: 0 });
    };
  });

  mm.add("(max-width: 900px)", () => {
    gsap.from(cards, {
      x: 80,
      opacity: 0,
      duration: 1.1,
      stagger: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: track, start: "top 85%" },
    });
  });
}

// Insights: each image arrives with the tide (wave-edged reveal, sea.js) while the photo settles from a zoom; copy follows.
// The cards stay in one even row.
function insightsReveal(section) {
  if (!section) return;
  const posts = [...section.querySelectorAll(".post")];
  const enter = { trigger: section.querySelector(".insights__grid"), start: "top 80%" };
  posts.forEach((p, i) => tideReveal(gsap, p.querySelector(".post__media"), { ...enter, delay: i * 0.16 }));
  posts.forEach((p, i) =>
    gsap.from(p.querySelectorAll(".post__meta, h3, .post__excerpt, .post__cta"), {
      y: 36,
      opacity: 0,
      duration: 1,
      delay: 0.45 + i * 0.14,
      stagger: 0.07,
      ease: "expo.out",
      scrollTrigger: enter,
    }),
  );
  gsap.from(section.querySelector(".insights__all"), {
    x: 40,
    opacity: 0,
    duration: 1,
    ease: "expo.out",
    scrollTrigger: { trigger: section, start: "top 80%" },
  });

}

function portsReveal(section) {
  if (!section) return;
  // The map's unfold (flat → tilted, zooming in) is driven by ports.js; here it only fades up.
  const trigger = { trigger: section, start: "top 70%" };
  gsap.from(section.querySelector(".ports__map"), {
    opacity: 0,
    duration: 1.8,
    ease: "power2.out",
    scrollTrigger: trigger,
  });
  gsap.from(section.querySelectorAll(".ports__list, .ports__controls, .port-detail"), {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "expo.out",
    scrollTrigger: trigger,
  });
}

// Offices, contact and footer: 3D card rise, pointer glow, contact card unfold, footer scene.
function closingSections() {
  const offices = document.querySelector(".offices");
  if (offices) {
    const grid = { trigger: offices.querySelector(".offices__grid"), start: "top 85%" };
    gsap.from(offices.querySelectorAll(".office"), {
      y: 120,
      rotationX: -35,
      opacity: 0,
      transformOrigin: "50% 100%",
      duration: 1.3,
      stagger: 0.15,
      ease: "expo.out",
      scrollTrigger: grid,
    });
    gsap.from(offices.querySelectorAll(".office__flag"), {
      scale: 0,
      rotation: -30,
      duration: 0.9,
      delay: 0.35,
      stagger: 0.15,
      ease: "back.out(2)",
      scrollTrigger: grid,
    });
  }

  document.querySelectorAll(".office").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }),
  );

  // Footer: footage drifts against the scroll, the brand line rises out of the water, columns follow.
  const scene = document.querySelector(".footer__scene");
  if (scene) {
    gsap.fromTo(
      scene.querySelectorAll(".footer__poster, .footer__video"),
      { yPercent: -6 },
      { yPercent: 6, ease: "none", scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.from(scene.querySelectorAll(".footer__hero .eyebrow, .footer__slogan span, .footer__slogan em, .footer__sub, .footer__hero .btn"), {
      y: 60,
      opacity: 0,
      filter: "blur(8px)",
      duration: 1.3,
      stagger: 0.12,
      ease: "expo.out",
      scrollTrigger: { trigger: scene, start: "top 70%" },
    });
    const cols = document.querySelectorAll(".footer__grid > *, .footer__office");
    gsap.from(cols, {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.08,
      ease: "expo.out",
      scrollTrigger: { trigger: ".footer__grid", start: "top 88%" },
    });
  }
}

// Diving: sections without footage or a photo background ([data-dive]) get a water layer that makes scrolling down
// feel like sinking through the sea:
//   • shafts of light from the surface, brightest as the section arrives and fading as you go deeper
//   • two layers of drifting particles that rise past at different speeds (parallax), so you seem to descend
//   • the water closing in darker towards the section's end
// The layer sits behind the content, is click-through and hidden from assistive tech.
const DIVE_FX = `<div class="dive-fx__rays"></div><div class="dive-fx__snow dive-fx__snow--far"></div><div class="dive-fx__snow dive-fx__snow--near"></div><div class="dive-fx__deep"></div>`;

function diveSection(section) {
  const fx = document.createElement("div");
  fx.className = "dive-fx";
  fx.setAttribute("aria-hidden", "true");
  fx.innerHTML = DIVE_FX;
  section.prepend(fx);
  const q = (s) => fx.querySelector(s);
  const across = { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.8 };

  // Light from the surface: swells in as the section arrives, then fades and slants as you sink.
  gsap
    .timeline({ scrollTrigger: across })
    .fromTo(q(".dive-fx__rays"), { opacity: 0, xPercent: -4 }, { opacity: 1, xPercent: 0, ease: "sine.out", duration: 0.35 })
    .to(q(".dive-fx__rays"), { opacity: 0, xPercent: 6, skewX: -6, ease: "sine.in", duration: 0.65 });
  // Particles rise past (they move up faster than the page): far layer slow, near layer quick.
  gsap.fromTo(q(".dive-fx__snow--far"), { yPercent: 0 }, { yPercent: -12, ease: "none", scrollTrigger: across });
  gsap.fromTo(q(".dive-fx__snow--near"), { yPercent: 0 }, { yPercent: -26, ease: "none", scrollTrigger: across });
  // Deeper water closes in towards the end of the section.
  gsap.fromTo(q(".dive-fx__deep"), { opacity: 0 }, {
    opacity: 1,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top 60%", end: "bottom 40%", scrub: 0.8 },
  });
}

// Section labels: a short line draws in, then the letters arrive one by one while the tracking tightens.
function eyebrowReveal(el) {
  if (el.children.length) return; // labels with their own markup (status dots) are left alone
  const chars = split(el, "char");
  // The label is a flex row (line + text): keep the letters together as one item, and each word's letters in an
  // unbreakable group so a long label wraps between words, never inside one.
  const text = document.createElement("span");
  let word = null;
  chars.forEach((c) => {
    if (c.textContent === " ") {
      text.append(c);
      word = null;
      return;
    }
    if (!word) {
      word = document.createElement("span");
      word.style.display = "inline-block";
      word.style.whiteSpace = "nowrap";
      text.append(word);
    }
    word.append(c);
  });
  el.append(text);
  el.classList.add("eyebrow--line");
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  tl.fromTo(el, { "--line": 0 }, { "--line": 1, duration: 0.9, ease: "expo.out" }, 0)
    .from(chars, { opacity: 0, x: 14, filter: "blur(6px)", duration: 0.7, stagger: 0.022, ease: "power3.out" }, 0.1);
}

// Cards light up under the pointer: a soft light follows the cursor (an added click-through layer that reads
// --mx / --my, so it never clashes with a card's own background or pseudo-elements).
function cardGlow() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  document.querySelectorAll(".svc-method, .svc-adv__item, .svc-card, .pg-vm__card, .quote, .post").forEach((el) => {
    const light = document.createElement("i");
    light.className = "glow__light";
    light.setAttribute("aria-hidden", "true");
    el.classList.add("glow");
    el.append(light);
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      light.style.setProperty("--mx", `${e.clientX - r.left}px`);
      light.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// Word-by-word rise; only plain-text headings use data-split so inline markup is never lost.
function splitReveal(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", words.join(" "));
  el.replaceChildren(
    ...words.flatMap((w, i) => {
      const outer = document.createElement("span");
      const inner = document.createElement("span");
      outer.className = "sw";
      outer.setAttribute("aria-hidden", "true");
      inner.textContent = w;
      outer.append(inner);
      return i ? [" ", outer] : [outer];
    }),
  );
  // Words glide up out of their masks one after another, fading in as they rise.
  gsap.from(el.querySelectorAll(".sw > span"), {
    yPercent: 105,
    opacity: 0,
    duration: 1.4,
    ease: "expo.out",
    stagger: 0.07,
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
}

function parallax(el) {
  const amount = Number(el.dataset.parallax) || 10;
  gsap.fromTo(
    el,
    { yPercent: -amount },
    {
      yPercent: amount,
      ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}
