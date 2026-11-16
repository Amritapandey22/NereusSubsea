# Brief: Nereus Subsea island tour clips

## What we are building

The website hero is an interactive tour of three hubs: UAE, Singapore and Greece. The site plays short clips in sequence and waits for the visitor to click before moving on. While it waits, a looping clip keeps the scene alive with waving flags and moving ships.

The website draws all text, pins, cards and buttons on top of the video, so none of that goes in the clips.

The reference is the existing 10-second film: same look, same islands, same camera path. This brief splits it into clips and adds loops.

## How the visitor experiences it

1. The film flies to an island. A waiting loop plays, and the website shows an "Explore" pin on the island.
2. The visitor clicks the pin. A zoom-in clip plays.
3. A detail loop takes over, with flags waving and ships moving. The website shows an information card on top. The loop repeats until the visitor clicks "Next".
4. The film flies to the next island. After Greece it returns to the overview and the tour starts again.

## The one rule that matters most

**Each clip's first frame must be identical to the previous clip's last frame.** The site cuts between clips, and any mismatch shows as a jump.

The simplest way to guarantee this: export the last frame of a clip and use it as the starting image when generating the next clip.

## Clip list

| # | File name | What happens | Plays | Length |
|---|---|---|---|---|
| 1 | `overview-to-uae` | Opens on the overview (globe and all islands), then flies to a wide shot of the UAE island | Once | 2–3 s |
| 2 | `uae-wait` | Wide shot of the UAE with gentle life: water, one or two ships | Loop | 3–5 s |
| 3 | `uae-zoom` | Camera pushes in from the wide shot to a close view of the island | Once | 1.5–2 s |
| 4 | `uae-detail` | Close view with flags waving, ships moving, cranes working | Loop | 3–5 s |
| 5 | `uae-to-singapore` | From the UAE close view, flies to a wide shot of Singapore | Once | 2–3 s |
| 6 | `singapore-wait` | As clip 2, for Singapore | Loop | 3–5 s |
| 7 | `singapore-zoom` | As clip 3, for Singapore | Once | 1.5–2 s |
| 8 | `singapore-detail` | As clip 4, for Singapore | Loop | 3–5 s |
| 9 | `singapore-to-greece` | From the Singapore close view, flies to a wide shot of Greece | Once | 2–3 s |
| 10 | `greece-wait` | As clip 2, for Greece | Loop | 3–5 s |
| 11 | `greece-zoom` | As clip 3, for Greece | Once | 1.5–2 s |
| 12 | `greece-detail` | As clip 4, for Greece | Loop | 3–5 s |
| 13 | `greece-to-overview` | From the Greece close view back to the overview, with the route lines drawing between hubs | Once | 3 s |

### Frame matching

| Clips | Must start on |
|---|---|
| Wait loops (2, 6, 10) | The last frame of the fly-in before them |
| Zoom clips (3, 7, 11) | The first frame of their wait loop |
| Detail loops (4, 8, 12) | The last frame of their zoom clip |
| Fly-ins (5, 9, 13) | The first frame of the detail loop before them |

Clip 13 must also **end** on the exact first frame of clip 1, so the whole tour repeats without a jump.

## Rules for the loop clips (2, 4, 6, 8, 10, 12)

- **Locked camera.** No pan, zoom or drift. Only things in the scene move.
- **Seamless loop.** The last frame flows into the first with no visible jump. For example, ships can exit the frame and re-enter, and flags and water can cycle.
- **Short.** Keep each loop to 3–5 seconds.

## Composition

- **Clear area for the information card.** In each detail loop, keep one third of the frame calm, with no flags or key detail:
  - **UAE and Singapore:** island in the right two-thirds, left third clear.
  - **Greece:** island in the left two-thirds, right third clear.
- **Safe edges.** Wide screens crop the bottom of the frame. Keep anything important out of the bottom 15% and away from the outer edges.
- **No text of any kind.** Remove the "UAE", "Singapore" and "Nereus Subsea" labels that are in the current film.
- **No watermark.** The current film has the Gemini mark in the bottom-right corner.
- **Consistent look.** Same time of day, lighting, colour grade and water colour across all clips.

## Technical specification

| | |
|---|---|
| Resolution | 1920×1080 minimum, 16:9. Higher is welcome. |
| Frame rate | The same in every clip (24 or 30 fps) |
| Audio | None |
| Format | High-quality masters: ProRes 422 or a PNG sequence. We do the web compression. |
| File names | Exactly as in the clip list |

## Also deliver

1. **Stills.** The first frame of every clip as a PNG at full resolution. These show instantly while a clip loads, and they replace the video for visitors who have motion turned off.
2. **Cue sheet.** A simple table or spreadsheet with:
   - each clip's exact length in seconds
   - for each wait loop, the island's centre as a percentage of the frame (for example "x 60%, y 50%"). This is where the website places its "Explore" pin.

## Order of work

Please deliver the UAE set first: clips 1–4, with their stills and cue-sheet rows. We will test it on the site and confirm before the remaining nine clips are made.

## Checklist before sending

- [ ] Every clip starts on the previous clip's last frame
- [ ] Clip 13 ends on clip 1's first frame
- [ ] Loop clips have a locked camera and no visible jump at the loop point
- [ ] Each detail loop has its clear third for the card
- [ ] No text, labels or watermark in any clip
- [ ] All clips share one frame rate and one colour grade
- [ ] File names match the clip list
- [ ] Stills and cue sheet included
