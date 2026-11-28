# Philadelphia: media

Every media line in `page.md`, in page order. Nothing is in `content/media.json` yet (new page). The archive is `/home/luca/porcofolio/readymag-archive/images/14-philadelphia/`, written `A/` below. My masters are in `masters/` in this folder (`M/`). The archive has no clips for this page; the only video is the Vimeo case film.

| # | Content path | Source | Kind | Instructions |
| --- | --- | --- | --- | --- |
| 1 | `philadelphia/cover.jpg` | `M/cover.png` (940×1125), cut from `A/01.png` (the 2000×1125 presentation board) | photo | `node media.mjs M/cover.png work/philadelphia/cover.jpg`. The master is the board cropped to x 540–1480, full height: the book on its ribbon, with the board's flat blue at the left edge and its off-white at the right edge, so the picture seams into the page's two halves. Two patches, painted in the board's own flat colours: the tail of the baked headline ("…le.") at x 540–625, y 150–480 in `#104097`; the baked thumbnails and "Executions" text at x 1404–1480, y 110–1125 in `#f7f7f7`. No retouch of the cover itself. 940 px canonical (never upscaled) |
| 2 | `https://vimeo.com/1101651354` → poster `vimeo-1101651354.jpg` (in `content/work/`) | `A/vimeo-1101651354.jpg` (1280×720, Vimeo's own thumbnail) | embed | `node media.mjs --embed https://vimeo.com/1101651354 work --from A/vimeo-1101651354.jpg`. Keep this exact frame: a white ring on the print blue `#033898`. The world sets the section to that blue so the frame disappears, and puts the play mark inside the ring (21.875 %, 37.5 %). Another poster would break both. The film is Luca's own upload (stubfx), 81 s, 1920×1080 |
| 3 | `philadelphia/hand.png` | `M/hand.png` (1650×1154), `A/03.png` trimmed of its empty right and bottom edges | png | Transparent; the world mirrors it and bleeds it off the right edge |
| 4 | `philadelphia/cheesecakes.png` | `M/cheesecakes.png` (462×328), `A/10.png` trimmed to the book (49,44 → 511,372) | png | Transparent mock-up, keeps its soft shadow |
| 5 | `philadelphia/appetizer.png` | `M/appetizer.png` (462×328), `A/08.png` trimmed the same way | png | |
| 6 | `philadelphia/soups-salads.png` | `M/soups-salads.png` (757×538), `A/11.png` trimmed (82,73 → 839,611) | png | |
| 7 | `philadelphia/craving.png` | `M/craving.png` (462×328), `A/15.png` trimmed (49,44 → 511,372) | png | |
| 8 | `philadelphia/website.png` | `A/09.png` (959×620) | png | As is: a browser mock-up with transparent rounded corners |
| 9 | `philadelphia/story-chef.png` | `A/12.png` (290×624) | png | As is (transparent phone corners) |
| 10 | `philadelphia/story-dumpling.png` | `A/13.png` (287×620) | png | As is |
| 11 | `philadelphia/story-cookbook.png` | `A/14.png` (290×624) | png | As is |

All the `.png` lines have real transparency (`media.mjs` checks it), so none needs `--bg`. The spreads are small at the source (462 px wide); the world never draws them wider than 500 px (700 px for soups and salads).

## Left out, and why

- `A/02.png` "Casefilm", `A/04.png` "Problema", `A/06.png` "Concept", `A/07.png` "Data e Insight": section titles baked into images. They're live type now, in Oleo Script, with the same piped, bevelled look done in CSS.
- `A/05.png`: the same ribbon as `03.png`, 1 px narrower. Readymag used it twice for decoration; the page uses the character once, where it means something.
- Everything else on `A/01.png`: the headline, "Context", "Idea" and "Executions" are baked text (now live text and the story), and its six thumbnails repeat `08`–`15` at a fraction of their size.

## To confirm with Luca

- **The three story frames (9–11)** show sponsored stories from Philadelphia's own Instagram account, with real people (one tags a chef and an account called fwc26nynj; one shows a restaurant called Papi's Ohana). They look like references collected for the deck, not our work, so the captions call them references. If they were made by the group, change the three captions; if he'd rather not show third-party ads, cut lines 9–11 and the sentence before them. The layout holds without them.
- **The numbers** (72 %, 78 %, 76 %, +28 %) are on the Readymag page without a source. The page says "the numbers we built the case on" and nothing more. Luca should know where they came from before an interview.
