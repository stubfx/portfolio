# AI gallery: the world

**Hold the look.** A gallery in five rooms. Each room is painted in the colours of the series it holds; the frame around the works never changes: one centred axis, Bebas Neue for the room titles, JetBrains Mono for every word, thin gutters between the works. The page performs its own claim: the works change, the frame holds.

`build/world.css` implements everything below and is ready to drop into `content/work/ai-gallery/` (published size 13.6 KB; checked in a mock rendered with `lib/render.mjs` at 360, 390, 768, 1024, 1440 and 2560 px, reduced motion and no JavaScript: `proof/`).

## 1. Tokens

Header (one palette for the whole page: a white gallery sign over every room):

| Token | Value | Note |
| --- | --- | --- |
| `--paper` | `#ffffff` | Browser bar and page |
| `--ink` | `#000000` | Header text |
| `--mk` | `#666666` | Header path: 5.7:1 on white, 4.8:1 where the bar sits over a black room |
| `--line` | `#e2e2e2` | Header hairline |
| `--bar` | `rgba(255,255,255,.92)` | |

Rooms (each `section.s` sets `--bg`, `--ink-r` text, `--acc` accent, `--sub` labels):

| Room | `--bg` | `--ink-r` | `--acc` (title's last words) | `--sub` (labels) | Sampled from |
| --- | --- | --- | --- | --- | --- |
| Intro: the painted series | `wall.jpg` over `#e9ebee` | navy `#14202b` (10.5:1 on the wash's darkest stroke) | paint red `#be3945` (large only, 3.5:1 minimum) | slate `#3f505c` | 03, 09 shadows; the red of 03, 04, 07, 09 |
| One brand | Pulse Up green `#36a431` | `#000000` (6.5:1) | `#ffffff` (3.2:1, large only) | `#000000` | 12.png's ground is exactly `#36a431` |
| One story | `#000000` | sepia `#eadfcf` (16:1) | rose `#da4453` (4.9:1) | dust `#b8a68f` (8.9:1) | 16, 19 lights; the petals, lifted |
| One figure | sand `#f3eee9` | clay `#2b1b14` (14:1) | crest `#b5361a` (5.2:1) | umber `#6e5a50` (5.6:1) | 28, 29 backgrounds; the crests |
| One symbol | `#000000` | `#ffffff` | `#ffffff` (the title's first word in ash) | ash `#a6a6a6` (8.6:1) | the closing clip |

Room edges are hard: no gradients between rooms.

## 2. Fonts

| Family (self-hosted as) | Google Fonts family | File | Weights | Use |
| --- | --- | --- | --- | --- |
| Bebas Neue | **Bebas Neue** | `fonts/bebas-neue.woff2`, 13.8 KB, Latin | 400 | H1, H2, the punch line. Always caps, never bold (`font-synthesis:none`) |
| Gallery Mono | **JetBrains Mono** (variable) | `fonts/jetbrains-mono.woff2`, 31.4 KB, Latin | 400–700 | Every word: the intro line, body, labels, panel numbers, the logic graph (`--mono` is pointed at it) |

Both were the Readymag page's own fonts. The mono is registered under its own family name so it never replaces the header's JetBrains Mono file. Total 45 KB; licences in `fonts/ofl.txt`.

## 3. Type scale

| Element | Size | Line height | Tracking, case | Notes |
| --- | --- | --- | --- | --- |
| H1 | phones `min(26vw,120px)`; ≥700 px `clamp(105px,15vw,264px)` | .86 | .01em, caps | Phones: two lines, `HOLD` / `THE LOOK.` (the strong breaks onto its own line). Desktop: one line, 4.78 em, at most 1262 px so it stays inside the 1320 px axis |
| H2 | phones `21vw`; ≥700 px `clamp(80px,9vw,176px)` | .86 | .01em, caps | `ONE SYMBOL.` (3.99 em, the longest) fits one line from 360 px |
| Punch | phones `15vw`; ≥700 px `clamp(64px,7.4vw,148px)` | .88 | .01em, caps | `max-width:7.2em` + `text-wrap:balance`: `EVERYTHING CHANGES` / `BUT THE SHAPE.` |
| Intro line (blockquote) | `clamp(17px, .55vw + 13px, 22px)` | 1.6 | 0, sentence | max 46ch |
| Body | `clamp(16px, .5vw + 13px, 22px)` | 1.6 | 0, sentence | max 52ch, centred, `text-wrap:pretty` |
| Labels (alt text) | 13 px, 14 px from 900 | 1.55 | 0 | max 640 px, centred under the work |
| Panel numbers | 11 px, weight 500 | 1 | .14em | decorative (`content: … / ""`) |

All headings and text: `overflow-wrap:normal; word-break:normal; hyphens:manual`. No word breaks at any width (checked by script at every width above).

## 4. Layout

The frame: every room is a full-bleed band. Inside it, a centred 12-column grid: `--wrap: clamp(1320px,70vw,1760px)`, side padding `--pad: clamp(16px,5vw,96px)`, column gap and gutters between works `--gut: clamp(6px,.7vw,12px)` (Readymag's 10 px at 1440). Rooms: `--space: clamp(96px,12vw,208px)` top and bottom; `--gap: clamp(32px,4.4vw,72px)` between blocks. `main` is an inline-size container; full-bleed widths use `100cqw`, so the scrollbar never causes sideways scroll. Everything is centred: titles, text, labels.

### Intro: Hold the look (the painted series on its own painted wall)

```
DESKTOP 1440                                         PHONE 390
┌ wall.jpg covers the whole room (abs, z -1) ──────┐  ┌ wall.jpg ───────────┐
│              HOLD THE LOOK.  (navy + red)        │  │   HOLD              │
│      AI gallery: academy work made with AI…      │  │   THE LOOK. (red)   │
│ ┌──────────────── hero, full bleed ────────────┐ │  │   intro line        │
│ │  (min(100cqw,1920px), 16:9)                  │ │  │ ┌ hero, full width ┐│
│ └──────────────────────────────────────────────┘ │  │ └──────────────────┘│
│        Ask a machine… / We experimented…         │  │   two paragraphs    │
│   ┌ soldier ─────────┐ ┌ horns ───────────┐      │  │ ┌ soldier ─────────┐│
│   └──────────────────┘ └──────────────────┘      │  │ ├ horns ───────────┤│
│   ┌ warrior ─────────┐ ┌ dancer ──────────┐      │  │ ├ warrior ─────────┤│
│   └──────────────────┘ └──────────────────┘      │  │ ├ dancer ──────────┤│
│   ┌ dog, full axis width ──────────────────┐     │  │ └ dog ─────────────┘│
│   └────────────────────────────────────────┘     │  └─────────────────────┘
└──────────────────────────────────────────────────┘
```

- `wall.jpg` (01.png, faded to the 20 % wash Readymag showed) is `position:absolute; inset:0; grid-area:auto; z-index:-1`, `object-fit:cover`, `object-position:50% 18%`: sky blue behind the title, the blue stairs behind the grid, the pink floor behind the dog.
- The four 16:9 frames: 6 columns each from 900 px, gutters `--gut`; one column below. The dog spans the axis.
- No labels in this room.

### One brand (Pulse Up's green)

```
DESKTOP                                              PHONE
              ONE BRAND.  (black + white)              ONE BRAND.
     An entire project, made from scratch…             line
   ┌ key visual, cols 2–11 ──────────────┐           ┌ key visual ─────┐
   └─────────────────────────────────────┘           └─────────────────┘
        label                                          label
 ┌ rain, cols 1–6 ─────┐   [ the can, cols 7–12,     ┌ rain ───────────┐
 └─────────────────────┘     bleeds off the right ]  └─────────────────┘
        Then a film. A diver freezes…                [ the can, 100cqw ]
   ┌ Vimeo poster, cols 2–11 ─────────────┐           line
   └──────────────────────────────────────┘           Vimeo, label
        label                                       ┌ white card, ~edge ┐
          ┌ white card: logic graph, 640 ┐          │ logic graph       │
          └──────────────────────────────┘          └───────────────────┘
        The film in eleven shots…                     line
 ┌ board, cols 1–7 (white) ┐┌ takes, 8–12 ┐          board, then takes
 └─────────────────────────┘└─────────────┘          (natural height)
```

- **The can floats.** Its packshot ground is the room's colour exactly, so it hangs as an object, never over another picture (its ground would haze the photo). A radial mask `closest-side, #000 72% → transparent` hides any encoding drift at the edges.
- **Board and takes** share a row at the board's height: the takes' picture is `position:absolute; inset:0; object-fit:cover; object-position:50% 0` from 900 px (it loses a little of its bottom; the sheet is a mosaic). Stacked at natural size on phones. No labels on the pair: the paragraph above them is their label.
- Logic graph on a white card (`width:min(100%,640px)`, padding `clamp(16px,2.4vw,36px)`, fences hidden), edge to edge minus 6 px on phones so its text stays near 13.6 px. Skin: `--g-me:#000; --g-m:#1d5e1a; --g-lane:#6e6e6e; --g-w:1.6`; accents green `#36a431`, yellow `#c9c11f`, cherry `#c0201e`, lime `#82a617`, green, black.
- The Vimeo play mark is black with white text; white with black on hover and focus.

### One story (the Interstellar frames, in the dark, as a storyboard)

```
DESKTOP                                         PHONE
             ONE STORY.  (sepia + rose)           ONE STORY.
     We made these frames with AI for our…        line
┌ rose, full bleed up to 1685 px ───────────┐   ┌ rose ─────────────┐
└───────────────────────────────────────────┘   └───────────────────┘
               label                              label
  [01][02][03]                                    [01][02]
  [04][05][06]                                    [03][04]
     The watch is a father's promise…             [05][06]
  [07][08][09]                                    intertitle
  [10][11][12]                                    [07][08] … [11][12]
```

- Frames 16:9 (`object-fit:cover`; story-05 is a hair wider), 4 columns each from 900 px (3 per row), 6 on phones (2 per row), gutters `--gut`.
- Panel numbers `01`–`12` (CSS counter) bottom left of each frame, sepia with a soft black shadow: it reads as a board.
- The watch line is an intertitle between the halves, 40ch, `--gap` above and below.

### One figure (sand; nine takes as a contact sheet, then one astronaut)

- The room's grid becomes `1fr | cell | cell | cell | 1fr`, `--cell: min(clamp(340px,24vw,440px), (axis − 4 gutters) / 3)`. Spartans are pinned to columns 2, 3, 4 in order, cells 4:5 (`object-fit:cover`; spartan-6 is already cut to 4:5). Phones keep three across: a contact sheet.
- The astronaut loop, square, centred, `min(100%, clamp(640px,34vw,880px))`, label below.

### One symbol (black; the cube in a white band, then the symbol alone)

```
                ONE SYMBOL.  ("ONE" ash, "SYMBOL." white)
     The life symbol from WAYLAY, our Black Mirror brief…
████████████████ white band, 100cqw, padding clamp(24px,4vw,64px) █████
█            cube loop, min(100%, 76svh, 880px), centred            █
█                 label in #555 on white (7.5:1)                    █
████████████████████████████████████████████████████████████████████
        ┌ window loop, full bleed up to 1376 px, edges faded ┐
        └─────────────────────────────────────────────────────┘
                              label
                   EVERYTHING CHANGES
                     BUT THE SHAPE.   ("BUT" ash, "THE SHAPE." white)
                          ───  (the --- as a 48 px rule)
          Academy project, AANT, BA in Art Direction. index
status line on black, centred
```

- The cube's white is the clip's own white (Y 235 = `#ffffff`), so the cube floats in the band.
- The window clip's blacks aren't the room's black: its frame fades out (`mask` 9 % top, 12 % bottom, 7 % each side).

## 5. Image treatment

- Square corners, no frames, no shadows (the board keeps the shadows baked into it). Photos keep their own colours.
- Full bleed only for the hero (up to 1920 px), the rose (up to its native 1685 px), the window (up to its native 1376 px), the cube band (edge to edge, the clip at most 880 px).
- `sizes`: every figure declares its own through `--sizes` (one rule per name, as the build reads them), sized to what it actually draws, so grids don't download screen-wide files.
- Labels only under the pieces that hang alone: key visual, film, rose, astronaut, cube, window. Grids and pairs carry none (their alt text is still each image's accessible name).

## 6. Motion

| What | When | How | Reduced motion / no support |
| --- | --- | --- | --- |
| **The prints straighten** (paint grid, the nine Spartans) | Scroll-driven, `animation-timeline:view()`, range `entry 0% → cover 42%` | Each frame enters askew (per-figure `--x` −10…10 %, `--y` 8…20 %, `--r` −7…7°) and settles flush into the hang as it reaches the middle. The idea: loose generations brought into one look | Static grid |
| **The frames develop** (storyboard) | `entry 0% → entry 80%` | opacity 0 → 1, 28 px rise | Static |
| **The can turns** | `cover 0% → cover 100%` | translateY 10 % → −6 %, rotate −9° → 5° | Static at its own angle |
| Logic graph | When in view (site/graph.js) | Frame engine, re-skinned | Drawn, still |
| Loops | Half on screen (site/media.js) | Pausable | Poster with native controls |

Scroll-driven motion is driven by the reader's own scroll, so nothing moves on its own except the three loops, which pause on click, Enter or Space.

**The loops are re-timed (WCAG 2.3.1).** All three originals flash more than three times a second (a new picture every two frames). The masters fix it without changing what's in them: the cube at half speed (16.5 s), the window at a third (9.7 s), the astronaut's 100 pictures held a quarter second each (25 s). Measured after re-timing, at their display sizes: 2.5, 2.0 and 2.0 flashes a second at worst, against WCAG's 3.

## 7. Grain and syntax

- **Grain: off** (`#grain{display:none}`). A clean gallery wall; nothing here was photographed.
- **Visible Markdown syntax: hidden** (`.mk`, `.hr` off; the `---` survives as a short rule in the last room; captions show only the alt text). A gallery wall carries no marks.

## 8. Must-feel checks

1. **First screen at 1440:** the pale painted wash edge to edge (sky blue at the top), `HOLD THE LOOK.` in navy and red on one line, the intro line under it, the hero's top half already in view, full bleed. On a phone, `HOLD` / `THE LOOK.`, red line on its own.
2. **The walls change with the work:** wash, then a full green room, then black, then sand, then black, with hard edges. Nothing between rooms is white except the cube's band.
3. **The paint frames hang tight** (8–12 px gutters, same size) and, while scrolling in, arrive askew and land flush; at rest the grid is perfectly square.
4. **The can floats in the green:** no rectangle, no haze, never over the rain photo.
5. **Board and sheet side by side at exactly the same height** on desktop: eleven shots next to hundreds of takes.
6. **The storyboard reads as a storyboard:** black, 3 across, numbered 01–12, the watch line between the halves.
7. **The last room turns Readymag's opening inside out:** a black cube in a white band, then the symbol in the dark with no visible frame edge, then `EVERYTHING CHANGES` / `BUT THE SHAPE.` with the last words in white.
8. **No strobing:** the cube, astronaut and window change at most a few times a second; with reduced motion nothing moves at all.

## 9. Builder's notes

- `page.md` links `[WAYLAY](waylay.md)` (exists). "credits for Interstellar" in One story is plain text: link it once the Interstellar page ships (`[credits for Interstellar](<its slug>.md)`); linking it before would fail the build on a missing target.
- The world has no `world.js`.
- The homepage line is in `card.md`.
