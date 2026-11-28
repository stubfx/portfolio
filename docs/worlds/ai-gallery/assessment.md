# AI gallery: assessment of the Readymag page

Source: https://readymag.website/u2223839342/5522918/15/ (page 15, menu group "visual design"). Rendered in the host Chromium at 1440×900 (16 screens, `rm/desk-01…16.png`) and 390×844 (5 screens, `rm/phone-01…05.png`); computed styles in `rm/desk-styles.json` and `rm/phone-styles.json`.

## What the page is

A gallery wall. Four series of AI images, each with a two-line label, hung one after another in a single centred column, bookended by WAYLAY's life symbol: a black cube turning in a white void at the top, the symbol alone in the dark at the bottom. 13,907 px tall at 1440 (about fifteen screens), with five short lines of text in all.

Order of the screens:

1. White void. A black cube tumbles in the middle, WAYLAY's life symbol cut into every face (`7FDI…mp4`). No title, no text. Lime burger menu top right.
2. **STYLE COHERENCE** + one mono line ("Strong experimentation background with MidJourney profiles…"), over a pale painted wash (the ruined hall, `01.png`) that fills the whole section edge to edge. The caped hero (`02`) at the full column width.
3. The rest of the painted series in a 2-up grid: soldier, horned fighter, horned warrior, cyborg, dancer, white-haired girl (`03`–`08`), then the dog (`09`) at full column width. The wash runs behind all of it, sky blue at the top, a pink floor at the bottom.
4. Back to plain white. **PULSE UP!** + "An entire project made from scratch with the use of AI." The key visual (`10`), the can in the rain (`11`), the Vimeo film (15 s), the numbered storyboard board (`13`), then the contact sheet of takes (`14`, hundreds of 50 px tiles).
5. The page turns black edge to edge: **CREDITS** in white + "Yes, you guessed it right! The entire 'Interstellar credits' section has been made with the use of ai…". The rose (`15`) at full column width, then twelve sepia frames in a 2-up grid (`16`–`27`), rose petals in every one.
6. White again, no text: nine toy Spartans in a 3-up grid of tall cells (`28`–`36`), then the astronaut loop (`L47…mp4`) cropped wide.
7. Black again, full bleed: the life symbol as the AI scenes change around it (`D_-m…mp4`, intro_ai_blackmirror). The page ends on it.

## Palette

| Hex | Where | Source |
| --- | --- | --- |
| `#FFFFFF` | Page body; the cube's void; Pulse Up and Spartan sections | computed `body` background |
| `#000000` | All text on white; the Credits section (a 1440×2720 shape widget); the closing clip's room | computed |
| `#FFFFFF` | Text on the black section | computed |
| `#D7D7D9` → `#F5F3F2` (mean `#E2E2E2`–`#EBECED`) | The painted wash behind "style coherence": `01.png` (a flat 40 % alpha) shown lighter still | sampled from `desk-02`, `desk-03`, `desk-04` |
| `#7FFF00` | Burger menu and back-to-top arrow | sampled; site chrome shared by every Readymag page, not this page's colour |

The works bring the rest, and each series keeps its own: the painted series is pale blue-grey with one red (`#BE3945`, navy shadows `#0E1C24`); Pulse Up is the brand green (`#36A431`, exactly, on the packshot) with lime and yellow; the Interstellar frames are sepia (`#EADFCF` lights), black and petal red (`#7E2A34`–`#98333F`); the toys are studio white (`#EDE9E5`) with crest red (`#AA251E`) and orange (`#BC5F1F`). The page itself only ever answers with white or black.

## Type

| Font | Computed | Case, tracking | Carries |
| --- | --- | --- | --- |
| **Bebas Neue** 400 (Google Fonts, OFL) | 96 px / 115 px (1.2), centred, `#000` or `#FFF` | Written in lower case ("style coherence"), rendered as capitals (Bebas has no lower case); tracking normal | The four section titles: STYLE COHERENCE, PULSE UP!, CREDITS |
| **JetBrains Mono** 400 (Google Fonts, OFL) | 20 px / 24 px (1.2), centred, `#000` or `#FFF` | Sentence case, tracking normal | The one line under each title |

Readymag's stylesheet also requests Inter, Lato, VT323, Montserrat and Inria Serif (the account's font list); none is used on this page (all "unloaded"). Both fonts in use are open, so the world keeps them.

The pairing is a label: a tall condensed title, a typewriter line under it, both centred. It reads like a museum wall label or a file name. Scale contrast is big (96 against 20), and there is almost nothing else.

## Composition

- **No grid but the column.** Everything hangs on one vertical axis: images in a 1040 px column (x 200–1240 at 1440, 72 % of the width), titles and lines centred on it.
- **Tight hang.** 10 px gutters between works (0.7 vw), square corners, no frames, no shadows (except the shadows baked into the storyboard board). Series in 2-up rows of 16:9; the toys in 3-up tall cells (340×490), cropped to portrait.
- **Rooms, by colour.** The background changes with the series: painted wash, white, black, white, black. Hard edges between them, no transition.
- **Scale rhythm:** one wide lead image per series (hero, key visual, rose, astronaut), then a dense grid. Title, line, lead, grid; four times.
- **Bookends:** the life symbol opens (black on white) and closes (light in the dark) the page, unexplained.
- **Phone:** Readymag scales the desktop canvas to 27 %. The mono line becomes about 5 px: unreadable.

## Motion and interaction

Only the clips move: the cube tumbling, the astronaut, the closing clip; they autoplay. Images fade in as they load. The Vimeo film plays in place. Nothing reacts to scroll.

Measured on the clips (relative luminance, any area over 25 % of a 10° field, at the size they're shown): the cube swaps the scenes on its faces every 2 frames, the astronaut is a new picture every 2 frames (100 pictures in 6.7 s), the closing clip cuts every 2 frames. All three flash more than three times a second (4.5, 5.5 and 4.5 by my count): over WCAG 2.3.1. They need re-timing before they autoplay anywhere.

## The feeling

**A clean white gallery that changes the colour of its walls for every series, and hangs the works close.** Calm, factual, a little cold. The works are loud; the page isn't.

What creates it, and must survive:

1. **The walls change with the work.** Each series gets a room in its own key (the painted wash, white, black). Edges are hard.
2. **One axis, held.** Everything is centred on one column, every title and line in the same Bebas + mono label. The frame never changes while the works do, which is the project's own point.
3. **The tight hang.** Thin gutters, square corners, same-size frames side by side, so the eye compares them and sees the look hold.
4. **The pale painted wash** behind the first series: the work becomes the wall.
5. **The life symbol as bookends**, black on white, then light in the dark.

## What was weak, and can go

- **The text says almost nothing.** "Style coherence", "Credits" and "Yes, you guessed it right!" are labels and a wink, not a story. The toys and the astronaut have no text at all.
- **One column, four times.** The rhythm never varies; by the third series it's a scroll of thumbnails.
- **Phone is a shrunken desktop**: 5 px text.
- **The cube opens the page without context.** It's WAYLAY's symbol, from another project, and it strobes.
- **Weaker images dilute the series**: the cyborg posing from behind (`06`) and the white-haired girl (`08`) read as fan service next to the soldier, the dog and the hero. Six frames prove the look as well as eight.
- **The board and the sheet are hung far apart**, so "eleven shots kept from hundreds of takes" never lands.
- **Strobing clips** (above).
