# 3D: media

Thirty-six media lines in `page.md`, in page order. **Three are already encoded** in `content/media.json` (the Bricks of the Future and WAYLAY pages use them) and the 3D page links to those same files, unchanged, so they cost no new bytes. **Thirty-three are new**, all in `content/work/3d/`.

Paths: `A` = `/home/luca/porcofolio/readymag-archive`, `M` = `the art director's folder/masters`. Content paths are relative to `content/`, as `media.mjs` takes them.

**No image on this page keeps transparency.** Every PNG master here was checked channel by channel: all are RGBA with every alpha at 255, or RGB, so they go in as `.jpg` (opaque masters as `.png` are refused). No `--bg` anywhere. No crop: the world crops in CSS (`object-fit: cover` into its tiles), so every master goes in whole.

**Two new masters** (in `M`, the only files I made): the two grid loops don't loop cleanly in the archive (first frame against last frame: 21 dB and 30 dB, a visible jump every 12 s). Each master is the clip from 1 s to 12 s with its last second cross-faded into its first second, so it ends exactly where it starts (seam now 43 dB and 48 dB, like any two neighbouring frames): 11 s, 275 frames, 1280×720, H.264 CRF 17. Command, for the record:
`ffmpeg -i <clip> -filter_complex "[0]trim=1:12,setpts=PTS-STARTPTS[a];[0]trim=0:1,setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=1:offset=10,format=yuv420p" -an -c:v libx264 -crf 17 -preset slow -r 25 <out>`

The other loops were measured the same way: the title ring, both cube loops, the glass cross and the walker loop seamlessly (52 to 57 dB); the soft cross is close (37 dB); the lamp loop jumps by design (the heads turn red, then the loop restarts white, as on the WAYLAY page).

