# Yahoo, all you can eat, on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/13/ (page 13, menu group "advertising"). Rendered in the host browser at 1440×900 and 390×844 and scrolled slowly; screenshots in `rm/` (`desk-01…06`, `phone-01…02`). Computed styles in `rm/desk-styles.json` and `rm/phone-styles.json`.

## What it is

One canvas, 1440 × 5353 px: an academy brand brief for Yahoo, "All Yahoo Can Eat", a pop-up fast food joint where Yahoo's products become food. The order is a pitch deck: a summary board (background, idea, execution, all at once), the problem, the insight, the concept with the storefront, then a wall of food photography, a neon table, and two takeaway bags. Only two text blocks are live (the problem); everything else that speaks is baked into images.

The page has no motion. The only things that move are Readymag's own lime-green hamburger and back-to-top arrow.

## Palette

| Hex | Where |
| --- | --- |
| `#6001D2` | The page: Readymag's background widget (computed `rgb(96,1,210)`), the store's walls, the "!" in the problem card (`02.svg` fill). It is Yahoo's own brand purple ("Grape Jelly"), so the page *is* the brand. Sampled `#5C00CB` near the top edge (a faint vignette) |
| `#7D2EFF` / `#8135FE` | The lighter violet: the problem heading and text (computed `rgb(125,46,255)`), the glow at the top of the summary board |
| `#7421D8` → `#7C2EDA` | The concept's sky: the storefront image's own gradient, lighter towards the ground line |
| `#FFFFFF` | The problem card (1040 × 463, radius ≈ 10 px, soft shadow), the three insight cards, the frames around the board's two small pictures, all headings on purple |
| `#130033` | The night: a full-width shape (computed `rgb(19,0,51)`) behind the food grid, the neon table and the bags. The page turns dark exactly where the food starts |
| `#12002F` → `#6121CD` | The insight panel: a radial gradient, black-violet at the edges, purple in the middle |
| `≈ #52299E` | The packshots' studio backdrop (sampled `#4F299D`…`#5F48B2` across the five tiles). Every product sits on the same purple sweep |
| `#66B9C6`, `#4C51CE`, `≈ #E8973A` | The takeaway rings: teal, blue and orange around the logo on the bag, the delivery box, the window poster and the app banner |
| `#FEB415` / `#F2A53D` | The fries: the warmest thing on the page, and the only yellow |
| `#170E2E`, `#714884` | The neon table scene: dark grey-violet, and the sign's pink-white glow |
| `#AC98A9` | The pavement under the store |
| `#80FD00` | Readymag's navigation (hamburger, back-to-top). Not the project. Ignore |

## Type

Loaded on this page (`document.fonts`): **Inter 400 and 700**. Bebas Neue, Lato, VT323, JetBrains Mono, Montserrat and Inria Serif are listed by the site but not loaded here.

| Role | Face | Size / line height | Case, tracking, align | Carries |
| --- | --- | --- | --- | --- |
| "The problem" (live) | Inter, renders bold (computed weight reads 400 on the span; the 700 face is the one loaded) | 48 / 63 px | Sentence case, −1 px (≈ −0.02 em), left, `#7D2EFF` | The one live heading |
| Problem text (live) | Inter 400 | 20 / 28 px | −0.2 px, left, `#7D2EFF` on white | The only live paragraph |
| "The Insight", "The Concept" (baked into `04.png`, `05.png`) | Inter Bold | ≈ 48 px at 1440 | Sentence case, centred, white | Section titles |
| Insight and concept lines (baked) | Inter 400 | ≈ 20 px | Centred, white | The argument |
| Summary board text (baked into `01.png`) | A Futura-style geometric sans: bold caps labels (BACKGROUND, IDEA, EXECUTION), book-weight body set tight, and an italic for "Yahoo becomes edible, ready to be tasted by the new generations." | ≈ 11–13 px on screen | Caps labels with wide tracking | The whole brief, in one slide |
| Pack copy (printed on the products) | The same Futura-style face: "Your top result for *salty* cravings!", "The only cookie you'll ever accept!", with Yahoo's slanted "!" | n/a | Sentence case, centred | The campaign's voice: the web's words on food |
| Logo lockup | Yahoo's own wordmark, with "ALL" and "CAN EAT" in geometric caps | n/a | | The name |

