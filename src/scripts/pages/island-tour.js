// /abc — island tour prototype. The hero film pauses on each hub (UAE, Singapore, Greece) until the visitor opens
// it (hero-tour.js). Shared chrome (top bar + drawer, enquiry, footer, motion, ocean) comes from site.js; the hero
// styles are the homepage's (styles.css).
import { initHeroTour } from "../hero-tour.js";
import { afterLoad, allowVideo, startSite } from "../site.js";

// The poster (the film's first frame) paints first; the film loads after the page. Without video (reduced motion /
// data saver) the poster stays.
const heroVideo = document.getElementById("heroVideo");
if (allowVideo) {
  afterLoad(() => {
    const tour = initHeroTour(document.getElementById("top"), heroVideo);
    heroVideo.addEventListener("playing", () => heroVideo.classList.add("is-playing"), { once: true });
    heroVideo.src = heroVideo.dataset.src;
    tour.start();
  });
}

startSite();
