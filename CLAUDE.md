# lucamolluso.com: notes for agents

Luca Molluso's portfolio: every page is a Markdown file in `content/`, built by `node build.mjs` with zero dependencies, deployed by pushing `main` (that publishes the live site).

- **Start with [docs/README.md](docs/README.md):** the docs are the contract (content grammar, design, worlds, build).
- **Adding, editing or removing a project:** follow **[docs/ADD-A-PROJECT.md](docs/ADD-A-PROJECT.md)** step by step. It maps every file a project touches and every check it must pass.
- **Writing a note** (process from the work, at /notes/; not a blog): follow **[docs/ADD-A-NOTE.md](docs/ADD-A-NOTE.md)**. One file in `content/notes/`; the build lists it, feeds it and links it. Luca approves every note before it is pushed.
- **Machine rules** come from Luca's global instructions and bind every agent you dispatch: `gitt` for version control, never `git`; `carlo` for HTTP, never `curl`; browsers only through the Playwright server on the host (port 3333; work out the host's address each time).
- **Facts only**, in Luca's voice (CONTENT.md): no em dashes, no unprovable adjectives, sectors not clients. CV facts come from the private `stubfx/career` repo's Master CV, and nothing else from it.
- **Before pushing:** `node --test`, then the browser checks in `test/e2e/check.py`, on the exact commit you push.
