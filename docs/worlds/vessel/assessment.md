# Vessel on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/5/ (menu label "packaging cd", graphic design group). Rendered in the host Chromium at 1440×900 and 390×844, scrolled slowly, every screen captured: `rm/desk-01.png` to `desk-08.png`, `rm/phone-01.png` to `phone-03.png`. Computed styles: `rm/desk-styles.json`, `rm/phone-styles.json`, and the text widgets' full style chains in `look/probe.json`.

## What the page is

A vertical run of 3D renders of the packaging, all set on the same dark floor with VESSEL tiled across it, broken twice by a short centred caption (CONTEXT, IDEA) and once by a collage of band photos. The page is 6,943 px tall at 1440 wide: one 1024 px Readymag canvas, centred, with the hero and the renders stretched edge to edge. Eight screens.

Order and rhythm:

1. **Cover** (`desk-01`): the record half out of its sleeve, full bleed (1440×790), on the dark VESSEL floor. Bottom right, a lockup set as an image (`02.png`): TWENTY ONE PILOTS in solid white over VESSEL in white outline, both in Bebas Neue, right-aligned, 322 px wide.
2. **CONTEXT** (`desk-01` bottom, `desk-02` top): heading and three lines of text, centred, across a 1,210 px measure. "The Balaclava." in bold on its own line.
3. **The reference wall** (`desk-02`, `desk-03`): five photos of the band and the balaclava, butted together at 8 px seams in a stair-step: a wide black-and-white shot top right (687 px), a small stage shot (413 px), a red room portrait (353×470), a press photo (545 px), and the MTV photo largest at the bottom (860 px). Black between them. Big empty black above and to the left.
4. **IDEA** (`desk-03` bottom): heading and one question, centred: "Is there a way to show their obsession through repetition?"
5. **The renders** (`desk-04` to `desk-08`), stacked with 17 px black seams: the record again (the same file as the cover, `01.png` = `08.png`), the lyric cards on their ring, two half-width perspective grids of cards side by side, a cropped strip of cards close up, a flat wall of cards repeating in rows, and the open box with the record, the cards and a second record.

No closing line, no credits. The Readymag site's own chrome sits on top: a lime-green hamburger top right and a lime-green up arrow bottom right (`#7FFF00`).

## Palette

| Hex | Where | Notes |
| --- | --- | --- |
| `#000000` | page background (`widget-background`), the seams between renders and photos | computed |
| `#0B0B0B` to `#1F1F1F` | the renders' floor: a vignette, darkest in the corners and under the objects (`#050505`), lightest top right | sampled from `01`, `09`, `13`, `14` |
| about `#1C1C1C` on `#141414` | the VESSEL tile on that floor, Bebas, solid and outline rows, rotated about -32° | sampled; 1.1:1, a texture, not text |
| `#FFFFFF` | all live text (headings and body), the lockup | computed `rgba(255,255,255,1)` |
| `#F2F2F2` (lit: `#D8D8D8`) | the sleeve, the box and the record labels: white paper with black type | sampled |
| `#111111` | the type on the sleeve and the box | sampled |
| `#CD2E21` | the balaclava's red straps (reference photo `03`), the red in the sleeve's window | sampled |
| `#9E1818` to `#6F0404`, `#D97C3D` | the sleeve window: the fire behind the masked figure | sampled |
| yellow `#BEBA72`, pink, green, purple | single cards only (the yellow VESSEL card, the green 3D card, the green-purple hollow VESSEL card) | accents inside the work, never in the page |
| `#7FFF00` | Readymag site nav (hamburger, back-to-top arrow) | chrome of the old site, not of this project |

The page itself is black and white. Colour lives only inside the work: the red of the tape and the fire, and the pops of the cards.

## Type

Readymag loaded more faces (Bebas Neue, Inria Serif, Inter, JetBrains Mono, Lato, Montserrat, VT323) for the whole site; this page's live text uses two, and its artwork uses two more.

