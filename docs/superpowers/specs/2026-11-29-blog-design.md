# Blog section: design

> **Renamed to notes** the same day (Luca: "yes, rename to notes"): `/notes/`, `content/notes/`, the door `notes`. "Blog" promised a schedule and read as a diary; these are notes from the work. The design below is otherwise what was built.

Approved approach: option 1, a blog section on lucamolluso.com (Luca, 2026-11-29: "go with 1, build the blog section"). No interaction, no database.

## Intent

The portfolio's style, extended to writing: posts that back up the work (breakdowns, process), in the same paper, read the same way by people and agents. Writing a post should be as simple as dropping one Markdown file in `content/blog/`.

## Goals

- A post is one `.md` file. Everything else (the posts page, the feed, search-engine data, the sitemap) follows from it.
- Same look and rules as every frame page: paper, margin marks, margin label, pencil, no widows or orphans, raw view, `copy.md`.
- One file, two readers still holds: the raw `.md` an agent reads shows what the page shows.

## Non-goals

Comments, likes, search, newsletter, accounts, analytics. Tags and categories, pagination, drafts and scheduled posts (a draft is a file not pushed yet). Worlds for posts. All can come later; none is in this version.

## Anti-goals

- A blog that dilutes the portfolio: no `blog` door and no /blog/ while there's no real post, and no filler posts.
- Posts written by AI alone (Luca: "ai is not ready to do everything alone"). An agent may draft; Luca approves every post before it's pushed.

## Decisions

| Area | Decision |
| --- | --- |
| Files and URLs | `content/blog.md` is the posts page, at `/blog/`. A post is `content/blog/YYYY-MM-DD-slug.md`, at `/blog/YYYY-MM-DD-slug/` (the URL is the file path, the site's rule). The build fails on a post name that isn't a real date plus a lowercase slug. |
| Dates | The date in the file name is the publish date: it never moves, and it keeps the no-front-matter rule. The last edit still comes from git. |
| Posts page | `blog.md` holds its H1, its description and an optional intro. The build adds the list of every post, newest first: date (`2026-11-29`, mono, like the file names), title, the post's description. The list goes into the published `/blog.md` too, so the raw view, `copy.md`, `llms-full.txt` and agents see the list the page shows. Nobody keeps it in sync by hand. |
| Post page | The frame look. H1 and description blockquote, as on every page. The status line adds "published" and the date. |
| Feed | `/feed.xml`, Atom: one entry per post with title, link, published date, last edit and the description as the summary. Linked from every page's head and from the posts page. |
| Door | `blog` in the file bar: `home work blog about cv`. It shows only when `content/blog.md` exists. The bar must still fit at 360 px and not move between pages. |
| Search engines | A post: `BlogPosting` (headline, datePublished, dateModified, author, image, url) plus a breadcrumb (Luca Molluso › Blog › post). `/blog/`: `Blog` listing its posts. The sitemap and `llms-full.txt` pick posts up as they do every page. |
| Voice | CONTENT.md's rules: facts only, first person, no em dashes, no unprovable adjectives, sectors not clients, AI named by kind. |
| Docs | `docs/ADD-A-POST.md`, step by step like ADD-A-PROJECT; CONTENT.md (the two page formats), BUILD.md (the feed), DESIGN.md (the door), SPEC.md (the blog leaves "out of scope"), the CLAUDE.md pointer. |
| Tests | Unit tests for the post name rule, the order, the generated list (page and raw), the feed, the door, the structured data. The e2e fixture gets a posts page and two posts, so the overflow, header, words and orphans checks run on them. |

## Shipping

The code can ship before any post exists: without `content/blog.md` the live site doesn't change. The section goes live with the first real post.

## Left to the builder

How the list is rendered (it can't reuse the projects' "case / idea" table header), where the expansion happens in the build, the feed's exact XML, and the door's spacing on phones, within the decisions above.
