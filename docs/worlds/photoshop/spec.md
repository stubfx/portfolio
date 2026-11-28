# Photoshop: the world spec

**The pasteboard.** Photoshop with its panels put away. A black pasteboard edge to edge (the Readymag page's black), the pictures on it as canvases with hard edges, and only the words the software itself would show. Scroll does the retouching: the after wipes over the before, behind a line of marching ants; the layers of a composite switch on one by one, in a Layers panel, eye by eye.

The reference implementation is `build/world.css` (23.0 KB source, 18.5 KB published, under the 20 KB budget). This spec is what it does and why, so a builder can change it without guessing.

## 1. Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#000000` | Page, html and body background. The pasteboard |
| `--ink` | `#ffffff` | Header text and buttons; headings, the punch line |
| `--mk` | `#cfcfcf` | Header path (4.9:1 on the bar) |
| `--line` | `#000000` | Header bottom rule (the bar sits on black) |
| `--bar` | `rgba(83,83,83,.97)` | Header background: Photoshop's menu bar, `#535353` |
| `--ps` | `#535353` | Panels: the Layers panel rows, the bacon "Properties" panel. Sampled from Luca's own Photoshop in `01.png` |
| `--ps-tab` | `#383838` | The panel tab ("Layers") |
| `--ps-sep` | `#424242` | 1 px separators between layer rows |
| `--ps-sel` | `#6b6b6b` | The selected (newest) layer row; white on it is 5.3:1 |
| `--text` | `#ededed` | Body (16.9:1, AAA) |
| `--sub` | `#b3b3b3` | Captions (10.2:1, AAA) |
| `--dim` | `#8f8f8f` | The inactive Before/After label, the status line, the closing line (6.4:1, AA) |
| `--blue` | `#378ef0` | Focus ring and link hover only (6.3:1). Photoshop's selection blue |
| `--check` | `#2a2a2a` / `#1d1d1d`, 16 px checks | Every `img` background: until pixels arrive, a canvas shows Photoshop's transparency checkerboard |

No other colour. The colour on the page belongs to the pictures. The punch line is white: on this page white is the brightest light there is.

Grain: **off** (`#grain{display:none}`). Pixels are the subject; nothing sits on top of them.

## 2. Font

| Family | Source | File | Weights | For |
| --- | --- | --- | --- | --- |
| **Geist** (OFL, Google Fonts family "Geist") | Google Fonts CSS API, Latin subset, variable | `fonts/geist.woff2`, 29.4 KB | 100–900 variable; uses 400, 500, 600 | Everything |

Readymag used Inter 400 at 20 px for its four labels: a neutral UI sans. Photoshop's own UI face (Adobe Clean) is commercial. Geist keeps the quiet UI voice (it was drawn as an interface face), reads as software rather than as a magazine, and differs from the sibling worlds already using Inter (Frammenti, Bricks) and Source Sans 3 (Pieux). One family, as on the original. Metric-matched fallback `"Geist fallback"` on Arial (size-adjust 107.2%, ascent 93.75%, descent 27.52%), computed with the same method as `scripts/fonts.py`.

## 3. Type scale

All `font-synthesis:none`, `overflow-wrap:normal` (no forced breaks; sizes are set so the longest word always fits).

| Element | Size | Weight | Line height | Tracking | Case / notes |
| --- | --- | --- | --- | --- | --- |
| H1 | `clamp(44px, 7.6vw, 140px)` | 600 | .94 | -.045em | Sentence case, white, `text-wrap:balance`. Two lines on desktop ("Nothing here was / shot like this."), three on phones |
| H2 | `clamp(34px, 4.4vw, 76px)` | 600 | 1 | -.035em | Plain nouns, like file names: Fire, Retouch, Green screen, The bay, The exam |
| Punch line | `clamp(44px, 8.2vw, 150px)` | 600 | .92 | -.05em | White, max 9.4em: always two lines, "Someone had to / hold the cape." |
| Blockquote (intro) | `clamp(19px, .8vw + 12px, 26px)` | 400 | 1.38 | -.01em | `#cfcfcf`, max 24em |
| Body | `clamp(18px, .75vw + 11px, 24px)` | 400 | 1.45 | -.005em | `--text`, max 30em |
| Caption (alt) | 14 px, 15 px from 900 px | 400 | 1.45 | 0 | `--sub` |
| Before / After label | 15 px still; 17 px on the desktop stage | 500 | 1.2 | .005em | white when it is the state on the canvas, `--dim` when not |
| Layer row | 13 px desktop; 15 px phone | 400 | 1.35 | 0 | white; the number in `#d6d6d6` |
| Panel tab "Layers", "Properties" | 12 px | 500 / 400 | 1 | .02em | |
| Status line | 12 px | 400 | 1.6 | 0 | `--dim`, file name and link white |

## 4. Layout

Sections are 12-column grids, gap `clamp(12px, 1.7vw, 28px)`, side padding `--padx = max(clamp(16px, 4.4vw, 72px), (100vw − 1680px) / 2)`: the text grid stops at 1680 px, pictures may still bleed past it. Space above each section `clamp(120px, 15vw, 240px)`. Each section is a size container (`container-type:inline-size`) so the stages can size canvases in `cqi`. Desktop layouts start at 900 px. Markdown syntax is hidden (`.mk`, `.hr`); the figcaption shows only its `.alt`.

### Intro: the title is selected, the exam slides in from the right

```
desktop                                         phone
┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐                    ┌╌╌╌╌╌╌╌╌╌╌╌╌┐
╎ Nothing here was           ╎ ← marching ants   ╎Nothing here╎
╎ shot like this.            ╎                   ╎was shot    ╎
└╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘                    ╎like this.  ╎
Photoshop at the academy: …                       └╌╌╌╌╌╌╌╌╌╌╌╌┘
      ┌─────────────────────────────────────────  Photoshop at …
      │ Ps  File Edit Image …  (the window)  ───→ ┌────────────────
      │ [canvas: the city in the book]       cut  │ Ps File Edit …
      └─────────────────────────────────────────  └────────────────
      The exam, open in Photoshop: …              The exam, open …
```

- H1: a selection. A 1 px dashed white-on-black border (four background gradients, 8 px dashes), padding `.1em .2em .14em`, pulled left by `.2em` so the text stays on the grid. Width in em so the box hugs the lines: `calc(7.8em + .4em)` from 900 px, `calc(6.4em + .4em)` below. The ants march for 4 s on load (`.4s linear`, 10 times) and stop (WCAG 2.2.2); none with reduced motion.
- Blockquote under it, columns 1–6.
- The window (`window.jpg`, eager): from column 2 to beyond the right edge (`margin-right: calc(-1 * var(--padx) - 14vw)`); on phones from the left edge of the text to 70vw past the screen. Its caption under it, max 560 px.

### Fire: two canvases glowing out of the black

```
Fire                                Two animals made of fire. …
┌───────────────────────────┐ ┌───────────────────────────┐
│ tiger                     │ │ firebird                  │   12 px from each screen edge
└───────────────────────────┘ └───────────────────────────┘
A tiger made of fire, …        A bird made of fire, …
```

Desktop: H2 columns 1–5, the line columns 7–11 on the H2's baseline; the tiger columns 1–6 bleeding to 12 px from the left edge, the bird 7–12 to 12 px from the right (Readymag's 11 px margins). Phone: stacked, each full bleed, 12 px apart.

