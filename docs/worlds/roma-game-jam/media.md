# Roma Game Jam: media

The page is new: **nothing is in `content/media.json` yet**, so every line below needs one `node media.mjs` run. `A` = `~/porcofolio/readymag-archive/images/16-roma-game-jam/`. `M` = this folder's `masters/` (made by `tools/masters.py` from the recovered SVGs and PNGs; copy them somewhere durable before encoding, the scratch disk gets cleared).

Order is the order in `page.md`.

| Content path | Source | Kind | Instructions |
| --- | --- | --- | --- |
| `roma-game-jam/wordmark.jpg` | `M/wordmark.png` (2400×1800), from `A/02.svg` | photo | The colour wordmark rendered from the SVG, cropped to its box, centred on a white 4:3 sheet at 60% of the width. Opaque, so `.jpg`, no `--bg`. The page multiplies it onto the white paper; the white sheet also gives the homepage card and the share image the whole mark (a 4:3 cover crop and a 1.91:1 share crop both keep it) |
| `roma-game-jam/grain-arch.png` | `A/01.png` (874×967, transparent) | png | As is. Portrait, so 874 px canonical; the PNG fallback steps down to fit 600 KB, the WebPs carry the grain |
| `roma-game-jam/grain-scribble.png` | `A/03.png` (844×460, transparent) | png | As is |
| `roma-game-jam/arch-blue.jpg` | `M/arch-blue.png` (1200×1200), from the live page's inline SVG (`M/arch-svg/arch-blue.svg`) | photo | Square, flat edges (the page rounds them). The arch tiles were not in the archive: pulled from page 16's live DOM |
| `roma-game-jam/arch-orange.jpg` | `M/arch-orange.png`, same | photo | Same |
| `roma-game-jam/arch-teal.jpg` | `M/arch-teal.png`, same | photo | Same |
| `roma-game-jam/arch-charcoal.jpg` | `M/arch-charcoal.png`, same | photo | Same |
| `roma-game-jam/arch-cream.jpg` | `M/arch-cream.png`, same | photo | Same |
| `roma-game-jam/pattern.jpg` | `M/pattern.png` (2400×895), from `A/14.svg` | photo | Rendered from the SVG with its 20 px corner radius removed (the page rounds the right corners only, the left edge bleeds) |
| `roma-game-jam/grid.png` | `M/grid.png` (767×481, transparent), the left half of `A/12.png` | png | Cropped to the construction grid with its 25x and 16x labels, 6 px margin |
| `roma-game-jam/clear-space.png` | `M/clear-space.png` (720×505, transparent), the right half of `A/12.png` | png | Cropped to the clear-space drawing, 6 px margin |
| `roma-game-jam/ground-charcoal.jpg` | `M/ground-charcoal.png` (1200×1200), from `A/04.svg` | photo | Square, the mark at 48% of the width, centred, flat edges. Cream mark on charcoal |
| `roma-game-jam/ground-blue.jpg` | `M/ground-blue.png`, from `A/07.svg` | photo | Same treatment. Cream on blue |
| `roma-game-jam/ground-orange.jpg` | `M/ground-orange.png`, from `A/05.svg` | photo | Cream on orange |
| `roma-game-jam/ground-teal.jpg` | `M/ground-teal.png`, from `A/10.svg` | photo | Cream on green |
| `roma-game-jam/ground-cream.jpg` | `M/ground-cream.png`, from `A/09.svg` | photo | Charcoal on cream |
| `roma-game-jam/ground-charcoal-blue.jpg` | `M/ground-charcoal-blue.png`, from `A/08.svg` | photo | Blue on charcoal |
| `roma-game-jam/ground-charcoal-orange.jpg` | `M/ground-charcoal-orange.png`, from `A/06.svg` | photo | Orange on charcoal |
| `roma-game-jam/ground-charcoal-teal.jpg` | `M/ground-charcoal-teal.png`, from `A/11.svg` | photo | Green on charcoal |
| `roma-game-jam/badges.jpg` | `A/15.png` (2080×1058, transparent rounded corners) | photo | `--bg #1e1e1e`: flatten the corners onto the charcoal, which is also the image's own ground and the jam section's, so it bleeds with no frame |
| `roma-game-jam/post-jury.jpg` | `A/16.png` (667×835) | photo | As is (opaque). Portrait: 667 px canonical. Shows a named person and a company logo baked in: see note |
| `roma-game-jam/pin.jpg` | `A/17.png` (1184×778) | photo | As is. The page crops it to 4:5 (desktop) or 3:2 (phone) with `object-fit:cover`; the pin stays centred |
| `roma-game-jam/post-mentor.jpg` | `A/18.png` (667×834) | photo | As is. Shows a named person: see note |
| `roma-game-jam/tote.jpg` | `A/19.png` (2996×2000) | photo | As is; 2400 px canonical |

Commands, from the repo root (masters copied to `~/exports/roma-game-jam/`, say):

```sh
node media.mjs ~/exports/roma-game-jam/wordmark.png work/roma-game-jam/wordmark.jpg
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/01.png work/roma-game-jam/grain-arch.png
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/03.png work/roma-game-jam/grain-scribble.png
for c in blue orange teal charcoal cream; do node media.mjs ~/exports/roma-game-jam/arch-$c.png work/roma-game-jam/arch-$c.jpg; done
node media.mjs ~/exports/roma-game-jam/pattern.png work/roma-game-jam/pattern.jpg
node media.mjs ~/exports/roma-game-jam/grid.png work/roma-game-jam/grid.png
node media.mjs ~/exports/roma-game-jam/clear-space.png work/roma-game-jam/clear-space.png
for g in charcoal blue orange teal cream charcoal-blue charcoal-orange charcoal-teal; do node media.mjs ~/exports/roma-game-jam/ground-$g.png work/roma-game-jam/ground-$g.jpg; done
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/15.png work/roma-game-jam/badges.jpg --bg '#1e1e1e'
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/16.png work/roma-game-jam/post-jury.jpg
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/17.png work/roma-game-jam/pin.jpg
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/18.png work/roma-game-jam/post-mentor.jpg
node media.mjs ~/porcofolio/readymag-archive/images/16-roma-game-jam/19.png work/roma-game-jam/tote.jpg
```

Then the world: `build/world.css` and `build/fonts/` (four woff2 and `ofl.txt`) into `content/work/roma-game-jam/`. No `world.js`, no CSS images.

## Left out

| Source | What | Why |
| --- | --- | --- |
| `A/13.png` | The partner strip: city crest, the wordmark, a tech brand, the academy, a regional body, a games publisher | Other organisations' marks, not the identity's design; the sources can't confirm the partnerships, and a portfolio page shouldn't imply them |
| `A/02.svg` as a separate transparent mark | | Used once, as `wordmark.jpg` on its white sheet |
| The tall Readymag tile shapes (`A/04.svg`, `A/09.svg` at 333×370) | | All eight lockups are re-rendered square so the grid has one rule |

## Notes for Luca

- **The two speaker posts show real people** (a name with a company logo on the jury post, a name and "web developer" on the mentor post), as the Readymag page did. The captions don't repeat the names. If either shouldn't be on the new site, drop that line and its sentence ("On the jury and mentor posts…" needs rewording); the row's grid columns in world.css (`post-jury` 1/5, `pin` 5/9, `post-mentor` 9/13) then need re-centring.
- **Whether the jam ran with this identity isn't in the sources.** The page only describes what the images show (the badges, the posts, the pin, the tote) and never says the event happened, how many came, or who sponsored it.
