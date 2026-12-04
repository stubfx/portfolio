# Content

How to write the site. Everything visible on the site is written here, in Markdown, in `content/`.

## 1. Files

| File | Page | Notes |
| --- | --- | --- |
| `content/index.md` | `/` | Also served as `/index.md` and `/llms.txt` |
| `content/now.md` | `/now/` | What I'm doing this month |
| `content/projects.md` | `/projects/` | Every project, tagged, as a gallery with a tag filter; the homepage links to it |
| `content/about.md` | `/about/` | About me, in the homepage's look: the order of the old Readymag About page (bio, tools, languages, work, contact). No portrait for now (Luca, 2026-11-28); the terminal-style closing line and Suzanne were for Readymag only |
| `content/cv.md` | `/cv/` | The master CV from the profile doc |
| `content/404.md` | `/404.html` | The not-found page |
| `content/work/<case>.md` | `/work/<case>/` | One file per case |
| `content/work/<case>/` | | That case's photos and loops, with their posters (made by `media.mjs`). Embed posters sit beside the page, in `content/work/` |
| `content/media.json` | | The media manifest, written by `media.mjs`. Never edit it by hand |

No front matter. The title is the H1, the description is the blockquote right under it, dates come from git.

**File names:** every path segment in `content/` is lowercase letters, digits, dots and dashes (`^[a-z0-9][a-z0-9._-]*$`). Spaces, capitals and accents fail the build.

## 2. The Markdown you can use

Anything not on this list fails the build, so content can't drift. The build reports every problem at once, as `file:line: message`.

### Blocks

| Write | Gets | Rules |
| --- | --- | --- |
| `# Title` | The page title | Exactly one per page, and it is the first block |
| `> line` | The intro line under the title | Required, directly after the H1; it becomes the page description. Later blockquotes are allowed |
| `## Section` | Section heading | |
| `### Sub` | Small heading | Use sparingly. `####` and deeper fail |
| `### YYYY: Title` inside `## Timeline` | A timeline entry | YYYY, YYYY–YYYY or YYYY– (an en dash). Every `###` inside the Timeline must be one; the year sits in its own column |
| A paragraph | Body text | Short. Lines join with a space: no hard line breaks |
| `==One line.==` alone in a paragraph | The punch line, large, in Maroon | **At most one per page.** Not allowed inside a sentence |
| `- item` / `1. item` | Lists | One level, no nesting. `*` and `+` bullets fail. No "**Label:** text" bullets: they read like a chat answer |
| A file list (below) | The index, a row of cards, or a gallery | Inside `## Timeline`: a row of cards; with tags: a gallery; anywhere else: the index table |
| A table | A table in the index's look | Every row has the header's number of columns |
| `![alt](photo.jpg)` alone on a line | A full-width photo with its line as caption | Alt text required, written as a caption |
| `![alt](image.png)` alone on a line | An image with transparency, kept | Only for masters with transparency (section 4) |
| `![alt](clip.mp4)` alone on a line | A loop or a player (section 4) | Alt text required |
| `![alt](https://youtu.be/ID)` alone on a line | A YouTube or Vimeo video that loads on click | Alt text required; a local poster is required (section 4). Other hosts fail |
| ```` ```logic ```` | A two-lane diagram | Me lane left of column 28, Machine lane right |
| ```` ```yaml ```` | A direction file or config | |
| ```` ```log ```` | Real git commits | Optional. Hashes are verified on pages that aren't sample |
| ```` ``` ```` | Plain mono block | Any other language name fails |
| `---` | A break | |
| `<!-- note -->` | A visible grey note | It is part of the file. May span lines. Any other HTML fails |

Indented code (four spaces or a tab at the start of a block) fails: use a fence.

### Inline

