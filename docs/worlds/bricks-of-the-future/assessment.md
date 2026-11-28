# Bricks of the Future: the Readymag page, assessed

Source: https://readymag.website/u2223839342/5522918/12/, rendered in the host browser (Chromium 1.64.1) at 1440×900 (16 screens, `rm/desk-01.png` to `rm/desk-16.png`) and 390×844 (`rm/phone-01.png` to `rm/phone-05.png`). Computed styles: `rm/desk-styles.json`, `rm/phone-styles.json`; the heading weight chain: `look/probe.json`. Colours sampled from the screenshots, the archive masters and the clips (`tools/sample.py`).

## What it is, in one look

A white page with LEGO bricks lying on it. Single 1×1 bricks (one stud each, seen from straight above, blue, red and a dull yellow) float in the margins with long soft shadows, and when the mouse moves, their light moves. Between them sit huge black words in Inter Bold and short paragraphs. The project's renders come in as big plates, and their backgrounds take over the page in chapters: the red room of the console, the deep blue of the box, then a black block for the website. The end is a wall of campaign photos.

It's a LEGO baseplate used as a gallery wall.

## Palette

| Hex | Where | Notes |
| --- | --- | --- |
| `#FFFFFF` | Page and body background (computed) | The baseplate. Every white screen is pure white: no paper tone, no grain |
| `#000000` | All text on white (computed `rgba(0,0,0,1)`); the Website block (`DIV rgb(0,0,0)`, 1440×581, plus black images around it) | Black type, and one black chapter |
| `#065687` | Blue stud tiles (face, sampled) | Rendered LEGO blue, a little dark |
| `#A51103` | Red stud tiles (face) | Rendered LEGO red |
| `#A99222` | Yellow stud tiles (face) | An olive, mustard yellow, darker than LEGO yellow. That's why it holds up on white |
| `#650202` to `#830C00` | Console renders' red room (clip edges: `#790200` top left, `#580000` sides, `#370000` bottom right corner; `09.png` top `#530506`, floor up to `#FF3F48`) | The console chapter is red because the renders are |
| `#00386F` | Box clip background, flat (`#003C6D` in the encoded poster) | The box chapter is this blue |
| `#3A6AB4` to `#0D1B31` | `19.png`, the bag and boxes: a diagonal blue gradient | |
| `#C91A09`, `#0055BF`, `#F2CD37` (flat) | The identity on the box and banners: flat pixel squares, a few studded (sampled, rendered: `#B32024`, `#215DA3`, `#C1AF2E`) | The identity's primaries. The flat values are LEGO's own Bright Red, Bright Blue and Bright Yellow |
| `#7FFF00` | The hamburger and the back-to-top arrow | Readymag site chrome, shared by every page of the old site. Not this project's colour |
| `#FFFFFF` on black | "WEBSITE" and its paragraph (computed `rgba(255,255,255,1)`) | |

Rule the page follows, maybe by instinct: the interface is black and white, colour comes only from the bricks and the renders.

## Type

Only one family is live: **Inter** (Google Fonts, OFL), loaded from Google at 400 and 700. Every text span is `font-family: Inter; font-weight: 400` with the weight actually set by `font-variation-settings: 'wght' 700` (headings, bold keywords) or `'wght' 400` (body). Letter-spacing `0` everywhere.

| Role | Computed | Case | Alignment |
| --- | --- | --- | --- |
| Big heads: BRIEF, CONCEPT | Inter 700, 128px / 154px (1.2) | BRIEF typed in caps; Concept typed in title case with `text-transform: uppercase` | BRIEF left (x 200), CONCEPT right (ends x 1236) |
| Heads: Museo, Console, BOX, WEBSITE | Inter 700, 96px / 115px (1.2) | Museo and Console title case; BOX typed caps; Website uppercase by transform | Museo left, beside its image (x 730); Console left (x 200); BOX centred; WEBSITE centred, white on black |
| Body | Inter 400, 24px / 29px (1.2), `#000` | Sentence case | Follows its heading: left, right-aligned under CONCEPT, centred under BOX and WEBSITE |
| Keywords in body | Inter 700, 24px, inline | "LEGO e OpenAI", "ridefinire i confini del possibile", "console", "generare opere", "portarsi a casa" | |

The project's Readymag account also loads Bebas Neue, Inria Serif, JetBrains Mono, Lato, Montserrat and VT323 (`document.fonts`), but this page uses none of them.

