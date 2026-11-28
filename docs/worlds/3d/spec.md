# 3D: the world

**A black room of renders that tells you how they were made.** The Readymag page was a wall of fifty-two renders in the dark, packed edge to edge, without a word. The new page keeps the room, the tiles and the lime, and adds the one thing it lacked: a story. It is told in four words, in the order a render is built: **Grey. Colour. Light. Motion.** Each word, and the pictures under it, does what it says. "Grey." is grey. "Colour." arrives grey and turns red, and its tiles turn from grey to colour as they come in. "Light." and its tiles rise out of the black. "Motion." stretches as you scroll to it. Then the page ends on a marble face breaking into dust.

The reference build is in `build/` (drop it into `content/work/3d/`): `world.css`, `fonts/hubot-sans.woff2`, `fonts/ofl.txt`. No script, no CSS image. This spec says what the build does and why, so it can be checked and changed.

## Tokens

| Token | Value | Use | On `#000` |
| --- | --- | --- | --- |
| `--paper` | `#000000` | The room: page, header, every gutter. Readymag's `widget-background`, computed. The renders' black backgrounds melt into it | |
| `--ink` | `#FFFFFF` | Headings, the header's current file, links | 21:1 |
| `--mk` | `#8C8C8C` | Header path, status line | 6.3:1 (5.2:1 on the bar over a white tile) |
| `--line` | `#1F1F1F` | Header rule, the rule above the closing line | |
| `--bar` | `rgba(0,0,0,.9)` | Header. .9, not .8: over the white box tiles the path stays above 5:1 | |
| `--text` | `#E6E6E6` | Body text | 16.8:1, AAA |
| `--clay` | `#B3B3B3` | The clay renders' lit faces (`05.png`): the intro line, "Grey.", the closing line | 10.0:1, AAA |
| `--red` | `#EC3642` | The console's red keys (`04.png`): "Colour." only | 5.2:1 (large text) |
| `--lime` | `#7FFF00` | Readymag's menu and back-to-top colour on this page, sampled `127,255,0`. The punch line, link hover, selection, focus rings, the hover outline on tiles, the loop tag (black on lime) | 16.2:1 |

No other colours in the chrome. Red, blue and yellow live inside the renders.

## Fonts (93 KB, OFL, self-hosted)

| File | Family in CSS | What it is | For |
| --- | --- | --- | --- |
| `fonts/hubot-sans.woff2` (93.1 KB) | `Hubot Sans` | Hubot Sans by GitHub (Google Fonts family **"Hubot Sans"**), the Latin subset the Google Fonts CSS API serves, **unmodified**: one variable file, `wdth` 75 to 125, `wght` 200 to 900 | Everything: headings at 800 and 125% width (75% on phones), the punch line at 800 and 100%, body at 400 and 100%, captions at 500, the loop tag at 600 |

`fonts/ofl.txt` holds Hubot Sans's real OFL text (from `google/fonts/main/ofl/hubotsans/OFL.txt`), headed by the file name. Hubot Sans has a Reserved Font Name ("Hubot"), so the file must stay exactly as Google serves it: any subsetting or instancing would have to be renamed. Unmodified, one file gives the page its two voices (expanded and heavy to speak out loud, normal to read) and lets the headings go condensed on phones, where an expanded face can't fit "photographed." at a usable size.

Why this face: the only type on the Readymag page is inside the title render, a heavy condensed grotesque ("3D" behind the glass ring). Hubot Sans condensed at 800 is that letter on phones; expanded, it is a wide, engineered sans that sits well beside cubes, bricks and consoles. It is new to the site: Bebas Neue (three worlds), Inter (two), Lato, Garamond and Jost are taken.

A metric-matched fallback (`Hubot Sans fallback`: Arial at `size-adjust:103.58%`, ascent 105.23%, descent 30.89%, measured on Hubot Sans at wdth 100, wght 400, the method of `scripts/fonts.py`) and the preload keep the layout still while the font loads: layout shift measured 0 at 1440 and 390.

