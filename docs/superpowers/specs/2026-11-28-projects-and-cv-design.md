# Projects page, picks, and the timeline as a CV: design

Approved by Luca on 2026-11-28 ("yes go ahead, build it"), after: "would you actually make a "projects" page so i can fuse them all and hand pick the best ones? maybe with just a tag? [...] like a gallery grid?" and "the more we work on it, the more it [the timeline] should just be like a digital cv? your pick sounds good."

**Revised 2026-11-29:** the picks were removed (Luca: "we can remove the picks, and just leave the project page with the filters. maybe a link to "my work" in the homepage"). The homepage's `## Work` is a link to /projects/; `#pick` is no longer special.

## Intent

One place holds every project, with tags; Luca hand-picks the best with a tag, and only those show on the homepage. The homepage timeline stops being a wall of cards and reads as a CV.

## What gets built

- **Tags in a file list.** An item may end with tags: `- [Frammenti](work/frammenti.md): note. #3d #ai #pick`. A tag is `#` plus lowercase letters, digits and dashes. Tags come after the note and its optional `(YYYY)`.
- **A gallery.** A file list where any item has tags renders as a gallery grid (outside the Timeline): the same cards as the timeline rows (cover 4:3, file name, title, note) plus the tags as small mono chips. Three columns from 900 px, two from 600 px, one below. Items tagged `#pick` come first, in file order; planned items (no link) render as dashed cards.
- **A filter.** Above a gallery, a bar of tag buttons: `#all`, `#pick`, then the other tags in order of first appearance. One click shows only the cards with that tag. A small script (`site/tags.js`, under 1 KB gzipped); without JavaScript the bar is hidden and every card shows.
- **`content/projects.md`** (`/projects/`): every project, tagged; the four planned case slots at the end as dashed cards.
- **The homepage's `## Work`**: on `index.md`, when `content/projects.md` exists, a `## Work` section opens with the `#pick` items of projects.md as a gallery, without chips or filter; its own blocks follow (a link to all projects).
- **The timeline as a CV**: `## Timeline` entries are one line of role and place and one line of substance, no card rows: Accenture (in Accenture Song), AANT, Twitch, IBM, the first mod. The 2026 row and its planned cards leave the homepage.
- **About**: keeps bio and tools; its timeline becomes a pointer to the homepage CV.
- **The WIP banner** counts real cases in projects.md as well as index.md.

## Approaches considered

- Tags inside each project page: no front matter by rule, so it would need new syntax in every page; one list is easier to curate. Rejected.
- Picks written twice (on the homepage and on projects.md): drifts. Rejected in favour of one `#pick` tag.
- A gallery only on a page named projects.md: ties grammar to a path. A gallery is "a file list with tags" instead; only the homepage's `## Work` picks are tied to projects.md.

## Left to the builder

The tags' first pass (Luca edits it): #branding, #campaign, #3d, #motion, #editorial, #type, #ai, #retouch, #ux; picks Frammenti, WAYLAY, Bricks of the Future, Interstellar credits, Philadelphia, TAPE. The CV's exact wording, in the site's voice. Grid spacing and chip style in the frame look.
