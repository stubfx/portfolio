# Roma Game Jam: the world

**A brand book that plays.** White paper, the wordmark alone on the cover with its two grainy shapes flying off the edges. Every piece of the identity is a rounded tile. Three chapters named after the three words of the mark, **roma, game, jam**, each set huge in lowercase with its m in its own colour, staggered like the lines of the wordmark. Then the tote's own line, **play all day / jam all night**, set as two tilted bands, turns the page from white to charcoal: the jam happens at night.

The reference build is `build/world.css` (fonts in `build/fonts/`, no script). It renders `page.md` as specified here; where this text and the CSS disagree, the CSS is what was checked.

## Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | The page (Readymag's pure white). Header background through `--bar` |
| `--ink` | `#1e1e1e` | All text on white (16.7:1), the header's text and buttons |
| `--mk` | `#6b6b6b` | Header breadcrumb, graph lane names (5.3:1) |
| `--line` | `#e4e4e4` | Header hairline, image placeholder on white |
| `--bar` | `rgba(255,255,255,.9)` | Header background |
| `--night` | `#1e1e1e` | The jam chapter and the status line: charcoal edge to edge |
| `--cream` | `#f8f4e6` | Text at night (15.1:1), the arch in the chapter chips |
| `--blue` | `#567abc` | The m of roma (4.3:1 on white: large type only), roma's chip |
| `--orange` | `#eb6840` | The m of game (3.2:1 on white: large type only), the jam-all-night band (white text on it, 3.2:1, large) |
| `--green` | `#69bfa6` | The m of jam, on charcoal only (7.6:1); the play-all-day band (ink on it, 7.6:1) |
| `--cap` / `--cap-n` | `#5c5c5c` / `#b5b5b5` | Captions on white (6.7:1) / at night (8.1:1) |

The header stays white all the way down (it is the shared frame). One palette, no night theme: the charcoal half is composition, not a theme switch.

## Fonts (OFL, self-hosted, Latin subsets from Google Fonts, 64.8 KB in all)

| File | Family (Google Fonts name) | Weight / width | For |
| --- | --- | --- | --- |
| `unbounded-800.woff2` (21.8 KB) | **Unbounded** | 800 | Chapter headings, the punch line. It is the identity's own lettering on the tote and the badges |
| `archivo-400.woff2` (14.7 KB) | **Archivo** | 400, width 100 | Body, captions, the intro line |
| `archivo-600.woff2` (13.8 KB) | **Archivo** | 600, width 100 | Leads, `**strong**` in text |
| `archivo-expanded-800.woff2` (14.5 KB) | **Archivo** (declared as "Archivo Expanded") | 800, width 125 | The H1 running head, the closing line. It is the speaker posts' capitals |

Licences in `fonts/ofl.txt`, each headed by its file names. The logic graph keeps the site's JetBrains Mono (its labels are fitted to the character grid).

## Type scale

