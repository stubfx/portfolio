# Pieux Établissements: media

The page is new: **nothing is in `content/media.json` yet**. Every line below is encoded once with `media.mjs`. No loops, no players, no embeds: the Readymag page had none, and the archive's `videos/` folder has no clip for it.

Ready-made masters are in `masters/` beside this file (crops done, lossless; the PNGs with transparency rendered from the archive's SVGs). Copy them to `~/porcofolio/masters/academy/pieux-etablissements/` (masters never enter the repo), then from the repo:

```sh
M=~/porcofolio/masters/academy/pieux-etablissements
for n in nave; do node media.mjs $M/$n-master.jpg work/pieux-etablissements/$n.jpg; done
for n in welcome shine help letterpress plate shirt lettre scaffold facade; do node media.mjs $M/$n-master.png work/pieux-etablissements/$n.jpg; done
for n in grid lockup construction partners; do node media.mjs $M/$n-master.png work/pieux-etablissements/$n.png; done
```

Archive: `~/porcofolio/readymag-archive/images/06-pieux-etablissements/` (`A/` below).

| Content path | Archive source | Kind | Instructions |
| --- | --- | --- | --- |
| `pieux-etablissements/nave.jpg` | `A/01.jpg` (2048²) | photo | As is. The homepage card's cover (first media): its 4:3 centre crop keeps the light shaft and the door |
| `pieux-etablissements/welcome.jpg` | `A/04.png` (598², opaque) | photo, portrait | Crop 399×598 at x 118 (Readymag's own crop): `ffmpeg -i 04.png -vf crop=399:598:118:0` |
| `pieux-etablissements/shine.jpg` | `A/05.png` (598², opaque) | photo, portrait | Crop 399×598 at x 112 |
| `pieux-etablissements/help.jpg` | `A/06.png` (400×600, opaque) | photo, portrait | As is |
| `pieux-etablissements/grid.png` | `A/10.svg`, first path only | png (transparency) | The manual's grid without its labels and dimension lines (the numbers are live text on the page). Render the grid box exactly at the lockup's size: `masters/grid-master.svg` is the wrapper (`viewBox="29.648 30.83 619.233 308.771" preserveAspectRatio="none"`), `rsvg-convert -w 2400 -h 1195 grid-master.svg -o grid-master.png`. Must be 2400×1195, the same as `lockup.png`, so the two stack cell on cell |
| `pieux-etablissements/lockup.png` | `A/11.svg` | png (transparency) | `rsvg-convert -w 2400 -h 1195 11.svg -o lockup-master.png`. The white band of the mark is transparent: on paper it shows the paper. Used five times on the page (the arch, and 5, 4, 3, 2 cm): one file |
| `pieux-etablissements/letterpress.jpg` | `A/19.png` (1024², opaque) | photo | As is. Shown at most 1024 px wide on the page |
| `pieux-etablissements/construction.png` | `A/12.png` (1236×586) | png (transparency) | As is: white lines drawn for a dark ground. Check it on the nave band only (it sits there) |
| `pieux-etablissements/partners.png` | `A/18.png` (1919×1079) | png (transparency) | Crop the clean row: 1080×186 at x 420, y 580 (`crop=1080:186:420:580`). The lockup, the rule, then the Jubilee 2025, the French Embassy to the Holy See, Villa Medici, the Institut français |
| `pieux-etablissements/plate.jpg` | `A/20.png` (1630×904, opaque) | photo | As is |
| `pieux-etablissements/scaffold.jpg` | `A/23.png` (1631×914) | photo | Crop off the 1 px semi-transparent border first, or `media.mjs` sees transparency: `crop=1629:912:1:1` |
| `pieux-etablissements/lettre.jpg` | `A/22.png` (1023×672, opaque) | photo | As is |
| `pieux-etablissements/shirt.jpg` | `A/21.png` (810×673) | photo | Crop the 1 px border: `crop=808:671:1:1` |
| `pieux-etablissements/facade.jpg` | `A/24.png` (2480×941) | photo | Crop the 1 px top and bottom rows: `crop=2480:939:0:1` |

No `--bg`, no `--poster`. The world's stylesheet uses no image of its own (only its two fonts).

## Left out, and why

| Archive file | What it is | Why not |
| --- | --- | --- |
| `02.svg` | The hero's gold construction hairlines | Redrawn live in CSS on the title and the arch, so they can draw in on load and follow the title's real baselines |
| `03.svg` | The lockup in white, for the hero | The first screen is the lockup made of the page: the live title is the name, the nave in an arch is the mark. The real lockup is revealed later, in "The arch" |
| `07.png` = `08.png` | A marble statue at 20% opacity, behind two logo cards | The six logo cards repeat what the mock-ups show in place, and spent the gold band on themselves. The gold band now holds the three verbs |
| `09.png` | A painting crop, behind a logo card | Same |
| `13.svg` to `17.svg` | The clear-space sheet (an outline box, grey corner squares) | A manual page, not a moment; the partners rule says the same about space, with real partners |
| `18.png`, top row and title | The partners row with its 2X / X spacing bands, and the Italian title "Masterbrand · rapporto di affiancamento con i partners" | Labels baked into the image; the rule is now a live sentence ("twice the space they keep between them") above the clean row |
| The embassy's logo in the hero | A Readymag widget, not in the archive list | Unexplained on the original page, and it competed with the mark |
| The six logo cards | Composed in Readymag (shape + picture + SVG), no files | See `07.png` |
