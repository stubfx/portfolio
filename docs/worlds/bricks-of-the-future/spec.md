# Bricks of the Future: the world

**The idea:** the page is a LEGO baseplate in a white gallery. Real 1×1 bricks lie on it, seen from above, with soft shadows that swing when you move the pointer, as on the Readymag page. Huge black Inter Bold over small Inter. Then the page walks through the renders' own rooms, in hard cuts: the console's red, the sculpture's black, the box's blue, and back to white for the shop. The page's Markdown syntax becomes the identity's pixels: `#` is a 1×1 brick, `##` a 1×2 brick, every other marker a flat pixel. Screen pixels pop in in steps; bricks snap down with a click. The screen, turning into bricks.

**Reference implementation:** `build/world.css` (19.8 KB, under the 20 KB world budget), with `build/fonts/`, `build/world.js` and `build/arrow.svg`, proven in the host browser at 360, 390, 960, 1280, 1440 and 2560 (`build/screens/`). To fit the budget its tokens are shorter than below: `--red`, `--blue`, `--yellow`, `--white`, and the room colours written in place. Where this document and `build/world.css` differ, the stylesheet wins.

Files: `content/work/bricks-of-the-future/world.css`, `world.js` (draft: `assets/world.js`, 617 bytes gzipped), `arrow.svg` (ready: `assets/arrow.svg`), `fonts/` (three Inter woff2 and `ofl.txt`). Page: `page.md`. Media: `media.md`.

## 1. Tokens

```css
:root{
  /* the header (frame) reads these five */
  --paper:#ffffff;            /* also the browser bar colour */
  --ink:#000000;
  --mk:#707070;               /* bar path: 4.95:1 on white */
  --line:#e5e5e5;
  --bar:rgba(255,255,255,.94);

  /* bricks: LEGO's own flat colours (Bright Red, Bright Blue, Bright Yellow, White) */
  --lego-red:#c91a09;
  --lego-blue:#0055bf;
  --lego-yellow:#f2cd37;
  --lego-white:#f4f4f4;

  /* rooms: sampled from the renders so the objects float in them */
  --room-white:#ffffff;
  --room-red:#650202;         /* console clip edges #790200 to #580000; stand render top #540506 */
  --room-black:#000000;       /* sculpture clip background is exactly #000 */
  --room-blue:#003a6e;        /* box clip background #00386f, its poster #003c6d */

  /* labels (captions), one per room */
  --label-on-white:#4d4d4d;   /* 8.45:1 */
  --label-on-red:#f2c9c4;     /* 8.91:1 */
  --label-on-black:#a6a6a6;   /* 8.63:1 */
  --label-on-blue:#b8cde3;    /* 7.04:1 */

  --display:"Inter Display","Inter Display fallback",Arial,sans-serif;
  --text:"Inter Text","Inter Text fallback",Arial,sans-serif;
  --mono:"JetBrains Mono","JetBrains Mono fallback",ui-monospace,monospace;  /* the frame already loads it for the header */
  --gut:clamp(16px,4vw,64px);
}
```

Text contrast (all checked, `tools/contrast.py`): black on white 21:1; white on red room 13.4:1; white on black 21:1; white on blue room 11.5:1; yellow on black 13.6:1; white on the blue band 6.9:1; white on the red band 5.8:1. Body text is AAA in every room.

Rule: the interface stays black and white (and white on the rooms). Colour comes from bricks, renders and exactly two type moments: the yellow punch line and the two coloured bands in the box sentence.

## 2. Fonts

One family, as on Readymag: **Inter** (Google Fonts family "Inter", variable, axes `opsz` 14 to 32 and `wght` 100 to 900; SIL OFL 1.1, Copyright 2020 The Inter Project Authors). Three static instances, self-hosted, subset to Latin:

| File | Instance | `@font-face` family / weight | For |
| --- | --- | --- | --- |
| `fonts/inter-display-700.woff2` | `opsz=32, wght=700` | "Inter Display" 700 | H1, H2, statements, the box sentence, the punch line, the closing line |
| `fonts/inter-text-400.woff2` | `opsz=14, wght=400` | "Inter Text" 400 | Body, labels, the closing small line, the status line |
| `fonts/inter-text-700.woff2` | `opsz=14, wght=700` | "Inter Text" 700 | `**bold**` inside body |
| `fonts/ofl.txt` | Inter's OFL | | Licence |

- Instance with fontTools `varLib.instancer`, then subset: `U+0020-007E, U+00A0-00FF, U+0131, U+0152-0153, U+02C6, U+02DA, U+02DC, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+20AC, U+2122, U+2190-2193, U+2212`; keep `kern`, `liga`, `calt`; drop the stylistic sets and character variants. Expect about 25 to 32 KB each; the budget is 110 KB for the three. If it's over, drop `inter-text-700` and set `strong` in "Inter Display" 700.
- `font-display: swap`, with metric-matched Arial fallback faces ("Inter Display fallback", "Inter Text fallback"), the same way the frame's `fonts.css` does it.
- The logic diagram uses the frame's JetBrains Mono (loaded on every page for the header; it has the box-drawing lines and triangles). No extra file.
- Readymag used only Inter 400 and 700. The identity's other faces (the lockup's geometric caps, the pixel dates, the box's rounded sans, the poster's condensed line) stay inside the images and never become live type.

