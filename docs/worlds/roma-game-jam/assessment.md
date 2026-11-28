# Roma Game Jam: the Readymag page, assessed

Source: https://readymag.website/u2223839342/5522918/16/ (page 16, menu group "Extra"). Shot in the host browser at 1440×900 (7 screens, `rm/desk-01…07.png`) and 390×844 (2 screens, `rm/phone-01…02.png`; Readymag's "Made with" badge covers the right half of the phone shots). 19 recovered media plus 5 inline SVG tiles that the archive missed (the arch on five colours, pulled from the live page into `work/tiles/`).

## What it is

A brand board with no words. The page never says what Roma Game Jam is, who made the identity or why. It shows the mark, its pieces, its colours, its rules, and the identity on things. Everything else is white space.

What the work itself shows (the story the new page tells):

- The wordmark stacks **Roma / game / jam**. The three words share one letter, and the mark draws that **m** three times, each differently: a solid block in blue (Roma), a scribble in orange (game) that runs over the a and the e around it, and soft, uneven arches in green (jam).
- The **a of Roma is an arch built from pixels**, with soft corners. On its own it is the symbol.
- Top to bottom the mark loosens: Roma is rigid blocks and pixels, game breaks into a scribble and a swashed e, jam goes round.
- Two shapes are pulled out and blown up with a **grainy airbrush**: the arch (blue) and the scribble (orange). Each badge carries a grainy m shape at its foot, in its own colour.
- Rules: a construction grid of 25 × 16 units; clear space of one arch on every side (the arch is drawn in each corner of the clear-space box).
- Colour: charcoal and cream, plus the three m colours. Eight lockups: on a colour the mark turns cream; on charcoal it takes the colour; plus cream on charcoal and charcoal on cream.
- Applications: three lanyard badges (giudice, mentor, jammer: orange, blue, green; fields "Nickname", "Team", "SuperSkill"); two speaker posts (GIURIA in orange, MENTOR in green) where a curve of colour cuts into a photo and the wordmark sits top right; an enamel pin on blue knit; a tote bag with the line **"play all day / jam all night"** on a green and an orange band; a partner strip on charcoal.

## Palette

| Hex | Where | Notes |
| --- | --- | --- |
| `#FFFFFF` | Page background (computed `rgb(255,255,255)` on the page and every widget) | Pure white, not the cream of the identity |
| `#1E1E1E` | Dark tiles, the badges' and pattern's ground, the partner strip | The identity's charcoal |
| `#3C3C3B` | The wordmark's letters in the colour version | Warm dark grey |
| `#F8F4E6` | The mark's light: cream letters on every colour, the cream tiles | Reads as off-white next to the page's pure white |
| `#567ABC` / `#5679B7` | The m of Roma; the blue tile | `#4E82E8` on the arch tile (brighter) |
| `#EB6840` / `#DB6F4B` | The m of game; the orange tile; the scribble's edge | Scribble core darkens to about `#C35634` |
| `#69BFA6` / `#68B49F` | The m of jam; the green tile | A mint green |
| `#CEDDF8` → `#9DB2DA` | The grainy arch: light rim to stippled blue core | An airbrush with noise, not a flat fill |
| `#7FFF00` | Readymag's menu icon and back-to-top arrow | Site chrome, not the identity: it clashes |

Contrast on white: blue 4.3:1, orange 3.2:1, green 2.2:1. On charcoal: green 7.6:1, orange 5.2:1, blue 3.9:1. Cream on charcoal 15.1:1.

## Type

There is **no live text on the page**: the computed-style dump found no visible text widget. The fonts in the document (Bebas Neue, Inria Serif, Inter, JetBrains Mono, all `unloaded`) belong to other pages of the Readymag site. All type lives inside the images:

