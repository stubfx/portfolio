# TAPE: the world

**A type specimen you run through, set in the typeface itself.**

The Readymag page showed TAPE as pictures. On the web the face can set its own page, so it does: the title, the typescale and the punch line are live text in TAPE, rebuilt as a web font from Luca's own outlines. Everything else talks in JetBrains Mono Bold, small and centred, as on the old page. Cream, ink and one hot orange. Orange tape stuck across the edges; black bands as the start and the finish. At the end the finish tape breaks, with TAPE's own cut.

The reference build is `build/world.css` (+ `build/world.js`, `build/fonts/`). It renders `page.md` with the repo's renderer and passes the world checks (`lib/world.mjs` `worldProblems`: none). This document is its spec; where they disagree, the CSS is the tested one.

## 1. Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#fff1eb` | The page (Readymag's cream, exact). Browser bar colour |
| `--ink` | `#1a1a1a` | All text on cream, TAPE's fill, the bands (15.8:1) |
| `--mk` | `#6e5f58` | The header path (5.5:1 on cream) |
| `--line` | `#ead7cd` | The header's bottom hairline |
| `--bar` | `rgba(255,241,235,.9)` | The header background |
| `--orange` | `#ff5900` | The tape: strips, tabs, cut boxes, the sheet's band. Never small text on cream (2.85:1) |
| `--white` | `#ffffff` | Text on orange, only bold and 19 px or larger (3.14:1, AA large) |
| `--burnt` | `#b33f00` | Orange as text on cream: the graph's CUT lane (5.25:1) |
| `--soft` | `#6e5f58` | Captions and hints on cream (5.53:1) |
| `--dim` | `#a8968e` | Small text on black (6.15:1) |
| `--g-x` | `#ffa500` | The editor's x-height guide (decoration) |
| `--g-base` | `#008000` | The editor's baseline guide (decoration) |

`color-scheme: light`. No night version: the project is seen as presented.

## 2. Fonts (33 KB in all)

| File | Family | What | Source and licence |
| --- | --- | --- | --- |
| `fonts/tape.woff2` (3.6 KB) | `TAPE`, 400 | Display: the title, the typescale, the punch line, the tape print, letters named in the text (`code`) | **Luca's own typeface**, rebuilt for this page (below). Licence: **Luca to confirm**; the proposal in `ofl.txt` is SIL OFL 1.1, "Copyright (c) Luca Molluso" |
| `fonts/jetbrains-mono.woff2` (29 KB) | `JetBrains Mono Tape`, 500 to 800 (variable) | Everything that talks: body 600, statements and captions 700, strong 800 | Google Fonts family **JetBrains Mono** (google/fonts `ofl/jetbrainsmono/JetBrainsMono[wght].ttf`), OFL. Latin subset plus ↔ ↕, weight axis limited to 500–800, renamed so it never collides with the frame's own 400 face |

**How TAPE was rebuilt** (`tools/build_tape.py`, fontTools, local only): the 100 px alphabet SVG (`images/09-tape/03.svg`, one path) is split into its 45 contours and assigned to glyphs by the advance widths the specimen sheet lists (A 770 … W 1183), with the 40-unit side bearings measured on the drawing; at 100 px, 1 px = 10 units, UPM 1000, cap height 700. Every alphabet on the Readymag page omits the V, so the **V is traced from the specimen sheet** (11 on-curve points, all straight). Measured cuts: 141 to 142 units on A, E, F, I, N, P, T and Z, 136 on the J's dot, 143 on the traced V: one width, as the page says, within 1% of the em. Lowercase maps to the capitals. Added: the space (260) and a period that is the I's own dot set on the baseline. CFF outlines, no kerning, no hinting. Metrics: ascent 700, descent 0, line gap 0, also forced in the `@font-face` (`ascent-override:70%; descent-override:0%; line-gap-override:0%`), so a line of TAPE at `line-height:.7` is exactly its cap height on every platform. `font-display:block`: the title is the typeface, so a fallback face must never stand in for it.

## 3. Type scale

