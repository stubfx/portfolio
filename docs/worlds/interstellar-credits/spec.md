# World: Interstellar, by Stanley Kubrick

The page plays like the opening titles it shows. A cinema with the lights off: black edge to edge, white line work, one red. Everything that is a title sits on the centre line, framed like a Kubrick shot. The page opens on a title card set in live type, cuts to the film, asks the question in huge capitals, runs the storyboard like a projector (one frame holds the screen, the next cuts over it), then rolls the three name credits left, right, left, with one hard cut to a red screen for Murph.

The reference build is `build/world.css` (12.7 KB published, no script). It passes the checks at 360, 390, 1440 and 2560 px, with reduced motion and without JavaScript (`proof/`). Where this spec and the file disagree, the file is right.

## Tokens

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `--paper` | `#000000` | Page, header, every section but Murph's | |
| `--ink` | `#ffffff` | Header text; headings; the symbol lines | 21:1 |
| `--mk` | `#8c8c8c` | Header path segments | 6.2:1 |
| `--line` | `#262626` | Header bottom rule | |
| `--bar` | `rgba(0,0,0,.82)` | Header background | |
| `--red` | `#ff1a1a` | The title and its second line, the actor names, "Interstellar" in the punch line, the shot numbers, the graph's NAME lane, the play disc, link hover | 5.4:1 on black |
| `--red-deep` | `#9e0c0b` (+ `#6b0807`) | The title's extrusion only | |
| `--red-screen` | `#ff100e` | Murph's section background: the tesseract still's own red, so the picture melts into it | white 3.9:1 (large only), black 5.3:1 |
| `--text` | `#e6e6e6` | Body text | 16.9:1 (AAA) |
| `--sub` | `#bdbdbd` | Intro line, captions (subtitles), the embed tag | 11.1:1 |
| `--dim` | `#8c8c8c` | Status line, closing line, the graph's lane names | 6.2:1 |

