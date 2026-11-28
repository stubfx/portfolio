# Pieux Établissements: the world

**The idea.** The page is built like the lockup. The lockup is a name in four lines, set flush right, a gap of 4 modules, then the arch. So the page has one vertical axis at its centre: everything left of it is set flush right against it, like the name; everything right of it starts from it, like the arch. Every lockup on the page hangs with its gap exactly on that axis. A faint gold hairline draws the axis down the whole page.

**The story.** Inside a dark nave, a door of light (the first screen). Who they are (paper). What they do, in three verbs (a gold altarpiece). The mark (paper, the manual). How it is drawn (ink). How small it goes, and who it stands beside (paper). The door (ink). The city, ending outside, under the sky (ink).

**The colour rule.** Ink is the nave. Gold is the light. Paper is the manual. Nothing else, except what the pictures bring.

`build/world.css` is the reference implementation of this spec, checked on the mock (see `proof/`). The builder can drop it in as is; this file says why each value is what it is.

## Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#15191d` | Page ground and browser bar: the identity's black. The nave bands (intro, one centre, on the door, out into Rome) |
| `--ink` | `#f2ede4` | The header's text (15.2:1 on the bar) |
| `--mk` | `#8d8880` | The header's grey path segments (5.0:1) |
| `--line` | `#2c3137` | The header's bottom hairline |
| `--bar` | `rgba(21,25,29,.86)` | The header's ground, over every band |
| `--nave` | `#15191d` | Same as `--paper`, named for the bands |
| `--sheet` | `#f5f1e8` | The manual's paper, a touch warmer than Readymag's white, toward travertine and the letterpress stock |
| `--gold` | `#ffd566` | The identity's gold, exact: the verbs' band, the hairlines, the gold words of the title |
| `--lit` | `#efe9df` | Text on the nave (14.6:1) |
| `--dim` | `#aaa59c` | Captions and the status line on the nave (7.2:1) |
| `--soot` | `#15191d` | Text on paper (15.7:1) and on gold (12.6:1) |
| `--ash` | `#4d5157` | Captions on paper (7.1:1) |
| `--umber` | `#4a3d18` | Captions on gold (7.6:1) |
| Intro line | `#d8d1c5` | The blockquote on the nave (11.7:1) |
| Axis | gold at 38% on the nave, `rgba(176,132,32,.45)` on paper, ink at 28% on gold | The hairline down the middle (decorative) |

The gold title words (`#ffd566` on `#15191d`) are 12.6:1. Every text pair is AAA.

## Fonts

| Family | Source | File | Weights | For |
| --- | --- | --- | --- | --- |
| **Source Sans 3** | Google Fonts "Source Sans 3" (Adobe, OFL) | `fonts/source-sans-3.woff2`, 20 KB | variable, wght 400 to 650 kept | The H1, the H2s, the punch line (600); captions and the status line (400). It is the open cousin of the wordmark's Myriad Pro Semibold: same widths line for line (`fontlab/cmp3.png`), so the headings read as the name |
| **EB Garamond** | Google Fonts "EB Garamond" (OFL) | `fonts/eb-garamond.woff2`, 19 KB | 400, static | Body text and the intro line. A French Renaissance face for a French institution of the fifteenth century: the history, beside the identity's sans |

Latin subsets (Basic Latin, Latin-1, curly quotes, dashes, ellipsis, euro), 38.5 KB in all. Licences in `fonts/ofl.txt`, each headed by its file name. Metric-matched fallbacks (Arial for Source Sans 3, Times New Roman for EB Garamond) are in the stylesheet, so the swap doesn't move the title's line breaks. No italics: the grammar has none.

## Type scale

`--pad: clamp(16px, 6vw, 160px)`, `--gap: clamp(16px, 2.4vw, 56px)`, `--colw: calc(50vw - var(--pad) - var(--gap) / 2)` (one half of the page, either side of the axis).

