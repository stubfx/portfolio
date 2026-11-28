# Vessel: media

Every media line in `page.md`, in page order. The page is new: **nothing is in `content/media.json` yet**; all eleven need `media.mjs`. All are photos (JPEG); there are no loops, players or embeds (the Readymag page had no video).

Archive: `~/porcofolio/readymag-archive/images/05-vessel-packaging/`. Ready masters, cropped and flattened (opaque RGB, no partial-alpha edges), are in this folder's `masters/`: use those, or redo the crop from the archive file as described.

| # | Content path | Archive source | Kind | Instructions |
| --- | --- | --- | --- | --- |
| hero | `vessel/record.jpg` | `01.png` (1920×1080) | photo | Full frame. Opaque PNG: encode as JPEG. `masters/record.png` |
| 01 | `vessel/cave.jpg` | `03.png` (1375×709, RGBA) | photo | Crop 1 px off every edge (a resampled, partly transparent rim with a light line at the bottom) → 1373×707, flatten. `masters/cave.png` |
| 02 | `vessel/awards.jpg` | `07.png` (1722×973, RGBA) | photo | Crop 1 px off every edge → 1720×971. `masters/awards.png` |
| 03 | `vessel/red-room.jpg` | `05.png` (706×941, RGBA) | photo | Crop 1 px off every edge → 704×939. Portrait: renders with `class="narrow"`; the world places it. `masters/red-room.png` |
| 04 | `vessel/scarf.jpg` | `06.jpg` (750×500) | photo | As is. `masters/scarf.jpg` |
| 05 | `vessel/ring.jpg` | `09.png` (1920×1080) | photo | Full frame. `masters/ring.png` |
| 06 | `vessel/cards-left.jpg` | `10.png` (1430×804, RGBA, alpha all opaque) | photo | Full frame, flatten. `masters/cards-left.png` |
| 07 | `vessel/cards-right.jpg` | `11.png` (1430×804, RGBA, alpha all opaque) | photo | Full frame, flatten. `masters/cards-right.png` |
| 08 | `vessel/cards-close.jpg` | `12.png` (1920×1080) | photo | Crop to the Readymag crop: 1920×695 from y 193 (`crop=1920:695:0:193`). `masters/cards-close.png` |
| 09 | `vessel/wall.jpg` | `13.png` (1920×1080) | photo | Full frame. Dense detail: watch the 600 KB photo budget (an ffmpeg q3 test came out at 500 KB at 1920 wide) |
| 10 | `vessel/box.jpg` | `14.png` (2723×1533, RGBA) | photo | Crop 1 px off top and bottom (partly transparent rows) → 2723×1531; media.mjs scales it to 2400. `masters/box.png` |

Commands (from the repo, masters from this folder; `M` is this folder's `masters/`):

```sh
for n in record cave awards red-room ring cards-left cards-right cards-close wall box; do node media.mjs "$M/$n.png" work/vessel/$n.jpg; done
node media.mjs "$M/scarf.jpg" work/vessel/scarf.jpg
```

No `--bg`: every master is opaque. No `--poster`: no video.

The figures' `data-m` names the world targets: `record`, `cave`, `awards`, `red-room`, `scarf`, `ring`, `cards-left`, `cards-right`, `cards-close`, `wall`, `box`. Renaming a file means renaming it in `world.css` too.

## Not used, and why

| Archive file | Why it's out |
| --- | --- |
| `02.png` (578×427) | The cover lockup, TWENTY ONE PILOTS / VESSEL, as a transparent image: text baked into a picture. It is live type now, as the H1. |
| `04.jpg` (326×225) | The white balaclava on stage. Too small to show sharp at any useful size, even in the wall (the Readymag page showed it at 413 px, upscaled). The wall keeps four photos. |
| `08.png` | The same file as `01.png` (identical bytes): Readymag showed the record twice. Once is enough. |
| `videos/` | No clip belongs to this page. |

## World files (not media: they skip media.json)

`build/world.css`, `build/fonts/bebas-neue.woff2`, `vessel-hollow.woff2`, `jost.woff2`, `jost-bold.woff2`, `build/fonts/ofl.txt`. No images used through `url()` and no `world.js`.
