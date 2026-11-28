# Yahoo becomes edible: the world spec

**The world:** Yahoo's own purple, as a fast food joint you walk up to by day and leave under a neon sign. The page opens on the street: a purple sky, the title in white, the store standing on its pavement. A white card with Yahoo's slanted "!" says what's wrong. Then dusk, and the second half is night: the menu as a board of packshots on their purple sweep, the takeaway rings blown up behind two bags, the sign flickering on over the table. Jost (the campaign's Futura-like voice) for what a pack or a sign would say; Inter (the Readymag page's own face) for what explains. One ornament: the logo's exclamation mark, bar and dot, at the logo's 22.5° slant.

`build/world.css` is this spec, built and checked (`proof/`). Copy `build/` into `content/work/yahoo/`.

## 1. Tokens

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#6001D2` | Yahoo's purple ("Grape Jelly"): the browser bar, the header, the intro, the problem section |
| `--ink` | `#FFFFFF` | Header text and buttons |
| `--mk` | `#D4C0FF` | Header path (5.3:1 on the bar) |
| `--line` | `#7A2FE6` | Header hairline |
| `--bar` | `rgba(96,1,210,.9)` | Header background: stays purple over the night half, like Yahoo's own top bar |
| `--grape` | `#6001D2` | Same as paper; the card's text, the "!" |
| `--violet` | `#7D2EFF` | The glow at the top of the sky; the card's heading (5.7:1 on white, large) |
| `--night` | `#130033` | Readymag's night: the menu, the takeaway, the after-dark section |
| `--deep` | `#0A001C` | The very end and the status line |
| `--sweep` | `#52299E` | The packshots' studio backdrop: tiles load on it |
| `--lilac` | `#E3D4FF` | Captions, the numbers' label, secondary lines (6.2:1 on grape, 14:1 on night) |
| `--teal` `--blue` `--orange` | `#66B9C6` `#4C51CE` `#E8973A` | The takeaway rings, sampled from the bag |
| `--fries` | `#FEB415` | The fries: the graph's menu lane, link hover (10.9:1 on night) |
| `--neon` / `--glow` | `#FFE8FB` / `#FF5FD2` | The sign: tube colour and glow (`--tube`, a four-layer text-shadow) |

The frame's `--red` maps to `--fries`, `--grey` to `--lilac`. `color-scheme:dark`. One palette, no night version (the page has its own night built in). `html` gets a two-stop background, purple above and `--deep` below, so a phone pulled past either end shows the right colour; `body` is transparent.

Contrast: white on grape 8.6:1 and on night 19.5:1 (body AAA throughout); grape on the white card 8.6:1 (AAA).

## 2. Fonts

| Family | File | Weights | Source | For |
| --- | --- | --- | --- | --- |
| **Jost** | `fonts/jost.woff2` (26.6 KB) | variable 100–900, roman; used at 600 and 700 | Google Fonts "Jost", OFL | H1, H2, punch line, the numbers, the label, the "packs talk" line, the closing line. Futura-like, like the board and the packs (Futura PT or Yahoo Sans on Readymag: both closed) |
| **Jost Italic** | `fonts/jost-italic.woff2` (30.7 KB) | variable 100–900, italic; used at 500 and 600 | same | The intro line and the big insight quote (the board's italic tagline); the H1's slanted "!" |
| **Inter** | `fonts/inter.woff2` (48.3 KB) | variable 100–900; used at 400, 500, 600, 700 | Google Fonts "Inter", OFL | Body, captions, graph labels, status line. The Readymag page's own text face |

Latin subsets as served by Google's CSS API (desktop user agent). Total 105.5 KB (budget 120). Licences in `fonts/ofl.txt`, each headed by its files.

## 3. Type scale

| Element | Face | Size | Line height | Tracking | Case, align |
| --- | --- | --- | --- | --- | --- |
| H1 | Jost 700 | `clamp(54px, 8vw, 146px)` | .92 | −.032em | Sentence, centred. One line from ≈ 700 px up; stops growing at 1822 px, where its 1640 px column stops. `::after{content:"!"}` in Jost Italic: the logo's ending, decoration only (the Markdown H1 has no "!") |
| Intro blockquote | Jost Italic 500 | `clamp(20px, calc(.9vw + 13px), 31px)` | 1.32 | −.005em | Centred, max 23em, white |
| H2 | Jost 700 | `clamp(42px, 6.6vw, 112px)` | .96 | −.026em | Sentence, centred, `text-wrap:balance` |
| H2 in the card | Jost 700 | `clamp(40px, 4.6vw, 76px)` | .96 | −.026em | Left, `--violet` |
| H2 "After dark" | Jost 600 | as H2 | .96 | −.01em | `--neon` with `--tube` glow |
| Punch line | Jost 700 | `clamp(40px, 7.2vw, 124px)` | 1 | −.03em | Centred, max 11.5em, white; the `==` hidden |
| Body | Inter 400 | `clamp(18px, calc(.5vw + 14px), 23px)` | 1.5 | −.011em | Centred, max 31em, `text-wrap:pretty`; left in the card (max 27em) |
| Insight quote | Jost Italic 600 | `clamp(27px, 4.1vw, 68px)` | 1.1 | −.018em | Centred, max 17em |
| Numbers (`strong`) | Jost 700 | `clamp(46px, 5.4vw, 88px)` | .95 | −.03em | Centred, `nowrap` ("Under 3 in 10" is the longest) |
| Numbers label | Jost 700 | `clamp(13px, calc(.25vw + 11px), 15px)` | 1.4 | .14em | UPPERCASE, `--lilac`, like the board's BACKGROUND / IDEA labels |
| "The packs talk like the web." | Jost 600 | `clamp(24px, 2.6vw, 40px)` | 1.15 | −.015em | Centred |
| Neon line ("The whole menu…") | Jost Italic 500 | `clamp(22px, 2.2vw, 34px)` | 1.25 | | Centred |
| Closing line ("For once…") | Jost 700 | `clamp(30px, 4.2vw, 70px)` | 1.05 | −.025em | Centred, max 13em, balanced |
| Captions | Inter 500 | 15 px (14 px in the phone menu grid) | 1.45 | −.005em | `--lilac` |
| Graph labels | Inter 600 / lane names Jost 700 +.12em | 16 units on the SVG grid | | | |
| Status line | Inter 400 | 12 px | 1.6 | | `#B9A6E8`, names and links white |

No word breaks: `overflow-wrap:normal; word-break:normal; hyphens:manual` on all text. Longest words fit their columns at 360 px: "becomes" at 54 px, "everything" at 42 px, "forgotten" at 40 px.

## 4. Layout

Every section is a grid: `[full] minmax(var(--g),1fr) [col] minmax(0,1240px) [full]`, `--g: clamp(18px, 5vw, 96px)`. Sections paint their own backgrounds edge to edge. Hooks: `[data-s=…]`, `figure[data-m=…]`.

### Intro: the street by day

```
desktop                                          phone
┌───────────── purple sky, violet glow ───────┐  ┌──────────────┐
│        Yahoo becomes edible!   (one line)   │  │    Yahoo     │
│     An academy brief: millions use …        │  │   becomes    │
│     (Jost italic, 3 lines)                  │  │   edible!    │
│   ┌──────────── storefront ─────────────┐   │  │  intro, 4 l. │
│   │  sky melts in (top 16% masked)      │   │  │┌────────────┐│
│   │  ALL yahoo! CAN EAT   ▰ tower "!"   │   │  ││ store, 5:4 ││
│   │  ● pavement, hard bottom edge       │   │  │└────────────┘│
└───┴─────────────────────────────────────┴───┘  └──────────────┘
```

- Column 1640 px. Padding-top `clamp(64px, 8.5vw, 150px)`. Background: a violet radial glow at the top centre over `#6001D2` → `#7321D7`.
- `storefront`: full bleed up to its own width (1440 px), centred; its top 16% masked to transparent so the photo's sky melts into the page. Above 1440 px the figure carries the street on: a flat sky band (top 79.6%, the photo's ground line) and a pavement band (`#C2ACC1 → #AB97A8 → #978692`, light from the left), with the picture's sides feathered 7% into them. Its bottom edge (the pavement) meets the next section hard. Below 600 px: cropped to 5:4 from the bottom centre, so the sign and tower fill the width. Caption hidden.
- At 1440 × 900 the first screen holds the title, the intro and the store's sign.

### Used, not seen: the card, the line, the numbers

```
desktop (card 1100 max, centred on grape)
┌──────────────────────────────────────────────┐
│    ▰▰                                        │
│   ▰▰      Used, not seen       (violet)      │
│  ▰▰       Yahoo is still part of …  (grape)  │
│           It’s not hated. It’s not loved.    │
│  ●                                           │
└──────────────────────────────────────────────┘
        It’s forgotten even
        as it’s being used.          (white, huge, fades in)

        IN OUR DECK, TWO NUMBERS MADE THE CASE.
     9 in 10                  Under 3 in 10
   ●●●●●●●●●○                ●●◐○○○○○○○
   Americans visit a …       users link the brand …

phone: card full width, a small "!" above the heading; the punch; the label; the two numbers stacked
```

- The section's own tracks: `[card-start] P [bang] BW [bgap] [text-start] … [mid] … [text-end] P [card-end]`, with `--cw: min(1100px, 100%)`, `P = clamp(28px,5vw,88px)`, `BW = clamp(120px,13vw,210px)`, gap `clamp(28px,4vw,72px)`; `mid` sits at the card's centre. Rows: padding row, h2, p, p, padding row (the card), then punch, label, numbers.
- The card is `::before` (white, radius `clamp(14px,1.6vw,24px)`, shadow `0 40px 90px rgba(19,0,51,.36)`).
- The "!": the bar is the section's `::after`, a grid item in the `bang` column as tall as the whole mark (aspect 189:300, from `02.svg`), painted in its top 62% by a `linear-gradient(112.5deg …)` band (the logo's 22.5°). The dot is the H2's `::after`, absolutely placed at the same left edge, `top: BW × 204/189`, diameter `BW × 96/189`. Both `#6001D2` with `drop-shadow(10px 16px 14px rgba(40,0,96,.26))`.
- The numbers: each paragraph is a flex column: `strong` first (order −2), then a row of ten dots (`::before`, order −1), then the sentence. The dots: a white-to-faint horizontal split at `--n × --d` (9, and 2.6 for "under 3"), masked by a repeating circle (`radius .34 × --d`). `--d: clamp(24px, 2.6vw, 40px)` (phone `clamp(24px, 7.4vw, 34px)`). Side by side split at `mid` on desktop; stacked under 900 px.
- Phone (< 900 px): `BW = clamp(64px,17vw,96px)`, the bar in its own row above the H2, left; the dot follows from the H2 with a negative top.

