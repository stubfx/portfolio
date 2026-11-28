# Vessel: the world

**A record on repeat, in a dark room.** The page keeps the Readymag page's black room and its renders, and finally sets the work's own typography live: Bebas Neue, solid against hollow, and the lyric cards' Futura (as Jost). The idea, repetition, stops being a caption and becomes the page: the tracklist runs across a white band edge to edge, side A and side B sliding against each other as you scroll; the question echoes above itself in outline; VESSEL repeats to close. One typographic rule holds everywhere: **every number is hollow**, as every time on the sleeve is.

The reference build is in `build/` (drop it into `content/work/vessel/`). This spec says what it does and why, so it can be checked and changed.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#111111` | the room: page, header, every text window. The renders' floor runs `#0B0B0B` to `#1F1F1F`, so `#111` sits in its middle |
| `--ink` | `#F2F2F2` | text, the H1's outline, the hollow lines. 16.9:1 on the room |
| `--mk` | `#8C8C8C` | header path, status line. 5.6:1 on the room |
| `--line` | `#262626` | header rule |
| `--bar` | `rgba(17,17,17,.94)` | header. .94, not .8: over the white sleeve the path stays at 4.9:1 |
| `--sleeve` | `#F2F2F2` | the sleeve band and the closing VESSEL band; type on it `#111111` |
| `--red` | `#E8392A` | the balaclava's tape, lifted from `#CD2E21` for the dark: the punch line and the strap across the sleeve, plus link hover and selection. 4.5:1 on the room |
| `--grey` | `#A6A6A6` | captions, the cards' lead line. 7.8:1 |
| `--echo` | `#3D3D3D` (second echo `#2A2A2A`) | the punch line's hollow echoes. Decoration |

No other colours. The yellows, greens and pinks stay inside the cards.

## Fonts (about 53 KB, all OFL, self-hosted)

