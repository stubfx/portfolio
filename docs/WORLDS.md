# Worlds: how a project page is made

How the fifteen academy pages were made, on 2026-11-28, and how the next one gets made. It turned out better than expected, so this is the method, kept. The mechanics a world can use are in [DESIGN.md](DESIGN.md) section 10 and [CONTENT.md](CONTENT.md) section 11; this file is the process around them.

## Why

> "each page has to feel like a completely different website, like a different world [...] the black mirror one, was black for a reason [...] send an art director to look at the relative page on readymag and give an assessment of the style, composition and the use of font, then we build another page on top of his suggestions. after that we check with him that everything feels aligned. the only thing that each page should share, is the header" (Luca)

> "each page should not be just a list of things [...] each project has to sell as if it was the best on the planet, each one should tell its own story in an astonishing way." (Luca)

So every project page is its own site, built from the feeling of the project's original presentation, telling a story. Only the header is shared. Projects are seen as presented: no day and night unless the art direction asks for it.

## The three steps

Three roles: the **art director** (an agent on the most capable model, one per page), the **builder** (the main session), and **Luca**, who checks each page live and interrupts.

### 1. The art director studies and specifies

Dispatch one agent per page, in the background, with [worlds/BRIEF.md](worlds/BRIEF.md) as its brief and, in the task: the page's name and what it is, the original page's URL (the Readymag page, for the academy work), the recovered text and media (`~/porcofolio/readymag-archive/pages/<NN-slug>.md` and its images and clips), whether the page exists already, the latest of Luca's notes, and an output folder in the scratch directory. The machine rules (`gitt`, `carlo`, the host's Playwright server) are in the brief: every agent gets them.

