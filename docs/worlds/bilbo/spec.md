# Bilbo: the world

**The page is a night.** It opens in the dark with the title alone, the way you'd close your eyes to listen. The dream rises under it (the key visual). Then the page sinks through an upside-down bank of clouds into violet, and darkens chapter by chapter, until the app's screens glow in the dark and a phone plays the prototype. The page plays like an audiobook: each `##` is a numbered chapter, and a thin scrub bar along the bottom of the screen fills as you read.

The reference implementation is `build/world.css` (proved in `proof/`). This spec is what it does, and why; where they differ, the CSS wins.

## 1. Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#0c0719` | The night (top of the key visual). html/body background, browser bar |
| `--ink` | `#f3ecfb` | Header text; also `--lilac`, the display colour (the wordmark's lilac white) |
| `--mk` | `#9d8bb8` | Header path, status line (6.4:1 on the night) |
| `--line` | `#2b1d40` | Header hairline |
| `--bar` | `rgba(12,7,25,.82)` | Header background |
| `--violet` | `#7038a8` | Where the dream starts (top-left of the gradient; the Readymag value at that spot, darkened 1 step so white body text is AAA everywhere: 7.45:1) |
| body text | `#ffffff` | Paragraphs, h3 |
| `--soft` | `#ddd0ef` | Captions, the intro line, chapter labels (≥ 5.1:1 on the lightest violet) |
| `--cta` / `--cta-ink` | `#fc71ff` / `#24103a` | The app's "continue" button. Used once: the link to the prototype (7.4:1). Also link hover, selection, focus ring |
| `--rim` | `rgba(255,255,255,.8)` | Glass edges, 1.5 px |
| `--pink` / `--blue` | `#ffb6dc` / `#a3d5ff` | The crystals' bubbles: the punch line's gradient only |
| black | `#000000` | Bottom of the intro (the black pause), the end of the page, the status line |

**The page background** (on `.page`, two layers, sections transparent unless stated):

```
linear-gradient(90deg, rgba(10,4,20,0) 8%, rgba(10,4,20,.5) 100%)        light from the left
linear-gradient(180deg, #7038a8 0%, #7038a8 14%, #5b2d8b 38%, #3d1d60 58%, #24113a 70%, #0c0719 80%)   the night deepens
```

Stops are in % of the page's height, so the darkening follows reading progress at every width. The intro, the screens chapter and the last chapter paint their own night over it.

## 2. Fonts

**Lato** (Google Fonts family "Lato", OFL, by Łukasz Dziedzic), the app's own typeface: every screen, and the tagline "Where dreams become feelings." in Light Italic. Four Latin subsets, 88.7 KB in all:

| File | Weight / style | For |
| --- | --- | --- |
| `fonts/lato-300-italic.woff2` (17.7 KB) | 300 italic | What the story says aloud: H1, H2, the punch line |
| `fonts/lato-400.woff2` (23.6 KB) | 400 | Body, the intro line, the button |
| `fonts/lato-400-italic.woff2` (24.4 KB) | 400 italic | Captions, the Italian line under the punch |
| `fonts/lato-700.woff2` (23.0 KB) | 700 | h3, chapter labels |

Readymag's Inter labels are dropped: one family, used with range, is the product's voice. Stack: `"Lato","Helvetica Neue",Arial,sans-serif`.

## 3. Type scale

| Element | Size | Line height | Tracking | Case, colour, align |
| --- | --- | --- | --- | --- |
| H1 | `clamp(50px,10.4vw,188px)` | .94 | -.025em | Light Italic, `--lilac`, centred, `text-wrap:balance`. Always two lines: "Read with your / eyes closed." |
| H2 | `clamp(46px,7.2vw,128px)` | .98 | -.02em | Light Italic, `--lilac`, centred, balance (wrap for "Twenty-seven screens", so it never breaks after the hyphen). Margin-bottom .42em |
| Chapter label (`h2::before`) | 13px | 1 | .26em | Lato 700 caps, `--soft`, `"Chapter " counter(ch)`, 22px above the title |
| Punch line | `clamp(44px,7.4vw,140px)` | 1.02 | -.02em | Light Italic, centred, max 11.5em, gradient fill `--pink → #e6c6ff → --blue` (100deg) clipped to the text |
| Intro line (blockquote) | `clamp(17px,calc(.6vw + 10px),23px)` | 1.55 | 0 | Lato 400, `--soft`, centred, max 29em, balance |
| Body | `clamp(18px,calc(.9vw + 10px),24px)` | 1.55 | 0 | Lato 400, white, centred, max 31em, `text-wrap:pretty` |
| h3 | `clamp(19px,calc(1vw + 9px),24px)` | 1.2 | .005em | Lato 700, white |
| Card text (h3 + p) | `clamp(16px,calc(.4vw + 12px),19px)` | 1.5 | 0 | max 19em |
| Captions | 15px | 1.5 | .005em | Lato 400 italic, `--soft`, centred, max 34rem |
| Closing line | 14px | 1.5 | 0 | `--soft` |

**No word ever breaks.** Every text element gets `overflow-wrap:normal;word-break:normal;hyphens:manual` (the frame's `overflow-wrap:break-word/anywhere` is overridden). Sizes are set so the longest word fits its column from 360 to 2560 px: "Wireframes" in its 400 px side column is capped at 80px (4.7em = 376px); the H1 at 50px on 360 is 324px wide for "Read with your". Breaking at a hyphen is allowed ("sign-up" may break at 360).

## 4. Layout

Every section: `grid-template-columns:[full-start] minmax(var(--g),1fr) [col-start] minmax(0,1120px) [col-end] minmax(var(--g),1fr) [full-end]`, children in `col`, `--g: clamp(18px,5vw,96px)`, `padding-top: clamp(120px,15vw,240px)` (phones `clamp(96px,22vw,150px)`). The Markdown syntax is hidden (`.mk`, `.hr`); captions show only the alt (`figcaption{font-size:0}`, `.alt` restyled).

### Intro (header, data-s=intro): the dark, the title, the dream

Background: night, then black (`#0c0719` to 40%, `#000` at 100%). `padding-bottom: var(--dip)` (`clamp(56px,10vw,180px)`) of black: the pause.

```
desktop                                     phone (<600)
┌──────────────────────────────────────┐    ┌──────────────┐
│          Read with your              │    │ Read with    │
│           eyes closed.               │    │ your eyes    │
│   Bilbo, an audiobook app for a ...  │    │ closed.      │
│ ░░░░░ key visual, full bleed ░░░░░░░ │    │ intro line   │
│ ░ girl  Bilbo   [card][phone][card] ░│    │ ┌──────────┐ │
│ ░░░░░░░░ sea of clouds ░░░░░░░░░░░░░ │    │ │girl Bilbo│▌│  square crop
│ ████████████ black ██████████████████│    │ └──────────┘ │
└──────────────────────────────────────┘    └──────────────┘
```

- H1 row 1, blockquote row 2 (both `z-index:1`), key visual row 3, `grid-column:full`, `width:min(100%,2200px)`, `margin-top: calc(-1*clamp(0px,5vw,96px))` so its empty sky slides under the intro line. Its top 12% is masked from transparent (the image's top is the same night, so there is no seam). Above 2200px its left and right 8% fade too.
- Phones under 600: the key visual becomes a square, `object-fit:cover; object-position:6% 50%`: the girl, the wordmark, a corner of the glass cards. 600 to 899: the full image.
- The key visual's caption is hidden (its alt is on the image).

### Chapter 1, the market: down through the clouds

```
████ black (end of intro) ███████████████████████
░▒▓ clouds, upside down, full bleed, dense at top ▓▒░   reaches --dip up into the black
░░░▒▒▒        CHAPTER 1              ▒▒▒░░░
  ░░           The market            ░░
     We started from the market: ...
   ╭──────────── glass frame ────────────╮
   │  Spotify  storytel  audible         │
   │  ▌▌ ▌▌ ▌▌ ▌▌ ▌▌ ▌▌ ▌▌ ▌▌ ▌▌ ▌▌       │   market.png, white on transparent
   ╰─────────────────────────────────────╯
        caption, italic, centred
```

- Section background: `#000` fading to transparent over `clamp(220px,34vw,640px)` (a soft seam under the clouds).
- `clouds.png`: row 1, full bleed, `transform: rotate(180deg)` on the img (as Readymag), natural height (`--cl: 56.04vw`, never cropped: its own alpha must fade it out), `margin-top: calc(-1*var(--dip))`, `margin-bottom: calc(-.38*var(--cl))` so the title comes out under the thick of it; picture masked transparent→opaque over its top 15%. Caption hidden.
- h2 row 2, p row 3 (both `position:relative; z-index:1`; the h2 has a soft `text-shadow:0 0 48px rgba(30,10,50,.55)`).
- `market.png` row 4, `width:min(100%,1040px)`, in a glass frame on the picture: 1.5px `--rim`, radius `clamp(16px,2vw,28px)`, fill `linear-gradient(160deg,rgba(255,255,255,.13),rgba(255,255,255,.03))`, `backdrop-filter: blur(14px)`, padding `clamp(16px,3vw,44px) clamp(12px,2.6vw,40px) clamp(12px,2vw,28px)`. Caption visible.

### Chapter 2, the listeners: three crystals on glass, then the promise

```
desktop (≥900): three columns of 340px, gap clamp(24px,3.4vw,50px)
              CHAPTER 2
            The listeners
   Then we asked people. Surveys and ...
 ╭────────╮                    ╭────────╮
 │ shard  │     ╭────────╮     │diamond │
 ╰────────╯     │icosa-  │     ╰────────╯
  The need      │hedron  │      The idea
  text          ╰────────╯      text
                The concept
                text                         (the middle one a step lower: clamp(20px,3vw,48px))

      The more you listen,
       the more you earn.                    gradient pink → lilac → blue
   It is the first line the prototype shows after sign-up, in Italian: “Più ascolti, più guadagni.”

phone (<900): tile left (36fr), title + text right (64fr), gap 18px; three rows
 ╭─────╮ The need
 │shard│ People turn to ...
 ╰─────╯
```

- Tiles are the figures themselves (`need`, `concept`, `idea`): `aspect-ratio:1`, 1.5px `--rim`, radius `clamp(18px,2.2vw,32px)`, fill `linear-gradient(160deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 62%)`, `backdrop-filter: blur(10px)`; the crystal (picture) at 74% width, `drop-shadow(0 16px 36px rgba(255,160,225,.22))`. Captions hidden.
- Desktop placement: figures row 3, `h3:nth-of-type(n)` row 4, `h3 + p` row 5, columns a / b / c. The concept tile, its title and text sit `clamp(20px,3vw,48px)` lower (transform on the figure, `top` on the text): three stones, not a table.
- Punch: `grid-column:full`, `margin-top: clamp(110px,13vw,220px)`; the `mark` is `display:block` so the gradient runs across the block. The line after it: italic, `--soft`, `clamp(15px,calc(.3vw + 12px),18px)`, max 26em.

### Chapter 3, wireframes first: the words hold still while the sketches go by

```
desktop (≥900): text column 400px, gap clamp(32px,5vw,96px), sketch column 640px
 CHAPTER 3            ┌──┐ ┌──┐ ┌──┐
 Wireframes           │  │ │  │ │  │
 first                └──┘ └──┘ └──┘     wireframes.png, tall, transparent:
 Eight screens, in    ┌──┐ ┌──┐ ┌──┐     chalk on the violet
 a pencil line,  ← sticky at 28vh        
 before any colour.   ...
```

- h2 and p share grid row 1 of column t, both `position:sticky`; h2 `top:var(--top)` (28vh), `font-size:var(--fs)` (`clamp(46px,5vw,80px)`), `max-width:min(6em,100%)` (always two lines). p: `--x: calc(35px + 2.38*var(--fs))` as both its `margin-top` and its offset (`top: calc(var(--top) + var(--x))`). The h2's `margin-bottom: calc(.42*var(--fs) + 130px)` (as tall as the line can get) makes the title let go first, so the two never overlap (tested at 900, 1024, 1440, 2560).
- Figure: column w, rows 1/span 3, caption left-aligned. Phone: centred stack, figure `width:min(100%,720px)`.

### Chapter 4, twenty-seven screens: the night falls; three shelves drift past

```
████████████████ night ████████████████████
            CHAPTER 4
       Twenty-seven screens
 The app in its own violet, from sign-up to the sleep timer.
 ▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏ → → →    screens-1 drifts left
 ← ← ← ▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏    screens-2 drifts right
 ▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏▕▏ → → →    screens-3 drifts left
```

- Section: `overflow-x:clip`; background transparent to night over `clamp(160px,22vw,420px)`, then night.
- Each strip: `grid-column:full`, the picture `width: var(--sw)` (330vw under 600, 230vw to 899, 172vw to 1699, 150vw above: screens about 130 to 410px wide), gap `clamp(10px,1.4vw,24px)`. Captions hidden.
- Motion: see 6. Static fallback (reduced motion, or no `animation-timeline`): each strip is a swipeable row (`overflow-x:auto`, scrollbar hidden).

### Chapter 5, try it: the phone in front of the screens it came from

```
              CHAPTER 5
               Try it
 The prototype runs in Figma, from sign-up to the home screen.
 ░░░░░░░░░ isometric, full bleed, 50% ░░░░░░░░░░░░░░░░░░░░░░░
 ░░░░░░░░░░░░░░░░░ ┌───────┐ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
 ░░░░░░░░░░░░░░░░░ │ loop  │ ░░  phone: clamp(232px,23vw,360px)
 ░░░░░░░░░░░░░░░░░ │       │ ░░  phones <600: min(64vw,300px)
 ░░░░░░░░░░░░░░░░░ └───────┘ ░░
 ░░░░░░░░░░░░░░░░  caption   ░░░
 ░░░░░░░ [ Open the prototype in Figma ⊙ ]  ░░░░░░░░░░░░░░░░
 ████████████████████ black ██████████████████████████████████
       Academy project, AANT, BA in Art Direction. index
```

- Section background: night to black. `isometric.jpg`: full bleed, rows 3/span 2, stretched to the rows (`object-fit:cover`), picture `opacity:.5`, masked transparent→opaque→transparent (0, 22%, 70%, 100%). Caption hidden.
- `prototype.mp4` (loop): row 3, centred, `z-index:1`. The bezel is box-shadow on the video: `0 0 0 1.5px rgba(255,255,255,.75), 0 0 0 9px #07040d, 0 0 0 10.5px rgba(255,255,255,.3), 0 40px 120px rgba(0,0,0,.7), 0 0 160px rgba(160,90,230,.35)`, radius `clamp(26px,2.6vw,42px)`. Caption visible, with a dark text-shadow.
- The link (`figure[data-m=prototype] + p > a`): the app's continue button. `--cta` fill, `--cta-ink` text, Lato 400 `clamp(17px,calc(.5vw + 12px),20px)`, padding `.9em 1.25em .9em 1.4em`, radius 6px, glow `0 12px 44px rgba(252,113,255,.32)`, a circled `›` after it (1.15em, 1.5px border). Hover `#ff9cff`; focus 2px white ring.
- Closing line: row 5, 14px, `--soft`. Status line: black, centred, 11px, `--mk`, file name and links in `--soft`.

## 5. Image treatment

| Figure | Treatment |
| --- | --- |
| key-visual | Full bleed, top fade, square crop on phones |
| clouds | Rotated 180°, full bleed, natural height, top fade, overlaps the black above and the title below |
| market | Inside a glass frame |
| need / concept / idea | Floating inside glass tiles, pink glow |
| wireframes | As is: white line on transparent, the violet shows through |
| screens-1/2/3 | Wider than the screen, drifting; transparent gaps show the night |
| prototype | CSS bezel, centred over the isometric |
| isometric | Backdrop: 50% opacity, faded top and bottom |

## 6. Motion

All inside `@media (prefers-reduced-motion:no-preference)`; scroll-driven parts also inside `@supports (animation-timeline:view())` / `scroll()`.

| What | How | Fallback |
| --- | --- | --- |
| The title wakes | H1 `opacity 0, blur(16px)` → sharp, 1.8s `cubic-bezier(.2,.6,.2,1)`, .15s delay; the intro line the same, 1.4s, .9s delay | Static |
| Crystals float | img `translateY(-3.5%)` ↔ `3.5%`, 6.5s ease-in-out, infinite alternate; delays 0, -2.2s, -4.4s | Static |
| Work rises in | market, crystals, wireframes (pictures) and the prototype figure: `opacity 0, translateY(48px)` → in, `animation-timeline:view()`, range `entry 0%` to `entry 70%` | Visible |
| Shelves drift | strips 1 and 3: `translateX(0)` → `translateX(calc(100vw - var(--sw)))`; strip 2 the reverse; `view()`, range `cover 0%` to `cover 100%` | Swipeable rows |
| The scrub bar | `.page::before`: fixed, bottom 0, 3px, `linear-gradient(90deg,#d9b8ff var(--p),rgba(255,255,255,.16) var(--p))`, `--p` 0→100% on `scroll(root)`. `.page::after`: a 10px white knob with a lilac glow, `translateX(0)` → `translateX(calc(100vw - 10px))`. z-index 30/31 | Hidden |
| The loop | media.js: plays at half on screen, pausable | Poster with controls |

No script: everything above is CSS. `world.js` is not needed.

## 7. Grain and syntax

- Grain: on, `opacity:.05; mix-blend-mode:screen`: faint light speckle, like a dark screen at night.
- Visible syntax: hidden. `#`, `##`, `>`, `==`, `---` and the `![alt](file)` brackets are gone; the alt survives as a small italic caption where it adds something (market, wireframes, prototype) and is hidden where the image is the scene (key visual, clouds, crystals, strips, isometric).

## 8. Must-feel checks (what I will look for in the built page)

1. **The first screen is the night (`#0c0719`), with "Read with your / eyes closed." in thin lilac italic, two lines, centred, the title blurring into focus on load.** At 1440×900 the key visual's top (girl, wordmark, the glass cards) rises into the bottom half of that screen. On a phone the key visual is a square: the girl and the wordmark, a card cut by the right edge.
2. **A band of pure black follows the dream, then the clouds hang upside down out of it**, dense at the top, thinning out, and "Chapter 1 / The market" comes out from under them, readable. No hard horizontal line anywhere between black, clouds and violet.
3. **The violet is lightest at the top-left of chapter 1 and visibly darker by chapter 3**; by "Twenty-seven screens" the page is night.
4. **Three glass tiles with floating crystals**, the middle one a step lower; on a phone, tile left and text right. Then the punch line in a pink-to-blue light italic, two lines on desktop.
5. **In chapter 3 the title and its line stay put while the wireframes scroll by**, and never overlap.
6. **The screens drift sideways in opposite directions as you scroll**, edge to edge on the night, big enough to read the app's headings (about 250px a screen at 1440). With reduced motion they are still and swipeable.
7. **The last screen: a phone with the prototype playing, in front of the dimmed isometric**, and one magenta button, "Open the prototype in Figma ⊙", the only magenta on the page.
8. **A thin lilac scrub bar at the very bottom of the screen fills as you read**, with a small glowing knob. No word is split at any width; no sideways scroll at 360.
