// Service pages and the other inner pages built from the same blocks (Underwater Hull Cleaning, Ship Agency, UAE
// ports, Company Policy, Careers, Contact). Shared chrome (top bar + drawer, enquiry, footer, motion) comes from
// site.js and the inner-page hero from page.js. This adds: "Read more" blocks, the one-at-a-time FAQ, and the page's
// scroll animations on GSAP + ScrollTrigger + Lenis: leads light up word by word as you read, lists and card grids
// rise in one item after another, and the closing heading rolls in like a wave and floats. (Image, heading and line
// reveals are site-wide: motion.js / sea.js.) Every block is optional: a page uses the ones it has.
import { splitChars } from "../page.js";
import { glideTo, reduceMotion, startSite } from "../site.js";

const title = document.querySelector("[data-chars]");
const chars = title ? splitChars(title) : [];
const ctaTitle = document.getElementById("ctaTitle");
const ctaChars = ctaTitle ? splitChars(ctaTitle) : [];
ctaChars.forEach((c, i) => c.style.setProperty("--c", i));

/* ---------- Words: content copy is wrapped word by word (inline markup kept) for the word-by-word reveal ---------- */
const splitWords = (el) => {
  const words = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    if (!node.nodeValue.trim()) return;
    const frag = document.createDocumentFragment();
    node.nodeValue.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (!part.trim()) return frag.append(part);
      const w = document.createElement("span");
      w.className = "ww";
      w.textContent = part;
      words.push(w);
      frag.append(w);
    });
    node.replaceWith(frag);
  });
  return words;
};

// Unfolded text (Read more, FAQ answers) is revealed in CSS: each paragraph starts a little after the previous one
// and its words follow in order (--w), capped so long passages never lag.
document.querySelectorAll(".rm__more, .faq__a").forEach((block) =>
  block.querySelectorAll("p").forEach((para, p) =>
    splitWords(para).forEach((w, i) => w.style.setProperty("--w", p * 12 + Math.min(i, 90))),
  ),
);

// Text shown up front reveals word by word as it scrolls in (GSAP, below).
const heroLead = document.querySelector(".svc-hero__copy .rm__lead");
const heroWords = heroLead ? splitWords(heroLead) : [];
const leadWords = [...document.querySelectorAll(".svc-sec .rm__lead")].map((el) => [el, splitWords(el)]);
const introWords = [...document.querySelectorAll(".svc-intro, .svc-cta p")].map((el) => [el, splitWords(el)]);

/* ---------- Read more: the first paragraph stays visible; the rest unfolds below it ---------- */
document.querySelectorAll("[data-readmore]").forEach((rm) => {
  const toggle = rm.querySelector(".rm__toggle");
  const more = rm.querySelector(".rm__more");
  const label = toggle.querySelector(".rm__label");
  toggle.addEventListener("click", () => {
    const open = !rm.classList.contains("is-open");
    rm.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Read less" : "Read more";
    more.inert = !open;
    // Folding a long block away can leave the reader below it: bring its start back into view.
    if (!open && rm.getBoundingClientRect().top < 0) glideTo(rm, 140);
  });
});

/* ---------- FAQ: one answer open at a time, animated open and shut ---------- */
const faqs = [...document.querySelectorAll(".faq__item")];
const closeFaq = (item) => {
  item.classList.remove("is-open");
  if (reduceMotion) item.open = false;
  else setTimeout(() => !item.classList.contains("is-open") && (item.open = false), 600);
};
faqs.forEach((item) =>
  item.querySelector("summary").addEventListener("click", (e) => {
    e.preventDefault();
    if (item.classList.contains("is-open")) return closeFaq(item);
    faqs.forEach((other) => other !== item && other.classList.contains("is-open") && closeFaq(other));
    item.open = true;
    requestAnimationFrame(() => item.classList.add("is-open"));
  }),
);

/* ---------- Blog index: topic filter, and cards shown a page at a time ---------- */
const blog = document.querySelector("[data-blog]");
if (blog) {
  const PAGE = 12;
  const cards = [...blog.querySelectorAll("#blogGrid .post")];
  const filters = [...blog.querySelectorAll(".blog__filter")];
  const more = blog.querySelector("#blogMore");
  let topic = "";
  let shown = PAGE;
  const render = () => {
    const matching = cards.filter((card) => !topic || card.dataset.topic === topic);
    cards.forEach((card) => (card.hidden = !matching.slice(0, shown).includes(card)));
    more.hidden = matching.length <= shown;
    more.textContent = `Show more articles (${matching.length - shown} more)`;
  };
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      topic = button.dataset.filter;
      shown = PAGE;
      filters.forEach((b) => {
        b.classList.toggle("is-on", b === button);
        b.setAttribute("aria-pressed", String(b === button));
      });
      render();
    }),
  );
  more.addEventListener("click", () => {
    shown += PAGE;
    render();
  });
  render();
}

/* ---------- UAE ports map: its code is fetched only when the section approaches ---------- */
const uaePorts = document.getElementById("uaePorts");
if (uaePorts) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("../uae-map.js").then((m) => m.initUaeMap(uaePorts));
    },
    { rootMargin: "100% 0px" },
  );
  observer.observe(uaePorts);
}

