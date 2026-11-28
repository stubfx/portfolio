# TAPE on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/9/ (page 9, "graphic design"). Shot in the host browser at 1440×900 (7 screens, `rm/desk-01…07.png`) and 390×844 (`rm/phone-01…02.png`). Computed styles: `work/desk-styles.json`, `work/phone-styles.json`.

TAPE is Luca's own display typeface: twenty-six capitals, drawn in a font editor, each one cut open by a gap of the same width. The Readymag page is its specimen.

## What the page does, screen by screen

The canvas is 1440 px wide and 4788 px tall. There is no phone layout: at 390 px Readymag scales the same canvas to 27%, so the 12 px captions become 3 px and the Readymag badge covers half the screen.

1. **The drawing.** The word TAPE as the font editor shows it: outlines only, every point a dot (black on straight joints, orange along curves), an orange dashed guide at 71% of the cap height, a green dashed baseline, a grey hairline at each glyph's advance. Centred, 1171×370. Under it, one 12 px line: "Push Beyond the Finish Line".
2. **The first tape.** An orange strip 814×74, flush with the right edge (593 px visible), the alphabet printed on it in white TAPE. It sits right on top of:
3. **The first black band**, 192 px tall, full width: "-- Run the Loop / Break the Loop --", 24 px mono bold, white, centred.
4. **Typescale.** A 24 px uppercase label, then five rows: an orange tab (177×75) bleeding in from the left edge carrying "100px", "80px", "60px", "40px", "20px" in white, and the alphabet in TAPE at that size, starting at x=227. The 100 px and 80 px lines run off the right edge.
5. **The cut, measured.** TAPE solid, 1104×298 (cap height 297.5 px), with four orange boxes laid exactly over its cuts: 62×62 on the T's stem and on the P and E, 214×62 across the A. Each box holds a thin white double arrow (vertical on T and A, horizontal on P and E) and a small "x". Under it, 12 px: "Uniform Cut Modulation Ensures Rhythmic Spatial Integrity".
6. **A to Z.** The editor's overview of all 26 glyphs, 1240 px wide, flush right: 4 columns of 310 px cells, 7 rows, each cell with the glyph name and "advanceWidth: N" in Inter (baked into the image), the outline with its points, the same orange and green guides. A 200 px orange band runs down its left side for its full 2171 px.
7. **The finish.** The orange strip again, flush right, on top of the second black band: "-- That's how you do it. --".

## Palette

Sampled from the computed styles and the image pixels.

| Hex | Where |
| --- | --- |
| `#FFF1EB` | The page: one shape widget the full 1440×4788 (rgb 255 241 235). A warm, slightly pink cream |
| `#1A1A1A` | The ink: both bands, TAPE's fill in every SVG, the outlines and on-curve points of the drawings, the "TYPESCALE" label |
| `#FF5900` | The only accent: the strips, the tabs, the cut boxes, the vertical band, the off-curve points in the drawings |
| `#FFFFFF` | Text on orange and on black: tab labels, band statements, the alphabet on the strips, the "x" labels |
| `#000000` | The two 12 px captions |
| `#FFA500` | The editor's dashed guide at 71% of the cap height (an x-height guide on a caps-only face), inside the images |
| `#008000` | The editor's dashed baseline, inside the images |
| `#1A1A1A` at ~20% | The grey hairlines and the sheet's cell grid, inside the images |

The Readymag menu button and back-to-top arrow are lime green: site chrome, not this page's palette.

Contrast as Readymag set it: white on `#FF5900` is 3.14:1 (passes only as large text, which the 24 px bold tabs are); orange on cream is 2.85:1 (decoration only); ink on cream 15.8:1.

## Type