No other colours. Red is a title or a name, nothing else (never a border, never a background except Murph's screen). On Murph's red: the name in white (only ever at 52 px and up), the role, symbol line and body in black.

## Fonts

| Family | Google Fonts name | Files (Latin subset, from Google's CSS API) | For |
| --- | --- | --- | --- |
| Bebas Neue 400 | "Bebas Neue" | `fonts/bebas-neue.woff2` (13.8 KB) | Every credit: the H1, section labels, name credits, the punch line, shot numbers, the embed tag |
| Lato 400, 700 | "Lato" | `fonts/lato-400.woff2` (23.6 KB), `fonts/lato-700.woff2` (23.0 KB) | Everything said: body, intro line, captions, symbol lines (700), status line |
| JetBrains Mono 400 | (the frame's own, already loaded by the header) | none added | The logic graph only |

Total 60.4 KB. Both are the Readymag page's own fonts and both are OFL: no substitution. Licences in `fonts/ofl.txt`, each headed by its file name. Fallbacks: `Impact, "Arial Narrow", sans-serif` for Bebas, `"Helvetica Neue", Arial, sans-serif` for Lato. Bebas is caps-only; set `text-transform:uppercase` anyway so a fallback never shows lowercase.

## Type scale

Phone values below 900 px, desktop from 900 px. Bebas Neue widths (unkerned, from the font): INTERSTELLAR 4.34em, MCCONAUGHEY 4.50em, HATHAWAY 3.36em, CHASTAIN 2.96em.

| Element | Phone | Desktop | Line height | Tracking | Case, colour |
| --- | --- | --- | --- | --- | --- |
| H1 INTERSTELLAR | `clamp(56px,19vw,96px)` | `clamp(120px,14.5vw,330px)` | .86 | .012em | Caps, `--red`, extrusion + glow (below) |
| H1 second line (`**by Stanley Kubrick**`) | `max(15px,.2em)` | same | 1 | .1em | Caps, `--red`, `display:block`, .4em above |
| Intro blockquote (Lato 400) | `clamp(17px,calc(.55vw + 12px),24px)` | same | 1.45 | .005em | Sentence, `--sub`, centred, max 26em |
| Section labels (TWO ODYSSEYS, STORYBOARD) | `clamp(26px,calc(2.2vw + 12px),48px)` | same | 1 | .16em, plus `padding-left:.16em` so the tracking stays centred | Caps, white, centred |
| Name credits (h2 of the three characters) | `clamp(52px,16.5vw,96px)` | `clamp(60px,7vw,176px)` | .86 | .01em | Caps; the name (`**…**`) `--red`, the role white; `max-width:4.65em` so it is always FIRST / SURNAME / (ROLE) |
| Punch line | `clamp(44px,12.5vw,72px)` | `clamp(76px,7vw,156px)` | .92 | .01em | Caps, white, centred, max 10em / 11em; `**Interstellar**` in `--red` with a .14em red glow |
| Body (Lato 400) | `clamp(18px,calc(.5vw + 14px),23px)` | same | 1.5 | 0 | `--text`, max 30em (25em in the credits) |
| Symbol line (first paragraph after each character's picture; Lato 700) | `clamp(22px,calc(1.1vw + 13px),34px)` | same | 1.2 | 0 | White (black on Murph's red) |
| Captions (subtitles, Lato 400) | 15 px | 16 px | 1.45 | .005em | `--sub`, centred, max 720 px |
| Shot number (Bebas) | 20 px | 20 px | 1 | .12em | `--red`, `01 / 08`, above each storyboard caption |
| Graph labels (JetBrains Mono, the frame's 16 px, scaled with the SVG) | about 14 px at 360 | about 22 px at 1440 | | 0 | Caps; SHAPE lane white, NAME lane `--red`, lane names `--dim` |
| Status line, closing line (Lato 400) | 13 px / 14 px | same | 1.6 / 1.5 | .02em | `--dim`, links white, centred |

Every heading: `overflow-wrap:normal; hyphens:manual`, so a word never breaks; the sizes above keep the longest word inside its column at every width (checked from 360 to 2560 px). Centred short lines (`blockquote`, captions, the punch line and the lines under it) get `text-wrap:balance`.

## Layout

Page: no max width, no padding. Every section: `padding: var(--space) var(--pad) 0` with `--pad: clamp(16px,5vw,96px)`, `--space: clamp(112px,14vw,232px)`, `overflow-x:clip`; one column on phones, 12 columns (`--gap: clamp(12px,1.8vw,32px)`) from 900 px. The header is 49 px (`--barh`).

### Intro: the title card, then the film

```
DESKTOP / PHONE (same, centred)                     first screen = 100svh − 49px
 ·         ·              ·                 ·
        ·                          ·
   I N T E R S T E L L A R   (red, extruded)         row 1: 54svh − 27px, title at its foot
           BY STANLEY KUBRICK                        
     Opening titles for a film that never was…       row 2: 46svh − 22px, line at its head
 ·                 ·                     ·
┌────────────────────────────────────────────────┐  row 3: the film, edge to edge,
│   [poster: the title card with the ring]       │  width min(100% + 2·pad, (100svh − 49px)·16/9)
│                   (●▶)            VIMEO · …    │  so it never runs taller than the window
└────────────────────────────────────────────────┘
        Interstellar Odyssey, the opening titles. 44 seconds.
```

- Stars: one `::before` layer over the first screen, 16 white points (1 to 1.3 px core, 2 to 2.3 px soft edge) at the positions of the stars in stills 01 and 11, six of them with a short tape smear to the right (an ellipse 8 to 9 px × 1.2 px), one long 60 px streak at 88% 71%, and scan lines (`repeating-linear-gradient`, 1 px white at 2.2% every 3 px).
- The title's finish: `text-shadow: .012em .012em 0 #9e0c0b, .024em .022em 0 #9e0c0b, .034em .03em 0 #6b0807, 0 0 .12em rgba(255,26,26,.5), 0 0 .5em rgba(255,26,26,.2)`: the film's extruded red title, live.
- The play mark is moved off the title: a red disc `clamp(40px,5.6vw,104px)` at bottom centre (4.5% up), white triangle by `clip-path`, a red glow; on hover and focus it inverts (white disc, red triangle). The `▶` glyph is hidden (`font-size:0`). The tag `VIMEO · LOADS ON PLAY` in Bebas 14 px, tracked .14em, `--sub`, bottom right; hidden under 600 px.

### Two odysseys: the 2014 film, then the question

```
DESKTOP                                             PHONE
              T W O   O D Y S S E Y S                 TWO ODYSSEYS
      ┌──────────┐                                    ┌────────┐ 64%, max 420
      │  poster  │   Interstellar is Nolan's film…    │ poster │
      │  2014    │ ─ ─ ─ ─ ─ (poster's middle) ─ ─    └────────┘
      │ (cols    │   In 1968, Stanley Kubrick made…   paragraphs
      │  2–5)    │   (cols 7–11)                      WHAT IF HE
      └──────────┘                                    HAD SHOT
                                                      INTERSTELLAR
        WHAT IF HE HAD SHOT                           INSTEAD?
     INTERSTELLAR INSTEAD?    (centred, huge)         Our answer…
          Our answer is its opening titles…
```

Poster: cols 2/6, rows 2/4, `justify-self:end`, max 380 px, its caption as a subtitle. Paragraph 1: cols 7/12, row 2, `align-self:end`; paragraph 2: row 3, `align-self:start`, so the pair meets at the poster's middle. Punch line row 4, `margin-top: clamp(88px,12vw,200px)`; the line under it row 5, centred, max 24em.

### Storyboard: the score, then the projector

```
                 S T O R Y B O A R D
       Eight frames. A shape carries each name in.
        SHAPE                       NAME
        THE WATCH                                    the logic graph, centred,
        │ ITS TICKS SPIRAL OUT                       width clamp(300px,36vw,760px)
        ▼
        THE STARS ────────────────▶ MCCONAUGHEY
        …
┌──────────────────────────────────────────────┐ ← sticky, centred in the window
│              shot 1  (16:9)                  │
└──────────────────────────────────────────────┘
                     01 / 08
   The watch: a ring of ticks, four lights in orbit…
        ↑ shot 2 scrolls up and covers it, then 3 … 8
```

- The section is `display:block` (sticky needs the section as its box, not a grid row) with `container-type:inline-size`.
- Each `figure[data-m^=shot-]`: `--fw: min(100cqi, 1400px, (100svh − 49px − 176px)·16/9)`; `position:sticky; top: max(49px + 8px, 49px + (100svh − 49px − fw·9/16 − 112px)/2)`; `width:var(--fw)`; `margin: 0 auto 62svh` (48svh under 900 px; the last one 0), so the hold is longer than the slide; a black frame line above each (`box-shadow: 0 calc(-1 * clamp(20px,4svh,40px)) 0 #000`); background black so the next frame covers the last completely; captions `min-height:96px` so every figure has the same height. Under 900 px the frames run edge to edge (`margin-inline: calc(-1 * var(--pad))`, `--fw: calc(100cqi + 2·pad)`).
- The shot number is a CSS counter before each caption: `01 / 08` in red Bebas.
- Graph skin: `--g-me:#fff; --g-m:var(--red); --g-lane:var(--dim); --g-w:1.6`; accents alternate red and white (`--g-a0` … `--g-a5`); labels uppercase. It plays on view as the frame defines it.

### The three credits: shape, then name

```
DESKTOP: Cooper and Brand                          Murph (the whole section red #ff100e)
┌───────────────────────┐  MATTHEW                 JESSICA        ┌───────────────────────┐
│ the watch (cols 1–7,  │  MCCONAUGHEY             CHASTAIN       │ the tesseract (cols   │
│ off the left edge)    │  (COOPER)                (MURPH)        │ 6–12, off the right   │
│                       │  A watch, lost in space. The tesseract. │ edge)                 │
└───────────────────────┘  It stands for…          Murph is…      └───────────────────────┘
                           (cols 8–12)             (cols 1–5)

PHONE: picture edge to edge first (order −1), then the name credit, the symbol line, the text.
```

- Rows `1fr auto auto 1fr auto`: the name at the foot of row 1, symbol line row 2, text row 3; the picture spans rows 1/5, centred vertically, bleeding off its edge by `--pad`.
- Each section has `padding-bottom: var(--space)` too, so Murph's red is a full block with black above and below: a hard cut in, a hard cut out.
- The picture's caption is hidden (the text says it; the alt text stays on the image).
- The closing line (`Academy project, AANT…`) is the last paragraph of Brand's section: full width, centred, 14 px, `--dim`, 96 to 200 px above it. Brand's section has no bottom padding.

## Image treatment

- No frames, no radius, no shadows. Pictures come out of the black.
- Storyboard frames: the full 16:9 still, hard edges (they are shots).
- Character stills: masked at the edges with two linear gradients (`mask-composite:intersect`), 5% sides / 6% top and bottom for the black stills, 11% / 12% for the tesseract, so the tape black and the tape red dissolve into the page.
- Crops (already in the masters): 8 storyboard stills 1020×574 → 992×558 (the tape's orange or grey bands at the bottom and the dark left columns gone, still exactly 16:9); the three character stills 1420×980 → 1408×964; the title card 1916×1055, flattened on black (it has a few semi-transparent pixels), → 1872×1053 (16:9) for the film's poster.
- The 2014 poster keeps its own cold colours: the one photograph on the page, the other film.

## Motion

| What | When | How long | Reduced motion |
| --- | --- | --- | --- |
| The title powers on like a tape: opacity flickers 0 → 1 → .12 → 1 → .35 → 1 in `steps(1,end)`, one horizontal jolt (`translateX(.025em) skewX(-7deg)`) | On load, after .3 s | 1 s | Still, there from the start |
| BY STANLEY KUBRICK, the same flicker | After 1.15 s | .7 s | Still |
| The intro line rises 14 px and fades in | After 1.6 s | .7 s, `cubic-bezier(.2,.7,.2,1)` | Still |
| The name credits arrive out of a blur, as in the film: from `opacity:0; blur(12px); scale(1.16)` to sharp | Scroll-driven, `animation-timeline:view()`, range `entry 0%` → `entry 70%` | With the scroll | None; without support, there from the start |
| The logic graph | The frame's own (draws on view, about 2.5 s) | | Finished |
| The projector | It is the reader's own scroll (sticky), not an animation | | Unchanged; it moves only when you scroll |
| The incoming frame stays dark (`brightness(.22)`) while it slides up and lights the moment it sticks (added after review: without it, two frames overlapping read as a torn frame) | Scroll-driven on each frame's picture, `animation-range: entry 0% entry calc(100% + (100svh − fw·9/16 + 63px)/2 − 12px)` (a sticky element's view timeline runs on through the hold, so the range counts from entry); only on desktop or an upright phone, where the frame fits the window | With the scroll | Frames always lit |

No script. Everything reads with JavaScript off (the film's poster becomes a plain link to Vimeo).

## Grain, syntax, status

- Grain on, as tape noise: `#grain{opacity:.035; mix-blend-mode:screen}`. Higher than .04 lifts the black to grey (at .07 the page measured `#111111`).
- Visible Markdown syntax hidden: `.mk`, `.hr`, `.fence` off. Captions keep only the alt text (`figcaption{font-size:0}`, `.alt` restored), set as subtitles.
- Status line: end-credits small print, Lato 13 px, centred, `--dim`, links white.

## Must-feel checks

1. The first screen is black edge to edge with a few stars; INTERSTELLAR is red, extruded and glowing, about two thirds of the window wide on desktop and four fifths on a phone, with BY STANLEY KUBRICK small and tracked under it. Nothing else but the one grey line.
2. Scrolling once brings the film as one full screen, edge to edge, never taller than the window, with the red play disc under the ring, not on the title.
3. WHAT IF HE HAD SHOT INTERSTELLAR INSTEAD? is the biggest line after the title, centred, with only INTERSTELLAR in red.
4. In the storyboard, one frame holds the middle of the screen with its red `01 / 08` and subtitle; the next frame slides up and covers it completely, eight times, in order. No grid of thumbnails anywhere.
5. Each character is a name credit in three lines, red name over white role, beside a still that runs off the screen edge: left, right, left.
6. Murph's section is one solid red block cut hard out of the black, the tesseract floating in it with no visible rectangle, her name in white.
7. Red appears only in titles and names (plus Murph's screen and the play disc). No green, no grey boxes, no visible `#`, `>` or `![…]`.
8. No word breaks anywhere from 360 to 2560 px; MCCONAUGHEY and INTERSTELLAR always sit whole on one line.
