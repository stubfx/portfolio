# Interstellar credits: the Readymag page, assessed

Source: Readymag page 10, "credits (Interstellar Odissey)", menu group motion design. Rendered on the host browser at 1440×900 (`rm/desk-01.png` to `desk-07.png`, one screen each, scrolled slowly) and 390×844 (`rm/phone-01.png`, `phone-02.png`). Computed styles: `tools/desk-styles.json`, `tools/phone-styles.json`. The page is 6208 px tall on desktop. The Vimeo player (vimeo.com/1101196112, "Interstellar Odissey", 44 s, uploaded by stubfx, Luca's account) is refused in the host browser ("We couldn't verify the security of your connection", `desk-03`), so its frame is known only from the thumbnail and the archive's stills.

The project: opening credits for Interstellar as if Stanley Kubrick had shot it in 1968, in place of 2001: A Space Odyssey. Flat white line geometry on black, one red, names in condensed capitals, a tape (VHS) finish: glow, soft chroma, scan noise, star points with a short smear.

## Palette

| Hex | Where | Source |
| --- | --- | --- |
| `#000000` | The page, edge to edge (the canvas widget's background; body is white underneath and never shows) | computed `rgb(0,0,0)` |
| `#010401` to `#060906` | The black inside the film stills: a tape black, a hair green, a hair lighter than the page. The still rectangles show faintly on the page | sampled from 01, 11, 12, 14 |
| `#FFFFFF` | All type except names; all the film's line work (rings, ticks, cubes, squares, orbits) | computed / sampled |
| `#FF1A1A` | The red: actor names in the characters rows, "Christopher Nolan" in the synopsis | computed `rgb(255,26,26)` |
| `#FF0E0C` to `#FF1A19` | The film's red: the title INTERSTELLAR, the red disc, the red screens behind the tesseract (with soft horizontal tape bands) | sampled from 07, 11, 13 |
| `#B00E0D` | The title's extruded side (a darker red edge, down and right) | sampled from 11 |
| `#7FFF00` | Readymag's menu button and back-to-top arrow (site chrome, the same on every page of the old site, not this project's) | sampled |
| Cold blue-grey photo | The only photograph: Nolan's 2014 poster, snow and a spacesuit | 02 |

Three colours and nothing else: black, white, one red. Red always means a title or a name.

## Type

| Font | Computed | Case and tracking | Carries |
| --- | --- | --- | --- |
| **Bebas Neue** 400 (Google Fonts, OFL; caps-only by design) | 36 px / 43 px for labels and names; 48 px / 58 px for the question | Caps (the font's own), tracking normal, set lowercase in the source | Every title: INTERSTELLAR over the synopsis, the centred question, the section labels STORYBOARD and PERSONAGGI, the actor names (red) with the role in white parentheses. It is also the film's own credit face (MATTHEW / MCCONAUGHEY, JESSICA / CHASTAIN, the title with a heavier extruded cut) |
| **Lato** 400 and 700 (Google Fonts, OFL) | 24 px / 29 px synopsis (400), 24 px / 29 px symbol names (700), 15 px / 18 px symbol meanings (400) | Sentence case, tracking normal | Everything said: the synopsis, the name of each symbol in bold, the meaning in small regular |

Other families load on every Readymag page of the site (Inter, VT323, JetBrains Mono, Montserrat, Inria Serif) but this page uses none of them. Both fonts it uses are open: no substitute needed.

The pairing is the classic credits pairing: a tall condensed display for names, a calm humanist sans for the rest. The contrast is big in shape (narrow caps against round lowercase) and small in size (36 against 24): the page never lets the type get loud. The loudness is all in the film's frames.

## Composition

- **Canvas:** a 1040 px column centred in 1440 (x 200 to 1240), with images allowed to bleed to the screen edge. No visible grid beyond two halves of the column.
- **Order and rhythm** (7 screens): the title card full bleed (01: INTERSTELLAR BY STANLEY KUBRICK inside the clock ring, wireframe cubes, stars) → synopsis left, Nolan's poster right (a text-and-picture spread) → the question, centred, Bebas 48 → the Vimeo player → STORYBOARD label, centred, then eight stills in a 2×4 grid, 510 px each with 20 px gutters → the plain title card full width (11: red INTERSTELLAR on stars) → PERSONAGGI label → three rows in a zigzag: picture bleeding off the left edge with text right, then text left and picture bleeding off the right, then left again.
- **Alignment:** everything that is a title sits on the centre line (the question, the labels, the title cards). Body text is left-aligned in its half. The centre line is the page's Kubrick move: one-point, symmetrical, frontal.
- **Scale contrast:** the frames are huge and the type is small. The biggest type on the page (48 px) is a question, not a name.
- **Whitespace:** long stretches of pure black between blocks (about 300 px above each label), like the black between shots.
- **Images:** never framed, never rounded. The stills are rectangles of near-black on black, so their edges almost vanish; the red stills cut hard rectangles out of the dark. In the zigzag, the pictures run off the screen edge.
- **Phone:** Readymag scales the desktop canvas down. Body text ends up at about 6 to 9 px; the Vimeo error and the "Made with Readymag" badge take whole screens. The phone page is not designed.

## Motion and interaction

No scroll effects on the page itself (Readymag's scroll is plain). All the motion is in the film, which plays only in the Vimeo player. The stills show the film's motion language: the clock's ticks breaking into a spiral, a zoom into a cube, cube edges sweeping past with motion blur, squares turning around a circle, names zooming out of a blur.

## The feeling

A cinema with the lights off, just before the film. Cold, exact, a little retro: 1968 seen through a worn tape.

What makes it, and must survive:

1. **Black edge to edge**, with long silences of black between things.
2. **One red, used only for titles and names.** White does the drawing.
3. **Bebas Neue capitals for every credit**, Lato for every explanation, both calm in size.
4. **The centre line:** titles and questions are centred and frontal, framed like a Kubrick shot.
5. **Pictures with no frames that run off the edge**, the zigzag of the three characters, and the hard cut to a red screen.

## What was weak and can go

- The film is behind a third-party player that some networks refuse; on the old page, that screen was an error. The film needs a poster that sells it before anyone presses play.
- The storyboard is a static grid of eight thumbnails: a contact sheet, not a sequence. It is a storyboard; it should play in order.
- The two title cards (01, 11) are the same idea twice, and both are pictures of type.
- The synopsis is a film-review paragraph of Interstellar itself, longer than anything said about the project.
- The question, the best line on the page, is set no bigger than a label.
- Text sizes are tiny (15 px meanings) and the phone page is an unreadable scaled canvas.
- The green menu chrome, the "Made with Readymag" badge and the faint grey rectangles of the stills on the black page.