| Write | Gets |
| --- | --- |
| `**bold**` | Bold. For a word, not a sentence |
| `` `code` `` | Mono. Markup inside it stays literal |
| `[text](target)` | A link |
| `\*`, `\_`, `\=`, `\[`, `\]`, `\(`, `\)`, `` \` ``, `\\`, `\<` | The literal character |

`*emphasis*` and `_emphasis_` fail until the italics question is decided ([SPEC](SPEC.md) section 6). Inline HTML fails. `==` inside a sentence fails.

### Links

- Link to other pages by their `.md` file, with relative paths: `[now](now.md)`, `[index](../index.md)`. The build turns them into pretty URLs.
- `#anchor` must exist on the target page. Heading ids come from the heading text (`## Work` is `#work`; repeats get `-2`, `-3`).
- Relative links to other files must name a file that exists in `content/`. One exception: `feed.xml`, the notes' feed, which the build writes (only when there are notes).
- Allowed schemes: `https:`, `http:`, `mailto:`. Anything else (`javascript:`, `data:`…) fails.

### File lists: the index

A list where every item is a link to a page with a note, optionally ending with the year in brackets:

```markdown
- [Direction as code](work/direction-as-code.md): What if the art direction were the input, not the review? (2026)
- One frame: An Unreal scene, from moodboard to final light. (2026)
```

It renders as the index: the row number comes from the position, then the title, the note as the idea, and the year. At least one item must be a link; otherwise it's an ordinary list. It also parses as an llms.txt file list, so agents get the cases with their ideas.

**Inside `## Timeline`** the same list renders as a **row of cards** that runs edge to edge, wider than the text. A linked card's cover is the linked page's first media (a photo, a clip's poster, an embed's poster); a page with no media gets a card without a cover. Planned items are grey cards with no cover and no link. The year in brackets isn't shown on cards.

### Tags and the gallery

An item may end with tags, after its note and its year: `#` and lowercase letters, digits and dashes, with at least one letter (`#3d` is a tag; a `#` inside the note, or a bare `#1`, stays text):

```markdown
- [Frammenti](work/frammenti.md): Alexander the Great's face, anchored in marble. #3d #ai
```

**A file list with tags is a gallery** (outside the Timeline): a grid of the same cards, each with its tags in small mono under the note, and above it a bar of tag buttons (`#all`, then each tag in order of first appearance) that shows only the cards with one tag. Cards keep the file's order; planned items are dashed cards. Without JavaScript every card shows and the bar is hidden.

**`content/projects.md` holds every project** (Luca, 2026-11-28: "fuse them all"), and the homepage's `## Work` only links to it ("My work"). A homepage grid of hand-picked projects (`#pick`) was built and dropped the next day (Luca: "we can remove the picks, and just leave the project page with the filters").

## 3. Honest by construction: planned and sample

- **Planned:** an index item without a link (`- Title: note (YYYY)`) is a case that isn't written yet. It renders in grey, as a row that isn't a link, and needs no file.
- **Sample:** a page is sample when it has a comment starting with `sample` (for example `<!-- Sample case. The numbers are placeholders. -->`), or when it uses media made with `--sample`. Its status line says `sample data`, and its `log` hashes aren't checked. Real pages must cite real commits.
- **The WIP banner** shows on every page while fewer than three cases are real (linked from the index or projects.md, and not sample). It goes by itself.

## 4. Media

Photos and clips go through `media.mjs`, on your machine (it needs ffmpeg). Masters (your original exports) never enter this repo: they live in the private repo `stubfx/portfolio-masters`, cloned at `~/porcofolio/masters`. The script writes the web files next to the page and records them in `content/media.json`. The build refuses media that skipped it.

```sh
node media.mjs <master> <content path> [--poster <seconds>] [--bg <hex>] [--sample] [--force]
node media.mjs ~/exports/hero.tif work/direction-as-code/hero.jpg
node media.mjs ~/exports/turntable.mov work/direction-as-code/buoy.mp4 --poster 2
node media.mjs --embed https://youtu.be/ID work [--from <still>]   # the folder of the page that embeds it
```

