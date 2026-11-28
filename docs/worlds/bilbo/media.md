# Bilbo: media

Nothing for Bilbo is in `content/media.json` yet: every line below is new. Archive images are in `/home/luca/porcofolio/readymag-archive/images/04-bilbo/` (written `A/` below). Two masters I made are in this folder's `masters/` (scratchpad: copy them somewhere durable before running `media.mjs` if the run is not immediate).

| # | Content path | Source | Kind | Instructions |
| --- | --- | --- | --- | --- |
| 1 | `bilbo/key-visual.jpg` | `A/02.png` (2880 × 1740, opaque) | photo | As is, no crop (the phone crop is CSS). `node media.mjs A/02.png work/bilbo/key-visual.jpg` |
| 2 | `bilbo/clouds.png` | `A/03.png` (2880 × 1614, alpha fades top to bottom) | png | As is: transparency kept, **not** flattened (its alpha is what fades it into the violet; the 180° turn is CSS). `node media.mjs A/03.png work/bilbo/clouds.png` |
| 3 | `bilbo/market.png` | `A/04.png` (2000 × 866, white line art on transparent) | png | As is. `node media.mjs A/04.png work/bilbo/market.png` |
| 4 | `bilbo/need.png` | `A/08.png` (494 × 494) | png | As is. `node media.mjs A/08.png work/bilbo/need.png` |
| 5 | `bilbo/concept.png` | `A/09.png` (480 × 480) | png | As is. `node media.mjs A/09.png work/bilbo/concept.png` |
| 6 | `bilbo/idea.png` | `A/10.png` (428 × 428) | png | As is. `node media.mjs A/10.png work/bilbo/idea.png` |
| 7 | `bilbo/wireframes.png` | `A/11.png` (2091 × 3074, line art on transparent) | png | As is (portrait: renders as `narrow`). `node media.mjs A/11.png work/bilbo/wireframes.png` |
| 8 | `bilbo/screens-1.png` | `A/12.png` (2480 × 570, nine screens, transparent gaps) | png | As is. `node media.mjs A/12.png work/bilbo/screens-1.png` |
| 9 | `bilbo/screens-2.png` | `A/13.png` (2480 × 572) | png | As is. `node media.mjs A/13.png work/bilbo/screens-2.png` |
| 10 | `bilbo/screens-3.png` | `A/14.png` (2480 × 571) | png | As is. `node media.mjs A/14.png work/bilbo/screens-3.png` |
| 11 | `bilbo/prototype.mp4` | `masters/prototype.mp4` (756 × 1544, 30 fps, 19.3 s, silent, H.264 CRF 12) | loop | Made from the live Figma prototype (flow "start 1"): ten screens captured at 2× in the host browser and cross-faded (0.4 s), cropped to the screen inside the bezel (below the notch, above the corners); it ends on its first frame, so it loops seamlessly. Poster at 0.5 s (the sign-up screen). `node media.mjs masters/prototype.mp4 work/bilbo/prototype.mp4 --poster 0.5`. Expect about 1.5 MB (H.264). Rebuild: `scripts/montage.py work/shots masters/prototype.mp4` |
| 12 | `bilbo/isometric.jpg` | `masters/isometric.png` = `A/15.png` cropped `1896:926:0:140`, saved without alpha (the top 140 px go, and the last row, which was semi-transparent) | photo | The crop removes a placeholder "OnlyFans" logo in the payment list at top left. `node media.mjs masters/isometric.png work/bilbo/isometric.jpg` |

No `--bg` anywhere: every PNG keeps its transparency, and the world has one palette (no day paper to flatten for).

**The prototype loop, in order:** sign-up (2.0 s) → Google permission alert (1.3) → the crystal screen, "Più ascolti, più guadagni" (2.2) → languages (0.9) → Napoletano picked (1.5) → "Prova Bilbo Essential" (2.0) → onboarding card 1 (2.0) → card 2 (2.0) → card 3, "Each completed chapter will give you points…" (2.4) → home (2.6) → back to sign-up. Two screens of the real flow are cut: Google's own account chooser (a real Google page with other people's accounts on it) and the categories screen (placeholder chips: "Erotica", "pasta", "pomodoro").

**Known limit (the renderer's rule, not a bug to fix in the world):** world pictures ask for `sizes="100vw"`, but the three strips are drawn at 150 to 330vw so the screens are big enough to read. On a 1× screen the browser may pick the 1600 px WebP for a strip drawn about 2450 px wide, which softens it. The masters are only 2480 px wide, so on 2× screens they are upscaled whatever happens. The drift hides most of it; if it bothers on review, the renderer could let a world give one figure its own `sizes`.

## Left out, and why

| Source | Why |
| --- | --- |
| `A/05.png`, `A/06.png`, `A/07.png` (persona boards: Luca, Sara, Simone) | Two of the three describe needs for a **watch** ("Desidera un orologio…", GPS, altimeter, battery life), carried over from another brief; they would undercut the page. They also show real people's photos. The research stays as a sentence (surveys, interviews, three personas) |
| `A/01.svg` | The page background gradient (`#8141C0` → `#1A0D26`): rebuilt in CSS, not an image |
| The Figma prototype embed | Only YouTube and Vimeo can be embedded, and nothing may load from another site. It became loop 11, plus a plain link to the prototype in Figma |
| The Readymag green hamburger and back-to-top arrow | The old site's navigation, not the project |