| Element | Font | Size | Line height | Tracking | Case |
| --- | --- | --- | --- | --- | --- |
| H1 (running head) | Archivo Expanded 800 | `clamp(13px, calc(.3vw + 11px), 17px)` | 1.2 | .12em | upper |
| H2 (roma, game, jam) | Unbounded 800 | `clamp(56px, 24vw, 300px)` | .86 | -.02em | lower; `white-space:nowrap` |
| H2's m (`**m**`) | same, `display:inline-block` | | | | colour `--c` of the section |
| Lead (first p after each H2; the intro's three lines) | Archivo 600 | `clamp(25px, calc(2.2vw + 12px), 48px)` | 1.12 | -.018em | as written; `max-width:18em`, `text-wrap:balance` |
| Body | Archivo 400 | `clamp(18px, calc(.5vw + 14px), 23px)` | 1.5 | 0 | `max-width:30em`, `text-wrap:pretty` |
| Intro blockquote | Archivo 400 | `clamp(17px, calc(.55vw + 12px), 22px)` | 1.45 | 0 | `max-width:23em` |
| Punch line | Unbounded 800 | phone `clamp(30px, 9.2vw, 132px)`, from 900 px `clamp(64px, 7vw, 136px)` | 1.04 | -.02em | lower |
| Captions (alt only) | Archivo 400 | 14px | 1.45 | .005em | `--cap` |
| Closing line | Archivo Expanded 800 | 12px | 1.6 | .1em | upper, `--cap-n` |

**No word may break.** "game" (3.55em in Unbounded) is the widest heading word: at 24vw it is 307 px wide on a 360 px screen (328 px column), and the size stops at 300 px from 1250 px wide. Headings are `nowrap`; text has `overflow-wrap:normal; hyphens:manual`. The punch's longest band, "jam all night." with its offset and padding, is 8.9em: 30 px type fits 360 px. Checked at 360, 375, 390, 414, 600, 768, 899, 900, 1024, 1280, 1440, 1680, 1920 and 2560 px: no split word, no sideways scroll.

## Layout

Full-width sections, one grid each: 1 column on phones (5 in roma, 2 in game and jam), 12 columns from 900 px, gap `clamp(12px, 1.6vw, 28px)`. Content edge `--side: max(clamp(16px,5vw,96px), (100vw - 1320px) / 2)`: a 1320 px column, centred. Sections start `clamp(104px, 13vw, 220px)` apart. Bleeds go past `--side` with negative margins; every section clips sideways (`overflow-x:clip`).

### Intro: the cover

```
desktop 1440×900                                   phone 390×844
┌───────────────────────────────────────────┐      ┌──────────────────┐
│ ROMA GAME JAM              ▓▓ grainy arch ▓▓│      │ ROMA GAME JAM ▓▓▓│ arch, 68vw, 24°,
│                       ▓▓▓▓ (40vw, 24°, cut ▓│      │           ▓▓▓▓▓▓▓│ cut top + right
│        ┌─────────────┐  ▓▓  top + right)  ▓│      │  ┌────────────┐  │
│        │ the wordmark│                    ▓│      │  │  wordmark  │  │ the mark 86vw
│        │  (~40% wide)│                     │      │  │            │  │
│        └─────────────┘                     │      │  └────────────┘  │
│ ░░scribble░░                               │      │░░scribble░░      │ 58vw, -5°, cut left
│░░ (31vw, -5°,     The identity of a game   │      │ The identity of …│
│░  cut left)       jam in Rome. Three words…│      │                  │
└───────────────────────────────────────────┘      └──────────────────┘
```

- Rows: H1 (auto) / the wordmark (`minmax(100svh - 219px, auto)`, centred) / the blockquote (auto, bottom). `overflow:clip` on both axes, so the arch is cut exactly under the header.
- `wordmark.jpg` is the mark on a white 4:3 sheet (mark = 60% of the sheet width). It is drawn at 66vw (desktop) or 143vw (phone, centred with `margin-inline: calc((100% - 143vw) / 2)`), with `mix-blend-mode:multiply` so the sheet vanishes into the paper. Negative top and bottom margins (5vw / 6vw) eat the sheet's white bands. `--sizes:"(min-width:900px) 66vw, 143vw"`.
- `grain-arch.png`: grid rows 1–2, top right, `rotate:24deg` (Readymag's exact angle), desktop width 40vw with `margin: -17vw calc(-1 * var(--side) - 14.5vw) 0 0`; phone 68vw with `margin: -31vw calc(-1 * var(--side) - 23vw) 0 0`. It never touches the mark.
- `grain-scribble.png`: bottom left, `rotate:-5deg`, desktop 31vw (`margin-left: calc(-1 * var(--side) - 3vw)`, rows 2–3), phone 58vw (`margin-left: calc(-1 * var(--side) - 12vw)`, row 2, clear of the quote).
- H1 top left (columns 1–6), blockquote bottom right (columns 8–12; on phones full width).
- Then, a `--space` lower, the idea in three leads: "Roma. Game. Jam. Three words, and an m in each." and "The mark draws the m…" (columns 1–8), the logic graph (columns 2–12, up to 780 px wide), "Top to bottom, the mark loosens." right-aligned (columns 7–12).

### roma (blue): the arch

```
desktop                                          phone (5 columns)
   ▣ chip                                        ▣
        r o [m] a        ← indented 16%            r o [m] a   ← indented 6vw
The a of Roma is an arch,                        The a of Roma is an
built from pixels.                               arch, built from pixels.
On its own, the arch      [blue]                         [blue]
is the symbol. …    [orange]    [green]              [orng]  [grn]
              [charcoal]            [cream]       [char]          [crm]
┌─────────────────────────────┐                  On its own, the arch …
│▓▓▓ pattern, cut by the left │ In the pattern,  ┌───────────────────┐
│▓▓▓ edge, rounded on the right│ the mark sinks… │▓ pattern, cut left │
└─────────────────────────────┘                  └───────────────────┘
```

- The five arch tiles form a stepped Λ, one tile per step, like the arch itself: blue on top (grid area row 3, columns 7–8), orange and green below (5–6 and 9–10), charcoal and cream at the foot (3–4 and 11–12). Phones: the same Λ on a 5-column grid (columns 3; 2, 4; 1, 5). Square, radius `--r`.
- "On its own, the arch is the symbol…" sits in the empty triangle left of the Λ (rows 3–4, columns 1–5, `max-width:16em`); on phones under the Λ.
- `pattern.jpg`: row after the Λ, columns 1–8 plus a bleed of `var(--side) + 12vw` past the left edge (phones: `+ 40vw`), so the screen edge cuts its empty dark side; radius on the right corners only. Its paragraph beside it (columns 9–12, bottom-aligned), under it on phones.

### game (orange): the scribble and the rules

```
desktop                                          phone (2 columns)
▣                                                ▣
g a [m] e         ← flush left                   g a [m] e
The m of game is a scribble. It runs over …      The m of game is a …
The rules: a grid of 25 by 16, …                 The rules: …
┌ grid ──────────┐   ┌ clear space ───┐          ┌ grid ─────────────┐
└────────────────┘   └────────────────┘          └ clear space ──────┘
 caption              caption                    Five colours: …
Five colours: charcoal, cream, …                 [charcoal ][cream    ]
[charcoal][blue    ][orange  ][green   ]         [blue     ][blue/char]
[cream   ][blue/ch ][orng/ch ][grn/ch  ]         [orange   ][orng/char]
                                                 [green    ][grn/char ]
     ▬▬ play all day. ▬▬                              ▬ play all day. ▬
───────────▬▬ jam all night. ▬▬──── charcoal ──  ──────▬ jam all night. ▬─
```

- `grid.png` and `clear-space.png` side by side (columns 1–6, 7–12), bottom-aligned, captions visible. Stacked on phones. Cutouts: no radius, no placeholder.
- Eight ground tiles, square, radius `--r`, captions hidden (the paragraph says it). Desktop: one column per colour (neutral, blue, orange, green), its light ground on top, charcoal below. Phones: one row per colour, light then charcoal.
- **The punch line** is the hinge. Written `==**Play all day.** **Jam all night.**==` so each sentence is its own band. Lowercase Unbounded; first band green with ink text, second band orange with white text, offset right (.45em, 1.1em from 900 px), padding `.07em .28em .15em`; the paragraph is centred and `rotate:-5deg`. `margin-bottom:-.92em` and `z-index:2` pull it down across the top edge of the jam section, so the orange band straddles white and charcoal.

### jam (green): the night

```
desktop (charcoal from here to the status line)  phone
                               ▣                                ▣
                         j a [m]  ← indented right          j a [m]
The m of jam is the soft one. It closes …        The m of jam is the soft …
◀──────── badges, full bleed, no frame ────────▶ ◀── badges, full bleed ──▶
  Three roles, three colours. …                  Three roles, three …
[ jury post ]  [  pin  ]  [ mentor post ]        [jury post][mentor post]
                (a step lower)                   [ pin, 3:2, full width  ]
On the jury and mentor posts, …                  On the jury and mentor …
┌──────────── tote, black tile, 8–16 px from the edges ───────────┐
└──────────────────────────────────────────────────────────────────┘
ACADEMY PROJECT, AANT, BA IN ART DIRECTION. INDEX
```

- Section background `--night`, text `--cream`, top padding `--space + 1.2em` (room for the band), links hover green.
- `badges.jpg` runs edge to edge with no radius: its own ground is `#1e1e1e`, the page's, so the badges float with no frame.
- Posts and pin: one row of three 4:5 tiles (columns 1–4, 5–8, 9–12), the pin `object-fit:cover` and `clamp(40px,6vw,112px)` lower. Phones: the two posts side by side, the pin full width at 3:2 under them.
- `tote.jpg`: a big rounded black tile, `clamp(8px,1vw,16px)` from the screen edges (Readymag's 10 px), its caption back on the content edge.
- The status line is charcoal too, `--cap-n` with cream file name and link.

## Image treatment

- **Tiles:** every picture of the identity is a rounded tile, radius `--r: clamp(10px, 1.5vw, 24px)` (Readymag's 20 px on a 333 px tile). The tile masters are square with flat edges; the page rounds them.
- **No frame where the ground matches:** the badges (charcoal on charcoal), the wordmark (white sheet multiplied onto white).
- **Cutouts** (`grain-arch`, `grain-scribble`, `grid`, `clear-space`): no radius, no placeholder colour.
- **Bleeds:** the arch (top right), the scribble (left), the pattern (left), the badges (both sides), the tote (almost both sides). Nothing else leaves the column.
- **Captions:** the `![alt](file)` syntax and the file name are hidden; the alt text shows as a plain 14 px label under the picture for the grid, the clear space, the badges, the posts, the pin and the tote. Tiles, grain shapes, the wordmark and the pattern keep their captions only in their alt text (the paragraph next to them says the same).
- `--sizes` declared for every figure drawn at other than 100vw (wordmark, grain shapes, tiles, posts, pin, pattern), so phones don't load 2400 px files for 60 px tiles.

## Motion: flat, quick, punchy (2D)

| What | When | How | Length |
| --- | --- | --- | --- |
| Wordmark lands | page load | opacity 0 → 1, scale .94 → 1 | .5s, `cubic-bezier(.2,.9,.3,1.2)` |
| Arch and scribble land | page load, after .1s / .24s | from opacity 0, scale .45, 16° less rotation, overshoot | .75s, `cubic-bezier(.34,1.56,.64,1)` |
| Arch and scribble drift off | scrolling the first 100vh (`scroll(root)`) | arch to +5vw −12vh, 36°; scribble to −8vw +4vh, −14° | scrubbed |
| Each chapter's m | its heading rising from the bottom to the middle of the screen (`view()`, entry 40% → cover 48%) | scale .2 → 1.2 → .94 → 1, rising .25em | scrubbed |
| Tiles | entering (entry 0–80%) | opacity 0 → 1, scale .7 → 1.06 → 1 | scrubbed |
| Punch bands | entering (entry 0 → cover 35–42%) | green from −60vw, orange from +60vw | scrubbed |
| Posts and pin | entering (entry 0–70%) | rise from 12vh | scrubbed |
| Logic graph | in view (site engine) | arrows draw blue, orange, green in word order; each word and its m flash in that colour, then settle to ink | about 1.2 s |

Individual `scale`/`rotate`/`translate` properties, so load and scroll animations never fight. Scroll-driven parts sit inside `@supports (animation-timeline: view())`; everything sits inside `prefers-reduced-motion: no-preference`. With reduced motion nothing animates (checked: zero running animations, graph and tiles fully shown); without JavaScript the page reads whole (the graph is drawn finished).

## Grain and syntax

- **Grain:** on, but faint: `opacity:.035`, the base multiply. The white has to stay white; the identity's grain lives inside its own shapes.
- **Visible syntax:** hidden. The `##` becomes each chapter's **chip**: a rounded tile in the chapter's colour with the pixel arch in cream (CSS `clip-path` polygon, no image), `clamp(30px, 3.2vw, 54px)`, above the heading. Captions show the alt text only. `---` is hidden.

## Must-feel checks

1. At 1440×900 the first screen is white edge to edge with the colour wordmark centred at about 40% of the width, nothing over it; the grainy blue arch tilted 24° and cut by the top and right edges; the grainy orange scribble low on the left, cut by the left edge; the intro line bottom right. No other picture on screen.
2. The three chapter headings read **roma**, **game**, **jam** in heavy wide lowercase (Unbounded), at least two thirds of the column wide on desktop and nearly the full width on a 390 px phone, with the m in blue, orange and green; roma indented, game flush left, jam pushed right, like the lines of the wordmark. A chip with the pixel arch sits above each.
3. Every picture of the identity is a rounded tile (corner about 6% of a tile). The five arch tiles form a stepped Λ, one tile per step, on desktop and phone.
4. The pattern tile is cut by the left edge of the screen; the logo side of it is fully visible.
5. The punch line looks like the tote: "play all day." on a green band, "jam all night." on an orange band, both tilted the same way, and the white-to-charcoal edge runs through the orange band.
6. From the punch line down the page is charcoal `#1e1e1e` to the very bottom, status line included; the badges have no visible edge against it.
7. When the logic graph plays, its three arrows draw blue, then orange, then green, in the order roma, game, jam.
8. On a 360 px phone: no sideways scroll, no broken word, the eight colour tiles in two columns with one colour per row, the arch Λ intact, and the wordmark at about 86% of the width, clear of the arch and the scribble.
