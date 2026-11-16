// Underwater ambience, loaded after first paint: drifting particles ("marine snow") that slowly sink and
// shift with scrolling (nearer motes move more, so scrolling feels like moving through water), plus
// cursor ripples on desktop. Both live in the fixed, click-through .ocean layer.
export function initOcean() {
  const canvas = document.getElementById("oceanSnow");
  if (!canvas) return;
  const layer = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;
  let motes = [];

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    motes = Array.from({ length: w < 700 ? 28 : 64 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.5 + Math.random() * 1.4,
      z: 0.3 + Math.random() * 0.7, // nearness: nearer motes are larger, brighter and move more
      a: 0.15 + Math.random() * 0.35,
      ph: Math.random() * Math.PI * 2,
    }));
  }
  resize();
  window.addEventListener("resize", resize);

  let raf = 0;
  let last = performance.now();
  let lastY = window.scrollY;

  function frame(now) {
    raf = 0;
    const dt = Math.min(50, now - last) / 1000;
    last = now;
    const dy = window.scrollY - lastY;
    lastY = window.scrollY;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#bfefff";
    for (const m of motes) {
      m.ph += dt * 0.6;
      m.x += Math.sin(m.ph) * 0.15 * m.z + 4 * dt * m.z;
      m.y += 6 * dt * m.z - dy * 0.25 * m.z;
      if (m.y > h + 5) m.y -= h + 10;
      else if (m.y < -5) m.y += h + 10;
      if (m.x > w + 5) m.x -= w + 10;
      ctx.globalAlpha = m.a * m.z;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * m.z * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!document.hidden) raf = requestAnimationFrame(frame);
  }
  const start = () => {
    if (raf || document.hidden) return;
    last = performance.now();
    lastY = window.scrollY;
    raf = requestAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange", start);
  start();

  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  let lx = -99;
  let ly = -99;
  let lt = 0;
  let live = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.timeStamp - lt < 90 || live > 8 || Math.hypot(e.clientX - lx, e.clientY - ly) < 28) return;
      lt = e.timeStamp;
      lx = e.clientX;
      ly = e.clientY;
      live++;
      const ring = document.createElement("span");
      ring.className = "ocean__ripple";
      ring.style.setProperty("--x", `${lx}px`);
      ring.style.setProperty("--y", `${ly}px`);
      ring.addEventListener(
        "animationend",
        () => {
          ring.remove();
          live--;
        },
        { once: true },
      );
      layer.append(ring);
    },
    { passive: true },
  );
}