### Retouch and Green screen: the wipe stage

```
desktop (pinned for 110svh of scroll)              phone (pinned for 90svh)
Before          ┌──────────────┐          After    Before            After
                │ before  ┊ aft│                   ┌───────────────────┐
                │ (pink)  ┊ er │                   │ before    ┊ after │
                │         ┊ (wh│                   │           ┊       │
                │  edge ← ┊ ite│                   └───────────────────┘
The portrait …  └──────────────┘  The same …       The portrait as shot … (swaps to the after's caption at 50%)
```

- Both figures of a pair share one grid cell (row 3; row 4 for Green screen, under the punch line), so the after lies on the before. Each figure is tall (`100svh + travel`); inside it the canvas, its label (`figure::before`) and its caption are sticky and all end on the same line, so they pin and release together. The tall figure is the view timeline (`view-timeline: --stage block`): `contain 0%` is the moment it pins, `contain 100%` the moment it releases.
- Canvas: `--ch = min(100svh − 49px − 64px, 1000px, (100cqi − 480px − 2 gaps) × 1.5)`, width `--ch × .667`, centred vertically under the header. Side panels at least 240 px.
- **The wipe:** the after's canvas is clipped `inset(0 0 0 100%)` → `inset(0 0 0 0)` over `contain 8%` to `contain 88%`: it opens from the right edge leftward. Before stays left, after arrives from the right, exactly as Readymag labelled them (Before left, After right). For the Scarlet Witch, the edge erases the assistant's hand first.
- **The edge:** a 2 px vertical line of marching ants (white and black, 10 px period) riding the clip edge, its dashes marching as you scroll; fades in over the first 3% and out over the last 6%.
- **Labels:** "Before" top of the left panel, right-aligned; "After" top of the right panel. White is the state on the canvas: they swap at 49–51%. Phones: both above the canvas, left and right.
- **Captions:** bottom of each side panel (before right-aligned, after left-aligned, max 21em). Phones: one caption under the canvas, the before's until 47–50%, the after's from 50–53%.
- Green screen order: H2, the line, the punch line full width (columns 1–12, two lines), then the stage, then "An academy exercise: …" in columns 7–11.
- The closing lines after each stage sit in columns 7–11.

### The bay and The exam: the Layers stage

```
desktop (pinned for 190svh)                        phone (pinned for 150svh)
┌────────────────────────────────┐ ┌ Layers ──────┐   ┌──────────────────────── edge to edge
│                                │ │   09 Clouds. │   │ step 4 canvas
│  the steps, stacked:           │ │   08 A warm …│   └────────────────────────
│  each switches on at its point │ │ ◉ 04 The wre…│ ← selected (#6b6b6b)   4 / 9   The wreck, shaded …
│                                │ │ ◉ 03 A wreck…│
│                                │ │ ◉ 02 The cli…│
└────────────────────────────────┘ │ ◉ 01 A blank…│
                                   └──────────────┘
```