| Element | Face | Size | Line height | Tracking, case |
| --- | --- | --- | --- | --- |
| H1 "TAPE" | TAPE 400 | `--h1: min(calc((100vw - 32px) / 2.75), calc((100svh - 41px) * .5))` (119 px at 360, 430 px at 1440×900, 700 px at 2560×1440) | .7 (= cap height), padding .1em top and bottom | 0, uppercase, kerning off, `white-space:nowrap`. TAPE is 2.677em wide, so the word always fits its screen |
| Intro blockquote | Mono 700 | `clamp(15px,1.15vw,20px)` | 1.5 | 0, centred, 44ch |
| H2 (the bands) | Mono 700 | `clamp(17px,1.67vw,30px)` | 1.3 | 0, centred, framed `--\a0` … `\a0--` (pseudo-elements, alt text empty) |
| Body | Mono 600 | `clamp(16px,1.3vw,22px)` | 1.55 | 0, centred, 36ch |
| Inline `code` | TAPE | 1.45em | 0 | .08em, uppercase |
| Captions (alt text) | Mono 700 | `clamp(12px,.9vw,17px)` | 1.5 | `--soft`, centred, max 820 px |
| The motto ("Uniform cut…") | Mono 700 | `clamp(12px,.9vw,17px)` | 1.55 | `text-transform:capitalize`, so it reads in Title Case as on Readymag |
| Typescale lines | TAPE | literally 100, 80, 60, 40, 20 px | 1 | 0, uppercase, nowrap |
| Typescale tabs | Mono 700 | `clamp(19px,1.67vw,28px)` (never under 19 px: white on orange is AA large only) | 1 | right-aligned in the tab |
| Punch line | TAPE | `clamp(56px,11.5vw,240px)` | .86 | 0, uppercase, centred, max 7.4em (its longest word, BEYOND, is 4.26em) |
| Tape print | TAPE | `--strip-fs: clamp(15px,1.45vw,26px)` | = strip height | white on orange |

## 4. Layout

Every section is `display:flow-root`, centred, `overflow-x:clip`, `padding-bottom: --space (clamp(96px,12vw,220px))`. Every `##` is a **black band**: the h2 itself, full width, `--band` padding (`clamp(40px,5.6vw,108px)`), cream text, then `--after` (`clamp(48px,7vw,128px)`) before the content. Visible syntax is hidden (`.mk`, fences); the H1's hidden marker span is reused as a holder for two of the cut boxes.

### Intro (header): the title, measured

```
desktop                                                    phone
┌──────────────────────────────────────────────┐          ┌──────────────────┐
│ bar                                           │          │ bar              │
│     |        |          |        |        |   │          │ |  |   |  |  |   │
│ - - T - - - -A- - - - - P[x]- - -E[x]- - - -  │ x-height │ T  A   P  E      │ boxes,
│     T[x]    [ x  A  ]   P        E            │          │ orange only      │ no labels
│ ____T_______A___A_______P________E________    │ baseline │                  │
│            A display typeface in …            │          │ A display …      │
│                         ┌─────────────────────┤          │      ┌───────────┤
│                         │ABCDEFGHIJK… (runs)  │ tape     │      │ABCDEF…    │
├─────────────────────────┴─────────────────────┤          ├──────┴───────────┤
│ ███████████ -- Run the loop -- ██████████████ │ band     │ -- Run the loop --│
```

- Flex column, centred; `min-height: calc(100svh - 41px - clamp(56px,7vw,112px))` from 700 px up, so the first band peeks in at the bottom of the first screen. Phone: content height.
- The **editor around the title**, drawn as backgrounds of the h1 (em units, so they track the type exactly): an orange dashed x-height line (7 px dash, 5 px gap, 1.5 px) at 499 units, a green dashed baseline, both across the full screen; a 1 px hairline (`#1a1a1a33`) at each advance edge (0, 712, 1482, 2106, 2677 units), extending .1em above the cap line and below the baseline.
- The **four cut boxes**, positioned from the font's own numbers (`--u` = one unit of the title; word origin = centre − 1338.5 units; bottom = 100 + height above the baseline):

| Box | Element | Left (units from origin) | Bottom | Size | Label |
| --- | --- | --- | --- | --- | --- |
| T stem | `h1::before` | 283 | 262.5 | 146×146 | `↕ x` |
| A | `h1::after` | 845 | 295 | 504×146 | `↕ x` |
| P | `h1 .mk::before` | 1644 | 569.5 | 146×146 | `x` over `↔` |
| E | `h1 .mk::after` | 2369.5 | 569.5 | 146×146 | `x` over `↔` |

  Orange, white mono 700 label at `max(10px, 30 units)`. Under 700 px the boxes stay but lose their labels (they are under 30 px).
- Blockquote centred under the title.
- **The tape**: `header::after`, absolute, bottom right, `clamp(240px,41vw,1100px)` wide (72vw on phones), `--strip` tall (`clamp(44px,5.2vw,92px)`), orange, the alphabet printed four times in white TAPE, running left.

### Run the loop

```
████████████ -- Run the loop -- ████████████
        In the drawing, each outline runs
        around its shape and closes …
 ┌──────────────────────────────────────────┐
 │  T   A   P   E   outlines, points, guides │  drawing.png, transparent, no frame
 └──────────────────────────────────────────┘
        caption, small, centred
```

The drawing: `min(100% - 2*--pad, 1500px)`, centred, on the cream with no frame or background.

### Break the loop