| Where | What it looks like | Closest open font |
| --- | --- | --- |
| The wordmark | Custom lettering: heavy, wide, rounded geometric lowercase (R, o, g, a) with three drawn m's, a pixel arch for the a, a swashed e, a hooked j | Its base matches **Unbounded** ExtraBold (single-storey a, wide o, the j and g); the m's and the arch are drawn |
| Tote line, badge roles (giudice, mentor, jammer) | Heavy wide lowercase, single-storey a | **Unbounded** 800: compared side by side with the tote, it is the same design or a near twin |
| Speaker posts (GIURIA, ALESSANDRA CHIARAVALLI, MENTOR…) | Wide heavy grotesque capitals, tight leading | **Archivo** at width 125, weight 800 |
| Badge labels (Nickname, Team, SuperSkill), "web developer" | Small grotesque, mixed case | Archivo at normal width |

Pairing: a loud, wide, round display lowercase for what the event shouts, a wide grotesque in caps for names and roles. Both are open (OFL), so nothing commercial needs replacing.

## Composition

- **A centred 1040 px column** (x 200 to 1240 at 1440) on a 3-column grid of 333 px tiles with 20 px gutters. Everything inside is aligned and calm.
- **Bleeds at the moments that matter**: the giant grainy arch leaves the top-right corner (595 px wide, rotated 24°, starting above the page); the dark pattern tile starts at x = −507, so the left edge cuts it; the tote runs almost edge to edge (10 px margins). The rest stays in the column.
- **Rounded tiles everywhere**: every image and colour field has a 20 px radius (6% of a 333 px tile). It reads like app icons, game cartridges, keys.
- **Scale contrast**: on the first screen the wordmark is small (340 px, a quarter of the width) against two enormous grainy shapes. Then everything is tile-sized until the badges and the tote, which are big.
- **Order and rhythm**: cover (mark + two shapes) → colour lockups (8 tiles, 1 tall + 3 rows) → construction and clear space → partner strip → pattern (bleeding) beside the arch tiles (2 over 3, a stepped pile) → badges (wide) → posts, pin, post (a row of 3) → tote (full width, black). From white and airy to dark and dense: the page gets darker as it goes.
- **Whitespace**: generous between groups (about 100 to 150 px), tight inside groups (10 to 20 px gutters).
- **Phone**: Readymag scales the desktop canvas down; tiles become tiny, there is no phone layout.

## Motion and interaction

None in the content (no scroll animations triggered at any step). Only the site's lime burger menu and back-to-top arrow.

## The feeling

**A brand book that plays.** Clean, white, orderly, and then something bounces in from the edge.

What creates it, and must survive:

1. **White air and a small, perfect mark**, with two giant grainy shapes (the arch, the scribble) flying in from the edges, cut by the screen.
2. **Three colours with jobs**: blue, orange, green, one per m, used flat; charcoal and cream as the neutrals. The only texture is the airbrush grain inside the shapes.
3. **Everything is a rounded tile**, laid in a tidy grid. Toy-like, friendly, precise.
4. **Bleeds at a few chosen moments** (the arch, the pattern, the tote), so the grid feels alive rather than boxed.
5. **It goes from day to night**: white at the top, charcoal and black by the end, which is also what the tote says.

## What was weak and can go

- **No words at all.** The three m's, the pixel arch, the colour rule and the roles are never named, so most visitors would miss the idea. The new page names them in a few lines.
- **The tile grid of colour lockups** is a generic Behance board: one tall tile and odd sizes, no logic a visitor can read. Keep the tiles, give them a rule (one colour per column, its ground over charcoal).
- **The partner strip** shows other organisations' marks (a city crest, a regional body, two tech brands, the academy). It adds nothing about the identity and the page can't confirm the partnerships. Cut.
- **The posts and the pin squeezed into a row** of identical crops, the pin cropped hard. Keep the row, size it properly.
- **No phone layout**: everything shrinks to illegible tiles. Rebuild for phones.
- **The lime Readymag chrome** fights the palette. Gone (the shared header replaces it).
