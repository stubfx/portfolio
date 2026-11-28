# Sguardi: the world

**The idea.** You pick the magazine up off a grey Roman street and leaf through it. The page is a sequence of full-bleed fields, in the order of that gesture: the grey haze of the cover shot, a maroon breath with one quiet line, the red of the cover, the white of its pages, the warm grey table it ends on. The identity's own voice, a bold geometric sans with a serif, comes out of the pictures and sets the page. Its signature device, the name running up the edge of a page and cut off, opens the page (the masthead) and the contents.

The built stylesheet is `build/world.css` (11 KB published, no script). This spec says what it does and why; the CSS is the reference.

## Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--haze` | `#D4D4DE` | The hero field, the photo's sky. Page background behind everything |
| `--maroon` | `#371C1C` (gradient `#3D2020` → `#331A1A` on the band) | The breath band; the H1; link hover |
| `--blush` | `#EEDDDE` | The one line on maroon (12.3:1) |
| `--red` | `#A8493F`, field `radial-gradient(120% 90% at 85% 8%, #B5574B, #A8493F 45%, #97392F)` | The cover field. White on it: 4.7 to 7.1:1 |
| `--white` | `#FFFFFF` | The magazine's pages: Sommario, Eight layouts, Issue #01 |
| `--text` | `#141210` | Text on white (18.7:1) and on the table (9.2:1) |
| `--sub` | `#5A5552` | Captions, the English under each chapter (7.4:1 on white) |
| `--ghost` | `#CCCCCC` | The vertical masthead on the contents page (decorative, the issue's own grey) |
| `--table` | `#B9B6B1` | The last field and the status line; caption `#3B3734` on it (5.8:1) |

**Header** (the shared file bar, colours only): `--paper:#D4D4DE` (also the browser bar), `--ink:#1F1517` (12.1:1), `--mk:#5C5860` (4.7:1), `--line:#B4B4BE`, `--bar:rgba(212,212,222,.88)`. The haze bar reads on every field below it.

No other colours. Pictures keep theirs.

## Fonts

| Family | Google Fonts name | File | Weights | For |
| --- | --- | --- | --- | --- |
| Jost (OFL) | `Jost` | `fonts/jost.woff2`, variable, Latin, 26.6 KB | 400–800, roman | The magazine's voice: H1 masthead (700), H2 (700), punch line (700), contents (600), status line (500/600). The open stand-in for the Futura Bold of the cover and headlines |
| Inria Serif (OFL) | `Inria Serif` | `fonts/inria-serif.woff2`, 23.3 KB | 400 | The reading voice: the intro line (the Readymag page's own font), body text |
| Inria Serif (OFL) | `Inria Serif` | `fonts/inria-serif-italic.woff2`, 24.4 KB | 400 italic | Captions, the English chapter titles |

74 KB in all. Licences in `fonts/ofl.txt`. Metric-matched fallbacks: `"Jost fallback"` on Arial (size-adjust 102.59%, ascent 104.3%, descent 36.55%), `"Inria Serif fallback"` on Times New Roman (115.57%, 84.45%, 19.3%).

## Type scale

| Element | Font | Size | Line height | Tracking | Case |
| --- | --- | --- | --- | --- | --- |
| H1 (vertical masthead) | Jost 700 | `min(calc((100svh - 49.4px) * .19), 24vw, 270px)` | .74 | .01em | uppercase |
| H2 | Jost 700 | `clamp(40px, 5.4vw, 96px)` | 1 | −.012em | as written; SOMMARIO uppercase, +.02em |
| Punch line | Jost 700, white | `clamp(46px, 10.4vw, 166px)`, max 8.2em, balanced | .94 | −.018em | as written |
| Intro line (blockquote) | Inria Serif 400, blush | `clamp(20px, 1.6vw, 27px)`, measure 34em, centred, balanced | 1.42 | 0 | |
| Body | Inria Serif 400 | `clamp(18px, 1.45vw, 23px)`, max 30em | 1.5 | 0 | |
| Contents: chapter and page | Jost 600 | `clamp(26px, 3.8vw, 64px)`; phones `6.2vw` | 1.1 | −.008em | as written |
| Contents: English | Inria Serif italic | `clamp(16px, 1.3vw, 21px)`, max 34em | 1.4 | 0 | |
| Captions | Inria Serif italic | `clamp(14px, 1vw, 16px)`, max 40em | 1.45 | 0 | |
| Status line | Jost 500, names 600 | 12px | 1.6 | .14em | uppercase |

The longest words fit their columns at every width from 360 to 2560 (checked with the repo's own `words` test): "eternity." in the punch, "Meravigliosa" in the contents, "SOMMARIO".

## Layout

Every section is a grid: `[full] minmax(0,1fr) [main] min(1280px, 100% − 2g) [main] minmax(0,1fr) [full]`, `g = clamp(20px, 5vw, 96px)`. Fields run full bleed; text sits in `main`. Visible Markdown syntax is hidden (`.mk{display:none}`).

### Intro: the cover shot, then the breath

```
desktop                                         phone
┌──────────────────── bar ───────────────────┐  ┌──────── bar ────────┐
│ I │                                        │  │ I │  ┌───────────┐  │
│ D │      [cover.jpg, object-fit cover,     │  │ D │  │  front    │  │
│ R │       62% 42%; its left edge fades     │  │ R │  │  cover    │  │
│ A │       into the haze behind the name]   │  │ A │  │  52% 50%  │  │
│ U │                                        │  │ U │  └───────────┘  │
│ G │   haze #D4D4DE                         │  │ G │                 │
│ S │                                        │  │ S │   70svh tall    │
├────────────────────────────────────────────┤  ├─────────────────────┤
│                maroon, 100svh              │  │   maroon, 84svh     │
│     A magazine born from the wish to ...   │  │   the line, centred │
│     ... cross it every day.  (2 lines)     │  │   (4 lines)         │
└────────────────────────────────────────────┘  └─────────────────────┘
```

- `figure[data-m=cover]`: row 1, full, height `calc(100svh − 49.4px)` (min 520) on desktop, `max(480px, min(70svh, 154vw))` on phones. The image is masked `linear-gradient(90deg, transparent band×.5, #000 band+9vw)` (phones `band×.8 → band+12vw`), where `band = hx + h1×.74`: the city dissolves into haze where the name stands. Caption hidden.
- H1: row 1, over the figure, bottom left, `margin-left: clamp(14px, 3.4vw, 64px)`, `margin-bottom: clamp(20px, 5svh, 56px)`; `writing-mode: vertical-rl; transform: rotate(180deg)`: it reads upward, S at the foot, like the issue's own vertical masthead. Maroon on haze: 10.6:1.
- Blockquote: row 2, full, `min-height: max(100svh, 600px)`, the text centred in it. The maroon gradient is the header's background (not the blockquote's), so the line can fade in on its own.

### The cover: the red field

```
┌──────────────────────── red ─────────────────────────┐
│  The cover                                           │
│  Sguardi is Italian for glances. We designed ...     │
│  On the cover, under the name: Roma, una ...         │
│                                                      │
│  Rome, a fraction                                    │
│  of eternity.            (white, the cover's type)   │
│                                                      │
│                         The cover is red. The top of │
│                         an Ionic column ... #01.     │
└──────────────────────────────────────────────────────┘
```

Padding `clamp(96px, 12vw, 200px)`. Two half columns `a` and `b`; the last paragraph sits in `b`, right-aligned block, max 24em, where "#01" sits on the cover. Below 900 px: one column, everything left.

### Sommario: the contents page

```
┌──────── white ───────────────────────────────────────┐ ← red edge cuts the name
│ R │                                                  │
│ A │  SOMMARIO                                        │
│ U │  Issue #01 has five chapters.                    │
│ G │                                                  │
│ S │  Roma Cafona … 4                                 │
│   │  Tacky Rome: the last parade of the ...          │
│   │  Roma Nascosta … 13                              │
│   │  ...                                             │
└──────────────────────────────────────────────────────┘
```

- The section's `::before` is the issue's vertical masthead: `content: "Sguardi" / ""` (silent), Jost 700 caps at `--vm: clamp(150px, 21vw, 380px)` (phones `22vw`), `#CCCCCC`, reading upward, `z-index:-1`, anchored `bottom: clamp(48px, 6vw, 110px)`, so it runs up past the top and the red edge above cuts off its last letters (phones: `top: -1.5em`). The text column starts after it: first grid column `vm×.74 + g×.8`.
- The table: `thead` visually hidden (kept for screen readers). Each row is a flex line: chapter (`c0`), then `… page` (`c2`, the leader is `content:"…" / ""`), then the English (`c1`) forced onto its own line by `tr::after{flex-basis:100%}`. No rules, `clamp(20px, 2.2vw, 34px)` between rows: the magazine's own SOMMARIO page, at screen size.

### Eight layouts

White continues. H2 and first paragraph left (30em). `figure[data-m=grid]` centred at `min(100%, 1160px)`, caption under its first page (`margin-left: 3.1%`). The last paragraph (the type system) right-aligned block, 26em; left below 900 px.

### Issue #01: every page, sliding past

```
desktop, pinned for the length of the slide
┌───────────────────── white ──────────────────────┐
│                                                  │
│        ┌──────────────┬──────────────┬────...    │  ← issue-a | issue-b, one strip
│        │ 3 rows of    │ spreads      │           │    H tall, pinned at the
│        │ spreads      │              │           │    screen's middle, sliding ←
│        └──────────────┴──────────────┴────...    │
│                                                  │
└──────────────────────────────────────────────────┘
```

- `--H: clamp(280px, min(70svh − 60px, 48vw), 820px)` (570 px at 1440×900, 280 px on phones, 820 px at 2560×1440); `--W: H × 4.339` (the strip's ratio, 4096/944).
- With motion and scroll timelines: the two halves sit side by side in row 3 (issue-b offset by `W/2 − 1px`, a 1 px overlap so no seam), both `position: sticky` at `49.4px + (100svh − 49.4px − H) / 2`. Row 3 is `H + (W×.865 − 70vw + g) × .85` tall: the slide's length, about 0.85 px down per px across. The section's `padding-bottom` is `(100svh − 49.4px − H) / 2`, so the section's `contain` range ends exactly when the strip lets go.
- Both halves run `@keyframes pan` on the section's `view-timeline: --issue`, `animation-range: contain 0% contain 100%`, easing `cubic-bezier(.45,0,.55,1)` (Readymag's eased pan): from `translateX(30cqw − W×.056)` (the first page starts at 30% of the screen: the issue arrives from the right) to `translateX(100cqw − g − W×.921)` (the last page, the name running up it, stops at the right margin). The section is `container-type: inline-size; overflow-x: clip`.
- Without scroll timelines, or with reduced motion: the halves stack at the main column's width, one under the other. No sideways scroll anywhere.
- Captions hidden (the paragraph above narrates; the alt text stays on the images). `--sizes: "(min-width:900px) 100vw, 135vw"` on `figure[data-m^=issue]`.

### On the table

Warm grey field. H2 and paragraph in `main`. `figure[data-m=spreads]` full bleed, capped at 2100 px and centred (the master is 1758 wide), caption under it aligned to the main column. Then a 56 px rule, the closing line centred at 15 px, and the status line on the same grey in small spaced Jost caps.

## Image treatment

- Hero: masked left edge into the haze, no frame.
- Grid: as cropped (the eight pages with their own shadows, on white).
- Issue: the two halves form one strip; no frame, the white of the strip is the white of the page.
- Spreads: edge to edge, hard edges.
- No borders, radii or added shadows anywhere: the mock-ups carry their own.

## Motion

All inside `prefers-reduced-motion: no-preference`; the scroll-driven ones also inside `@supports (animation-timeline: view())`. Without either, everything is simply there.

| What | When | How |
| --- | --- | --- |
| The masthead rises | On load | `clip-path` from the S upward, .9 s, `cubic-bezier(.2,.7,.2,1)`, .15 s delay |
| The line appears | Band entry 35% to 90% | opacity 0 → 1, up .6em |
| The punch sweeps in | Entry 10% to 70% | `clip-path` wipe left to right, like a glance across the line |
| Contents rows | Each row's entry 0% to 55% | opacity and .6em rise |
| The grid is dealt | Entry 25% to cover 50% | `@property --deal` (number, initial 9) animates 0 → 8; eight mask layers, one per page (positions computed for the crop: 25.16% × 48.39% each), each fading in over a third of its slot, row by row. All eight are in by the time the grid is centred |
| The issue slides past | Pinned, the section's contain range | As above |

## Grain

On, tuned for paper: `opacity .07; mix-blend-mode: multiply`. It gives the maroon band the texture `02.png` had.

## Visible syntax

Hidden. This is a magazine: the `#`, `>`, `==`, `![alt](file)` and file names go. The alt text stays as the magazine's own captions (serif italic) under the grid and the spreads; it is hidden under the hero and the strip.

## Must-feel checks

1. **First screen, 1440×900:** the cover shot fills edge to edge under the bar; SGUARDI runs up the left edge in maroon, S at the foot, the city fading into haze behind it. No other words on the screen.
2. **One scroll down:** a full screen of maroon with one small pale serif sentence in the middle, two lines on desktop, and nothing else.
3. **The red field:** "Rome, a fraction / of eternity." on two lines in white Jost bold, wider than half the screen at 1440; everything in the field is white.
4. **Sommario:** a white page; the pale grey SGUARDI runs up its left edge and is cut off by the red edge above; five rows read "Name … page" in Jost, each with its English in serif italic on the line below. No rules, no table look.
5. **The grid** fills in page by page, row by row, as it rises; all eight pages are there once it is centred, and at once with reduced motion.
6. **The issue** pins in the middle of the screen and slides right to left as you scroll; it lets go when the last page, the one with the name running up it, reaches the right margin. No sideways scrollbar, ever. With reduced motion: two still halves, stacked.
7. **The end:** the warm grey table, the spreads edge to edge (centred on wider screens), the closing line centred under them, the status line in small spaced caps on the same grey.
8. **Phone, 390×844:** the vertical masthead sits beside the front cover, not over it; the maroon band starts on the first screen; the contents rows keep "… page" with the chapter or wrap it whole; no visible Markdown syntax anywhere.