**Type inside the artwork** (raster, in the renders and photos, never live): the title lockup `01.png` and the box's MANUEL33 are a monoline geometric sans in caps, with the red stud standing in for a letter space ("OF ■ THE"); the dates are pixel numerals; the box sentence is a soft, rounded sans; the poster line "Costruisci l'impossibile." is a condensed grotesk. None of them needs to become live type: they stay in the images. If one ever had to, Lexend (OFL) is the nearest open match for the lockup and VT323 (OFL) for the pixel dates.

**How the pair works:** there's no pair. One neutral grotesk at two weights, very large against small, does the whole job. The personality comes from the bricks and the renders, and the type stays out of their way. Size contrast is the only typographic move: 128 against 24, about 5:1.

## Composition

- **Grid:** a 1040 px column (x 200 to 1240 at 1440 wide) split into two 510 px columns with a 20 px gutter. Every half-width image snaps to it. Full-bleed images (the brick macro, the facade, the campaign rows with 20 px margins) break out to the screen edges.
- **Alignment zig-zags** from section to section: left (BRIEF), right (CONCEPT), left beside an image (Museo), left (Console), centre (BOX), centre (WEBSITE). The page never settles on one axis, like bricks placed by hand.
- **Scale contrast:** heads at 7 to 9 vw against 24 px body. Images are big: half the column or edge to edge.
- **Whitespace:** generous on the white screens (the first screen is title, logos and six bricks on white, nothing else), then none at all in the image chapters, where plates sit 20 px apart.
- **Image placement:** tight two-up grids of the museum (five interiors), the console (stand, sketch, top view, faders, dial), the box (four details), then three-up grids of the campaign. Crops are tight, product-shot style. One hand-drawn black arrow curves from the console sketch to the rendered console: drawn, then real.
- **Overlap:** the bricks overlap everything: they sit half on an image's corner, beside a heading, in the gutters. They're the only layer that crosses the grid.
- **Order and rhythm:** title (white) → brief and concept, a zig-zag (white) → brick macro, full bleed → museum grid (white) → facade, full bleed → console grid (red renders on white) → BOX, then the box grid (blue renders) → bag and boxes → black block: the sculpture spinning, WEBSITE, the portal on devices → campaign wall (posters, banners, sign), full width, to the end. White, red, blue, black, then colour everywhere. The page walks through LEGO's own colours.

## Motion and interaction

- **The bricks follow the mouse.** Each floating brick is a 30-frame, 1920×1080 image sequence that Readymag scrubs with the pointer: move the mouse and the light swings, so the stud's crescent and the long shadow turn. It's the page's only interaction and its signature. On a phone it does nothing.
- Two loops: the box turning on blue, the sculpture rebuilding on black. The console clip (screens and keys changing) also loops.
- Nothing else moves. No scroll animation.

## The feeling

**A clean, bright toy shop with a gallery's calm.** Playful but tidy, physical, confident.

What makes it, and must survive:

1. **Pure white with real bricks on it.** 1×1 studded bricks seen from above, lying on the page with soft shadows, in the margins and over the edges of images. The page is the baseplate.
2. **Huge black Inter Bold over small Inter.** One grotesk, two weights, about 5:1 in size, tracking zero. No decoration in the type.
3. **Chapters in the renders' colours.** The red room, the blue box, the black block. The renders don't sit in frames on white; their colour floods the page.
4. **Alignment that zig-zags** (left, right, centre) and images that snap two-up to a strict grid, broken by full-bleed photos.
5. **The light you hold.** The bricks answer the pointer. It makes a flat page feel like a table you're leaning over.

## What was weak and can go

- **The story isn't told.** The text is six labels (Brief, Concept, Museo, Console, Box, Website) and a sentence or two each, in Italian, with typos ("Dopo la aver generato un opera, verra creata"). It describes, never sells. Why a console with no keyboard, why a box: the page never says.
- **Repetition.** The same console appears five times, the box four times, with no caption to say what changes. The campaign wall at the end is a dump: posters, banners and a sign with no words.
- **The title is a picture.** "BRICKS OF THE FUTURE" and the logos are one PNG: no live H1, nothing for a screen reader or a search engine.
- **Heavy.** Each floating brick is 30 full-HD frames, about 16 of them on one page.
- **Phone is the desktop, shrunk.** At 390 px the body text renders at about 7 px and the headings at about 35 px; nothing reflows (`rm/phone-01.png`). The scrubbed bricks do nothing without a mouse.
- **The lime chrome** (`#7FFF00` menu and arrow) belongs to the old site. On this page it's an accident, not a choice.
- **The olive yellow** of the rendered tiles reads as dirty next to the box's clean yellow. The flat identity colours are better.
