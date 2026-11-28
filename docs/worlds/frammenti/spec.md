# Frammenti: the world

**A dark room. A face assembles out of the black.**

The Readymag page was a documentary on pure black: a marble head breaking into rose dust, Bebas Neue capitals as title cards, quiet sans subtitles, long black pauses, collages floating like evidence. The new page keeps all of that and sharpens it with one idea that only this project can own: **type fragments the way the marble does.** The title's last word crumbles into shards; so does the punch line's "drift". And colour tells the story: marble white, then rose dust, then, once the face gets its skin, warm gold.

A working prototype of this spec, built with the repo's own renderer (read only) and the real media, is in `proto/`. Its stylesheet, `reference/world.css`, is the spec in code: every value below is in it, tested at 360, 390, 768, 1024, 1280, 1440, 1920 and 2560 px with no sideways scroll. Use it as the starting point, not a suggestion to reinterpret. Screens of it: `proof/`.

## 1. Tokens

| Token | Hex | Contrast on `#000` | Use |
| --- | --- | --- | --- |
| `--paper` | `#000000` | | Page, header background base, media backgrounds. Pure black, as on Readymag: the black backgrounds of the hero, turntable, remap, Act-One and model board must merge with it (measured: their corners are `#000000` to `#010101`) |
| `--ink` | `#EEEAE5` | 17.5:1 AAA | Marble white: body text, header ink |
| `#FFFFFF` | | 21:1 | Display type only: H1, H2 (until the face gets skin), the intro lines, the pull quote |
| `--stone` | `#A39D96` | 7.8:1 AAA | The second voice: intro blockquote, the machine's line ("The machines think they have."), captions, credits, the machine lane of the diagram |
| `--mk` | `#79726B` | 4.4:1 | Catalogue tags (file names under media), the status line, the header path, the closing hairline |
| `--line` | `#1E1C1A` | | Header bottom border |
| `--dust` | `#D9A09A` | 9.5:1 | Rose dust, from the hero's particles (`#936E6D`, hue 2°) lifted to read on black. The punch line, link hover, focus ring, the RaiPlay underline, the play button on hover |
| `--flesh` | `#E2C08F` | 12.2:1 | Warm gold, from the generated face's skin and hair. Every H2 from "The marble speaks" to the end |
| `--bar` | `rgba(0,0,0,.8)` | | Header background (with the frame's blur) |

Also map the frame's own names so nothing default leaks: `--red: var(--dust); --grey: var(--stone)`. Set `color-scheme: dark`. The base night theme can't win: the world layer sits above the base layer.

Header (the only shared thing): `--paper #000000`, `--ink #EEEAE5`, `--mk #79726B`, `--line #1E1C1A`, `--bar rgba(0,0,0,.8)`. Nothing else touches `.bar`.

## 2. Fonts

| Family | Google Fonts name | Licence | Weights | File (latin subset) | For |
| --- | --- | --- | --- | --- | --- |
| Bebas Neue | "Bebas Neue" | OFL | 400 | 13.8 KB | H1, H2, the punch line, the RaiPlay line |
| Inter | "Inter" (variable, `wght` 100 to 900) | OFL | 300 and 400 used | 48.3 KB | Everything else |
| JetBrains Mono | (the frame's, already loaded) | OFL | 400 | 0 KB extra | Catalogue tags, the logic diagram, the status line |

Total for the world: **62 KB**. The two files I downloaded from Google's latin subset are in `reference/fonts/`; self-host them in `content/work/frammenti/fonts/` with `ofl.txt` beside them, and add metric-matched fallbacks ("Bebas Neue fallback", "Inter fallback") the way `site/fonts/fonts.css` does. Lato goes: it was a placeholder on Readymag (its subtitle said so). Bebas and Inter are exactly what Readymag used.

Stacks: `--title: "Bebas Neue", "Bebas Neue fallback", Impact, "Arial Narrow", sans-serif` with `text-transform: uppercase` (Bebas is capitals by design; the transform keeps the fallback in character). `--text: "Inter", "Inter fallback", system-ui, sans-serif`.

## 3. Type scale

| Element | Family | Size | Line height | Tracking | Case, colour, alignment |
| --- | --- | --- | --- | --- | --- |
| H1 | Bebas 400 | `clamp(72px, 11vw, 230px)`; phone `min(23vw, 170px)` | .84 | .005em | Upper, `#fff`, left. `max-width: 3.95em` so it always breaks A FACE, / FROM / FRAGMENTS. (measured: "A FACE, FROM" is 4.12em, "FRAGMENTS." 3.84em) |
| H2 | Bebas 400 | `clamp(52px, 8.2vw, 156px)` | .86 | .004em | Upper, `#fff` then `--flesh`, centred (left in split rows and on phones), `text-wrap: balance`, margin-bottom .42em |
| H2 in Credits | Bebas 400 | `clamp(36px, 3.6vw, 60px)` | .86 | .004em | as above |
| Punch line | Bebas 400 | `clamp(60px, 13vw, 240px)`; phone `min(15.6vw, 120px)` | .86 | .006em | Upper, `--dust`, left-aligned block, centred on the page. `max-width: 5.7em` forces WORDS DRIFT. / GEOMETRY HOLDS. ("GEOMETRY HOLDS." is 5.57em, "WORDS DRIFT. GEOMETRY" 7.6em) |
| Intro lines (the two paragraphs after the hero) | Inter 300 | `clamp(28px, 3.9vw, 64px)` | 1.1 | -.025em | `#fff`, then `--stone` for the second; centred, max 16em |
| Intro blockquote | Inter 400 | `clamp(19px, 1.7vw, 26px)` | 1.42 | -.008em | `--stone`, centred (left on phones), max 31em |
| Pull quote (the blockquote in "The machine's Alexander") | Inter 300 | `clamp(28px, 3.4vw, 56px)` | 1.12 | -.025em | `#fff`, centred (left on phones), max 17em |
| Body, list items | Inter 400 | `clamp(18px, 1.42vw, 22px)` | 1.5 | -.006em | `--ink`, centred (left in split rows and on phones), max 33em, `text-wrap: pretty` |
| RaiPlay line (`On air`, the paragraph that is only a link) | Bebas 400 | `clamp(40px, 4.6vw, 84px)` | 1.02 | .006em | Upper, `--ink`, underline in `--dust`, .05em thick, offset .1em |
| Caption, alt text | Inter 400 | `clamp(14px, 1.05vw, 15.5px)` | 1.45 | 0 | `--stone` |
| Caption, file tag | JetBrains Mono 400 | 11px | 1.4 | .04em | `--mk`, above the alt |
| Credits list | Inter 400 | `clamp(15px, 1.1vw, 17px)` | 1.5 | | `--stone`, centred |
| Logic diagram | JetBrains Mono 400 | `clamp(11px, 1.12vw, 15px)` | 1.6 | | Us lane `--ink`, machine lane `--stone` |
| Status line | JetBrains Mono 400 | 11px | | | `--mk`, file name and link in `--stone`, centred |

## 4. Layout

**The scene grid.** `.page` loses its max width and padding. Every `.s` (the intro and each section) is a grid:

```
--g:    clamp(16px, 4vw, 64px)                      side gutter
--main: min(1040px, 100% - 2*--g)                   Readymag's 1,040 column
--wide: min(1280px, 100% - 2*--g)
--side: (--wide - --main) / 2
columns: [full] minmax(0,1fr) [wide] --side [main] --main [/main] --side [/wide] minmax(0,1fr) [/full]
```

Children sit in `main` by default. Don't use `minmax(0,120px)` style tracks for the wide margins: on phones they grow equally with `main` and squeeze it to 120 px (I hit this; the computed `--side` fixes it). Every section starts with `padding-top: clamp(120px, 17vw, 260px)` of black: the fade to black between scenes.

Split rows (`the-machine-s-alexander`, `on-air`): `[main a] --main*.42 [/a] --main*.065 [b] --main*.515 [/b /main]`. `the-mosaic-s-journey`: `[a] --wide*.30 [/a] --wide*.05 [b] --wide*.65 [/b]`, rows centred. Below 900 px all three collapse to one column (`a` and `b` = `main`).

### Intro: the title card

```
desktop (first screen, edge to edge)
┌──────────────────────────────────────────────────────┐
│ [bar]                                                │
│  ███████  ·:·.·  .  ·                                │
│ █ marble ██·:·:.·. ·   ·      A FACE,                │
│ █  head  ███·:·.:·.  ·        FROM                   │
│ █        ██·.:··. ·  .        FRAGMEN▒░·             │
│  ██████ fades to black        frammenti/hero.jpg     │
│                               Alexander's marble...  │
└──────────────────────────────────────────────────────┘
then, in black: the blockquote (centred, stone); a long pause;
"Nobody alive has seen Alexander the Great's face." (white, 300)
"The machines think they have." (stone)
```

- `figure[data-m="hero"]`: column `full`, row 1, height `calc(100svh - 45px)` (min 540px), no max. Image `object-fit: cover; object-position: 0% 36%`. The picture gets `mask: linear-gradient(#000 70%, transparent)`, so the bust sinks into the black at every width (without it, at 2560 px the image's bottom edge shows as a line).
- H1: same cell (column `full`, row 1), `z-index: 2`, `align-self: end`, `margin: 0 0 17svh 52vw`. It sits in the dust cloud, right of the head, as the Readymag title did.
- Hero caption: absolute, `left: 52vw; bottom: clamp(20px, 4svh, 40px)`, max `min(26em, 40vw)`: a credit line under the title, over pure black. Hidden on phones.
- Blockquote: row 2, margins `clamp(96px,12vw,180px)` above and `clamp(110px,15vw,220px)` below.
- The two lines follow as rows 3 and 4, gap .25em.
- **Phone (< 900px):** hero height `min(125vw, 68svh)`, `object-position: 12% 40%` (face and the start of the dust). H1 in row 2, column `main`, `margin-top: -.55em` so it overlaps the faded bottom of the image. Blockquote and lines left-aligned.

### What survives: the evidence board

```
          WHAT SURVIVES
   The documentary is about the Alexander Mosaic...
   It survives only in fragments...
      ┌·······································┐
      : [busts] [pages pages]                 :
      : [mosaic][lightbox]    sources.png     :
      └·······································┘
      frammenti/sources.png
      What we worked from: ...
```

Centred heading and lines. `figure[data-m="sources"]`: `width: min(100%, 780px)`, centred. Its own dot grid shows on black (the pinboard). 780 px is the compromise between Readymag's 1,040 and the 1,040 px master's sharpness on 2x screens; don't go wider.

### The machine's Alexander: text left, the Hollywood heads right, then the pivot

```
THE              ┌──┐┌─────┐
MACHINE'S        │  ││     │┌──┐
ALEXANDER        └──┘│ heads│  │      hollywood.png, col b, rows 1-4
ChatGPT helped...    └─────┘──┘
The images came...   caption
        The model knew the sculptor's name.        pull quote, centred
        Not Alexander's face.

   WORDS DRI▒░·.                                    punch, rose, full width
   GEOMETRY HOLDS.
```

- H2 and paragraphs in `a`, left-aligned. `figure[data-m="hollywood"]` in `b`, rows 1 to 4, top-aligned, margin 0.
- Blockquote in `main`, centred, `margin-top: clamp(80px, 9vw, 140px)`.
- Punch: column `full`, `justify-self: center`, `width: fit-content`, `margin-top: clamp(110px, 13vw, 200px)`. Phone: left, `margin-left: var(--g)`.

### The marble's Alexander: the photos become a turning model

```
         THE MARBLE'S ALEXANDER
   Truer, more detailed faces needed something fixed to stand on.
   I took charge of the 3D model every later generation was built on.
┌──────────────────────────────────────────────────────────────┐
│ [4 marble portraits]     ~~~~~~▷          ┌─────────┐        │  model.jpg, column wide
│                                           │turntable│        │  turntable.mp4 laid exactly
│                                           │ (loop)  │        │  over the still model
└──────────────────────────────────────────────────────────────┘
 frammenti/model.jpg                        frammenti/turntable.mp4
 Four marble portraits...                   The 3D model, turning...
   Shots of the model guided every face that followed.
[============ guided.jpg, full bleed, max 1720 ============]
[==== last row sinks into black ====[ face.jpg ]===========]
 frammenti/guided.jpg                [  rises  ]
 A grid of generated...              frammenti/face.jpg
```

- `figure[data-m="model"]`: column `wide`, row 4. Its caption `max-width: min(34em, 58%)` so it never runs under the turntable's caption.
- `figure[data-m="turntable"]`: **the Readymag move, made exact.** Same grid cell (column `wide`, row 4), `align-self: start`, `width: 24.03%`, `margin: calc(18.65% + <the figure top margin>) 0 0 68.8%`. Percent margins resolve against the cell width, so it tracks the board at every size. Measured: the still model in `model.jpg` is the turntable's frame 0 at the same scale (bust 373 px wide in both), so at the poster frame the swap is invisible and then it turns. Its caption lands under it, level with the board's caption.
- Then the paragraph. `figure[data-m="guided"]`: column `full`, `width: min(100%, 1720px)`, centred, `position: relative`, margin-bottom 0; picture masked `linear-gradient(#000 80%, transparent)` so the faded last row sinks into the black. Its caption is absolute (`top: 100%; left: var(--g)`, max `min(26em, 30vw)`) so it never pushes the face.
- `figure[data-m="face"]`: `width: clamp(220px, 25vw, 380px)`, centred, `margin-top: calc(-.105 * min(100vw, 1720px))` (about one row up into the faded wall), `z-index: 1`, a 1px ring `rgba(238,234,229,.1)` and a soft black shadow. The chosen face rises out of the wall of faces.
- **Phone:** the board full width, then the turntable on its own, `width: min(62vw, 340px)`, centred. Guided caption static, above the wall. Face `58vw`, `margin-top: -9vw`.

### The marble speaks: the face gets its colour

```
           THE MARBLE SPEAKS                     ← --flesh from here to the end
   I remapped the face onto the 3D model in Blender.
[================= remap.mp4, full bleed, max 1920 ==================]
[   bare marble head             same light            skinned head    ]
[......................... bottom 18% fades to black .................]
        frammenti/remap.mp4 · One 3D model under one moving light...
   That gave me a reliable base for video with RunwayML Act-One.
   [============ act-one.mp4 player, column wide ============]
```

- H2 colour `--flesh` for this section and every section after it (`[data-s="the-marble-speaks"] h2, [data-s="the-marble-speaks"] ~ .s h2`).
- `figure[data-m="remap"]`: column `full`, max 1920, centred; the video masked `linear-gradient(#000 82%, transparent)` (the shoulders sink into black; the mask is on the `video`, so the loop's pause tag, a sibling, stays visible). Caption centred. Phone: `aspect-ratio: 4/3; object-fit: cover` (crops only black sides, the heads grow by a third).
- `figure[data-m="act-one"]`: column `wide`; phone `full`. Caption centred (left on phones, padded by `--g`). No mask: it's a player and its controls must show.

### From the mosaic to the face

Centred H2 and line, then the Vimeo poster in column `wide` (phone `full`), caption centred. The poster is a dim mosaic with a vignette: it melts into the black.

Play button (all embeds): hide the `▶` glyph (`font-size: 0`), draw a circle `clamp(64px, 7vw, 104px)`, 1.5px white border, fill `rgba(0,0,0,.25)`, with a CSS triangle inside; on hover and focus, fill and border `--dust`. Readymag used a white circled play: same idea, sharper. The "Vimeo · loads on play" tag stays (the frame's mono tag).

### The mosaic's journey: text left, archive right

```
THE            ┌────────────────────────────┐
MOSAIC'S       │ ▓▓  b/w archive photo  ▓▓   │  vimeo-1095388475, col b
JOURNEY        │ ▓▓  (pillarboxed: the   ▓▓   │  black bars merge with the page
Alongside the  │ ▓▓   bars vanish)       ▓▓   │
face, we set…  └────────────────────────────┘
```

H2 in `a` row 1 (`align-self: end`), paragraph in `a` row 2, the embed in `b` rows 1 to 2. Rows centred. Phone: stacked, embed `full`. This is Readymag's "ricostruzione fotografica" split, kept.

### Us and the machine

Centred H2 and line. The `.code` block `justify-self: center` (phone: stretch), fences hidden, mono `clamp(11px, 1.12vw, 15px)/1.6`. The diagram reads as an edit decision list in the dark: us in marble, machines in stone.

### On air: the broadcast, then the way to watch it

```
┌──────────────┐   ON AIR
│ IL VOLTO DI  │   Il volto di Alessandro, on the restoration...
│ ALESSANDRO   │
│  (poster)    │   WATCH IL VOLTO DI
└──────────────┘   ALESSANDRO ON RAIPLAY.      ← Bebas, rose underline
frammenti/broadcast.jpg
The poster for...
```

Readymag's "Documentario" layout (poster left, heading and text right), moved to the end where the proof lands hardest. `figure` in `a` rows 1 to 3, H2 in `b` row 1 (left), paragraphs in `b`. The RaiPlay paragraph is targeted with `[data-s="on-air"] > p:has(> a:only-child)`. Phone: H2, poster, text, RaiPlay line.

### Credits and the end

Smaller H2, centred list in `--stone`. The `---` becomes a 56 × 1 px hairline in `--mk` (hide the text), `margin: clamp(72px, 8vw, 120px) 0 28px`, centred (left on phones). The closing line 14px `--stone`. Status line centred, 11px.

## 5. Image treatment

- **No frames, no boxes.** Everything floats on black. `img` and `video` backgrounds become `#000` (not the frame's `--line` placeholder). `figure.narrow` loses its 440px cap: the world sizes every figure by name.
- **Masks (fade to black):** hero picture (bottom 30%), guided picture (bottom 20%), remap video (bottom 18%). Nothing else.
- **Cutouts:** `sources.png` and `hollywood.png` stay transparent on black (`.cutout img { background: none }`).
- **The one framed thing** is `face.jpg` (olive backdrop): a 1px marble ring at 10% and a deep shadow, so it reads as a print laid on the wall.
- Sizes are chosen for sharpness on 2x screens: `sources` 780 max (1,040 master), `hollywood` in col b (about 536 at 1440; 699 master), `face` 380 max (640 master), `broadcast` 440 max in col a (840 master). Don't enlarge them.

## 6. The dust mask (the world's signature)

`dust.png` (in `reference/`, 1200 × 450, 19.7 KB, a two-colour PNG whose alpha is the shape: a solid left edge with a ragged front at about 16% of its width, then marble shards that get smaller and sparser to the right; made by `tools/dust.py`, seed 7). Copy it to `content/work/frammenti/dust.png`. It is not text and carries no picture, only a shape for `mask-image`.

H1: three mask layers (add, the default): lines 1 and 2 fully solid; line 3 solid up to `--solid`; then the dust, right-aligned, covering the rest of line 3.

```css
mask: linear-gradient(#000 0 0) 0 0 / 100% calc(100% - .84em) no-repeat,
      linear-gradient(#000 0 0) 0 100% / calc(var(--solid) + 1px) .84em no-repeat,
      url(dust.png) 100% 100% / calc(100% - var(--solid)) .84em no-repeat;   /* plus -webkit-mask */
@property --solid { syntax: "<percentage>"; inherits: false; initial-value: 64%; }
```

At rest `--solid: 64%`: FRAGME stays solid, NTS. crumbles. (`.84em` is the line height: one line.)

Punch line (`p.punch mark`, `display: block`): line 2 solid; line 1 solid to 40%, dust from there (`url(dust.png) 100% 0 / 60.5% 50%`). WORDS stays whole, DRIFT. breaks up, GEOMETRY HOLDS. holds.

Without mask support both simply render whole. Never apply the dust anywhere else: two uses make it a language, three make it a filter.

## 7. Motion

All of it inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion nothing moves and everything is at its resting state (the title still crumbles: that's the static design, not an animation). No script.

| What | When | How | Duration |
| --- | --- | --- | --- |
| The title gathers | On load | `@keyframes gather { from { --solid: 4% } to { --solid: 64% } }` on the H1: FRAGMENTS. starts as dust and solidifies left to right | 2s, `cubic-bezier(.2,.7,.2,1)`, delay .25s, `both` |
| The work lights up out of the black | Scroll | `@supports (animation-timeline: view())`: `picture`, `video`, `.embed` in every figure except the hero: opacity 0 → 1, `animation-timeline: view(); animation-range: entry 5% cover 35%`. On black, opacity is a fade up from black | Scroll-linked |
| The hero dims as you leave it | Scroll | Hero `picture`: opacity → .2, `animation-range: exit 10% exit 90%` | Scroll-linked |
| Loops | On screen | The frame's own behaviour (turntable, remap) | |

Static fallback (no `view()` support): everything at full opacity.

## 8. Grain

On, retuned: `#grain { opacity: .1; mix-blend-mode: multiply; }`. Multiply on black is black: the page stays `#000` edge to edge, and the grain only lives in the marble, the skin and the type, like film. (Normal blending at the night theme's .05 lifts the black to a speckled `#0B0B0B` and kills the Readymag void; I tried it.)

## 9. Visible syntax

Hidden. `.mk { display: none }`: no `#`, `##`, `>`, `==`, fences. The documentary voice has no room for markup. One trace stays, restyled: under each media, the file path as a museum catalogue tag (`frammenti/model.jpg`, mono 11px, `--mk`) above the alt text in Inter. Do it in CSS on the existing figcaption: `figcaption { order: 2; display: flex; flex-direction: column-reverse; }` puts the caption under the media and the bare path text node above the alt; the `![`, `](` and `)` spans are `.mk` and vanish.

## 10. Must-feel checks

I'll look for these in the builder's screenshots.

1. **The first screen is black edge to edge** (header included) with the marble head on the left breaking into rose dust, and A FACE, / FROM / FRAGMENTS. in huge white Bebas in the dust on the right. The last three characters of FRAGMENTS. crumble into shards; every word still reads at a glance. On a phone, the head fills the top two thirds and the title overlaps its faded bottom.
2. **No grey anywhere the page should be black.** Sampling the page between scenes, behind the remap heads and around the turntable gives `#000000`. No visible edge where a video or image meets the page.
3. **WORDS DRIFT. breaks up, GEOMETRY HOLDS. stands,** in rose, two lines, as wide as the page allows. WORDS is fully solid.
4. **The still model turns.** In "The marble's Alexander", photos → white arrow → a model that rotates in place of the still, with no doubled bust at any width from 900 px up.
5. **The chosen face rises out of the wall:** the guided grid runs edge to edge (to 1720 px), its last row sinks into black, and face.jpg overlaps that row, centred.
6. **The headings turn gold when the face gets skin:** white up to "The marble's Alexander", `#E2C08F` from "The marble speaks" on. The remap is full bleed: two heads, one light, no frame.
7. **Long black pauses:** at 1440 px, at least 240 px of pure black above every section heading; never two images touching across a section break.
8. **Phones read like a page, not a scaled poster:** body at least 18px, no sideways scroll at 360px, every split row stacked in story order.

## 11. Notes for the builder

- `p:has(> a:only-child)` needs `:has()` (all current engines). Fallback: the RaiPlay line stays a body-size link.
- `text-wrap: balance / pretty` are progressive; nothing depends on them.
- The hero H1's 52vw offset assumes the bar is about 45 px tall (no WIP banner, which is gone now that three cases are real).
- Keep `alt` text exactly as written in `page.md`: it is the caption people see.
