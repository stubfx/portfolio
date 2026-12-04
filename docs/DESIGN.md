# Design

The visual system. Values here are the source of truth for `site/style.css`.

## 1. Mood

A journal page set in README formatting. Huge, punchy headlines across the screen; large, calm body text; generous space; one soft red line of conviction per page; film grain over everything. Typography carries the page; photos and loops carry the proof. The look alone is not the differentiator (type minimalism and monospace minimalism are common in 2026): the ideas, the footage of real work and the real history are.

## 2. Themes

Day is built on the **official Catppuccin Latte** values (`@catppuccin/palette`, its `css/catppuccin.css`; verified Nov 27, 2026), with one deliberate exception: the main text is pure black. Night is our own: a **warm, almost neutral dark** with a very faint orange tint.

- **Day = Catppuccin Latte, text pure black `#000`. Default.** Latte's own Text (`#4C4F69`) reads soft and washed out as the main voice; black on Latte paper reads like printer's ink, and the Catppuccin blue-greys around it become a clear second voice (the machine) instead of faded text.
- **Night = warm neutral dark.** Cozy: a page under a reading lamp, not a code editor. Every neutral carries the same faint orange tint (OKLCH hue 60, chroma under 0.015), so it reads as warm charcoal and warm paper-white, never brown or beige. The punch line becomes a soft coral red that sits in the same warm family. One switch in the file bar.

| Token | Day: Latte (default) | Night: warm neutral | Use |
| --- | --- | --- | --- |
| `--paper` | Base `#EFF1F5` | `#1C1917` | Background |
| `--ink` | **Pure black `#000000`** | `#EBE5E0` | Text: me. Headings, body, links, table titles, code, buttons |
| `--grey` | Subtext1 `#5C5F77` | `#B4ACA6` | Machine output, secondary text, captions, code keys, commit hashes |
| `--mk` | Overlay0 `#9CA0B0` | `#726A64` | Syntax markers only (decorative) |
| `--line` | Surface0 `#CCD0DA` | `#312D2A` | Hairlines, image fallback background |
| `--red` | Maroon `#E64553` | Coral red `#E66F62` | The punch line only; link hover |
| `--bar` | Base at 90% opacity | Paper at 88% opacity | File bar background |

Night values were set in OKLCH at hue 60 (tune there, not in hex): paper L 0.215 C 0.006, ink L 0.925 C 0.010, grey L 0.75 C 0.013, markers L 0.53 C 0.013, line L 0.30 C 0.008, punch line L 0.68 C 0.15 at hue 28.

**Rules**

- Black is for the main text in most cases. Not black: machine output and secondary text (`--grey`), syntax markers (`--mk`), the punch line (`--red`).
- The punch line colour (Maroon by day, coral red by night) is the accent for an idea, an inspiration, an innovation, used sparingly (Luca, 2026-11-29: "to avoid ai slop mimic"): it appears only in the punch line (one per page) and on link hover. Never on buttons, borders or decoration. A red underline for words in a sentence was tried and dropped the same day (Luca: "you can actually remove the red underline, i don't like it").
- The print marks' process chips (section 8) are the one other colour, at 6 px, in the margin.
- Images and video keep their own colours: they are content, not chrome.
- No other colours in the UI.

## 3. Contrast and accessibility

| Pair | Day (Latte, default) | Night (warm neutral) |
| --- | --- | --- |
| Text on paper | 18.6:1 (AAA), black | 14.0:1 (AAA) |
| Secondary on paper | 5.5:1 (AA) | 7.8:1 (AAA) |
| Punch line on paper | 3.5:1 (AA large) | 5.7:1 (AAA large) |
| Markers | decorative, hidden from assistive tech | decorative |

Main text is AAA in both themes. By day, secondary text is AA (Latte Subtext1) and the punch line is AA large: it is never smaller than 32 px bold, so it qualifies as large text. Night is AAA throughout (the punch line counts as large text). **AAA fallback for day** (if it becomes a hard rule): with black as the main text, Latte Text `#4C4F69` (7.1:1) becomes the secondary grey, and Latte Red `#D20F39` (4.8:1) the punch line. The me/machine contrast survives the swap.

