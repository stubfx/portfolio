# Photoshop: assessment of the Readymag page

Source: https://readymag.website/u2223839342/5522918/7/ (menu group "visual design"). Rendered in the host browser at 1440×900 (7 screens, `rm/desk-01.png` to `desk-07.png`, page height 5695 px) and 390×844 (`rm/phone-01.png`, `phone-02.png`; Readymag's phone layout is the desktop canvas scaled down, height 1542 px; in `phone-01` the fire pair and the portrait pair had not loaded yet, hence the black gap under the window).

## What the page is

A wordless gallery. Five pieces of Photoshop work on a black page, in this order:

1. **The exam, inside the software.** A screenshot of the Photoshop window with the exam file open (`esame_photoshop.psdc @ 62,1% (bacon, RGB/8*)`, 2560 × 1440 px at 300 ppi): a city growing out of an open book under a red sun. Placed at x 129, 1411 px wide, so the window runs off the right edge of the screen.
2. **Fire.** A fire tiger and a fire bird over a fox, side by side, almost edge to edge (11 px margins, 20 px gutter, 699 and 696 px wide).
3. **Retouch.** A portrait, before and after, two equal canvases (422 × 632) centred with a 20 px gutter, "Before" and "After" centred above them.
4. **The bay.** A landscape composite with a wreck, shown as a 13-frame image sequence scrubbed by moving the mouse across it (canvas 1054 × 659, centred), with a filmstrip of all frames underneath as its timeline.
5. **Green screen.** A model dressed as the Scarlet Witch on a green screen, before; a fan poster for *Doctor Strange in the Multiverse of Madness*, after. Two 499 × 748 canvases, labelled.
6. **The exam, built.** The book city as a 16-frame sequence scrubbed by the mouse (1054 × 592), with its filmstrip, then a full-width mock-up: the city on a monitor in a dark room lit magenta (1415 × 795).

Text on the whole page: "Before", "After", "Before", "After". Nothing else.

## Palette

| Hex | Where | Source |
| --- | --- | --- |
| `#000000` | Page background, edge to edge (`rmwidget widget-background`) | computed style |
| `#ffffff` | The Before / After labels (second pair) | computed style |
| `#a7a7a7` | The first pair's labels as rendered (white at reduced opacity) | sampled |
| `#7fff00` | Readymag site chrome only: the hamburger menu and the back-to-top arrow (site-wide navigation, not this page's palette) | sampled |
| `#535353`, `#424242`, `#383838`, `#6b6b6b` | Inside the exam screenshot: Photoshop's panels, separators, tab bar and selected layer (Luca's own Photoshop theme, medium grey) | sampled from `01.png` |

Everything else is the pictures' own colour: fire orange, Scarlet red, violet and blue in the portrait, Mediterranean blue, the magenta of the mock-up. The page adds no colour of its own.

## Type

One family, used four times.

| Font | Weight | Size | Case | Tracking | Line height | Colour | Carries |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Inter (Readymag's library; OFL) | 400 | 20 px at 1440 (scaled to about 6 px on the phone canvas) | Sentence case | normal | 24 px | `#ffffff` | "Before" and "After", centred above each canvas |

The font list also loads Bebas Neue, Inria Serif, Lato, Montserrat, JetBrains Mono and VT323, but none of them is used on this page (they belong to the other pages of the same Readymag project). There is no headline, no title, no caption. Type here is a label, the size of a UI string.

## Composition

- **No grid in the typographic sense.** A centred column of 1054 px (x 193 to 1247) for the main canvases, wider spans (1415 px, nearly full bleed) for the fire diptych and the closing mock-up, and one deliberate break: the Photoshop window offset to the right and cut by the screen edge.
- **Pairs.** Every before and after is a pair of equal canvases side by side, the same size, a narrow gutter, the label above. You compare by moving your eyes left to right.
- **Scale contrast** comes from the pictures alone: the big window, the wide diptych, the centred pairs, the full-width mock-up. Type never competes.
- **Whitespace is black space.** 100 to 170 px of black between pieces. The pictures float.
- **Crops:** none. Every picture is shown whole, as a rectangle with hard edges. No masks, no overlaps (except the sequence widgets sitting on their own fallback stills).
- **Rhythm:** software, spectacle, comparison, process, comparison, process, the result in the world. It alternates showing off with showing how.

## Motion and interaction

- The two image sequences are the page's only interaction: move the mouse across the canvas and it steps through the build, frame by frame (13 steps for the bay, 16 for the exam). The filmstrip under each one is the visible timeline. It is the best idea on the page: it shows the work being done, not just done.
- On phones it does nothing (no mouse), and the filmstrips become a row of thumbnails too small to read.
- Readymag's scroll is smooth; widgets fade in.

## The feeling

**A dark room where the pictures do the talking. A magician who shows the trick.**

What creates it, and must survive:

1. **Black, edge to edge.** The pictures are the only light. Fire, red and violet glow out of it.
2. **Silence.** No headline, no copy: the only words are labels, set at the size of a UI string, in a neutral sans.
3. **Before next to after,** same size, labelled. The proof is the comparison.
4. **The build, step by step,** under your hand: the work's history you can move through.
5. **It opens inside the software:** the Photoshop window, cut off by the right edge. You are at the desk.

## What was weak and can go

- **No story.** Without a word, nobody learns that the exam started from a photo of a book, that one shot needed someone to hold the cape, or that the poster is an academy exercise. The new page needs a few lines, and only a few.
- **Scrubbing by mouse** hides the best content from phones and from anyone who doesn't think to move the mouse. Scroll can do the same job for everyone.
- **The filmstrips** are thumbnails of thumbnails (the strips are 4160 × 200 and 1054 × 61): unreadable. The steps deserve names.
- **The first pair's grey labels** (`#a7a7a7`) and the second pair's white ones are inconsistent.
- **The phone layout** is the desktop canvas shrunk to a third: 6 px labels, tiny pairs.
- **`10.jpg`** (the red sun alone on black) sits hidden behind the exam's sequence: a leftover layer, not a picture. It goes.
- **The Readymag chrome** (the lime menu and arrow) belongs to Readymag, not to the work. The site's own header replaces it.