| File | Family in CSS | What it is | For |
| --- | --- | --- | --- |
| `bebas-neue.woff2` (13.8 KB) | `Vessel Bebas` | Bebas Neue 400, Google Fonts Latin subset (Google Fonts family "Bebas Neue") | H1, H2, the punch line, the tracklist rows, the closing band, caption numbers, `code` |
| `vessel-hollow.woff2` (2.9 KB) | `Vessel Bebas`, `unicode-range:U+0030-003A` | Bebas Neue's 0–9 and colon, outlined: each glyph minus itself inset by 30/1000 em (fontTools + pyclipper, `tools/hollow.py`), renamed | every figure set in Bebas becomes hollow, with no markup: the sleeve's rule (titles solid, times hollow) works on any string |
| `jost.woff2` (26.6 KB) | `Jost` | Jost variable 300–800, Google Fonts Latin subset (Google Fonts family "Jost"): the open stand-in for the cards' Futura | body, blockquote, captions, status, "One line solid." |
| `jost-bold.woff2` (9.5 KB) | `Vessel Jost Bold` | Jost at 700, static, overlaps merged (`tools/jost-bold.py`) | "The next one hollow." only: an outline on the variable font shows every overlap inside the letters (the t's crossbar, the x) |

`fonts/ofl.txt` holds the real OFL text four times, each headed by its file name. Readymag's Inter and Montserrat are dropped: they were defaults the work never used.

## Type scale

| Element | Size | Line height | Tracking | Case, style |
| --- | --- | --- | --- | --- |
| H1, line 1 "VESSEL," | phones `clamp(96px,30vw,240px)`; from 900 px `clamp(130px,15vw,330px)` | .84 | .012em | Bebas caps, `color:transparent; -webkit-text-stroke:max(1.5px,.011em) var(--ink)` |
| H1, line 2 "ON REPEAT." (the `**strong**`) | .69em of line 1 (3.455em × .69 = 2.384em, the width of "VESSEL,") | .9 | .012em | Bebas caps, solid ink, block |
| H2 | phones `clamp(56px,17vw,112px)`; from 900 px `clamp(78px,9vw,190px)` | .86 | .01em | Bebas caps, ink |
| H2 "THE IDEA." | `clamp(22px,2vw,34px)` | 1 | .14em | Bebas caps, `--grey`, on a `--paper` chip |
| H2 "THE CARDS." (desktop) | `min(var(--h2), (100vw - 2 × pad) / 4 / 2.25)` | .86 | .01em | so CARDS. fits three columns |
| Punch line | phones `clamp(52px,21vw,150px)`; from 900 px `clamp(112px,12.5vw,300px)` | .88 | .006em | Bebas caps, `--red`, centred, `max-width:6.8em`, `text-wrap:balance` |
| Tracklist rows | `clamp(40px,6.4vw,150px)` | rows .88em apart | 0 | Bebas caps, `#111` on `--sleeve`, no spaces |
| "One line solid." / "The next one hollow." | phones `clamp(46px,10.5vw,170px)`; from 900 px `clamp(84px,8.4vw,200px)` | .98 | -.02em | Jost 700, sentence case; the second hollow (`-webkit-text-stroke:max(1.5px,.012em)`) |
| Closing band | `clamp(44px,7vw,150px)` | .9 | .01em | Bebas caps, `#111` on `--sleeve` |
| Blockquote (intro) | `clamp(18px,calc(.45vw + 14px),23px)` | 1.45 | 0 | Jost 400, `#D4D4D4`, max 24em |
| Body | `clamp(19px,calc(.5vw + 15.5px),26px)` | 1.45 | .004em | Jost 400, max 30em, `text-wrap:pretty` |
| `code` (the `0:00`) | 1.5em of the line | 0 | .02em | Bebas: hollow figures inside the sentence |
| Captions | number Bebas 34 px (28 px in the wall), text Jost 15 px (16 px from 900; 13 px phones and 14 px desktop in the wall) | 1.45 | .005em | number ink and hollow, text `--grey` |
| Status line, closing line | Jost 13 px, 15 px | 1.6, 1.5 | 0 | `--mk`, `--grey`; file name and links ink |

**No split words** (360 to 2560): every heading's longest word fits its column at every width. BALACLAVA. is 3.75em: 17vw caps it inside 328 px at 360; 9vw inside five of twelve columns from 900. REPETITION and OBSESSION? (3.77em) fit at 21vw on phones and inside 6.8em from 900. Headings have `overflow-wrap:normal; hyphens:manual`. Verified by a browser sweep at 24 widths, motion on and off (no split words, no sideways scroll).

## Layout

Each section is a grid: one column on phones, 12 columns with 8 px gaps from 900 px. Side padding `--pad: clamp(16px,5vw,96px)`; full-bleed items take `margin-inline: calc(-1 * var(--pad))`. Sections are `--space: clamp(120px,14vw,260px)` apart.

### Intro: the record in the room

```
desktop                                          phone
┌──────────────────────────────────────────┐     ┌──────────────┐
│ ░record.jpg, 16:9, starts 13vw left of   │     │ record.jpg   │
│ ░the screen░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │     │ 1:1 crop     │
│ ░ [sleeve][disc]       V̲E̲S̲S̲E̲L̲,  (hollow) │     │ 31% 50%      │
│ ░                      ON REPEAT. (solid)│     │ VESSEL,      │ (overlaps by .42em)
│ ░                      An academy brief… │     │ ON REPEAT.   │
└──────────────────────────────────────────┘     │ An academy…  │
                                                 └──────────────┘
```

- Desktop: the section is `min-height: calc(100svh - 45px)`; the figure is absolute, `top:0`, `left: calc(-1 * clamp(96px,13vw,340px))`, width the section plus that shift, `aspect-ratio:16/9`. Shifting the render left keeps the white sleeve clear of the title at every desktop ratio (checked 900×700, 1024×768, 1280×720, 1180×1000, 1440×900, 1920×1080, 2560×1440). Bottom fades from 78%.
- H1 in columns 7–12, right-aligned, in the render's empty lower right, where the Readymag cover had its lockup. It may cross the black record; never the sleeve. Blockquote in columns 8–12 under it.
- Phones: the render first, 1:1, `object-position:31% 50%` (sleeve and label), fading out from 62%; the H1 rises into the fade by .42em; the blockquote under.
- The hero's caption is hidden (the alt stays on the image).

### The balaclava: the reference wall

```
desktop                                           phone (2 columns)
THE                │ ┌───────── cave ──────────┐   THE BALACLAVA.
BALACLAVA.         │ │                          │   Vessel is…
Vessel is…         │ │[01 label]                │   The band keeps…
The band keeps…    │ └──────────────────────────┘   [cave, full]
┌──── awards ─────┐ ┌─ red-room ─┐ ┌─ scarf ──────►  [awards, full]
│[02 label]       │ │            │ │[04 label]       [red-room][scarf]
└─────────────────┘ │[03 label]  │ └────────────
                    └────────────┘
```

- Desktop: H2 and the two paragraphs in columns 1–5 (rows 1–3); cave in 6–12 (rows 1–4). Row 5 steps down left to right like the Readymag wall: awards 1–5, red-room 6–8 (portrait), scarf 9–12 running off the right edge. 8 px seams everywhere.
- Captions sit on the pictures, bottom left, on a `--paper` label (10/14/9/12 px padding, max 88% of the picture or 24rem): the wall stays a wall.
- Phones: cave and awards full width, red-room and scarf side by side; captions under each, 13 px.
- Photos are shown as they are: they are the band, not the work. No mask, no blend.

### The idea: the question, repeated until it turns red

```
      C̲A̲N̲ ̲R̲E̲P̲E̲T̲I̲T̲I̲O̲N̲          (echo 2, #2A2A2A outline, desktop only)
    S̲H̲O̲W̲ ̲A̲N̲ ̲O̲B̲S̲E̲S̲S̲I̲O̲N̲?
      C̲A̲N̲ ̲R̲E̲P̲E̲T̲I̲T̲I̲O̲N̲          (echo 1, #3D3D3D outline)
    S̲H̲O̲W̲ ̲A̲N̲ ̲O̲B̲S̲E̲S̲S̲I̲O̲N̲?
           [THE IDEA.]             (grey chip on --paper, over the echoes)
      CAN REPETITION               (red, solid)
    SHOW AN OBSESSION?
   So the packaging repeats itself.
```

- Centred column. The echoes are `.punch::before` (one block up, `bottom:100%`) and `.punch mark::before` (two blocks up, `bottom:200%`), with the punch line's text as generated content, silent for screen readers (`content:"…" / ""`), same width and `text-wrap:balance`, so they wrap exactly like the line. **If the punch line changes in vessel.md, change that string.**
- The section clips (`overflow:clip`); padding-top leaves room for one full echo and part of the second (desktop) or most of one (phones; echo 2 hidden below 900).

### The sleeve: the tracklist, re-set live

```
┌──────────────────────────────────────────────────────── full bleed, #F2F2F2
│0:00ODETOSLEEP5:08HOLDINGONTOYOU9:31MIGRAINE13:30HOUSEOFGOLD16:13CARRADIO20:40…  ← side A, slides left
│…TREES24:42TRUCE0:00SEMI-AUTOMATIC4:14SCREEN8:03THERUNANDGO11:53FAKEYOUOUT…      → side B, slides right
│OFGOLD16:┃██┃RADIO20:4 ┌───────────────────────────┐ 0:00ODETOSLEEP5:08HOLDI
│SCREEN8:0┃██┃ERUNANDGO │ THE SLEEVE.               │ UT15:44GUNSFORHANDS20
│         ┃██┃ (strap)  │ The tracklist runs…       │  (window: --paper slab,
│         ┃██┃          │ …starts again at 0:00.    │   columns 6–11)
│         ┃██┃          └───────────────────────────┘
└────────────────────────────────────────────────────────
```

- The section is the sleeve: `--sleeve` background, `padding-block: clamp(120px,22vw,200px)`, `overflow:clip`, `isolation:isolate`.
- The rows are the section's `::before` (side A) and `::after` (side B), absolutely positioned, `white-space:pre`, 12 rows each with line-height 1.76 (two rows' pitch), side B offset by .88em so the sides alternate row by row; `left:-9vw` and `-23vw` so every row starts mid-word, as on the sleeve. Each row is one side, rotated to start at a different track, twice over. Titles solid and times hollow come from the font alone. Generated content, silent (`/ ""`). Row strings are joined with `\A ` (with the space: a row starting with 0, 8, C or F would otherwise be eaten by the escape).
- The sequence is the sleeve's: each side's titles with the timecodes where songs start, the side's end, then 0:00 again (side A ends 20:40, side B runs to TRUCE and back to 0:00). The timecodes visible on the sleeve are kept; the three it hides (16:13, 11:53, 15:44) follow from the track lengths.
- **The strap**: a vertical red band, `clamp(44px,6.5vw,124px)` wide, at 13% (phones) or 21% (desktop), painted in the section's background under the type, so letters crossing it read black on red and the hollow figures fill red. It is the balaclava's tape on the sleeve.
- **The window**: the H2 and the four paragraphs each get a `--paper` background and the same side padding, so together they read as one black slab cut into the type (desktop columns 6–11; phones inset 9vw from the left). Its text is ink; `0:00` in it is hollow.

