// The homepage hero comes in two designs, which differ in the overview film that loops after the intro
// (components/home/Hero, scripts/hero-ports.js):
//   "flags"   (the homepage, /): the flags-popping overview. Opening a hub pushes in on the film itself.
//   "classic" (/abc): the earlier overview. Opening a hub pushes in onto a close-up picture of it.
// Each design lists its film, the still shown without video, and its three hubs.
//   focus = the hub's place in the overview, as a fraction of the picture (x, y): its pin sits there.
//   scale = (flags) how far the film is pushed in towards the hub.
//   image, zoom = (classic) the close-up, and how it lines up with the overview so the push-in lands exactly on it:
//     the same landmark (the hub's flag) sits at `from` in the overview and at `to` in the close-up, where it is
//     `scale` times larger.
//   cardLeft = the card opens on the left (the hub ends up on the right of the picture).
// Re-check focus / zoom if a film or close-up changes.
// DUMMY CONTENT: the card copy is placeholder until the real hub content is written.
const COPY = {
  uae: {
    label: "UAE",
    eyebrow: "Operations hub · UAE",
    title: "Nereus Subsea Dubai",
    text: "Placeholder copy: a short introduction to the Dubai team, the ports it covers across the Gulf and how quickly divers can be on site.",
    facts: ["Diver teams on call 24/7", "Hull cleaning, inspection & repair", "Port coverage: to be confirmed"],
  },
  greece: {
    label: "Greece",
    eyebrow: "Global commercial & communication",
    title: "Nereus Subsea Greece",
    text: "Placeholder copy: the Greek office's role as the commercial and communication centre for owners and managers across Europe.",
    facts: ["Commercial & client desk", "European coordination", "Details to be confirmed"],
  },
  singapore: {
    label: "Singapore",
    eyebrow: "Asia Pacific operations hub",
    title: "Nereus Subsea Singapore",
    text: "Placeholder copy: what the Singapore branch handles for vessels calling across Asia Pacific, and the services it runs from the island.",
    facts: ["Anchorage & berth operations", "Class-approved inspections", "Port coverage: to be confirmed"],
  },
};
const hub = (id, placing) => ({ id, ...COPY[id], ...placing });

export const HERO_DESIGNS = {
  flags: {
    loop: "/assets/home/hero/ports-loop-flags.mp4",
    poster: "/assets/home/hero/ports-poster-flags.jpg",
    hubs: [
      hub("uae", { focus: [0.2, 0.34], scale: 1.9 }),
      hub("greece", { focus: [0.79, 0.32], scale: 1.9, cardLeft: true }),
      hub("singapore", { focus: [0.5, 0.88], scale: 1.7 }),
    ],
  },
  classic: {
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
