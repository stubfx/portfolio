# AI gallery: media

Every media line in `page.md`, in page order. **None is in `content/media.json` yet** (the page is new): every file needs one `node media.mjs` run.

Masters are in `the art director's folder/masters/` (written by `tools/masters.py`: flattened to RGB, JPEG q95 4:4:4; the 1 px semi-transparent border Readymag's export left on some PNGs trimmed). The scratch disk is temporary: encode before it is cleared, or copy `masters/` somewhere durable first. Archive paths are relative to `/home/luca/porcofolio/readymag-archive/`.

Below, `M` = the masters folder.

| # | Content path | Archive source | Kind | Treatment | Command |
| --- | --- | --- | --- | --- | --- |
| 1 | `ai-gallery/hero.jpg` | `images/15-ai-gallery/02.png` (2080×1166) | photo | flattened (opaque PNG) | `node media.mjs M/hero.jpg work/ai-gallery/hero.jpg` |
| 2 | `ai-gallery/soldier.jpg` | `…/03.png` (1134×635) | photo | as is | `node media.mjs M/soldier.jpg work/ai-gallery/soldier.jpg` |
| 3 | `ai-gallery/horns.jpg` | `…/04.png` (1134×635) | photo | as is | `node media.mjs M/horns.jpg work/ai-gallery/horns.jpg` |
| 4 | `ai-gallery/warrior.jpg` | `…/05.png` → 1132×634 | photo | 1 px border trimmed | `node media.mjs M/warrior.jpg work/ai-gallery/warrior.jpg` |
| 5 | `ai-gallery/dancer.jpg` | `…/07.png` → 1132×634 | photo | 1 px border trimmed | `node media.mjs M/dancer.jpg work/ai-gallery/dancer.jpg` |
| 6 | `ai-gallery/dog.jpg` | `…/09.png` (2080×1166) | photo | as is | `node media.mjs M/dog.jpg work/ai-gallery/dog.jpg` |
| 7 | `ai-gallery/wall.jpg` | `…/01.png` (960×2240, flat 40 % alpha) | photo | composited at 20 % over white: the wash as Readymag showed it (sampled `#d7d7d9`–`#f5f3f2` on screen). Portrait: media.mjs keeps 960 px (never upscales) | `node media.mjs M/wall.jpg work/ai-gallery/wall.jpg` |
| 8 | `ai-gallery/pulse-key.jpg` | `…/10.png` (2080×1387) | photo | as is (the logo and tagline are part of the work) | `node media.mjs M/pulse-key.jpg work/ai-gallery/pulse-key.jpg` |
| 9 | `ai-gallery/pulse-rain.jpg` | `…/11.png` (1776×995) | photo | as is | `node media.mjs M/pulse-rain.jpg work/ai-gallery/pulse-rain.jpg` |
| 10 | `ai-gallery/pulse-can.jpg` | `…/12.png` (2080×1170) | photo | as is. Its ground is flat `#36a431`, the room's colour: don't crop, recolour or `--bg` it | `node media.mjs M/pulse-can.jpg work/ai-gallery/pulse-can.jpg` |
| 11 | `https://vimeo.com/1090441541/607f970419` (poster `work/vimeo-1090441541.jpg`) | Vimeo "PULSEUP", 15 s; thumbnail `images/15-ai-gallery/vimeo-1090441541.jpg` (1280×720) | embed | poster from the archived thumbnail | `node media.mjs --embed https://vimeo.com/1090441541/607f970419 work --from /home/luca/porcofolio/readymag-archive/images/15-ai-gallery/vimeo-1090441541.jpg` |
| 12 | `ai-gallery/pulse-board.jpg` | `…/13.png` (1920×1554, transparent) | photo | flattened on white on purpose: it hangs as a white card on the green (its green numbers 1–3 would vanish on the room) | `node media.mjs M/pulse-board.jpg work/ai-gallery/pulse-board.jpg` |
| 13 | `ai-gallery/pulse-takes.jpg` | `…/14.jpg` (1200×1600) → 1200×1549 | photo | the last, unfinished row cut off (it ended in a white gap). A dense mosaic: media.mjs will step its JPEG quality down to fit 600 KB (q3 gives 833 KB, so expect about q5); the AVIFs carry it | `node media.mjs M/pulse-takes.jpg work/ai-gallery/pulse-takes.jpg` |
| 14 | `ai-gallery/rose.jpg` | `…/15.png` (1685×1004) | photo | as is | `node media.mjs M/rose.jpg work/ai-gallery/rose.jpg` |
| 15–26 | `ai-gallery/story-01.jpg` … `story-12.jpg` | `…/16.png` … `27.png` (1030×577; `20.png` → 1028×549) | photo | as is; story-05 (`20.png`) trimmed 1 px | `for i in 01 02 03 04 05 06 07 08 09 10 11 12; do node media.mjs M/story-$i.jpg work/ai-gallery/story-$i.jpg; done` |
| 27–35 | `ai-gallery/spartan-1.jpg` … `spartan-9.jpg` | `…/28.png` … `36.png` (997×997) | photo | 31, 32, 34, 35, 36 trimmed 1 px; **spartan-6** (`33.png`, 1632×2912) cut to 4:5, 1632×2040 from y 420, crest to feet | `for i in 1 2 3 4 5 6 7 8 9; do node media.mjs M/spartan-$i.jpg work/ai-gallery/spartan-$i.jpg; done` |
| 36 | `ai-gallery/astronaut.mp4` | `videos/L47GDorLZBBhQ16Q-bcm4.mp4` (1080², 6.7 s: 100 pictures, each held 2 frames) | loop | **re-timed for WCAG 2.3.1**: the 100 pictures, in order, each held 0.25 s → 25 s at 24 fps, 880×880, no audio. Its first picture is the clay astronaut of `37.png`, so the poster is at 0. Test encode: 5.4 MB H.264, 3.9 MB AV1 | `node media.mjs M/astronaut.mp4 work/ai-gallery/astronaut.mp4 --poster 0` |
| 37 | `ai-gallery/cube.mp4` | `videos/7FDI8Th7LQYCYdYzkRQgm.mp4` (2000², 8.3 s) | loop | **re-timed**: half speed (16.5 s), 1200×1200, 24 fps, no audio. Background stays pure white (Y 235). Test encode: 2.2 MB H.264 | `node media.mjs M/cube.mp4 work/ai-gallery/cube.mp4 --poster 4` |
| 38 | `ai-gallery/window.mp4` | `videos/D_-mhvlZuFHwYGfXwOaae.mp4` (intro_ai_blackmirror, 1376×864, 3.2 s, with an AAC track) | loop | **re-timed**: a third of the speed (9.7 s), 29.97 fps, **audio dropped** so it plays as a silent loop. Poster at 2.5 s: the symbol over the green field. Test encode: 2.2 MB H.264 | `node media.mjs M/window.mp4 work/ai-gallery/window.mp4 --poster 2.5` |

Flash check on the re-timed masters (relative luminance; any area over 25 % of a 10° field at the size shown): cube 2.5, window 2.0, astronaut 2.0 flashes a second at worst. The originals: 4.5, 4.5 and 5.5. Script: `tools/flash2.py`.

Photo budgets, test-encoded with media.mjs's own settings (q3, 2400 px max): every photo under 600 KB except `pulse-takes` (handled by media.mjs's quality step-down). Largest others: pulse-board 340 KB, pulse-key 330 KB, pulse-rain 315 KB, hero 272 KB.

## The intro_ai_blackmirror clip: it belongs here

It closes the Readymag AI gallery page (its last screen, full bleed on black), and it is the clearest proof of the page's own claim: the life symbol never moves while the AI rebuilds the world around and inside it. It's the work, not a joke. WAYLAY's page tells the live-event story and doesn't need it; here it is the last room, with the cube that opened the Readymag page, and the punch line comes out of it. It keeps a link back to WAYLAY.

## Left out, and why

| Archive file | Why |
| --- | --- |
| `images/15-ai-gallery/06.png` (cyborg, seen from behind) | Reads as fan service next to the soldier, the hero and the dog. Six frames prove the look as well as eight |
| `images/15-ai-gallery/08.png` (white-haired girl, crop top) | Same reason |
| `images/15-ai-gallery/37.png` (clay astronaut) | It is the astronaut loop's first picture, so it is already the loop's poster (`--poster 0`) |
| The three clips at their original speed | They flash four to five and a half times a second (WCAG 2.3.1). The re-timed masters keep every picture and only hold each one longer; the window also loses its sound track |