/* ---------- Scroll animation (GSAP + ScrollTrigger, loaded after first paint by site.js) ---------- */
startSite({
  pageMotion({ gsap }) {
    // Hero: title characters rise, then the copy.
    const has = (selector) => document.querySelector(selector) !== null;
    // Sideways travel is sized to the screen, so cards never start further out than a phone is wide.
    const slide = Math.min(120, window.innerWidth * 0.2);
    gsap.from(chars, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.018, ease: "expo.out" });
    const wordIn = { opacity: 0, yPercent: 40, filter: "blur(6px)", duration: 0.8, stagger: 0.022, ease: "power3.out" };
    gsap.from(heroWords, { ...wordIn, delay: 0.6 });
    // Whatever else the hero holds (subtitle, buttons) follows the title in.
    gsap.from(".inner-hero__sub, .svc-hero__copy .rm__actions, .inner-hero__actions", {
      y: 24,
      opacity: 0,
      duration: 1,
      delay: heroWords.length ? 1.4 : 0.7,
      stagger: 0.12,
      ease: "expo.out",
    });

    // Section leads light up word by word as they are read, tied to the scroll position (scrubbed).
    leadWords.forEach(([el, words]) =>
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        // Fully lit by the time the paragraph reaches the reading zone, so it never rests half-dimmed.
        { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 92%", end: "bottom 72%", scrub: 0.8 } },
      ),
    );
    // Intros resolve from blur word by word; Read more toggles rise in.
    introWords.forEach(([el, words]) => gsap.from(words, { ...wordIn, scrollTrigger: { trigger: el, start: "top 88%" } }));
    gsap.utils.toArray(".svc-sec .rm__actions").forEach((el) =>
      gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }),
    );

    // Advantages: cards are grouped into rows by their rendered position (3, 2 or 1 per row depending on width);
    // each row slides in card by card, alternate rows from opposite sides.
    const rows = [];
    gsap.utils.toArray(".svc-adv__item").forEach((card) => {
      const row = rows.find((r) => r.top === card.offsetTop);
      row ? row.cards.push(card) : rows.push({ top: card.offsetTop, cards: [card] });
    });
    rows.forEach(({ cards }, i) =>
      gsap.from(i % 2 ? [...cards].reverse() : cards, {
        x: i % 2 ? slide : -slide,
        opacity: 0,
        duration: 1.1,
        stagger: 0.18,
        ease: "expo.out",
        scrollTrigger: { trigger: cards[0], start: "top 85%" },
      }),
    );

    // Lists and card grids marked data-stagger: their items rise in one after another. data-stagger="side" makes
    // them arrive from alternate sides instead.
    gsap.utils.toArray("[data-stagger]").forEach((list) => {
      const side = list.dataset.stagger === "side";
      [...list.children].forEach((item, i) =>
        gsap.from(item, {
          x: side ? (i % 2 ? slide : -slide) * 0.6 : 0,
          y: side ? 0 : 44,
          opacity: 0,
          duration: 1,
          // Items on screen together follow each other; the delay wraps so long lists never lag.
          delay: (i % 6) * 0.07,
          ease: "expo.out",
          scrollTrigger: { trigger: item, start: "top 92%" },
        }),
      );
    });

    // Numbers marked data-count count up from zero as they scroll into view (Careers highlights).
    gsap.utils.toArray("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count);
      const n = { v: 0 };
      el.textContent = "0";
      gsap.to(n, {
        v: end,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => (el.textContent = String(Math.round(n.v))),
      });
    });

    // Role band (Careers): each row's track drifts further along as the page scrolls, opposite ways.
    gsap.utils.toArray(".careers-marquee__row").forEach((row, i) =>
      gsap.fromTo(
        row.querySelector(".careers-marquee__track"),
        { xPercent: i % 2 ? -12 : 0 },
        {
          xPercent: i % 2 ? 0 : -12,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      ),
    );

    if (has("#faqList")) gsap.from(faqs, { y: 40, opacity: 0, duration: 1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: "#faqList", start: "top 85%" } });
    if (has(".svc-cards")) gsap.from(".svc-card", { y: 60, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".svc-cards", start: "top 82%" } });
    gsap.utils.toArray(".svc-cta__panel").forEach((panel) =>
      gsap.from(panel, { y: 60, scale: 0.96, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: panel, start: "top 88%" } }),
    );
    // Closing heading rolls in letter by letter like a passing wave, then keeps floating gently (CSS, .is-floating).
    if (ctaTitle) gsap.from(ctaChars, {
      yPercent: 110,
      opacity: 0,
      duration: 1.3,
      stagger: { each: 0.022, ease: "sine.inOut" },
      ease: "expo.out",
      scrollTrigger: { trigger: ".svc-cta", start: "top 75%" },
      onComplete: () => {
        gsap.set(ctaChars, { clearProps: "transform" });
        ctaTitle.classList.add("is-floating");
      },
    });
  },
});