| # | Content path | Source | Kind | Instructions | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `work/3d/torus.mp4` | `A/videos/PUDCFVjIjjyfiVSfS_LAr.mp4` (intro0001-0150, 1920×1080, 6.25 s, silent) | loop | `--poster 1.2` (the ring diagonal, "3D" readable on both sides). First media: the homepage card's cover | New |
| 2 | `work/3d/gallery.jpg` | `A/images/08-3d/27.png` (1209×680, alpha all 255) | photo | | New |
| 3 | `work/3d/visitor.jpg` | `A/images/08-3d/28.png` (1920×1080, alpha all 255) | photo | | New |
| 4 | `work/3d/cubes-viewport.mp4` | `A/videos/naok1NoUWNI-MEnHjxWxP.mp4` (viewport.mp4, 1080×1920, 4.17 s, silent) | loop | `--poster 2` | New |
| 5 | `work/3d/grid-viewport.mp4` | `M/grid-viewport-loop.mp4`, made from `A/videos/S_EF0VLzjtbh7Yt_7TCNv.mp4` (viewport.mp4, 1280×720, 12 s) | loop | `--poster 3`. Cross-faded master (above) | New |
| 6 | `work/3d/clay-dial.jpg` | `A/images/08-3d/02.png` (440×440, alpha all 255) | photo | Small master: its tile is at most 285 px at 1440 and 440 px at 2560, so it holds at 1x | New |
| 7 | `work/3d/clay-faders.jpg` | `A/images/08-3d/03.png` (560×560) | photo | | New |
| 8 | `work/3d/clay-console.jpg` | `A/images/08-3d/05.png` (560×560) | photo | | New |
| 9 | `work/3d/clay-keys.jpg` | `A/images/08-3d/06.png` (478×478) | photo | | New |
| 10 | `work/bricks-of-the-future/console-stand.jpg` | `A/images/08-3d/04.png` (same master, sha256 match) | photo | Linked from the 3D page as `bricks-of-the-future/console-stand.jpg`; cropped square in CSS | **Encoded, unchanged** |
| 11 | `work/3d/dial.jpg` | `A/images/08-3d/07.png` (920×920) | photo | | New |
| 12 | `work/3d/faders.jpg` | `A/images/08-3d/10.png` (946×946; the same file as `12-bricks-of-the-future/11.png`, which the Bricks page leaves out) | photo | | New |
| 13 | `work/3d/controls.jpg` | `A/images/08-3d/11.png` (885×885) | photo | | New |
| 14 | `work/3d/grid-render.mp4` | `M/grid-render-loop.mp4`, made from `A/videos/XIG84nmch5hJNj62nIShT.mp4` (0001-0300, 1280×720, 12 s) | loop | `--poster 6`. Cross-faded master (above) | New |
| 15 | `work/3d/cubes-render.mp4` | `A/videos/wYnvB2PNHNx4bYeEc6I0r.mp4` (0001-0100, 1080×1920, 4.17 s) | loop | `--poster 2` (the white cube in view) | New |
| 16 | `work/3d/box-name.jpg` | `A/images/08-3d/21.png` (1180×1180) | photo | | New |
| 17 | `work/3d/box-logo.jpg` | `A/images/08-3d/22.png` (1180×1180) | photo | | New |
| 18 | `work/3d/box-lid.jpg` | `A/images/08-3d/23.png` (1180×664) | photo | | New |
| 19 | `work/3d/box-sentence.jpg` | `A/images/08-3d/20.png` (1180×664) | photo | Not the Bricks page's `box-sentence.jpg` (that one is the stacked boxes, `25.png`); different file, different folder | New |
| 20 | `work/3d/audience-grid.jpg` | `A/images/08-3d/32.png` (722×722) | photo | | New |
| 21 | `work/3d/audience-floor.jpg` | `A/images/08-3d/33.png` (722×722) | photo | | New |
| 22 | `work/3d/audience-close.jpg` | `A/images/08-3d/35.png` (722×722) | photo | | New |
| 23 | `work/3d/pit.jpg` | `A/images/08-3d/26.png` (1209×680) | photo | Full content width at desktop (≈1200 px at 1440), full bleed on phones | New |
| 24 | `work/3d/gap-1.jpg` | `A/images/08-3d/13.png` (1182×665) | photo | | New |
| 25 | `work/3d/gap-2.jpg` | `A/images/08-3d/14.png` (1182×665) | photo | | New |
| 26 | `work/3d/gap-3.jpg` | `A/images/08-3d/15.png` (1209×680) | photo | | New |
| 27 | `work/3d/gap-4.jpg` | `A/images/08-3d/16.png` (1209×680) | photo | | New |
| 28 | `work/3d/lives.jpg` | `A/images/08-3d/31.jpg` (2880×1548, JPEG) | photo | Full bleed. Same scene as WAYLAY's `three-lives.png` (a different, transparent file from the WAYLAY archive page) | New |
| 29 | `work/3d/audience-orange.jpg` | `A/images/08-3d/36.png` (1286×2286, portrait) | photo | Portrait: `media.mjs` makes it 1200 px wide at most, plenty for a five-column tile | New |
| 30 | `work/3d/theatre.mp4` | `A/videos/GzeEr2NITM8CAf5nhUAkW.mp4` (theatre_animation, 1920×1920, 4.17 s; byte-identical to the WAYLAY archive's `CFPGoEA69ywbKNRZI7gbi.mp4`) | loop | `--poster 2.2`. The full square, not WAYLAY's 16:9 crop (`waylay/audience.mp4`), so it needs its own encode | New |
| 31 | `work/bricks-of-the-future/sculpture.mp4` | `A/videos/e0Je21yjwBZUO6-NFzoex.mp4` (cropped 2296×2300; byte-identical to the 3D archive's `r7oFfQGS5AVrf5G_zNxNg.mp4`) | loop | Linked from the 3D page as `bricks-of-the-future/sculpture.mp4` | **Encoded, unchanged** |
| 32 | `work/3d/cross.mp4` | `A/videos/oIpq6nLRgcP_72hVkbqgJ.mp4` (0001-0120, 1920×1080, 5 s) | loop | `--poster 1`. Cropped square in CSS (the object is centred) | New |
| 33 | `work/3d/cross-soft.mp4` | `A/videos/8Yc7WtMNdEwzYWQZdZ7wO.mp4` (4.mp4, 1000×1000, 4.96 s) | loop | `--poster 1` | New |
| 34 | `work/3d/walker.mp4` | `A/videos/mpLA1aKVCNTNfxTpJmZGQ.mp4` (final dinamico, 3000×3000, 8.29 s) | loop | `--poster 2`. `media.mjs` brings it down to 1920 | New |
| 35 | `work/waylay/bear.mp4` | `A/videos/c2W4QTZxQdI-zlyHNHqSN.mp4` (byte-identical to the 3D archive's `Wo_uAmGU1Yfn6pqwh_CMe.mp4`) | loop | Linked from the 3D page as `waylay/bear.mp4`; shown at most 488 px wide (soft render) | **Encoded, unchanged** |
| 36 | `work/3d/marble.jpg` | `A/images/08-3d/38.png` (2190×2190) | photo | The last picture. Same subject as Frammenti's `hero.jpg`, a different render (red light, more dust) | New |

**Linking across folders:** the three reused files are referenced with a path from the page (`bricks-of-the-future/console-stand.jpg`, `bricks-of-the-future/sculpture.mp4`, `waylay/bear.mp4`). `lib/site.mjs` resolves any key that is in the manifest, so this builds as is. If Luca prefers every page to own its files, encode the same three masters into `work/3d/` (`console-stand.jpg`, `sculpture.mp4`, `bear.mp4`) and change the three lines; the world targets them by file name (`data-m`), so the CSS doesn't change.

## Commands

```sh
A=/home/luca/porcofolio/readymag-archive
M=the art director's folder/masters
node media.mjs $A/videos/PUDCFVjIjjyfiVSfS_LAr.mp4 work/3d/torus.mp4 --poster 1.2
node media.mjs $A/images/08-3d/27.png work/3d/gallery.jpg
node media.mjs $A/images/08-3d/28.png work/3d/visitor.jpg
node media.mjs $A/videos/naok1NoUWNI-MEnHjxWxP.mp4 work/3d/cubes-viewport.mp4 --poster 2
node media.mjs $M/grid-viewport-loop.mp4 work/3d/grid-viewport.mp4 --poster 3
node media.mjs $A/images/08-3d/02.png work/3d/clay-dial.jpg
node media.mjs $A/images/08-3d/03.png work/3d/clay-faders.jpg
node media.mjs $A/images/08-3d/05.png work/3d/clay-console.jpg
node media.mjs $A/images/08-3d/06.png work/3d/clay-keys.jpg
node media.mjs $A/images/08-3d/07.png work/3d/dial.jpg
node media.mjs $A/images/08-3d/10.png work/3d/faders.jpg
node media.mjs $A/images/08-3d/11.png work/3d/controls.jpg
node media.mjs $M/grid-render-loop.mp4 work/3d/grid-render.mp4 --poster 6
node media.mjs $A/videos/wYnvB2PNHNx4bYeEc6I0r.mp4 work/3d/cubes-render.mp4 --poster 2
node media.mjs $A/images/08-3d/21.png work/3d/box-name.jpg
node media.mjs $A/images/08-3d/22.png work/3d/box-logo.jpg
node media.mjs $A/images/08-3d/23.png work/3d/box-lid.jpg
node media.mjs $A/images/08-3d/20.png work/3d/box-sentence.jpg
node media.mjs $A/images/08-3d/32.png work/3d/audience-grid.jpg
node media.mjs $A/images/08-3d/33.png work/3d/audience-floor.jpg
node media.mjs $A/images/08-3d/35.png work/3d/audience-close.jpg
node media.mjs $A/images/08-3d/26.png work/3d/pit.jpg
node media.mjs $A/images/08-3d/13.png work/3d/gap-1.jpg
node media.mjs $A/images/08-3d/14.png work/3d/gap-2.jpg
node media.mjs $A/images/08-3d/15.png work/3d/gap-3.jpg
node media.mjs $A/images/08-3d/16.png work/3d/gap-4.jpg
node media.mjs $A/images/08-3d/31.jpg work/3d/lives.jpg
node media.mjs $A/images/08-3d/36.png work/3d/audience-orange.jpg
node media.mjs $A/videos/GzeEr2NITM8CAf5nhUAkW.mp4 work/3d/theatre.mp4 --poster 2.2
node media.mjs $A/videos/oIpq6nLRgcP_72hVkbqgJ.mp4 work/3d/cross.mp4 --poster 1
node media.mjs $A/videos/8Yc7WtMNdEwzYWQZdZ7wO.mp4 work/3d/cross-soft.mp4 --poster 1
node media.mjs $A/videos/mpLA1aKVCNTNfxTpJmZGQ.mp4 work/3d/walker.mp4 --poster 2
node media.mjs $A/images/08-3d/38.png work/3d/marble.jpg
```

The masters in `M` sit in a scratch folder that a reboot clears: copy them to `~/porcofolio/masters/3d/` before encoding if they should be kept.

## World files (not media: no `media.mjs`)

| Content path | What |
| --- | --- |
| `work/3d/world.css` | The world (`build/world.css`), 12.8 KB published |
| `work/3d/fonts/hubot-sans.woff2` | Hubot Sans, the Google Fonts Latin subset, unmodified (93.1 KB) |
| `work/3d/fonts/ofl.txt` | Its OFL text, headed by the file name |

No `world.js`, no CSS image.

## Overlaps with other pages

| 3D archive file | Also on |
| --- | --- |
| `04.png` | Bricks of the Future, `console-stand.jpg` (same master): reused here |
| `09.png` | Bricks, `keys.jpg` (same master): left out here |
| `25.png` | Bricks, `box-sentence.jpg` (cropped): left out here |
| `10.png` | Same file as `12-bricks-of-the-future/11.png`, which Bricks leaves out: used here as `faders.jpg` |
| `24.jpg` | Same file as `12-bricks-of-the-future/14.jpg`: left out |
| `t66z9TtpLQ6bc2oz9XWyL.mp4` (console running) | Bricks, `console.mp4`: left out here |
| `Eea6V0cySRxmy4lcvKxw_.mp4` (box turning) | Bricks, `box.mp4`: left out here |
| `r7oFfQGS5AVrf5G_zNxNg.mp4` (sculpture) | Bricks, `sculpture.mp4`: reused here |
| `JcMXnDYBoGptd1uuxXqdn.mp4` (Netflix/WAYLAY title) | WAYLAY, `title.mp4`: left out here |
| `Wo_uAmGU1Yfn6pqwh_CMe.mp4` (bear) | WAYLAY, `bear.mp4`: reused here |
| `GzeEr2NITM8CAf5nhUAkW.mp4` (lamp over the audience) | WAYLAY, `audience.mp4` (a 16:9 crop): here the full square, new encode |
| `31.jpg` (three lives) | WAYLAY, `three-lives.png` (another file of the same scene) |
| `38.png` (marble breaking up) | Frammenti, `hero.jpg` (another render of the same model) |

## Left out, and why

- `01.png`: a still of the title loop, which runs as the first media.
- `08.jpg`: the console's front at 576 px, too small; `04.png` shows the whole console.
- `09.png` (the keys) and `t66z…` (the console running): the heart of the Bricks page already (`keys.jpg`, `console.mp4`); here the colour close-ups are the dial, the faders and the view from above.
- `12.png`: a fifth brick macro, with a ragged transparent strip along its top 46 rows (it would need a crop); the four gaps tell it.
- `17.png`: the finished mosaic picture, a flat 2D image; the page is about 3D.
- `18.png`, `19.png`: one viewport still, twice; the viewport loop shows it moving.
- `24.jpg`, `25.png`, `Eea6…`: the small box shot, the stacked boxes and the turning box, all on the Bricks page already; the four box shots kept here are the ones Bricks doesn't show.
- `29.jpg`, `30.jpg`: the same poster twice, of the two cube loops, which run here.
- `34.png`, `37.png`: stills of the lamp and the audience; the loop shows them.
- `JcMX…`: the Netflix logo card. Not our work, and it closes the WAYLAY page.