| Element | Below 900 px | From 900 px | Line height | Tracking | Case, colour |
| --- | --- | --- | --- | --- | --- |
| H1 (Source Sans 3 600) | `min(calc((100vw - 2 * var(--pad)) / 4.12), 120px)` | `min(calc(var(--colw) / 4.12), 240px)` | .92 | -.012em | Sentence case, `--lit`; the `**strong**` words in `--gold` |
| H1 measure | `max-width: 4.12em`, right-aligned | same | | | Always three lines: **Eighteen / doors, / one arch.** (3.70, 2.66, 3.88 em; "doors, one" is 4.43 em, so it can never share a line) |
| H2 (Source Sans 3 600) | `clamp(40px, 12.2vw, 64px)` | `min(calc(var(--colw) / 6.9), 128px)` | .96 | -.012em | Sentence case, right-aligned, flush against the axis |
| Punch (Source Sans 3 600) | `clamp(46px, 9vw, 164px)` | same | .92 | -.012em | Centred on the axis, `max-width: 6.6em`: always **Welcome / comes first.** |
| Body (EB Garamond 400) | `clamp(20px, calc(.5vw + 15px), 27px)` | same | 1.42 | 0 | `max-width: 30em`, left-aligned from the axis |
| Intro line (EB Garamond 400) | `clamp(21px, calc(.85vw + 13px), 32px)` | same | 1.3 | 0 | `max-width: 22em`, `#d8d1c5` |
| Captions (Source Sans 3 400) | `clamp(14px, calc(.18vw + 12.5px), 17px)` | same | 1.38 | .005em | `max-width: 44ch` |
| Closing line, status (Source Sans 3 400) | 15 px, 13 px | same | 1.5 | 0 | `--dim` |