## 3. Type scale

Tracking is negative only on display sizes; Readymag ran 0 at 96 to 128 px, and Inter Display at our sizes needs a little less.

| Role | Element | Font | Size | Line height | Tracking | Case | Colour |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 | `h1` | Inter Display 700 | `clamp(48px, 9.6vw, 184px)` | 0.92 | -0.04em | Sentence (as written) | `#000` |
| H2 | `h2` | Inter Display 700 | `clamp(44px, 7.2vw, 128px)` | 0.95 | -0.035em | Sentence | Room ink |
| Strap | intro `blockquote` | Inter Text 400 | `clamp(20px, 2vw, 32px)` | 1.22 | -0.012em | | `#000` |
| Statement | intro `p:nth-of-type(3)`; way-in `p:nth-of-type(3)`; no-keyboard `p:last-of-type` | Inter Display 700 | `clamp(22px, 2.5vw, 42px)` | 1.1 | -0.02em | | Room ink |
| Box sentence | the-box `blockquote` | Inter Display 700 | `clamp(30px, 4.6vw, 84px)` | 1.06 | -0.03em | | `#fff` |
| Closing line | the-portal `p:nth-of-type(3)` | Inter Display 700 | `clamp(30px, 4.6vw, 84px)` | 1.02 | -0.03em | | `#000` |
| Punch line | `p.punch mark` | Inter Display 700 | `clamp(44px, 7.2vw, 132px)` | 0.95 | -0.035em | | `--lego-yellow` on black |
| Body | `p` | Inter Text 400 (bold 700) | `clamp(18px, 1.55vw, 26px)` | 1.3 | -0.006em | | Room ink |
| Label | `figcaption .alt` | Inter Text 400 | `clamp(13px, 0.95vw, 15px)` | 1.4 | 0 | | Room label colour |
| Diagram | `.code pre` | JetBrains Mono 400 | `clamp(9.5px, 2.7vw, 16px)` | 1.45 | 0 | As written | `#fff`, machine lane `--lego-yellow` |
| Closing small line | the-portal `p:last-of-type` | Inter Text 400 | 15px | 1.4 | 0 | | `--label-on-white`, link `#000` |
| Status | `footer.status` | Inter Text 400 | 13px | 1.4 | 0 | | `#5c5c5c` (6.7:1) |

Measure: body `p` max-width 34em; strap 26em; statements 18em; box sentence 15em; closing line 14em; punch line 12em. `text-wrap: balance` on h1, h2, statements, the box sentence, the punch line and the closing line; `text-wrap: pretty` on body.

Links: underline 1px, offset 0.18em, `currentColor`; hover `--lego-red` on white (5.8:1). `::selection { background: var(--lego-yellow); color: #000 }`.

## 4. The frame of the page

```css
#grain{display:none}                         /* clean plastic, no film */
html,body{background:var(--paper)}
.page{max-width:none;margin:0;padding:0}     /* the rooms run edge to edge */
.s{position:relative;display:grid;align-content:start;
   column-gap:20px;row-gap:clamp(20px,2.4vw,40px);
   padding-block:clamp(72px,9vw,168px);
   grid-template-columns:
     [full-start] minmax(var(--gut),1fr)
     [content-start] repeat(12,minmax(0,75px))
     [content-end] minmax(var(--gut),1fr) [full-end];}
.s > *{grid-column:content-start / content-end;min-width:0;margin:0}
```

Content is 1120 px at most (Readymag: 1040 at 1440 wide), so at 1440 each side margin is about 140 px: room for floating bricks. Grid lines: 1 = full-start, 2 = content-start, line `n+1` starts content column `n`, 14 = content-end, 15 = full-end. Below, `cols 1–6` means `grid-column: 2 / 8`.

Rooms (background and ink per section):

| Section | `data-s` | Background | Ink | Label | Heading brick |
| --- | --- | --- | --- | --- | --- |
| Intro | `intro` | `--room-white` | `#000` | `--label-on-white` | `#` 1×1 `--lego-red` |
| The way in | `the-way-in` | `--room-white` | `#000` | `--label-on-white` | `##` 1×2 `--lego-blue` |
| No keyboard | `no-keyboard` | `--room-red` | `#fff` | `--label-on-red` | `##` 1×2 `--lego-yellow` |
| Out of the screen | `out-of-the-screen` | `--room-black` | `#fff` | `--label-on-black` | `##` 1×2 `--lego-red` |
| The box | `the-box` | `--room-blue` | `#fff` | `--label-on-blue` | `##` 1×2 `--lego-white` |
| The portal | `the-portal` | `--room-white` | `#000` | `--label-on-white` | `##` 1×2 `--lego-yellow` |