| You write | `media.mjs` makes | On the page |
| --- | --- | --- |
| `hero.jpg` (from any photo master) | `hero.jpg`, the canonical file: 2400 px wide (1200 px for portrait orientation), never upscaled. Plus `hero.800.jpg`, `hero.1600.jpg` and AVIF at every width (`hero.800.avif` … `hero.2400.avif`). Turned upright if the camera says so; no metadata (no GPS) | A `<picture>` with the right size for the screen |
| `clip.mp4` (from any video master) | `clip.mp4` (H.264, plays everywhere), `clip.av1.mp4` (smaller, where supported), poster `clip.jpg` + `clip.avif`; up to 1920 px wide | **Loop** if silent and 30 s or less: plays while on screen, pausable. Otherwise a **player** with controls |
| A YouTube or Vimeo link | `youtube-ID.jpg` or `vimeo-ID.jpg` in the folder of the page that embeds it (`content/work/` for a case): the poster, from the service's thumbnail (fetched once, now) or from `--from` | Your poster with a play mark; YouTube or Vimeo loads only when pressed |
| `cutout.png` (from a master with transparency) | `cutout.png`, the fallback, as wide as fits 600 KB, plus WebP with transparency at every width (`cutout.800.webp` …) | A `<picture>` that shows whatever is under it, in day and night |

A master that hasn't changed is skipped (same file, same `--poster` time, same `--bg`): re-encoding is explicit, with `--force`.

**Transparency is kept.** JPEG can't hold it, so a master with transparency goes in as `.png`. As `.jpg` it is refused, unless `--bg <hex>` asks to flatten it onto that colour on purpose (an image drawn for a black page, which would vanish on the white day paper). An opaque master as `.png` is refused: photos are `.jpg`. Check transparent images in both themes.

**Author.** Every JPEG, PNG and MP4 `media.mjs` writes carries `Luca Molluso` as author (EXIF, PNG text, MP4 tags), in case a file travels without its page. AVIF and WebP don't carry it.

**Budgets** (the build fails above them): a loop file 10 MB (warning above 6 MB), a player file 60 MB, a photo file 600 KB, all media 700 MB. Long videos belong on YouTube or Vimeo.

- **Alt text** is the caption people see and the only thing agents get. Write it like a caption: what it is and why it matters. Empty alt text fails the build.
- **On the homepage, the figure right after the punch line shows its line below the media;** everywhere else it sits above (Luca, 2026-12-04: "with a tiny line below").
- **Portrait-orientation** media render narrower (440 px).
- **Portrait:** one, art-directed like the work. No stock photo, no avatar.

## 5. Page formats

**`index.md`** follows the llms.txt structure, so the homepage is also the agent index:

```markdown
# Luca Molluso

> Technical artist. An art director who builds what he directs.

I work in the middle: between the **idea** and the machines that make it real. …

==The **how** is cheap now. The **why** is what matters most.==

![It starts here, before any tool.](idea.mp4)

## Work

[My work](projects.md): every project in one place, filtered by kind of work.

## Timeline

### 2022–2025: BA in Art Direction, AANT.

110/110 cum laude, earned alongside the day job.

### 2017–2021: Android developer, IBM.

Native apps for a major Italian transport company. Mods got me in.

## Now

Two lines. [More in now.md](now.md)

## About

![Luca Molluso, Rome.](portrait.jpg)

Short bio. AI is a tool, not a goal. It makes me faster. It doesn't decide what's good.

## Contact

- [info@lucamolluso.com](mailto:info@lucamolluso.com)
- [linkedin.com/in/luca-molluso](https://www.linkedin.com/in/luca-molluso)
- Rome. Open to remote.
```

**`now.md`:** H1 "Now", a blockquote with the updated date, three to five list items, a link back to the index. Update it monthly; git shows when.

**The timeline is the CV** (Luca, 2026-11-28: "it should just be like a digital cv"): each entry is the role and the place in its heading and one paragraph of substance; no card rows (the work is on projects.md, linked from `## Work`). About points to it rather than keeping a second one.