Text; the **logic graph** centred (`width: clamp(320px,36vw,620px)`, 100% under 700 px); the motto under it, small, Title Case. Graph skin: `--g-me: --ink`, `--g-m: --burnt`, `--g-lane: --soft`, `--g-w: 1.8`, accents cycling `#ff5900`, `#ffa500`, `#008000` (the editor's three colours), labels in mono 700.

### Typescale

```
███████████ -- Typescale -- ███████████
[  100px] ABCDEFGHIJKLMNOPQRS→ (off the edge)
[   80px] ABCDEFGHIJKLMNOPQRSTUVW→
[   60px] ABCDEFGHIJKLMNOPQRSTUVWXYZ
[   40px] ABCDEFGHIJKLMNOPQRSTUVWXYZ
[   20px] ABCDEFGHIJKLMNOPQRSTUVWXYZ
 click a line and type
        The cut is part of the outline …
```

The list is a flex row per item: the `**100px**` strong is the tab (flush with the left edge, `clamp(84px,12.3vw,300px)` × `clamp(52px,5.2vw,84px)`, orange, white label right-aligned); the alphabet follows at its real pixel size, nowrap, running off the right edge (clipped by the section; no sideways scroll). On a phone the 100 px line shows ABC, the 20 px line the whole alphabet: the scale reads at a glance. With `world.js`, each alphabet becomes an editable line; typing in one sets all five ("tap/click a line and type" under the tabs, only when the script runs).

### A to Z

```
desktop (1100 px and up)
██████████████████ -- A to Z -- ██████████████████
┌────┬──────────┬──────────┬──────────┬──────────┐
│ c  │ A        │ B        │ C        │ D        │  a-to-p.png: 4 x 4 cells
│ a  │ …        │          │          │          │
│ p  ├──────────┼──────────┼──────────┼──────────┤
│ t  │ Q R S T / U V W X                          │  q-to-z.png: 4 x 3 cells
│ i  ├──────────┬──────────┬──────────┬──────────┤
│ o  │ Y        │ Z        │ Some     │ L is the │  cells 27 and 28: the two
│ n  │          │          │ pieces…  │ only…    │  paragraphs, their TAPE
│    │          │          │  i j     │  L       │  letters on the sheet's
└────┴──────────┴──────────┴──────────┴──────────┘  baseline and guides
      P U S H   B E Y O N D                         punch line, on dashed
      T H E   F I N I S H                           green baselines across
      L I N E .                                     the screen
```

- No space under the band: the sheet starts right at it.
- Section grid: `--tw` (`clamp(44px,12.3vw,300px)`) then four equal columns. Each figure is its own grid: the tape column (orange) and the picture, flush right. The caption runs **up the tape**, vertical (`writing-mode:vertical-rl` turned 180°), ink on orange (5.5:1).
- From 1100 px: the two paragraphs after the sheet become **cells 27 and 28**, the empty cells at the end of the sheet: square (`aspect-ratio:1`), text top-left at the sheet's label position (9.7%), the sheet's dashed guides at 50% and 90% (a little transparent, to match the downscaled image), a hairline between and under them. Their `code` letters (`I J`, `L`) are set in TAPE at `80cqw`, standing on the 90% baseline like the drawn glyphs beside them.
- 900 to 1100 px: tape and vertical captions, paragraphs below the sheet, centred.
- Under 900 px: a 14 px orange edge on the picture's left (a box-shadow), captions under each picture, paragraphs centred.
- The punch line after, its baselines drawn as green dashed lines across the full screen behind the letters (`::before`, isolated so it sits behind the text).

### That's how you do it (the finish)

```
███ ABCDEFGHIJ… ███ ███ …XYZ ABCDE ███   the tape (the --- break), split by x
██████████████████████████████████████
██ -- That's how you do it. --       ██
██   Academy project, AANT, … index   ██
██   tape.md · 1 edit · history       ██   status line, same black
```

The whole section is black. The Markdown `---` (a break) **is the finish tape**: moved above the h2, `--strip` tall, its two halves are `::before` and `::after`, each orange with the alphabet printed in white, each running x past its screen edge, meeting in the middle with a gap of exactly x: the title's own cut (`141 × --u`, 61 px at 1440×900). The closing line and the status line sit on the same black, `--dim` with cream links.

## 5. Image treatment

- All three pictures are **transparent PNGs** straight from the editor, on the cream: no frame, no shadow, no background (`img{background:none}`).
- `drawing.png`: the whole 01.png. `a-to-p.png` and `q-to-z.png`: the specimen sheet cut at its row 4 (y 2480), so each is landscape or square and keeps a 2400 px canonical width (a portrait master would be capped at 1200).
- Pictures ask for `sizes`: the drawing `100vw` (default); the sheet `"(min-width: 900px) 88vw, 96vw"` through `--sizes`.

## 6. Motion

All of it stops with `prefers-reduced-motion: reduce`, which shows every end state at once.

| What | When | How | Without it |
| --- | --- | --- | --- |
| The cut lands | On load | The four boxes pop in, T, A, P, E: `scale(0 → 1.16 → 1)`, .36 s, `cubic-bezier(.3,1.4,.6,1)`, delays .45, .57, .69, .81 s | Boxes there |
| The tape runs | Always | The intro strip's print slides left one alphabet (19.008em) every 24 s, linear, looping seamlessly (`text-indent`) | Still |
| The drawing runs in | Scroll | `clip-path: inset(0 100% 0 0 → 0)` over the picture, `view()` timeline, `entry 0% → entry 100%` | Whole |
| The loop graph | In view | The site's graph engine, re-skinned (§4) | Finished |
| The finish tape breaks | Scroll | Named view timeline `--finish` on the tape; halves go from closed (±x/2) to 0.7x past open, then settle at the gap x; `entry 90% → cover 52%` | Broken, gap x (also where scroll timelines aren't supported) |
| Type tester | On input | `world.js`, 696 B gzipped: nothing moves | Static alphabet |

No other motion. Nothing needs JavaScript to read.

## 7. Grain, syntax, header

- **Grain: off** (`#grain{display:none}`). The editor is clean vectors.
- **Visible syntax: hidden**, except where it became the design: the `--` framing on the bands is Readymag's own statement syntax; the `---` is the finish tape; the alt text stays as the caption, without its `![](…)`.
- **Header**: the tokens in §1; nothing else touched.

## 8. Must-feel checks (for the review)

1. **First screen, desktop**: cream edge to edge; TAPE solid ink, as wide as the screen allows (about 80% at 1440×900), with an orange box sitting exactly in each of its four cuts (no ink showing through a box edge, no box off its cut), the dashed orange and green guides running past both screen edges, and the orange tape strip flush right sitting directly on the first black band, which peeks in at the bottom.
2. **Within a second of load** the four boxes pop in one after the other, T to E; with reduced motion they are simply there.
3. **Two voices, nothing else**: every big letter on the page is TAPE (title, typescale, punch line, the i j and L in the cells); every other word is mono bold, centred, small. No third face, no third colour beyond the editor's orange and green guides.
4. **Every section opens on a full-width black band** with a `-- statement --` in cream; the last one is a black field that runs into the status line.
5. **Typescale**: five orange tabs flush with the left edge; the 100 px and 80 px alphabets cut off by the right edge at 1440; on a 390 phone the 100 px line shows only ABC. Typing in any line changes all five.
6. **A to Z at 1440**: the sheet starts directly under its band, an orange tape down its left edge with the captions running up it; the last row ends in two cells holding the text and a solid i j and L standing on the same baseline as the drawn Y and Z.
7. **The finish**: the tape enters whole and splits as you scroll, settling with a clean gap the width of the title's cut; no cream sliver at either screen edge at any moment.
8. **Hard limits**: no word breaks across two lines and no sideways scroll at 360, 390, 768, 1024, 1100, 1280, 1440, 1920, 2560 (checked on the mock: none).

## 9. Verified on the mock

`tools/mock.mjs` renders `page.md` with the repo's own `parse`, `renderBlocks(…, { world: true, sizes })`, `mediaRef`, `csp`, `HEAD_SCRIPT` and `worldStylesheet` into a copy of `site/template.html` with `site/style.css` first, served on 127.0.0.1:8761 and checked in the host Chromium (Playwright 1.64.1):

- The font against the source: TAPE set in `tape.woff2` at 425 px, laid over the original logo (`08.svg`, rendered at its 1104×298): 3.5% of the ink pixels differ, all of them one-pixel edges. The outlines are Luca's.
- World checks (`worldProblems`): none. Published `world.css` 14.0 KB (budget 20 KB). `world.js` 696 B gzipped.
- Split words (the e2e `words` probe): none at 360, 390, 768, 1024, 1100, 1280, 1440, 1920, 2560. Sideways scroll: none at any of them.
- Reduced motion: no running animations; graph and tape in their end states. No JavaScript: all text present, graph finished, no tester hint.
- Graph: armed off screen, fully drawn in view. Type tester: one input sets all five lines; no sideways scroll after typing.
- To run it again: `node tools/mock.mjs /home/luca/porcofolio/portfolio page.md mock build`, then `python3 -I tools/serve.py <this folder>/mock 8761` and open `/work/tape/` through the host browser (`expose_network='<loopback>'`). `tools/shoot.py`, `tools/behave.py` and `tools/sweep.py` are the checks above.
- Screens: `proof/` (viewport captures while scrolling: `proof-<width>-NN.jpg`, `reduced-*`, `nojs-*`, plus `beat-*`, `tester-1440`, `graph-end-1440`, `finish-1440-*`).
