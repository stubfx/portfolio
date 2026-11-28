# Bricks of the Future: media

Sixteen media lines in `page.md`, in page order. Eleven are already encoded in `content/media.json` and don't change; five are new. Content paths are relative to `content/`, as `media.mjs` takes them. Archive paths are absolute.

No image on this page keeps transparency: every still goes in as `.jpg`. Each new master's alpha channel was dumped with ffmpeg and counted with the shared `ad/tools/alpha.py`: four are RGBA with every alpha at 255 (fine as `.jpg`), and `21.png` has a semi-transparent top and bottom row that must be cropped off first (checked: the crop leaves 0 non-opaque pixels).

| # | Content path | Archive source | Kind | Instructions | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `work/bricks-of-the-future/museum.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/03.png` | photo | First media, so still the homepage card cover. Plate (hangs) | Encoded, unchanged |
| 2 | `work/bricks-of-the-future/facade.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/08.png` | photo | Full bleed | Encoded, unchanged |
| 3 | `work/bricks-of-the-future/poster-dates.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/23.jpg` | photo | **New.** 1080×1080 JPEG, opaque. No crop. `node media.mjs /home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/23.jpg work/bricks-of-the-future/poster-dates.jpg` | New |
| 4 | `work/bricks-of-the-future/poster-line.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/26.png` | photo | **New.** 670×670, RGBA with every alpha 255. No crop. Small master: it renders at most about 380 px wide (a third of the row), so it holds at 1x and is acceptable at 2x | New |
| 5 | `work/bricks-of-the-future/banner.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/30.png` | photo | Unchanged file; the world crops it square in CSS (`object-fit: cover; object-position: 54% 50%`, checked in `look/banner-crops.png`) | Encoded, unchanged |
| 6 | `work/bricks-of-the-future/console-stand.jpg` | `/home/luca/porcofolio/readymag-archive/images/08-3d/04.png` | photo | **New.** 1320×1026, RGBA with every alpha 255. No crop. The larger, tighter twin of `12-bricks-of-the-future/09.png` (1272×988). Floats in the red room (feathered mask in CSS, not in the file) | New |
| 7 | `work/bricks-of-the-future/console-sketch.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/10.png` (cropped `1412:793:0:1`) | photo | Black plate on red | Encoded, unchanged |
| 8 | `work/bricks-of-the-future/console.mp4` | `/home/luca/porcofolio/readymag-archive/videos/cAB7etwsbnLzG4XOfgy7B.mp4` | loop | 7.97 s, silent, `--poster 4.5`. Floats in the red room | Encoded, unchanged |
| 9 | `work/bricks-of-the-future/keys.jpg` | `/home/luca/porcofolio/readymag-archive/images/08-3d/09.png` | photo | Plate | Encoded, unchanged |
| 10 | `work/bricks-of-the-future/sculpture.mp4` | `/home/luca/porcofolio/readymag-archive/videos/e0Je21yjwBZUO6-NFzoex.mp4` (cropped 2296×2300) | loop | 4 s, silent, `--poster 3.5`. Background exactly `#000`: it sits on the black room with no edge | Encoded, unchanged |
| 11 | `work/bricks-of-the-future/close-up.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/02.png` | photo | **New.** 2098×1180, RGBA with every alpha 255. No crop. The best of the brick macros (the 3D page's `08-3d/12` to `16` are 1182 to 1959 px). Full bleed at the foot of the black room | New |
| 12 | `work/bricks-of-the-future/box.mp4` | `/home/luca/porcofolio/readymag-archive/videos/pQFGQr3KhaVO5QGBLEjTb.mp4` | loop | 6.4 s, silent, `--poster 1.6`. Background `#00386F` (poster `#003C6D`): the blue room is `#003A6E` and the CSS mask hides any seam | Encoded, unchanged |
| 13 | `work/bricks-of-the-future/box-sentence.jpg` | `/home/luca/porcofolio/readymag-archive/images/08-3d/25.png` (cropped `1992:1394:0:0`) | photo | Plate on blue | Encoded, unchanged |
| 14 | `work/bricks-of-the-future/set.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/19.png` | photo | Plate on blue | Encoded, unchanged |
| 15 | `work/bricks-of-the-future/portal-browse.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/21.png` | photo | **New.** 1202×677, rows 0 and 676 semi-transparent. Crop first: `ffmpeg -i /home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/21.png -vf crop=1202:675:0:1 portal-browse-master.png`, then `node media.mjs portal-browse-master.png work/bricks-of-the-future/portal-browse.jpg`. Black plate on white | New |
| 16 | `work/bricks-of-the-future/portal.jpg` | `/home/luca/porcofolio/readymag-archive/images/12-bricks-of-the-future/22.png` (cropped) | photo | Black plate on white | Encoded, unchanged |

No clip is trimmed, no poster time changes, no `--bg` anywhere.

## World files (not media: no `media.mjs`)

| Content path | What | Source |
| --- | --- | --- |
| `work/bricks-of-the-future/world.css` | The world | Built from `world.md` (brick recipe working in `proto/bricks.html`) |
| `work/bricks-of-the-future/world.js` | Snap and lamp, 617 bytes gzipped | `assets/world.js`, ready |
| `work/bricks-of-the-future/arrow.svg` | The hand-drawn arrow, sketch to console | `assets/arrow.svg`, ready (rendered: `proto/arrow.png`) |
| `work/bricks-of-the-future/fonts/inter-display-700.woff2`, `inter-text-400.woff2`, `inter-text-700.woff2`, `ofl.txt` | Inter, three static instances, Latin | Google Fonts "Inter" (OFL), world.md section 2 |

## Left out, and why

- `12-bricks-of-the-future/01.png`, the title card (black type and logos on transparency): the live H1 and the CSS bricks do its job, and it's text baked into an image.
- `04.png` to `07.png`, four more interiors at 1020 px: too small to run large, and `03.png` already shows the museum, its mosaics, glass cases and console.
- `09.png`: replaced by its larger twin `08-3d/04.png`.
- `11.png`, `12.png` (fader and dial close-ups) and `13.png` (the keys at 898 px): the stand shows the whole console, and the keys come from the 2400 px `08-3d/09.png`.
- `14.png`, `15.png`: smaller versions of the box shots already used (`box.mp4` poster, `08-3d/25.png`).
- `16.png` (the box front), `17.png` (the side lockup), `18.png` (the lid logo): the turning box shows the front and the name; three more box details would repeat Readymag's weakest stretch.
- `20.png`, the sculpture on laptop and phone: `21.png` shows the same portal with the works signed, which is the point of the section.
- `24.png`, `25.png`, `27.png` (more posters and a logo close-up), `28.png` (banners on columns), `29.png` (the cube sign): the campaign is the facade, two posters and the brick-front banner. More would turn the section back into a wall of mock-ups.
- The 30-frame image sequences (the floating stud tiles, scrubbed by the mouse): rebuilt in CSS with the pointer lamp (world.md sections 5 and 9). They aren't in the archive anyway.
- From the 3D page: the clay renders of the console (`08-3d/02`, `03`, `05`, `06`), the other brick macros (`12` to `16`), the glowing pit (`26`) and the grey gallery tests (`27`, `28`).
