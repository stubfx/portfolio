# Adding a project: the guide for agents

Luca asked for this on 2026-11-29: "create an instruction file to follow whenever i want to add a project [...] for later agents. so they know where to look and where to add stuff. be very very detailed, go overkill if necessary." So this is the whole path, from the files he drops to the page live on lucamolluso.com, with every place a project touches and every check it must pass. Follow it in order. When this file and another doc disagree, the other doc wins for its own subject (CONTENT.md for the grammar and voice, DESIGN.md for the look, WORLDS.md for the art-direction process); fix this file in the same commit.

## 0. The rules that never bend

1. **Machine rules** (from Luca's global instructions; pass them to every agent you dispatch): run version control as `gitt`, never `git`; HTTP as `carlo`, never `curl` (in a non-interactive shell: `zsh -ic 'gitt …'`); browsers only through the Playwright server on the host (section 1). The portfolio's own build and tests may spawn git themselves; that is the only exception.
2. **Every page is its own world.** A project page has its own palette, type, composition and motion, made by an art director (WORLDS.md). Only the file bar (the header) is shared. No day and night on a project.
3. **Facts only.** Nothing invented: no numbers, clients, awards, quotes or results that aren't in the source. An exercise in style set on a real brand says so in its description and talks in conditionals about what never ran ("would sell", "in the mock-up"); it is never presented as client work, nor as homework. Real work under NDA names sectors, never clients ("global luxury fashion and automotive brands").
4. **The career repo is private.** `stubfx/career` (`cv.md`) is the source of truth for CV facts (its `profile.md` is LinkedIn only, never a source). Use only its "Master CV" facts on the site, never its job-search notes, target studios or NDA context, and never copy a file from it into this repo.
5. **One page, one commit, and every commit builds alone.** CI deploys whatever is pushed to `main`, and pushing `main` publishes the live site.
6. **The voice** (CONTENT.md): first person, short sentences, verbs and specifics; no em dashes; no adjective you can't prove; AI is a tool, not a goal.
7. **Show the work, not people who aren't the work.** Real people's photos only when they are the group's own designed work (Luca confirmed the Roma Game Jam speaker posts); no memes; no fully AI-generated work presented as Luca's (he took those down: "ai is not ready to do everything alone").
8. **Ask, don't guess, on decisions that are Luca's:** licences, third-party marks, real people, anything that could embarrass him. Build the conservative version, then put the question to him in plain words.

## 1. Before you touch anything

**The machine.** It's a VM; the host runs a Playwright server (Chromium only, version 1.64.1) on port 3333. The host's address changes with the network, so work it out every time:

```sh
H=$(ip route | awk '/^default/{print $3; exit}')   # the host, for the browser
timeout 5 bash -c "</dev/tcp/$H/3333" && echo open  # probe before any browser work
VM=$(ip route | awk '/^default/{print $9; exit}')  # the VM's own address, for links Luca opens on the host
```

If the port is closed, tell Luca at once (he starts the server by hand) and do the non-browser work meanwhile. Connect with `chromium.connect(f'ws://{H}:3333/', expose_network='<loopback>')` so the host browser reaches servers on the VM's localhost. Python scripts that use it run as `uv run -q --with playwright==1.64.1 python -I script.py`.

**Read, in this order:** `docs/README.md` (the doc map), `docs/CONTENT.md` (the grammar, media, voice; section 11 for worlds), `docs/DESIGN.md` (section 7 components, section 10 worlds), `docs/WORLDS.md` (the art-direction process and what the first fifteen pages taught), `docs/worlds/BRIEF.md` (the art director's brief), and one or two finished worlds in `docs/worlds/<slug>/` with their `content/work/<slug>/world.css`.

**Housekeeping:** the scratch disk is shared and small. Keep captures as JPEG, delete what you build, never copy media folders around (hard-link or symlink). Kill processes by their exact PID or by port, never with `pkill -f` or `pgrep -f` (the pattern can match your own shell). The dev server keeps `lib/` in memory: restart it after changing the renderer.

## 2. The map: every place a project touches

| What | Where | Made by |
| --- | --- | --- |
| The page | `content/work/<slug>.md` | You (the art director drafts it) |
| Its media (web files) | `content/work/<slug>/` (`hero.jpg`, `hero.800.avif`, `clip.mp4`, `clip.av1.mp4`, posters…) | `node media.mjs` only |
| The media manifest | `content/media.json` | `node media.mjs` only; never edit by hand |
| An embed's poster | `content/work/vimeo-<id>.jpg`, `youtube-<id>.jpg` (beside the page, not in its folder) | `node media.mjs --embed` |
| Its world | `content/work/<slug>/world.css`, `fonts/*.woff2` with `ofl.txt` or `license.txt`, small `url()` images, optional `world.js` | The art director, then you |
| Masters (originals) | `~/porcofolio/masters/<slug>/`, a clone of the private repo `stubfx/portfolio-masters`; never in this repo | Luca's exports, or renders; commit and push them there |
| Sources of anything made as code | `scripts/<name>/` (an animation page plus its `render.py`, like `scripts/outcomes/` and `scripts/about/`) | You |
| Its record | `docs/worlds/<slug>/assessment.md`, `spec.md`, `media.md` | The art director, copied in |
| The projects page | `content/projects.md`: one line with tags | You |
| The homepage | `content/index.md`, `## Work`: the project's name in its discipline's row | You |
| The CV and About | `content/cv.md`, `content/about.md`, the homepage `## Timeline` | Only for real work, from the career repo, with Luca's yes |
| Luca's drop folder | `tmp/` at the repo root | Luca pushes files there for you |
| Readymag originals (the academy work) | `~/porcofolio/readymag-archive/pages/<NN-slug>.md` and its `images/`, `videos/` | Recovered in 2026 |

## 3. Decide the basics with Luca

- **The slug:** lowercase letters, digits and dashes (`^[a-z0-9][a-z0-9._-]*$`; spaces, capitals and accents fail the build). Short and the project's own name: `waylay`, `bricks-of-the-future`. It becomes the URL `/work/<slug>/`, the media folder and the world's name.
- **What kind it is:** an exercise in style (a brief Luca set himself or was set, on a real brand or not: "An exercise in style: …", conditionals for what never ran), real work (facts from Luca or the career repo; NDA rules), or a personal piece.
- **Its card:** the title as it should read, and one line that sells the idea, in the site's voice (look at the lines in `content/projects.md`).
- **Its discipline**, for the homepage table: Advertising, Motion design, UX/UI, Graphic design, Visual design, Extra (the order of Luca's old Readymag menu). A new discipline is a new row; ask first.
- **Its tags**, for the filter on /projects/: reuse the existing ones where they fit (`#3d #ai #campaign #motion #editorial #type #ux #branding #packaging #retouch`). A tag is `#` and lowercase letters, digits or dashes, with at least one letter. A new tag adds a button to the filter by itself.

## 4. Gather the material

1. **Luca's files come through `tmp/`.** He commits them there and pushes; pull (`gitt pull`), then move each file to where it belongs: masters to `~/porcofolio/masters/<slug>/`, notes to your scratch folder. Then empty `tmp/` again (keep `tmp/.gitkeep`) in a commit of its own (`chore: tmp emptied, files moved to …`). The files stay in git history; that's expected. Files over 100 MB can't go through GitHub: ask Luca for another way.
2. **For the academy work** the original page is on Readymag, recovered in `~/porcofolio/readymag-archive/` (text, images, videos per page). The live Readymag site can be opened in the host browser for the feeling of the original.
3. **Masters never enter this repo; they live in the private `stubfx/portfolio-masters`**, cloned at `~/porcofolio/masters` (Luca, 2026-11-29: push the masters, privately). Put the originals in `~/porcofolio/masters/<slug>/` (the scratch disk gets cleared), and when the page ships, commit and push them there too, with the same one-shot credential helper as for the site (section 11): `cd ~/porcofolio/masters && gitt add -A && gitt commit -m "masters: <slug>"`, then push `main`. If the folder is missing, clone it there first. Files over 100 MB can't go to GitHub; ask Luca. Only `media.mjs`'s outputs are committed to the site.

## 5. The art direction: the world

Follow `docs/WORLDS.md` exactly. In short:

1. **Dispatch one art-director agent** (the most capable model, in the background) with `docs/worlds/BRIEF.md` as its brief and, in the task: the project's name and what it is, the original (the Readymag page URL and the archive files), the slug, Luca's latest notes, and an output folder in your scratch directory. Put the machine rules from section 0 in its prompt. It writes `assessment.md`, `world.md` (the spec, with five to eight must-feel checks), `page.md`, `media.md` (every media line with its `media.mjs` command), the card line, and `build/` (a working `world.css`, fonts with licences, `world.js` only if needed), proven on a mock built with the repo's own code. It never touches the repo.
2. **You build** (sections 6 to 9).
3. **Send the same agent the built page** (SendMessage to its id: viewport captures while scrolling, desktop and phone, plus the dev server's address). It answers aligned or not, with ranked fixes: CSS to append (tested live inside `@layer world{…}`) and exact copy changes. Apply them, rebuild, then commit.

Keep at most two or three art directors ahead of you; more than four overloads the host's browser and the scratch disk.

## 6. The media

Everything visible as a picture or a clip goes through `media.mjs` (it needs ffmpeg; run it from the repo root). The content path is relative to `content/`:

```sh
node media.mjs ~/porcofolio/masters/<slug>/hero.png work/<slug>/hero.jpg                  # a photo
node media.mjs ~/porcofolio/masters/<slug>/cutout.png work/<slug>/cutout.png              # transparency kept
node media.mjs ~/porcofolio/masters/<slug>/clip.mov work/<slug>/clip.mp4 --poster 2.5     # a clip: loop or player
node media.mjs --embed https://vimeo.com/123456/abcdef work                              # a long film: click-to-load
node media.mjs ~/porcofolio/masters/<slug>/hero.png work/<slug>/hero.jpg --force          # re-encode on purpose
node media.mjs --remove work/<slug>/old.jpg                                               # drop an entry and its files
```

- **What it makes:** a photo becomes the canonical `.jpg` (2400 px wide, 1200 for portrait) plus 800/1600 JPEGs and AVIF at every width; a clip becomes H.264 plus AV1 plus a poster (`.jpg` and `.avif`), up to 1920 px wide. **A silent clip of 30 s or less is a loop** (plays on screen, pausable); anything else is a **player** with controls.
- **Flags:** `--poster <seconds>` picks the poster frame (it is also what reduced motion and the projects card show, so pick a frame that says the most). `--bg <hex>` flattens a transparent master onto a colour when it must be a `.jpg`. `--force` re-encodes an unchanged master. `--sample` marks placeholder media (the page then says "sample data"). An unchanged master is skipped.
- **Transparency:** a master with an alpha channel goes in as `.png` (WebP widths plus a PNG). As `.jpg` it is refused unless `--bg`. If only a few pixels sit at 254, flatten with `--bg` in the page's colour.
- **Budgets** (the build fails above them): a photo file 600 KB, a loop file 10 MB (warning above 6 MB), a player file 60 MB, all media 700 MB. Long videos belong on Vimeo or YouTube (`--embed`).
- **Alt text** is the caption people read and the only thing agents get: what it is and why it matters, written as a caption. Empty alt fails the build. No "image of".
- **Flashing:** keep any clip under three flashes a second (WCAG). Re-time it if needed (the AI gallery's clips were).
- **The first media on the page is its cover** everywhere else: the card on /projects/, the hover cover on the homepage's links, the social preview. Make it the strongest frame.
- Write every media command into the record (`docs/worlds/<slug>/media.md`) so anyone can redo it.

## 7. The page

`content/work/<slug>.md`, in the closed grammar of CONTENT.md section 2 (anything else fails the build, and the build reports every problem at once as `file:line: message`):

- `# Title.` first, exactly one, then `> description` straight after it (it becomes the page description). The title is a hook, not the project's name; the name is in the description ("> An exercise in style: …").
- `## Sections` that tell a story: the brief, the idea, the pieces, in the order that builds. Never a list of images under headings. Their headings become the world's `data-s` hooks: **renaming a heading later breaks the world's CSS for that section**, so check `world.css` for `data-s="<id>"` before you rename.
- `![caption](<slug>/file.jpg)` alone on its line for each picture or clip; a Vimeo or YouTube URL in place of the file for an embed.
- `==One line.==` once at most: the punch line. A punch line of several sentences breaks between them.
- Lists (`- `, one level; no "**Label:** text" bullets), tables, `---`, links to other pages as `[text](other.md)`.
- A ```logic block for a diagram (two lanes split at column 28, `│ ─ ▼ ▶ ◀ ┘` and labels; see the existing ones) draws itself as an animated graph.
- A `<!-- comment -->` shows on frame pages in mono: use it for honest notes, never for secrets.
- Close with the provenance line, like the others: `An exercise in style, 2022 to 2025. [index](../index.md)` (or the year it was made; real work says what it was, like Frammenti's `With Rai Cultura, for Rai 5.`).

**Voice checklist:** first person ("we" for group work); no em dashes; numbers only from the source ("the numbers we built the case on" when they are the deck's); conditionals for anything that never ran; sectors, not clients; nothing you couldn't defend in an interview.

## 8. The world files

From the art director's `build/`, into `content/work/<slug>/`:

- **`world.css`** must set `--paper` (`#rrggbb`), is published inside `@layer world` below the header, without its comments, and counts against 20 KB. It may not style the header (`.bar`, `.wip`, its buttons), `@import`, or `url()` anything outside its folder. Hooks: the intro is `header.s[data-s="intro"]`, each `##` is `section.s[data-s="<heading id>"]`, each figure is `figure[data-m="<file name>"]`. A figure drawn wider than the screen declares `figure[data-m="name"]{--sizes:"…"}` so it stays sharp.
- **Fonts** in `fonts/`, subset `.woff2`, each with its licence (`ofl.txt` or `license.txt`); all of a world's fonts under 120 KB. **`world.js`** only if truly needed, under 2 KB gzipped, and the page must read fully without it.
- **No day and night** on a world: it has one palette, chosen by its art direction.
- **Lessons that cost a re-do:** scroll-driven reveals must finish by `entry 100%`, or a heading stops half-revealed when the scroll stops; no word may split across two lines at any width (a heading in a side column grew while its column stopped: "ALEXAND-ER"); judge with viewport captures while scrolling, never with a full-page screenshot.

## 9. List it

1. **`content/projects.md`**: add one line where it belongs in the order (the grid follows the file's order):
   `- [Title](work/<slug>.md): The one line that sells it. #tag #tag`
   A project that isn't written yet is a planned item, `- Title: The line.`, which shows as a dashed card.
2. **`content/index.md`, `## Work`**: add `[Title](work/<slug>.md)` to its discipline's row of the table, comma-separated. The hover cover on that link comes by itself (from the page's first media).
3. **Real work only:** if it changes the CV (a role, a skill, a date), the facts come from the career repo's Master CV, and Luca says yes before `content/cv.md`, `content/about.md` or the homepage timeline change. Accenture is written **Accenture Song**.

## 10. Build and check

```sh
node build.mjs                          # builds into dist/, validating everything first
node --test                             # unit tests and budgets
node build.mjs --serve --port 8099      # the dev server (restart it after changing lib/)
uv run -q --with playwright==1.64.1 python -I scripts/worlds/screens.py OUT http://127.0.0.1:8099/work/<slug>/ 1440
uv run -q --with playwright==1.64.1 python -I scripts/worlds/screens.py OUT http://127.0.0.1:8099/work/<slug>/ 390
uv run -q --with pillow python -I scripts/worlds/sheet.py OUT/desk.jpg 4 0.25 OUT/1440-*.png
uv run -q --with playwright==1.64.1 python test/e2e/check.py            # every browser check
uv run -q --with playwright==1.64.1 python test/e2e/check.py words overflow cls   # or some of them
```

Look at the contact sheet yourself before anyone else does. The browser checks (`test/e2e/check.py` builds into its own temp folder and cleans up): `shots`, `console`, `offsite` (no request to another origin), `embed`, `loops`, `nojs`, `cls` (under 0.05), `overflow` (none at 360 px), `focus`, `rows`, `words` (no word split, 360 to 2560 px), `punch`, `gallery`, `graph`, `pencil`, `here`, `marks`, `header`. A check that fails with a browser error (`TargetClosedError`, a timeout) on a busy host is re-run alone before it is believed.

## 11. Commit and ship

1. **One page per commit.** If other pages are in flight, hold them out: `python3 -I scripts/worlds/hold.py hold <other slugs>`, stage this page's files (`content/work/<slug>.md`, `content/work/<slug>/`, `content/media.json`, `content/projects.md`, `content/index.md`, `docs/worlds/<slug>/`, any `scripts/`), commit, then `python3 -I scripts/worlds/hold.py restore`. Hold drops the held pages' media entries (embed posters too), turns their cards back into planned items and drops table rows linking to them, so the commit builds alone.
2. **Verify the exact commit, not the working tree:** check it out in a worktree (`gitt worktree add <scratch>/wt <sha>` once, then `gitt -C <scratch>/wt checkout -q --detach <sha>`), run `node --test` there, then every browser check from there.
3. **Push that commit** (pushing `main` deploys the site within a couple of minutes). The token lives in `~/github_pat_*`; never print it, never store it; use a one-shot credential helper and redact the output:

```sh
zsh -ic 'gitt -c credential.helper= -c '"'"'credential.helper=!f() { test "$1" = get || return 0; echo username=x-access-token; printf "password=%s\n" "$(cat ~/github_pat_*)"; }; f'"'"' push origin <sha>:main' 2>&1 | sed -E 's/github_pat_[A-Za-z0-9_]+/[redacted]/g'
```

4. **The commit message** says what the world is in a sentence or two and that the alignment check passed (with its fixes), and ends with the attribution line the session asks for.
5. **Keep the record:** `docs/worlds/<slug>/assessment.md`, `spec.md` (the art director's `world.md`) and `media.md`, in the same commit or the next.

## 12. After shipping

Tell Luca in plain words: the live URL (`https://lucamolluso.com/work/<slug>/`), what the world is, what you left out and why, and any decision that's his (a licence, a real person, a claim you softened). He checks live and comes back with notes; apply them the same way (test, commit, verify, push).

## 13. Editing or removing a project

- **Editing copy:** change the Markdown; check `world.css` before renaming a heading (section 7); run the `words` and `overflow` checks for the page.
- **Replacing a picture:** `node media.mjs <new master> work/<slug>/name.jpg --force`; the old variants are replaced.
- **Removing a picture:** `node media.mjs --remove work/<slug>/name.jpg`, then delete its Markdown line.
- **Removing a project:** `--remove` each of its media entries (or loop over the keys in `content/media.json` that start with `work/<slug>/`), delete `content/work/<slug>.md` and `content/work/<slug>/`, its line in `content/projects.md`, its link in the homepage `## Work` table, its sources in `scripts/` and its masters if Luca says so (that delete is permanent). Then grep the repo for the slug: browser checks and docs may name it.

## 14. Checklists

**Before committing:** the page builds; `node --test` is green; viewport captures at 1440 and 390 look right to you; the art director said aligned; every media line has a caption; no word splits, no sideways scroll; the card line and tags are in `projects.md`; the homepage table links it; the record is in `docs/worlds/<slug>/`; nothing private (career notes, NDA names, tokens) anywhere.

**Before pushing:** the exact commit was verified in the worktree (tests plus every browser check); each commit in the push builds alone; Luca asked for this change or agreed to it; the page's new masters are pushed to `stubfx/portfolio-masters`.

## 15. When something goes wrong

| Symptom | Cause and fix |
| --- | --- |
| `… isn't in media.json: run node media.mjs` | The media skipped `media.mjs`, or its path in the Markdown is wrong (it is relative to the page: `<slug>/file.jpg` from `work/<slug>.md`). |
| `file names use lowercase letters, digits, dots and dashes only` | Rename the file or folder. |
| `media needs alt text` | Write the caption. |
| The world's CSS refused (`url()` outside, header rule, `@import`, no `--paper`, a font without its licence) | Fix `world.css` as the message says; CONTENT.md section 11 has the rules. |
| A budget fails | Photos re-encode within budget by themselves; a loop can be shorter or 30 fps; a long film becomes an embed. For `world.css`, comments don't count, rules do: cut rules. |
| `words` fails at some width | A heading or label too big for its column: let it wrap at a space (`text-wrap:balance`), shrink it with the column, or rephrase. |
| `overflow` fails | Something wider than 360 px: a long unbroken word in a cell, a fixed width, a wide figure without `max-width`. |
| `cls` over 0.05 | A font swap moving text: the fallback metrics need a size-adjusted fallback (`scripts/fonts.py` for the frame's fonts). |
| The dev server shows the old page | It keeps `lib/` in memory: kill it by its port's PID and start it again. |
| A browser check times out or `TargetClosedError` | The host's browser is busy: re-run that check alone. |
| The Playwright port is closed | Tell Luca; he starts the server on the host. Recompute the host address first: it changes with the network. |
| `exit 144` from a kill | `pkill -f` matched your own shell; kill by PID. |
| Disk quota exceeded | Leftover builds or captures in the scratch disk or `/tmp`; delete them. |

## 16. Where the details live

| For | Read |
| --- | --- |
| The Markdown you may write, media rules, voice, page formats, worlds' files | `docs/CONTENT.md` |
| Colours, type, components (the file bar and its doors, cards, gallery, hover cover, the pencil, the margin label, print marks), worlds | `docs/DESIGN.md` |
| The art-direction process and its lessons; the art director's brief; each world's record | `docs/WORLDS.md`, `docs/worlds/BRIEF.md`, `docs/worlds/<slug>/` |
| How the build works, budgets, deploy, CSP | `docs/BUILD.md` |
| Who the site is for and why | `docs/INTENTIONS.md`, `docs/SPEC.md` |
| The CV's facts | `stubfx/career`, `cv.md`, "Master CV" (private: facts only; `profile.md` is LinkedIn only) |