**No word ever breaks.** Every text element sets `overflow-wrap: normal; hyphens: manual` (the base sheet's `break-word` is overridden). The sizes are derived from the longest word each one must hold: "risplendere," is 5.04 em, so the H2 divisor of 6.9 always leaves room; "comes first." is 4.81 em. Checked on the mock at 21 widths from 360 to 2560 (`tools/check.py`): no broken word, no word wider than its box, no sideways scroll.

## Layout

One grid for every band. Below 900 px a single column: `[full-start] var(--pad) [l-start r-start] 1fr [l-end r-end] var(--pad) [full-end]`. From 900 px two halves and the gap: `[full-start] var(--pad) [l-start] 1fr [l-end] var(--gap) [r-start] 1fr [r-end] var(--pad) [full-end]`. The axis is the middle of the gap, 50% of the viewport. Bands: `padding: clamp(96px, 11vw, 200px) 0`.

Defaults: `h2` in `l-start/l-end`, right-aligned; `p` in `r-start/r-end`. From 900 px the first paragraph after a heading sits in the heading's row, bottom-aligned, so its last line rests on the heading's last line (as the name rests on the arch's base). Captions start at the axis on desktop, and below the picture everywhere.

The gap fractions measured on the artwork: the lockup's gap centre is at **.6623** of its width (name ends at 391.4, arch starts at 427.4, of 618.1), the arch's left edge at **.6914**; the construction's gap at **.6311** (grid starts at **.6448**); the partners row's gap at **.2116**.

### Intro (nave): the lockup, made of the page

```
desktop                                          phone
| bar                                         |  | bar                    |
|              ·      ┊   ╭───────╮  ·        |  |        ·  ╭──────╮  ·  |
|              ·      ┊  ╭│ nave  │╮ ·        |  |        · ╭│ nave │╮ ·  |
|              ·      ┊  ││ in an │| ·        |  |        · ││      ││ ·  |
|  ────── Eighteen ───┊──││ arch  │|─·─────   |  |        · ││      ││ ·  |
|  ───────── doors, ──┊──││       │|─·─────   |  |   ─── Eighteen ───────  |
|  ────── one arch. ──┊──│╰───────╯│─·─────   |  |   ───────── doors, ───  |
|                     ┊  ╰─────────╯          |  |   ────── one arch. ───  |
|                     ┊  An academy brief: …   |  |  An academy brief: …    |
```

- `--aw` (the arch's width): `min(58vw, calc((100svh - 49px) * .31))` on phones, `min(27vw, calc((100svh - 320px) * .62))` from 900 px. The picture is `aspect-ratio: .62` (the mark's own outer proportion, 190 by 307), `object-fit: cover`, `object-position: 54% 50%` (the painting's door of light sits low in the arch), top corners `border-radius: 999px 999px 0 0` (a true semicircle at any width).
- Desktop: the figure in `r-start/r-end`, rows 1 to 2, `justify-self: start`, margin-left `.1 * --aw`, so its gold ring touches the gap's right edge. The H1 in `l-start/l-end`, row 2, `align-self: end`: the title's last baseline sits at the arch's base. The blockquote in the right column, row 3. The band is `min-height: calc(100svh - 49px)`.
- Phone: the arch top right (margin-right `.1 * --aw`, so the ring's edge lines up with the title's right edge), the title below it, flush right, the intro line below, left-aligned.
- **The ring:** `figure::before`, inset `-.1 * --aw` (one band of the mark out, its bands are a tenth of its width), 1.5 px solid `--gold`, same arch radius, opacity .9.
- **The verticals:** `figure::after`, from `-.32 * --aw` above to `-.13 * --aw` below on desktop (they stop above the intro line) and `-.42 * --aw` on phones (they run down through the title); five 1 px lines in gold at 55%, at 0, 8.33%, 50%, 91.67% and 100% of the ring's width (the ring's edges, the arch's edges, the centre), each a different length, as in Readymag's construction drawing.
- **The baselines:** `h1::before`, a repeating 1 px line in gold at 50% every .92em, at .77em (the baseline of Source Sans 3 at this line height), from the page's left edge (faded in over the first 22%) to past the ring on desktop (`right: calc(-1 * (var(--gap) + var(--aw) * 1.3))`) and to the page edge on phones.
- The nave's caption is hidden (`display: none`); its alt stays on the image.

### Since the fifteenth century (paper)

```
|            Since the ┊                          |
|            fifteenth ┊ The Pieux Établissements…|
|              century ┊ …and celebrate Mass.     |
|                      ┊ Today they look after…   |
|                      ┊ We designed one sign…    |
```

Three paragraphs in the right column. Phone: heading flush right, text below.

### Accogliere, risplendere, aiutare (gold): an altarpiece

```
|          Accogliere, ┊                               |
|         risplendere, ┊                               |
|              aiutare ┊ To welcome, to shine, to help…|
|                   ╭──┴──╮                             |
|           ╭───╮   │     │   ╭───╮                     |
|           │   │   │shine│   │   │                     |
|           │wel│   │     │   │hel│                     |
|           └───┘   └─────┘   └───┘                     |
|          caption  caption   caption                   |
|                 Welcome                               |
|              comes first.                             |
```

- From 600 px the band switches to its own columns, so the centre panel straddles the axis: `[l-start] 1fr [t1] var(--sw) [t1e] var(--tg) [t2] calc(var(--cw) / 2 - var(--gap) / 2) [l-end] var(--gap) [r-start] calc(var(--cw) / 2 - var(--gap) / 2) [t2e] var(--tg) [t3] var(--sw) [t3e] 1fr [r-end]` with `--cw: clamp(150px, 21vw, 400px)` (the masters are 399 px wide: never stretched further), `--sw: .8 * --cw`, `--tg: clamp(14px, 2vw, 40px)`.
- Panels: `aspect-ratio: 2/3`, `object-fit: cover`, an ink frame `calc(var(--cw) * .04)` thick (the mark's black band), arch top. The side panels start `.3 * --cw` lower, so all three bases are level: a triptych.
- Captions centred under each panel, `--umber`, `max-width: 30ch`.
- Punch: row 4, `l-start/r-end`, centred on the axis.
- Below 600 px: the panels stack, centred, `min(62vw, 340px)` wide (the centre one `min(72vw, 380px)`), each with its caption.

### The arch (paper): the lockup, its gap on the axis

```
|             The arch ┊ The mark is the shape of a way in…  |
|                      ┊                                     |
|  ░░░░░░░░░░░░░ Pieux ┊ ╭─────╮░░░                          |
|  ░░░░ Établissements ┊ │╭───╮│░░░    grid.png under        |
|  de la France à Rome ┊ ││ ▮ ││░░░    lockup.png, one cell  |
|  ░░░░░░ et à Lorette ┊ │└───┘│░░░                          |
|                      ┊ caption                             |
|                      ┊ The lockup is 66 modules wide…      |
|          [ letterpress, 1024 wide, centred ]               |
```

- `grid` and `lockup` share one cell (row 3): `width: var(--lw)` with `--lw: min(75.5%, 1300px)`, `margin-left: calc(50% - .6623 * var(--lw))`. At 75.5% of the content width the name half fits exactly left of the axis. The grid's caption is hidden; the lockup's caption starts at the arch's left edge (`padding-left: calc(.6914 * 100%)`).
- Phone: both full width, stacked in one cell.
- The letterpress: desktop `width: min(100%, 1024px)` centred (its master is 1024 px), `aspect-ratio: 16/9`, `object-position: 50% 42%`; phone full bleed, square.

### One centre (nave)

The construction (white lines, made for a dark ground) in row 2: `width: min(76%, 1236px)` (its master is 1236 px), `margin-left: calc(50% - .6311 * width)`. Caption from the grid's left edge. The paragraph beside the heading.

### Down to two centimetres (paper): real centimetres

```
|  Down to two ┊ The manual takes the lockup down…  |
|  centimetres ┊                                    |
|         Pieux ┊╭╮                                 |
|   …à Lorette  ┊└┘ The lockup at 5 cm wide.        |
|        Pieux  ┊╭╮                                 |
|               ┊└┘ At 4 cm.                         |
|          ...  ┊▯  At 3 cm.                         |
|           ..  ┊▯  At 2 cm, the smallest size…      |
|               ┊ Beside its partners it comes first… |
|     ...Pieux ▮┊ │ ◎  AMBASSADE  VILLA  INSTITUT     |
```

- The same `lockup.png` four times, sized in CSS centimetres: `width: 5cm`, `4cm`, `3cm`, `2cm` (189, 151, 113, 76 px), each `margin-left: calc(50% - .6623 * var(--w))`: four lockups shrinking down the axis. Targeted with `figure[data-m=lockup]:nth-of-type(1…4)`.
- Captions start at the arch's left edge (`margin-left: 69.14%`, `width: max-content`).
- Partners: `--pw: min(1080px, calc(50% / .7884))` (its master is 1080 px; the right part must fit right of the axis), `margin-left: calc(50% - .2116 * var(--pw))`.
- On phones the four sizes hang on the centre line the same way (5 cm fits any phone); the partners row runs full width.

### On the door (nave)

The heading and its line side by side (the line moved to row 1 on desktop), then the plate full bleed, `max-width: 1800px` centred (the master is 1630 px). Phone: the plate full bleed at 4:3. Caption from the axis.

### Out into Rome (nave)

```
| Out into Rome ┊ In the mock-ups, it goes inside…   |
| [ scaffolding, content width, max 1630 ]           |
|               ┊ The arch is also a frame…          |
| [ La lettre, 5:4 ]┊[ T-shirt, 5:4 ]                |
|      caption, right┊caption, left                  |
[ the palazzo front, edge to edge, native 2.64:1      ]
|               ┊ caption                            |
|               ┊ Academy project, AANT… index       |
```

- La lettre and the T-shirt either side of the axis, both 5:4, each at most 960 px, hugging the axis; La lettre's caption right-aligned to the axis, the T-shirt's from it.
- The palazzo front last, full bleed at its own 2.64:1 on desktop; on phones 4:3, `object-position: 52% 42%` (the banner stays in frame). The story ends outside, in daylight.
- The closing line and the status line start at the axis on desktop.

## Image treatment

- Arches: the nave and the three verbs only, `border-radius: 999px 999px 0 0`. No other shaped crops: the mock-ups are rectangles, as photographs.
- Ink frames on the triptych only. No shadows, no blend modes, no filters at rest.
- Transparent PNGs (`grid`, `lockup`, `construction`, `partners`) show the band through (`figure.cutout img { background: none }`). Placeholders while loading: `#22272d` on the nave, `#e4ded2` on paper.

## Motion

Snappy, short, and only where the story needs light.

| What | When | How | Reduced motion |
| --- | --- | --- | --- |
| The title's baselines draw | On load, 150 ms | `scaleX` 0 to 1 from the axis outward (`transform-origin: 100% 50%`), 750 ms, `cubic-bezier(.2,.75,.15,1)` | Static, drawn |
| The arch's verticals draw | On load, 300 ms | `scaleY` 0 to 1 from 45% height, 600 ms, same curve | Static |
| The nave lights up in its arch | On load, 350 ms | opacity 0 and `brightness(.2)` to 1, 1.3 s, `cubic-bezier(.3,.6,.2,1)` | Visible at once |
| The gold ring | On load, 650 ms | opacity 0 to .9, 500 ms | Visible |
| The verbs come up from the dark | Scroll, `animation-timeline: view()` | `brightness(.32) saturate(.55)` to none; welcome over `entry 15% → cover 45%`, shine `entry 30% → cover 52%`, help `entry 45% → cover 58%`: left, centre, right | Full brightness |
| The grid sweeps in, then the lockup settles on it | Scroll, `view()` | grid `clip-path: inset(0 100% 0 0)` to `inset(0)` over `entry 0% → cover 35%`; lockup opacity 0 to 1 over `entry 35% → cover 48%` | Both visible |

Scroll-driven rules sit inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`: browsers without them get the finished state. Checked: with reduced motion `document.getAnimations()` is empty, at load and after scrolling. No script.

## Grain, syntax, header

- **Grain:** on, `opacity: .05; mix-blend-mode: overlay`: a little tooth on the paper bands, a little air in the nave. Still with reduced motion (the frame does that).
- **Visible syntax:** hidden. `.page .mk, .page .hr { display: none }`; captions show the alt only (`figcaption { font-size: 0 }`, `.alt` restyled). A church's manual, not a README: the order is carried by the axis instead.
- **Header:** colours only, through the tokens above. It stays dark over every band.

## Must-feel checks

1. **The first screen is the lockup.** At 1440×900: ink edge to edge; left of centre, "Eighteen / doors, / one arch." in three lines, flush right, "one arch." in gold; right of centre, a tall arched window onto the painted nave with its door of light low in the arch, one gold hairline ring a band outside it; gold hairlines under every title line and through the arch. Within 1.5 s of load the lines draw out from the axis and the nave lights up.
2. **One axis.** The title ends and the arch's ring begins either side of the page's centre. A faint gold line runs down that centre through every band to the footer, hidden only behind pictures. Every heading ends at it; every paragraph, caption and the status line start at it.
3. **The bands alternate.** Ink, paper, gold, paper, ink, paper, ink, ink. The gold band is an altarpiece: three arched paintings in ink frames, the centre one (the door of light) bigger and straddling the axis, all three bases level; each comes up from dark as it scrolls in.
4. **Every lockup hangs on the axis.** The grid and lockup, the construction, the four sizes and the partners row: the gap between name and arch sits on the centre line, to the pixel.
5. **Real centimetres.** The four sizes are 189, 151, 113 and 76 px wide (5, 4, 3, 2 CSS cm), stacked down the axis, each captioned from its arch's edge.
6. **No word breaks.** At every width from 360 to 2560, no heading or paragraph splits a word, and the title is always the same three lines.
7. **The phone keeps the shape.** At 390: the arch top right, its ring's edge in line with the title's right edge; headings flush right, text flush left; the verbs stacked; nothing sideways.
8. **Ends in daylight.** The last picture is the palazzo front, edge to edge, sky at the top; then the closing line, from the axis.
