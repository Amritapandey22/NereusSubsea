// Runtime shared by every page: floating nav, in-page glide, depth for the ocean layer, reveal-on-scroll,
// the enquiry dialog, footer footage, and the lazily loaded motion (GSAP + Lenis) and ocean ambience.
// Each page's entry (scripts/pages/*.js) imports this, then adds its own sections and passes its scroll animations to
// startSite. Browser-only: it reads the DOM as it loads, so it is imported from PageScript after the page has hydrated.
// Styles are imported by the app (src/app/layout.tsx and each page), not from here.

export const root = document.documentElement;
export const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const connection = navigator.connection;
export const liteData = Boolean(connection && (connection.saveData || /2g/.test(connection.effectiveType || "")));
export const allowVideo = !reduceMotion && !liteData;

if (reduceMotion) root.classList.add("reduce-motion");

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Filled in once motion.js has loaded; pages read site.motion (null until then, and always null for
// reduced motion / Save-Data).
export const site = { motion: null };

export const afterLoad = (fn) => {
  const run = () => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 200));
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
};

/* ---------- Footer footage: fetched near the footer, paused off screen ---------- */
const footerVideo = document.getElementById("footerVideo");
if (footerVideo && allowVideo) {
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!footerVideo.src) {
          footerVideo.src = footerVideo.dataset.src;
          footerVideo.addEventListener("playing", () => footerVideo.classList.add("is-playing"), { once: true });
        }
        footerVideo.play().catch(() => {});
      } else if (footerVideo.src) footerVideo.pause();
    },
    { rootMargin: "300px 0px" },
  ).observe(footerVideo);
}

/* ---------- Nav: Menu opens the left-hand drawer; scrim, ×, Esc or a link closes it ---------- */
const nav = document.getElementById("nav");
const navMenu = document.getElementById("navMenu");
const navPanel = document.getElementById("navPanel");

function setNav(open, { returnFocus = false } = {}) {
  navPanel.classList.toggle("is-open", open);
  navMenu.setAttribute("aria-expanded", String(open));
  navMenu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navPanel.inert = !open;
  root.classList.toggle("is-locked", open);
  if (open) {
    site.motion?.lenis.stop();
    setTimeout(() => navPanel.querySelector(".drawer__links a")?.focus({ preventScroll: true }), reduceMotion ? 0 : 350);
  } else {
    site.motion?.lenis.start();
    if (returnFocus) navMenu.focus({ preventScroll: true });
  }
}
navMenu.addEventListener("click", () => setNav(!navPanel.classList.contains("is-open")));
navPanel.addEventListener("click", (e) => {
  if (e.target.closest("[data-close-nav]")) setNav(false, { returnFocus: true });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navPanel.classList.contains("is-open")) setNav(false, { returnFocus: true });
});

/* ---------- Bar tucks away while scrolling down, returns on scroll up ---------- */
let lastY = window.scrollY;
window.addEventListener(
  "scroll",
  () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) < 6) return;
    nav.classList.toggle("is-tucked", y > lastY && y > 120);
    lastY = y;
  },
  { passive: true },
);

/* ---------- In-page links: nearby targets glide; far ones are jumped to ---------- */
// A long glide drags every section in between past the visitor, with their scroll animations playing at speed. So a
// target more than a screen or so away is jumped to behind a brief veil of water colour; a close one still glides.
const NEAR_SCREENS = 1.25;
const VEIL_MS = 220;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// Where to scroll for an element: its top under the bar, or, for a slide inside a pinned sequence (the homepage
// services on desktop), the point in the sequence where it is shown (set by motion.js).
const scrollYFor = (el, offset = 64) =>
  !el ? 0 : el.scrollTarget ? el.scrollTarget() : el.getBoundingClientRect().top + window.scrollY - offset;

