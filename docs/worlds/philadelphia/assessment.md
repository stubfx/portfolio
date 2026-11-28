# Philadelphia on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/14/ (page 14, advertising). Rendered in the host's Chromium at 1440×900 and 390×844, scrolled slowly; screens in `rm/` (`desk-01`…`06`, `phone-01`…`02`). Styles read with `getComputedStyle`.

The page is one 1440 px canvas, 3887 px tall. Readymag has no phone layout for it: at 390 px the whole canvas is scaled to 27 %, so the 13 px text renders at about 3.5 px. The Vimeo case film didn't play in the host browser (Vimeo answered "We couldn't verify the security of your connection"), so I judged it by its title, its length (81 s, from Vimeo's public oEmbed) and its thumbnail.

## What it shows, in order

1. **The board** (`01.png`), 1189×669 at the top, as a card with rounded corners (about 16 px) and a soft shadow on the blue. It's a whole presentation board: on the left half, on Philadelphia blue, the headline "From invisible to indispensable." in a fat white script, then "Context" and "Idea" in small Inter. Down the middle, a white ribbon of cream cheese snakes from top to bottom, and the book's cover lies on it, tilted: *Philly d'autore, Vol. 1, Philadelphia recipe book*, the cooks' signatures in gold, "Created in collaboration with your favorite local restaurants." On the right half, on off-white, "Executions" (editorial, digital, social & PR) and thumbnails of the spreads, the website and three stories. **The ribbon is the border between the blue half and the white half.**
2. **"Casefilm"**, a white puffy script title (an image), then the Vimeo film at the board's width.
3. **"Problema"**, a card on the left: the same blue as the page, raised only by a large soft shadow. A ribbon with a hand at its end reaches in from the right edge (rotated 180°), toward the card.
4. **"Concept"**, the same card on the right, zig-zagging; a second ribbon (the same drawing) reaches in from the left edge.
5. **"Data e Insight"**, a white card at full width, the title in blue puffy script, four centred lines of numbers in black Inter.
6. **The white gallery**: the page turns white. On the left, the website in a browser frame, then three phone stories in a row; on the right, the four book spreads tossed in a diagonal pile, overlapping (appetizer, mini cheesecakes, soups and salads, "Craving something on your break today?").

## Palette

| Hex | Where |
| --- | --- |
| `#104098` | The page (computed `rgb(16,64,152)` on the background widget and the cards); the board's left half is the same blue (`#104097` in the image) |
| `#0E3A8C` → `#0F3F97` | The card and board shadows, sampled where they fall on the blue |
| `#033898` / `#003593` | The "print blue": the Vimeo frame, and the pages of the spreads |
| `#F7F7F7` | The board's right half |
| `#FFFFFF` | The data card, the gallery section from y 2735, the ribbon's lit side and the title lettering |
| `#D7DADF` → `#AEB2C3` | The ribbon's shading: a cool grey-lavender, applied as stipple (a sprayed grain) |
| `#F2EBDE` / `#E8DFD1` | Whipped cream cheese (the "Craving" spread): the only warm white |
| `#A59E3F` | The cooks' signatures on the cover (a muted gold) |
| `#FDAA00` | The tortilla chip in the appetizer spread |
| `#000000` | The numbers on the data card |
| `#7FFF00` | Readymag's hamburger and up-arrow: the old site's navigation, not this project |

## Type

| Font | Computed | Carries |
| --- | --- | --- |
| Inter | 400, 13 px / 16 px, tracking normal, no case transform; white on blue, black `#000` on white, left aligned in the cards, centred on the data card | All live text: the Italian problem and concept, the four numbers |
| A fat connected script (images only) | Bold, slightly slanted, round terminals; white with a grey-blue bevel and a soft drop, like piped icing ("Data e Insight" in blue with a white highlight) | Every title: Casefilm, Problema, Concept, Data e Insight, and on the board "From invisible to indispensable.", Context, Idea, Executions |
| Philadelphia's own lettering (in the pictures) | A brush script for "Philly d'autore", a condensed sans for the logotype, a heavy grotesque in the cheesecake spread | The product |

Readymag also loads Bebas Neue, Inria Serif and JetBrains Mono for the rest of the site; none is used on this page. The title script is baked into PNGs, so its name isn't recoverable; it's commercial or Readymag's, not open. The closest open face is **Oleo Script Bold** (Google Fonts "Oleo Script", OFL): the same bold, round, connected letters, the plain slanted I, the single-storey g. It takes the piped bevel in CSS as well as the images did. The pairing is the point: a fat, edible script for the voice of the brand, a plain sans for the facts.

## Composition

- **No grid, but a clear centre column**: everything sits in one 1189 px column (x 125 to 1314); the cards are half that column (703 px), alternating left and right in a zig-zag, overlapping its centre line.
- **Edges are where the character lives**: the two ribbons enter from outside the canvas, cropped by the page edge, their hands reaching for the text. The ribbon on the board also runs off the top and bottom of its frame.
- **Depth without lines**: no borders anywhere. Cards and the board float on long, soft navy shadows. The blue cards on the blue page exist *only* as shadows, which on a page about an invisible ingredient is exactly right.
- **Scale contrast is weak**: titles are 70–100 px tall images, but the body is 13 px; the numbers, the strongest material, are the smallest text on the page.
- **Rhythm**: board, film, two cards, a white card, then a white gallery. Blue for the argument, white for the work. The gallery is a loose collage: the website and phones in a tidy left column, the spreads in a tossed pile on the right.
- **Images**: cut out and placed, never cropped into boxes; the mock-ups keep their own soft shadows, so the spreads look like books lying on a white table.

## Motion and interaction

None of its own: Readymag's default fades, the Vimeo player, the site menu.

## The feeling

**Friendly, creamy, brand-blue, edible.** A packaging world more than an ad agency deck: soft volumes, sprayed grain, a cheerful script, everything rounded.

What makes it, and must survive:

1. **Philadelphia blue, edge to edge**, with white as the second voice. The page turns white when it reaches the work.
2. **The ribbon of cream cheese as the divider and the character**: on the board it separates blue from white; with a hand, it reaches in from the page edge.
3. **The fat piped script** for every title: white, bevelled, soft-shadowed, as if squeezed out of a bag.
4. **Blue cards on blue, visible only by their shadow**, and the white card for the data.
5. **Spreads tossed in a pile**, cut out, with their own shadows.

## What was weak and can go

- The phone view: a scaled canvas, unreadable.
- 13 px body text under 100 px titles; the four numbers set as plain small lines.
- Titles as images (no live type, no translation, soft at 2×).
- The whole story baked into one board image in tiny type, and the board's thumbnails repeating the gallery.
- Two identical ribbons used as decoration; once, with intent, is stronger.
- The lime-green Readymag menu, which fights the blue (it's the old site's chrome, gone anyway).
- Italian text in the cards and English on the board: the page now speaks one language.