- Nine figures in one cell (row 3), each tall, each its own (identical) view timeline. Frame 1 is always on; frame *k* switches on (`opacity 0 → 1` over 0.4% of the range) at `(k − 1) × 10%`: 10%, 20% … 80%; the finished picture holds from 80% to 100%.
- Canvas: `--cw = min(100cqi − panel − gap, (100svh − 49px − 64px) × aspect, max)`, aspect 1.5991 and max 960 px for the bay (750 px masters, at most 1.28× up), aspect 1.7393 and max 1101 px (native) for the exam. Canvas and panel stay together and centre on wide screens.
- **The Layers panel** (desktop): each figure's caption is one row, placed by its step, newest on top as in Photoshop: row height 52 px, a 32 px tab "Layers" (`#383838`, drawn by the top row's `::after`), rows `#535353` with a 1 px `#424242` rule. A row: the eye (`eye.svg` as a mask, 16 × 10, white), the two-digit number, the alt text (hanging indent). The eye appears and the text goes from `#cfcfcf` to white when the step switches on; the row is `#6b6b6b` (selected) from its step to the next. Panel width `clamp(250px, 26cqi, 360px)`; every alt fits two lines at the narrowest panel.
- **Phones:** the canvas runs edge to edge (`100cqi + 2 × padding`, the section's full width); under it only the row being switched on, as "4 / 9   The wreck, shaded to sit in the light." (15 px), swapping at each step. The first row already shows before the stage pins, and the last stays after it releases.

### The exam, after the stage

- The bacon line is set as a small Photoshop panel: `#535353`, 2 px radius, padding `.75em 1em .8em`, 16–19 px white, a 12 px "Properties" tab line above the text (CSS `content`, hidden from screen readers). Columns 9–12 on desktop: under where the Layers panel was.
- The mock-up full bleed, edge to edge; its caption on the text grid.
- The closing line centred, 14 px, `--dim`, the `index` link white.

### Status line

Photoshop's document status bar: 12 px Geist, `--dim`, a 1 px `#1f1f1f` rule above, on the text grid.

## 5. Still versions (reduced motion, or no scroll-driven animation)

Everything above outside the `@supports (animation-timeline:view())` + `prefers-reduced-motion:no-preference` block:

- Pairs side by side (columns 1–6 right-aligned, 7–12 left-aligned, canvases height-limited to `(100svh − 189px) × .667` wide), "Before"/"After" over each, captions under. Phones: stacked.
- Builds as a contact sheet: 3 columns on desktop (a 3 × 3 grid of nine), 2 on phones; each canvas captioned "01  A blank canvas, …".
- The H1's ants stand still. Nothing moves. No JavaScript is involved anywhere: the page has no `world.js`.

## 6. Image treatment

- Canvases are rectangles with hard edges, shown whole: no masks, no rounded corners, no shadows (on black a canvas needs none).
- Landscape stage canvases use `object-fit:cover` on an exact-aspect box (no visible crop). The Scarlet Witch pair keeps its two framings: the poster recomposes the shot larger, and aligning them would cut the hand out of the frame. The portrait pair is pixel-aligned, so its wipe is a true retouch comparison.
- No blend modes, no filters.

## 7. Visible syntax

Hidden. The page shows only the words Photoshop would show: labels, layer names, a properties readout. The figcaption keeps its alt text as the caption (or the layer name); the `![…](…)` brackets and paths stay in the source, the raw view and `copy .md`.

## 8. Must-feel checks

1. The first screen at 1440 × 900: black under a `#535353` header; "Nothing here was / shot like this." in two white lines inside a dashed selection box that hugs them; the Photoshop window entering from the left third and cut off by the right edge of the screen.
2. In Retouch, scrolling pins the portrait between "Before" (left) and "After" (right); a marching-ants line moves right to left across the face, the wall turning white behind it; the white label switches from Before to After as the line passes the middle.
3. In Green screen, "Someone had to hold the cape." is the biggest type on the page after the title, two lines; then the edge, entering from the right, erases the hand holding the cape before anything else.
4. In The bay, a Layers panel stands next to the canvas: nine rows, newest on top, eyes switching on bottom-up while the wreck, the birds, the haze and the warm grade appear; the selected row is the lighter grey.
5. In The exam, step 2 is the before: a photo of a book on a desk with a thumbs-up, in a dark room. By step 9 the city is finished, and a small grey "Properties" panel says one layer is called bacon.
6. The fire diptych reaches to 12 px from both screen edges; the only colour on the page is in the pictures.
7. On a phone at 390 × 844, each stage fits one screen: labels over the canvas, one caption under it; the build canvases run edge to edge with "4 / 9" counts.
8. With reduced motion, nothing moves and nothing is lost: pairs side by side, builds as 3 × 3 contact sheets, the selection box still.

## 9. Files

- `build/world.css`
- `build/fonts/geist.woff2`, `build/fonts/ofl.txt`
- `build/eye.svg` (222 bytes, the Layers eye, used as a CSS mask; no picture of the work)
- No `world.js`.
