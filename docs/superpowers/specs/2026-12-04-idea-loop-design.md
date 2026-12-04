# The idea loop: the homepage's first video, replaced, and the punch line above it

2026-12-04. A small change. Draft for Luca's approval.

## Why

Luca, 2026-12-03: "the way is setup right now feels like that the ai spits out a lot of things, i choose one and it becomes the idea. that's not good, cause eventually that means that the ai is going to be able to do it on it's own. the idea has to be different: i do the stuff the same ways as before, with instruments that allow me to go faster."

Today's loop (`content/outcomes.mp4`, from `scripts/outcomes/`) has a machine fill a grid with outcomes on a beat. He keeps one, it floods red and becomes "idea". It says the machine invents and he picks. The new loop drops the machine and keeps only the idea: it comes first, and it's his.

The punch line right above the video changes with it (Luca, 2026-12-04: "we probably have to change the line above with something like 'the how is cheap now, the why is what matters the most'. how and why in bold."). Read top to bottom: the why matters most, then "idea", then "It starts here, before any tool."

## What ships

- **The loop:** 5.5 s, seamless, 1920×1080 at 60 fps (330 frames). Only the "idea" frame, in today's colours and type: the maroon field `#e64553`, "idea" in paper `#eff1f5` Archivo Black at 420 px, the black dot on the i. The letters drop in one after another with a squash (each lands at 0.22 + 0.07k s), and the dot lands last at 0.6 s with its bounce and a small shake of the word. The word holds, then from 4.65 s the dot and the letters drop out, and the field is empty again before 5.5 s, the same empty field as frame 0. The motion is the sketch's `lands()`, copied in the appendix with its numbers.
- **The line:** `![It starts here, before any tool.](idea.mp4)` in `content/index.md`, in place of today's figure line. The alt text is the line and nothing else.
- **Its place:** below the video, for this one figure. Same look as every caption (13 px mono, the alt in `--grey`, the markers in `--mk`). No text inside the frame.
- **The punch line:** `==The **how** is cheap now. The **why** is what matters most.==` in `content/index.md`, in place of `==The how is cheap now. The why isn't.==`. Two sentences, so it breaks between them as every punch line does.
- **Its bold:** the line stays DM Sans 600 in Maroon. "how" and "why" are set in the display face, Archivo Black at 400 with the h1's tracking (-0.045em): the face of the headlines, and of "idea" in the video right below. Plain bold can't show here: the site's DM Sans file carries weights 400 to 700 and the line already sits at 600.

## Luca's decisions

- Back to simple (2026-12-04): "no cool animation just the idea frame(as a video), animated, same colors, with a tiny line below."
- Motion: "lands, then holds" ("the first one").
- Line: "It starts here, before any tool." (option 3 of four).
- Placement: under the video as the caption (B), not burned into the frame (A).
- The punch line: "The how is cheap now. The why is what matters most.", with "how" and "why" in the headline face ("your words, option 3").
- The newspaper (The Daily Markdown) and the HAL9000 minigame are parked, not on the homepage.

## Approaches

**The concept**, over ten rounds of sketches (the whole flow is in memory for a note):
- paper, then blueprint, then screen, with a point, a hand or scars
- a HAL9000 knob machine: a console, turns, or two pointers per knob
- a playable minigame: free play, keep it yours, or say no
- a newspaper of the notes and the CV: spinning papers, a front page, or a paste-up
- three simple motions of the idea frame: lands then holds, almost still, still being tuned

Lands then holds won: it's the simplest, and it was already in the approved style.

**Where the line goes:**
- A, inside the frame: the line shrinks with the video, to about 8 px on a phone.
- B, the caption below: real text at any width, and the alt text too.

B won.

**How the caption gets below** (my call):
1. **In the renderer (picked).** The figure's HTML puts the `<figcaption>` after the video. The page reads in the order it looks: with CSS off, in reader mode, and in what agents copy. A node test pins it.
2. **CSS only.** Flex `order` on the figure moves the caption visually while the HTML keeps it first. It's cheaper, but the order you see and the order the HTML reads would differ.
3. **New Markdown syntax for "caption below".** The grammar is closed, and one figure doesn't earn a new rule.

**The punch line's words:** Luca's "the how is cheap now, the why is what matters the most", written as two sentences ("most" for "the most"). With a comma it would be one sentence, and it would wrap wherever the width falls instead of between sentences.

**The punch line's bold** (shown on the real build at 1440 and 390 px):
1. **Plain bold:** 700 in a 600 line, which barely shows.
2. **Lighter around the bold:** the line at 400, the words at 700. Clear, and it fits the current font file.
3. **The headline face for the bold (picked):** Archivo Black for "how" and "why". It's the strongest contrast, and it ties the two words to "idea" in the video.

A heavier DM Sans (800 to 900) would need a bigger font file for every visitor, so it was left out.

## Calls I made (check these)

1. **Which figure:** the homepage's figure right after its punch line. This is not a general rule. Three project pages (bricks-of-the-future, philadelphia, photoshop) also have a figure right after their punch line, and they keep the caption above.
2. **File name `idea.mp4`.** The name shows in the caption, so it reads `](idea.mp4)`.
3. **Not sample.** The new loop is encoded without `--sample`. The old one was sample, which makes the homepage's status line say "sample data", and that goes. This loop is the finished piece, not a stand-in.
4. **Poster at 2.5 s:** the word landed and still. It's what reduced motion shows, and it becomes the homepage's `og:image` (today `outcomes.jpg`).
5. **`scripts/idea/` replaces `scripts/outcomes/`** (`index.html` plus `render.py`, same shape). `outcomes.mp4` and its variants go with `node media.mjs --remove outcomes.mp4`. All of it stays in git history.
6. **"Sample animation, written as code." goes.** The line is the whole alt text.
7. **The bold rule is limited to pages that aren't worlds:** `html:not(.world) p.punch strong`, like the punch line's other rules. Four project pages already have bold in their punch lines (interstellar-credits, roma-game-jam, waylay, ai-gallery), and worlds set their own punch line. Today the rule reaches only the homepage.
8. **No extra bytes:** Archivo Black is already loaded on every page for the h1, and the font check already counts punch line text against the display face's glyphs.

