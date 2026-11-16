// Runtime shared by every page: floating nav, in-page glide, depth for the ocean layer, reveal-on-scroll,
// the enquiry dialog, footer footage, and the lazily loaded motion (GSAP + Lenis) and ocean ambience.
// Each page's entry imports this, then adds its own sections and passes its scroll animations to startSite.
import "./styles.css";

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

/* ---------- In-page links: one eased glide, longer for longer distances ---------- */
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export function glideTo(target, offset = 64) {
  const el = target === "#top" ? null : typeof target === "string" ? document.querySelector(target) : target;
  if (target === "#top" ? false : !el) return;
  if (!site.motion) {
    (el || root).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  const y = el ? el.getBoundingClientRect().top + window.scrollY - offset : 0;
  const distance = Math.abs(y - window.scrollY);
  const duration = clamp(1.1 + (distance / window.innerHeight) * 0.28, 1.5, 3.6);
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

/* ---------- Enquiry dialog: same fields as the live site's form ---------- */
const enquiry = document.getElementById("enquiry");
const enquiryForm = document.getElementById("enquiryForm");
const enquiryDone = document.getElementById("enquiryDone");
const enquiryWash = enquiry.querySelector(".enquiry__wash");
const enquiryPanel = enquiry.querySelector(".enquiry__panel");
const enqError = document.getElementById("enqError");
const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
let enquiryTrigger = null;
let washAt = "at 50% 50%";
let captcha = 0;

function newCaptcha() {
  const a = 1 + Math.floor(Math.random() * 9);
  const b = 1 + Math.floor(Math.random() * 9);
  captcha = a + b;
  document.getElementById("enqSum").textContent = `${a} + ${b}`;
  document.getElementById("enqAnswer").value = "";
}
document.getElementById("enqRefresh").addEventListener("click", newCaptcha);

export function openEnquiry(trigger) {
  enquiryTrigger = trigger;
  const r = trigger.getBoundingClientRect();
  washAt = `at ${Math.round(r.left + r.width / 2)}px ${Math.round(r.top + r.height / 2)}px`;
  newCaptcha();
  enqError.textContent = "";
  enquiryForm.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
  // A trigger can preselect the service (data-service), e.g. from a service page.
  if (trigger.dataset.service) document.getElementById("enqService").value = trigger.dataset.service;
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
  setTimeout(() => document.getElementById("enqName").focus({ preventScroll: true }), reduceMotion ? 0 : 500);
}

function closeEnquiry() {
  if (!enquiry.open) return;
  const done = () => {
    enquiry.close();
    root.classList.remove("is-locked");
    site.motion?.lenis.start();
    if (!enquiryDone.hidden) {
      enquiryDone.hidden = true;
      enquiryForm.hidden = false;
      enquiryForm.reset();
    }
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

enquiryForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let firstBad = null;
  enquiryForm.querySelectorAll("[required]").forEach((field) => {
    const bad = !field.checkValidity();
    field.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = field;
  });
  const answer = document.getElementById("enqAnswer");
  if (!firstBad && Number(answer.value) !== captcha) {
    firstBad = answer;
    answer.setAttribute("aria-invalid", "true");
    enqError.textContent = "That sum isn't right — please try again.";
    newCaptcha();
  } else {
    enqError.textContent = firstBad ? "Please complete the highlighted fields." : "";
  }
  if (firstBad) return firstBad.focus();

  const data = new FormData(enquiryForm);
  data.delete("captcha");
  // Set data-endpoint on the form to post to a backend (e.g. the live enquiry-mail.php); otherwise hand off to email.
  if (enquiryForm.dataset.endpoint) {
    await fetch(enquiryForm.dataset.endpoint, { method: "POST", body: data }).catch(() => {});
  } else {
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
  enquiryForm.hidden = true;
  enquiryDone.hidden = false;
  enquiryDone.focus();
});
enquiryForm.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));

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
    }),
  );
  // Pages that leave out the .ocean layer skip the ambience.
  if (document.getElementById("oceanSnow")) afterLoad(() => import("./ocean.js").then((m) => m.initOcean()));
}