### Too much of everything: dusk

```
          Too much of everything
   Gen Z and Alpha live in constant
   digital overload, where every …      (Jost italic 600, big)
     Yahoo is one of those brands: …    (lilac)
     The name is the joke: …            (white, 600)
```

Background `#6001D2 → #4A039F (45%) → #24005A (78%) → #130033`. All centred. Text only: the breath between the card and the night.

### On the menu: the translation, then the board

```
desktop                                            phone
          On the menu                              On the menu
   A pop-up fast food joint …                      …
   ON YAHOO          ON THE MENU                   graph, full width
   news ───────────▶ Burger News
   finance ────────▶ a Finance Bowl                The packs talk …
   search ─────────▶ fries │ your top result       ┌────────────┐
   cookies ────────▶ Yahookies │ the only cookie   │ fries 5:4  │
     The packs talk like the web.                  └────────────┘
 ┌────────┐┌───────┐┌───────┐                      ┌────┐┌────┐
 │ fries  ││cookie ││burger │                      │ck 1:1│bg 1:1│
 │ (tall) │└───────┘└───────┘                      └────┘└────┘
 │        │ caption   caption                      ┌────┐┌────┐
 │        │┌───────┐┌───────┐                      │ng  ││sh  │
 │        ││nuggets││shake  │                      └────┘└────┘
 └────────┘└───────┘└───────┘
 caption    caption   caption
   The boxes carry the logo’s exclamation mark …
```

