# Sguardi on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/17/ (page 17, menu group graphic design, "Visual Identity (Sguardi, editorial)"). Rendered on the host browser at 1440×900 and 390×844, scrolled in 60 px steps; screenshots in `rm/` (`desk-01…05.png`, `phone-01…02.png`); computed styles and widget geometry in `rm/desk-styles.json`, `rm/phone-styles.json`, `tools/probe-desk.json`.

## What the page is

One scroll of five full-width bands on a 1440 × 4202 canvas, with a single line of text. No title, no headings, no credits. It is a mood piece: the magazine shown, never explained.

| # | Canvas y (1440 wide) | Widget | What it shows |
| --- | --- | --- | --- |
| 1 | −58 to 1025 | `01.png`, cropped to its right 1779 px, full bleed 1440 × 1083 | Two copies of Sguardi #01, red covers, lying on a desaturated, misty photo of the Tiber, a bridge and St Peter's |
| 2 | 1024 to 1954 | `02.png`, full bleed 1440 × 930 | A flat maroon field with a faint texture. One text widget at its centre (y 1465): the only words on the page |
| 3 | 1954 to 2560 | `03.png`, 921 × 606, centred on white | Eight page layouts as grey wireframes |
| 4 | 2560 to 3242 | `04.jpg`, 2957 × 682 | Every page of the issue laid flat in three rows. It pans sideways with the scroll (below) |
| 5 | 3242 to 4202 | `05.png`, full bleed 1440 × 960 | The issue open on a warm grey table, shot from above at an angle |

The green hamburger and up-arrow are the Readymag site's own navigation, not part of this page.

## Palette

Sampled from the images and the computed styles.

| Hex | Where | Role |
| --- | --- | --- |
| `#D4D4DE` | The hero photo's sky (cool lavender grey) | The first field: haze |
| `#B4B4BE` / `#838289` | The hero's buildings and bridge | Mid and dark haze |
| `#371C1C` (top `#3D2020`, foot `#331A1A`) | `02.png` | The maroon band |
| `#EEDDDE` | The text widget's colour (computed) | Pale blush text on maroon |
| `#A8493F` (range `#9C3A35` to `#B5574B`) | The cover | Pompeian red, the only saturated colour on the page |
| `#C7B8AF` / `#BBB0AB` | The column on the cover | Cream stone |
| `#FFFFFF` | Bands 3 and 4, the issue's pages | Paper |
| `#CCCCCC` | The vertical masthead inside the issue (from `04.jpg`) | Pale grey name |
| `#D9D9D9` / `#505050` | The wireframes | Grey boxes, dark headline bars |
| `#B9B6B1` (range `#B3B0A9` to `#C4C1BD`) | The table in `05.png` | Warm grey |

## Type

**On the page: one font.** The text widget is `Inria Serif` 400 (Google Fonts, OFL), 20 px / 24 px, no tracking, no case change, `#EEDDDE`, centred, 729 px wide (about 33 em), two lines. The page loads Readymag's whole font list (Inter, Bebas Neue, Lato, VT323, JetBrains Mono, Montserrat), but only Inria Serif is used here.

**In the work** (the type the identity is made of, readable in the images):

| Role | Face | Notes |
| --- | --- | --- |
| Masthead "SGUARDI", cover line "ROMA, una frazione di eternità", "#01" | Futura Bold (geometric, single-storey a) | White on the red cover, tight tracking |
| Chapter openers ("Roma Cafona: L'Ultima Sfilata del Jet Set Imbucato"), page titles ("Pantheon", "Colosseo"), "SOMMARIO" | Futura Bold / Demi, title case; SOMMARIO in caps | Black on white, left aligned, tight leading |
| Contents entries ("Roma Cafona ... 4") | Futura Bold, small | Name, dots, page number, no rule |
| Pull quotes ("La solidarietà non è un atto di carità…") | Futura Bold Oblique | Leaning, in quotes, attribution after a dash |
| Body text, with drop caps | A classic serif, justified | Two or three columns |
| Running foot | "SGUARDI" in small Futura caps, page number at the corner | On every page |
| Vertical masthead | Futura Bold caps, `#CCCCCC`, reading upward along the page's edge | On two pages, cut off by the top and bottom edges ("GUARD", "SGUARI") |