It writes, without touching the repo: `assessment.md` (palette, type, composition, motion, the feeling and what creates it), `world.md` (the build spec: tokens, fonts, type scale, layout per section, motion, and five to eight **must-feel checks**), `page.md` (the story, in the site's Markdown), `media.md` (every media line, with crops and the `media.mjs` command), the homepage card line, and `build/` (a working `world.css`, fonts with their licences, a `world.js` if one is truly needed), proven on a mock rendered with the repo's own code.

Keep two or three art directors ahead of the builder. More than four at once overloads the host's browser server and the shared temp disk.

### 2. The builder builds

1. Copy the art director's masters to `~/porcofolio/masters/<slug>/` (the scratch disk gets cleared) and run each `media.mjs` command from `media.md`. `media.mjs` refuses a "transparent" master named `.jpg`: when only a few pixels sit at 254, flatten with `--bg` in the page's colour.
2. Copy `build/` into `content/work/<slug>/`, `page.md` to `content/work/<slug>.md`, and turn the homepage's planned card into the art director's linked line.
3. Build, run `node --test` (budgets included), and fix what the build refuses.
4. Take viewport captures while scrolling, desktop and phone (`scripts/worlds/screens.py`), look at a contact sheet (`scripts/worlds/sheet.py`), and judge it yourself before anyone else does.

Decisions that need Luca (a licence, third-party marks, real people) are made conservatively, built, and put to him in plain words; he decides later.

### 3. The art director checks the built page

Send the same agent (it keeps its context) the capture folders and the dev server's address. It answers aligned or not, with a short, ranked list of fixes: CSS to append, tested live by intercepting `world.css` and appending inside its `@layer world{…}`, and exact copy changes. Apply them, rebuild, and commit.

## One page, one commit

Pages share `content/media.json` and `content/index.md`, and several are in flight at once. Each page is committed alone, and **every commit must build on its own**: CI deploys whatever is pushed.

- `python3 -I scripts/worlds/hold.py hold <slugs still in review>`, stage the page's files, commit, then `hold.py restore`. It drops the held pages' media entries, including the embed posters their Markdown points at (they sit beside the page in `content/work/`, not in its folder: missing those broke a commit once), and turns their cards back into planned items.
- Verify the exact commit, not the working tree: a git worktree checked out at that commit, `node --test`, then all the browser checks (`test/e2e/check.py`, which builds into its own temp folder and cleans up). Then push that commit: `git push origin <sha>:main`.
- Commit messages say what the world is, in a sentence or two, and that the alignment check passed with its fixes.

## What the run taught

- **Full-page screenshots hide scroll-driven reveals.** Judge with viewport captures taken while scrolling.
- **No word may split across two lines.** A heading in a side column kept growing with the screen while its column stopped ("ALEXAND-ER"). The `words` browser check catches it at 360 to 2560 px.
- **Budgets:** a world's `world.css` is counted as published, without its comments; a picture drawn wider than the screen declares its own `--sizes` so it stays sharp; `<picture>` and `<video>` markup counts with the media, not the page.
- **The dev server keeps `lib/` in memory:** restart it after changing the renderer or the page module.
- **Waits need limits:** lazy images in a horizontal row never load, so anything waiting on every image must have a timeout. A browser context can hang on a busy server: a failed check is re-run alone before it is believed.
- **The temp disk is shared and finite.** Tests and checks must delete what they build; art directors keep captures as JPEG and symlink mock media; previews hard-link one build instead of copying it.
- **Process-killing by pattern** (`pkill -f`, `pgrep -f` in a loop) can match the shell running it. Kill by port or by the exact PID.
- **Show the work:** no memes; real people's photos only where they are the group's own designed work (Luca confirmed the Roma Game Jam speaker posts); unsourced numbers framed as the deck's; clips re-timed to stay under three flashes a second.
- **Not everything needs to ship.** Greebles in the margin and taped-paper sheets were built as spikes and dropped ("less is more"); print marks went in instead. Spike first, on a preview the person can open (`node -e "…serve({ outDir, port, host: '0.0.0.0' })"` on the VM's address), build properly only after a yes.

## Generated campaigns

The same three steps make the homepage's `## Generated` section, "fully generated campaigns, for agencies of the future that never sleep" (Luca, 2026-11-28: "fully generate each project page by page with the same workflow [...] overkill creative [...] it has to be clear how much time each campaign took and an average of tokens for each").

- **The brief** is [campaigns/BRIEF.md](campaigns/BRIEF.md), on top of [worlds/BRIEF.md](worlds/BRIEF.md). The task names only a territory (a game launch, a city at night); the creative director invents the brand, the idea and every piece, as code: canvas or SVG pages rendered frame by frame in the host browser, sound synthesized. Invented brands only, no faces, nothing that pretends it ran.
- **The sources ship** in `scripts/campaigns/<slug>/`, so the campaign can be rendered again; masters in `~/porcofolio/masters/<slug>/`.
- **The page opens** with the direction file, the first thing generated, and Luca's brief as the only human input; it **ends** with `## How it was made`, whose numbers the builder fills from a ledger, never by hand.
- **The ledger:** wall clock from the creative director's dispatch to the push that puts the page live; the agents' time is their active time over every pass (the build, the alignment check): a pass's `duration_ms` when the agent's task closed before the next message, but when a notice says the agent is still "waiting on its own background work" its task stays open and the next `duration_ms` counts from dispatch, idle minutes included, so subtract the gap between its report and the next request (the send time is in the session transcript); the agents' tokens are the **last** completion notice's `subagent_tokens`, because a resumed agent's count is cumulative (summing passes would count the first one twice). The builder's own tokens aren't metered, and the page says so.
- **The homepage** shows each campaign's card and a table: brief to live, agents' tokens, and their average. Commit the campaign with its numbers still as `{wall}`, `{agent_time}` and `{tokens}`, verify, then fill them in a last commit just before the push, so "live" is true to the minute; if the push lands in a later minute than the fill (the last test takes about one), correct the figure to the push.

The first four campaigns were briefed at the same moment and ran side by side, so their wall clocks overlap: each is true on its own, and they don't add up.

## The records

Each world's art direction is kept in `docs/worlds/<slug>/`: `assessment.md` (what the original did and why), `spec.md` (the spec it was built from) and `media.md` (every media line and what was left out). Start there before changing a world: the must-feel checks at the end of the spec are what a change must not break. The specs were written before the alignment checks; where a check's fix changed something, the world's `world.css` and its git history are the truth.
