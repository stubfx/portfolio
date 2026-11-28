# TAPE: media

The page is new: nothing for TAPE is in `content/media.json` yet. All three pictures are transparent PNGs from the font editor, so they go in as `.png` (WebP widths plus one PNG fallback). Masters are in `masters/` (this folder); run from the repo root.

| Line in page.md | Content path | Archive source | Kind | Instructions | In media.json |
| --- | --- | --- | --- | --- | --- |
| `![TAPE in the font editor: …](tape/drawing.png)` | `tape/drawing.png` | `images/09-tape/01.png` (2343×740, RGBA), copied unchanged as `masters/drawing-master.png` | png | `node media.mjs <scratch>/ad/tape/masters/drawing-master.png work/tape/drawing.png`. Landscape, under 2400: canonical 2343, WebP 800/1600/2343, PNG fallback about 70 KB | New |
| `![A to P in the font editor, …](tape/a-to-p.png)` | `tape/a-to-p.png` | `images/09-tape/09.png` (2480×4340), crop x 0, y 0, 2480×2480: rows 1 to 4 of the sheet (A to P). `masters/a-to-p-master.png` | png | `node media.mjs <scratch>/ad/tape/masters/a-to-p-master.png work/tape/a-to-p.png`. Square, so not capped as portrait: canonical 2400, WebP 800/1600/2400. PNG fallback about 460 KB at 2400 in my test encode; if ffmpeg's is over 600 KB, media.mjs steps it down by itself | New |
| `![Q to Z: W is the widest, …](tape/q-to-z.png)` | `tape/q-to-z.png` | `09.png`, crop x 0, y 2480, 2480×1860: rows 5 to 7 (Q to Z, then the two empty cells the page fills with text). `masters/q-to-z-master.png` | png | `node media.mjs <scratch>/ad/tape/masters/q-to-z-master.png work/tape/q-to-z.png`. Landscape: canonical 2400. PNG fallback about 400 KB | New |

`<scratch>` = `(a scratch path)`.

Why the sheet is cut in two: as one portrait master (2480×4340) media.mjs would cap it at 1200 px wide, and the page shows it at about 1260 px at 1440 and 2250 px at 2560. Cut at row 4, both halves stay at 2400 and stack back into the same sheet with no seam (the world sets them flush, one under the other).

The card cover on the homepage will be the page's first media: `drawing.png` (the TAPE outlines with their points), which reads well at 4:3.

## World files (not media.json)

`build/world.css`, `build/world.js`, `build/fonts/tape.woff2`, `build/fonts/jetbrains-mono.woff2`, `build/fonts/ofl.txt` go to `content/work/tape/` as they are. No `url()` images.

## Left out, and why

| Archive file | Why |
| --- | --- |
| `02.svg`, `10.svg` (white alphabet on an orange strip) | Text baked into vectors. The strips are rebuilt in CSS, printing the alphabet in the live TAPE font, and now they run |
| `03.svg` to `07.svg` (the alphabet at 100, 80, 60, 40, 20 px) | Text baked into vectors. The typescale is live TAPE text at those exact sizes, and you can type into it. `03.svg` is the source the TAPE web font was built from |
| `08.svg` (TAPE solid) | Replaced by the live title; its outlines were used to check the font's T, A, P and E and to place the four cut boxes |
| The x boxes and arrows (Readymag widgets, no files) | Rebuilt in CSS on the live title, from the font's own coordinates |
| Video | The page has none in the archive, and none was made |
