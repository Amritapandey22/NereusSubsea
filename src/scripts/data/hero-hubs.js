// The homepage hero comes in two designs (components/home/Hero, scripts/hero-ports.js). Each has an intro film that
// plays once and an overview film that then loops:
//   "tour"    (the homepage, /): the intro flies to each hub in turn (UAE, Singapore, Greece) and pauses on it until
//             its pin has been opened; the overview then loops with no pins.
//   "classic" (/abc): the intro ends on the overview, which carries a pin for each hub; opening one pushes in onto a
//             close-up picture of it.
// Each design lists its films, the stills shown before / without video, and its hubs.
//   t = (tour) the moment in the intro when the camera has settled on the hub (s).
//   focus = the hub's place in the picture, as a fraction (x, y): its pin sits there.
//   scale = how far the film is pushed in towards the hub when it is opened (hubs without a close-up).
//   image, zoom = (classic) the close-up, and how it lines up with the overview so the push-in lands exactly on it:
//     the same landmark (the hub's flag) sits at `from` in the overview and at `to` in the close-up, where it is
//     `scale` times larger.
//   cardLeft = the card opens on the left (the hub is on the right of the picture).
// Re-check t / focus / zoom if a film or close-up changes.
//
// Card copy (the client's "Island descriptions"): eyebrow = the place, title = its role, text = one line, then
// services as buttons to their pages (one without href is shown but not clickable yet), and an optional closing
// button (cta). GLOBAL is the caption shown over the looping overview.
export const GLOBAL = {
  title: "Global Underwater Marine Solutions",
  line: ["Underwater Maintenance", "Repairs", "Inspections", "Surveys"],
  cta: { label: "Global ports", href: "#ports" },
};

// The services offered from the UAE and from Singapore are the same, except that Singapore also has ROV services.
const SERVICES = [
  { label: "Underwater Maintenance", href: "/underwater-maintenance" },
  { label: "Inspection", href: "/underwater-inspection" },
  { label: "Surveys", href: "/underwater-survey" },
  { label: "Hull Cleaning", href: "/underwater-hull-cleaning" },
];

const COPY = {
  uae: {
    label: "UAE",
    eyebrow: "UAE",
    title: "Operations & Ship Agency Hub",
    text: "Supporting regional operations, ship agency coordination and seamless maritime service delivery.",
    services: [...SERVICES, { label: "Ship Agency", href: "/ship-agency-services" }],
  },
  greece: {
    label: "Greece",
    eyebrow: "Greece",
    title: "Commercial Relationship Hub",
    text: "Strengthening commercial partnerships and client relationships for both Singapore and UAE services, across Greece, Europe and the Americas.",
    services: [],
    cta: {
      label: "Let's discuss your fleet needs",
      href: "mailto:enquiry@nereussubsea.com?subject=Fleet%20enquiry",
    },
  },
  singapore: {
    label: "Singapore",
    eyebrow: "Singapore",
    title: "ROV Technology-Operations & Ship Agency Hub",
    text: "Driving ROV technology, technical expertise and advanced underwater operational capabilities.",
    // Ship Agency Singapore is still being set up: shown, not clickable.
    services: [
      ...SERVICES,
      { label: "ROV Services", href: "/rov-hull-inspection-services" },
      { label: "Ship Agency Singapore" },
    ],
  },
};
const hub = (id, placing) => ({ id, ...COPY[id], ...placing });

export const HERO_DESIGNS = {
  tour: {
    intro: "/assets/home/hero/tour-intro.mp4",
    introPoster: "/assets/home/hero/tour-intro-poster.jpg",
    loop: "/assets/home/hero/tour-loop.mp4",
    poster: "/assets/home/hero/tour-loop-poster.jpg",
    hubs: [
      hub("uae", { t: 2.1, focus: [0.48, 0.62], scale: 1.1 }),
      hub("singapore", { t: 3.5, focus: [0.55, 0.6], scale: 1.1 }),
      hub("greece", { t: 5.0, focus: [0.6, 0.64], scale: 1.1 }),
    ],
  },
  classic: {
    intro: "/assets/home/hero/intro.mp4",
    introPoster: "/assets/home/hero/intro-poster.jpg",
    loop: "/assets/home/hero/ports-loop.mp4",
    poster: "/assets/home/hero/ports-poster.jpg",
    hubs: [
      hub("uae", {
        focus: [0.2, 0.66],
        image: "/assets/home/hero/ports/uae.jpg",
        zoom: { from: [0.17, 0.401], to: [0.22, 0.253], scale: 1.22 },
      }),
      hub("greece", {
        focus: [0.56, 0.2],
        image: "/assets/home/hero/ports/greece.jpg",
        zoom: { from: [0.611, 0.1], to: [0.664, 0.261], scale: 2.1 },
      }),
      hub("singapore", {
        focus: [0.78, 0.68],
        image: "/assets/home/hero/ports/singapore.jpg",
        zoom: { from: [0.919, 0.449], to: [0.8575, 0.357], scale: 1.52 },
        cardLeft: true,
      }),
    ],
  },
};