Futura is commercial. The open equivalent is **Jost** (OFL, Google Fonts), drawn after the 1920s geometric sans: single-storey a, the same round G and pointed A, a variable weight axis. Set side by side with the cover (`tools/ft.jpg`), Jost 700 matches the masthead and Jost 600 the chapter headlines. League Spartan was tried and is heavier and wider than the cover.

The pairing that carries the identity, a bold geometric sans for the voice and a serif for the reading, is absent from the Readymag page itself: the page speaks only in the soft serif.

## Composition

- **No grid on the page, only bands.** Each band is full bleed and the canvas is stacked edge to edge, no gutters, no margins between them. Hard horizontal cuts: grey photo, maroon, white, white, grey photo.
- **Scale contrast is the whole move.** One 20 px line in a 930 px tall maroon field: about 5% of the band is text. Then a 921 px block of wireframes floats in white. Then the full issue, wider than two screens.
- **Images are placed, not framed.** No borders, no captions, no shadows added: the mock-ups carry their own shadows. The hero is cropped from the left so the magazines sit just left of centre and the dome sits right.
- **Order and rhythm:** loud (the red cover) → silent (maroon, one line) → technical (the grid) → abundant (every page, moving) → tactile (open spreads on a table). Five screens, each a different density.

## Motion

- The issue strip (`04.jpg`) is scroll-linked: measured over the scroll, its left edge travels from x = 1440 (just off the right) to x = −1439, eased in and out (steps of 14, 46, 76 … 292 at the middle … 55, 23 px per 150 px of scroll), from scroll 450 to 3300. It starts moving well before it is visible, so it enters with its left edge at about x 450 and ends with its last page at the right edge.
- Nothing else moves. No hover, no reveal.

## Phone

Readymag shows the desktop canvas scaled to 390 px (×0.27). The sentence renders at about 5 px and can't be read; the wireframes and the strip are thumbnails. The phone page is a miniature, not a layout.

## The feeling

**Quiet, misty, Roman, editorial: a magazine glimpsed in passing, then leafed through.**

What creates it, and must survive:

1. **Full-bleed colour fields in sequence:** grey haze, maroon, white paper, warm grey table. Each band is one colour, edge to edge.
2. **One small serif line alone on a huge maroon field.** The restraint, a whisper in a large room, is the attitude of a magazine about small gestures.
3. **The red cover is the only saturated thing.** Pompeian red and cream stone against grey Rome.
4. **The issue passing by sideways as you scroll down.** The one motion, slow and eased, showing every page.
5. **The identity's own editorial type and devices:** the bold geometric sans with the serif, the contents page, and the name running up the page edge, cut off. The Readymag page leaves these inside the pictures; they should come out onto the page.

## What was weak and can go

- **The page never says what it is.** No title, no project name, no words beyond one Italian sentence. Nobody learns that this is an identity and a full issue.
- **The identity's typography isn't on the page.** The only live type is a generic serif; the Futura voice of the magazine stays inside the images.
- **The grid band is small and static**, a block of grey boxes in white space, with nothing to say what it is.
- **The pan is partly wasted.** It runs while the strip is off screen, and at 682 px tall the spreads are tiny. Pinning the strip while it slides would show every page properly.
- **The phone version is unreadable.**
- **`02.png` is a 1.7 MB picture of a flat colour.** A CSS gradient and the grain do the same.
- **The issue's content goes unread:** five chapters (Roma Cafona, Roma Nascosta, Roma Meravigliosa, A Marziano!, Roma Affittasi) are visible only as a thumbnail of the contents page.
