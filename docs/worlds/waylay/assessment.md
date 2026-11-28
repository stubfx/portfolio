# WAYLAY on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/11/ (page 11, "advertising"). Rendered in the host Chromium (Playwright 1.64.1) at 1440×900 and 390×844, scrolled in 90 px steps, cookie banner dismissed. Screens: `rm/desk-01.png` to `rm/desk-20.png`, `rm/phone-01.png` to `rm/phone-12.png`. Computed styles: `desk-styles.json`, `phone-styles.json`.

## What the page is

One fixed 1440 px canvas, 17,637 px tall (about 20 screens), on a full-page black background widget. No grid system: every widget is placed by hand. It reads like a pitch deck laid end to end: a title card, then one claim per screen, each with one picture.

## Palette

| Hex | Where |
| --- | --- |
| `#000000` | The page, everywhere. The background widget is pure black, and most media are black-edged so they melt into it (the title loop, the lamp-and-grid stills, the vote photo, the printer composite, the sketch). |
| `#FFFFFF` | All headline words that aren't the threat, all body text. |
| `#E50914` | Netflix red (computed `rgb(229, 9, 20)`), the only accent. The last word of most headlines (TEASER, HOMEPAGE, APP, RISK IT ALL., LIVES.), the tagline's "you'll die for.", and bold keywords in the body (Netflix, live, interactive, voting, mini-games, 3 lives…). |
| `#B72118` / `#ACACAC` | Inside the media: the bear heads in the grid, red (out) and grey (still in). |
| `#ECECEC` | The lamp: the one light source, in the hero still, the app and the end. |
| `#395057` → `#1F2C32` | The cold TV glow around the vote photo, the only cool colour. |
| `#14191D` | The day-after photo's ground; it shows as a slate band edge to edge. |
| `#7FFF00` | The lime hamburger and back-to-top arrow. These belong to the Readymag site template (every page has them), not to this page. |

## Type

