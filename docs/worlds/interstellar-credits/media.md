# Media: Interstellar credits

Every media line in `page.md`, in page order. Nothing is in `content/media.json` yet (the page is new): every line needs one `media.mjs` run. All are photos (JPEG out); no loops, no players: the film itself exists only on Vimeo (44 s, with its own player), so it comes in as an embed.

`A` = `/home/luca/porcofolio/readymag-archive/images/10-interstellar-credits`. `M` = `the art director's folder/masters` (the crops I made; the scratchpad can be cleared, so copy them somewhere durable before encoding if it waits). Masters never enter the repo.

| # | Content path | Source | Master | Kind | Instructions |
| --- | --- | --- | --- | --- | --- |
| 1 | `work/vimeo-1101196112.jpg` (the embed's poster, beside the page in `content/work/`; on the page: `![…](https://vimeo.com/1101196112)`) | `A/01.png` (1916×1055, the title card: INTERSTELLAR BY STANLEY KUBRICK in the clock ring, wireframe cubes) | `M/title-card.png` (1872×1053) | embed poster (photo) | Flattened on black (01 has about 3000 semi-transparent pixels, so as a `.jpg` it would be refused), cropped to 16:9 (22 px off each side, 1 px top, 1 px bottom). `node media.mjs --embed https://vimeo.com/1101196112 work --from M/title-card.png`. Better than Vimeo's own thumbnail (1280 px, the plain red title, which the page's live H1 already is) |
| 2 | `interstellar-credits/poster-2014.jpg` | `A/02.png` (671×994, opaque) | the archive file itself | photo, portrait (narrow) | No crop. `node media.mjs A/02.png work/interstellar-credits/poster-2014.jpg`. Stays 671 px wide (never upscaled); the world shows it at 380 px |
| 3 | `interstellar-credits/shot-1.jpg` | `A/03.png` (1020×574) | `M/shot-1.png` (992×558) | photo | Storyboard frame 1, the watch. Crop `992:558:14:4` (16:9, the tape's grey edge rows and dark side columns gone). `node media.mjs M/shot-1.png work/interstellar-credits/shot-1.jpg` |
| 4 | `interstellar-credits/shot-2.jpg` | `A/04.png` | `M/shot-2.png` | photo | Same crop. The spiral |
| 5 | `interstellar-credits/shot-3.jpg` | `A/05.png` | `M/shot-3.png` | photo | Same crop. MATTHEW MCCONAUGHEY on stars |
| 6 | `interstellar-credits/shot-4.jpg` | `A/06.png` | `M/shot-4.png` | photo | Same crop (removes a 10 px orange band at the bottom). Red disc on white |
| 7 | `interstellar-credits/shot-5.jpg` | `A/07.png` | `M/shot-5.png` | photo | Same crop (orange band, dark left columns). JESSICA CHASTAIN in the cube |
| 8 | `interstellar-credits/shot-6.jpg` | `A/08.png` | `M/shot-6.png` | photo | Same crop. JESSICA CHASTAIN in the black disc |
| 9 | `interstellar-credits/shot-7.jpg` | `A/09.png` | `M/shot-7.png` | photo | Same crop (brown band). The two squares |
| 10 | `interstellar-credits/shot-8.jpg` | `A/10.png` | `M/shot-8.png` | photo | Same crop. ANNE HATHAWAY in the orbits |
| 11 | `interstellar-credits/watch.jpg` | `A/12.png` (1420×980) | `M/watch.png` (1408×964) | photo | Crop `1408:964:6:4` (tape noise rows at the bottom). Cooper's symbol |
| 12 | `interstellar-credits/tesseract.jpg` | `A/13.png` (1420×980) | `M/tesseract.png` (1408×964) | photo | Same crop (removes an 11 px orange band and the dark left columns: they would show as a seam on Murph's red section). Its red averages `#ff0f0e`; the section uses `#ff100e` |
| 13 | `interstellar-credits/orbits.jpg` | `A/14.png` (1420×980) | `M/orbits.png` (1408×964) | photo | Same crop. Brand's symbol |

No `--bg`, no `--poster` times (no clips). The masters are opaque PNGs (rgb24), so `.jpg` content paths take them as they are.

The world uses no image through `url()`: the stars, scan lines and play disc are CSS.

## Left out

| Archive | Why |
| --- | --- |
| `A/11.png` (the plain title card: red INTERSTELLAR on stars) | The page's H1 is this card, in live type: the same red, the same extrusion and glow, the same stars, placed from this frame. A picture of it right above the live one would be the title twice |
| `A/vimeo-1101196112.jpg` (Vimeo's thumbnail, 1280 px) | The same frame as 11, smaller. The embed's poster is the title card 01 instead, at 1872 px |
| The film as a loop | Not in the archive (Vimeo only, and the player refuses this browser). If Luca has the master export, a 6 to 10 s silent loop of the zoom into the cube (shots 4 to 6) could replace shots 4 to 6 in the storyboard, or sit in Murph's section in place of the still. Not needed for the page to work |
