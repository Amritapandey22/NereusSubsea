// Coverflow gallery: one item faces the viewer in the middle, its neighbours stand turned away on either side and
// the rest wait out of sight. Arrows, a swipe / drag, the arrow keys or a click on a neighbour change the item, and
// it advances by itself while on screen and not being used. The look is CSS (.cover in styles.css), driven by each
// item's --d (its signed distance from the middle, wrapped so the row is endless).
import { reduceMotion } from "./site.js";

const AUTO_MS = 4500;

export function initCoverflow(root) {
  const items = [...root.querySelectorAll(".cover__item")];
  const dots = [...root.querySelectorAll(".cover__dots i")];
  const n = items.length;
  if (n < 2) return;
  let index = 0;
  let last = items.map(() => 0);

  const place = () => {
    items.forEach((item, i) => {
      let d = i - index;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      // An item that wraps round to the other end would sweep across the front: move it unseen, then fade it in.
      const wraps = Math.abs(d - last[i]) > 1;
      if (wraps) item.classList.add("is-jump");
      item.style.setProperty("--d", d);
      item.style.setProperty("--abs", Math.abs(d));
      item.classList.toggle("is-current", d === 0);
      item.classList.toggle("is-off", Math.abs(d) > 1);
      item.setAttribute("aria-hidden", String(d !== 0));
      if (wraps) {
        void item.offsetWidth;
        item.classList.remove("is-jump");
      }
      last[i] = d;
    });
    dots.forEach((dot, i) => dot.classList.toggle("is-on", i === index));
  };
  const go = (to) => {
    index = ((to % n) + n) % n;
    place();
  };

  root.classList.add("is-cover");
  place();

  root.querySelectorAll("[data-cover-step]").forEach((button) =>
    button.addEventListener("click", () => {
      go(index + Number(button.dataset.coverStep));
      rest();
    }),
  );
  root.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    go(index + (e.key === "ArrowRight" ? 1 : -1));
    rest();
  });

  /* ---------- Swipe / drag; a plain click on a neighbour brings it to the middle ---------- */
  const track = root.querySelector(".cover__track");
  let startX = null;
  track.addEventListener("pointerdown", (e) => (startX = e.clientX));
  track.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    else {
      const item = e.target.closest(".cover__item");
      if (item && !item.classList.contains("is-current")) go(items.indexOf(item));
    }
    rest();
  });
  track.addEventListener("pointercancel", () => (startX = null));

  /* ---------- Advances by itself while on screen and left alone ---------- */
  let timer = 0;
  let visible = false;
  let hover = false;
  const play = () => {
    clearInterval(timer);
    if (reduceMotion || !visible || hover || document.hidden) return;
    timer = setInterval(() => go(index + 1), AUTO_MS);
  };
  // After the visitor acts, the wait starts again from zero.
  function rest() {
    play();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  }, { threshold: 0.4 }).observe(root);
  root.addEventListener("pointerenter", () => ((hover = true), play()));
  root.addEventListener("pointerleave", () => ((hover = false), play()));
  root.addEventListener("focusin", () => ((hover = true), play()));
  root.addEventListener("focusout", () => ((hover = false), play()));
  document.addEventListener("visibilitychange", play);
}
