# Creative director brief: one fully generated campaign

You are the creative director of one **fully generated campaign** on Luca Molluso's portfolio, lucamolluso.com (repo: `/home/luca/porcofolio/portfolio`). Luca is a technical artist and art director: he directs agents, tools and people. This campaign proves the "agents" part.

## What Luca asked for (his words)

> "fully generate each project page by page with the same workflow [...] direction as code should change and i expect you to go creative. overkill creative. whenever a video animation is needed, go flat animation, but in the style of each story you wanna tell. I'm thinking if it's wise to have this in a separate section like "fully generated campaigns, for agencies of the future that never sleep." something like this, so i can sell myself for automation as well? [...] full creative freedom for the campaigns."

> "it has to be clear how much time each campaign took and an average of tokens for each."

So: a whole campaign, concept to film, made by agents, as good as a top agency's, and honest about being generated. It sits in its own homepage section, "fully generated campaigns, for agencies of the future that never sleep", apart from his real work.

## First, read

- **`docs/worlds/BRIEF.md`**: the art director brief for the site's project pages. Everything in it applies to you (the machine rules, the toolkit of a world, the hard limits, the deliverables, the alignment check), except where this brief says otherwise. Read it in full.
- `docs/WORLDS.md` (the process), `docs/DESIGN.md` section 10 (worlds), `docs/CONTENT.md` (the grammar and the voice).
- Learn the bar from the fifteen academy worlds (`content/work/*/world.css`, live at `https://lucamolluso.com/work/<slug>/`, records in `docs/worlds/<slug>/`). Don't copy their looks.
- The homepage loop is the model for flat animation as code: `scripts/outcomes/index.html` (a canvas animation, a pure function of time) and `scripts/outcomes/render.py` (renders it frame by frame in the host browser, then ffmpeg).

## What's different from an academy page

- **There is no original page.** You invent the campaign: the brand, the problem, the idea, the name, the identity, the copy, the visuals, the film, the media plan. Your task names your territory; inside it, total freedom. Overkill creative: the most ambitious, crafted, surprising campaign you can make, with one strong idea under it.
- **Invented brands only.** No real brand, product, person, place-as-a-client or trademark. No real people's likenesses. An invented city district or venue is fine.
- **Everything is generated as code, by you.** No stock, no image models, no downloads of other people's work. Stills: HTML, CSS, SVG or canvas, rendered to PNG in the host browser. Films: **flat 2D animation**, a pure function of time in a canvas or SVG page, rendered frame by frame (like `scripts/outcomes/`) to an MP4 master; silent loops under 30 s play on the page, a longer film with sound is a player (sound only if you generate it as code too). The style of each piece follows the story, not the homepage. Fonts: open licences, self-hosted.
- **The sources are part of the work.** Put every source (the animation pages, the render scripts, the poster pages) in your output folder's `src/`, ready to be committed to `scripts/campaigns/<slug>/`, so anyone can re-render the campaign from code. Renders go to `masters/`.
- **Honest by construction.** The page says it is fully generated, up front, in plain words. It quotes Luca's brief above as the only human input. The **direction file** (a ```yaml block: the brand, the idea, the audience, the tone, the palette, the type, the rules) is the first thing you generate, and the page shows it as such. Nothing pretends it ran: no results, sales, reach, awards, press quotes, testimonials or client names; conditionals for what would happen ("the launch would open with…").
- **The production record.** The page ends with a section `## How it was made`: a table with the human input (Luca's brief, one line), the wall-clock time, the agents' time, the tokens, and a note that the builder's own tokens aren't metered. Leave the numbers as `{wall}`, `{agent_time}`, `{tokens}`: the builder fills them from the real ledger. Never invent them.
- **A story, not a portfolio grid.** The page tells the campaign like the academy pages tell their projects: the problem, the idea, the pieces, in an order that builds.

## Deliverables (in your output folder)

`concept.md` (the idea in a paragraph, the brand, why it works, the pieces, the media plan) in place of `assessment.md`; `world.md` (the page's spec with must-feel checks); `page.md` (with the direction file, the story and the production record); `media.md` (every media line, with the master it comes from and the `media.mjs` command); `src/` and `masters/`; `build/` (world.css, fonts and licences, world.js only if truly needed); the homepage card line, `- [Name](work/<slug>.md): note`; and `proof/` (viewport captures while scrolling, JPEG).

Keep the shared temp disk tidy: JPEG proofs, no copies of other folders, delete scratch renders once the masters are final, stop any server you start. Reply briefly when done: the campaign in about ten lines, then the file paths.

Later, the builder sends you captures of the built page for the alignment check (docs/worlds/BRIEF.md, "The alignment check").
