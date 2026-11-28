# Sguardi: media

Every media line in `page.md`, in order. None is in `content/media.json` yet (the page is new): all five are new encodes. All are photos (JPEG); there are no clips on the Readymag page and no transparency to keep.

The three cropped masters are in this folder's `masters/`. Masters never enter the repo: copy them to `~/porcofolio/masters/sguardi/` first, then run `media.mjs` from the repo.

| Content path | Master (source) | Kind | Instructions | media.json |
| --- | --- | --- | --- | --- |
| `sguardi/cover.jpg` | `~/porcofolio/readymag-archive/images/17-sguardi/01.png` (2111×1408, opaque PNG) | photo | As is. `node media.mjs ~/porcofolio/readymag-archive/images/17-sguardi/01.png work/sguardi/cover.jpg`. The first media: the hero, loads eagerly | new |
| `sguardi/grid.jpg` | `masters/grid.jpg` (1590×1116), from `03.png` flattened on white (it has 2424 half-transparent edge pixels) and cropped to x 110–1700, y 60–1176: the eight pages with their shadows | photo | `node media.mjs ~/porcofolio/masters/sguardi/grid.jpg work/sguardi/grid.jpg`. Keep this exact crop: the grid's deal mask in `world.css` is positioned for it (pages at 386 px and 540 px pitch) | new |
| `sguardi/issue-a.jpg` | `masters/issue-a.jpg` (2048×944), the left half of `04.jpg` (x 0–2048) | photo | `node media.mjs ~/porcofolio/masters/sguardi/issue-a.jpg work/sguardi/issue-a.jpg`. The strip is split in two so each half keeps its full resolution under media.mjs's 2400 px cap (the whole strip would drop from 4096 to 2400 px). `world.css` sets them side by side as one strip; it assumes the halves are equal and the strip's ratio is 4096/944 | new |
| `sguardi/issue-b.jpg` | `masters/issue-b.jpg` (2048×944), the right half of `04.jpg` (x 2048–4096) | photo | `node media.mjs ~/porcofolio/masters/sguardi/issue-b.jpg work/sguardi/issue-b.jpg`. Same as above | new |
| `sguardi/spreads.jpg` | `~/porcofolio/readymag-archive/images/17-sguardi/05.png` (1758×1172, opaque PNG) | photo | As is. `node media.mjs ~/porcofolio/readymag-archive/images/17-sguardi/05.png work/sguardi/spreads.jpg` | new |

No posters, trims or `--bg` needed. `masters/grid.jpg` is already flattened, so it needs no `--bg`.

`tools/masters.py` remakes the three masters from the archive.

## Left out

| Source | Why |
| --- | --- |
| `images/17-sguardi/02.png` (1920×1080, 1.7 MB) | A flat maroon texture used as a background, not a picture of the work. The world draws it: a `#3D2020` → `#331A1A` gradient on the band, with the grain on top |
| Readymag's green hamburger and up-arrow | The old site's navigation, not part of the page |
| Close-ups cropped from the strip (the contents page, the chapter openers) | Each spread is about 330 px wide in the 4096 px strip: blurry at any useful size. The contents page is typeset live instead, as the Sommario section |