**`projects.md`:** H1, the blockquote, one tagged file list (the gallery), planned case slots at the end.

**The notes** (Luca, 2026-11-29: "notes", not "blog": process from the work, with no promise of a schedule; step by step in [ADD-A-NOTE.md](ADD-A-NOTE.md)): a note is `notes/YYYY-MM-DD-name.md` (the date is the day it's published: it never moves, and it keeps the no-front-matter rule), at `/notes/YYYY-MM-DD-name/`; H1, a plain-text description (no links: it's also the note's line on the notes page and its summary in the feed), the body in the frame look, `---` and `[notes](../notes.md)` at the end. Link a note from the project it explains, and the project back to it: people arrive through the work. **`notes.md`** (`/notes/`, the door `notes`) is the notes page: H1, the blockquote, a short intro (it can link [feed.xml](feed.xml)), then a `## All notes` heading with a `<!-- notes -->` line under it. The build puts the list there, newest first (the date, the title, the description), in the page and in the published `/notes.md` alike, so nobody keeps it by hand. The `notes` door and the feed exist only while `notes.md` does, and `notes.md` needs at least one note. Every note is Luca's to approve before it goes live.

**`cv.md`** (`/cv/`, the door `cv`): the source of truth for recruiters, from the master CV in the private career repo (stubfx/career, `cv.md`, section "Master CV"; only those facts, never its job-search notes, target studios or NDA context; sectors, never clients). The career repo's `profile.md` is LinkedIn only: never a source for this page (Luca, 2026-11-29). It follows the career repo's **CV pattern** (cv.md, "CV pattern"; the order Luca set, 2026-11-29): the name as H1 ("Luca Molluso.", so the tab reads "CV · Luca Molluso, Technical Artist"); the title line as the description; the contact line as the small note under it (the grammar needs the description straight after the H1, so on the web the title comes before the contact line); the About as one paragraph, no heading; `## Skills`, 9 to 12 short items, set in a three-column grid; `## Timeline`, newest first, one entry per company (company and city in the heading, the dates in the year column; the title and one line of context; two to four bullets; modding its own entry). **Accenture Song is one entry, never split per title** (Luca, 2026-11-29: the split is LinkedIn's format only): both official titles in its first paragraph, newest first, each with its specialisation ("Business Architecture Sr Analyst · Real-time 3D and AI"), then up to six bullets. The official titles stay as HR wrote them (a background check reads them); the searchable words are the specialisation and the title line; `## Education`, one line per degree (name, school, city, years); `## Languages`, one line; `## Other`, optional and last.

**`about.md`**: the person, in the homepage's look: the positioning as its description, the modder-to-IBM story, the About loop (`about-loop.mp4`, made by `scripts/about/`: the timeline from 2015 to now as one travelling shape), "Three places" (real-time 3D, agentic AI, art direction), tools, beyond work, a pointer to the CV, contact. No timeline of its own.

**Case: Idea · Logic · Proof**

````markdown
# Title of the idea.

> One-line subtitle.

One line of context.

==What if …?==

![Hero image, written as a caption.](case/hero.jpg)

## Logic

```logic
ME                          MACHINE
brief
…
```

One line with a point of view.

```yaml
the direction file, or the key part of it
```

## Proof

![Contact sheet or result, as a caption.](case/sheet.jpg)

![The work, running. A caption.](case/turntable.mp4)

![The full walkthrough, with sound.](https://youtu.be/ID)

**40** kept of 160. **1** direction file. **2** redirects. Machine 46 min, me 5 h.

```log
a3f9c21  redirect: what changed and why          Nov 21
```

## Credits

- Machine: the tools
- Me: the decisions

---

[index](../index.md) · [next: Next case](next.md)
````

The `log` block is optional: past projects have no direction history.

**Exercises in style** (the work of 2022 to 2025, made during the BA at AANT, recovered from the old Readymag site in `~/porcofolio/readymag-archive/`; Luca, 2026-11-29: "i don't really like all those project when sold as academic ones [...] sell them as project, the dream and the essence of them but as Exercises in style. So they become way more powerful for me, as someone that never stops"): each page sells the project, its idea and its dream, never the homework. No "academy", "assignment", "exam" or "our answer". Each page follows its own content (the brief, the idea, the pieces), not the Idea · Logic · Proof template. Fixed parts: the H1, the intro blockquote, at most one punch line, and the closing line:

```markdown
---

An exercise in style, 2022 to 2025. [index](../index.md)
```

A brief set on a real brand says so in its description ("An exercise in style: launch Black Mirror’s seventh season."), so it never reads as client work, and what never ran stays in conditionals ("a recipe book the cooks would write and sign"). Real work made in those years says what it was (Frammenti: "A project with Rai Cultura, for a documentary that aired on Rai 5."). Group work says "we", without naming anyone. Translated from the Italian into the voice below.

## 6. Logic diagrams

Monospace drawings in a ```` ```logic ```` block. Column 28 is the lane line: everything to its left is the Me lane (rendered in ink), everything from column 28 is the Machine lane (rendered grey). Use box-drawing characters (`│ ▼ ▲ ─ ▶ ◀ └ ┘ ┌ ┐ ├ ┤ ┬ ┴ ┼`). Keep lines under 60 characters so they fit a phone.

On the page the diagram is drawn as an animated graph ([DESIGN.md](DESIGN.md) section 7, Logic graph): the build reads its labels (text runs, split at two spaces or a box character), its lines and its arrowheads, and times them by the flow, top to bottom, each label after the arrow that reaches it. The first row names the lanes. A line that loops back up (a redirect) is drawn last and never delays what it points at. The text stays the source: agents, the raw view and `copy.md` get the drawing as written.

## 7. Log blocks

Optional, and they must be real. Commit every direction file, brief and prompt set as it evolves, then copy the commits:

```sh
gitt log --format='%h  %s  %cd' --date=format:'%b %-d' -- content/work/<case>/direction.yaml
```

Format each line as `hash  message  date` (two or more spaces between parts). On pages that aren't sample, the build fails if a hash doesn't exist in the repo.

## 8. Voice

- First person. Short, declarative sentences. One idea per line.
- No narration of the process ("first this, then that"). Let the structure carry the sequence.
- No self-congratulation, no adjectives you can't prove, no em dashes.
- Avoid the shapes of a chat answer: no "**Label:** text" bullets, no lists of three for rhythm.
- Name sectors, never clients (NDA).
- No button fixes. Direction over retouch. Not a configurator portfolio.
- Every number, commit and claim is real and defensible live in an interview.

## 9. Facts to use

From the master CV in the private career repo (stubfx/career, `cv.md`; the source of truth, see `cv.md` above for what may be used): modder since 2015; engineer since 2017 (IBM Client Innovation Center, web then Android developer, May 2017 to Dec 2021; then Accenture Song from Dec 2021: Senior Business Analyst · Real-time 3D, then Business Architecture Sr Analyst · Real-time 3D & AI from Nov 2024); real-time 3D for global luxury fashion and automotive brands; BA in Art Direction & Visual Communication, AANT Rome, 2022 to 2025, 110/110 cum laude, earned alongside the day job; GenAI trainer for Palestre Digitali (classes of about 50); leads "AI Way of Work" sessions; ten years of transverse flute; Blender, Linux, FOSS. Email info@lucamolluso.com, LinkedIn linkedin.com/in/luca-molluso, Rome, open to remote.

**AI, named by kind** (Luca, 2026-11-29: "do not mention just claudecode, or midjourney. they can be examples"): wherever AI tools come up, say the kinds of GenAI Luca works with, as is common in ComfyUI and the industry: code generation, image and video generation, LoRA training, ControlNet, upscaling, agents and local LLMs. Product names (Claude Code, Midjourney, ComfyUI) only as examples.

**Clients under NDA** (the career repo's approved wording, 2026-11-29): name the sector, never the client. Luxury configurators: "global luxury fashion brands" (never a brand, product or collection). Automotive: "automotive brands" (never a brand, model or kind of vehicle). Defense configurators and brochures: "global aerospace and defense groups", one project "a global aerospace and defense group" (never the client's name, its country, its products or programmes). The IBM apps: "a major Italian transport company", "used by more than 150,000 people a day" (never its name, the apps' names or screenshots). No client names anywhere, even where a relationship is public.

The in-house 3D framework is called **agentic** wherever it is named (Luca, 2026-11-29: "specify \"agentic\" whenever possible"): it is built for developers and their coding agents, and ships agent skills that build a configurator from an idea; the site names it, never its client work.

Accenture is named as **Accenture Song** (Luca, 2026-11-29: "whenever you say \"Accenture, in Accenture Song\" you can write just Accenture Song. easier on the eyes"). Where a page first names it, a line can say what it is: the Accenture branch focused on delivering innovation. This replaces the earlier "Accenture, in Accenture Song" rule of 2026-11-28.

## 10. Case slots

| # | Case | Idea | Status |
| --- | --- | --- | --- |
| 01 | Direction as code | What if the art direction were the input, not the review? | Planned: needs the real project (a fully generated version was built and removed on 2026-11-28; Luca: generated campaigns "truly show that ai is not ready to do everything alone") |
| 02 | Live, in the browser | A luxury object, directed and running in real time | To capture |
| 03 | One frame | An Unreal scene, from moodboard to final light | To capture |
| 04 | Procedural | The intent first, then the graph | To capture |
| 05 | The academy (2022–2025 in the timeline) | Fifteen projects, one page each | All fifteen written, each its own world (DESIGN.md section 10), art-directed from its Readymag page |

Three real cases retire the WIP banner: the first three academy pages do it.

## 11. Worlds

A project page can bring its own look ([DESIGN.md](DESIGN.md) section 10). How one is made, step by step: [WORLDS.md](WORLDS.md). Its files sit in the page's media folder:

| File | What it is |
| --- | --- |
| `content/work/<case>/world.css` | The page's stylesheet. Must set `--paper` to a `#rrggbb` colour (the browser bar takes it). Published inside `@layer world`, below the header, without its comments (write as many as you like: the 20 KB budget counts the published file) |
| `content/work/<case>/fonts/*.woff2` | Its fonts, subset, with their licence beside them (`ofl.txt` or `license.txt`). Preloaded on that page only |
| `content/work/<case>/<name>.png` (or `.svg`, `.jpg`) | Optional. A small image the stylesheet uses through `url()`, a mask or a texture: under 200 KB, no picture of the work (pictures go in the Markdown, through `media.mjs`). It skips `media.json` |
| `content/work/<case>/world.js` | Optional. A small enhancement (under 2 KB gzipped); the page reads fully without it |

The Markdown stays the same grammar. On a world page the HTML gives the stylesheet hooks: the intro (everything before the first `##`) is `<header class="s" data-s="intro">`; each `##` opens `<section class="s" data-s="<heading id>">`; each figure carries its file name, `<figure data-m="countdown">` for `waylay/countdown.jpg`.

A figure the world draws wider than the screen (a row of screens at 300vw) says so in its stylesheet, `figure[data-m="name"]{--sizes:"…"}` (or `[data-m^=prefix]` for several), and its picture asks for that `sizes`, so the browser loads a file that stays sharp. Every other world picture asks for `100vw`.

The build refuses: `@import`; a `url()` outside the world's folder or to a missing file; any rule for the header (`.bar`, `.wip`, its buttons); a world without `--paper`; a font without its licence; a `world.css` or `world.js` without its page, and a `world.js` without its `world.css`.
