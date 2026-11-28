# 3D: the Readymag page, assessed

Source: https://readymag.website/u2223839342/5522918/8/ (Readymag page 8, menu group "visual design"). Rendered in the host browser at 1440×900 (21 screens, `rm/desk-01.png` to `desk-21.png`, scroll height 18,445 px) and 390×844 (6 screens, `rm/phone-01.png` to `phone-06.png`, scroll height 4,996 px). Computed styles: `rm/desk-styles.json`, `rm/phone-styles.json`.

**In one line:** a black wall of renders. Fifty-two pictures and loops, packed edge to edge, with no words at all.

## What it is

A reel. Every render on it was made in 3D, and most of them belong to other academy projects:

- **Bricks of the Future:** the console (four clay renders, then the coloured console, close-ups, the running loop), the brick mosaic up close (five macros with light through the gaps), the sculpture that rebuilds itself, two viewport loops, the box (five stills and a turning loop), the museum in grey (three renders).
- **Two unlabelled studies:** a column of cubes (grey viewport loop beside its blue render), a cross of glass cubes (two loops) and a blue arrow on legs walking in place.
- **WAYLAY:** the Netflix/WAYLAY title loop, the three life symbols, the audience as bear heads (five stills), the lamp-over-the-audience loop, the bear.
- **Frammenti:** Alexander's marble portrait breaking into red dust.

It opens on its own title card: a glass ring turning in front of the letters "3D", bending them.

## Palette

The page has one colour of its own. Everything else is inside the renders.

| Hex | Where | Source |
| --- | --- | --- |
| `#000000` | The whole page: the `widget-background` behind every screen (computed `rgb(0, 0, 0)`), and every gutter between tiles | computed |
| `#7FFF00` | The hamburger menu (top right, x≈1080 y≈30) and the fixed back-to-top arrow (right edge). The only UI on the page | sampled `127,255,0` |
| `#FFFFFF` | Only the "Made with Readymag" badge | computed |

Inside the renders, sampled (they set the page's mood, not its chrome):

| Hex | What |
| --- | --- |
| `#9C9C9C` to `#B3B3B3` | The clay renders' lit faces (`03.png`, `05.png`); the grey museum sits darker, median `#282828` to `#424242` |
| `#BF1A20`, `#500607` | The console's red floor and the red room behind it (`04.png`); the keys `#EC3642` |
| `#062E65` | The box's blue room (`21.png`) |
| LEGO red, blue, yellow | The brick macros (`12` to `16`) |
| `#000000` | The backgrounds of the sculpture, the glass cross, the walker, the bear, the lamp loop and the marble: they melt into the page |

The colour arc of the page: black and white (title) → grey (clay) → red and blue (Bricks) → back to black, white and a little red (WAYLAY, Frammenti). Bright first, dark at the end.

## Type

**None.** The page has no text widget. The only text nodes in the DOM are the cookie dialog and the Readymag badge. The project loads Readymag's site-wide fonts (Google Fonts link: Inter 400/700, Bebas Neue, Lato, VT323, JetBrains Mono, Montserrat 100/400/700, plus Inria Serif), and this page uses none of them.

The only type on the page is inside a render: the "3D" behind the glass ring, a heavy condensed grotesque, white, flat-ended, close to Anton or a condensed Bebas.

## Composition

- **Grid:** a 1200 px column at 1440 (x 120 to 1320, so 120 px side margins, 8.33%), with **20 px black gutters** between tiles (sampled). Images are cropped to fill their cells; no frames, no rounded corners, no shadows, no captions.
- **The hero** breaks the column: the title loop runs full bleed, 1440 wide, ≈784 px tall, under the lime menu.
- **Bento clusters:** tiles of mixed sizes packed into rectangles. The first one is the thesis, without a word: four small clay renders of the console in a 2×2 on the left, the finished console on its red floor as one big tile on the right. Grey beside colour.
- **Before and after, side by side:** clay beside colour (console); viewport beside render (the cube column, two portrait loops); the viewport grid beside the sculpture.
- **Scale contrast:** a full-column tile (the keys, a brick macro, the stacked boxes, the grey visitor) after every two or three small ones.
- **Two halves.** Screens 2 to 10 are dense and colourful, a contact sheet. From screen 11 the page empties out: the glass cross, the walker, the Netflix title, the three lives, the bear, the lamp loop and the marble each float alone on black, with lots of black around them. Their black backgrounds make the tile edges disappear.
- **Phone (390):** Readymag's mobile layout keeps the same order and compresses the bento into two narrow columns, so the tiles get small (the clay 2×2 becomes four thumbnails a quarter of the screen wide).

## Motion and interaction

Every clip autoplays muted and loops. Nothing else moves: no scroll animation, no hover. The lime back-to-top arrow stays fixed on the right. The loops carry the motion: a ring turning, a sculpture building itself, a grid rippling, heads turning red, a bear swaying.

## The feeling

**A showroom after hours: renders lit in a black room, and nobody talking.**

What creates it, and must survive:

1. **Pure black, edge to edge.** The renders' own black backgrounds dissolve into the page, so objects float.
2. **Tiles packed flush with thin black gutters.** A contact sheet of the work, not a gallery of framed pictures.
3. **Grey beside colour.** The clay console next to the finished one, the viewport next to the render: the method, shown without a word.
4. **Dense, then empty.** Bright clusters first, single objects alone in the dark at the end.
5. **One small lime accent** against all that black, and almost nothing else.

## What was weak and can go

- **No story.** With no words, a visitor can't tell that the console is Bricks of the Future or that the bears are WAYLAY, or why the grey renders matter. Fifty-two media in a row read as a dump, not a case.
- **Repeats.** `18.png` and `19.png` are the same file; so are `29.jpg` and `30.jpg` (the posters of the two cube loops). `01.png` is a still of the title loop; `08.jpg` is a 576 px copy of the console's front; `24.jpg` is a small box shot.
- **Too long in the middle.** Six box shots and a turning loop in a row (screens 7 to 9), most of them already on the Bricks of the Future page.
- **Not our work:** the Netflix logo title card (it is WAYLAY's title, and it lives on that page).
- **The second half is unexplained:** the glass cross and the walker sit in the dark with nothing to say what they are; the walker is very dark.
- **Phone:** the compressed bento makes every tile tiny; the clay renders lose their point.