The cuts between rooms are hard: no gradient, no rule, no rounded corner. The intro and the way in are both white: one continuous wall, separated only by space. `footer.status` sits on white after the portal: `padding: 28px max(var(--gut), calc(50% - 560px)) 48px; border-top: 1px solid var(--line)`.

Wide layout from 960 px. Below 960 px, the narrow layout (section 6).

## 5. The brick (the one recipe)

Seen from straight above, light from the upper right by default, like Readymag's tiles. All bricks, heading markers and floating ones, use this. Checked in the host browser: `proto/bricks.png` (white, red, black and blue rooms) and `proto/bricks-lampleft.png` (lamp moved left).

```css
@property --lift{syntax:'<number>';inherits:false;initial-value:1}

/* the lamp: world.js moves --px/--py with the pointer (-1..1); default = upper right */
.page{--px:.6;--py:-.6;--sx:calc(var(--px) * -1.4);--sy:calc(var(--py) * -1.4)}
.s{--shade:.20;--side:.26}                                           /* white rooms */
[data-s="no-keyboard"],[data-s="the-box"]{--shade:.38;--side:.40}    /* coloured rooms: darker shadows */
[data-s="out-of-the-screen"]{--shade:0;--side:0}                     /* black: no visible shadow, the face carries it */

/* a 1×1 brick: set --b (side) and --c (colour) on the element */
.brick-1{
  width:var(--b);height:var(--b);
  background:
    radial-gradient(circle at 53% 47%, color-mix(in srgb,var(--c),#fff 9%) 0 calc(var(--b) * .28), transparent calc(var(--b) * .28 + .6px)),
    radial-gradient(circle at calc(53% + var(--sx) * 5%) calc(47% + var(--sy) * 5%), rgb(0 0 0 / .30) 0 calc(var(--b) * .285), transparent calc(var(--b) * .285 + .6px)),
    var(--c);
  box-shadow:
    inset calc(var(--sx) * var(--b) * .035) calc(var(--sy) * var(--b) * .035) 0 rgb(255 255 255 / .16),
    inset calc(var(--sx) * var(--b) * -.03) calc(var(--sy) * var(--b) * -.03) 0 rgb(0 0 0 / .12),
    calc(var(--sx) * var(--b) * .05 * var(--lift)) calc(var(--sy) * var(--b) * .05 * var(--lift)) 0 rgb(0 0 0 / var(--side)),
    calc(var(--sx) * var(--b) * .30 * var(--lift)) calc(var(--sy) * var(--b) * .36 * var(--lift)) calc(var(--b) * .45 * var(--lift)) rgb(0 0 0 / var(--shade));
}
/* a 1×2 brick: same, twice as wide, two studs at 26.5% and 76.5% (the shadow circle shifts by 2.5% in x, 5% in y) */
.brick-2{width:calc(var(--b) * 2);height:var(--b); /* background: two stud pairs, as proto/bricks.html .brick.two; box-shadow as .brick-1 */}
```

`.brick-1` and `.brick-2` are names for the recipe, not classes in the HTML: apply the declarations to the selectors in the tables below (a `:is()` list per recipe, or repeat them). The full working CSS for both is in `proto/bricks.html`.