- Background `--night`. The graph: centred, `width:min(100%,600px)`. Re-skin: `--g-me:#fff`, `--g-m:var(--fries)`, `--g-lane:var(--lilac)`, `--g-w:1.9`, accents teal, orange, `#9A9EFF`, glow pink, fries, white. Labels Inter 600, lane names Jost 700 tracked. Fences hidden.
- The board, ≥ 760 px: columns `a` 450 / `b` 385 / `c` 385 max with `clamp(10px,1.2vw,18px)` gutters. Each figure is a subgrid of two rows (picture, caption), so captions line up. `fries` spans rows 5–8 (its picture covers three of them, `object-fit:cover`, `object-position:50% 40%`); `cookie` b5, `burger` c5, `nuggets` b7, `shake` c7. Pictures radius `clamp(10px,1vw,16px)` on `--sweep`.
- < 760 px: two columns, 10 px gutter; `fries` full width at 5:4, the other four 1:1 in pairs.

### To go: the rings

```
desktop                                      phone
            To go                            To go
  Takeaway gets the loud version …           …
   ((((((( rings, teal/blue/orange/purple )))))))
     ┌──────────┐      ┌──────────┐          ┌──────────┐ bag, −2°
     │   bag    │ −2.5°│ delivery │ +2°      └──────────┘
     └──────────┘      └──────────┘ (lower)   (caption pill)
   (caption pill)      (caption pill)         ┌──────────┐ delivery, +2°
  The food could also be ordered …            └──────────┘
```

