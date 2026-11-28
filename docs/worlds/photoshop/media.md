# Photoshop: media

Nothing for this page is in `content/media.json` yet: every line below is new. All are photos (`.jpg` content paths); none is transparent, none is a clip. `A` = `~/porcofolio/readymag-archive/images/07-photoshop/`, `M` = this folder's `masters/`.

| # | Content path | Source | Kind | Instructions |
| --- | --- | --- | --- | --- |
| 1 | `photoshop/window.jpg` | `A/01.png` (1744 × 947, opaque RGB) | photo | As is. The first media: the hero, loaded eagerly |
| 2 | `photoshop/tiger.jpg` | `A/03.png` (1398 × 786, RGBA, alpha all 255) | photo | As is (no real transparency, so `.jpg` is accepted) |
| 3 | `photoshop/firebird.jpg` | `A/02.png` (1394 × 784, RGBA, alpha all 255) | photo | As is |
| 4 | `photoshop/portrait-before.jpg` | `M/portrait-before.png` (843 × 1264, RGB) | photo | Master made from `A/04.png`: the 1 px left and right columns were semi-transparent (a resampling edge, alpha 127), cropped off so `media.mjs` sees an opaque photo. `crop=843:1264:1:0` |
| 5 | `photoshop/portrait-after.jpg` | `M/portrait-after.png` (843 × 1264, RGB) | photo | Same crop from `A/05.png`. Pixel-aligned with 4 |
| 6 | `photoshop/witch-before.jpg` | `A/08.jpg` (4016 × 6016) | photo | As is (portrait orientation: `media.mjs` makes it 1200 wide) |
| 7 | `photoshop/witch-after.jpg` | `A/09.jpg` (1500 × 2250) | photo | As is (1200 wide). The poster's lettering is part of the work |
| 8–16 | `photoshop/bay-1.jpg` … `bay-9.jpg` | `M/bay-1.jpg` … `bay-9.jpg` (750 × 469) | photo | Frames 1, 2, 4, 6, 8, 9, 10, 11 and 13 of the 13-frame sequence Readymag scrubbed by mouse. Not in the archive: recovered from `sh-p.rmcdn.net/…/2283383b-…/0000NN.jpg` (all 13 originals in `M/sequences/ship/`). Frame 13 is byte-identical to `A/06.jpg`. Skipped frames change nothing visible (3), or repeat their neighbour (5, 7, 12) |
| 17–25 | `photoshop/exam-1.jpg` … `exam-9.jpg` | `M/exam-1.jpg` … `exam-9.jpg` (1101 × 633) | photo | Frames 1, 2, 3, 4, 6, 7, 8, 12 and 16 of the 16-frame sequence, recovered from `sh-p.rmcdn.net/…/58ee30fb-…/0000NN.jpg` (all 16 in `M/sequences/book/`). Skipped: 5 (a page corner), 9, 10, 11, 13, 15 (fine detail only), 14 (the rings half drawn; 16 has them whole) |
| 26 | `photoshop/desk.jpg` | `A/13.jpg` (2560 × 1440) | photo | As is (2400 wide) |

The `M/bay-N.jpg` and `M/exam-N.jpg` files are hard links to the originals in `M/sequences/`: the same bytes, renamed by step.

## Commands

```sh
A=~/porcofolio/readymag-archive/images/07-photoshop
M=<this folder>/masters
node media.mjs $A/01.png work/photoshop/window.jpg
node media.mjs $A/03.png work/photoshop/tiger.jpg
node media.mjs $A/02.png work/photoshop/firebird.jpg
node media.mjs $M/portrait-before.png work/photoshop/portrait-before.jpg
node media.mjs $M/portrait-after.png work/photoshop/portrait-after.jpg
node media.mjs $A/08.jpg work/photoshop/witch-before.jpg
node media.mjs $A/09.jpg work/photoshop/witch-after.jpg
for i in 1 2 3 4 5 6 7 8 9; do node media.mjs $M/bay-$i.jpg work/photoshop/bay-$i.jpg; done
for i in 1 2 3 4 5 6 7 8 9; do node media.mjs $M/exam-$i.jpg work/photoshop/exam-$i.jpg; done
node media.mjs $A/13.jpg work/photoshop/desk.jpg
```

Then copy `build/world.css`, `build/eye.svg` and `build/fonts/` into `content/work/photoshop/`, and `page.md` to `content/work/photoshop.md`.

Weight: the bay steps make only the 750 px width; the exam steps 800 and 1101. On the stage all nine steps of a build load together when it comes near (they share one place on screen): roughly 9 × 50 KB of AVIF per build.

## Left out

| Archive file | Why |
| --- | --- |
| `A/06.jpg` | Identical to the bay's last frame (`bay-9.jpg`) |
| `A/07.jpg` (4160 × 200) | Readymag's filmstrip of the bay sequence: thumbnails of thumbnails. The Layers panel replaces it |
| `A/12.jpg` (1054 × 61) | The same filmstrip for the exam |
| `A/10.jpg` | The red sun alone on black: a layer hidden behind the exam's sequence widget, not a picture |
| `A/11.jpg` (2108 × 1186) | The exam finished, sharper than frame 16 but framed tighter (it doesn't stack on the steps). The hero window and the mock-up already show the finished city |
| Sequence frames not listed above | See rows 8–25: no visible change, or a half step |