let veil = null;
let jumpTimer = 0;
function jumpTo(el, offset) {
  if (!veil) {
    veil = Object.assign(document.createElement("div"), { className: "jump-veil" });
    veil.setAttribute("aria-hidden", "true");
    document.body.append(veil);
    void veil.offsetWidth; // so its first fade-in is animated
  }
  veil.classList.add("is-on");
  clearTimeout(jumpTimer);
  jumpTimer = setTimeout(() => {
    // Measured now, under the veil, in case the page changed height while it faded in.
    const y = scrollYFor(el, offset);
    if (site.motion) site.motion.jump(y);
    else window.scrollTo({ top: y, behavior: "instant" });
    // Two frames for the page to paint where it has landed, then lift the veil.
    requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.remove("is-on")));
  }, VEIL_MS);
}

export function glideTo(target, offset = 64) {
  const el = target === "#top" ? null : typeof target === "string" ? document.querySelector(target) : target;
  if (target === "#top" ? false : !el) return;
  const y = scrollYFor(el, offset);
  const distance = Math.abs(y - window.scrollY);
  if (reduceMotion) return void window.scrollTo({ top: y, behavior: "instant" });
  if (distance > window.innerHeight * NEAR_SCREENS) return jumpTo(el, offset);
  if (!site.motion) return void window.scrollTo({ top: y, behavior: "smooth" });
  const duration = clamp(0.8 + (distance / window.innerHeight) * 0.4, 0.8, 1.3);
  site.motion.lenis.scrollTo(y, { duration, easing: easeInOutCubic });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || a.getAttribute("href") === "#" || a.hasAttribute("data-enquire")) return;
  e.preventDefault();
  const inMenu = navPanel.contains(a);
  if (inMenu) setNav(false);
  // From the menu, let the pill start folding away before the page starts moving.
  setTimeout(() => glideTo(a.getAttribute("href")), inMenu && !reduceMotion ? 300 : 0);
});

/* ---------- Depth: 0 at the surface (top) → 1 at the sea floor (bottom); drives the .ocean layer ---------- */
let depthTicking = false;
const setDepth = () => {
  depthTicking = false;
  const max = root.scrollHeight - window.innerHeight;
  root.style.setProperty("--depth", clamp(max > 0 ? window.scrollY / max : 0).toFixed(3));
};
window.addEventListener(
  "scroll",
  () => {
    if (!depthTicking) {
      depthTicking = true;
      requestAnimationFrame(setDepth);
    }
  },
  { passive: true },
);
window.addEventListener("resize", setDepth);
setDepth();

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        revealObserver.unobserve(e.target);
      }
    }),
  { threshold: 0.2 },
);
document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

/* ---------- Testimonials row: counter, bar and arrows for the native swipe row. On desktop motion.js pins the
   section and drives them instead (section.voicesStep). ---------- */
document.querySelectorAll(".voices").forEach((section) => {
  const viewport = section.querySelector(".voices__viewport");
  const cards = [...section.querySelector(".voices__track").children];
  const n = cards.length;
  const index = section.querySelector(".voices__progress span");
  const bar = section.querySelector(".voices__progress b");
  const [prev, next] = [-1, 1].map((d) => section.querySelector(`[data-voices-step="${d}"]`));
  const sync = () => {
    const max = viewport.scrollWidth - viewport.clientWidth;
    const p = max > 0 ? viewport.scrollLeft / max : 0;
    index.textContent = String(Math.round(p * (n - 1)) + 1).padStart(2, "0");
    bar.style.transform = `scaleX(${(1 + p * (n - 1)) / n})`;
    prev.disabled = viewport.scrollLeft <= 1;
    next.disabled = viewport.scrollLeft >= max - 1;
  };
  viewport.addEventListener("scroll", sync, { passive: true });
  [prev, next].forEach((button) =>
    button.addEventListener("click", () => {
      const d = Number(button.dataset.voicesStep);
      if (section.voicesStep) return section.voicesStep(d);
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      viewport.scrollBy({ left: d * step, behavior: reduceMotion ? "auto" : "smooth" });
    }),
  );
  sync();
});

