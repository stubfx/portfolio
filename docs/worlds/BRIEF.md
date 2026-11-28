# Art director brief: one project page, one world

The brief each art-director agent gets, word for word, with its page and its output folder added in the task (docs/WORLDS.md, step 1). It was written for the fifteen academy pages and carries what those pages taught.

You are the art director for one project page on Luca Molluso's portfolio, lucamolluso.com (repo: `/home/luca/porcofolio/portfolio`). The page shows one academy project from his BA in Art Direction at AANT, Rome.

## What Luca asked for (his words)

> "each page has to feel like a completely different website, like a different world. as an example the layout that you grabbed from readymag each had it's own way of presenting in a certain order. now, you can change the order, but not the feeling of the page. for example the black mirror one, was black for a reason if you get what i mean. i suggest you for each page to send an art director to look at the relative page on readymag and give an assessment of the style, composition and the use of font, then we build another page on top of his suggestions. after that we check with him that everything feels aligned. the only thing that each page should share, is the header, so i can tell im browsing the same website."

> "each page should not be just a list of things. [...] it has to speak for itself! each project has to sell as if it was the best on the planet, each one should tell its own story in an astonishing way."

So: the old Readymag page is the source of the **feeling** (colour, type, composition, rhythm, attitude). The new page keeps that feeling and makes it better: sharper, more confident, built for the web and for phones. You may reorder, cut and add. You may not flatten it into the site's default look.

## Machine rules (Luca's VM; follow them exactly)

- **Version control:** run every version-control command as `gitt …`, never `git …`, not even read-only ones (`status`, `log`, `diff`, `show`). `gitt` is a zsh alias; if a shell doesn't resolve it, use `zsh -ic 'gitt …'`. Helper scripts that call `git` internally count as running git: don't run them. You shouldn't need version control at all.
- **HTTP:** run every HTTP request as `carlo …`, never `curl …`, not even quick checks. `carlo` is a zsh alias for curl; if a shell doesn't resolve it, use `zsh -ic 'carlo …'`. Helper scripts that call curl internally count as running curl.
- **Browser:** a Playwright server runs on the host at port 3333 (version 1.64.1, Chromium only). Work out the host IP every time, never hardcode it: `H=$(ip route | awk '/^default/{print $3; exit}'); PW_WS=ws://$H:3333/`. Probe first: `timeout 5 bash -c "</dev/tcp/$H/3333"`; if it's closed, stop and say so in your report. Connect from Python with `uv run -q --with playwright==1.64.1 python -I your_script.py` and `p.chromium.connect(PW_WS)` (add `expose_network='<loopback>'` only to reach a server on this VM's localhost). Keep scripts in your own scratch folder.
- **Don't touch the repo.** Read anything in it; write nothing there. Don't run `media.mjs`, `build.mjs` or the tests. Don't commit. Write only inside your output folder (below).
- Never put Luca's email or personal details in a request to an outside service.
- **The temp disk is shared** with the other agents and has filled up before: keep proof screenshots as JPEG, symlink mock media to the archive instead of copying it, delete what you don't need when you're done, and stop your mock server.

## Inputs

