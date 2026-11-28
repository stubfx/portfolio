# Frammenti on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/18/, rendered on the host Chromium (Playwright 1.64.1) at 1440×900 and 390×844, scrolled in 60 px steps, every screen captured (`rm/desk-01…12.png`, `rm/phone-01…04.png`). Computed styles: `rm/desk-styles.json`, `rm/phone-styles.json`.

The two Vimeo players show "We couldn't verify the security of your connection" in my captures (`desk-10`, `desk-11`, `desk-12`). That is Vimeo's bot check refusing the automated browser, not a fault of the page. Their posters are in the archive (`vimeo-1095364041.jpg`, `vimeo-1095388475.jpg`) and I judged those.

## What the page is

One long vertical canvas, 1440 px wide by 10,270 px tall (about 11.4 screens), on pure black. A documentary told in eleven scenes: title, one-line premise, the broadcast, the archive, the machine's first faces, photos to 3D model, guided generations, the remap, the speaking head, the final cut, the archive photos in motion, then "watch it on RaiPlay" and the two logos.

## Palette

| Hex | Where | How I got it |
| --- | --- | --- |
| `#000000` | The page, edge to edge. Every section is a black shape widget (`widget-shape`, `rgb(0,0,0)`), and the media backgrounds are black too (hero, turntable, remap, Act-One, model board) | Computed `background-color` of 11 shape widgets; pixel samples of the media |
| `#FFFFFF` | All type: title, headings, body | Computed `color: rgb(255,255,255)` on every text widget |
| `#7FFF00` | The hamburger menu (top right) and the pixel-art back-to-top arrow (bottom right) | Sampled. Both are fixed widgets: the Readymag site's navigation chrome, not this page's content |
| `#737373` | The dot grid behind the evidence collage (white dots at about 45%) | Sampled (`desk-03`) |
| `#936E6D` → `#AB8483` | The rose dust coming off the marble head in the hero (average and brightest) | 99k reddish pixels sampled in `01.png`'s particle cloud: hue 2°, saturation 0.15 |
| `#AEA8A8` → `#3C3C3C` | The marble: from lit plaster to the shoulder in shadow | Quantised hero |
| `#AE9272`, `#625238` | The generated face: skin, hair. Its backdrop is olive, `#313224` to `#4E442B` | Averages from `09.png` |
| `#2E2E2E` | The Blender viewport behind the clay still (`07.png`): the only grey box on the page | Sampled |

Colour is carried by the work, never by the layout: white type on black, and the images bring marble grey, rose dust, amber skin, mosaic ochre.

## Type

Three families, all from Google Fonts (all OFL, so all can come across as they are). The page's font CSS also loads VT323, JetBrains Mono, Montserrat and Inria Serif; this page uses none of them (other pages of the same Readymag project do).

| Family | Weight | Size (at 1440) | Line height | Tracking / case | Colour, alignment | Carries |
| --- | --- | --- | --- | --- | --- | --- |
| **Lato** | 400 | 96 px title, 23 px subtitle | 115 px, 26 px | normal, sentence case | white, centred | The title "Frammenti" and the line under it |
| **Bebas Neue** | 400 | 96 px (6.7 vw) everywhere | 115 px (1.2) | normal; capitals by design (`text-transform: none`) | white; centred, except "ricerca" and "ricostruzione fotografica", set left in split rows | Every section heading, and the closing "GUARDA IL DOCUMENTARIO SU RAYPLAY!" |
| **Inter** | 400 | 20 px | 24 px (1.2) | normal | white; mostly centred, left in split rows | All body text |

How they pair: Bebas does the shouting (tall, condensed, poster and TV-title energy), Inter does the quiet subtitling underneath. Lato is the odd one out: its subtitle literally reads "mo cambio il font non rompete", Roman slang for "I'm changing the font now, don't bug me". The title face was a placeholder that never got replaced.

Scale contrast is all-or-nothing: 96 px headings against 20 px body (4.8:1), nothing in between. Body lines run up to 1,050 px (about 110 characters) and are often centred: hard to read.