Other accessibility rules: one H1 per page; real headings, lists, tables and figures; visible focus styles (2 px outline in `--ink`); every image has alt text written as a caption; `prefers-reduced-motion` stops the grain and keeps loops on their poster; every loop can be paused (WCAG 2.2.2); nothing requires JavaScript to read.

## 4. Type

| Role | Family | Notes |
| --- | --- | --- |
| Display (H1, H2) | Archivo Black (OFL) | Weight 400, tracking about -0.045em |
| Punch line | DM Sans (OFL) at 600 | The text face, large and red: lighter than the display face (Luca: "that font looks a bit too heavy on my eyes"). Tracking -0.035em; bold words in Archivo Black on frame pages |
| Text (body, lists, blockquote, table) | DM Sans (OFL), variable | Optical sizing on; bold 700 for `**strong**` |
| Mono (syntax markers, captions, code, file bar, status line) | JetBrains Mono (OFL), weight 400 | Self-hosted. Covers the box-drawing lines and the `▲ ▶ ▼ ◀` triangles of the logic diagrams; IBM Plex Mono lacks the triangles |

All fonts self-hosted as subset woff2 with their OFL files, preloaded, with `font-display: optional`: they are there in time on almost every visit, and when they aren't the page keeps its fallback face instead of jumping when they arrive. The fallback faces are matched to the fonts on the site's own text (`scripts/fonts.py`: Arial measured from Arimo with the same character weights, DM Sans at the optical size of body text on a phone, Arial Bold for the punch line and its bold words), so a page that keeps them still looks close. No Google Fonts or other external requests.

**Scale** (fluid)

| Element | Size | Line height | Max width |
| --- | --- | --- | --- |
| H1 | `clamp(46px, 11.2vw, 184px)` | 0.9 | none |
| H2 | `clamp(32px, 5.4vw, 88px)` | 0.95; 1.45em space above | none |
| Punch line | `clamp(32px, 5.6vw, 92px)` | 0.98 | 13em |
| Blockquote | `clamp(24px, 2.9vw, 46px)` | 1.12 | 20em |
| Body, list items | `clamp(19px, 2vw, 30px)` | 1.3 | 29em (paragraphs), 31em (list items) |
| Index table: case title | `clamp(20px, 2.3vw, 34px)` | | |
| Index table: idea | `clamp(15px, 1.3vw, 20px)` | 1.35 | |
| Captions, file bar, status line, code | 11 to 16 px mono | | |

## 5. Layout

- Page max width 1560 px, centred. Side padding `clamp(18px, 7vw, 120px)`.
- **Hanging gutter:** 3.6 rem on the left, holding the block syntax markers, on screens wider than 720 px. Below 720 px the gutter is 0 and markers sit inline, smaller.
- Text keeps its measure; photos, video, embeds and the index take the full content width.
- Vertical rhythm comes from the type sizes above; no cards, no boxes, no shadows.

## 6. Visible syntax

The page shows its own Markdown, quietly.

- **Shown** (in `--mk`, mono, `aria-hidden="true"`): `#`, `##`, `###` before headings; `>` before blockquotes; `-` and `1.` before list items; `|` before tables; the code fences with their language; `---`; HTML comments; the full `![alt](file)` line above images; the `==` around the punch line.
- **File lists** (the Work index) show a hanging `-` on each row, as in the source. The column labels and row numbers are typesetting, not syntax.
- **Hidden:** inline markers (`**`, link brackets and URLs, backticks). At body size they read as noise.
- Block markers **hang** in the left gutter at about `calc(0.11em + 11px)`, right-aligned, so the text edge stays clean.

## 7. Components

**WIP banner** (shown automatically while fewer than three cases are real): a full-width strip above the file bar, not sticky, so it scrolls away. `--ink` background, `--paper` text, mono 12 px, `role="note"`. Text: "**WIP** · This site is being rebuilt in the open, on GitHub. Sample content and numbers for now." with "on GitHub" linking to the repo. Inverted ink like a pressed button: no red, no icon.