- The rings are the section's `::before`: a grid item behind the figures' row (`margin: −clamp(48px,7vw,120px) 0`, max 1600 px wide, centred), `repeating-radial-gradient(circle, teal, blue, orange, grape)` in bands of `--rw: clamp(22px,3vw,50px)`, faded out by a radial mask (`closest-side`, solid to 55%).
- Desktop: columns `a`/`b` 440 px max with a `clamp(48px,8vw,150px)` gap; `bag` rotated −2.5°, `delivery` +2° and 24–64 px lower. Pictures radius `clamp(14px,1.6vw,24px)`, a `--night` ring of 6–10 px around them (so they sit *on* the rings), shadow below. Captions as night pills, centred.
- Phone: stacked, `min(100%,420px)`, rotations −2° / +2°.

### After dark: the sign

```
desktop                                          phone
            After dark   (neon, glowing)         After dark
 ░░░░░░░░ neon table, edges fade to night ░░░░   table, 4:3
      The whole menu, under its own neon sign.   The whole menu …
   ┌──────────┐                                  ┌──────────┐
   │billboard │  In the mock-up, the table …     │billboard │
   └──────────┘  (white frame, −2°)              └──────────┘
                                                 In the mock-up …
        For once, people would
        see Yahoo while they use it.             For once, …
                    !                                 !
   Academy project, AANT, BA in Art Direction.   Academy project …
```

- Background `--night → --deep`. `neon`: full bleed up to 1920 px, masked by `radial-gradient(62% 50% at 50% 48%, #000 58%, transparent)` so every edge fades into the night; caption hidden; 4:3 below 600 px. The italic line overlaps its bottom fade slightly.
- `billboard` (437 px master): a white frame (padding 8–12 px, radius 12–18 px) like the deck's cards; ≥ 900 px it sits in column `a` (520 max), right-aligned, rotated −2°, with its paragraph beside it in `b`.
- The `---` becomes a 30 px-wide white "!" (mask: the same 112.5° band plus a circle). Then the closing line, 15 px lilac.

### Status line

`--deep`, centred, Inter 12 px.

## 5. Image treatment

- No new images and no text added to any picture. The storefront is cropped below the Readymag heading and paragraph that were baked into it.
- Tiles keep their own purple sweep; pictures load on `--sweep`, never grey.
- Masks: storefront (top fade, side feather above 1440 px), neon (radial). No blend modes, no filters at rest.
- The bag and delivery tiles are tilted, like stickers.

