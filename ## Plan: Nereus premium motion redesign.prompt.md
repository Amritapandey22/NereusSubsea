## Plan: Nereus premium motion redesign

The site keeps its dark navy and cyan design. I'll remove the full-page water layer, rebuild the hero in the Belgrade Arbor style, and add two new sections: a Services section with sideways-scrolling cards and a Ports slider with a map. The animation code loads only after the page has appeared, and all new photos load only as you scroll near them. That keeps the page appearing in about 1–2 seconds.

### Load-time budget
**What loads before the visitor scrolls:**

| Item | Size |
|---|---|
| Page code and styles (HTML, CSS, JS) | under 60 KB compressed |
| Hero still image (the first big thing on screen) | about 100 KB |
| Videos, service photos, port photos | nothing (loaded as you scroll near them) |
| Animation libraries (GSAP, ScrollTrigger, Lenis) | about 48 KB compressed, loaded once the browser is idle after the page appears |

**Targets:**
- Main content appears in under 2 seconds on a fast 4G connection.
- Nothing on the page jumps around while loading.

### Steps and how heavy each one is

**Phase 0 – Cleanup and speed baseline** · light
1. Remove the full-page water layer (ripples, rays, bubbles).
2. The hero shows its still image first; the video starts loading only after the page has finished loading.
3. Re-compress the two largest videos so they load faster:
   - Hero video: 4.7 MB → about 2 MB
   - Inspection video: 7 MB → about 2 MB
4. Record the current load time and page weight so we can compare before and after.

**Phase 1 – Motion foundation** · light (about 48 KB of libraries)
5. Add the GSAP, ScrollTrigger and Lenis libraries.
   - Lenis gives the smooth, gliding scroll.
   - GSAP and ScrollTrigger tie animations to scroll position.
   - All of it is skipped for visitors with reduced motion or data-saver turned on.
6. Build shared effects used across the site:
   - text that rises in line by line;
   - images that move slightly slower than the page (parallax);
   - sections that fade in.
7. The underwater video section keeps its current scroll behaviour.

**Phase 2 – Hero in the Belgrade style** · medium
8. A full-screen video with a very large "NEREUS SUBSEA" title. The letters reveal on load, with no separate loading screen.
9. On scroll:
   - The full-screen video shrinks into a rounded frame.
   - The title drifts upward.
   - The UAE, Singapore and Greece branch cards and their local clocks stay.

**Phase 3 – Services, page holds while cards slide sideways** · medium (8 photos, about 70 KB each, loaded as you scroll)
10. On desktop the page holds in place while the 8 cards slide sideways. A progress bar and an "01 / 08" counter show where you are. On phones it becomes a normal swipe row.
11. Each card has a 2–3 sentence summary and 3–5 bullet points based on the Nereus website text.
12. Photos come from Unsplash or Pexels, saved in a small, fast image format (WebP). I'll list the photo credits in the README.

**Phase 4 – Ports slider** · heaviest (34 photos, about 50 KB each, loaded as you scroll)
13. A world map with pins for all 34 locations. I'll reuse the map and coordinates from the old site's backup. The pin for the card you're looking at lights up and pulses.
14. Cards move with dragging, the arrow buttons or the keyboard. Each card shows:
    - a photo, the flag and the name;
    - "services available here": cleaning, inspection, repair, ROV and salvage;
    - Ship Agency, on UAE and Oman ports only.
15. Only the next few cards' photos load ahead of time. Locations without a real matching photo share 4–5 general harbour photos, so those download only once.
16. New page order: Hero → Underwater video → Services → Ports → Offices → Contact. The top menu links will be updated to match.

**Phase 5 – Polish and checks** · light
17. Text animations on the Offices and Contact sections, plus calmer versions for visitors with reduced motion turned on.
18. Checks:
    - A production build.
    - Screenshots of each section at desktop (1440 px) and phone (390 px) width.
    - Load time and page weight on first load and after scrolling the whole page.
    - Keyboard use of the slider.
    - A run with reduced motion turned on.

### Limits so the work doesn't loop
- **Photo search:** at most 2 searches per service or port; after that I use a general harbour photo.
- **Visual tweaks:** at most 2 rounds per section; after that I report back to you rather than keep adjusting.
- **Fallback for Services:** if the held-in-place Services section clashes with the underwater video section, I'll switch to a simpler CSS version of the same effect.

**Not included:** a loading screen, 3D or WebGL effects, new videos, a working enquiry-form backend, and facts about each port.