Only two families render on this page (the project's Google Fonts link also loads Inter, Lato, VT323, JetBrains Mono and Inria Serif for other pages; none is used here). Both are open: no substitution needed.

| Font | Computed | Carries |
| --- | --- | --- |
| **Bebas Neue** 400 (OFL, Google Fonts) | 128 px on a 100 px line (0.78), tracking 0, no transform (the face is caps only). Same size for every headline on the page. White, with the threat word in `#E50914`. Left-aligned in the split screens, centred in the centred ones. | Every headline: BRIEF, SOLUTION, IDEA, SOCIAL TEASER, A NEW HOMEPAGE, THE APP, USERS WILL VOTE THE FATE, AND THEY'LL RISK IT ALL., WITH THEIR OWN LIVES., GADGET. It is also the face of the work itself: "ARE YOU READY TO PLAY?" on the TV, "SCREAM TO JUMP" in the game, the WAYLAY title, the Netflix logotype. |
| **Montserrat**, variable (OFL, Google Fonts) | 19.99 px on a 24 px line (1.2), tracking 0. Set as weight 100 with `font-variation-settings: 'wght' 400` for running text and `'wght' 700` for emphasis. | The tagline (20 px, centred, under the title loop), every paragraph, line lengths of 500 px in the columns and up to 1,000 px when centred. Bold in red for keywords, bold in white once ("Black Mirror"). |

The pairing is Netflix's own: a tall condensed display cap (Netflix Sans and Bebas Neue are cousins) over a geometric sans. The contrast is all in scale and width: 128 px condensed caps against 20 px wide lowercase.

## Composition

- **No grid, two patterns.** Split screens (picture on one half, headline and paragraph on the other, alternating sides: BRIEF, SOLUTION, SOCIAL TEASER, THE APP, WITH THEIR OWN LIVES., GADGET) and centred screens (headline and paragraph centred over a full-bleed picture: IDEA, A NEW HOMEPAGE, USERS WILL VOTE THE FATE, AND THEY'LL RISK IT ALL.). The text column sits between x 200 and 1,245 on the 1,440 canvas.
- **Pictures bleed.** The title loop (1,598 px wide), the countdown (1,556), the homepage (1,440), the vote (1,440), the game (1,443), the day-after (1,444), the bear loop (1,914, cropped by both edges), the final still (1,440). The three-lives render hangs 266 px off the left edge. Nothing has a frame, a border or a shadow: everything comes out of the black.
- **One rotated picture:** the lamp-and-grid still beside SOLUTION is turned 90°, so the lamp becomes a vertical bar of light with the audience behind it, like a door opening. The best single idea on the page.
- **Scale contrast** is between the headline (128 px) and everything else (20 px). There is no second level: every headline is the same size, so the escalation in the words never shows in the type.
- **Rhythm:** title card → tagline → brief/solution/idea (three text screens) → countdown photo → teaser, homepage, app → the three-part sentence (vote, risk, lives) → day-after photo, posts → gadget → sketch → bear → lamp → title card again. It opens and closes on the same title loop: a bookend, like an episode's cold open and end card.
- **The sentence across three screens.** "USERS WILL VOTE THE FATE" / "AND THEY'LL RISK IT ALL." / "WITH THEIR OWN LIVES." is one sentence cut into three headlines, each a screen apart, getting redder as it goes (all white, then half red, then the last word red under the three-lives render). This is the page's engine.

## Motion and interaction

No scroll-triggered animation (widgets report no animation; pictures only have Readymag's default opacity fade on load). All motion is in four silent loops: the title card (WAYLAY glitching in over the Netflix logo and a bear, RGB split in cyan, yellow and red), the audience grid turning red under the lamp, the bear head going grey, black, then red with GAME OVER (inside the Instagram post), and the jointed bear swaying. No interaction beyond the template's menu.

## Phone

There is no phone layout. At 390 px Readymag shows the desktop canvas scaled to 0.53 and cropped: headlines are cut by the right edge ("IDI", "A N / HOME", "USERS WILL V", "AND THEY'LL"), body text renders at about 10.6 px, pictures are cut in half. The phone version was never designed.

## The feeling

**A dark room with one screen on, and a game that can kill you.** Cold, theatrical, a little cruel, and branded to the bone: it looks like Netflix about to do something it shouldn't.

What creates it, and must survive:

1. **Black edge to edge**, and media that glow out of it with no frames: one lamp, one TV, one phone screen at a time.
2. **Netflix red as the only colour, used for loss.** The red heads are the players who are out; the red word is always the threat (TEASER, RISK IT ALL., LIVES., you'll die for.). White is what's still alive.
3. **Bebas Neue caps against small Montserrat**: the campaign's own on-screen type, shouting, over a calm voice.
4. **The escalating sentence**, vote → risk → lives, one claim per screen.
5. **The bear and the lamp**: the grid of heads under one light, the head that turns red, the bear you get if you survive. It opens and closes the page.

## What was weak, and can go

- **The hook is whispered.** "A live event you'll die for." is the best line on the page and it sits at 20 px under the title loop, below the fold.
- **One headline size.** Every headline is 128 px, so "VOTE THE FATE" and "WITH THEIR OWN LIVES." weigh the same. The words escalate; the type doesn't.
- **Dead black.** Long empty stretches with nothing on screen (after THE APP, after the posts, between the sketch and the bear): black without tension.
- **Repetition.** The lamp and grid appear five times (rotated still, homepage hero, app screen, inside the post, final still).
- **Untranslated and unexplained.** "Una nuova home page, nel giorno del lancio." stays in Italian; the day-after photo has no line at all, so its point (viewers locked out, hunting for spoilers) is lost.
- **Not ours.** Black Mirror's cracked-smiley logo is the first picture after the tagline.
- **Soft pictures.** The 1,000 px bear loop shown 1,914 px wide; the printer photo cropped out of a slide.
- **Centred paragraphs at 1,000 px** with a 1.2 line height (IDEA): hard to read.
- **The end trails off**: sketch, blurry bear, still, logo, and no closing line.
- **No phone layout** at all.
