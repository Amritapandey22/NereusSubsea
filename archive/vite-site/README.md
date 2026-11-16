# Nereus Subsea Prototype

## Run

```sh
npm install
npm run dev -- --port 5178
npm run build
npm run preview
```

Open the HTTP URL printed by Vite. React modules require the local server; opening the source HTML directly is no longer the interactive preview. `dist/` is the deployable production output.

## Implementation

- `hero.jsx`: a single React maritime scene using the supplied reference artwork. A shared pause/resume control appears in the hero, then floats when the hero is offscreen. Motion stops in hidden tabs and respects reduced-motion, Save-Data and slow-connection preferences.
- `hero.css`: gentle artwork drift, moving light rays and water-caustic patterns across the hero and all eight content sections. Offscreen sections pause. No duplicated image layers, video player, WebGL, particle loop or per-frame React updates.
- `index.html`: preserved content, navigation, map, services and enquiry flow, plus an immediate responsive artwork fallback when JavaScript is unavailable.
- Desktop and mobile use separate WebP crops (approximately 209 KB and 89 KB). The fallback and React scene use the same source selection to avoid downloading both images on phones. An image failure leaves the hero copy and enquiry action available.
- The animation moves the scene and its lighting; it does not independently animate the divers or vessels embedded in the reference.
- The enquiry form is still a demo. Configure its existing `ENQUIRY_ENDPOINT` before using it to receive enquiries.

## References And Media

- Hero artwork: user-supplied `assets/61905636-934c-4ea1-b6e3-f709de11ce2b.jpeg` (738 x 1600 screenshot). Its black padding, navigation and footer were cropped away; the 636 x 312 artwork crop was resampled and lightly sharpened into responsive WebP assets. Some text panels are baked into the artwork.
- Earlier slideshow reference: https://www.dolphindiving.in/. The current hero is a single illustrated scene, not that slideshow. No Dolphin imagery is used.
- Domain reference: https://hydrex.be/ (operational photographs, repair case studies and direct service contact). Google also surfaced https://www.subseaglobalsolutions.com/; its page fetch redirected, so its implementation was not assumed.
- Earlier hull-cleaning, repair and dive-support assets remain available locally but are no longer rendered or downloaded by the hero.
- ROV photograph: https://www.nereussubsea.com/assets/images/rov-2.png

Resampling does not restore missing detail: the screenshot remains visibly soft at large display sizes. Genuine high-resolution quality requires the original artwork or a newly commissioned/recreated illustration, preferably without baked-in interface text. Confirm publication rights before launch. Do not present illustrated work as documentary project photography or substitute another contractor's photographs as Nereus work.