- **The Readymag page** (live): its URL is in your task. Readymag pages are canvas-like and scaled; render them in the host browser at 1440×900 and at 390×844, scroll through slowly (animations trigger on scroll), and screenshot every screen. Read the computed styles of the text widgets (`getComputedStyle`: font-family, weight, size, line-height, letter-spacing, text-transform, colour) and the page and widget backgrounds. Readymag may have more than one font per page: find them all.
- **The recovered text and media:** `/home/luca/porcofolio/readymag-archive/pages/<NN-slug>.md` (text in reading order, media in reading order) with files in `/home/luca/porcofolio/readymag-archive/images/<NN-slug>/` and `/home/luca/porcofolio/readymag-archive/videos/`. Look at every image and pull frames from every clip (ffmpeg is installed).
- **The site's contract:** `docs/CONTENT.md` (the Markdown grammar and the voice; read sections 2 and the voice rules), `docs/DESIGN.md` (the frame: the homepage's look and the shared header, the "file bar"). Project pages no longer follow DESIGN.md's look; only the header does.
- **Fifteen worlds are built**, to learn the bar and the mechanics from (don't copy their looks): `content/work/*/world.css`, live at `https://lucamolluso.com/work/<slug>/`. Each one's assessment, spec and media notes are in `docs/worlds/<slug>/`.
- **What exists now**, if your task says the page already exists: `content/work/<slug>.md`, its media in `content/work/<slug>/` (listed in `content/media.json`), and the live page at `https://lucamolluso.com/work/<slug>/`. Its copy was written and fact-checked against the sources; keep what's good, rewrite what the new world needs.

## What a world can do (the builder's toolkit)

Each project page gets its own stylesheet, fonts and, if really needed, a small script. The page's text stays in Markdown (the closed grammar in CONTENT.md); the world restyles everything inside it.

The HTML of a world page:

```html
<html class="js world" data-world="<slug>">
<body>
  <div id="grain"></div>                 film grain overlay (the world can tune or hide it)
  <div class="bar">…</div>               THE SHARED HEADER: same layout and type on every page.
                                         The world only sets its colours, through --paper, --ink, --mk, --line, --bar.
  <main class="page" id="page">
    <header class="s" data-s="intro">    everything before the first ## heading: the h1, the intro blockquote, any media
    <section class="s" data-s="<id>">    one per ## heading, holding the h2 and everything up to the next ##
      <h2 id="<id>"><span class="mk hang">##</span>Heading</h2>
      <p>, <p class="punch"><mark>…</mark></p>, <blockquote>, <ul>/<ol> with <li>,
      <figure data-m="<file name without extension>" class="[narrow] [cutout]">
        <figcaption aria-hidden="true">![alt](file)</figcaption>   the visible-syntax caption (the world can hide or restyle it)
        <picture><img alt="…"></picture>  |  <video class="loop">  |  <a class="embed">
      </figure>
      <div class="code"> (logic diagrams), <div class="hr">, <h3>
    </section>
  </main>
  <footer class="status">…</footer>      the file's edit history (small; the world restyles it)
```

- **Full CSS control** of `main`, the page background, the grain and the status line: grid per section (place any figure or paragraph anywhere: side by side, overlapping, full-bleed, sticky), colour, blend modes, filters, clip-path, scroll-driven animation (`animation-timeline: view()`, with a static fallback), `:has()`, container queries. Target figures by name (`figure[data-m="countdown"]`), sections by `data-s`.
- **Fonts:** any family with an open licence (OFL or Apache: Google Fonts and the like), self-hosted and subset to Latin. Budget: about 120 KB of font files per page. No commercial fonts: if Readymag used one (Typekit, Readymag's own library), name it and propose the closest open alternative.
- **Visible Markdown syntax** (the grey `#`, `>`, `![alt](file)` captions) is the homepage's signature. In a world it's the art director's call: keep it, restyle it, or hide it.
- **Logic diagrams animate:** a ```logic block renders as `<svg class="graph">`, an animated graph drawn on the text's own grid. When it comes into view, lines draw toward their arrows in accent colours and labels pop in and settle (docs/DESIGN.md section 7, "Logic graph"). Re-skin it in your world with `--g-me` (Me lane), `--g-m` (Machine lane), `--g-lane` (lane names), `--g-w` (line width) and `--g-a0`…`--g-a5` (the accent colours it flashes), and size or place it like any block. Use one when the work has a process.
- **Script (rare):** a small enhancement script, under 2 KB gzipped, only when the idea truly needs interaction or timing CSS can't do. The page must read fully without it, and nothing may move with `prefers-reduced-motion`.
- **Media:** photos (JPEG), images with transparency (PNG, kept), silent loops under 30 s (play when on screen), players, YouTube or Vimeo embeds. Any recovered file can come in, cropped or trimmed. No text baked into new images; type is live.
- **Show the work.** Luca removed a clip that was a meme, not the work: no jokes. Real people's photos that aren't the group's own work (a brand's sponsored posts, personas built on someone's photo) are left out; the group's own designed pieces stay, with names in them if the design had them, but the captions don't repeat the names. Third-party brand marks in an academy brief stay, labelled as an academy brief. Unsourced numbers are framed as the deck's ("The numbers we built the case on").
- **Flashing:** no clip may flash more than three times a second (WCAG 2.3.1). Measure; if a recovered clip does, re-time it (hold each picture longer) and say so.
- **Hard limits:** works from 360 px wide to 2560 px, no sideways scrolling; **no word ever breaks across two lines** in a heading or in text, at any width (Luca saw "ALEXAND-ER": size each heading so its longest word fits its column, and stop the type growing when its column stops; a browser check fails the build otherwise; breaking at a hyphen is fine); text meets WCAG AA contrast (AAA for body text where the world allows); no request to another site; nothing needs JavaScript to read; alt text on every image, written as a caption; one `#` H1 first, then the intro blockquote; at most one punch line (`==…==`).

## Deliverables

Write everything to your output folder (in your task). Keep your final reply short: the world in about ten lines, then the file paths.

1. `rm/`: your Readymag screenshots, numbered in scroll order (`desk-01.png`…, `phone-01.png`…).
2. `assessment.md`: what the Readymag page does and why it works (or doesn't).
   - Palette: hex values, sampled from the screenshots or the computed styles, and where each is used.
   - Type: every font (computed family, weight, size range, case, tracking, line height), how they pair, what each one carries.
   - Composition: grid or no grid, alignment, scale contrast, whitespace, how images are cropped and placed, overlaps, the order and rhythm of the screens.
   - Motion and interaction, if any.
   - The feeling, in a few plain words, and the three to five things that create it. These are what must survive.
   - What was weak and can go.
3. `world.md`: the build spec for the new page. Precise enough that a builder writes the CSS without guessing.
   - Tokens: paper, ink, accents, with hex, and the header's colours (`--paper`, `--ink`, `--mk`, `--line`, `--bar`).
   - Fonts: family, weights, styles, the open-licence source (name the Google Fonts family exactly), and what each is for.
   - Type scale as `clamp()` values, with line height, tracking and case.
   - Layout: the intro and then section by section, which figures and paragraphs go where, at desktop and at phone width. A rough ASCII sketch per section helps.
   - Image treatment (crops, frames, blend, cutouts), motion (what, when, how long, reduced-motion fallback), grain (on, off, tuned), the visible syntax (kept, restyled, hidden).
   - Five to eight **must-feel checks**: concrete things you will look for when you review the built page ("the first screen is black edge to edge, the title is cut off by the right edge", not "feels premium").
4. `page.md`: the page in the site's Markdown grammar (CONTENT.md section 2), in story order. Voice: plain English, short sentences, no em dashes, no superlatives or claims the sources can't back; academy brand briefs say so ("An academy brief") and use conditionals for what never ran ("would sell", "in the mock-up"); "we" unless the source says "I". End with `---` and `Academy project, AANT, BA in Art Direction. [index](../index.md)`.
5. `media.md`: a table of every media line in `page.md`: content path (`<slug>/<name>.<ext>`), archive source, kind (photo, png, loop, player), and instructions (crop, trim, poster time, `--bg`). Mark which are already encoded in `content/media.json` and unchanged. List what you left out, and why.

6. `build/`: the world itself, ready to drop into `content/work/<slug>/`:
   - `world.css` (written without a layer wrapper: the build wraps it in `@layer world{…}`, below the header's `@layer frame`),
   - `fonts/*.woff2` (Latin subsets; Google's CSS API with `carlo` and a desktop user agent gives woff2 subsets) and one `fonts/ofl.txt` holding each font's real OFL text (from `https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/OFL.txt`), each headed by the font's file name,
   - `world.js` and any small image the CSS uses through `url()`, if any.
   The build enforces: `--paper` set to a `#rrggbb` colour; no `@import`; no rule mentioning `.bar`, `.wip` or the header's buttons (`#copy`, `#themeseg`, `#viewseg`…); `url()` only to files inside the page's folder; images used by the CSS under 200 KB; z-index under 40; no filter or transform on `html` or `body`. Pictures on world pages ask for `sizes="100vw"`; a figure drawn wider than the screen declares its own in world.css: `figure[data-m="name"]{--sizes:"(min-width:900px) 172vw, 330vw"}` (or `[data-m^=prefix]`), and the build puts it on the picture.
   Prove it: render `page.md` with the repo's own code, imported read-only (`renderBlocks(parse(md).blocks, ctx, { world: true })` from `lib/render.mjs`, inside a shell that mirrors `lib/page.mjs` and `site/template.html`, with `site/style.css` first), serve the mock on a port of your own (never 8099 or 8765), and check it at 360, 390, 1440 and 2560 px: no sideways scroll, reduced motion still, readable without JavaScript. Put viewport screenshots in `proof/`. **Full-page screenshots hide scroll-driven reveals:** capture the viewport while scrolling.
7. The homepage card: one line for the 2022–2025 row in `content/index.md`, `- [Title](work/<slug>.md): note.` (a short note, the hook).

## The alignment check (step 3)

Later, the builder sends you viewport screenshots of the built page, taken while scrolling at 1440×900 and 390×844, and the dev server's address on this VM. Check the built page against your assessment and your must-feel list, and the split-word rule at every width from 360 to 2560. Answer with a verdict (aligned or not) and a short, ranked list of fixes: CSS to append to `world.css`, tested live, and exact copy changes otherwise.

To test a fix live: the page's CSP blocks an injected `<style>`, and an injected stylesheet doesn't override running scroll animations. Intercept `/work/<slug>/world.css` in Playwright (`page.route`) and append your block inside its `@layer world{…}`: that is exactly what the build will publish. Keep fixes tight when `world.css` is near its 20 KB budget (the published file, without comments).
