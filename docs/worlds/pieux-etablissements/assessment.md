# Pieux Établissements: what the Readymag page does

Source: https://readymag.website/u2223839342/5522918/6/ (page 6, "graphic design"). Rendered on the host browser at 1440×900 and 390×844, scrolled screen by screen: `rm/desk-01.png` to `rm/desk-09.png`, `rm/phone-01.png` to `rm/phone-03.png`. Computed styles read from the text widgets and the shape widgets (`desk-styles.json`, `phone-styles.json`).

## In one line

A brand manual for a French Catholic institution in Rome, opened by a candlelit baroque painting: dark naves and gold light, then the clean white pages of the book of rules.

## Palette

Sampled from the computed styles (shape widgets) and the screenshots.

| Hex | Where | Notes |
| --- | --- | --- |
| `#000000` | The hero's ground, under the nave painting (the painting at 35% opacity) | The first screen is near black |
| `#15191D` | The identity's black: the mark, the wordmark, two full-width bands (construction, the mock-up gallery), one logo card | Not pure black: a cold ink with a hint of blue |
| `#FFD566` | The identity's gold: the inner arch of the mark, the 690 px band behind the logo cards, the hero's construction hairlines (at 50%) | The only colour on the page |
| `#FFFFFF` | Page ground and the manual sections (grid, sizes, clear space, partners) | Paper |
| `#A1A3A5` | Ink at 40% on white: the grid lines, the clear-space squares | Construction grey |
| `#CDCCCC` | The size labels (5cm … 2cm) | 1.6:1 on white: fails any contrast rule |
| `#D9D0C4` | The letterpress paper in the mock-up | Warm stock, the only warm "white" |
| `#557AA9`, `#A77C54` | Sky and Roman ochre in the last photo (the palazzo front) | The page ends in daylight |

The acid green of the hamburger and the back-to-top arrow is the Readymag site's shared menu, not this page.

## Type

| Font | Computed | Carries |
| --- | --- | --- |
| Inter (Readymag library; OFL) | 400, 16 px / 19 px, tracking normal, sentence case, `#000`, centred | The one Italian paragraph and the three value labels (Accogliere, Risplendere, Aiutare) |
| Inter | 400, 15.9 px / 19 px, `#CDCCCC`, centred | The size labels 5cm, 4cm, 3cm, 2cm |
| The wordmark (outlined in the SVGs, not live) | A humanist sans, semibold, upright, sentence case, four lines set flush right, leading about 1.03 | The name: Pieux / Établissements / de la France à Rome / et à Lorette |

The wordmark matches **Myriad Pro Semibold** (Adobe, commercial). Its open cousin, **Source Sans 3 Semibold** (Adobe, OFL), sets the four lines to the same widths within a few percent (`fontlab/cmp3.png`), so it can carry the identity's voice live.

Bebas Neue, Inria Serif and JetBrains Mono load on the page too, but only for the shared site menu. The page itself has one live typeface, at one size. Type carries almost nothing here: the artwork does.

## Composition

- A 1440 px canvas, 100 px side margins, 6362 px tall. Everything is centred on the page's middle. Bands run edge to edge; content sits inside the margins.
- The order, top to bottom:
  1. **Hero** (658 px): black, the nave painting at 35%, the white lockup in the centre with gold construction hairlines crossing it (four horizontals through the name, six verticals through the arch), the embassy's logo bottom left.
  2. **White**: the Italian paragraph (682 px wide, centred), then three arched paintings (200×299, a dark frame each), labelled with the three verbs.
  3. **Gold band**: six logo cards (400×235, 20 px gutters, 3×2): on a marble statue, on white, on marble, on black, on a painting, on `#15191D`.
  4. **White**: the lockup on its grid (66 × 30 modules: name 42, gap 4, arch 20, name 17 tall) on the left; the lockup at 5, 4, 3 and 2 cm on the right.
  5. **Ink band**: the construction: the name between hatched margins, the arch drawn from concentric circles on a square grid.
  6. **White**: clear space (X squares at the corners), then the partners row: the lockup, 2X, the Jubilee 2025, the French Embassy to the Holy See, Villa Medici, the Institut français, X between each; then the same row clean.
  7. **White**: the letterpress mock-up, 1240 px wide.
  8. **Ink band** (1382 px): the mock-ups in a 2+2+1 grid: brass plate on a green door, T-shirt on steps, the magazine La lettre on cobbles, scaffolding wrapped in the lockup inside a church, a concert banner on a palazzo front under a blue sky.
- Rhythm: dark, light, gold, light, dark, light, light, dark. Light and shadow in turn, like walking down a nave past windows.
- Scale contrast is all in the pictures. The text is one small paragraph.
- Images: cropped to fill their boxes, no overlaps, no bleed. The three value pictures are the only shaped crops (arches).

## Motion and interaction

None of its own: Readymag's 0.2 s opacity fade as widgets load. No scroll animation. On a phone, Readymag shows the desktop canvas scaled to 27%: the paragraph is about 4 px tall.

## The feeling

Solemn, warm, orderly. A church at dusk, and the book of rules that keeps its sign straight.

What makes it, and must survive:

1. **Chiaroscuro.** Dark baroque pictures where the light comes from one place, usually a door: the hero's nave ends in an arched door of light; Risplendere is a door opening onto light.
2. **The arch, everywhere.** The mark is nested arches (bands of one width: black, white, black, gold, and a black core twice as wide). The value pictures are cut as arches. On the magazine and the banner the arch frames a picture.
3. **One gold.** `#FFD566` is the only colour: the light inside the mark, the hairlines, the band. Everything else is ink and paper.
4. **The manual's order.** Modules, grids, centimetres, clear space, a partners rule. Precise, measured, centred.
5. **The lockup's shape.** Four lines of name set flush right against the arch, with a gap of 4 modules between them.

## What was weak and can go

- There is no story. One Italian sentence and three words. The page never says why an arch, what the gold is, who the eighteen buildings are, or that this is an academy brief.
- The text is tiny and centred; the size labels fail contrast.
- The six logo cards repeat what the mock-ups show in place, and the gold band is spent on them.
- The manual's numbers are baked into images, unreadable at any phone size; the phone page is the desktop shrunk.
- The gallery is a flat grid: the door plate, the best picture and the one that pays off the idea, gets the same weight as the T-shirt.
- The embassy's logo in the hero competes with the mark and is never explained.
- Clear space and the spacing diagram are manual pages, not moments.