**File bar** (sticky top, `--bar` background with a light blur, 1 px `--line` bottom border): breadcrumb path in mono (`lucamolluso.com/work/frammenti.md`, last segment in `--ink`, the rest in `--mk`); then **the doors**, `home  work  about  cv` in mono `--mk` (`home  work  notes  about  cv` once there are notes: the door shows only while `content/notes.md` exists), at the same spot on every page (the bar is a grid: the path has its own column, 46 characters, enough for the longest page name; Luca: "the menu should not move when the page changes"), the current one in `--ink` and underlined (Luca: "as i did on readymag on top of the menu: home/my work/aboutme"; the cv for recruiters), on every page, worlds too; below 720 px they take the path's place. On the right a **copy.md** button and a **rendered · raw** switch. The **day · night** switch is hidden for now and the head script paints day whatever an old visit stored (Luca, 2026-11-29: "you can remove the day night selector [...] just hide it for the moment. this is paper after all"); the night look stays in the CSS for later. Without JavaScript, copy and the theme switch are hidden and a plain **raw** link to the `.md` replaces the view switch. Buttons: 1 px `--ink` border, mono 12 px; pressed or hover state inverts (`--ink` background, `--paper` text). Below 720 px the view switch hides.

**Status line** (bottom, mono 12 px, `--mk`): file name in `--ink`, edit count, last edit date, a `history` link in `--ink`.

**Punch line:** a paragraph that is only `==text==`. DM Sans 600, Maroon, grey `==` on both sides. It breaks between its sentences, never inside one when the sentence fits a line; a sentence too long for one line wraps evenly, with no word left alone (Luca: "make sure to not break the phrase in a weird way"). The `punch` browser check holds it from 360 to 2560 px. On a frame page, bold words in it are set in the display face, Archivo Black at 400 with the h1's tracking (Luca, 2026-12-04: "how and why in bold"). Plain bold barely shows: the line sits at 600 and the DM Sans file stops at 700. Without the web fonts the bold words fall back to Arial Bold, like the line around them, never lighter (`--display-bold`). Worlds set their own.

**Index** (the Work file list, rendered as a table): column labels `# · case · idea · year` in 11 px mono caps `--mk` over a 1 px `--ink` rule; rows separated by `--line` hairlines; a hanging `-` in `--mk` on each row. Columns: number from the row's position (mono, `--mk`), case title (link, large body size), idea (`--grey`, smaller), year (mono, `--mk`, right-aligned). **Planned** rows (no link yet): title in `--grey`, no underline, not a link. Below 720 px: no header; each row stacks as number, title and year on one line, the idea below.

**Timeline** (`## Timeline` on the homepage): each `### YYYY: Title` entry is a two-column grid inside the text column, the year (mono 13 px, `--mk`) in a 6.5 rem column on the left, title and text on the right, the `###` hanging as everywhere. Newest first. Below 720 px the year sits above the title.

**Notes** (the list on /notes/, `lib/notes.mjs`): the same entries, one per note, newest first: the publish date (`2026-11-29`, mono 13 px, `--mk`, like the file names) in the year column, the title as a linked `###` with a hanging `-` (its source is a list item), the description below in body type. Below 720 px the date sits above the title.

**Hover cover** (`site/peek.js`, frame pages): a link in text to a project page carries the page's cover (`data-cover`, set by the build); with a mouse, hovering it floats the cover beside the pointer, 320 px wide at most, 4:3, a soft shadow, a 150 ms fade, never in the pointer's way, never printed. Not on cards (they show their cover) and so not on /projects/ (Luca: "in the projects page, no image on hover, is redundant and covers my view"); the script loads only where a link carries a cover.