| Face | Computed | What it carries |
| --- | --- | --- |
| **TAPE** (Luca's own) | Not a web font: every sample is vector paths (SVG). Caps only. Cap height 0.7 em, uniform 40-unit side bearings, no kerning. Used at 425 px (the logo), 100/80/60/40/20 px (typescale) and about 20 px (the strips) | Everything that shows: the title, the specimen, the evidence |
| **JetBrains Mono** | Every text widget: `font-family: "JetBrains Mono"`, computed weight 400 but `font-variation-settings: "wght" 700`, so it renders Bold. 12 px / 14 px for captions and the "x" labels; 24 px / 29 px for the band statements, the tab labels and "TYPESCALE" (uppercase via text-transform). Tracking normal, no other case changes. Always centred | Everything that talks: a type designer's tool voice, terse, technical |
| **Inter** | Only inside the A-to-Z image: the editor's glyph names and "advanceWidth" labels | The editor's UI, not the page's voice |

Bebas Neue, Inria Serif and Inter are loaded by the Readymag project but unused on this page. Nothing here is a commercial font. JetBrains Mono is OFL; TAPE is Luca's.

The pairing works on scale contrast: a stencil display face at 300 px against 12 px mono bold, with nothing in between. Big type shows; small type talks.

One slip in the source: every alphabet on the page (the five typescale lines and both strips) reads `…STUWXYZ`: the **V is missing**. It exists only in the A-to-Z sheet.

## Composition

- **One centred axis** for everything that talks or shows: the drawing, the logo, both captions, both statements, the "TYPESCALE" label.
- **Orange tape breaks the axis at the edges**: strips flush right, tabs flush left, the long band flush left. Nothing orange is ever centred, except the cut boxes, which sit wherever the cuts are.
- **Black bands as start and finish lines**: the page opens on cream, crosses a band, runs through the specimen and ends on a band. Two statements, framed with `--` like code comments.
- **Scale contrast is the rhythm**: 298 px letters, 12 px captions. The typescale is the one passage that steps down in measured increments.
- **Edges cut the type off**: the 100 px and 80 px alphabets run out of the screen, the strips run out of the screen. The page feels bigger than the window.
- **Images**: transparent PNGs straight from the editor, sitting on the cream with no frame. The drawings are the evidence; the solid logo is the result.
- **Whitespace**: generous and even, 100 to 200 px between blocks; no columns, no grid beyond the sheet's own cells.

## Motion and interaction

None of its own. No scroll-triggered animation fired at either size; Readymag's widgets only carry `transition: all`. The phone view is the desktop canvas, scaled.

## The feeling

**A type designer's workbench, printed as a race poster.** Precise, flat, technical, confident, a little cheeky ("Uniform Cut Modulation Ensures Rhythmic Spatial Integrity" is a straight-faced joke; "That's how you do it." is a mic drop).

What creates it, and must survive:

1. **TAPE itself, big and solid, with its cut measured on it.** The four orange x boxes are the idea in one picture: every cut is the same width.
2. **Three colours and nothing else**: cream `#FFF1EB`, ink `#1A1A1A`, hot orange `#FF5900` (plus the editor's own orange and green guides, inside the drawings).
3. **Two voices**: TAPE shows, JetBrains Mono Bold talks, small and centred.
4. **Orange tape at the edges, black bands across**: strips and tabs bleeding off the sides against a centred page; a start band and a finish band.
5. **The editor as evidence**: outlines, points, guides, advance widths. The page proves the face was built, not just drawn.

## What was weak and can go

- **No phone layout**: 3 px captions, a badge over the content.
- **Nothing is live**: every sample of the typeface is a picture. On the web, a typeface page should set its own text.
- **The story is never told**: no line says what the cut is, why every cut matches, or what "run the loop" means. The visuals carry it alone.
- **The missing V** in every alphabet.
- **The A-to-Z sheet** is 2.4 screens of identical cells with no rhythm, and its last row ends in two empty cells.
- **The motto** works as a joke only if the page has already shown the rule; on Readymag it explains nothing.
- The lime-green Readymag chrome.