/* ---------- Enquiry forms ---------- */
// The same form (components/layout/EnquiryForm) appears in the enquiry dialog on every page and inline on the Contact
// page. wireEnquiryForm finds one copy inside `scope` through its data-enq-* hooks and handles the quick check,
// validation, sending and the thank-you panel.
const ENQUIRY_ENDPOINT = "/api/enquiry";
const DONE_COPY = {
  sent: ["Enquiry sent", "Your enquiry has reached our team. The nearest branch will reply with a plan."],
  email: ["Enquiry ready", "Your email app has opened with the enquiry filled in. Press send and the nearest branch will reply."],
};

function wireEnquiryForm(scope) {
  const form = scope.querySelector("[data-enq-form]");
  const done = scope.querySelector("[data-enq-done]");
  const error = scope.querySelector("[data-enq-error]");
  const answer = scope.querySelector("[data-enq-answer]");
  const submit = form.querySelector("[type=submit]");
  let captcha = 0;
  let sending = false;

  const newCaptcha = () => {
    const a = 1 + Math.floor(Math.random() * 9);
    const b = 1 + Math.floor(Math.random() * 9);
    captcha = a + b;
    scope.querySelector("[data-enq-sum]").textContent = `${a} + ${b}`;
    answer.value = "";
  };
  const clearErrors = () => {
    error.textContent = "";
    form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
  };
  // Back to an empty form (after the thank-you panel has been shown).
  const reset = () => {
    done.hidden = true;
    form.hidden = false;
    form.reset();
    clearErrors();
    newCaptcha();
  };
  const setSending = (on) => {
    sending = on;
    submit.disabled = on;
    submit.textContent = on ? "Sending…" : "Submit";
  };

  scope.querySelector("[data-enq-refresh]").addEventListener("click", newCaptcha);
  scope.querySelector("[data-enq-again]")?.addEventListener("click", () => {
    reset();
    form.querySelector("input")?.focus({ preventScroll: true });
  });
  form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    let firstBad = null;
    form.querySelectorAll("[required]").forEach((field) => {
      const bad = !field.checkValidity();
      field.setAttribute("aria-invalid", String(bad));
      if (bad && !firstBad) firstBad = field;
    });
    if (!firstBad && Number(answer.value) !== captcha) {
      firstBad = answer;
      answer.setAttribute("aria-invalid", "true");
      error.textContent = "That sum isn't right — please try again.";
      newCaptcha();
    } else {
      error.textContent = firstBad ? "Please complete the highlighted fields." : "";
    }
    if (firstBad) return firstBad.focus();

    const data = new FormData(form);
    data.delete("captcha");
    // The site's own server (src/app/api/enquiry) creates the Lead in Zoho CRM. If it can't be reached, or the CRM
    // turns the enquiry down, the enquiry is handed to the visitor's email app instead, so it is never lost.
    setSending(true);
    let sent = false;
    try {
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (res.status === 422) {
        // The server checks the same fields again; show what it rejected.
        const { fields = [] } = await res.json().catch(() => ({}));
        fields.forEach((name) => form.elements[name]?.setAttribute("aria-invalid", "true"));
        error.textContent = "Please check the highlighted fields.";
        setSending(false);
        return form.querySelector('[aria-invalid="true"]')?.focus();
      }
      sent = res.ok;
    } catch {
      sent = false;
    }
    setSending(false);
    if (!sent) {
      const lines = [
        ["Name", data.get("fullname")],
        ["Company", data.get("company")],
        ["Phone", data.get("phone")],
        ["Email", data.get("email")],
        ["Service", data.get("interest")],
        ["Requirements", data.get("message")],
      ].filter(([, v]) => v);
      const body = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
      const subject = `Enquiry — ${data.get("interest")} — ${data.get("company")}`;
      window.location.href = `mailto:enquiry@nereussubsea.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    const [label, note] = DONE_COPY[sent ? "sent" : "email"];
    scope.querySelector("[data-enq-done-label]").textContent = label;
    scope.querySelector("[data-enq-done-note]").textContent = note;
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });

  newCaptcha();
  return { form, done, newCaptcha, clearErrors, reset };
}

/* ---------- Enquiry dialog ---------- */
const enquiry = document.getElementById("enquiry");
const enquiryWash = enquiry.querySelector(".enquiry__wash");
const enquiryPanel = enquiry.querySelector(".enquiry__panel");
const dialogForm = wireEnquiryForm(enquiry);
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
let enquiryTrigger = null;
let washAt = "at 50% 50%";

export function openEnquiry(trigger) {
  enquiryTrigger = trigger;
  const r = trigger.getBoundingClientRect();
  washAt = `at ${Math.round(r.left + r.width / 2)}px ${Math.round(r.top + r.height / 2)}px`;
  dialogForm.newCaptcha();
  dialogForm.clearErrors();
  // A trigger can preselect the service (data-service), e.g. from a service page.
  if (trigger.dataset.service) dialogForm.form.elements.interest.value = trigger.dataset.service;
  enquiry.showModal();
  root.classList.add("is-locked");
  site.motion?.lenis.stop();
  if (reduceMotion) {
    enquiryWash.style.clipPath = "none";
  } else {
    enquiryWash.animate([{ clipPath: `circle(0px ${washAt})` }, { clipPath: `circle(150vmax ${washAt})` }], {
      duration: 800,
      easing: EASE,
      fill: "forwards",
    });
    enquiryPanel.animate(
      [
        { opacity: 0, transform: "translateY(60px) scale(0.97)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 900, delay: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    [...enquiry.querySelectorAll(".enquiry__intro > *, .enquiry__form > :not([type=hidden])")].forEach((el, i) =>
      el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], {
        duration: 700,
        delay: 420 + i * 45,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }),
    );
  }
  setTimeout(() => dialogForm.form.elements.fullname.focus({ preventScroll: true }), reduceMotion ? 0 : 500);
}

function closeEnquiry() {
  if (!enquiry.open) return;
  const done = () => {
    enquiry.close();
    root.classList.remove("is-locked");
    site.motion?.lenis.start();
    if (!dialogForm.done.hidden) dialogForm.reset();
    enquiryTrigger?.focus({ preventScroll: true });
  };
  if (reduceMotion) return done();
  enquiryPanel.animate([{ opacity: 1 }, { opacity: 0, transform: "translateY(30px)" }], { duration: 260, easing: "ease-in", fill: "forwards" });
  enquiryWash
    .animate([{ clipPath: `circle(150vmax ${washAt})` }, { clipPath: `circle(0px ${washAt})` }], { duration: 600, delay: 160, easing: EASE, fill: "forwards" })
    .finished.then(() => {
      enquiry.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      done();
    });
}

document.querySelectorAll("[data-enquire]").forEach((el) =>
  el.addEventListener("click", (e) => {
    e.preventDefault();
    openEnquiry(el);
  }),
);
enquiry.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeEnquiry();
});
enquiry.addEventListener("click", (e) => {
  if (e.target === enquiry || e.target === enquiryWash || e.target.closest("[data-close]")) closeEnquiry();
});

// Inline copies of the form (Contact page).
document.querySelectorAll("[data-enquiry-inline]").forEach(wireEnquiryForm);

// The footer (and its year) is left out on some pages.
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Motion (smooth scroll + scroll-linked animation) and ocean ambience, after first paint ---------- */
// pageMotion({ gsap, ScrollTrigger, lenis }) adds a page's own scroll animations before triggers are measured.
export function startSite({ pageMotion } = {}) {
  if (reduceMotion || liteData) return;
  afterLoad(() =>
    import("./motion.js").then((m) => {
      site.motion = m.initMotion(pageMotion);
      // Arriving with a #section in the address (e.g. a menu link from another page): the browser scrolled there
      // before the pinned sections were laid out, so go there again now that they are.
      const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) site.motion.jump(scrollYFor(target));
    }),
  );
  // Pages that leave out the .ocean layer skip the ambience.
  if (document.getElementById("oceanSnow")) afterLoad(() => import("./ocean.js").then((m) => m.initOcean()));
}
