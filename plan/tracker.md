# Nereus Subsea Website — Cross-Session Work Tracker

This file is the shared memory across chat/agent sessions working on the
**Nereus Subsea** standalone website prototype.

**Workspace:** `/Users/amrita.pandey/Desktop/Project/website_nereusa/`

Every session should read this before non-trivial work, and **append** a new
entry after finishing meaningful work. **Append only — never delete or rewrite
past entries.**

A user-level copy also lives at:
`~/Library/Application Support/Code/User/prompts/nereus-tracker.md`
(so context survives branch/checkout changes).

## How to add an entry

Copy this template to the top of the `## Log` section (newest first):

```md
### YYYY-MM-DD — <short title>

- **Request/Problem**: what was asked / what was broken.
- **Root cause** (if a bug): what was actually wrong, and how it was confirmed.
- **Fix**: what changed, and why that's the right fix.
- **Files touched**: list of paths.
- **Tests/validation**: what was run and the result.
- **Status**: Done / Partially done (+ what's left) / Blocked (+ why).
```

---

## Active plan — Premium motion redesign (started 2026-10-27)

Decisions: keep dark navy/cyan design; GSAP + ScrollTrigger + Lenis (lazy-loaded); stock photos only for Services (Unsplash/Pexels); page order Hero → Dive → Services → Ports → Offices → Contact; load must stay ~1–2 s.

- [x] Phase 0 — Remove site-wide `.ocean` overlay; hero video loads after `load`; compress heavy MP4s; perf baseline
  - Done 2026-10-27: overlay removed; hero/dive videos fetched only after `load` (+idle), dive clips on demand per step; MP4s re-encoded at 1.8 Mbps via `tools/video/compress.swift` (hero 4.7→2.2 MB, inspection 7.1→1.8 MB, cleaning 2.6→1.1 MB; originals in `../website_nereusa_old_site_backup/media-originals`). `tools/perf.cjs` (fast-4G emulation, `vite preview` on 5181): load event 1547 → 541 ms. LCP is the hero H1 (3.4 s, delayed by its CSS rise animation) — fixed in Phase 4.
- [x] Phase 1 — Motion foundation: Lenis + ScrollTrigger lazy import, text/fade reveals, reduced-motion/Save-Data skip
  - Done 2026-10-27: `src/motion.js` (gsap 3.15 + ScrollTrigger + lenis 1.3) dynamic-imported after `load`+idle → separate 51 KB gz chunk, initial JS stays ~2.6 KB gz. Lenis drives ScrollTrigger; anchors offset −64 px. Helpers: `[data-split]` word rise (DOM-built, no innerHTML), `[data-parallax]` scrub. Skipped for reduced motion / Save-Data / 2g.
- [x] Phase 2 — Ports: world map with flag pins (34); click pin → map zooms in; left panel shows port name + dummy metadata; no photos
  - Done 2026-10-27: `#ports` section + `src/ports.js` (lazy-imported when within 1 viewport) + `src/data/ports.js` (34 locations, coords from old map; primary port/office/mobilisation are **placeholder** content) + `src/data/world-path.js` (land path reused from old site). Flags: 31 × 80px WebP from flagcdn in `public/media/flags/` (Canary Islands/Las Palmas/Algeciras use `es`). CSS-transition zoom (×3.4 desktop, ×2.6 mobile), pins counter-scaled to constant size, prev/next/World view/Escape, live local time. Verified desktop world + zoomed screenshots.
- [x] Phase 3 — Services: pinned horizontal scroll, 8 cards (Nereus copy, 2–3 sentences + bullets) with stock photos
  - Done 2026-10-27: `#services` after the dive section; 8 cards (Maintenance, Repair, Survey & Inspection, Salvage & Recovery, Specialist, Fleet Performance, ROV, Ship Agency UAE & Oman) with copy condensed from nereussubsea.com. Desktop: ScrollTrigger pin + horizontal scrub, per-card image parallax (`containerAnimation`), card entrance, progress bar + 01/08 counter. Mobile/no-motion: native swipe row with scroll-snap. Photos (Pexels licence, lazy, 16–192 KB WebP) in `public/media/services/`: maintenance 4766962, repair 34326115, inspection 71276, salvage 7001617, specialist 6905015, fleet 12530465, agency 2231744. No free ROV photo found within the 2-search limit → ROV card uses the user-supplied divers/ROV clip frame (`rov.jpg`). Nav links updated (Branches, Underwater, Services, Ports, Contact).
- [x] Phase 4 — Hero like Belgrade Arbor: full-bleed media, big wordmark letter reveal, scroll shrinks media into rounded frame; branches kept
  - Done 2026-10-27: poster `<img fetchpriority=high>` + video fading in on `playing`; giant "NEREUS SUBSEA" wordmark with pure-CSS letter rise (no JS wait); copy left / branch hubs right; GSAP scrub: media `clip-path` shrinks to rounded inset frame while footage scales 1.06→1, copy + wordmark lift and fade. Main.js parallax only runs until motion loads. Scroll cue removed.
  - Perf (fast-4G emulation, `vite preview`): first load **111 KB**, load event **185 ms**, LCP **188 ms** (H1) — was 493 KB / 1547 ms / 3456 ms. Fixes: hero copy entrance never hits opacity 0; dive posters/ambient backgrounds deferred until the section is near. Initial JS 2.7 KB gz; motion chunk 52 KB gz and ports chunk 14 KB gz load later.
  - Known: on 390 px the wordmark sits just below the fold (hero copy + hubs are tall).
- [ ] Phase 5 — Polish + full verification (not started; out of current scope)

---

## Premium design suggestions (proposed 2026-10-29, not yet implemented)