### The cards

```
desktop
 ░ring.jpg, full bleed, masked top and bottom░░░░░  THE
 ░  [ring of cards]                         ░░░░░  CARDS.
 ░                                          ░░░░░  The lyrics come on cards, held on a ring.
 05 The cards on their metal ring…
      Each card sets a few lines of a song.        (grey)
      One line solid.                              (Jost 700, ink)
      T̲h̲e̲ ̲n̲e̲x̲t̲ ̲o̲n̲e̲ ̲h̲o̲l̲l̲o̲w̲.                          (Jost 700, outline)
 [cards-left, half bleed] | [cards-right, half bleed]     8 px seam
 [cards-close, full bleed strip, masked]
```

- Desktop: ring figure spans rows 1–3, full bleed; the H2 and the first paragraph sit over the render's empty right in columns 10–12, low. The lead and the two display lines from column 2. The pair side by side, each bleeding to its own edge, captions back on the grid. Phones: everything stacked, the pair full width one under the other with an 8 px seam.

### The wall

- `wall.jpg` full bleed, no mask (its gutters are already black). The H2 and the line sit in a `--paper` window over it, columns 2–5 at desktop, starting `clamp(140px,17vw,330px)` down; phones: the window inset 8vw and overlapping the top of the picture by 14vw. The same window as the sleeve: words cut into the repetition.