**Widows and orphans** (Luca, 2026-11-29: "a pass to avoid widows and orphans, it's very very important"; "the fix [...] must not be increasing or decreasing the line, but rather breaking it whenever we feel like it's necessary (the raw version should not be broken)"): no text block that wraps ends on one word alone, and the fix only moves breaks, never the measure or the type. Body text (paragraphs, list items, quotes, captions, table cells, card notes) is glued when the page is built (`lib/render.mjs`): the last two words take a no-break space, and short words travel with the next one ("I", "a", "an", "the", "of", "to", "in", "at", "on", "by"; no chains, and a block already ending on a bound pair isn't glued again), so "I / work across" can't happen. Punch lines glue their sentences' last two words, without binding (display type). Headings keep balanced wrapping, and `site/heads.js` binds a lone last word to the one before it in the browser, at the real width, when the two fit (re-measured after the fonts and on resize). A lone word that can't share a line with its neighbour at that size stays: fixing it would mean changing the type. The Markdown, the raw view, copy.md and llms.txt keep their spaces. The `orphans` browser check holds it from 360 to 1920 px.

**Skills grid**: a list right under a `## Skills` heading (the CV) sets in a grid, three columns from 900 px, two from 600 px, one below (the career repo's CV pattern: "9 to 12 short items in a three-column grid").

**The note under the description**: a second blockquote right under the page's description renders as a small mono line in `--mk` (the homepage: "Looking for my cv.md?", for recruiters).

**Row of cards** (a file list inside the Timeline): runs edge to edge across the screen, wider than the text; its first card lines up with the entry's text and the row runs off the right edge. Cards are 22 rem wide (72 vw on phones, so the next one peeks in), with a 4:3 cover cropped to fill, then the page's file name (mono 12 px, `--mk`), the title (body size) and the note (`--grey`). Planned cards: a dashed `--line` frame where the cover would be, title in `--grey`, no link. Native horizontal scroll with snapping and no visible scrollbar (Luca: no scrollbars in the rows); swipe, trackpad and keyboard scroll it, no JavaScript needed. With JavaScript, on screens with a mouse, two 44 px arrow buttons in the bar-button style (ink outline, paper fill, inverted on hover) scroll by most of a screen, and hide at each end. Hover lifts the cover to 103% (150 ms) and turns the title Maroon; nothing moves with reduced motion.

**Gallery** (a file list with tags: /projects/; CONTENT.md, "Tags and the gallery"): the row's cards in a grid as wide as the tables (1180 px at most), three columns from 900 px, two from 600 px, one below, 36 px between rows and 16 px between columns. Under each note, its tags in mono 12 px, `--mk`. Above the grid, the tag bar: buttons in the bar-button style (mono 12 px, ink outline, paper fill; pressed or hovered is inverted), `#all` pressed first; a click shows only the cards with that tag (`site/tags.js`, about 0.4 KB). No bar without JavaScript.

**Table** (any other Markdown table): content, so it reads as text. Header from the table itself in 11 px mono caps `--grey` over a 1 px `--ink` rule; cells in body text, `--ink`, separated by `--line` hairlines; one hanging `|`. Long words and URLs wrap anywhere, in every table, so nothing widens the page.

**Figure:** the `![alt](file)` line in 13 px mono above the media (alt in `--grey`, syntax in `--mk`), then the photo or video at full content width. Portrait-orientation media max 440 px wide. One exception: on the homepage, the figure right after the punch line (the idea loop) shows the line below the media, 12 px under it (Luca, 2026-12-04).

**Loop** (a silent clip of 30 s or less): no chrome. It plays while at least half of it is on screen and pauses otherwise. It is focusable; click, Enter or Space toggles it. A small tag bottom right (`pause` or `play`, mono 11 px) shows on hover and keyboard focus and stays while paused. With reduced motion, or without JavaScript, it shows its poster with native controls.

**Player** (a clip with sound, or longer than 30 s): native controls, poster, never autoplays.

**Embed** (YouTube or Vimeo): my poster at 16:9, a `▶` in the centre (mono), and a tag bottom right, `YouTube · loads on play` or `Vimeo · loads on play` (mono 11 px). Pressing it swaps in the privacy-enhanced player. Without JavaScript it is a link to the video.

**Code blocks:** fences visible in `--mk`; content in mono, `--ink`.
- `logic`: a two-lane diagram, drawn as a **logic graph** (below).

**Logic graph** (a ```logic block; Luca: "animated graphs [...] with the artistic direction of the animation videos"): the diagram redrawn as SVG on its own character grid, so it looks like the text, then animated in the homepage loop's style: flat, quick and punchy. When it comes into view, each line draws toward its arrow in an accent colour (Latte peach, blue, green, mauve, maroon, teal, cycled), each arrowhead lands with an overshoot, each label pops in in its accent and settles to its lane's colour (Me lane `--ink`, Machine lane `--grey`, lane names `--mk`). The flow sets the order: top to bottom, each label after the arrow that reaches it, a redirect last. The whole graph plays in about 2 to 3 s, so it needs no pause control; it plays again each time it comes back into view. The engine is CSS keyframes plus `site/graph.js`, which hands each piece its moment and arms the graph. With reduced motion or without JavaScript the graph is simply there, finished. Screen readers get one line: "Diagram. ME: … MACHINE: …". A world re-skins it with `--g-me`, `--g-m`, `--g-lane`, `--g-w` (line width) and `--g-a0` to `--g-a5` (the accents).
- `yaml`: keys in `--grey`, values in `--ink`.
- `log`: hash and date in `--grey`, message in `--ink`.

**Links:** underline 0.07em thick, offset 0.14em; hover turns Maroon.

**Horizontal rule:** a grey `---` in mono with generous space above.

**Comments:** `<!-- ... -->` shown as small grey mono text: they are part of the file.

## 8. The human layer: grain

The only effect. Ported unchanged from the previous site (see [BUILD.md](BUILD.md) section 11).

- A 128 px grey noise tile on a fixed layer at 200% of the viewport, above the content, `pointer-events: none`.
- Jumped to a random offset with transforms 8 times a second.
- Night: opacity 0.05, normal blending. Day: opacity 0.07, multiply blending.
- Still with reduced motion, paused when the tab is hidden, hidden when printing.
- Off with `?nograin` in the URL, for performance tests only: no layer, no timer (see [BUILD.md](BUILD.md) section 11).

### The pencil

On the frame pages the mouse draws (Luca: "make the mouse cursor draw like a pencil that fades away on the background [...] smooth af [...] stupidly real with simple strokes"). `site/pencil.js` keeps a canvas on top of the page (Luca: "on top of everything in the page while retaining the click of the elements"): above the content, under the header and the grain, and every click passes through it (`pointer-events:none`). By day it multiplies into what it crosses, so over a photo it darkens like pencil on a print; by night it draws normally:

- **Smooth:** every sample the mouse gives (coalesced events), lightly steadied, drawn once per frame as one curve through the midpoints, at the screen's resolution.
- **Real:** the stroke is a graphite texture (holes and an uneven deposit where the paper's tooth catches it) fixed to the paper, under the film grain. A quick stroke lays down less graphite: thinner (2.2 to 5.2 px; Luca: "make it 2x thicker") and lighter, pressed from full strength at a slow hand (0.3 px/ms) down to a quarter at a flick (3 px/ms and up), both eased from point to point (Luca: "the faster i move, the lighter the touch!"). A quick hand's events land unevenly in time, so the measured speed is steadied first, and a quick line tapers evenly instead of leaving bumps (Luca: "when i move fast it leaves a bit of bumps"); `test/pencil.test.mjs` holds the wobble and the response. The `pencil` browser check compares a slow stroke with a quick one. Graphite `--pencil`: `#30344a` by day at 78%, `#e3dcd6` by night at 62%.
- **On the page:** marks are kept in page coordinates, so a line drawn on a spot scrolls with it.
- **Scrolling draws too** (Luca: "the pencil should draw even when i scroll"): the pencil rests under the mouse and the paper slides beneath it, so a scroll leaves a straight line from where the mouse rests. A wheel jumps further than a hand, so scroll points allow longer jumps and pauses before a new line starts.
- **The switch** (Luca: "an accessibility button on the bottom right corner [...] i should be able to disable the pencil"): a `pencil on` / `pencil off` button in the header's button style, fixed 16 px from the bottom right corner, `aria-pressed`, remembered in `localStorage` under `pencil`. It exists only where the pencil does; off clears the drawing and hides the canvas.
- **Fades** from its oldest end; a mark lasts 6 s (Luca: "pencil ttl should be 2x").
- **Stays down** (Luca: "on slow pc's the fast movement breaks the pencil strokes, we need to patch it with a line"): a slow computer delivers a quick hand's moves late and far apart, and the curve bridges them instead of lifting. The pencil lifts only when the mouse comes back into the window, after a rest of 1.5 s, or when a scroll jumps more than 900 px. The tip is steadied by time, not per event (0.4 every 8 ms), so sparse events never leave it behind the cursor. `test/pencil.test.mjs` holds both.
- **Where:** frame pages only (a world has its own look), with a mouse only (hover and a fine pointer); never on touch, never with reduced motion, never printed. Decorative, `aria-hidden`, never in the way of a click.

### The margin label

On the frame pages, the name of the section you're in sits at the middle of the left margin (Luca: "on the left side, on the center of the screen just leave the name of the section we are on, change it with a simple very very sweep animation"). `site/here.js`: written as Markdown, `## Timeline` (the page's `# Title` above the first section), JetBrains Mono 12 px in `--mk`, set vertically and reading upward. A heading counts once its top passes 45% of the screen. A new name sweeps in along the line while the old one sweeps out ahead of it (0.45 s, easing out); with reduced motion it simply changes. From 1100 px wide, centred in the free margin, clear of the hanging markers; never printed; `aria-hidden` (the headings are the real navigation). A page whose only heading is its title still shows it, `# Projects` (Luca: "should be there even if it's only one").

### Print marks

On the frame pages the margin label is framed by a printer's marks (Luca: "support the text on the left with some print markings such as the black reference for print and the basic cmyk colors"), all on the label's axis and fixed with it: a registration mark near the top (22 px, `--mk`); at the bottom the process chips, cyan `#00aeef`, magenta `#ec008c`, yellow `#fff200`, black `#000`, then a black tint ramp at 75, 50, 25 and 10% (white tints by night), each chip 6 px; and hairline trim marks closing the column at the top and bottom. The chips are the frame's only colour besides the punch line: a deliberate exception, kept tiny. CSS only (`body::before`, `body::after`, `main::before`, `main::after`); from 1100 px, never on a world, never printed.

## 9. Motion

Only the grain, loops, logic graphs and the pencil's fading line move. No page transitions, no scroll effects, no hover animations beyond colour. Both stop with `prefers-reduced-motion` (a loop can still be played by hand).

## 10. Worlds: each project page is its own site

Everything above is **the frame**: the homepage, Now, About, the 404 and the header on every page. Each project page is a **world**: a different website with its own palette, type, composition and motion, carried over from the project's own presentation (its Readymag page, for the academy work). Luca, 2026-11-28: "each page has to feel like a completely different website, like a different world [...] the only thing that each page should share, is the header, so i can tell im browsing the same website."

- **Shared:** the file bar (and the WIP banner while it shows). Same type (JetBrains Mono 12 px), same layout, same controls, on every page. It sits in its own cascade layer (`@layer frame`) above any world, so a world can't move or restyle it. A world sets only the header's colours, through `--paper`, `--ink`, `--mk`, `--line` and `--bar`, so it reads on that world's background.
- **Not shared:** everything inside `<main>`, the page background, the grain (a world tunes or hides it), the status line, the visible Markdown syntax (a world keeps, restyles or hides it). Sections 1 to 9 don't bind a world, except accessibility (section 3's rules: AA contrast at least, visible focus, reduced motion) and the budgets in [BUILD.md](BUILD.md) section 12.
- **Day and night** are the frame's. A project is meant to be seen as presented (Luca: "projects should not have day and night unless specified otherwise"): a world has one palette of its own, chosen by its art direction, so the theme switch hides on world pages; the stored choice still applies on the frame pages. A world gets a night version only when its art direction specifies one.
- **How a world is made:** an art director (an agent) studies the project's original page: style, composition, type. It writes the world's spec and the page; the page is built on that spec; then the same art director checks the built page against its spec, desktop and phone, and the fixes go in before it ships. The full process, and what it taught, is in [WORLDS.md](WORLDS.md).
- **Rules a world keeps:** no request to another site (fonts self-hosted, open licences only: OFL or Apache); works from 360 px to 2560 px with no sideways scroll; nothing needs JavaScript to read; nothing moves with `prefers-reduced-motion`; z-index under 40 (the header's); no filter or transform on `html` or `body` (they would reach the header).