Readymag's own fonts (Inter, Bebas Neue, Lato, VT323, JetBrains Mono, Montserrat, Inria Serif) were loaded site-wide and never used on this page, so nothing is carried over.

## Type scale

`--pad` = `clamp(16px, 9.17vw - 12px, 200px)` (120 px at 1440, Readymag's margin; 24 px at 390). `--w` = the content width, `100vw - 2 × --side`, where `--side` = `max(--pad, (100vw - 1760px) / 2)`.

| Element | Size | Width, weight | Line height | Tracking | Notes |
| --- | --- | --- | --- | --- | --- |
| H1 "Nothing here was photographed." | phones (<900) `calc((100vw - 2 × --pad) / 6.4)` (50 px at 360, 54 at 390); from 900 `calc(--w / 10.3)` (117 px at 1440, 171 px at 2560) | 75% / 800 on phones; 125% / 800 from 900 | .92 | -.01em | Always two lines: NOTHING HERE WAS (6.23em condensed, 10.08em expanded) / PHOTOGRAPHED. White |
| H2 (one word each) | phones `clamp(56px, (100vw - 2 × --pad) / 4.6, 150px)` (69 px at 360); from 900 `calc(--w / 9.4)` (128 px at 1440, 187 px at 2560) | 125% / 800 | .9 | -.01em | MOTION. (4.39em) fits six of twelve columns at every width. Colour per section, below |
| Punch line | phones `calc((100vw - 2 × --pad) / 6.6)`; from 900 `calc(--w / 15.5)` (77 px at 1440) | 100% / 800 | .95 | -.01em | `--lime`, `text-wrap: balance`, max 7.4em: two lines on desktop ("If it works in / grey, it works."), three on phones. The `==` hidden |
| Intro line (blockquote) | `clamp(18px, .75vw + 12px, 28px)` | 100% / 400 | 1.4 | 0 | `--clay`, max 24em, columns 1 to 7 from 900 |
| Body | `clamp(17px, .5vw + 13px, 24px)` (20 px at 1440) | 100% / 400 | 1.45 | .003em | `--text`, max 26em, `text-wrap: pretty`. Paragraphs are tiles in the grid |
| Captions | 13 px | 100% / 500 | 1.35 | .005em | White on a solid black label, top left inside the tile, on hover or focus (desktop) |
| Loop tag | 12 px | 100% / 600 | 1 | 0 | Black on lime, bottom right |
| Closing line | 15 px | 100% / 400 | 1.5 | 0 | `--clay`, a `--line` rule above it |
| Status line | 13 px | 100% / 400 | 1.6 | 0 | `--mk`, file name and history link white |

**No split words** (360 to 2560): headings have `overflow-wrap: normal; hyphens: manual` and every size above is derived from the width of its longest line or word. Verified by a browser sweep at 26 widths from 360 to 2560, scrolling the whole page at each, with motion on and off: no split word, no sideways scroll, nothing under 13 px.

## Layout

Each section is a grid: **2 columns on phones, 12 from 900 px**, with `--gut` = `clamp(6px, 1.39vw, 28px)` between columns and rows (20 px at 1440, Readymag's gutter; 6 px on phones). Content width up to 1760 px, centred; side padding `--side`. Sections sit `--space` = `clamp(88px, 11vw, 200px)` apart; blocks inside a section `--block` = `clamp(40px, 5.5vw, 96px)`.

**Every figure is a tile.** It fills its cell, cropped with `object-fit: cover`, no frame, no radius, no shadow; the black gutter is the only line. Its size comes from `--ar` (default 16:9) or, for a tile that spans rows beside others, from the rows (`aspect-ratio: auto; align-self: stretch`). Paragraphs and headings sit inside the same grid, as tiles of text. Everything is placed by name (`figure[data-m=…]`, `h2 + p`, `figure[data-m=…] + p`).

### Intro: the title card

```
desktop 1440×900                               phone 390×844
┌──────────────────────────────────────────┐   ┌──────────────┐
│░░░░░░░ torus.mp4, full bleed ░░░░░░░░░░░░│   │ torus.mp4    │
│░░░░░░░ height fits the first screen ░░░░░│   │ 4:5, full    │
│░░░░░░░ (593 px here), cover, fades ░░░░░░│   │ bleed, fades │
│▒▒▒▒▒▒▒ to black over its last 26% ▒▒▒▒▒▒▒│   │▒▒▒▒▒▒▒▒▒▒▒▒▒▒│
│ NOTHING HERE WAS                         │   │ NOTHING HERE │ condensed
│ PHOTOGRAPHED.          (expanded, 117px) │   │ WAS / PHOTO… │ (two lines)
└──────────────────────────────────────────┘   │ > intro line │
  > Renders and loops… (cols 1–7, below)        └──────────────┘
```

- The loop is full bleed. From 900: `height: clamp(320px, 100svh - 49px - 1.84 × H1 - H1 margin - 16px, 56.25vw)`, so the loop and both lines of the H1 fill the first screen on any desktop; on tall screens it reaches 16:9 and stops. Phones 4:5, tablets (600 to 899) 1:1; the ring is centred in all three.
- Bottom 26% masked to transparent, so the loop melts into the page above the title. When the native controls show (reduced motion, no JavaScript) the mask goes, so the controls stay readable.
- H1 under the loop, white. Intro line below it, `--clay`.
- No caption on the hero.

### Grey.

```
desktop                                                    phone (2 cols)
┌────────────────────────────┬─┬────────────────────────┐   GREY.
│ GREY. (cols 1–6, --clay)   │ │ p: A grey render… (8–12)│   p
├───────────────────────────────────────┬───────────────┤   [gallery 16:9  ]
│ gallery 16:9 (1–8)                    │ cubes-viewport│   [visitor 16:9  ]
├───────────────────────────────────────┤ (9–12, rows   │   [cubes][grid  ]  two 9:16
│ visitor 16:9 (1–8)                    │  2–3, fills)  │   p: The console…
├───────────────────┬───────────────────┴───────────────┤   [dial ][faders]
│ p: The console…   │ grid-viewport 16:9 (5–12)         │   [cons.][keys  ]
│ (1–4, bottom)     │                                   │   If it works
├────────┬──────────┼───────────────────────────────────┤   in grey,
│clay-dial│clay-fad.│  If it works in                   │   it works.  (lime)
├────────┼──────────┤  grey, it works.  (lime, 7–12,    │
│clay-con.│clay-keys│   centred on the two rows)        │
└────────┴──────────┴───────────────────────────────────┘
```

From the heading down, one continuous bento: the grey museum, the grey visitor, the two viewport loops, the four clay tiles, with the text set inside the grid. The heading is `--clay`. The punch line is the only colour in the section, next to the four clay tiles: the last thing before the red.

### Colour.

```
desktop
┌──────────────────────────────┬───────────────────────────────┐
│                              │ console-stand 1:1 (7–12,      │
│ COLOUR. (1–6, bottom, red)   │ rows 1–2), on its red floor   │
│ p: Colour brings the brand…  │                               │
├──────────────┬───────────────┼───────────────┬───────────────┤
│ dial 1:1     │ faders 1:1    │ controls 1:1  │  (1–4, 5–8, 9–12)
└──────────────┴───────────────┴───────────────┘
  p: The two grey loops, rendered. (1–8)
┌───────────────────────────────────────┬──────────────┐
│ grid-render 16:9 (1–8)                │ cubes-render │ (9–12, fills)
└───────────────────────────────────────┴──────────────┘
  p: The box… (1–4, bottom) ┌────────────┬────────────┐
                            │ box-name   │ box-logo   │ 1:1 (5–8, 9–12)
┌───────────────────────────┴──┬─────────┴────────────┤
│ box-lid 16:9 (1–6)           │ box-sentence 16:9    │
└──────────────────────────────┴──────────────────────┘
  p: In WAYLAY, colour is the plot… (1–8)
┌──────────────┬───────────────┬───────────────┐
│ audience-grid│ audience-floor│ audience-close│ 1:1
└──────────────┴───────────────┴───────────────┘
```

Phones: heading, text, the console square full width, dial and faders side by side, controls 16:9; the two rendered loops side by side at 9:16 (the same pair as in Grey, now in colour); box name and logo side by side, lid and sentence 16:9; the audience grid and floor side by side, the close-up 16:9.

The heading is `--red`. Its tiles arrive grey and finish in full colour (Motion, below).

### Light.

```
desktop
  LIGHT. (1–6, white, soft glow)          p: Light decides where you look. (8–12)
┌──────────────────────────────────────────────────────────────┐
│ pit 16:9, full content width (1–12)                          │
└──────────────────────────────────────────────────────────────┘
  p: In the mosaic… ┌───────────────┬───────────────┐
  (1–4, bottom of   │ gap-1 16:9    │ gap-2 16:9    │
   the two rows)    ├───────────────┼───────────────┤
                    │ gap-3 16:9    │ gap-4 16:9    │
                    └───────────────┴───────────────┘
░░░░░░░░░░░ lives, full bleed, 2880:1548, alone on black ░░░░░░░░░░░
┌───────────────┬──────────────────────────────┐
│ audience-     │ theatre.mp4 1:1 (6–12)       │
│ orange 9:16   │                              │
│ (1–5, rows    ├──────────────────────────────┤
│  6–7)         │ p: In WAYLAY, one lamp… (7–11)│
└───────────────┘
```

Phones: the pit full bleed; the four gaps as 1:1 squares in a 2×2; the lives full bleed at 4:3; the orange audience and the lamp loop side by side at 9:16 (the loop's grid kept in view with `object-position: 50% 30%`), the WAYLAY line under them.

The heading is white with a glow (`text-shadow: 0 0 .32em rgba(255,255,255,.45)`). The section gets darker and emptier: the lives float with no tile edge.

### Motion.

```
desktop
                         MOTION. (centred; stretches)
                    A loop ends where it starts. (centred)
                 ┌──────────────────────────┐
                 │ sculpture 1:1 (4–9)      │
                 └──────────────────────────┘
┌──────────────────────────┐┌──────────────────────────┐
│ cross 1:1 (1–6)          ││ cross-soft 1:1 (7–12)    │
└──────────────────────────┘└──────────────────────────┘
     ┌──────────────────────────┐   ┌──────────────┐
     │ walker 1:1 (2–7)         │   │ bear (9–12), │
     └──────────────────────────┘   │ bottom       │
                                    └──────────────┘
           ┌────────────────────────────────┐
           │ marble 1:1 (3–10)              │
           └────────────────────────────────┘
             The marble is Alexander the Great, from Frammenti.
  ─────────────────────────────────────────────────────────
  Academy project, AANT, BA in Art Direction. index
```

Every tile here has a black background, so nothing shows a tile edge: objects alone in the dark, `--block` apart, as in Readymag's second half. Phones: sculpture full width, the two crosses side by side, walker and bear side by side, the marble full width.

## Image treatment

- Cropped to fill (`object-fit: cover`), no frames. Square crops of 4:3 and 16:9 masters keep the centre (the console, the crosses: their subjects are centred).
- The page and tile placeholder: `#000` for the hero and every tile in Light and Motion (their renders end in black), `#0B0B0B` elsewhere, `#500607` behind the red console.
- No cutouts, no blend modes. The renders are shown as rendered.

## Motion

Only the scroll position drives it, so it never runs on its own (no pause control needed); everything is CSS `animation-timeline: view()`, inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`. Without either, every element is simply in its final state.

| What | From → to | Range |
| --- | --- | --- |
| Every tile in Colour | `grayscale(1)` → `grayscale(0)` | `entry 10%` → `cover 50%`: full colour by the time the tile is centred |
| "Colour." | `--clay` → `--red` | `entry 20%` → `cover 45%` |
| Every tile in Light | `brightness(.1)` → `brightness(1)` | `entry 10%` → `cover 50%` |
| "Light." | `#2B2B2B`, no glow → white with its glow | `entry 20%` → `cover 45%` |
| "Motion." | `font-stretch: 75%` → `125%` | `entry 10%` → `cover 50%`. Only the width changes, so nothing below it moves |

Loops play while half on screen (the site's `media.js`), pausable by click or key; their tag is black on lime. Hover (desktop, `hover: hover`): a 2 px lime outline inside the tile (`outline-offset: -2px`) and its caption fades in at top left, 120 ms; like a selected object in a 3D viewport. Keyboard focus on a loop does the same.

## Grain

Off (`#grain{display:none}`). Nothing here was photographed, so no film grain; the renders carry their own noise.

## Visible syntax

Hidden: no `#`, `>`, `==`, `---` and no `![alt](file)` lines. Readymag's page had no text at all; the world's voice is the tile, not the Markdown. The alt text stays on every picture and shows as the hover label.

## Must-feel checks

1. **First screen, 1440×900:** the glass ring turns edge to edge under the header and fades into black; "Nothing here was / photographed." sits under it in white, expanded and heavy, both lines on screen. On a 390 phone: the ring at 4:5, the title condensed on two lines and the intro line, all above the fold.
2. **Tiles, not pictures:** every image is flush with its neighbours, separated only by the black gutter (20 px at 1440, 6 px on phones). No frames, no rounded corners, no caption lines under tiles. Paragraphs sit inside the grid like tiles.
3. **Each word does what it says:** "Grey." is grey. "Colour." comes in grey and turns red, and its tiles turn from grey to full colour by the time they are centred. "Light." and its tiles rise out of the black. "Motion." stretches from condensed to expanded as it scrolls in. With reduced motion, all four are finished and still.
4. **One lime moment in the type:** "If it works in grey, it works." in lime beside the four clay tiles, right before the red console. No other lime type on the page.
5. **Dense, then empty:** Grey and Colour are packed bento; from Light on, the lives, the crosses, the walker, the bear and the marble float on black with no visible tile edge.
6. **Hover a tile (desktop):** a 2 px lime outline inside it and its caption on a black label at top left.
7. **No grain, no split word, no sideways scroll** at any width from 360 to 2560.
8. **The last picture** is the marble breaking into red dust, followed by one line naming Frammenti and the closing line.

## Proof (in `proof/`)

`page.md` rendered with the repo's own `parse` and `renderBlocks(…, { world: true })` (imported read-only), in `site/template.html` with `site/style.css` (plus `fonts/fonts.css`, as the build writes it) first and `world.css` wrapped in `@layer world{}` by `lib/world.mjs`; served on port 8744; checked in the host's Chromium 1.64.1. Mock media are links to the archive masters (`tools/mockmedia.py`), so pictures are full-resolution PNGs under `.jpg` names; the real encodes will look the same, lighter.

- Viewport screenshots while scrolling: `desk-1440-*`, `desk-2560-*`, `phone-390-*`, `phone-360-*`; reduced motion `rm-desk-1440-*`, `rm-phone-390-*`; JavaScript off `nojs-desk-1440-*`, `nojs-phone-390-*`; mid-scroll states and hover `moment-*` (Colour arriving grey, Light rising, Motion stretching, a tile on hover).
- Widths 360 to 2560 (26 steps), scrolling the whole page at each, motion on and off: no split word, no sideways scroll, nothing under 13 px.
- `lib/world.mjs` `worldProblems`: none. Published `world.css` 12.8 KB (budget 20 KB). Font 93.1 KB (budget 120 KB). z-index at most 2. No filter or transform on `html` or `body`. No request to another site.
- Layout shift on load: 0 at 1440 and at 390.