### The box, and the box's side to close

- Desktop: H2 in columns 1–6, the two paragraphs in 7–11 aligned to the H2's foot; the box render full bleed under, masked top and bottom.
- Then the closing band: the section's `::after`, placed as a grid item before the closing line: `--sleeve` field, two rows of "VESSEL VESSEL…" in `#111` Bebas, the second indented, 140vw wide so its edge never shows while it slides. Then the closing line (Jost 15 px, `--grey`, centred, `index` link in ink) and the status line (centred, Jost 13 px).

## Images

- Renders (`ring`, `cards-close`, `box`): full bleed, top and bottom masked into the room (`transparent → #000 9% … 88% → transparent`). `wall`, `cards-left`, `cards-right`: full or half bleed, unmasked. `record`: the hero, masked at the bottom only.
- Photos (`cave`, `awards`, `red-room`, `scarf`): hard rectangles at 8 px seams, as on Readymag.
- `img` background transparent (the frame's grey placeholder would flash on black). Pictures ask for `sizes="100vw"` (the renderer does this on world pages).

## Motion

Only the repeats move, and only with the scroll (`animation-timeline: view()`), so nothing moves on its own and there is nothing to pause:

| What | Range | Movement |
| --- | --- | --- |
| Side A rows | the sleeve section, `cover 0%` to `cover 100%` | `translateX(0 → -14%)` of the row width |
| Side B rows | same | `translateX(-14% → 0)`: the sides slide against each other |
| Echoes | the punch line, `entry 30%` to `cover 50%` | each starts on the line (`translateY(100%)`, `200%`), transparent, and rises to its place |
| Closing band | `entry 0%` to `exit 100%` | `translateX(0 → -14%)` |

Inside `@media (prefers-reduced-motion:no-preference)` and `@supports (animation-timeline:view())`: with reduced motion, or in a browser without scroll timelines, everything sits at its resting position (rows at their start, echoes in place). No world.js.

## Grain, syntax, header

- Grain on, `opacity:.08; mix-blend-mode:multiply`: invisible on the room, a paper tooth on the white sleeve and the closing band.
- Visible Markdown syntax hidden (`.mk`, `.hr`). Captions keep only the alt text, with the figure's number in front (a CSS counter, skipping the hero), set in Bebas so the number is hollow: the caption reads like a track.
- Header: only its colours, through the tokens above.

## Must-feel checks

1. The first screen is the dark room: the record on its VESSEL floor, the page `#111` with no visible edge where the render ends, and the title bottom right, VESSEL, in white outline over ON REPEAT. solid, the two lines the same width. No part of the title sits on the white sleeve, at any desktop size.
2. Every number on the page set in Bebas is hollow: the timecodes in the band, the `0:00` in the sentence, the caption numbers 01 to 10. Letters stay solid.
3. The sleeve band runs edge to edge on white, rows cut mid-word at both edges, side A and side B alternating line by line and sliding in opposite directions as you scroll; a red strap crosses it under the type; the words sit in a black window cut into it.
4. The punch line is the only large red on the page, and its hollow echoes stack above it in grey outline, wrapped exactly like it.
5. "One line solid." then "The next one hollow." in Jost bold, the second a clean outline with no overlap lines inside the letters.
6. The reference photos meet at 8 px seams in a stair-step, captions on black labels on the pictures; on phones, two columns.
7. The page closes on a white band of VESSEL, VESSEL, VESSEL, then the closing line.
8. On a 390 px phone every word is readable at 19 px or more (captions 13 to 15 px), nothing scrolls sideways, and no heading breaks a word.

## Homepage card

`- [Vessel](work/vessel.md): Twenty One Pilots' obsession, on repeat.`