## Constraints

- Zero dependencies. Frames are rendered through the Playwright server on the host, then ffmpeg (ffv1), then `node media.mjs <master> idea.mp4 --poster 2.5`, on Luca's machine, never in CI.
- The loop budget is 10 MB (with a warning at 6 MB). A flat-colour loop should land far below it.
- It has to be seamless: the frame at 5.5 s is the empty field of frame 0.
- Reduced motion keeps today's behaviour: the poster plus controls.
- Voice: no em dashes, facts only.
- Before pushing: `node --test`, then the full `test/e2e/check.py` on the exact commit. Push only when Luca agrees.

## Tests

- **Render:**
  - On the homepage, the figure right after the punch line has its `<figcaption class="below">` after the video. A project page's figure right after its punch line keeps the caption first.
  - A punch line of two sentences with bold words renders two sentence spans, each with its `<strong>`, the last two words glued.
- **Content:**
  - The homepage's first media is `idea.mp4`, with alt exactly "It starts here, before any tool.". No page references `outcomes.mp4`.
  - The homepage's punch line is exactly `The **how** is cheap now. The **why** is what matters most.`.
- **Style:**
  - `figcaption.below` has its 12 px gap on top and none below.
  - `html:not(.world) p.punch strong` sets `var(--display)` at weight 400.
- **E2E:**
  - On `/`, the caption's top sits below the video's bottom.
  - On `/`, the punch line's `strong` computes to Archivo Black. On `/work/ai-gallery/`, it keeps the world's own face (its `--bebas`).
  - The `punch` check (breaks between sentences, 360 to 2560 px), `loops`, layout shift and the rest of the suite still pass.
- **Before encoding:** a contact sheet of rendered frames, checked by eye. It covers the landing, the hold, the drop-out, and that the first and last frames match.

## Docs and memory

- **CONTENT.md:**
  - The homepage example's figure line and punch line.
  - One sentence on the caption exception (the homepage's loop shows its caption below).
- **DESIGN.md:**
  - The caption exception, where figures and captions are described.
  - The punch line: bold words in it are set in the display face on pages that aren't worlds (the paragraph and the type table's row).
- **BUILD.md:** the `![a](f.mp4)` row of the render table gets the exception, and `scripts/outcomes` becomes `scripts/idea` (the tools table, the tree, the command).
- **ADD-A-PROJECT.md:** the `scripts/outcomes/` example path.
- **Memory:** `motion-style-2d-punchy` names `scripts/outcomes/` as the reference. Point it to `scripts/idea/`.

## Not in scope

- **Non-goals:** the project pages' punch lines (their worlds style them), any other figure's caption, the newspaper, the minigame, the note about this rethink (it comes later, through ADD-A-NOTE.md and Luca's approval).
- **Anti-goals:**
  - anything that reads as the machine making the idea
  - literal hands, leftover scars, a dot that turns into something
  - a line too small to read on a phone

## Left to the builder

- `render.py`'s details, adapted from the outcomes one.
- The exact sheet times.
- How the renderer knows the figure (page path plus previous block, or equivalent), as long as the tests above hold.

## Appendix: the motion, from the sketch

Helpers as in `scripts/outcomes/index.html`:
- `layout`, `letter` (the i drawn as its stem only) and `dot`
- `ramp`, `easeInCubic`, `easeInBack`
- `spring(dt, f = 28, d = 14) = exp(-dt·d)·cos(dt·f)`

```js
function lands(ctx, t) {            // t in [0, 5.5)
  field(ctx);                       // fill MAROON
  const shake = t >= 0.55 ? 9 * Math.exp(-(t - 0.55) * 16) * Math.sin((t - 0.55) * 95) : 0;
  for (let k = 0; k < 4; k++) {
    const land = 0.22 + 0.07 * k, fall = ramp(t, land - 0.16, land), out = 4.7 + 0.045 * k;
    let dy = -900 * (1 - easeInCubic(fall)), sx = 1, sy = 1;
    if (t < land) { sx = 0.86; sy = 1.22; } else { const s = spring(t - land); sx = 1 + 0.22 * s; sy = 1 - 0.3 * s; }
    if (t >= out) { const e = easeInBack(ramp(t, out, out + 0.3)); dy += 1000 * e; sy *= 1 + 0.25 * e; sx *= 1 - 0.12 * e; }
    letter(ctx, k, { dx: shake, dy, sx, sy });
  }
  const tl = 0.6, f = ramp(t, tl - 0.18, tl);
  let ty = -900 * (1 - easeInCubic(f)), tsx = 1, tsy = 1;
  if (t < tl) { tsx = 0.85; tsy = 1.2; } else { const s = spring(t - tl, 30, 12); tsx = 1 + 0.3 * s; tsy = 1 - 0.35 * s; }
  if (t >= 4.65) ty += 1000 * easeInBack(ramp(t, 4.65, 4.95));
  dot(ctx, { dx: shake, dy: ty, sx: tsx, sy: tsy });
}
```