## 6. Motion

Quick, flat, 2D. Everything sits inside `@media (prefers-reduced-motion:no-preference)`; the scroll-driven parts also inside `@supports (animation-timeline:view())`. Without either, the page is static and complete.

| What | When | How |
| --- | --- | --- |
| H1 pops | on load, .05 s | `pop` .62 s, `cubic-bezier(.3,1.5,.6,1)`: up from .25em, scale .92 → 1.02 → 1 |
| Intro line, storefront rise | on load, .28 s / .18 s | `rise` .5 s / .8 s, 36 px |
| The "!" bar drops in | scroll, `entry 20%` → `entry 100%` | `drop`: from −34% with a 5% overshoot and settle |
| The dot bounces in | scroll, `entry 30%` → `cover 40%` | `bounce`: scale 0 → 1.22 → .93 → 1 |
| The punch line surfaces | scroll, `entry 0%` → `cover 35%` | opacity .1 → 1: forgotten, then seen. Full by the time it reaches the lower third |
| The dots fill | scroll, `entry 50%` → `cover 45%` | `--n` (registered `<number>`) from 0 to 9 / 2.6 |
| Tiles pop | scroll, `entry 0%` → `entry 80%` (burger, shake `12%`→`95%`) | `tile`: from 44 px down at .86, overshoot to 1.02 |
| The rings spread | scroll, `cover 0%` → `cover 100%` | scale .72 → 1.18 |
| The sign flickers on | scroll, `entry 35%` → `cover 42%` | stepped `flicker`: off, on, off, on, dim, on (glow and colour together) |
| The table lights up | scroll, `entry 10%` → `cover 45%` | brightness .35 → 1 |
| The billboard pops | scroll, `entry 0%` → `entry 85%` | `tile` |
| Logic graph | in view (site/graph.js) | the frame's engine, re-skinned |

Scroll-driven motion is scrubbed by the reader's own scroll: nothing loops, nothing moves on its own, so no pause control is needed.

## 7. Grain and syntax

- Grain: on, tuned down: `opacity:.05; mix-blend-mode:soft-light`. It breaks up banding in the big purple gradients without dirtying the packshots.
- Visible Markdown syntax: hidden (`.mk`, fences). The `---` is restyled as the small "!". Captions are restyled as plain lilac Inter lines (only the alt text shows); hidden for the storefront and the neon table, whose paragraphs say it.

## 8. Must-feel checks

1. At 1440 × 900 the first screen is Yahoo purple edge to edge, the title on one line with a slanted "!", and the store's ALL yahoo! CAN EAT sign in view. No seam where the photo's sky meets the page.
2. The problem is a white rounded card with a big purple slanted "!" on its left, bar and dot apart with soft shadows, exactly the logo's slant. On a phone the "!" sits small above the heading.
3. "It’s forgotten even as it’s being used." is the largest line after the title, white on purple, and it surfaces from faint to solid as you scroll to it.
4. The numbers read as a picture: nine white dots of ten, then two and a bit.
5. The page turns to night at the menu, and stays night to the end. The menu is a tight board of rounded purple tiles, fries tall on the left, captions lined up under them.
6. The rings: teal, blue, orange and purple circles spreading behind two tilted bags, as loud as the bags themselves.
7. "After dark" glows like the sign in the photo below it, and the table brightens as it arrives. The page ends on a small white "!".
8. With reduced motion everything is in its final place (dots filled, line solid, sign on, graph drawn); without JavaScript it all reads.

## 9. Files

- `build/world.css` (published 19.9 KB, budget 20 KB): no `@import`, no header rules, no `url()` but the three fonts, no z-index, no filter or transform on `html` or `body`.
- `build/fonts/jost.woff2`, `jost-italic.woff2`, `inter.woff2`, `ofl.txt`.
- No `world.js`, no CSS images. No figure is drawn wider than the screen, so no `--sizes`.