## Composition

- **Grid:** a single 1,040 px column (x 200 to 1240 on the 1440 canvas), centred. The hero image is the only thing that bleeds (off the left edge, 1,046 × 744).
- **Two kinds of rows, alternating:** centred stacks (heading, one or two centred lines, then a big image) and split rows (image left with heading and text right, or the reverse). Order: hero (image left, title right) → centred premise → split (poster | "Documentario") → centred "Documentazione" + collage → split ("Ricerca" | collage) → centred "Dalle foto al modello 3d" + board → centred grid → centred remap pair + Act-One → centred "Dal mosaico al volto" + Vimeo → split ("Ricostruzione fotografica" | lightbox prints) + Vimeo → centred call to watch.
- **Whitespace is black time:** 300 to 600 px of empty black between scenes. It reads like a fade to black between documentary sequences. It is uneven (the premise floats alone in 700 px of black; other gaps are tight).
- **Images:** cut-outs and collages float on black with no frames. The evidence board is a collage of overlapping prints on a dot grid (a pinboard). The Hollywood heads overlap like a pile of cards. The faces grid (6 × 5) fades to black in its last row, so the wall of faces dissolves. Single images (clay still, chosen face) sit centred at 500 px.
- **The cleverest move:** in "Dalle foto al modello 3d", the board shows four marble portraits, a hand-drawn white arrow, and a static grey model. The turntable loop is placed exactly on top of that model (widget at 856, 4572, 422 × 446), so the still comes alive and turns: photos → arrow → a 3D model spinning. I measured it: the model in `06.png` is frame 0 of the turntable at the same scale (bust 373 px wide in both), so the swap is seamless.
- **The remap pair:** two 500 px loops side by side on black, bare marble left, generated skin right, under the same moving light. Heads float with no edges.

## Motion and interaction

- No scroll animation. I sampled the opacity and transform of all 44 widgets in 90 px scroll steps: nothing changes. Hover only: a 0.2 s opacity transition on 21 widgets.
- Motion comes from the clips: the turntable (6.25 s), the two remap loops (10.4 s), the Act-One player (19.3 s, sound), two Vimeo players.
- Fixed chrome: the lime menu and back-to-top arrow.

## Phone

There is no phone layout. The 1440 canvas is scaled to 27%: body text renders at about 5.4 px, headings at 26 px, the page is 2,781 px tall (`phone-01…04`). Unreadable without zooming.

## The feeling

**A documentary watched in a dark room.** Classical marble and generated skin, lit out of pure black, announced by tall condensed capitals. Nocturnal, museum-quiet, investigative, cinematic.

What creates it, and must survive:

1. **Pure black, edge to edge,** with media whose own black backgrounds merge into the page, so heads and busts float in the void.
2. **The hero:** a marble head breaking into rose dust that drifts right, with the title set in the drift.
3. **Bebas Neue capitals as title cards,** white and very large, over a plain, quiet sans (Inter) that subtitles them.
4. **A slow cadence:** long black pauses between scenes; centred scenes alternating with split rows.
5. **Collage as evidence, and the still that comes alive:** overlapping cut-outs (the pinboard, the pile of Hollywood heads), the faces grid fading into black, and the turntable placed on the still model.

## What was weak, and can go

- The placeholder subtitle, and Lato with it.
- Body text at 20 px with 110-character centred lines, and white at full strength for everything (no hierarchy below the headings).
- Typos: "documentazinoe", "RayPlay", "e stata" for "è stata".
- The ChatGPT screenshot (`04.png`, 482 px, unreadable) and the clay still (`07.png`, the only grey box, and the turntable already shows the model).
- The logos as decoration, and the lime nav chrome, which fights the marble palette.
- The phone version (scaled desktop).
- Two third-party players carrying the climax: both depend on Vimeo; the page has to sell before anyone presses play.
- The broadcast poster placed second, before we know what the project is. Its proof works better as the ending.
