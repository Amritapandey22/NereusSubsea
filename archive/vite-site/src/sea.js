// Sea-themed reveals, shared by every page (loaded with motion.js, so only when motion is allowed):
//  • tideReveal: an image surfaces from the deep: a soft water line rises through its frame while the photo eases
//    out of a zoom, blur and shadow.
//  • linesReveal: body copy rises line by line out of masks; the original markup is restored afterwards so it
//    re-wraps normally on resize.

/* ---------- Image reveal ---------- */
// The photo surfaces from the deep: a soft, feathered water line rises through the frame (a gradient mask, so the
// edge is smooth at any size) while the picture eases out of a slight zoom, blur and shadow. Every value ends
// exactly at its resting state, so removing the mask and filter afterwards changes nothing on screen.
const FEATHER = 22; // height of the soft edge, % of the frame

export function tideReveal(gsap, frame, { trigger = frame, start = "top 85%", delay = 0 } = {}) {
  const img = frame.querySelector("img");
  const st = { p: 0 };
  const mask = () => {
    const edge = st.p * (100 + FEATHER) - FEATHER;
    const m = `linear-gradient(to top, #000 ${edge.toFixed(2)}%, transparent ${(edge + FEATHER).toFixed(2)}%)`;
    frame.style.webkitMaskImage = m;
    frame.style.maskImage = m;
  };
  mask();
  const tl = gsap.timeline({
    delay,
    scrollTrigger: { trigger, start, once: true },
    onComplete: () => {
      frame.style.webkitMaskImage = "";
      frame.style.maskImage = "";
    },
  });
  tl.to(st, { p: 1, duration: 1.6, ease: "power3.inOut", onUpdate: mask }, 0);
  if (img)
    tl.fromTo(
      img,
      { scale: 1.16, filter: "blur(12px) brightness(0.65)" },
      { scale: 1, filter: "blur(0px) brightness(1)", duration: 2.2, ease: "expo.out", clearProps: "filter" },
      0.05,
    );
  return tl;
}

/* ---------- Body copy: line-by-line rise ---------- */
export function linesReveal(gsap, el, { trigger = el, start = "top 88%", delay = 0 } = {}) {
  const original = el.innerHTML;
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", words.join(" "));
  const spans = words.map((w) => Object.assign(document.createElement("span"), { textContent: w }));
  el.replaceChildren(...spans.flatMap((s, i) => (i ? [" ", s] : [s])));
  // Group the words by the line they wrapped onto, then give each line its own mask.
  const lines = [];
  let top = null;
  spans.forEach((s) => {
    if (s.offsetTop !== top) {
      top = s.offsetTop;
      lines.push([]);
    }
    lines[lines.length - 1].push(s.textContent);
  });
  const inners = lines.map((line) => {
    const mask = document.createElement("span");
    const inner = document.createElement("span");
    mask.className = "ln";
    mask.setAttribute("aria-hidden", "true");
    inner.textContent = line.join(" ");
    mask.append(inner);
    return [mask, inner];
  });
  el.replaceChildren(...inners.map(([mask]) => mask));
  gsap.from(
    inners.map(([, inner]) => inner),
    {
      yPercent: 105,
      opacity: 0,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.08,
      delay,
      scrollTrigger: { trigger, start, once: true },
      onComplete: () => {
        // Keep the finished lines (swapping markup back here would jump a frame); only if the text box changes width
        // later does the original markup return, so it re-wraps normally.
        const width = el.clientWidth;
        const ro = new ResizeObserver(() => {
          if (Math.abs(el.clientWidth - width) < 1) return;
          ro.disconnect();
          el.innerHTML = original;
          el.removeAttribute("aria-label");
        });
        ro.observe(el);
      },
    },
  );
}