**Flat pixels** (the identity's studless squares, and the restyled syntax): a square of `--p` in `--c1`, cloned with sharp box-shadows. One pattern, recoloured per room:

```css
/* pixel cluster: set --p, --c1, --c2, --c3, --c4 */
width:var(--p);height:var(--p);background:var(--c1);
box-shadow:
  calc(var(--p) * 2)    calc(var(--p) * -1.5) 0 var(--c2),
  calc(var(--p) * 3.5)  calc(var(--p) * 1)    0 var(--c4),
  calc(var(--p) * -1.5) calc(var(--p) * 2.5)  0 var(--c3),
  calc(var(--p) * 5)    calc(var(--p) * 3)    0 calc(var(--p) * -.3) var(--c1),
  calc(var(--p) * 1.5)  calc(var(--p) * 4.5)  0 calc(var(--p) * .3)  var(--c2);
/* --p: clamp(9px, .95vw, 14px). --c4 is #000 on white rooms, #fff on the others */
```

## 6. Layout, section by section

Every floating brick is a pseudo-element with `content:""; position:absolute; pointer-events:none; z-index:1` (hosts get `position:relative`). Positions use `50%` of the section (the screen centre) so they track the content column: the content's left edge is `calc(50% - 560px)`.

**Hard rule: no brick or pixel overlaps text, at any width from 360 to 2560.** Where a position below would collide, nudge it into the nearest empty margin or hide it at that width. Bricks may overlap images (on purpose, on corners).

### Intro (white)

```
 [bar]
 ■ red #-brick                                            ┌──┐ blue brick (margin)
 A sentence you                                           └──┘
 can build.                                    (H1, cols 1–12, left)
 ▪ An academy brief: LEGO meets OpenAI in Bricks of    ▫ ▪
   the Future, a museum where a sentence goes home       ▪   pixels
   as a box of bricks.            (strap, cols 1–8)
 ┌─┐
 └─┘ yellow   A generated picture weighs nothing. ...   (body, cols 1–6)
              A LEGO box is a picture too. ...
                              We designed a museum where one   (statement,
                                   turns into the other.        cols 7–12, right)
 ┌──────────────────────────────────────────────────────┐■ red brick on the corner
 │ museum.jpg, cols 1–12                                │
 └──────────────────────────────────────────────────────┘
 ▪ wall label
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `header.s` | `padding-top: clamp(56px, 7vw, 120px)` | `padding-top: 84px` |
| `h1` | cols 1–12, left | full |
| `h1 > .mk.hang` | the `#` brick (section 7) | same |
| `blockquote` | cols 1–8, margin-top `clamp(12px, 1.5vw, 28px)` | full |
| `p:nth-of-type(1)`, `(2)` | cols 1–6 | full |
| `p:nth-of-type(3)` | cols 7–12, `text-align: right`, statement size, margin-top `clamp(8px, 1.5vw, 24px)` | full, left, statement size |
| `figure[data-m="museum"]` | cols 1–12, plate, margin-top `clamp(24px, 4vw, 72px)` | full |

The first screen at 1440×900 is white, the H1 (two lines), the strap, and bricks. No photo until you scroll: that's Readymag's first screen, kept.

### The way in (white)

```
                                     ■■ blue ##-brick (right)
   ┌─┐ red brick                                 The way in   (H2, cols 5–12, right)
   └─┘
 ┌─────────────────────────────────────────────────────────────────┐
 │ facade.jpg, FULL BLEED, edge to edge                            │
 └─────────────────────────────────────────────────────────────────┘
                             The poster gives it a place and three months:  (cols 7–12, right)
                                       Palazzo Marignoli in Rome, 23.02 to 23.05.
 ┌──────────┐ ┌──────────┐■ ┌──────────┐
 │ poster-  │ │ poster-  │  │ banner   │   three squares, cols 1–4 / 5–8 / 9–12
 │ dates    │ │ line     │  │ (cropped)│
 └──────────┘ └──────────┘  └──────────┘
 The identity is a scatter of pixels ...      One poster says it in Italian: ...   ▪ ▫
 (body, cols 1–6)                               (statement, cols 7–12, right, bottom-aligned)
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `h2` | cols 5–12, `text-align: right`; its brick right-aligned (`margin-left: auto`) | full, left |
| `figure[data-m="facade"]` | `grid-column: full-start / full-end`; no label padding change except section 8's rule | full bleed |
| `p:nth-of-type(1)` | cols 7–12, right-aligned | full, left |
| `figure[data-m="poster-dates"]` | cols 1–4, row A | full width (both columns) |
| `figure[data-m="poster-line"]` | cols 5–8, row A | left column |
| `figure[data-m="banner"]` | cols 9–12, row A; `img { aspect-ratio: 1; object-fit: cover; object-position: 54% 50% }` (the banner stays in the middle; checked: `look/banner-crops.png`) | right column, same crop |
| `p:nth-of-type(2)` | cols 1–6, row B | full |
| `p:nth-of-type(3)` | cols 7–12, row B, right-aligned, statement size, `align-self: end` | full, left, statement size |

All three posters render square (`aspect-ratio: 1`): two are square already; the banner is cropped by CSS, not re-encoded.

### No keyboard (red room `#650202`)

```
 ■■ yellow ##-brick                          ┌────────────────────────┐
 No keyboard          (H2, cols 1–7)         │ console-stand.jpg      │ cols 7–12 and on
 Every work starts at one console.           │ FLOATS: edges dissolve │ into the right
 We gave it no keyboard.  (body, cols 1–6)   │ into the red room      │ margin, rows 1–3
 ┌────────────────────┐                      └────────────────────────┘
 │ console-sketch.jpg │  black plate, cols 1–6
 └────────────────────┘╲
                        ╰──▶ (hand-drawn white arrow)   A sentence is already on the screen,
                                                         with two words left open. ... (cols 7–12)
 ┌─────────────────────────────────────────────────────────────────────┐
 │ console.mp4, FULL BLEED, max 1600 px, FLOATS (no edges)            │
 └─────────────────────────────────────────────────────────────────────┘
 ┌───────────────────────────────────────────────┐ white brick on the corner
 │ keys.jpg, plate, cols 1–12                   │
 └───────────────────────────────────────────────┘
 Nobody needs to know what a prompt is.     (statement, cols 1–8, left)
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `h2` | cols 1–7, row 1 | full |
| `figure[data-m="console-stand"]` | `grid-column: 8 / full-end; grid-row: 1 / span 3; align-self: start`; floats (section 8) | full bleed, after the first paragraph |
| `p:nth-of-type(1)` | cols 1–6, row 2 | full |
| `figure[data-m="console-sketch"]` | cols 1–6, row 3 (or 4, below the stand's last row if they collide); plate | full |
| `figure[data-m="console-sketch"]::after` | the arrow (section 9) | hidden |
| `p:nth-of-type(2)` | cols 7–12, the row after the sketch | full |
| `figure[data-m="console"]` | `grid-column: full-start / full-end; justify-self: center; width: min(100%, 1600px)`; floats | full bleed |
| `figure[data-m="keys"]` | cols 1–12, plate | full |
| `p:nth-of-type(3)` (last) | cols 1–8, statement size | full |

### Out of the screen (black room)

```
                              ■■ red ##-brick (centred)
                           Out of the screen          (H2, centred)
        The result isn't a picture on a screen. It's a picture in bricks: ...  (cols 3–10, centred)
┌─┐                         ╔═════════════╗
└─┘ red                     ║ sculpture   ║  no frame, black on black, centred,
                            ║ .mp4        ║  width min(62vw, 720px)
                            ╚═════════════╝                                ┌─┐ blue
                         VISITOR        MACHINE                            └─┘
                         a sentence                                 ▪ ▫
                         ...  (diagram, centred block)                ▪
             The machine draws it. You build it.     (punch, yellow, centred)
 ┌───────────────────────────────────────────────────────────────────────┐
 │ close-up.jpg, FULL BLEED, flush with the bottom of the room           │
 └───────────────────────────────────────────────────────────────────────┘
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `h2` | cols 1–12, centred; brick centred (`margin-inline: auto`) | full, left |
| `p:not(.punch)` | cols 3–10, centred | full, left |
| `figure[data-m="sculpture"]` | cols 1–12, `justify-self: center; width: min(62vw, 720px)`; `video { background: #000 }`; no mask needed | `width: 100%` |
| `.code` | cols 3–10, `justify-self: center`; `pre { width: max-content; max-width: 100% }` | full; must fit at 360 without scrolling |
| `p.punch` | cols 1–12, centred | full, centred |
| `figure[data-m="close-up"]` | `grid-column: full-start / full-end`, margin-top `clamp(48px, 6vw, 112px)`; the section's `padding-bottom: 0`, so the photo meets the blue room edge to edge; its label sits over the photo's bottom-left corner on a black strip (`figcaption { position: absolute; left: max(var(--gut), calc(50% - 560px)); bottom: 0; background: #000; padding: 8px 12px 0 0 }`) | same |

### The box (blue room `#003A6E`)

```
                              ■■ white ##-brick (centred)
                                   The box               (H2, centred)
            The work would leave the museum in a box, printed for one visitor.  (cols 3–10, centred)
┌──┐                                                                        ┌──┐
└──┘  ┌──────────────────────────────────────────────────────────────┐      └──┘ yellow
red   │ box.mp4, FULL BLEED, max 1600 px, FLOATS: the box turns in   │
      │ the room itself                                              │
      └──────────────────────────────────────────────────────────────┘
          A serene stardust figure gently glowing during ▒twilight▒
            in an enchanted dreamscape with ▓whispering stars▓.      (box sentence, cols 2–11, centred)
                                                              ▪ ▫ ▪
       In the mock-up, that's the visitor's sentence. ...  (cols 3–10, centred)
 ┌───────────────────────────┐■
 │ box-sentence.jpg, plate   │      Inside are the bricks to build it at home.
 │ cols 1–7                  │      This one takes 1992.  (cols 8–12, bottom-aligned)
 └───────────────────────────┘
 ┌───────────────────────────────────────────────────────┐
 │ set.jpg, plate, cols 1–12                            │
 └───────────────────────────────────────────────────────┘
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `h2` | cols 1–12, centred | full, left |
| `p:nth-of-type(1)`, `(2)` | cols 3–10, centred | full, left |
| `figure[data-m="box"]` | full bleed, `justify-self: center; width: min(100%, 1600px)`; floats | full bleed |
| `blockquote` | cols 2–11, centred, box sentence size; its `>` marker hidden | full, centred |
| `blockquote strong` | the two words the visitor tuned, banded like the console's screen: `font-weight: inherit; padding: 0 .08em; box-decoration-break: clone; -webkit-box-decoration-break: clone`. First `strong` (twilight): `background: linear-gradient(transparent 50%, var(--lego-blue) 50% 96%, transparent 96%)`. Second (whispering stars): same with `var(--lego-red)`. Text stays white | same |
| `figure[data-m="box-sentence"]` | cols 1–7, plate | full |
| `p:nth-of-type(3)` | cols 8–12, same row as box-sentence, `align-self: end` | full |
| `figure[data-m="set"]` | cols 1–12, plate | full |

### The portal (white)

```
 ┌─────────────────────────────┐ ■■ yellow ##-brick
 │ portal-browse.jpg           │ The portal          (H2, cols 8–12, bottom-aligned)
 │ black plate, cols 1–7,      │ The works wouldn't stay in the museum. ...  (cols 8–12)
 │ rows 1–2                    │
 └─────────────────────────────┘
 In our mock-up, each product page quotes its      ┌─┐ blue
 sentence and signs it ... (cols 1–6)              └─┘
          ■┌───────────────────────────────────────┐
           │ portal.jpg, black plate, cols 4–12    │
           └───────────────────────────────────────┘
 We designed a shop where every product
 has an author: a visitor.               (closing line, cols 1–10)
 ▪ ▪ ▪   (the --- as three pixels: red, yellow, blue)
 Academy project, AANT, BA in Art Direction. index      ▪ ▫ pixels
```

| Element | Wide | Narrow |
| --- | --- | --- |
| `figure[data-m="portal-browse"]` | `grid-column: 2 / 9; grid-row: 1 / span 2`; plate | full, after the first paragraph |
| `h2` | cols 8–12, row 1, `align-self: end`, left | full, left |
| `p:nth-of-type(1)` | cols 8–12, row 2, `align-self: start` | full |
| `p:nth-of-type(2)` | cols 1–6 | full |
| `figure[data-m="portal"]` | cols 4–12, plate | full |
| `p:nth-of-type(3)` | cols 1–10, closing line size, margin-top `clamp(24px, 4vw, 72px)` | full |
| `.hr` | cols 1–12; hide the `---` text (`color: transparent; font-size: 0`); draw three flat pixels: `width:14px;height:14px;background:var(--lego-red);box-shadow:22px 0 0 var(--lego-yellow),44px 0 0 var(--lego-blue)`; margin-top `clamp(32px, 5vw, 80px)` | same |
| `p:last-of-type` | cols 1–12, closing small line | full |

### Narrow (below 960 px)

```css
@media (max-width:959.98px){
  .s{column-gap:0;padding-block:clamp(64px,14vw,96px);
     grid-template-columns:[full-start] minmax(var(--gut),1fr) [content-start] minmax(0,314px) 12px minmax(0,314px) [content-end] minmax(var(--gut),1fr) [full-end];}
  .s > *{grid-column:content-start / content-end;grid-row:auto;text-align:left}
}
```

- One column, source order, max 640 px, 16 px gutters at 360 to 600 px wide.
- Two-up only for `poster-line` (`grid-column: 2 / 3`) and `banner` (`grid-column: 4 / 5`), under `poster-dates` (full).
- Full bleed stays full bleed: facade, console-stand, console, box, close-up.
- Headings, body and statements left-aligned; the punch line and the box sentence stay centred.
- Floating bricks: only each section's `::before` (top-right corner, `top: 22px; right: var(--gut); --b: 40px`) and the bricks on figure corners (`--b: 30px`, kept inside the screen). Every pixel cluster is hidden except the `.hr`. Nothing smaller than 13 px.

## 7. Syntax: restyled, never grey

The site's signature is the visible Markdown. Here it becomes bricks and pixels; no grey syntax shows anywhere.

| Marker | Becomes |
| --- | --- |
| `h1 > .mk.hang` (`#`) | A 1×1 brick in `--lego-red`, `display: block`, above the heading's first word: `font-size: inherit; color: transparent; overflow: hidden; width: .36em; height: .36em; margin: 0 0 .2em; padding: 0; --b: .36em` + `.brick-1`. Aligned with the heading (left, right or centre) |
| `h2 > .mk.hang` (`##`) | A 1×2 brick, two studs, in the room's heading colour (section 4 table): `--b: .3em; width: .6em; height: .3em; margin-bottom: .22em` + `.brick-2` |
| intro `blockquote > .mk.hang` (`>`) | A flat pixel in `--lego-red`, inline before the first word: `display: inline-block; font-size: inherit; color: transparent; overflow: hidden; width: .42em; height: .42em; margin: 0 .4em .05em 0; vertical-align: baseline; background: var(--lego-red)` |
| the-box `blockquote > .mk` | Hidden |
| `p.punch > .mk` (`==`) | Hidden |
| `.code .fence` (```` ```logic ````) | Hidden |
| `figcaption` (`![alt](file)`) | A wall label: `order: 2` under the media (figure is `display: flex; flex-direction: column`), `margin-top: 10px; font-size: 0` (hides the `![`, `](`, path and `)`), `.alt` at label size in the room's label colour, `max-width: 46ch`; `.alt::before` is a flat pixel: `content: ""; display: inline-block; width: .6em; height: .6em; margin-right: .6em; background: var(--pix)` with `--pix` red on white rooms, yellow on red, black and blue rooms |
| `.hr` (`---`) | Three flat pixels (the-portal table) |

On full-bleed figures the label lines up with the content column: `figcaption { padding-inline: max(var(--gut), calc(50% - 560px)) }`.

## 8. Images

Two treatments, one rule: **objects float, documents hang.**

- **Floats** (the object in its own room, no visible edge): `console-stand`, `console`, `box`, and `sculpture` (black on black, needs nothing). The figure's background is the room; `img`/`video { background: transparent }`; the media gets a feathered mask so its rectangle dissolves:
  ```css
  figure:is([data-m="console-stand"],[data-m="console"],[data-m="box"]) :is(img,video){
    -webkit-mask-image:radial-gradient(ellipse 52% 56% at 50% 47%, #000 60%, transparent 100%);
            mask-image:radial-gradient(ellipse 52% 56% at 50% 47%, #000 60%, transparent 100%);}
  ```
  Tune the ellipse per clip until no edge, corner or seam shows (the console clip darkens to `#370000` in its bottom-right corner; the stand render's floor glows `#FF3F48`: let it fade to a pool of light, don't fight it). The mask also clips a focus outline, so move focus to the wrapper media.js adds: `video.loop:focus-visible { outline: none } .frame:has(> video:focus-visible) { outline: 2px solid currentColor; outline-offset: 6px }`.
- **Hangs** (scenes and documents, like prints on a wall): museum, facade, posters, banner, sketch, keys, close-up, box-sentence, set, portal-browse, portal. Hard edges, no radius, no border, no shadow (Readymag had none). On coloured rooms they sit flat on the colour.
- `figure.narrow` (the sculpture) loses the frame's 440 px cap: width as in its table.
- The loop tag (`pause` / `play`, media.js) keeps the frame's style.
- Bricks on corners: museum (red, top right), poster-line (yellow, top edge at 62%), keys (white, top left), box-sentence (yellow, top right), portal (red, top left). Section 9 has sizes.

## 9. Floating bricks and motion

### Placements (wide)

`--b` for floating bricks scales: big `clamp(44px, 6.4vw, 104px)`, medium `clamp(36px, 4.6vw, 80px)`, small `clamp(28px, 3.4vw, 60px)`. `L` = `left: max(10px, calc(50% - 580px - var(--b) * 1.3))` (the left margin), `R` = `right: max(10px, calc(50% - 580px - var(--b) * 1.3))` (the right margin).

| Host | What | Colour | Size | Position (wide) |
| --- | --- | --- | --- | --- |
| `header.s::before` | 1×1 | blue | big | R, `top: clamp(24px, 4vw, 72px)` |
| `header.s::after` | 1×1 | yellow | medium | L, `top: 60%` |
| `[data-s="intro"] blockquote::after` | pixel cluster | c1 red, c2 blue, c3 yellow, c4 black | | `left: calc(100% + 8%); top: 15%` (the empty cols 9–12) |
| `figure[data-m="museum"]::before` | 1×1 | red | medium | `top: calc(var(--b) * -.5); right: calc(var(--b) * -.35)` |
| `[data-s="the-way-in"]::before` | 1×1 | red | medium | `left: max(16px, calc(50% - 470px)); top: clamp(80px, 9vw, 170px)` (the empty left of the H2 row) |
| `[data-s="the-way-in"]::after` | pixel cluster | red, blue, yellow, black | | R, `bottom: clamp(40px, 5vw, 80px)` |
| `figure[data-m="poster-line"]::before` | 1×1 | yellow | small | `top: calc(var(--b) * -.55); left: 62%` |
| `[data-s="no-keyboard"]::before` | 1×1 | blue | medium | L, `top: 44%` |
| `[data-s="no-keyboard"]::after` | pixel cluster | yellow, white, blue, white | | R, `top: 74%` |
| `figure[data-m="keys"]::before` | 1×1 | white | medium | `top: calc(var(--b) * -.5); left: calc(var(--b) * -.4)` |
| `[data-s="out-of-the-screen"]::before` | 1×1 | red | big | L, `top: 26%` |
| `[data-s="out-of-the-screen"]::after` | 1×1 | blue | medium | R, `top: 44%` |
| `.code::after` | pixel cluster | yellow, red, white, white | | `left: calc(100% + 40px); top: 30%` |
| `[data-s="the-box"]::before` | 1×1 | yellow | big | R, `top: 30%` |
| `[data-s="the-box"]::after` | 1×1 | red | medium | L, `top: 52%` |
| `[data-s="the-box"] blockquote::after` | pixel cluster | yellow, red, white, white | | `right: -4%; bottom: -.4em` |
| `figure[data-m="box-sentence"]::before` | 1×1 | yellow | small | `top: calc(var(--b) * -.5); right: calc(var(--b) * -.4)` |
| `[data-s="the-portal"]::before` | 1×1 | blue | medium | R, `top: 42%` |
| `[data-s="the-portal"]::after` | pixel cluster | red, blue, yellow, black | | R, `bottom: clamp(40px, 6vw, 96px)` |
| `figure[data-m="portal"]::before` | 1×1 | red | medium | `top: calc(var(--b) * -.5); left: calc(var(--b) * -.4)` |

Axis-aligned, never rotated (Readymag's tiles are square to the page). About 20 bricks and 6 clusters over the whole page: a scatter, not a pattern.

### The arrow

`figure[data-m="console-sketch"]::after`: `content: ""; position: absolute; left: calc(100% + 12px); bottom: -18%; width: clamp(96px, 9vw, 150px); aspect-ratio: 160 / 180; background: url(arrow.svg) center / contain no-repeat`. A hand-drawn white stroke, from beside the sketch, curving down and pointing right toward the running console: Readymag's "drawn, then real" arrow. Rotate it a few degrees if the layout needs it to point at the loop. Hidden below 960 px. `arrow.svg` is ready (`assets/arrow.svg`, 5 px white stroke, round caps).

### Motion

All of it is in `world.js` plus CSS keyed to the classes it sets. Without the script, or with `prefers-reduced-motion: reduce`, there's no `bricks-live` class: every brick is simply there, the shadows fall down-left, nothing moves.

1. **The lamp** (desktop, fine pointer): `world.js` sets `--px`/`--py` (-1 to 1) on `#page` from the pointer, once per frame. Every brick's stud crescent and shadow swing away from the pointer. No transition: it tracks the hand directly. This is Readymag's scrubbed image sequences, rebuilt in CSS.
2. **Bricks snap** when their host reaches the screen (`world.js` adds `placed` to `.s`, figures, blockquotes and `.code` once, 12% before they're fully in):
   ```css
   .bricks-live :is(.s,figure,blockquote,.code):not(.placed)::before,
   .bricks-live :is(.s,figure,blockquote,.code):not(.placed)::after,
   .bricks-live .s:not(.placed) .mk.hang{opacity:0}
   @keyframes snap{
     0%  {opacity:0;transform:scale(1.3);--lift:3.4}
     55% {opacity:1;transform:scale(.95);--lift:.7}
     78% {transform:scale(1.02);--lift:1.05}
     100%{transform:none;--lift:1}
   }
   /* every brick: */  animation:snap 340ms cubic-bezier(.2,.8,.3,1) both;
   ```
   A brick drops from above the plate (big, shadow far and soft), presses in, clicks. Delays inside a section: the heading brick 0 ms, `::before` 80 ms, `::after` 160 ms, figure-corner bricks 120 ms after their figure is placed.
3. **Pixels pop** in steps, like a screen: `@keyframes pop { from { opacity: 0; transform: scale(.4) } to { opacity: 1; transform: none } }`, `animation: pop 210ms steps(3, jump-start) both`, for every pixel cluster and the intro's `>` pixel (the `.hr` pixels don't animate: nothing observes them). Pixels step, bricks click: the screen turning into bricks, in motion.
4. Loops: media.js as everywhere (play while half on screen).

Nothing else moves: no parallax, no scroll-linked effects, no hover animation on images.

### world.js

Ready as `assets/world.js` (1105 bytes, 617 gzipped): adds `bricks-live` to `<html>` unless reduced motion; an IntersectionObserver adds `placed` to `.s, .s figure, .s blockquote, .s .code`; on `(hover: hover) and (pointer: fine)`, a passive `pointermove` writes `--px`/`--py` on `#page` through `requestAnimationFrame`. It touches nothing else.

## 10. Grain and the rest

- **Grain:** off (`#grain { display: none }`). LEGO is clean, glossy plastic; film grain would make it look printed.
- **Status line:** small Inter on white (section 3), file name `#000`, the rest `#5c5c5c`, history link underlined.
- **Focus:** 2 px outline in the room's ink, offset 3 px. Loops: on the wrapper (section 8).
- **z-index:** bricks 1, labels on photos 2; everything under 40.
- **No transforms or filters** on `html` or `body`; bricks and figures only.
- **Print:** bricks hidden, rooms printed white with black text.
- **Raw view** (`#raw`, outside `main`): leave the frame's styling; it reads on the white paper.

## 11. Must-feel checks

What I'll look for in the built page, desktop 1440×900 and phone 390×844:

1. **First screen is a white baseplate.** Pure white edge to edge under the bar, no photo; "A sentence you can build." in two lines of black Inter Display Bold, about 138 px, left; a red 1×1 brick sitting on top of the "A"; a big blue brick in the top-right margin and a yellow one in the left margin, both with soft shadows falling down-left.
2. **The bricks read as LEGO from above,** not as coloured squares: square face, one round stud, a dark crescent on the shadow side, a cast shadow. Moving the mouse from the right edge to the left swings every shadow from the left to the right. With reduced motion, nothing moves.
3. **Four hard cuts, in this order:** white, red `#650202`, black, blue `#003A6E`, white. Each room runs edge to edge; no gradient, line or gap between rooms.
4. **Objects have no rectangle.** The console on its stand, the running console and the turning box dissolve into their room: no edge, corner or seam visible on a calibrated screen. The sculpture spins on black with no frame. Documents (sketch, keys, posters, portal) hang as hard-edged plates.
5. **The alignment zig-zags like Readymag:** H1 left; "The way in" right; "No keyboard" left with the console floating right; "Out of the screen" and "The box" centred; "The portal" right of its image.
6. **The box sentence is the box's print, live:** one big centred block of white Inter Display Bold on blue; "twilight" on a blue band, "whispering stars" on a red band, nothing else coloured.
7. **No grey syntax anywhere.** `#` is a 1×1 brick, `##` a 1×2 with two studs, `>` a red pixel, `---` three pixels; captions are small wall labels with a pixel, in the room's label colour.
8. **The phone is designed, not shrunk:** at 390 wide, body 18 px, H2 44 px, no text under 13 px (the logic diagram is the one exception: a drawing, 10.5 px at 390, 9.7 px at 360, so its 52 columns fit), no brick on any text, no sideways scroll; the posters become one big square and two small ones; the diagram fits without scrolling.
