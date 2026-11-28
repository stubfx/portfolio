# WAYLAY: media

Fourteen media lines in `page.md`, in page order. `A` = `/home/luca/porcofolio/readymag-archive`, `I` = `A/images/11-waylay-black-mirror`. Ten are already encoded in `content/media.json` and stay as they are. Three are re-encoded because the black page exposes things the light paper hid, and one is new.

| # | Content path | Archive source | Kind | Status | Instructions |
| --- | --- | --- | --- | --- | --- |
| 1 | `waylay/audience.mp4` | `A/videos/CFPGoEA69ywbKNRZI7gbi.mp4` (theatre_animation, 1920×1920, 4.17 s, silent) | loop | **Encoded, unchanged** | Already cropped to 16:9 (`crop=1920:1080:0:342`), `--poster 2.2`. Edges measure `#020202`: melts into the black. Stays the first media, so it stays the homepage card cover. |
| 2 | `waylay/teasers.png` | `I/04.png` (1471×1075, 43% transparent) | png (cutout) | **Re-encode** | Re-cut to its content: `crop=1039:940:243:20`. On black the soft phone shadows are invisible, so the margin was dead space: the phones now render about 1.4× bigger in the same column and the caption sits under them. The bear peeking over the left phone is kept (checked). |
| 3 | `waylay/homepage.jpg` | `I/05.png` (1920×1828, opaque) | photo | **Encoded, unchanged** | Already cropped `1920:1240:0:0`. The world fades its top 5%, bottom 24%, sides 2.5% in CSS. |
| 4 | `waylay/countdown.jpg` | `I/03.png` (3112×1751) | photo | **Encoded, unchanged** | Faded in CSS (top 12%, bottom 22%, sides 7%). |
| 5 | `waylay/vote.jpg` | `I/07.png` (1920×1080) | photo | **Encoded, unchanged** | Black edges; no mask. |
| 6 | `waylay/scream-to-jump.png` | `I/08.png` (2886×1623, 53% transparent) | png (cutout) | **Encoded, unchanged** | Full bleed: the empty black around the phones is the stage, and the last paragraph sits in its right quarter. |
| 7 | `waylay/three-lives.png` | `I/09.png` (1640×939, transparent pool) | png (cutout) | **Encoded, unchanged** | The black pool disappears on black; only the lit figures and their glow show. |
| 8 | `waylay/game-over.mp4` | `A/videos/L-OVHZpvQWjdLD6jUPtWa.mp4` (over2video, 1440×1440, 6.03 s, silent) | loop | **Re-encode** | Two defects that only show on black. (a) The master has a **1 px white line on its bottom row and right column** (values 250 to 255; an export artifact, also in today's encode): a hairline frame on black. (b) Its ground is dark grey (`#111` to `#2F2F2F`): a visible grey square. Fix both: `crop=1438:1438:0:0,colorlevels=rimin=0.2:gimin=0.2:bimin=0.2`. The ground goes to pure black and the head floats; the grey head reads `#8A8A8A`, the red and GAME OVER are untouched (checked frame by frame, `look/gameover-graded.png`). `--poster 5.5` as before. |
| 9 | `waylay/day-after.jpg` | `I/10.png` (1920×1080, ground `#14191D`) | photo | **Encoded, unchanged** | Faded in CSS (top 16%, bottom 18%, sides 12%), so the slate ground dissolves into black. |
| 10 | `waylay/game-over-post.png` | `I/11.png` (1211×1592, 28% transparent) | png (cutout) | **Re-encode** | Re-cut to its content: `crop=868:1492:246:25`. In the current file the phone is only 58% of the width, so at a 420 px column it rendered 245 px wide; cropped, it fills about 90%. Still portrait (`narrow`), still transparent at the corners. |
| 11 | `waylay/bear.mp4` | `A/videos/c2W4QTZxQdI-zlyHNHqSN.mp4` (bear.mp4, 1000×1000, 2.46 s, 59 frames at 24 fps, **no audio stream**) | loop | **New** | No crop, no trim: first and last frames match (PSNR 48 dB), so it loops without a jump. `--poster 1.0` (the face to camera). Edges `#000`. Shown at most 640 CSS px wide (the render is soft by design, depth of field; Readymag blew it up to 1,914 px). |
| 12 | `waylay/keepsake.jpg` | `I/14.png` (2161×1727, 86% transparent, white chalk lines) | photo | **Encoded, unchanged** | Flattened with `--bg '#000000'`, which is exactly this world's paper. |
| 13 | `waylay/prototype.jpg` | `I/13.png` (1920×1080, black ground) | photo | **Encoded, unchanged** | |
| 14 | `waylay/title.mp4` | `A/videos/Bk-bbdXm9qzVRsn6h72_Z.mp4` (1920×1000, 8.29 s, silent) | loop | **Encoded, unchanged** | The end card, full bleed. `--poster 4.5` (WAYLAY legible) is what reduced motion shows. |

Commands (masters to the scratch masters folder first; `media.mjs` has no crop or grade):

```sh
M=~/porcofolio/masters/waylay; A=~/porcofolio/readymag-archive; I=$A/images/11-waylay-black-mirror; mkdir -p $M
ffmpeg -i $I/04.png -vf crop=1039:940:243:20 -pix_fmt rgba $M/teasers-crop.png
ffmpeg -i $I/11.png -vf crop=868:1492:246:25 -pix_fmt rgba $M/game-over-post-crop.png
ffmpeg -i $A/videos/L-OVHZpvQWjdLD6jUPtWa.mp4 -vf "crop=1438:1438:0:0,colorlevels=rimin=0.2:gimin=0.2:bimin=0.2" -an -c:v libx264 -crf 10 -preset slow -pix_fmt yuv420p $M/game-over-black.mp4
node media.mjs $M/teasers-crop.png work/waylay/teasers.png --force
node media.mjs $M/game-over-post-crop.png work/waylay/game-over-post.png --force
node media.mjs $M/game-over-black.mp4 work/waylay/game-over.mp4 --poster 5.5 --force
node media.mjs $A/videos/c2W4QTZxQdI-zlyHNHqSN.mp4 work/waylay/bear.mp4 --poster 1.0
```

The mock used scratch versions of these four (`mock/work/waylay/teasers-crop.png`, `game-over-post-crop.png`, `game-over.mp4`, `bear.mp4`); they are previews, not masters.

**World files (not media):** `content/work/waylay/world.css`, `content/work/waylay/world.js`, `content/work/waylay/fonts/bebas-neue.woff2`, `fonts/montserrat.woff2` and their two OFL texts. No image files: the three lives are drawn in CSS.

## Left out, and why

- **01, Black Mirror's cracked-smiley logo.** Not our work. It opened the Readymag page; here the first thing after the title is our own audience loop.
- **02 and 15, stills of the lamp and the grid.** The hero loop shows the same thing moving. Readymag turned 02 by 90° beside SOLUTION (the lamp became a door of light), the best idea on that page, but it would be a fourth lamp-and-grid. The world keeps its spirit in the hero instead: the loop hung on the right edge with the title in the dark beside it.
- **06, the app's home screen** (the lamp and grid again, on a phone). A fifth appearance of the grid; the countdown already shows the app in hand.
- **12, the single-bear teaser post.** An alternate to 04, which carries the "surprises" copy the story needs.
- **`D_-mhvlZuFHwYGfXwOaae` (intro_ai_blackmirror).** The archive files it under page 15 (AI gallery), not this page.
- **The Italian line "Una nuova home page, nel giorno del lancio."** Never translated on Readymag; the homepage intertitle replaces it.
- **The logic diagram** from the current page. The three escalating headlines (vote, risk, lives) now tell the mechanics on screen; a mono diagram in the middle of the thriller read like documentation.
