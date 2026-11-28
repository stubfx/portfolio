# Projects page and CV timeline Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A tagged projects gallery at /projects/, the homepage's ## Work showing the #pick projects, and the timeline as a CV.

**Architecture:** Tags are parsed into file-list items; a file list with tags renders as a gallery; index.md's ## Work pulls the picks of projects.md through the render context; a small module filters a gallery by tag.

**Tech Stack:** Node (no dependencies), the repo's parse/render/page modules, plain CSS, Playwright checks on the host.

**Spec:** docs/superpowers/specs/2026-11-28-projects-and-cv-design.md

## Global Constraints

- Zero dependencies; tags.js under 1 KB gzipped; every page still passes the budgets.
- The closed grammar: anything new is documented in docs/CONTENT.md and DESIGN.md.
- No word splits, no sideways scroll, 360 to 2560 px (words, overflow checks).
- Worlds are untouched; the gallery lives in the frame look.

## Review Focus

- A tag-like word inside a note (`C#`, `#1 hit`) must not become a tag: only trailing `#tag` tokens count.
- Picks first must keep file order among picks and among the rest.
- Without JavaScript every card shows and no button is left that does nothing.
- The homepage with no projects.md (the fixture) renders as before.
- The WIP banner must not come back when the homepage loses its file lists.

---

### Task 1: Tags in file lists
**Files:** lib/parse.mjs, test/parse.test.mjs
- [ ] Test: `- [A](a.md): note. #3d #pick` gives `tags: ['3d','pick']`, note `note.`; with `(2024) #x` the year is 2024; `C# rules.` keeps no tag; planned items take tags too.
- [ ] Implement: strip trailing `(\s+#[a-z][a-z0-9-]*)+$` before the LINKED/PLANNED match.

### Task 2: The gallery and the homepage picks
**Files:** lib/render.mjs, lib/page.mjs, test/render.test.mjs
- [ ] Test: a tagged list renders `<div class="gallery">` with a `.tags` bar (`#all`, `#pick`, others by first appearance), picks first, chips per card, planned cards dashed; an untagged list outside the Timeline is still the index table.
- [ ] Test: `ctx.picks()` items render at the start of index.md's `## Work`, without bar or chips; no picks, nothing.
- [ ] Implement `gallery(items, {bar, chips})` in renderBlocks; page.mjs gives `picks` (projects.md's #pick items) to index.md only.

### Task 3: The filter, the grid, the budgets
**Files:** site/tags.js, site/style.css, lib/page.mjs, test/budgets.test.mjs, test/style.test.mjs, test/e2e/check.py
- [ ] Tests: style (grid columns, chips, bar hidden without JS); budgets (tags.js on gallery pages with a bar, under 1 KB); e2e `gallery` (columns 3/2/1, a click filters, `#all` restores, no-JS shows all, the homepage shows only picks).
- [ ] Implement, watch them fail first.

### Task 4: The WIP banner
**Files:** lib/site.mjs, test/site.test.mjs
- [ ] Test: realCases counts linked pages in projects.md too. Implement.

### Task 5: Content and docs
**Files:** content/projects.md, content/index.md, content/about.md, docs/CONTENT.md, docs/DESIGN.md, test/e2e/check.py (rows: the fixture only)
- [ ] Write projects.md, the ## Work section, the CV timeline, the About pointer; document tags, gallery, ## Work.
- [ ] Build, node --test, all browser checks; commit; push.