Reference sites: belgradearbor.rs (clip-path hero shrink, "What's around" slider, letter reveals — largely already adopted, see Phase 2/4 and the 2026-10-27 "Belgrade intro style" entry) and cornrevolution.resn.global (Resn agency campaign site; blocked by a no-JS/WebGL fallback on fetch, so judged from general knowledge of Resn's craft: bold display type, custom cursor, playful but exact micro-interactions, saturated depth via grain/lighting, every hover considered). The second reference is a consumer/playful brand — borrow its *craft techniques*, not its tone, for a B2B maritime audience.

1. **Custom cursor + hover micro-interactions** — replace the default cursor with a small dot/ring that scales and labels itself ("View", "Drag", "Click") over interactive elements (service cards, port pins, nav links). Cheap (CSS + one small JS listener), reinforces the "pointer-follow glow" already used on Offices/Contact cards.
2. **Typographic contrast** — the site currently uses Inter at every weight/size. A premium feel usually pairs one display serif/condensed headline face (for "NEREUS SUBSEA" wordmark, section numerals, big stats) against Inter for body copy. One font-family addition, self-hosted woff2, <20 KB.
3. **Grain/depth texture** — a very subtle (2–3% opacity) animated film-grain or noise overlay across dark sections lifts the flat navy into something closer to Belgrade/Resn's "expensive" look. Pure CSS/SVG, no image weight, must stay under reduced-motion/Save-Data gating like the rest of `motion.js`.
4. **Numerals as design elements** — lean into "34 ports", "8 services", "3 branches", "9 class approvals" as oversized kinetic numbers that count up/scrub on scroll (small GSAP tween, no new libraries). Converts the proof-strip idea from `content-plan.md` §5.1 into a visual anchor instead of plain text.
5. **Section-to-section transition** — right now sections hand off with simple reveals; Belgrade/Resn both use a brief shared-element or color-wash transition between sections (e.g. the outgoing section's accent color bleeds into the next section's background edge for ~200ms). Would tie Hero → Services → Ports → Offices → Contact into one continuous scene rather than 6 separate blocks.
6. **Ports section photography** — currently flags-only with dummy metadata (Phase 2 "placeholder content" note above). A premium feel needs either real port/office photography per hub or at minimum real mobilisation/office data — this is a content gap, not a design one, and should be prioritized with operations per `content-plan.md` §9.
7. **Loading/first-paint moment** — Belgrade's hero commits to one deliberate entrance (wordmark letter reveal, which this site already has). Consider a 150–300ms shared "ink wash" wipe on first load only (session-storage gated so it never repeats on nav/back) to make the very first impression feel directed rather than instant.
8. **Guardrail**: every item above must be lazy/idle-loaded and skip under reduced-motion/Save-Data, per the site's existing ~1–2s load budget (Phase 0/4 numbers above) — do not regress the 111 KB / ~0.2s first-load figures already achieved.

These are proposals for discussion, not committed work — flag which ones to build and they become new Phase entries above.

---

## Project context

- **Audience:** ship owners and managers seeking underwater maintenance.
- **Goals:** professional diving expertise, operational credibility, straightforward contact, lightweight maritime animation.
- **Architecture:** React **island** (not a full SPA). Most page content, styling and interactions remain in HTML + vanilla JS; React mounts only the hero into `#heroExperience`.
- **Company content source:** https://www.nereussubsea.com/
- **Do not reopen rejected designs** without an explicit new request (see below).

### Current architecture

| Path | Role |
|------|------|
| `index.html` | Main page, inline styles, map, carousel, enquiry, vanilla JS |
| `hero.jsx` | React `MaritimeHero` mounted into `#heroExperience` |
| `hero.css` | Hero + page-wide underwater effects; overrides inline styles |
| `assets/` | Supplied screenshot, responsive artwork, local images |
| `package.json` | React 19, React DOM, Lucide React; Vite, Sharp, parse5 |
| `README.md` | Run instructions and media limitations |
| `dist/` | Production output — do not edit directly |

Also present: supplied reference video, Digital Transformation Pitch PDF. An older temporary pipeline under `/tmp/site` is **gone** — not source of truth.

### Design decisions (locked)

1. Original standalone HTML: SVG diving scene, map, services carousel, scroll effects.
2. Later mixed real photos + illustrated divers — **explicitly rejected by user**.
3. React/Vite hero with photographic slideshow (Dolphin Diving–style crossfade/drift) — **rejected** for poor photo quality.
4. **Current accepted approach:** one coherent illustrated artwork scene; camera drift + moving light/caustics. No slideshow. No illustrated-over-photograph divers.
5. Animation moves the **scene and lighting**, not individual divers or vessels.
6. Do **not** claim the screenshot is restored high-resolution artwork.

### Map coverage (34 locations)

Countries, regions and ports (not 34 sovereign countries):

Singapore, UAE, Malaysia, Thailand, Sri Lanka, South Korea, China, Bahrain, Brazil, Belgium, Egypt, Gibraltar, Panama, Philippines, Saudi Arabia, Spain, Italy, Oman, Canary Islands, Turkey, UK, USA, Algeciras, South Africa, Mozambique, Argentina, Hong Kong, Japan, Peru, Las Palmas, India, Bangladesh, Namibia, Rotterdam.

Markers: hover labels; major hubs also have persistent labels and connecting routes. Redundant country-list section (“Global Presence, Local Expertise” / “Where our teams are deployed.”) was removed after markers were confirmed.

### Artwork limitation

| Asset | Notes |
|-------|--------|
| `assets/61905636-934c-4ea1-b6e3-f709de11ce2b.jpeg` | Original screenshot 738 × 1600 |
| `assets/reference-ocean-wide.webp` | Desktop ~1526 × 749, ~209 KB |
| `assets/reference-ocean-mobile.webp` | Mobile ~660 × 749, ~89 KB |

Useful desktop crop was only **636 × 312** (left 102 / top 615). Borders/chrome removed; resampled + light sharpen. Some UI text remains baked in. Soft when enlarged. Production sharpness needs original or recreated illustration (ideally without embedded text).

### Run

```sh
npm install
npm run dev -- --port 5178 --strictPort
npm run build
npm run preview
```

Last preview: **http://127.0.0.1:5178/**. Do not open source HTML via `file://` for the React hero.

### Remaining / open work

- [ ] Genuine high-res hero artwork (blocked on source assets).
- [ ] Enquiry form backend: configure `ENQUIRY_ENDPOINT` (currently demo-only).
- [ ] Final factual + publication-rights review before launch (early prototype had placeholder claims/contact).
- [ ] Optional: relocate/adapt Playwright harness (`node /tmp/verify-nereus-react.cjs` depended on old Chimera workspace Playwright).
- [ ] Pre-existing services-carousel semantic HTML warning (unrelated; leave unless asked).
- [ ] No further redesign requested after the 2026-10-10 handoff unless user asks.

---

## Original requirements (checklist)

- [x] Recreate supplied reference video/screenshots as separate HTML website (visual recreation, not pixel-perfect).
- [x] Countries/locations on world map with names and interactive markers.
- [x] Page-wide scroll transitions + responsive services carousel.
- [x] Confirm locations plotted before removing redundant country-list section.
- [x] Remove “Where our teams are deployed.”
- [x] Supplied Nereus logo + contact/enquiry modal from reference.
- [x] Expand content ~30% from company site.
- [x] Hero with convincing underwater servicing feel without heavy stack (current: illustrated scene + CSS motion).
- [ ] Production-sharp hero media (needs better source art).
- [ ] Live enquiry backend.

---

## Log

### 2026-11-04 — Desktop Figma pack (frames + animation videos)

- **Request**: Figma file of both pages with animations, shareable link. A Figma file and link couldn't be created here (no browser in the VS Code session and no Figma tool); the user chose the import pack, desktop only.
- **Output**: `figma-pack/` (+ `figma-pack.zip`, ~190 MB): 25 PNG frames at 2× (2880×1800; 19 homepage incl. menu drawer and enquiry form, 6 Our Purpose) and 12 MP4 recordings (1440×900, 30 fps, H.264 9 Mbps, 3–28 MB each) covering every animated section; `README.md` has Figma import steps, prototype wiring and a per-video description table. Captured from the dev server with headless Chrome (CDP screencast resampled to constant 30 fps, encoded with `tools/video/encode.swift` at 9 Mbps). Both are git-ignored.
- **Note**: playing video in Figma needs a paid plan; the README gives a free-plan fallback (links in comments). Some scroll clips were captured at ~15–20 fps and resampled, so motion is slightly less smooth than the live site.
- **Status**: Done.

### 2026-11-04 — Our Purpose rebuilt from the live page (user screenshots)

- **Request**: use only nereussubsea.com/our-purpose content (user supplied screenshots, since the live page blocks automated reading); remove the video background and background ambience but keep the water animation; improve the Vision/Mission images; animate Core Values; keep footer.
- **Content (verbatim)**: hero "OUR PURPOSE & CORE VALUES" + breadcrumb + "“ Your Performance is our Business ”"; Vision & Mission (both texts); "We Are a Physical Service Provider — Not a Broker" paragraph; "Why Does Direct Service Matter?" with Direct Communication / Operational Responsibility / Technical Understanding / Clearer Coordination; "Direct service. Direct expertise. Clear accountability."; Core Values — Integrity, Social Responsibility & Mutual Respect, Health, Safety & Environment, Quality & Operational Excellence, Teamwork, with every bullet as on the live page (wording incl. its typos/line breaks kept); the About Us sidebar links. All earlier draft copy (mission paragraph, triple-win circles, broker chain, green cards, counters) removed.
- **Visual/animation**: hero without video (deep-water gradient + drifting light rays) and the same waterline plunge; ocean particles/caustics/ripples and hex field off on this page. Vision/Mission icons redrawn as crisp line SVGs (telescope over waves, target + arrow) that draw in; the arrow flies into the bullseye with a ripple; the telescope sweeps and keeps scanning while the waves roll. Statement lights word by word; the four reasons rise along a line that fills with scroll. Core Values: icons per value draw in, cards cascade in, single-open accordion with smooth height and lines rising in, chevron turns, a depth gauge follows the open value, auto-advances every 4.2 s while in view until the visitor clicks. All GSAP/ScrollTrigger (existing libs). Footer unchanged.
- **Open**: CSR link points to the live homepage — the live CSR page URL wasn't in the screenshots.
- **Tests/validation**: build OK; Chrome 1440/390 — no video, no ocean layer, Inter only, 0 italics, no overflow/errors; arrow hits, why line fills, values auto-advance and click-open with gauge at 1.0 for Teamwork; all 5 value icons drawn.
- **Status**: Done.

### 2026-11-03 — Our Purpose page; top bar + right drawer; one font, no italics

- **Request**: revamp nereussubsea.com/our-purpose in the site's design language; navbar becomes a horizontal bar above the hero with only Menu + 24/7 support, menu opens a drawer on the right over a light scrim (page visible behind); no italic hover/focus; one font family site-wide (menu + ports used a different one).
- **Nav**: `.topbar` — full-width sticky bar (64px) above the hero: Menu (burger) left, "24/7 Support" (live dot, opens enquiry) right; no logo. Tucks up while scrolling down, returns on scroll up. `.drawer` — panel slides in from the right (max 460px / 86% on phones so page stays visible), scrim `rgba(2,10,20,.35)`; links numbered 01–10 incl. Our Purpose, colour-only hover, staggered fade-in; closes on scrim, ×, Esc (focus returns to Menu) or link (then glides to section); scroll locked while open. Contact numbers for all 3 offices in the drawer foot. Replaces the floating pill.
- **Font**: Instrument Serif removed everywhere (drawer, ports list, map pill, map card, footer slogan, quote mark) and its woff2 files deleted; italics removed (incl. active port). `button/input/select/textarea` now `font-family: inherit` (ghost buttons were rendering in Arial). Audit on both pages: only Inter, zero italic elements.
- **Our Purpose** (`/our-purpose/`, live slug kept): live page is behind the same bot-verification wall — not bypassed. Copy uses only verbatim live-site text already captured (footer mission paragraph, "Our Belief" triple-win statement, "Experience our service" pledge, Skip-the-Broker section, Green Dive Boat + COP28 blog links) plus verified numbers (2016, 3 offices, 34 ports, 9 approvals). Sections: hero (hull-inspection film, plunge transition) → mission (words light on scroll) → belief (three circles converge into "Triple win" on scroll; list/circle hover link up; hex sides) → skip the broker (scroll drops the broker out of the owner→broker→Nereus chain, a direct line draws across, then the three principles light) → commitment pledge (lights on scroll) + counting facts → green commitments (icons draw). JSON-LD AboutPage + BreadcrumbList.
- **Build**: `src/purpose.js/.css`; page generated by `tools/pages/build.py` from `tools/pages/our-purpose.main.html` + homepage shared blocks (re-run after editing those); `vite.config.js` restored for multi-page; `.hexfield` hook restored.
- **Tests/validation**: build OK; headless Chrome 1440/390, both pages, no errors/overflow; drawer open/scrim/Esc/link/tuck verified; Our Purpose scroll states measured (mission words, circle spread 0.82→0.45, chain cut 0.56→1 + 3 principles, facts).
- **Open**: compare with the real Our Purpose copy when available (paste it in and it can be swapped verbatim).
- **Status**: Done.

### 2026-11-03 — Removed the Underwater Maintenance page

- **Request**: remove the `/underwater-maintenance/` page added earlier the same day.
- **Deleted** (not a git repo — permanent): `underwater-maintenance/index.html`, `src/maintenance.js`, `src/maintenance.css`, `tools/pages/` (`build.py`, page body), `vite.config.js` (only existed for the multi-page build; Vite defaults are back). Removed the homepage's "Explore underwater maintenance" link and its `.svc__more` styles, and the `.hexfield` selectors added for the page.
- **Kept**: the `src/site.js` refactor (shared nav/enquiry/footer/motion runtime; `main.js` is homepage-only on top of it) and the `initMotion(pageMotion)` hook — behaviour-neutral for the homepage and ready for any future inner page. `openEnquiry` still honours an optional `data-service` preselect (unused now).
- **Tests/validation**: `npm run build` OK — `dist/` has only `index.html`; headless Chrome 1440: nav, enquiry, ports, certifications hex field all work, no errors/overflow.
- **Status**: Done. (An interrupted request to "remove nereus logo from there as well" was superseded by this one — not acted on.)

### 2026-11-03 — New page: Underwater Maintenance (`/underwater-maintenance/`)

- **Request**: pick a nereussubsea.com route other than the homepage and revamp it in the same design language, with interactive animation and the same feel.
- **Route chosen**: `/underwater-maintenance` — the core service; slug kept as on the live site (content plan §3: preserve slugs).
- **Content source**: the live page is behind a bot-verification wall (curl, headless Chrome and the web fetcher all got the "being verified" interstitial; I did not try to bypass it). Copy is therefore **draft**, written to `plan/content-plan.md` §5.2 (service template) and §6 (writing rules) from facts already confirmed on the live homepage: the four services (hull cleaning, propeller polishing, rope guard maintenance, anode replacement), the "triple-win" belief statement, 9 IACS class approvals, 3 hubs / 34 ports / 24/7, and the verbatim Diavolezza testimonial. No invented figures. Needs content/ops sign-off (FAQ answers especially).
- **Page** (top → bottom): hero with the hull-cleaning film, breadcrumb, H1 "Underwater maintenance that keeps your vessel in service.", CTAs (enquiry preselects "Underwater Maintenance"); same waterline plunge as the homepage → facts strip (counts up) → **What's included**: pinned on desktop, scrolling scrubs an SVG stern section through four stages — brush cart sweeps fouling off the hull, propeller turns from fouled to polished bronze with a glint, tangled line is cleared from the rope guard, depleted anodes are replaced; list item, hotspot and stage meter follow; clicking an item glides to its stage; phones play the sequence once in view; hex field on the sides → **Why it matters** (triple win; icons draw on reveal) → **How it works** (request → plan → dive → report; a sonar dot rides a line that fills with scroll and lights each step) → **Proof** (class-logo belt; testimonial words light up in reading order) → **FAQ** (single-open, smooth) → **Related** (4 services → live URLs, 2 blog posts) → same footer. Hovers are shadow-only.
- **SEO**: one static H1, canonical, meta title/description, JSON-LD `Service` + `FAQPage` (generated from the visible FAQ) + `BreadcrumbList`.
- **Architecture**: shared runtime extracted from `main.js` into `src/site.js` (nav, glide, depth, reveal, enquiry incl. `data-service` preselect, footer video, motion/ocean loading); `main.js` is now homepage-only; `motion.js` `initMotion(pageMotion)` hook lets a page add its own ScrollTriggers before measuring. Page = `src/maintenance.js` + `src/maintenance.css`. HTML generated by `tools/pages/build.py` from `tools/pages/underwater-maintenance.main.html` + the homepage's nav/footer/ocean/dialog (re-run after changing those). `vite.config.js` added for the multi-page build. Homepage Underwater Maintenance slide links to the page. `.hexfield` class generalises the hex background.
- **Tests/validation**: `npm run build` OK (shared `site` chunk + page chunk 2.2 KB gz); headless Chrome 1440/390, no errors/overflow; homepage regression (nav, enquiry, ports, link) OK; hull stages progress 01→04 with scroll, item 03 click lands in the rope stage; FAQ single-open; enquiry preselects the service; 1 H1; schema types present.
- **Open**: copy sign-off; related-service links point at live pages until those are rebuilt; the shared blocks are duplicated in each generated page (re-run `build.py` to sync).
- **Status**: Done.

### 2026-11-03 — Deleted unused videos

- **Request**: remove videos from the repo that the project doesn't use. (Not a git repo, so these deletions are permanent.)
- **Deleted (6 files, ~39.9 MB)**: `Firefly still it does not shwo the cleaning…mp4` (master of the replaced hull-cleaning clip), `Firefly turn this image into a animations…mp4` (22.5 MB infographic clip, never used), `gemini_generated_video_f04481a9.mp4` (old hero master), `public/media/hull-cleaning.mp4` (replaced by `hull-cleaning-diver.mp4`), `archive/hero-presence/hero-presence.mp4` and `hero-presence-hd.mp4` (archived old hero encodes). `dist/` rebuilt, so its stale `hull-cleaning.mp4` is gone too.
- **Kept**: the 5 videos the site loads (`hero-brand.mp4`, `hero-brand.hevc.mp4`, `hull-cleaning-diver.mp4`, `hull-inspection.mp4`, `divers-rov.mp4`) and the 4 masters they were encoded from, which are not loaded by the site but can't be regenerated: `brandNew.mp4` → hero-brand, `gemini_generated_video_800ae80e.mp4` → hull-cleaning-diver, `Create a cinematic…mp4` → hull-inspection, `ai-artwork-video_…(1).mp4` → divers-rov (identified by comparing frames).
- **Left over**: `archive/hero-presence/` still holds two old hero JPG stills (`hero-start.jpg`, `hero-end.jpg`) — images, not videos, so untouched.
- **Status**: Done.

### 2026-11-01 — Hero = brandNew film (plays once, holds last frame); hero copy removed

- **Request/Problem**: Use `brandNew.mp4` as the hero background; after it ends keep the last frame; replay on reload; compress without visible quality loss; remove the hero text since the last frame carries the content (logo, "A BCM Group Company", Dubai / Singapore / Greece hubs, globe).
- **Source**: 1280×720 H.264 + AAC, 10 s, 7.86 MB; first and last frames are the same hub scene. Gemini sparkle watermark at ~(1160, 600) on every frame including the held last frame — cropping would cut the Greece label.
- **Fix**:
  - New `tools/video/hero-encode.swift`: `alpha` mode estimates the sparkle's alpha map from flat frames (5.9–6.7 s; plane-fit background; max α≈0.32); `encode` mode reverses the white alpha blend per frame (src = (obs − 255α)/(1−α)), then optional Lanczos/sharpen, H.264 or HEVC, video only. Result: sparkle gone on all frames; faint outline only on flat-water frames in motion.
  - Compression tested objectively (PSNR vs a near-lossless dewatermarked reference) and visually at full-screen crops: 1080p upscales added no visible detail over the 720p source, so shipped native 720p (no resampling softness): `hero-brand.hevc.mp4` 3.18 MB (hvc1, 39.0 dB) and `hero-brand.mp4` H.264 4.31 MB (39.2 dB), both silent. HEVC chosen via `canPlayType('video/mp4; codecs="hvc1"')`, else H.264.
  - Held frame: `hero-brand-end.jpg` (1920px Lanczos + light unsharp, 565 KB) is warmed during playback and swapped in under the video on `ended` (identical image, invisible hand-off) — the held frame is sharper than the video itself. Start poster `hero-brand-start.jpg` (1280px, 280 KB, preloaded, LCP). Plays once (no `loop`); every load replays. Reduced motion / Save-Data / error → end still.
  - Layout: hero height `min(100svh, 56.25vw)` — exactly 16:9 on normal screens so nothing in the frame is cropped; wider than 16:9 trims only the bottom (`object-position: 50% 0`). Phones: film full-width under the floating nav. Removed hero copy (eyebrow, H1 with cycling hub word, lead, CTAs, trust strip) and the dark side shade; kept an `sr-only` H1 for accessibility/SEO. Water floor at the bottom cut from 40% to 9%; ocean caustics/particles fade in only after the hero so the held frame stays untouched; scroll push-in starts from scale 1 (was 1.06).
  - Old hero media (`hero-presence*.mp4`, `hero-start/end.jpg`) moved to `archive/hero-presence/` (unused, not shipped).
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/styles.css`, new `tools/video/hero-encode.swift`, new `public/media/hero-brand{.mp4,.hevc.mp4,-start.jpg,-end.jpg}`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/1920/390 — plays (2.4 s mid-check), ends at 10 s, poster swapped to end still and held 3 s later, reload replays from start; hero 810 / 900 / 295 px; no errors. HEVC path not exercisable in headless Chrome (no hardware HEVC) — H.264 fallback verified; HEVC file decodes via AVFoundation.
- **Open**: AI text errors baked into the last frame — "ASIA PACIFIC OPENATIONS HUB", "GREECE & EURORE", "CLOBAL COMMERCIAL", garbled sign text on the Singapore and globe buildings; needs a regenerated/edited frame. Phones: frame text is too small to read at 390 px — consider a vertical cut. Logo appears twice at the top (nav pill + frame).
- **Status**: Done.

### 2026-10-31 — Testimonials ("Heard from the bridge"): straight, smooth horizontal row

- **Request/Problem**: Cards should move horizontally in a straight line, smoothly — everything straight.
- **Fix**: Removed everything that moved cards off the line: the scroll-velocity skew, the per-card rise/rotate-in, the alternating 56px stagger on even cards, and the idle bobbing. The pinned track now only translates in x, eased with a longer scrub (0.8 → 1.2). Cards are one flex row with equal height (`align-items: stretch`), so tops and bottoms align.
- **Root cause found on the way**: pin points were measured at start-up, then lazy images / the ports list / fonts grew the page by ~94px, so every pin point below was stale and the testimonials stage jumped 93px when the pin engaged (and again on release). `motion.js` now re-measures (`ScrollTrigger.refresh`) whenever the page height changes by more than 2px, debounced; one refresh during a full scroll-through, none while idle. This also corrects the same drift for the later pinned sections.
- **Files touched**: `src/motion.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440 — card tops (331) and heights (427) identical at 0/10/25/50/75/90/100% of the scrub, all card transforms `none`, no skew during a wheel fling, track x exactly proportional to scroll (-248px per 10%), stage pinned at top 0 throughout; 390 swipe row unchanged; no errors/overflow.
- **Status**: Done.

### 2026-10-30 — Belgrade Arbor-style floating nav with dropdown panel

- **Request/Problem**: Navbar like belgradearbor.rs/en — keep only Menu and 24/7 Enquiry in the bar, move everything else into the dropdown. User asked for the embedded browser; it isn't available in this VS Code session (desktop app only), so the reference was inspected with headless Chrome (closed, opening, open, hover, scrolled).
- **Reference behaviour**: fixed centred frosted pill (~640px) "≡ Menu · logo · Inquire →"; Menu's two hairlines cross into a wide X and the pill grows downward into a tall rounded panel; wordmark, large centred serif links fading in one by one (hover rolls the word up into an italic accent copy), small language row at the bottom. Phones: logo left, menu right.
- **Fix**: New header markup/CSS/JS. Bar: Menu (hairline burger → X) · Nereus logo · "24/7 Enquiry →" outlined pill (still opens the enquiry dialog). Panel grows via `grid-template-rows: 0fr → 1fr` (no height measuring): "A BCM Group Company", Instrument Serif links Home / About / Services / Certifications / Ports / Testimonials / Branches / Insights / Contact (staggered fade-up, hover roll to italic cyan), footer row with email + UAE phone. Closes on link click (Lenis anchor scroll still works), Esc (focus returns to Menu) and outside click; panel is `inert` and `aria-expanded` tracks state. Removed the old full-width bar, the `is-solid` scroll toggle and the inline link list. Phones: logo left, Enquiry + burger right, label hidden.
- **Files touched**: `index.html`, `src/main.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/390 — opens (651px / 572px tall), Esc closes + refocuses Menu, outside click closes, "Ports" link closes the panel and lands on the section, Enquiry opens the dialog, no errors/overflow.
- **Note**: the link hover roll is text motion inside the link (no layout shift), kept because it's the reference's signature; swap to a colour-only hover if the "shadow-only hovers" rule should apply here too.
- **Follow-up (same day)**: menu link hover roll slowed 0.45 s → 0.95 s with an ease-in-out curve; in-page links now use one eased glide (`glideTo` in `main.js`, replaces Lenis' `anchors` option): the menu starts folding away first (300 ms), then the page scrolls with ease-in-out-cubic over 1.5–3.6 s depending on distance. Measured: Ports ~4 s, Insights ~3 s, back to top ~4 s, all landing exactly on target.
- **Status**: Done.

### 2026-10-30 — Underwater ambience across the page; cleaning clip trimmed

- **Request/Problem**: Build the proposed underwater ideas; the About cleaning clip ends on an AI-generated fake website frame ("HULFIING … COMMERUM HULLING") — remove that part.
- **Fix**:
  - **Clip**: frame dissolve starts ~7.9 s; re-encoded `hull-cleaning-diver.mp4` ending at 7.8 s (ROV brushing the hull), still watermark-cropped (`tools/video/upscale.swift` gained an optional `[endSeconds]` trim arg). 2.4 MB, loops back to the ROV + divers opening.
  - **Ocean layer** (`.ocean`, fixed, `pointer-events: none`, z 40 — under the nav, under the enquiry dialog's top layer): sunlight caustics near the top that fade with `--depth` (0 top → 1 bottom, set in `main.js` on scroll); edge-only darkness that grows with depth (centre stays clear for content); "marine snow" particles on a canvas (`src/ocean.js`, loaded after first paint, 64 motes / 28 on phones, parallax with scroll, paused when the tab is hidden); cursor ripples on desktop pointers (throttled, max 9 live, self-removing). Off for reduced motion / Save-Data. Note: an older full-page `.ocean` overlay was removed in Phase 0 for being heavy — this one keeps the centre clear and is mostly CSS.
  - **Services**: SVG water ripple (`#waterRipple`: feTurbulence + feDisplacementMap) swells and settles over the photo cluster at each service hand-off, scrubbed in the pinned timeline; the filter is attached only while distorting. First pass (scale 34) tore the photos — reduced to 16 with lower frequency.
  - **Ports**: three staggered sonar rings on the active port (was one); vessel dot trails a 3-ghost wake.
  - **Certifications**: opened logo plate settles like it's sinking (translate/rotate keyframes, independent of GSAP transforms).
  - **Testimonials**: cards bob on their own beats (on the inner `blockquote` via `translate`, so it never fights GSAP on the card).
  - Hero waterline now starts fully below the hero (`yPercent` 115) — the foam line was peeking at the bottom edge at rest.
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/ports.js`, `src/styles.css`, new `src/ocean.js`, `tools/video/upscale.swift`, `public/media/hull-cleaning-diver.mp4`.
- **Tests/validation**: `npm run build` OK (ocean chunk 0.9 KB gz); headless Chrome 1440/390 — no errors/overflow; About clip 7.83 s; ripple peaks mid-hand-off (filter removed at rest); 3 sonar rings + wake visible; `--depth` 0 → 1; cursor ripples spawn and clean up; nav button still clickable through the layer.
- **Status**: Done. Not built: footer waves reacting to scroll speed.

### 2026-10-30 — Seamless hero → About "plunge", hexagon field on Services + Certifications, live-site gap re-check

- **Request/Problem**: No visible separation between hero and About — the animation should flow through; ideas for making every section feel underwater; hexagon (or similar) pattern on the sides of Certifications and Services; re-list sections the live site has that we don't.
- **Fix**:
  - **Plunge transition**: removed the hero's shrink-into-rounded-frame and the About section's rounded opening window (both read as a "box"). New `.hero__plunge` — a wave-edged waterline (front wave + foam stroke, swelling sideways) with caustic light and bubbles — is scrubbed up over the footage while the camera pushes in (`frame` 1.06 → 1.22) and sinks (`media` yPercent 22). Shared `--water` colour (#0a3550): the hero ends on it (`.hero__floor`, independent of the footage transform), the About section starts on it (`.dive__seam`, fades out after ~8% of the section; window gradient and intro veil retinted from ink to water). Seam checked frame by frame at 30/60/85/100/120% of a viewport, desktop and phone.
  - Bugs hit: GSAP read the CSS `translateY(101%)` as a fixed 909px and stacked it on its tween (start state now set only by GSAP, layer hidden until `.has-motion`); the positioned plunge painted over the static hero copy (`.hero__inner` now `position: relative; z-index: 1`); `backdrop-filter` on the water body made it a different shade from the wave (removed).
  - **Hex field**: honeycomb via an SVG mask on `.services`/`.certs` `::before`, shown only at the left/right edges (fades out across 12–27% and toward top/bottom), plus `::after` "sonar" band sweeping down through the same cells (9 s loop). In Services the content is pinned, so the cells drift upward past it. Hidden ≤560 px (no side gutters).
- **Gap re-check vs nereussubsea.com** (live sections we don't have): banner contact strip with all phone numbers; Green Dive Boat banner; About Us block with company video + core values; Our Belief / Experience Our Service; long services copy + Underwater ROV feature (Deep Trekker Revolution specs); Ship Agency UAE & Oman announcement; Green Truck / COP28 banner; Associated Group Companies (BCM, Blessed Marine); WhatsApp chat widget; floating back-to-top; header dropdowns to sub-pages. Not missing: Team (commented out on live), footer "Our Services" (removed on request), Dubai Maritime City address (commented out on live).
- **Files touched**: `index.html`, `src/motion.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/390 — no errors or horizontal overflow; transition frames reviewed for seams; hex field and sweep visible in both sections.
- **Status**: Done (water-animation ideas proposed, not built).

### 2026-10-30 — Cleaning footage in About, hero branches card/scroll cue/local times removed, hover = shadow only, map arrows, compact footer offices

- **Request/Problem**: Use cleaning footage in the About section; remove the "Scroll" text, the hero "Our branches" card and every local-time display; hovers should only add a box shadow (no layout shift); add two small arrows to navigate the ports map; footer office cards duplicated the Branches section design and took too much space.
- **Fix**:
  - **About**: user pointed at `gemini_generated_video_f04481a9.mp4`, but that is the hero's aerial port clip; the new `gemini_generated_video_800ae80e.mp4` (added 2026-10-30) shows ROV + divers at the hull and a diver brush-cleaning fouling, so that one was used. Encoded with the watermark crop via `tools/video/upscale.swift` → `public/media/hull-cleaning-diver.mp4` (1280×720, 2.5 Mbps, 3.2 MB) + poster; replaces `hull-cleaning.mp4` for step 01 and its ambient background.
  - **Hero**: removed the branches card (hubs, route SVG, hub JS) and the scroll cue; hero is single-column. Headline still cycles "the UAE / Singapore / Greece" from a word list. Nav "Branches" now targets the offices section (`id="branches"`). Removed the dead enquiry branch-routing code (only the hub cards used it).
  - **Local time** removed everywhere: footer office headers, ports detail fact, map pin cards; clock code removed from `main.js` and `ports.js`.
  - **Hover**: removed hover movement — button lift, office card rise, close-button rotate, arrow nudges ("All articles", "Read article", "Back to top"), blog image zoom — replaced with box shadows on buttons, office cards, cert panels, blog images, close button, map pins and port arrows. Cert panels no longer open on hover (that resized the row); they open on click/keys/auto-advance.
  - **Ports map**: arrow pill (‹ port name ›) over the bottom of the map, outside the fade mask (new `.ports__stage` wrapper); uses the same `step()` as the list arrows, so map, list and detail stay in sync. Fixed-width name so the pill never resizes.
  - **Footer offices**: boxed cards → compact three-column directory with hairline dividers, smaller type, no backgrounds (stacked with top rules on phones).
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/ports.js`, `src/styles.css`, new `public/media/hull-cleaning-diver.{mp4,jpg}`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/390 — no errors/overflow; step-01 video plays `hull-cleaning-diver.mp4`; map arrows UAE → Malaysia → UAE → Singapore with list/detail in sync; no hubs/cue/`data-tz`/"local" text left; hover rect unchanged for nav button, office card, blog card, cert panel.
- **Status**: Done.

### 2026-10-29 — Removed "Vessel due in port?" section; nav Contact now points to footer contact block

- **Request/Problem**: Remove the standalone `#contact` section ("Vessel due in port? Tell us where and when."); make the header's "Contact" link go to the footer's contact details instead.
- **Fix**: Deleted the `.contact` section (the `<h2>`, blurb, mailto/call buttons) and its CSS (`.contact`, `.contact__inner`, `.contact h2`, `.contact p`, `.contact__actions`) and the now-dead clip-path/button-stagger scroll animation in `closingSections()` (`src/motion.js`), which was already null-guarded so nothing broke while it was unused. Moved `id="contact"` onto the footer's "Contact Us" wrap (`index.html`), so the nav link, the still-standing "24/7 Enquiry" and "Discuss your vessel" buttons (which open the enquiry modal, unaffected by this) and any other `href="#contact"` now land on the UAE/Greece/Singapore address cards.
- **Files touched**: `index.html`, `src/motion.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/390 — clicking the nav "Contact" link lands inside `<footer>` at "Contact Us" (confirmed via `closest("footer")`), `.contact__inner` no longer exists, no console/page errors, no horizontal overflow.
- **Status**: Done.

### 2026-10-29 — Certifications panel gallery, wordmarks/marquee removed, hero trust strip, enquiry modal

- **Request/Problem**: New certifications style; remove footer description, the big "NEREUS SUBSEA" wordmarks (hero + footer) and the Fujairah/Singapore/Athens marquee; implement the recommended hero changes; enquiry button opens a modal with the live site's form fields.
- **Fix**:
  - **Certifications** → expanding panel gallery (replaces the register list, seal ring, logo belt and cursor plate): nine slim panels (number, mono logo, vertical name); the open panel widens to show the colour logo plate, "Approved service supplier", name, full name · country, Singapore/UAE certificate pills. Opens on hover (140 ms intent), click or arrow keys; auto-advances every 5 s with a progress line while in view on desktop (paused on hover/focus/off screen; off for reduced motion). Under 900 px it becomes an accordion. Panels rise in with a clip on scroll (`motion.js`); logic in `main.js`.
  - **Removed**: hero wordmark (+ its CSS/scroll tween), footer wordmark (+ split animation), footer welcome paragraph, offices marquee (+ CSS/scrub).
  - **Hero**: trust strip under the CTAs (9 class approvals · 34 ports covered · Est. 2016), animated "Scroll" cue at the bottom, "Divers on call" status on each branch card; clicking a branch opens the enquiry routed to that branch (was: scroll to offices). The suggested "video zooms to region" was not done — the footage is one port, not a map.
  - **Enquiry modal** (`<dialog id="enquiry">`): opened by "24/7 Enquiry", both "Discuss your vessel" buttons and branch cards. Ink-wash circle grows from the clicked button, panel and fields rise in (Web Animations API, no GSAP dependency); reverse on close; Esc/backdrop/× close; focus returns to the trigger; page scroll locked (Lenis stopped). Fields = live form: Name, Company Name, Phone, Email, Select Service (6 options), Your Requirements, sum captcha with Refresh, Submit. Validation highlights fields. Submit opens the visitor's email app with the enquiry prefilled (no backend locally); set `data-endpoint` on `#enquiryForm` to POST instead (e.g. the live `enquiry-mail.php`).
  - Footer: base row gets its own rule/spacing; offices section padding rebalanced after the marquee removal.
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` OK; headless Chrome 1440/390 — no errors or overflow; panel hover + auto-advance verified; modal opens/validates/closes on Esc with focus restored and scroll unlocked; branch card routes ("Routed to our Singapore branch").
- **Open**: decide where enquiries should be delivered (live PHP endpoint vs. email hand-off).
- **Status**: Done.

### 2026-10-29 — Certifications redesign + motion, footer revamp, sharper hero media

- **Request/Problem**: (1) Certifications ("Approved by nine class societies") is the weakest section — add animation and suggest UI improvements. (2) Revamp the footer with the live nereussubsea.com footer content minus "Our Services", plus a picture/animation. (3) Hero image not high-definition.
- **Fix**:
  - **Hero**: cause = 1280×720 source compressed to 1.8 Mbps, then zoomed ~1.19× in CSS to hide the generator watermark → ~2.7× upscale on Retina. Re-rendered from the original Gemini clip with new `tools/video/upscale.swift` (watermark crop baked in, Lanczos upscale + unsharp mask): `hero-presence-hd.mp4` 1920×1080 @ 5 Mbps (6.3 MB) for screens where width×DPR > 1600, `hero-presence.mp4` 1280×720 @ 2 Mbps (2.5 MB) for phones; posters regenerated at 1080p. CSS zoom removed. Old files in scratchpad `hero/old`. Source is still AI 720p — true HD needs a native 1080p/4K render.
  - **Certifications**: white 3×3 card grid → editorial register. Rotating seal ring ("Approved service supplier · IACS class · Singapore · UAE") around the counting "9" (spins faster while scrolling); monochrome logo belt (new `tools/mono-logo.swift` → `public/media/certs/mono/*.png`) that drifts and is pushed/skewed by scroll velocity; numbered rows 01–09 with full society name + country, rule draws in and parts rise per row; on hover the name turns serif italic cyan, a cyan wash sweeps the row and a colour logo plate trails the cursor with velocity tilt. Intro now notes all nine are IACS members. Same PDF links.
  - **Footer**: underwater scene band — animated surface waves (3 SVG layers), hull-inspection footage (lazy, paused off screen, scroll parallax), light shafts, rising bubbles — with "Skip the Broker. / Deal with the Doers." + "Direct Service. Direct Expertise." + email CTA. Then live-site content: logo, A BCM Group Company, welcome paragraph; Quick Links (6, to nereussubsea.com); Email Us; Connect Us (6 socials as pills); Contact Us = UAE/Greece/Singapore cards with every phone number from the live footer + live local time; wordmark; "Copyright © 2026 NEREUS SUBSEA PTE. LTD. All Rights Reserved" + Back to top. "Our Services" column dropped as requested.
  - Bug fixed: cert names stuck ~40px low — CSS `transform` transition fought GSAP's `y` tween; hover nudge moved to the `translate` property.
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/styles.css`, new `tools/video/upscale.swift`, `tools/mono-logo.swift`, `public/media/hero-presence-hd.mp4`, replaced `hero-presence.mp4` / `hero-start.jpg` / `hero-end.jpg`, new `public/media/certs/mono/`.
- **Tests/validation**: `npm run build` OK; headless Chrome at 1440, 820, 390 — no page errors, no horizontal overflow; cert hover plate verified; footer clocks populate.
- **Open**: LR logo source is cropped ("Registe") on the live site too — need a clean file; hero sharpness ceiling is the 720p AI source.
- **Status**: Done.

### 2026-10-29 — About/"Skip the Broker" story, slower Services, Belgrade-style live ports map

- **Request/Problem**: (1) Second section should carry the "Physical Underwater Service Provider / Skip the Broker" copy and work as About Us; remove the depth meter (0–18 m). (2) Services transitions too fast. (3) Ports map should look and move like belgradearbor.rs/en#Around (user screenshots).
- **Fix**:
  - **About** (`#about`, was `#maintenance`): intro = eyebrow "About Nereus Subsea · Est. 2016", H2 "Physical Underwater Service Provider", tagline, full paragraph, facts row (2016 / 3 offices / 24/7). Steps 01–03 = Direct Service / Technical Expertise / Direct Accountability (verbatim lines) + short supporting notes (draft copy for content review) + pledge "One direct relationship. One accountable service provider." Removed the duplicated services chips from step 03. Depth meter markup/CSS/JS removed. Intro holds for ~5% of the section before the footage opens (`main.js` reveal offset). Nav "Underwater" → "About"; hero ghost CTA → "Why Nereus"; Services intro no longer repeats the broker line.
  - **Services**: scroll per service 0.85 → 1.35 viewport heights, scrub 0.8 → 1.6, image glide 0.9 → 1.6 and crossfade 0.45 → 0.9 timeline units (sine easing), longer text reveal/exit staggers.
  - **Ports** (rewritten `src/ports.js`, new markup/CSS): left = "Ports covered" + large Instrument Serif place list (self-hosted woff2 in `public/fonts`, ~30 KB, loads only when the list is built), six rows visible, active row italic with cyan bar, roving focus + arrow/Home/End keys, up/down buttons, "NN / 34"; detail block below (caps name + flag, primary port / mobilisation / local time with icons, summary line, service chips). Right = tilted world plane (perspective, graticule + dot grid extended past world bounds, radial fade) with a rAF camera: scroll-in unfold (flat → tilted, zooming in), idle drift, pointer parallax, eased glide to the selected port. Standing flag pins with stems, active pin enlarges with a card (name, region, local time), ground ping rings, office hubs (Fujairah/Singapore/Athens) with diamonds + labels, route arc from serving office with draw-on, flowing dashes and a moving vessel dot. Loop runs only while visible; reduced motion renders a static pose.
  - Bugs found and fixed during verification: list went blank when focus/scroll-into-view scrolled the clipped list (host pinned to scrollTop 0); detail block stuck invisible because a CSS opacity transition on the GSAP-animated element made ScrollTrigger re-record opacity 0 (swap fade moved to children); pins nested inside the 3D plane were dropped by Chrome's layer sorting (and `translateZ` on the ground layer made it worse) → pins moved to a flat overlay positioned by projecting anchors through the same transform (`DOMMatrix`) each frame.
- **Files touched**: `index.html`, `src/main.js`, `src/motion.js`, `src/ports.js`, `src/styles.css`, new `public/fonts/instrument-serif{,-italic}.woff2`.
- **Tests/validation**: `npm run build` OK; headless Chrome at 1440×900 and 390×844 — no page errors, no horizontal overflow, depth meter absent, list/detail/map stay in sync (UAE → Japan → Las Palmas), camera moves on select and keeps drifting when idle, route present for non-office ports.
- **Open**: mobilisation times, primary ports and office mapping in the ports panel are still placeholder data; About step notes are draft wording.
- **Status**: Done.

### 2026-10-29 — Homepage gap analysis vs nereussubsea.com; added Certifications, Testimonials, Insights

- **Request/Problem**: Compare the local homepage with the live site, list missing sections, add certifications, testimonials and blog using the Belgrade Arbor / Resn-style motion, and confirm whether services appear twice.
- **Gap analysis** (live homepage has 23 blocks; local had 7): missing locally were About Us / Our Belief / Experience Our Service (brand story), standalone "Skip the Broker" block (only merged into the services intro), on-page enquiry form (local is mailto/tel only), top contact bar, Associated Group Companies (BCM, Blessed Marine logos), Certifications, Testimonials, Recent Blog, and the "Our Team" bios that sit in the live HTML. Live "Recent Blog" renders empty; posts came from /blog/.
- **Services twice?** Locally, yes in part: Dive step 03 ("Full underwater scope") lists six services as chips, then the Services section lists all eight. The live site repeats services far more (intro "Our Services" block + eight individual blocks + enquiry dropdown). Not changed — awaiting decision.
- **Fix**:
  - `#certifications` after Services: outlined "9" that counts up on scroll, 3×3 tiles (logo on a light plate with `mix-blend-mode: multiply`, Singapore/UAE PDF links to the live site), clip-path wipe + 3D lift entrance, pointer glow and hover tilt. Phones: one column, logo beside name.
  - `#testimonials` after Ports: 8 verbatim quotes (omissions marked "…"). Desktop pins and scrubs the track sideways, cards skew with scroll speed and settle back, each card rises in via `containerAnimation`, progress "NN / 08". Phones: native scroll-snap swipe row with counter driven from `main.js`.
  - `#insights` before Contact: latest 3 posts from /blog/ (images cropped to the photo half of the social banners), image wipe + zoom settle, staggered copy, middle card drifts against scroll; nav gains "Insights".
  - `ScrollTrigger.sort()` before refresh so the second pin measures in page order.
- **Files touched**: `index.html`, `src/motion.js`, `src/main.js`, `src/styles.css`, new `public/media/certs/*.webp` (9), `public/media/blog/*.jpg` (3).
- **Tests/validation**: `npm run build` OK; headless Chrome (system Chrome via scratchpad playwright-core) at 1440×900 and 390×844 — no page errors, no horizontal overflow, counter reaches 9, testimonials pin runs 01→08. Fixed during review: logos overflowing plates, skew not settling, quote mark overlapping text, counter wrapping.
- **Open / for content + ops**: certificate file names suggest several Singapore certificates are past validity (BV 01-05-2026, CCS 09-06-2026, RINA 16-10-2026, ClassNK 10-05-2025, KR 29-08-2025) — verify before launch. The live LR logo asset itself is cropped ("Registe"). Testimonials are long for a homepage (content plan suggests ≤35 words) — trimming needs client-approved wording.
- **Status**: Done.

### 2026-10-29 — Reconciled chat-export history (chatNew/chatNew2/chatNew3.json); premium-design suggestions proposed

- **Request/Problem**: User supplied three raw VS Code/Copilot chat-session export JSONs (`chatNew.json` 50 MB/14 requests Oct 12–27, `chatNew2.json` 2 MB/2 requests Oct 27, `chatNew3.json` 0.5 MB/2 requests Oct 22) and asked for a tracker covering their sessions, an understanding of work done, and premium-design suggestions referencing belgradearbor.rs and cornrevolution.resn.global.
- **Findings**:
  - `chatNew.json`'s 14 requests are the primary build history and are **already fully captured** in the Log entries below (2026-10-12 through 2026-10-27 22:48). No undocumented work found.
  - `chatNew3.json`'s 2 requests are the original content/SEO planning discussion — already saved verbatim as `plan/content-plan.md`. No action needed.
  - `chatNew2.json` (workspace path `/Users/amrita.pandey/Desktop/Project/website_nereusa/`, Oct 27 15:18–15:53) is a **parallel/earlier session** covering the same premium-motion ask as `chatNew.json` request 10–12, but with a different plan framing and one instruction — "use only 1 service image for all" — that was **not** carried into the final build. Verified against current code: `index.html` still references 8 distinct `public/media/services/*.webp` files (maintenance, repair, inspection, salvage, specialist, fleet, rov, agency), matching the Phase 3 log entry below, not the single-shared-image approach. Treating `chatNew2`'s session as superseded; no code change made.
  - Current live state confirmed by reading code (not just tracker claims): 8-section single-page site (`hero` → `dive`/maintenance → `services` → `ports` → `offices` → `contact`), GSAP+ScrollTrigger+Lenis motion (`src/motion.js`), dark navy/cyan theme (`--ink #04121f`, `--cyan #4fd8ff`, Inter font), 34-port world map (`src/ports.js`), 4 compressed MP4s (1.1–2.2 MB each) in `public/media/`.
- **Premium-design suggestions**: proposed, **not implemented** — see "Premium design suggestions" section below for the list (cursor/micro-interaction layer, typographic contrast, texture/depth, proof-and-craft details, performance guardrails). Awaiting user go-ahead before building any of them.
- **Files touched**: `plan/tracker.md` only.
- **Status**: Done (reconciliation + suggestions). No implementation in this entry.

### 2026-10-27 — Services rebuilt in Belgrade "intro" style; motion for closing sections

- **Request/Problem**: Services should animate like the user's screen recording of belgradearbor.rs (`~/Desktop/Screen Recording 2026-10-27 at 10.41.16 PM.mov`; frames extracted with `tools/video/frames.swift`). Ports/Offices/Contact/Footer looked plain.
- **Fix**:
  - Services: header scrolls normally; `.services__stage` pins on desktop for 8 × 0.85 vh. Eyebrow (`NN — Service`) types in per character; lead paragraph resolves word-by-word from blur; tag pills follow. A shared two-shape image cluster (rounded 3D-tilted "parallelogram" frames, built by `motion.js` from each slide's image) crossfades to the next service and glides to the opposite side while text swaps sides; words exit end-first. Progress bar + counter bottom-left. Mobile/no-motion: stacked text+image list with simple reveals. Text split keeps an `.sr-only` copy for screen readers.
  - Ports: map unfolds via clip-path; panel staggers in; flag pins pop in sequentially when the map is 35% visible (`is-inview`).
  - Offices: scroll-scrubbed outlined marquee (Fujairah · Singapore · Athens), cards rise with 3D tilt, flags pop, pointer-follow glow.
  - Contact: card unfolds (clip-path + scale scrub), buttons slide in, pointer glow. Footer: giant "NEREUS SUBSEA" wordmark letters rise.
  - Fixes: first-slide hold was stretched by the image drift tween (now added last with `tl.duration()`); `.btn`/`.svc`/`.office` hovers use `translate` so CSS transitions don't fight GSAP transforms; footer wordmark is a `div` (avoids `.footer p` override); cluster images `loading=lazy`.
- **Files touched**: `index.html`, `src/motion.js`, `src/ports.js`, `src/styles.css`, `tools/shots.cjs`, `tools/video/frames.swift`.
- **Tests/validation**: `npm run build` OK; headless screenshots 1440/390 for all sections, no page errors; ScrollTrigger timeline progress verified via dev-only `window.__motion`. Perf: first load 111 KB, LCP 232 ms (unchanged); 1.2 MB after 3 s (hero video + motion chunk).
- **Status**: Done.

### 2026-10-27 — Premium motion redesign, Phases 0–4

- **Request/Problem**: Remove site-wide water overlay; Belgrade Arbor-style motion and hero; Ports map with flag pins + zoom + side panel (dummy metadata); Services pinned horizontal scroll with stock photos; keep load within ~1–2 s.
- **Fix**: See "Active plan" checklist above for per-phase detail.
- **Files touched**: `index.html`, `src/main.js`, `src/styles.css`, new `src/motion.js`, `src/ports.js`, `src/data/{ports,world-path}.js`, `public/media/{flags,services}/*`, re-encoded `public/media/*.mp4`, `tools/{perf,shots}.cjs`, `tools/video/compress.swift`, `package.json` (+gsap, +lenis).
- **Tests/validation**: `npm run build` OK; headless screenshots 1440×900 and 390×844 of hero, hero scrolled, services (start/mid), ports (world + zoomed), offices — no page errors; perf via `tools/perf.cjs` (numbers in Phase 4 note). Run tools with `PW_CORE=/tmp/pwtool/node_modules/playwright-core`.
- **Status**: Phases 0–4 done. Phase 5 (polish: offices/contact reveals, reduced-motion pass, keyboard checks, port metadata real content) not started.

### 2026-10-22 — Site-wide flowing water effect

- **Request/Problem**: Add a water-flow effect across the whole website.
- **Fix**: Fixed, non-interactive `.ocean` layer (z-index 40, below nav): two drifting caustic layers from an inline SVG `feTurbulence` tile (seamless, GPU transform-only animation), swaying light rays, and 10 slow rising bubbles. Rays/bubbles hidden under reduced motion. Dev server restarted at http://127.0.0.1:5180/.
- **Files touched**: `index.html`, `src/styles.css`.
- **Tests/validation**: Headless screenshots of hero/offices/contact at 1440×900.
- **Status**: Done.

### 2026-10-12 — Removed procedural animation; used realistic ai-artwork divers/ROV clip

- **Request/Problem**: User rejected the code-drawn animated clip; asked to use the realistic `ai-artwork-video` (divers + ROV) and whether realistic video can be generated.
- **Answer**: No generative video model is available to the agent; realistic footage must come from the user's tools (Firefly/Gemini/DomoAI etc.).
- **Fix**: Deleted `tools/hull-cleaning/` and `hull-cleaning-wide.*`. New `tools/video/clip.swift` trims 0–1.35 s of the ai-artwork video (underwater part only; later it surfaces into a city/website mock-up), crops the top 120 px to remove the "DomoAI" watermark, and ping-pongs frames for a seamless loop; `tools/video/encode.swift` (now auto-sizes) → `public/media/divers-rov.mp4` (496×744, ~1.2 MB) + poster. Dive steps now map 1:1: 01 hull-cleaning, 02 divers-rov (portrait `.dive__frame--portrait`), 03 hull-inspection. JS sorts videos by `data-step-video`.
- **Files touched**: `index.html`, `src/main.js`, `src/styles.css`, `tools/video/{clip,encode}.swift`, `public/media/divers-rov.{mp4,jpg}`.
- **Tests/validation**: Headless screenshots 1440×900 / 390×844 for all three steps; `npm run build` passed.
- **Status**: Done. Clip is short (2.6 s ping-pong loop) and has no ship hull; a longer realistic hull-cleaning wide shot still needs to come from the user's generator.

### 2026-10-12 — Self-generated wide-shot hull-cleaning video

- **Request/Problem**: Generate an original zoomed-out ship-cleaning video instead of relying on the supplied close-up clips.
- **Fix**: Built a procedural canvas scene (`tools/hull-cleaning/scene.html`): water surface, hull with boot-top, plate seams, bilge keel, fouling/barnacles/weed, a diver steering a 3-brush cleaning cart that leaves clean anti-fouling plates behind, debris plume, a second survey diver with lamp, bubbles, marine snow and light rays. All motion is periodic in 12 s (camera pans with the cart) so it loops seamlessly. Rendered 288 frames (`render.cjs`, headless Chromium) and encoded H.264 1280×720 24fps with AVFoundation (`encode.swift`) → `public/media/hull-cleaning-wide.mp4` (~5.9 MB) + poster `.jpg`. Step 01 now uses it; ambient blur disabled for this clip. Original `hull-cleaning.mp4` kept, not referenced.
- **Files touched**: `tools/hull-cleaning/{scene.html,render.cjs,encode.swift}`, `public/media/hull-cleaning-wide.{mp4,jpg}`, `index.html`.
- **Tests/validation**: Decoded frame from MP4 via AVFoundation (12 s, 1280 wide); headless screenshots 1440×900 / 390×844; `npm run build` passed.
- **Regenerate**: `PW_CORE=<path>/playwright-core node tools/hull-cleaning/render.cjs /tmp/hull-frames 24 && swift tools/hull-cleaning/encode.swift /tmp/hull-frames public/media/hull-cleaning-wide.mp4 24`. Open `scene.html` directly for a live preview.
- **Status**: Done. Note: this is an illustrated clip next to photoreal AI hero/inspection footage — user previously rejected mixed photo/illustration; confirm the style is acceptable.

### 2026-10-12 — Zoomed-out underwater maintenance video framing

- **Request/Problem**: Hull-cleaning video in the scroll "dive" section felt too zoomed in; show more of the ship and the cleaning, using the supplied reference videos.
- **Context**: Site was rebuilt earlier (vanilla Vite: `index.html`, `src/main.js`, `src/styles.css`, `public/media/*`; old site backed up to `../website_nereusa_old_site_backup`). Source clips are AI-generated close-ups (1280×720), so a true wider shot cannot be re-rendered without new footage.
- **Fix**: Video now sits in a smaller feathered `.dive__frame` (whole 16:9 frame visible, no extra 1.06/1.18 zoom), over a blurred, enlarged still of the same scene (`.dive__ambient`) that extends water and hull past the frame, plus surface light rays. Scroll reveal now pulls the camera back (1.35 → 1). Step cards size to their content; mobile frame sits above the card.
- **Files touched**: `index.html`, `src/main.js`, `src/styles.css`.
- **Tests/validation**: `npm run build` passed; headless Chromium screenshots at 1440×900 and 390×844 across the reveal and steps.
- **Status**: Done. For a genuinely wider shot (full hull + diver in frame), new footage/generation with a wide-angle prompt is needed.

### 2026-10-12 — Handoff imported into project tracker

- **Request/Problem**: Create a project tracker and seed it with the full Nereus chat handoff so new sessions in this repo do not re-discover architecture, rejected designs, map data, artwork limits, or remaining work.
- **Fix**: Added this tracker under `plan/tracker.md` and a mirrored user-level `nereus-tracker.md`. Captured project context, locked design decisions, architecture table, map list, artwork limits, run commands, open work, original requirements checklist, and prior implementation log entries from the handoff.
- **Files touched**: `plan/tracker.md`; `~/Library/Application Support/Code/User/prompts/nereus-tracker.md`.
- **Tests/validation**: N/A (documentation only).
- **Status**: Done. Implementation state unchanged; next coding session should read this file first.

### 2026-10-10 — Reference-artwork hero and underwater motion (handoff baseline)

- **Request/Problem**: Continue the standalone Nereus prototype; replace poor hero photographs with the supplied reference illustration; add underwater motion throughout the page.
- **Fix**: Single React artwork scene with responsive WebP crops, gentle scene drift, animated rays/caustics across all eight sections, shared pause/resume controls, offscreen/hidden-tab suspension, and reduced-motion / Save-Data / 2g support. Removed obsolete slideshow state and duplicated image layers; matched the initial HTML fallback to the mobile source. Existing navigation and enquiry flow retained. Hero copy: “Nereus Subsea.” + underwater ship maintenance; CTAs “Discuss Your Vessel” and “Our Services”. Fake live-operation telemetry removed. ROV section uses local Deep Trekker photograph.
- **Files touched**: `hero.jsx`, `hero.css`, `index.html`, `README.md`, `assets/reference-ocean-wide.webp`, `assets/reference-ocean-mobile.webp` (under website_nereusa). No Chimera application files.
- **Tests/validation**: Production Playwright check (`/tmp/verify-nereus-react.cjs`) passed at 320 / 390 / 768 / 1024 / 1440 / 1920 widths — no overflow or hero/control collisions; rendered pixel motion; stable paused transforms; all eight section effects; motion preferences; image failure; no-JS artwork fallback; enquiry open/close. Prettier, focused ESLint, Vite build passed. Services-carousel semantic HTML diagnostic remains unrelated.
- **Status**: Animation implementation complete at handoff. Preview was http://127.0.0.1:5178/. **Blocked for production sharpness:** supplied 738×1600 screenshot only yields ~636×312 usable crop with baked-in interface text; resampling does not restore detail. Scene/lighting moves, not individual divers. Enquiry submission remains demo-only.

### 2026-10-05..09 — Earlier prototype iterations (from session history)

- **Request/Problem**: Build Nereus Subsea site from reference video/screenshots; map coverage; services carousel; contact modal; logo; ~30% content expansion; underwater hero animation.
- **Evolution**:
  1. Standalone HTML with SVG diving scene, map, carousel, scroll reveals.
  2. Mixed maintenance photographs + animated illustrated divers — **user rejected**.
  3. React photographic multi-view slideshow (Dolphin Diving reference for crossfade/drift; Hydrex researched; no competitor imagery copied) — **user rejected photo quality**.
  4. Settled on single illustrated reference as animated background + stronger underwater effects site-wide (see 2026-10-10 entry).
- **Also delivered along the way**: 34 map locations with markers/labels/routes; removal of redundant country list once markers confirmed; Nereus logo; enquiry modal; content pulled/expanded from company site; navigation, counters, footer retained.
- **Files touched**: Evolving set under website_nereusa (`index.html`, assets, later `hero.jsx` / `hero.css` / Vite `package.json`). Temporary `/tmp/site` pipeline obsolete.
- **Status**: Superseded by 2026-10-10 baseline. Preserve rejection of mixed photo/cartoon hero and of claiming high-res restoration.