Pairing: Inter is the deck's voice (neutral, UI-like); the Futura-style face is the campaign's voice (packs, board, tagline). The campaign face is either Futura PT (Adobe Fonts, commercial) or Yahoo's proprietary Yahoo Sans; I can't tell them apart at this size. Neither is open. **Closest open alternative: Jost** (OFL, Google Fonts), drawn after Futura, with a real italic. Inter is open (OFL).

## Composition

- **Grid:** none to speak of. Everything is centred on the 1440 canvas: cards 1040 or 1240 wide, 100 or 200 px from the edges. Headings centred, short paragraphs centred under them.
- **Scale contrast:** low. Every heading is ≈ 48 px; the type never gets big. The scale comes from the pictures: the storefront fills the width, the food tiles are large.
- **Cards:** rounded white rectangles with soft shadows on purple (the problem card, the insight cards, the frames on the board). It reads like an app's UI, or Yahoo's own homepage modules.
- **The "!":** the purple slanted bar and dot (`02.svg`) is the only graphic on the problem card, with a soft drop shadow. The same mark is painted up the storefront's tower (bar above, dot below), and split across the food boxes (a white bar on the lid, a white dot on the front). The page never says so.
- **Images:** the storefront is cut to the full width with a hard bottom edge (pavement into night). The food is a bento: fries tall on the left (cropped to a narrow tile), cookie, burger, nuggets and shake in a 2 × 2 on the right, ≈ 10 px gaps, radius ≈ 8 px. Then the neon table full width of the grid, then the two bags side by side.
- **Rhythm:** board, white card, dark panel, bright concept, storefront, then a hard cut to night for the second half: food, neon, bags. Day, then night.
- **Phone:** Readymag scales the desktop canvas down. The board text ends up around 5 px: unreadable.

## Motion and interaction

None. No scroll reveals, no hover, no video.

## The feeling

**Yahoo, finally loud: a purple, appetising brand deck that goes from daylight to a neon night.** Friendly, a bit cheeky, very on-brand.

What makes it, and must survive:

1. **Yahoo's purple, edge to edge.** `#6001D2` is the page, the store, the mark. Lighter violet glows at the top; the white text sits on it.
2. **White rounded cards on purple,** with soft shadows, and the purple "!" on the problem card.
3. **Food photography on one purple studio sweep,** packed tight in rounded tiles: a menu board.
4. **Day, then night.** Bright purple for the problem and the store; `#130033` from the food on, ending under a neon sign.
5. **The campaign's geometric voice and its jokes:** Futura-style type with the web's own words printed on food.

## What was weak, and can go

- **The story is baked into images.** The board and the insight slide carry most of the words in pixels: unreadable on a phone, invisible to search and to agents. All of it becomes live text, or goes.
- **The summary board front-loads everything** (background, idea, execution) before the problem is even stated, then the page repeats it. Cut; its facts move into the story where they belong.
- **No type scale.** Every heading is 48 px. The title and the punch line should be big.
- **The second half is silent.** The menu, the neon and the bags have no words: the pack jokes never surface, the split "!" is never explained, the media plan (restaurant, app, creators) is only in the board's small print.
- **Unsourced numbers.** The insight slide has three statistics. Two are kept and attributed to the deck; the third ("90% of people believe Yahoo isn't part of the modern web because it's not a social platform") reads as invented and goes.
- **A generated likeness of a real celebrity** (the planned special guest, in the board's bottom frame). Leave it out: the page shouldn't imply he took part.
- **The phone layout** is the desktop canvas shrunk.
- **Leftovers:** three empty transparent PNG widgets (`03.png`, `06.png`, `13.png`), and the lime Readymag navigation.