| Face | Where | Computed | Carries |
| --- | --- | --- | --- |
| **Inter** (variable, `font-variation-settings:'wght' 700`; `font-weight` reports 400) | CONTEXT, IDEA | 36 px / 43 px, uppercase, tracking normal, white, centred | section labels. Generic Readymag default |
| **Montserrat** (`font-weight:100` on the element, `'wght' 400` through variation settings; "The Balaclava." at `'wght' 700`) | the two body texts | 24 px / 29 px, sentence case, tracking normal, white, centred, measure 1,210 px | the story, in three lines. Also a default |
| **Bebas Neue** (in the artwork) | the lockup image, the sleeve's tracklist, the box's VESSEL pattern, the floor tile | titles run together with no spaces in solid black; the times in outline; on the cover lockup, solid over outline | the project's real voice: condensed caps, solid against hollow |
| A geometric sans like **Futura** (in the artwork; single-storey a, pointed w) | the lyric cards | bold, sentence case, lines alternating solid and outline | the lyrics |

Pairing: the live text (Inter caps over Montserrat) is polite and doesn't belong to the work. The work's own pairing is Bebas for what the packaging says (track titles, the name) and a Futura-style geometric for what the songs say, and both use the same trick: **one solid, one hollow**. Futura is commercial; the open match is **Jost** (OFL). Bebas Neue is OFL already.

On phones Readymag shows the desktop canvas scaled to 27%: body text renders at about 6.5 px, the headings at about 10 px. Unreadable.

## Composition

- No visible grid. A centred 1024 canvas for text and the collage; everything else full bleed.
- Alignment: the text is centred; the lockup right-aligned in the cover's empty lower right; the collage a deliberate stair-step with 8 px seams.
- Scale contrast is all in the images: the renders are 1440 wide, the text is 24 to 36 px. There is no large type on the page except the lockup inside the cover.
- Whitespace: generous black between text and pictures (about 200 px), none between renders (17 px seams), so the second half reads as one continuous strip of product.
- Cropping: renders uncropped except one strip (`12.png` cropped to 1920×695 from y 193). Photos uncropped, butted.
- Overlaps: none. Every widget sits in its own rectangle.

## Motion and interaction

None of its own. Images fade in on scroll (Readymag default), the menu opens from the hamburger, the arrow scrolls to top.

## The feeling

**Obsessive and nocturnal: a fan's merch, shot in a dark room, saying its own name over and over.**

What creates it, and what must survive:

1. **The dark room.** Everything sits on the same near-black floor, `#000` to `#1F1F1F`; the page has no other ground.
2. **Repetition as texture.** The tracklist runs around the sleeve without spaces; VESSEL tiles the floor and the box; the cards repeat into a wall. The idea is visible before it is read.
3. **Solid against hollow.** TWENTY ONE PILOTS solid over VESSEL outlined; titles solid, times outlined; lyric lines alternating solid and outline. One rule, everywhere in the work.
4. **White paper in the dark.** The sleeve and the box are the brightest things on the page: black type on white, lit in a black room.
5. **One red.** The balaclava's tape and the fire in the window. Nothing else in the page is coloured.

## What was weak and can go

- **The live type.** Inter caps and Montserrat at 24 px, centred over 1,210 px: generic, and far from the work's own Bebas and Futura. The real typography was locked inside images.
- **The lockup as a picture** (`02.png`): text baked into an image. It becomes live type.
- **The duplicate cover.** `08.png` is the same file as `01.png`; the record appears twice.
- **The story stops at the question.** IDEA asks it; the renders never answer in words. What repeats, and how, is left to the viewer.
- **Phones.** The scaled canvas makes every word illegible.
- **The stage photo** (`04.jpg`) is 326×225: too small to show sharp at any useful size. It goes; the wall works with four.
- **The lime-green nav** was the old site's chrome, not this project's colour.
- **A factual slip**: the context calls Vessel an album that "puts together some of the best tracks" from the band. Vessel is a studio album (2013), not a compilation; the new copy doesn't repeat the claim.
- **Format**: the menu says "packaging cd", but every render shows records (vinyl) and a box. The new page says "packaging" and describes what the renders show.
