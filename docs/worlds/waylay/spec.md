# WAYLAY: the world

**A live broadcast you can be thrown out of.** The page is the event's own launch screen: black edge to edge, one lamp, the campaign's Bebas caps shouting over a calm Montserrat voice, and Netflix red for what you lose. Halfway down, three small figures appear in the margin. Nobody explains them. At the punch line one of them blinks red and stays red.

**The colour rule** (everything follows from it): **white is alive, red is lost.** It's the rule of the work itself (grey heads are still in, red heads are out). Red is only ever the threat or the loss: "YOU’LL DIE FOR.", "ONCE.", "RISK IT ALL.", "LIVES.", "THE FIRST.", "LOCKED OUT.", four bold keywords, and the lost life. "Before it airs.", "Vote on the fate." and "For the survivors." stay white on purpose: nobody has lost anything yet, or they survived.

**Reference implementation, checked in a real browser.** `world.css` (14.7 KB) and `world.js` (478 B gzipped) in this folder implement this spec. I rendered `page.md` with the repo's own `parse` and `renderBlocks` (imported read-only, `tools/render.mjs`), linked the real `site/style.css` and `media.js`, and shot it at 360, 390, 820, 1024, 1440 and 2560 px wide: no sideways scroll at any width, and the lost life fires once and stays lost. Screens: `mockshots/m-1440x900-*.png`, `m-390x844-*.png`, `m-2560x1440-*.png`, the life-lost moment `mockshots/moment-*.png`; contact sheets `m-desk-sheet.png`, `m-phone-sheet.png`. Copy the two files into `content/work/waylay/` and add the fonts. Where this text and the CSS disagree, the CSS is what I checked.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#000000` | Page, `html`, `body`, theme colour |
| `--ink` | `#FFFFFF` | All text, headlines that aren't loss |
| `--red` | `#E50914` | Netflix red (sampled from Readymag's computed `rgb(229,9,20)`). Display type, bold keywords, the lost life, the reply's rule, `::selection`. 4.4:1 on black, so **only for large text**: display sizes, or bold 700 at 19 px or more. Never in captions, never in regular-weight body |
| `--sub` | `#BDBDBD` | Subtitles (captions), the "One reply" label. 11.6:1 |
| `--dim` | `#8C8C8C` | Status line, closing line. 6.9:1 |
| intro quote | `#D9D9D9` | The intro blockquote only, a step under the headline. 14.9:1 |
| glitch only | `#00E5FF`, `#FFD400` | The two RGB-split colours of the WAYLAY title card, used only inside the 0.5 to 0.66 s glitch animations. Never static |

**Header** (the shared file bar takes these): `--paper:#000000; --ink:#FFFFFF; --mk:#8C8C8C; --line:#262626; --bar:rgba(0,0,0,.8)`. The path reads grey with `waylay.md` in white; buttons are white outlines that invert to white fill.

Layout tokens: `--pad: clamp(16px,5vw,96px)` (side gutter), `--gap: clamp(12px,2vw,32px)` (column gap), `--space: clamp(112px,15vw,240px)` (above every section).

## Fonts

| Family | Weights | Source | For |
| --- | --- | --- | --- |
| **Bebas Neue** | 400 | Google Fonts "Bebas Neue" (Dharma Type, OFL 1.1). Latin subset woff2 ≈ 13.8 KB | H1, every H2, the punch line, the "We printed a prototype." line. Caps only by design; also set `text-transform:uppercase` so a fallback stays in caps |
| **Montserrat** | variable, wght 400–700 (use 400, 500, 700) | Google Fonts "Montserrat" (Julieta Ulanovsky, OFL 1.1). Latin subset, wght axis 400–700, woff2 ≈ 38 KB | Body, intertitles (500), blockquotes, subtitles (500), the closing line |
| JetBrains Mono | (the frame's) | already loaded by the file bar | Status line only. No world font cost |

Both are exactly what the Readymag page used: no substitution. Total ≈ 52 KB of the 120 KB budget. Files: `content/work/waylay/fonts/bebas-neue.woff2`, `fonts/montserrat.woff2`, and both OFL texts beside them (e.g. `fonts/ofl-bebas-neue.txt`, `fonts/ofl-montserrat.txt`: names must start with `ofl` or `licence`). The Latin subset must keep `’ “ ” …` (U+2019, U+201C, U+201D, U+2026): the page uses all four. `font-display: swap`; `font-synthesis: none` on Bebas (it has one weight, never fake-bold it).

## Type scale

Two breakpoints only: **phone/tablet below 900 px** (one column), **desktop from 900 px** (12 columns). Bebas is set at `letter-spacing:.005em`, `font-weight:400`; red phrases inside display lines are `<strong>` with `white-space:nowrap` so "THE FIRST." or "YOU’LL DIE FOR." never split.

| Element | Below 900 px | From 900 px | Line height |
| --- | --- | --- | --- |
| H1 | `clamp(50px,16.4vw,140px)`, `max-width:5.4em` | `clamp(72px,8.6vw,190px)` (124 px at 1440) | .84 |
| H2, default | `clamp(50px,14.5vw,120px)` | `clamp(72px,8.4vw,172px)` (121 px) | .84 |
| H2 `streamed-once` | default | `clamp(80px,10.5vw,210px)`, `max-width:5em` (2 lines) | .84 |
| H2 `then-risk-it-all` | `clamp(56px,15.5vw,124px)` | `clamp(96px,12vw,240px)` (173 px) | .84 |
| H2 `with-your-own-lives` | `clamp(64px,19vw,150px)` | `clamp(150px,15.5vw,320px)` (223 px), `max-width:7em` (always WITH YOUR OWN / LIVES.) | .80 |
| Punch line | `clamp(40px,11.5vw,96px)`, `max-width:9.6em` | `clamp(56px,5.2vw,108px)` | .88 |
| "We printed a prototype." (Bebas, caps) | `clamp(40px,11vw,96px)` | `clamp(64px,6vw,120px)` | .90 |
| Body, list | `clamp(19px, calc(1vw + 7px), 28px)` (21.4 px at 1440), `max-width:30em` | same | 1.42 |
| Bold keyword | 700, `--red` | same | |
| Intertitle (the presenter's lines) | Montserrat 500 `clamp(21px,2vw,32px)`, centred, `max-width:24em` | same | 1.30 |
| Intro blockquote | Montserrat 400 `clamp(18px,1.5vw,24px)`, `#D9D9D9`, `max-width:26em` | same | 1.42 |
| Reply blockquote (`locked-out`) | Montserrat 500 `clamp(22px,2.3vw,36px)`, white, 3 px `--red` rule on the left, `padding-left:.8em`, `max-width:20em` | same | 1.30 |
| Subtitle (caption) | Montserrat 500, 15 px, `--sub`, centred, max 700 px | 16 px | 1.45 |
| Closing line | 14 px, `--dim`, centred; the `index` link white | same | 1.5 |
| Status line | the frame's mono 12 px, centred, `--dim`, file name and `history` white | same | |

Intertitles are: in `before-it-airs` every `figure + p` (the homepage and app lines), and the `h2 + p` of `vote-on-the-fate`, `then-risk-it-all` and `for-the-survivors`.

## Layout

Every section `.s` is a grid: one column below 900 px, `repeat(12, minmax(0,1fr))` from 900 px, `column-gap:var(--gap)`, `padding: var(--space) var(--pad) 0`, `overflow-x:clip`. Children default to `grid-column:1/-1`. `.page` loses the frame's max width and padding: `max-width:none; padding:0`. Full-bleed figures use `margin-inline: calc(-1 * var(--pad))`.

Below, `[ ]` is a picture, `//` red type.

### Intro: the launch screen

Our page takes the composition of the WAYLAY homepage mock-up it shows later (title left, lamp and heads right), so the reader meets the event the way its audience would.

```
desktop (min-height: 100svh - 49px, text pinned to the bottom)
┌──────────────────────────────────────────────────────────┐
│                               ▔▔▔▔▔▔▔ the lamp ▔▔▔▔▔▔      │  audience loop: position:absolute,
│                               ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪    │  grid-area:auto, top:0, left:27vw,
│                               ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪    │  width:100vw, natural 16:9,
│  A LIVE EVENT                 ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪    │  clipped by the header (overflow:clip)
│  //YOU’LL DIE FOR.//          ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪    │  H1: cols 1–7, row 2
│  An academy brief: launch …   ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪ ▪    │  quote: cols 1–5, row 3
└──────────────────────────────────────────────────────────┘
phone
┌────────────────────┐
│  ▔▔▔▔ lamp ▔▔▔▔     │  the loop first (order:-1), full bleed, aspect-ratio 4/5,
│  ▪▪▪▪▪▪▪▪▪▪▪▪▪▪     │  object-fit:cover, masked to black from 58% to 92% height
│  ▪▪▪▪▪▪▪▪▪▪▪▪▪▪     │
│ A LIVE EVENT        │  H1 pulled up over the fade: margin-top:-.95em
│ //YOU’LL DIE FOR.// │
│ An academy brief…   │
└────────────────────┘
```

- `grid-area:auto` on the absolute figure matters: with `grid-column:1/-1` the offset is measured from the content box and the loop lands 72 px too far right.
- The lamp+heads occupy 28.8% to 71.4% of the loop's width, so at `left:27vw` they run from 56vw to 98vw and clear the title at every desktop width (checked at 1024, 1440, 2560).
- Review fix (built page): the video's own box is then narrowed to `left:53vw; width:47vw`, `height:min(56.25vw, 100svh - 49px)`, `object-fit:cover; object-position:49% 0`. Same picture (only black is cropped), but with reduced motion or without JavaScript its native controls start right of the title instead of under the intro line.
- The loop's caption is hidden here (the video keeps its `aria-label`). It is the page's first media, so it stays the homepage card cover.
- `.s[data-s=intro]` has `padding-top:0`; from 900 px `padding-bottom:clamp(40px,8vh,96px)`, `grid-template-rows:1fr auto auto`.

### `streamed-once`: the thesis

```
desktop                                          phone
  STREAMED           Streaming took the risk …     STREAMED //ONCE.//
  //ONCE.//                                         Streaming took …
                     We designed one that …         We designed one …
                     … can be //thrown out// of it.
H2 cols 1–6 rows 1–3; paragraphs cols 7–11; first paragraph margin-top .45em
```

### `before-it-airs`: teasers, homepage, countdown

```
desktop
  [ teasers: two phones,              ]   BEFORE IT            H2 cols 8–12 row 1 (align end)
  [ cols 1–7, rows 1–3, margin-left   ]   AIRS.                p cols 8–11 row 2
  [ -2vw, vertically centred          ]   The teasers give … //surprises//.
        On launch day, the Netflix homepage would turn over to WAYLAY.     intertitle cols 3–10
  [ homepage: full bleed, faded top 5%, bottom 24%, sides 2.5%          ]
        An app made for the event would turn every phone into a controller. intertitle cols 3–10
  [ countdown: full bleed, faded top 12%, bottom 22%, sides 7%          ]
phone: H2, p, teasers (margin 0 -2vw), intertitle, homepage, intertitle, countdown
```

Intertitles: `margin-top: clamp(80px,12vw,200px)`, `margin-bottom: clamp(28px,4vw,64px)`.

### `vote-on-the-fate`: the TV in the dark

```
                       VOTE ON THE FATE.                   H2 centred, all white
        During the episode, the audience votes on …        intertitle cols 3–10, z-index 1
  [ vote: full bleed; pulled up under the text by margin-top:clamp(-150px,-9vw,-24px) ]
  [ the top of the photo is black, so the text sits in the dark above the TV glow     ]
```

### `then-risk-it-all`: bigger

```
                    THEN //RISK IT ALL.//                   H2 centred, 12vw
       Some choices send the character into a mini-game …  intertitle cols 3–10, row 2
  [ scream-to-jump: full bleed, row 3                ]  Each game is harder    p cols 10–12, row 3,
  [ the two phones sit in the middle half;           ]  than the last. Sooner  vertically centred, z 1
  [ the right quarter is empty black                 ]  or later, you //fail//
phone: H2, intertitle, image, p
```

### `with-your-own-lives`: the biggest type on the page

```
desktop
  WITH YOUR OWN                                         H2 15.5vw, max-width 7em, left
  //LIVES.//
  [ three-lives, cols 1–7, rows 2–3,   ]  YOU LEARN YOU HAD THREE      punch cols 7–12 row 2 (align end), z 1
  [ hangs off the left edge:           ]  LIVES WHEN YOU LOSE
  [ margin-left -(pad + 5vw)           ]  //THE FIRST.//
                                          Lose the third and you //can’t watch anymore//. …   p cols 7–11 row 3
                 [ game-over loop, centred square, width min(100%,72vh,640px) ]
phone: H2, three-lives (full bleed), punch, p, game-over
```

### `locked-out`: the posts of the dead

```
desktop (grid-template-rows: auto auto 1fr 1fr)
  //LOCKED OUT.//                  Out of lives, viewers could only …     H2 cols 1–6; p cols 7–11, same row, align end
  [ day-after: full bleed, faded top 16%, bottom 18%, sides 12% ]         row 2
     One reply, translated from the Italian:      [ game-over-post ]       label: 15 px --sub, cols 2–6, row 3, align end
     │ We’re all in the same boat. I lost …       [ cols 8–11      ]       quote: cols 2–6, row 4, align start
     │ … looking for spoilers. …                  [ rows 3–4, max 420px ]
phone: H2, p, day-after, label, quote, post (width min(86%,420px), centred)
```

The whole H2 is red (`## **Locked out.**`): the section of the dead.

### `for-the-survivors`: white again, the bear

```
desktop
                      FOR THE SURVIVORS.                  H2 centred, all white
       The few still alive at the end would see the …     intertitle cols 3–10
                     [ bear loop, 640px max ]              centred
     [ keepsake sketch, cols 2–11                       ]
  WE PRINTED A        [ prototype, cols 5–12, row 5   ]    the line in Bebas, cols 1–4, row 5, centred
  PROTOTYPE.          [                               ]
                                                           (--space)
  [ title card: full bleed, caption hidden               ]  the end card, like an episode's
        Academy project, AANT, BA in Art Direction. index  14 px --dim, centred
phone: everything stacked; the prototype line is Bebas 11vw
```

Desktop rows are explicit (h2 1, text 2, bear 3, keepsake 4, prototype line and photo both `grid-row:5`) so the title card auto-places after them. Don't move either to row 6: the title card would jump above.

## Image treatment

- **No frames, borders, shadows or placeholder fills**: `img, figure video { background: transparent }`. Every picture comes out of the black. The frame's `figure.narrow` 440 px cap is lifted (`max-width:none`); widths are set per figure.
- **Black-edged media need nothing**: audience, title, vote, scream-to-jump, three-lives, game-over (once re-graded, see media.md), keepsake, prototype, bear, teasers, game-over-post.
- **Photos that don't end in black fade into it** with two intersected linear masks (`mask-composite:intersect`, plus `-webkit-mask-composite:source-in`), values above: countdown, homepage, day-after.
- **Subtitles, not syntax.** Each caption shows only its alt text, centred under the picture, in Montserrat 500 15/16 px `--sub`, like subtitles on a screen: `figcaption { order:2; font-size:0 }` hides the `![`, `](file)` and the bare file name; `.alt` gets the real size. Hidden on `audience` and `title` (the hero and the end card).
- Two cutouts are re-cut to their content, and the game-over loop is re-graded to pure black: see media.md.

## The visible syntax

Hidden. This world is a broadcast, not a README: `.page .mk, .page .hr { display:none }` (hanging `#`/`##`, `>`, `==`, `---`). The raw view and `copy .md` still give the Markdown, and the file bar still says `waylay.md`.

## Motion

| What | When | How | Reduced motion |
| --- | --- | --- | --- |
| Loops | in view (site's `media.js`) | audience, game-over, bear, title | poster, native controls (site) |
| H1 glitch | on load, once | `strong` in the H1 (`display:inline-block`): RGB split `text-shadow` in cyan, yellow, red plus a 0.04em jitter and a skew, `0.66s steps(1,end)`, 0.35 s delay. It echoes WAYLAY glitching in on the title card | none |
| Lives appear | when `then-risk-it-all` reaches mid-screen | three white figures fade in, `0.3s steps(3)` (a flicker, like a screen coming on) | instant |
| A life is lost | when the punch line's top passes 55% of the viewport | the bottom figure blinks red/white three times, `0.9s steps(1)`, and stays red; at the same moment the punch line glitches, `0.5s` | stays red, no blink, no glitch |

**The lives** (the world's signature): three 3×3-pixel figures (the WAYLAY life symbol from the three-lives render and the bear's chest: `·X· / XXX / X·X`), stacked vertically in a black chip in the **left margin**, so they never cover text at any width. Drawn with `box-shadow` on `.page::after` (18 cells, the bottom figure's six cells use `var(--l3)`), the chip is `.page::before`. Cell `--c`: 3 px below 600, 4 px to 899, 5 px to 1199, 6 px from 1200. Chip `5c × 15c`, `left: max(2px, (var(--pad) - 5c) / 2)`, `bottom: clamp(72px,11vh,128px)`, `z-index:30`, `pointer-events:none`. `@property --l3` (a `<color>`) makes the blink animatable.

**`world.js`** (478 B gzipped) is the only script, because the loss must happen once and never come back, which scroll-driven CSS can't do. It sets `data-lives="3"` on `<html>` when `then-risk-it-all` crosses mid-screen and `data-lives="2"` when the punch crosses 55%, from a rAF-throttled passive scroll listener (an IntersectionObserver missed fast jumps in testing), then removes the listener. It also runs once on load, so a reload or an anchor past the punch shows two lives. **Without JavaScript there are no lives at all**: the page reads the same.

## Grain

On, tuned for black: `#grain { opacity:.035; mix-blend-mode:screen }`. The frame's day setting (multiply) would vanish on black; at `.07` the black reads grey. At `.035` the page measures `#050505` on average (max `#0D0D0D`) in the screenshot: a screen that's on, still black.

## Must-feel checks (what I'll look for in the built page)

1. **The first screen is black edge to edge.** The header is black, the lamp burns at the top right just under the bar, the grid of heads fills the right half, and "A LIVE EVENT / YOU’LL DIE FOR." sits bottom left with the red line glitching in once on load. No light paper anywhere, in either stored theme.
2. **The background averages `#080808` or darker** in a screenshot (grain included; the mock measures `#050505`), and no picture shows a rectangle edge: the countdown, homepage and day-after fade into black; the game-over head floats with no grey square and no white hairline on its bottom or right.
3. **Headlines escalate.** "VOTE ON THE FATE." (one line, white) < "THEN RISK IT ALL." (one line, red tail) < "WITH YOUR OWN / LIVES." (two lines, the biggest type on the page, wider than the H1). At 1440: about 121, 173 and 223 px.
4. **Red only means loss.** No red on "Before it airs.", "Vote on the fate." or "For the survivors."; red never on a caption or on regular-weight body text; "LOCKED OUT." fully red.
5. **The life is lost on cue.** Three white figures appear in the left margin when "THEN RISK IT ALL." arrives; when "…WHEN YOU LOSE THE FIRST." passes mid-screen, the bottom one blinks and stays red, and stays red after scrolling back up. They never overlap text at 360, 390 or 1440.
6. **Captions read as subtitles**: centred, light grey, with no `![`, `](`, file name or grey `#` anywhere on the page.
7. **Phone (390):** the loop fills the width at 4:5, the heads fade to black under "A LIVE EVENT", every headline fits without being cut, body text is 19 px, and nothing scrolls sideways (also at 360).
8. **The end:** after the prototype, a long black pause, then the title card edge to edge, then the closing line and the status line, centred and quiet.

## Notes for the builder and the lead

- **`sizes` on world pages.** The renderer writes `sizes="(min-width: 1560px) 1280px, 92vw"` for every picture. Full-bleed figures here are 100vw, so at 2560 px the browser picks the 1280 px file and upscales it 2×. Proposal: on world pages, emit `sizes="100vw"` (the world decides widths; 100vw is never too small). Not something CSS can fix.
- The intro's `min-height: calc(100svh - 49px)` assumes the 49 px file bar and no WIP banner (retired with three real cases).
- `grid-area:auto` on the hero figure, explicit rows in `locked-out` and `for-the-survivors`: both explained above, both easy to break.
