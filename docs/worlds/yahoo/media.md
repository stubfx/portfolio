# Yahoo: media

Nothing for this page is in `content/media.json` yet: every line below is new. All ten are photos (`.jpg` content paths); none keeps transparency, none is a clip (the archive has no clips for this page). `A` = `~/porcofolio/readymag-archive/images/13-yahoo-all-you-can-eat/`, `M` = this folder's `masters/`.

| # | Content path | Source | Kind | Instructions |
| --- | --- | --- | --- | --- |
| 1 | `yahoo/storefront.jpg` | `M/storefront.png` (1440 × 923, RGB) | photo | Master made from `A/05.png` (1440 × 1213): `crop=1440:923:0:290`, cutting off the baked "The Concept" heading and paragraph (they end at row 263). The first media: the hero and the homepage card's cover. Stays 1440 wide (never upscaled) |
| 2 | `yahoo/fries.jpg` | `A/07.png` (1134 × 1005, RGB) | photo | As is |
| 3 | `yahoo/cookie.jpg` | `A/08.png` (657 × 563, RGBA, alpha all 255) | photo | As is (no real transparency, so `.jpg` is accepted) |
| 4 | `yahoo/burger.jpg` | `A/09.png` (657 × 563, RGBA, alpha all 255) | photo | As is |
| 5 | `yahoo/nuggets.jpg` | `M/nuggets.png` (657 × 582, RGB) | photo | From `A/10.png` (657 × 584): its first and last rows are semi-transparent (alpha 127), so `crop=657:582:0:1` |
| 6 | `yahoo/shake.jpg` | `M/shake.png` (657 × 563, RGB) | photo | From `A/11.png` (657 × 564): first row transparent, `crop=657:563:0:1` |
| 7 | `yahoo/bag.jpg` | `M/bag.png` (1025 × 1146, RGB) | photo | From `A/14.png` (1027 × 1146): first and last columns semi-transparent, `crop=1025:1146:1:0`. Portrait: renders `narrow` |
| 8 | `yahoo/delivery.jpg` | `M/delivery.png` (1146 × 1145, RGB) | photo | From `A/15.png` (1146 × 1146): first row alpha 253, `crop=1146:1145:0:1` |
| 9 | `yahoo/neon.jpg` | `A/12.png` (1920 × 1024, RGB) | photo | As is (1920 wide). The neon lettering is part of the work |
| 10 | `yahoo/billboard.jpg` | `M/billboard.png` (437 × 280, RGB) | photo | Cropped from the summary board `A/01.png` (1920 × 1080): the inner photo of its top-right frame, `crop=437:280:1432:393`, inside the white frame and its rounded corners. Small on purpose: the world shows it at most 440 px wide, in a white frame |

Every master is opaque, so `media.mjs` takes them as `.jpg` with no `--bg`. The packs' printed lines ("Your top result for salty cravings!", "The only cookie you'll ever accept!") and the logos are part of the work, not added text.

## Commands

```sh
A=~/porcofolio/readymag-archive/images/13-yahoo-all-you-can-eat
M=<this folder>/masters
node media.mjs $M/storefront.png work/yahoo/storefront.jpg
node media.mjs $A/07.png work/yahoo/fries.jpg
node media.mjs $A/08.png work/yahoo/cookie.jpg
node media.mjs $A/09.png work/yahoo/burger.jpg
node media.mjs $M/nuggets.png work/yahoo/nuggets.jpg
node media.mjs $M/shake.png work/yahoo/shake.jpg
node media.mjs $M/bag.png work/yahoo/bag.jpg
node media.mjs $M/delivery.png work/yahoo/delivery.jpg
node media.mjs $A/12.png work/yahoo/neon.jpg
node media.mjs $M/billboard.png work/yahoo/billboard.jpg
```

Then copy `build/world.css` and `build/fonts/` into `content/work/yahoo/`, `page.md` to `content/work/yahoo.md`, and the card line (`card.md`) into `content/index.md`.

## Left out

| Source | Why |
| --- | --- |
| `A/01.png`, the summary board (as a whole) | A slide of baked paragraphs (background, idea, execution) at ≈ 12 px. Its facts are now live text in the story: the menu names, the app, the creators, the tagline (as the H1). Only the billboard photo is cut from it |
| The board's phone (a delivery app with the rings banner) | ≈ 350 px wide in the board and cut off at the bottom: too soft at any useful size, and it shows a third-party app's interface. The app is said in words, next to the delivery bag |
| The board's bottom frame (the planned special guest, a generated likeness of a real celebrity, holding a burger) | The page shouldn't imply a real person took part. The guest is left out of the text too |
| The board's row of news logos | Other brands' logos, decoration on the slide |
| `A/04.png`, the insight slide | Baked text. Its line is now the big quote; two of its three numbers are live text with dots drawn in CSS; the third ("90% … not part of the modern web") reads as invented and goes |
| `A/02.svg`, the "!" | Drawn in CSS instead (the bar and dot in the card, and the end mark), so it scales, takes any colour and can move |
| `A/03.png`, `A/06.png`, `A/13.png` | Fully transparent: empty Readymag widgets |
