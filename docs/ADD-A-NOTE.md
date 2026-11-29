# Adding a note: the guide for agents

Luca asked for this on 2026-11-29 ("go with 1, build the blog section"), a section of lucamolluso.com with no interaction and no database, then named it notes the same day ("yes, rename to notes"): process from the work, linked to it, with no promise of a schedule. Not a blog. This is the whole path for a note, from the first draft to the page live, with every file it touches and every check it must pass. Follow it in order. When this file and another doc disagree, the other doc wins for its own subject (CONTENT.md for the grammar and voice, DESIGN.md for the look, BUILD.md for the outputs); fix this file in the same commit.

## 0. The rules that never bend

1. **Machine rules** (from Luca's global instructions; pass them to every agent you dispatch): version control as `gitt`, never `git`; HTTP as `carlo`, never `curl` (in a non-interactive shell: `zsh -ic 'gitt …'`); browsers only through the Playwright server on the host (ADD-A-PROJECT.md section 1 has the commands). The portfolio's own build and tests may spawn git themselves; that is the only exception.
2. **Luca approves every note before it is pushed.** An agent may draft one; it never goes live on its own (Luca: "ai is not ready to do everything alone"). Show him the draft (a preview link from the VM, section 4), push only on his yes.
3. **Facts only, in his voice** (CONTENT.md section 8): first person, short sentences, verbs and specifics; no em dashes; no adjective you can't prove; AI named by kind (code generation, image and video generation, LoRA training), products only as examples; sectors, never clients (the NDA wording in CONTENT.md and the private career repo's README). Every number in a note must be checkable: in this repo, on the site, or in the career repo's master CV (`cv.md`; its `profile.md` is LinkedIn only).
4. **Pushing `main` publishes the live site.** Every commit builds alone.

## 1. The map: every place a note touches

| What | Where | Made by |
| --- | --- | --- |
| The note | `content/notes/YYYY-MM-DD-name.md` | You, then Luca |
| Its media (web files) | `content/notes/` beside it, named after it (`YYYY-MM-DD-name-hero.jpg`…) | `node media.mjs` only (CONTENT.md section 4) |
| The media manifest | `content/media.json` | `node media.mjs` only |
| The notes page | `content/notes.md` | Already there: its `<!-- notes -->` line lists every note by itself |
| The feed, structured data, sitemap, `llms-full.txt`, the `notes` door | Written by the build | Nothing to do |

You don't add the note to any list: the build lists it on /notes/, in the published `/notes.md`, in `/feed.xml` and in the sitemap.

## 2. The file

- **Name:** `content/notes/YYYY-MM-DD-name.md`. The date is the day it is published (it never moves: change it only if Luca publishes on another day, and before the first push). The name is lowercase letters, digits and dashes. Keep it short: the file bar shows `lucamolluso.com/notes/<file>` in 46 characters, so a name up to about 9 characters shows whole (`2026-11-29-this-site.md`); a longer one is cut with an ellipsis, which works but hides the end.
- **URL:** `/notes/YYYY-MM-DD-name/`, the raw Markdown at `/notes/YYYY-MM-DD-name.md`.
- The build refuses a name that isn't a real date plus a name, and a note in a subfolder of `content/notes/`.

## 3. The page

Same grammar as every page (CONTENT.md section 2):

```md
# How this site is built.

> One line: what the note says. Plain text, no links: it is also the note's line on /notes/ and its summary in the feed.

The first paragraph.

## A section

…

---

[notes](../notes.md)
```

- **H1:** the title, a sentence with its full stop, like the site's other titles. It becomes the list entry, the tab title ("<title> · Luca Molluso, Technical Artist"), the feed entry and the `BlogPosting` headline.
- **Description:** the blockquote right under the H1, one or two sentences, **no links** (the build refuses them).
- **Body:** paragraphs, `##` sections, lists, tables, code fences (`logic`, `yaml`, `log`), photos and loops, at most one `==punch line==`. Link other pages by their `.md` file, relative to `content/notes/`: `[the CV](../cv.md)`, `[Frammenti](../work/frammenti.md)`. A link to a project shows its cover on hover, as everywhere.
- **Link it from the work.** A note that explains a project gets a link from that project's page, and links back to it: people arrive through the work, not by browsing notes. A note about the whole site can be linked from the homepage. Those links change Luca's pages, so ask him first.
- **End** with `---` and a link back: `[notes](../notes.md)`.
- No front matter, no worlds: a note wears the frame look (paper, margin marks, margin label, pencil). The status line shows "published <date>" from the file name and the edits from git.

## 4. Build and check

```sh
node build.mjs                      # validates first: any problem stops it, with file and line
node --test                         # the unit tests
node build.mjs --serve --host 0.0.0.0   # preview; Luca opens http://<VM>:8080/notes/ (VM address: section 1 of ADD-A-PROJECT.md)
```

Then the browser checks on the exact commit you will push: `uv run -q --with playwright==1.64.1 python test/e2e/check.py` (all; at least `words orphans overflow nojs focus header notes here marks`). The `orphans` and `words` checks read every page at 360 to 1920 px: a note that ends a paragraph on a lone word fails, and the fix is the wording or the build's glue, never a manual line break.

Look at the note yourself at 1440 and 390 px, and send Luca the preview link with the draft.

## 5. Commit and ship

- One note, one commit: `content: a note, "<title>"`, with the media and `content/media.json` if it has any.
- Push only after Luca's yes, with the checks green on that commit (CLAUDE.md "Before pushing").
- After the push, `/feed.xml` and `/notes/` update by themselves; feed readers pick the note up on their next poll.

## 6. Editing or removing a note

- **Editing:** change the file; the date stays (the feed shows the edit as the entry's `updated`). Fix facts openly: a correction is a sentence in the note, not a silent rewrite of a claim.
- **Renaming:** avoid it after the first push (the URL is the file name, and links and feed readers keep the old one).
- **Removing:** delete the file (and its media through `node media.mjs`, CONTENT.md section 4). The last note can't go while `content/notes.md` exists: the build needs at least one note, so remove `content/notes.md` too and the `notes` door disappears.

## 7. How it works (for changing the machinery)

- `lib/notes.mjs`: the note rule (`postDate`), the order (`notes`: date, then file name, newest first), `expandNotes` (the `<!-- notes -->` line becomes a `notes` block for the page and a file list in the published Markdown; refusals become page errors), `lastEdit`, `feedTitle`.
- `lib/render.mjs`: the `notes` block, as timeline entries (the date in the year column).
- `lib/page.mjs`: the `notes` door (only when `content/notes.md` exists), "published" in the status line, `og:type` article and `article:published_time`, the feed's head link, the structured data's inputs.
- `lib/outputs.mjs`: `feed()`, the Atom feed. `lib/seo.mjs`: `Blog` and `BlogPosting`.
- Tests: `test/notes.test.mjs`, the notes tests in `test/build.test.mjs`, `test/render.test.mjs`, `test/style.test.mjs`; the `notes` browser check on the fixture notes in `test/fixtures/e2e/content/`.
- The design and its reasons: `docs/superpowers/specs/2026-11-29-notes-design.md`.
