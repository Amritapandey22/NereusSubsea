// Homepage hero: an intro film plays once (a diver goes in, cleans a hull and surfaces onto the three-hub overview),
// then a looping film of that same overview takes over on the frame the intro ends on. From then on each hub (UAE,
// Greece, Singapore) carries a pin: opening one pushes in onto that hub and its card opens. Where the hub has a
// close-up picture (hub.image) the push-in resolves into it, lined up with the overview (hub.zoom); otherwise it
// pushes in on the film itself (hub.scale); the card's × (or Esc, or scrolling away) pulls back out to the looping overview.
//
// Layout is CSS (.hero--film in styles.css): the films, pins and close-up all sit in one 16:9 box (.hero__film), so
// pins are placed in percentages of the picture and need no measuring here.
import { reduceMotion } from "./site.js";

/** hubs: one of the designs' hub lists in data/hero-hubs.js. */
export function initHeroPorts(hero, { hubs, playFilms }) {
  // Tour design: the intro film itself visits the hubs (each hub has `t`, the moment the film has settled on it).
  // The film pauses there and shows that hub's pin; opening it and closing its card lets the film carry on.
  const tour = hubs[0].t !== undefined;
  const scene = hero.querySelector("#heroScene");
  const intro = hero.querySelector("#heroVideo");
  const loop = hero.querySelector("#heroLoop");
  const poster = hero.querySelector("#heroPoster");
  const zoom = hero.querySelector("#heroZoom");
  const card = hero.querySelector("#heroCard");
  const pins = [...hero.querySelectorAll(".tour-pin")];
  let open = null; // the hub whose close-up is showing
  let visible = true;
  let looping = false;
  let openScrollY = 0;
  let nextStop = 0; // tour: index of the next hub the intro film will pause on
  let waiting = false; // tour: paused on a hub until it has been explored
  const nextLabel = card.querySelector(".spot-card__next-label");

  /* ---------- Films: intro once, then the overview on loop ---------- */
  const showPins = () => {
    hero.classList.add("has-ports");
    pins.forEach((pin) => (pin.hidden = false));
  };
  const playLoop = () => {
    if (looping && visible && !document.hidden) loop.play().catch(() => {});
  };
  const startLoop = () => {
    if (looping) return;
    looping = true;
    loop.classList.add("is-on"); // its first frame is the intro's last, so the switch cannot be seen
    hero.classList.add("is-looping"); // brings in the overview's caption
    if (!tour) showPins(); // the tour's hubs were met on the way; its overview carries no labels to pin
    playLoop();
  };

  if (playFilms) {
    intro.addEventListener("playing", () => intro.classList.add("is-playing"), { once: true });
    // Fetch the loop while the intro plays, so it is ready on the frame the intro ends.
    intro.addEventListener(
      "timeupdate",
      () => {
        if (!loop.src && intro.currentTime > 2) {
          loop.src = loop.dataset.src;
          loop.load();
        }
      },
    );
    intro.addEventListener("ended", () => {
      if (!loop.src) loop.src = loop.dataset.src;
      if (loop.readyState >= 2) startLoop();
      else loop.addEventListener("canplay", startLoop, { once: true });
    });
    if (tour) {
      // Watch the playhead every frame where supported (lands within a frame of the stop), else on timeupdate.
      const check = () => {
        if (waiting || nextStop >= hubs.length || intro.currentTime < hubs[nextStop].t) return;
        intro.pause();
        intro.currentTime = hubs[nextStop].t;
        waiting = true;
        const pin = pins[nextStop];
        pin.hidden = false;
        requestAnimationFrame(() => pin.classList.add("is-on"));
      };
      if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) {
        const onFrame = () => {
          check();
          intro.requestVideoFrameCallback(onFrame);
        };
        intro.requestVideoFrameCallback(onFrame);
      } else intro.addEventListener("timeupdate", check);
    }
    intro.src = intro.dataset.src;
    intro.play().catch(() => {});
  } else {
    // No video (reduced motion / data saver): the overview as a still (with its pins, where it has them).
    poster.src = poster.dataset.overview;
    hero.classList.add("is-looping");
    if (!tour) showPins();
  }
  const playIntro = () => {
    if (visible && !document.hidden && !waiting && !intro.ended && intro.src) intro.play().catch(() => {});
  };

  /* ---------- Open a hub / pull back ---------- */
  function openHub(hub, pin) {
    if (open) return;
    open = hub;
    openScrollY = window.scrollY;
    card.querySelector(".spot-card__eyebrow").textContent = hub.eyebrow;
    card.querySelector(".spot-card__title").textContent = hub.title;
    card.querySelector(".spot-card__text").textContent = hub.text;
    // Services as buttons to their pages; one without a page yet is shown as "coming soon", not clickable.
    const services = card.querySelector(".spot-card__services");
    services.hidden = !hub.services.length;
    services.replaceChildren(
      ...hub.services.map(({ label, href }) => {
        const li = document.createElement("li");
        const item = Object.assign(document.createElement(href ? "a" : "span"), { textContent: label });
        if (href) item.href = href;
        else {
          item.className = "is-soon";
          item.setAttribute("aria-disabled", "true");
          item.title = "Coming soon";
        }
        li.append(item);
        return li;
      }),
    );
    const cta = card.querySelector(".spot-card__cta");
    cta.hidden = !hub.cta;
    if (hub.cta) Object.assign(cta, { textContent: hub.cta.label, href: hub.cta.href });
    card.classList.toggle("is-left", hub.cardLeft === true);
    if (nextLabel) nextLabel.textContent = nextStop + 1 < hubs.length ? `Next: ${hubs[nextStop + 1].label}` : "Continue";
    pins.forEach((p) => p.setAttribute("aria-expanded", String(p === pin)));
    if (!hub.image) {
      // No close-up: push in on the film itself, towards the hub.
      scene.style.transformOrigin = `${hub.focus[0] * 100}% ${hub.focus[1] * 100}%`;
      scene.style.transform = `scale(${hub.scale})`;
      hero.classList.add("has-spot-open", "is-film-zoom");
    } else {
      // One move for both pictures: the close-up is laid inside the scene, shrunk onto the hub so its landmark sits
      // on the overview's, and the scene then pushes in until the close-up exactly fills the frame. The two stay
      // registered all the way, so the overview simply resolves into the close-up as it arrives.
      const { from, to, scale } = hub.zoom;
      scene.style.transformOrigin = "0 0";
      Object.assign(zoom.style, {
        left: `${(from[0] - to[0] / scale) * 100}%`,
        top: `${(from[1] - to[1] / scale) * 100}%`,
        width: `${100 / scale}%`,
        height: `${100 / scale}%`,
      });
      // The reveal opens from the hub's landmark in the close-up.
      zoom.style.setProperty("--cx", `${to[0] * 100}%`);
      zoom.style.setProperty("--cy", `${to[1] * 100}%`);
      zoom.alt = hub.title;
      zoom.src = hub.image;
      const push = `translate(${(to[0] - from[0] * scale) * 100}%, ${(to[1] - from[1] * scale) * 100}%) scale(${scale})`;
      // Start the move once the close-up is decoded, so it never pops in half-way.
      zoom
        .decode()
        .catch(() => {})
        .then(() => {
          if (open !== hub) return;
          scene.style.transform = push;
          hero.classList.add("has-spot-open");
        });
    }
    card.classList.add("is-open");
    setTimeout(() => card.focus({ preventScroll: true }), reduceMotion ? 0 : 400);
  }

  function close() {
    if (!open) return;
    const pin = pins[hubs.indexOf(open)];
    open = null;
    scene.style.transform = "";
    hero.classList.remove("has-spot-open", "is-film-zoom");
    card.classList.remove("is-open");
    pins.forEach((p) => p.setAttribute("aria-expanded", "false"));
    if (tour && waiting) {
      // This hub is done: its pin goes, and the film carries on once the push-in has eased back out.
      pin.classList.remove("is-on");
      pin.hidden = true;
      nextStop += 1;
      setTimeout(
        () => {
          waiting = false;
          playIntro();
        },
        reduceMotion ? 0 : 900,
      );
      return;
    }
    playLoop();
    pin?.focus({ preventScroll: true });
  }

  pins.forEach((pin, i) => pin.addEventListener("click", () => openHub(hubs[i], pin)));
  // Warm each close-up when its pin is first approached, so it is there by the click.
  pins.forEach((pin, i) =>
    pin.addEventListener("pointerenter", () => hubs[i].image && (new Image().src = hubs[i].image), { once: true }),
  );
  card.querySelector(".spot-card__close").addEventListener("click", close);
  card.querySelector(".spot-card__next")?.addEventListener("click", close);
  card.querySelector(".spot-card__link").addEventListener("click", close);
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
  window.addEventListener(
    "scroll",
    () => {
      if (!open || Math.abs(window.scrollY - openScrollY) <= 80) return;
      if (!tour) return close();
      // Tour: scrolling away only puts the card down; the film stays on this hub until its pin is opened again.
      open = null;
      scene.style.transform = "";
      hero.classList.remove("has-spot-open", "is-film-zoom");
      card.classList.remove("is-open");
    },
    { passive: true },
  );

  // Films only run while the hero is on screen and the tab is visible.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!playFilms) return;
    if (!visible) return void (looping ? loop.pause() : intro.pause());
    if (looping) playLoop();
    else playIntro();
  }).observe(hero);
  document.addEventListener("visibilitychange", () => {
    if (!playFilms) return;
    if (document.hidden) return void (looping ? loop.pause() : intro.pause());
    if (looping) playLoop();
    else playIntro();
  });
}
