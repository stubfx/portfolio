# Frammenti: media

Twelve media lines in `page.md`, in page order. Eleven are already encoded in `content/media.json` and stay exactly as they are; one is new (`broadcast.jpg`).

A = `/home/luca/porcofolio/readymag-archive/images/18-rai-frammenti`, V = `/home/luca/porcofolio/readymag-archive/videos`, M = `/home/luca/porcofolio/masters/academy/frammenti`. Content paths are relative to `content/work/`.

| # | Content path | Archive source | Kind | Instructions | In media.json |
| --- | --- | --- | --- | --- | --- |
| 1 | `frammenti/hero.jpg` | `A/01.png` (2513×1787, alpha 255 everywhere) | photo | Unchanged. It is the first media, so it stays the timeline card's cover. The world crops it with CSS only (`object-position: 0% 36%` on desktop, `12% 40%` on phones) and fades its bottom 30% into black | yes, unchanged |
| 2 | `frammenti/sources.png` | `A/03.png` (1040×1114, transparent, with its own dot grid) | png | Unchanged. Shown at most 780 px wide (the 1,040 WebP is the largest variant) | yes, unchanged |
| 3 | `frammenti/hollywood.png` | `A/05.png` (699×712, transparent) | png | Unchanged. Shown in the right column, about 536 px at 1440 | yes, unchanged |
| 4 | `frammenti/model.jpg` | `A/06.png` (2235×1257) | photo | Unchanged, **and must stay unchanged**: the turntable overlay values (left 68.8%, top 18.65% of the width, width 24.03%) are measured on this file. If it is ever cropped or re-exported, re-measure with `tools/measure.py` | yes, unchanged |
| 5 | `frammenti/turntable.mp4` | `V/s67IMg2MDbOdAX57ITGT8.mp4` cropped to 640×1000 (`M/turntable-master.mp4`) | loop | Unchanged. Poster at 0 s matters: frame 0 is the same view, at the same scale, as the still model in `model.jpg`, so the overlay starts invisible and then turns | yes, unchanged (`--poster 0`) |
| 6 | `frammenti/guided.jpg` | `A/08.png` (2080×962) | photo | Unchanged. Full bleed up to 1720 px; the world fades its bottom 20% | yes, unchanged |
| 7 | `frammenti/face.jpg` | `A/09.png` cropped 640×671 (`M/face-master.png`) | photo | Unchanged. Shown at most 380 px | yes, unchanged |
| 8 | `frammenti/remap.mp4` | `V/jz1gHaMzruoNy0vK0K9s1.mp4` + `V/OATaRr3jpF_r7hmdrREcV.mp4`, trimmed and side by side (`M/remap-master.mp4`) | loop | Unchanged. Full bleed; the world fades its bottom 18% | yes, unchanged (`--poster 2.5`) |
| 9 | `frammenti/act-one.mp4` | `V/Pk1Z8aBj5IRIzkxZSK2fh.mp4` (1920×1080, 19.3 s, sound) | player | Unchanged | yes, unchanged (`--poster 1`) |
| 10 | `https://vimeo.com/1095364041` | poster `A/vimeo-1095364041.jpg` → `vimeo-1095364041.jpg` | vimeo | Unchanged | yes, unchanged |
| 11 | `https://vimeo.com/1095388475` | poster `A/vimeo-1095388475.jpg` → `vimeo-1095388475.jpg` | vimeo | Unchanged | yes, unchanged |
| 12 | `frammenti/broadcast.jpg` | `A/02.png` (840×630, RGBA but alpha 255 everywhere, so it goes in as a photo) | photo | **New.** `node media.mjs /home/luca/porcofolio/readymag-archive/images/18-rai-frammenti/02.png work/frammenti/broadcast.jpg`. No crop. It is never shown wider than 440 px (left column of "On air"), so 840 px is sharp on 2x screens. It is the broadcast's own poster: real proof the film aired, and Readymag's "Documentario" image | **no: encode it** |

## World files (not media: they go beside the page, not through media.mjs)

| File | Source | Notes |
| --- | --- | --- |
| `content/work/frammenti/world.css` | `reference/world.css` | The prototype's stylesheet. Font `url()`s point at `fonts/` |
| `content/work/frammenti/dust.png` | `reference/dust.png` (1200×450, 19.7 KB) | The mask shape for the H1 and the punch line. Two-colour PNG, alpha only, no text, no picture. Regenerate with `tools/dust.py <out> 1200 450 7` |
| `content/work/frammenti/fonts/bebas-neue.woff2` | `reference/fonts/bebas-neue.woff2` (13.8 KB) | Google Fonts latin subset of Bebas Neue 400 |
| `content/work/frammenti/fonts/inter.woff2` | `reference/fonts/inter.woff2` (48.3 KB) | Google Fonts latin subset of Inter, variable `wght` |
| `content/work/frammenti/fonts/ofl.txt` | the OFL text | Required by the build beside the fonts (one file covers the folder; include both copyright lines: Bebas Neue by Dharma Type, Inter by The Inter Project Authors) |

## Left out, and why

- `A/04.png`, the ChatGPT screenshot: 482 px wide, the text can't be read, and the page says what ChatGPT did in one line.
- `A/07.png`, the clay render in Blender's grey viewport: the only grey box on Readymag, it breaks the black, and the turntable shows the same model better.
- `A/10.png`, `A/11.png`, the archive prints on a lightbox (606 px): already in the evidence board (`sources.png`), and the second Vimeo poster carries the archive photographs.
- `A/12.svg`, the old "Guarda il documentario su RayPlay!" button: replaced by the live Bebas link (no text baked into images).
- The Rai Cultura and AANT logos (Readymag SVG widgets, not in the archive): brand marks as decoration; the text names both, and the closing line names AANT.
- `A/vimeo-*.jpg` are not left out: they are the encoded embed posters.
