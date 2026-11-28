# Philadelphia: the world

**The board, rebuilt for the web.** Philadelphia blue edge to edge; cream piped across it in a fat script; blue cards you only see by their shadow; a ribbon of cream cheese with a hand that reaches in from the edge; then the page turns white, like the board's other half, and the book's spreads lie on it in a pile.

The story the page tells, in order: the board (the answer, first) → the film → **invisible** (the problem, on blue cards that are themselves nearly invisible) → **seen, it sells** (the numbers, on the first white card) → **Philly d'autore** (the idea; the page turns white) → **give it a hand** (the character, in the spreads) → **off the page** (site and social) → **two names, one dish** (the exchange, as a logic graph) → the message.

`build/world.css` implements all of this and is the reference; this file is the reasoning and the numbers.

## Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#104098` | The page: Philadelphia blue, sampled from Readymag (`rgb(16,64,152)`) and the board (`#104097`). Browser bar colour |
| `--ink` | `#ffffff` | Header text and buttons |
| `--mk` | `#b4c4e8` | Header path (5.4:1 on the blue) |
| `--line` | `#2a55a6` | Header hairline |
| `--bar` | `rgba(16,64,152,.92)` | Header background: stays blue over the white sections too, a blue band like the brand's lid |
| `--blue` | `#104098` | Sections 1, 3, 4; the blue cards |
| `--deep` | `#033898` | The print blue: the film section (it is the film thumbnail's own blue), the last section, the status line |
| `--off` | `#f7f7f7` | The board's white half: the intro's right side, sections 5–7 |
| `#ffffff` | | The data card; the cream lettering's lit side |
| `--navy` | `#0c2c78` | Text on white and off-white (11.9:1) |
| `--note` | `#3c4f86` | Captions on off-white (7.4:1) |
| `--soft` | `#dce4f6` | Captions and status on the blues (7.5:1 on `--blue`) |
| `--bevel-hi` / `--bevel` | `#b7c3e0` / `#8798c6` | The cream's bevel: the ribbon's shading |
| `--drop` | `rgba(2,14,52,.55)` | Every soft drop shadow under cream type and cards |
| `--cream` | `linear-gradient(176deg,#fff 0 46%,#eef1f8 64%,#d3dbee 100%)` | Inside the cream lettering, repeated per line (`1lh`) |
| `--ink-blue` | `linear-gradient(176deg,#3a6ad0 0 30%,#1648b0 55%,#0c378f 100%)` | Inside blue lettering on white (like "Data e Insight") |

Contrast: white on `--blue` 9.5:1, on `--deep` 10.4:1; `--blue` headings on `--off` 8.9:1. Body text is AAA everywhere. No red, no green, no lime.

## Fonts (self-hosted, Latin subsets from the Google Fonts CSS API, 52 KB in all)

| File | Family (Google Fonts) | Weights | For |
| --- | --- | --- | --- |
| `fonts/oleo-script-700.woff2` (12.9 KB) | **Oleo Script**, OFL | 700 | Every heading, the punch line, the big numbers, the closing message, inline **bold** in "Philly d'autore". Replaces Readymag's baked title script (not recoverable, not open) |
| `fonts/nunito.woff2` (39.1 KB, variable) | **Nunito**, OFL | 400 body, 600 intro quote, 800 bold and the insight line | All text. Rounded terminals: the cream's softness in the text face. Replaces Inter, which read as a default |
| (frame) | JetBrains Mono | 400, 700 lane names | The logic graph only (it's already loaded for the header) |

Both have metric-matched fallbacks in `world.css` (Arial, size-adjusted) so the swap doesn't move the page. Licences: `fonts/ofl.txt`.

## Type scale

| Element | Font | Size | Line height | Tracking, case |
| --- | --- | --- | --- | --- |
| H1, large words ("invisible", "indispensable.") | Oleo 700 | `--S`: phone `clamp(46px,13.2vw,120px)`, 700+ `clamp(46px,11vw,120px)`, 1200+ `clamp(64px,calc((100vw - 2*var(--side) - var(--fw)) / 8.4),150px)` (sized to its column) | .98 | 0, as written |
| H1, small words ("From", "to") | Oleo 700 | `.62 × --S` | 1 | 0 |
| H2 | Oleo 700 | `clamp(46px,6.6vw,108px)`; the film's `clamp(46px,7vw,124px)` | 1 | 0 |
| Punch line | Oleo 700 | `clamp(30px,3.7vw,60px)`, max 16em | 1.06 | 0 |
| Numbers (data card) | Oleo 700 | `clamp(50px,min(14vw,6vw + 22px),112px)` (fits "+28%" in a quarter of the card) | 1 | -.01em |
| Closing message | Oleo 700 | `clamp(28px,3.4vw,56px)`, max 15em | 1.08 | 0 |
| Intro quote | Nunito 600 | phone `clamp(19px,2.4vw,24px)`; 1200+ `clamp(18px,1.32vw,25px)`, max 15em | 1.34 | 0 |
| Body, list | Nunito 400 | `clamp(18px,calc(1.1vw + 6px),24px)`, max 34em | 1.45 | 0 |
| Insight line (data card) | Nunito 800 | `clamp(20px,calc(1.3vw + 6px),30px)`, max 24em | 1.25 | 0 |
| Data labels | Nunito 400 | `clamp(16px,calc(.7vw + 7px),19px)` | 1.38 | 0 |
| Captions | Nunito 400 | `clamp(14px,.95vw,15px)` (13 px under the cover and the phones), max 40ch | 1.45 | 0 |
| Graph | JetBrains Mono | the SVG scales to `min(100% - 20px, 760px)`: 23 px text on desktop, about 12 px on a phone | | lane names 700 |

**No word breaks**: headings set `overflow-wrap:normal`, so a too-big word would overflow (and fail the check) instead of splitting. Longest words: "indispensable." is 6.02 em of Oleo (fits 328 px at 13.2vw on a 360 phone), "Invisible" 3.58 em, "d'autore" 3.5 em. Checked at 360, 390, 768, 1024, 1199, 1200, 1280, 1440, 1920 and 2560, with and without JavaScript.

## The cream (the one effect that carries the world)

Headings are white Oleo with `background:var(--cream)` clipped to the text, then three stacked `drop-shadow`s: `0 .024em 0 --bevel-hi`, `0 .05em 0 --bevel`, `0 .11em .09em --drop`. It reads as icing piped out of a bag, like the deck's titles and like the ribbon. On white, the same build in `--ink-blue` with a dark-blue bevel (`#08286a`). The punch line and closing message use the same bevel as `text-shadow` (cheaper, no gradient). The background gradient is declared twice (plain, then with `1lh`) so the text can never end up transparent with no fill; `forced-colors` drops it to plain text.

**"Invisible" is hollow**: in the H1 and as the problem's H2, the letters are filled with the page's own blue, with a white stroke (`-webkit-text-stroke:.05em`, `paint-order:stroke fill`, so the script's overlaps don't show). You read it by its outline and its shadow, like the cards.

## Layout

Sections run edge to edge on a 12-column grid, 80 px columns at most (content 1224 px), gutters `clamp(12px,1.7vw,24px)`, margins `--side: clamp(16px,5vw,96px)`. Section padding `clamp(64px,8vw,144px)`. Breakpoints: phone first, **700** (mid), **1200** (wide: the board side by side).

### 1 · The board (intro)

Wide (1200+): the section is `--h: clamp(560px,46vw,1180px)` tall; the cover is a column `--fw = --h × .8356` wide (the crop's ratio), full height, so its ribbon runs off the top and bottom. Columns: `side | H1 (1fr) | cover (--fw) | quote (.5fr) | side`. An off-white panel (`::before`) runs from the middle of the cover to the right edge. The crop has the board's blue at its left edge and its off-white at its right edge, so it seams into both halves: the ribbon is the border, as on the board.

```
┌────────────── blue ──────────────┬~~ribbon~~┬──── off-white ────┐
│                                  (  ┌─────┐  )                   │
│  From                            (  │Philly│ )  An academy brief:│
│     invisible   (hollow)          ) │d'aut.│(   get Philadelphia │
│  to                              (  │ ✍✍✍ │ )  onto street-food │
│  indispensable. (piped cream)     ) └─────┘ (   menus. …         │
│                                  (          )   caption, small   │
└──────────────────────────────────┴~~~~~~~~~~┴───────────────────┘
```

The H1 stacks as on the board: `**invisible**` and `**indispensable.**` are display blocks at full size, "From" and "to" at .62; "invisible" indented .42em, "indispensable." pulled -.06em. The quote is Nunito 600 navy, max 15em, vertically centred; the cover's caption sits at the bottom of the white column.

Phone and mid: blue band with the H1 → the cover full width (phone: 122 % wide, shifted -11 %, so the crop's outer corners fall off-screen; mid: 640 px, centred, on the split background) → off-white band with the quote and the caption. Blue top-left, white bottom-right, the book holding them together.

```
┌──── blue ────┐
│ From         │
│   invisible  │
│ to           │
│indispensable.│
├~~~~(ribbon)~~┤
│   ┌──────┐   │
│   │cover │   │
├~~~└──────┘~~~┤  off-white
│ An academy   │
│ brief: …     │
│ caption      │
└──────────────┘
```

### 2 · The case film

Section background `--deep`, the thumbnail's own blue, so the 16:9 frame has no visible edge: the white ring floats in the section. The play mark is a white triangle with the cream bevel, placed in the ring (`left:21.875%; top:37.5%`), scaling to 1.2 on hover. The Vimeo tag is a small Nunito pill. Wide: "The case film" (H2) is laid over the frame's empty right side (columns 6–12, centred), and hides once the player loads (`:has(.embed.playing)`). Phone: the H2 above, the frame full bleed.

```
┌──────────────── deep blue ─────────────────┐
│   ◯▶◡             The case film            │
│                          Vimeo · loads ⬭   │
│ The case film: … 81 seconds.               │
└────────────────────────────────────────────┘
```

### 3 · Invisible

A blue card on the blue page (`::before`, radius `clamp(18px,2vw,30px)`, shadow `0 40px 80px -24px rgba(2,14,52,.62), 0 12px 26px -8px rgba(2,14,52,.32)`), padded `--pad: clamp(16px,3vw,56px)` beyond the text. Inside: the hollow H2, three paragraphs, the punch line in cream. Wide: card and text in columns 1–8; the hand (`hand.png`, mirrored so the hand points at the text) in columns 9–12, 3vw over the card's edge, bleeding 6vw off the right of the screen. Phone/mid: the hand under the card, overlapping it by 40–72 px, reaching up at the punch line, 125 % (phone) or 110 % (mid) wide, off the right edge. Its caption is small, beside it.

```
 ┌───────────────────────── card ─┐
 │ Invisible  (hollow)            │  ✋〰〰〰〰〰
 │ In the shops, Philadelphia …   │ ✋  ∩∩∩∩ →(off screen)
 │ Costs are up. …                │   ╰─╯
 │ So Philadelphia passes for …   │
 │ If nobody sees it on the       │  caption
 │ plate, why pay more?  (cream)  │
 └────────────────────────────────┘
```

Every item in a carded section has an explicit grid row (the card is a grid item and would push unplaced text below it).

### 4 · Seen, it sells

The first white card, same shape and shadow, straight after the blue one (no top padding). Centred: the blue piped H2, the lead line, the four numbers (4 columns wide, 2 columns on phone and mid), each a big blue Oleo number over its Nunito label, then the insight line in Nunito 800 blue.

```
 ┌──────────────── white card ─────────────────┐
 │               Seen, it sells                │
 │        The numbers we built the case on:    │
 │   72%      78%       76%      +28%          │
 │  say …   are more …  link …   is what …     │
 │  People pay for Philadelphia when they know │
 │  it's there. On a street-food plate, …      │
 └─────────────────────────────────────────────┘
```

### 5 · Philly d'autore (the page turns white)

Off-white from here to section 7. Blue piped H2 left (columns 1–7), three paragraphs (columns 1–6; **d'autore** set inline in Oleo blue), the cheesecake spread right (columns 8–12, max 500 px, turned -3°), centred on the text block (rows `auto ×4, 1fr`).

### 6 · Give it a hand (the pile)

The spreads lie on the white like books on a table: each turned (`--r`: appetizer 3°, soups and salads -2°, craving 2.5°), its own soft shadow plus `drop-shadow(0 18px 24px rgba(12,44,120,.16))`. Wide: H2 and paragraph top left; appetizer top right (columns 7–12, 500 px max); soups and salads below left (columns 1–6, 700 px max) over it; craving below right, pulled up 7vw over the soups spread, on top. Captions under each, never covered. Phone: stacked full width, alternating turns, each pulled up 16–40 px onto the one before.

```
 Give it a hand              ┌─appetizer─┐
 In the book, the cream …    │ 〰✋🔺    │
                             └───────────┘ caption
 ┌──soups & salads──┐
 │   ╲    ✋↓ 🥗     │  ┌──craving──┐
 └──────────────────┘  │Craving…✋ │
 caption               └───────────┘ caption
```

### 7 · Off the page

Wide: H2 and the first paragraph left (columns 1–5/6); the website right (columns 6–12, 960 px max, straight, with a soft shadow), centred on rows 1–3. Below: the second paragraph left (columns 1–6), the three phone stories right (two columns each), turned -3°, 1.5°, -1°, the middle one dropped lower. Phone: stacked; the three phones in one row, their captions hidden (the paragraph before them says what they are).

### 8 · Two names, one dish

`--deep` again. Centred cream H2, the logic graph centred at `min(100% - 20px, 760px)` (it runs past the side margins on phones to stay legible), the paragraph, the closing message in cream Oleo, the `---` as a 72×12 px dash of piped cream, then the closing line small in `--soft`.

Graph skin: `--g-me #ffffff` (the cook), `--g-m #b9c8ee` (Philadelphia), `--g-lane #a3b5e3` (lane names, bold), `--g-w 1.6`, accents `--g-a0 #fdaa00` (the chip), `#ffffff`, `#7fd36b` (the salad), `#f2ebde` (whipped cheese), `#ff7a6b` (the tomato), `#8fc3ff`.

### Status line

`--deep`, a `#1d4aa6` hairline above, Nunito 13 px `--soft`, file name and links white.

## Image treatment

- Nothing is boxed or cropped into a frame except the cover (`object-fit:cover` on wide, to the board's height) and the film poster (16:9). Cut-outs float with their own shadows.
- The ribbon: mirrored (`scale:-1 1`), off the right edge, over the card's edge.
- Spreads: turned 2–3°, soft blue shadow, never wider than 500 px (700 px for soups and salads): the sources are small.
- Pictures drawn wider than the screen declare `--sizes`: `cover` `(min-width:1200px) 40vw, (min-width:700px) 640px, 122vw`; `hand` `(min-width:1200px) 42vw, (min-width:700px) 72vw, 125vw`.

## Motion (flat, quick; all CSS; nothing moves with reduced motion)

| What | When | How |
| --- | --- | --- |
| "indispensable." pipes out | On load, after 250 ms, 900 ms | `clip-path` inset from right to left, `cubic-bezier(.3,.8,.3,1)` |
| Every other H2 pipes out | Scroll: `view()`, entry 25 % → cover 30 % | Same clip-path wipe, scrubbed |
| The invisible card appears | Scroll: the section's timeline, entry 10 % → cover 40 % | Its shadow grows from nothing: the blue card becomes visible as you arrive |
| The hand reaches in | Scroll: entry 0 % → cover 45 % | From `translate:24% 8%; rotate:-6deg` to rest |
| The numbers pop | Scroll: entry 15 % → cover 30 % | `scale .55 → 1`, opacity .2 → 1 |
| Spreads drop onto the pile | Scroll: entry 0 % → cover 35 % | From 48 px higher, 7° more turned, 107 % |
| The play mark | Hover/focus | Scale 1.2, 180 ms, overshoot |
| The logic graph | In view | The frame's engine, re-skinned |

Static fallback: without `animation-timeline` support or with `prefers-reduced-motion: reduce`, everything is in its final state. No `world.js`.

## Grain and syntax

- **Grain on**, `opacity:.075; mix-blend-mode:soft-light`: it speckles blue and white alike, like the stipple on the ribbon and the cover.
- **Visible Markdown hidden**: no `#`, `>`, `==`, fences or `![](path)`. The alt text shows as a small Nunito caption under each picture (the story needs it); the `---` becomes the cream dash.

## Must-feel checks (for the review)

1. **The first screen is the board**: blue on the left, off-white on the right, and the only thing between them is the ribbon with the book on it. No seam is visible at the picture's left or right edge; the ribbon is cut by the header and by the bottom of the section, nowhere else.
2. **"invisible" is hollow and "indispensable." is piped cream**, stacked in four lines (From / invisible / to / indispensable.), and "indispensable." fills its column without touching the book.
3. **The film has no frame**: the white ring floats on the section's blue, the ▶ sits inside the ring, "The case film" in cream on the right (wide).
4. **The problem card is blue on blue**, visible only by its shadow, with the hollow "Invisible" on it; the hand comes in from the right edge, pointing at the text, over the card's edge.
5. **The numbers are the loudest text on the white card**: four big blue piped numbers in a row (two by two on a phone), "+28%" inside its quarter.
6. **The page turns white at "Philly d'autore"** and stays white for the book: the spreads lie turned, in a pile, overlapping, none covering a caption.
7. **Every heading is the piped script with its bevel and drop**, cream on blue, blue on white; there's no other display face on the page, and no word breaks across lines at any width.
8. **Nothing lime, no Readymag chrome, no visible Markdown**; the last section and the status line are the film's deep blue.
