// One page: its blocks rendered into site/template.html, with the head, banner, file bar and status line.
import fs from 'node:fs';
import { escapeHtml as esc } from './inline.mjs';
import { renderBlocks } from './render.mjs';
import { timelineMask } from './timeline.mjs';
import { resolveHref, resolveMedia, realCases } from './site.mjs';
import { csp } from './csp.mjs';
import { ORIGIN } from './outputs.mjs';
import { worldSizes } from './world.mjs';
import { graph } from './seo.mjs';
import { hasNotes, noteDate, feedTitle, notes, lastEdit } from './notes.mjs';

/** Paints day before the first paint and marks that JavaScript runs. Its hash is in the CSP. Day only for now: the switch
 * is hidden (Luca: "this is paper after all"), so a night stored by an old visit is ignored; the night look waits in the CSS.
 * `?nograin` in the URL marks <html> before the body exists, so the page runs without the grain from its first paint: a switch
 * for performance tests (Luca, 2026-11-30: "yes, add the ?nograin switch"), linked nowhere, remembered nowhere. */
export const HEAD_SCRIPT = 'document.documentElement.dataset.theme="day";document.documentElement.classList.add("js");'
  + 'if(new URLSearchParams(location.search).has("nograin"))document.documentElement.classList.add("nograin")';
export const REPO = 'https://github.com/stubfx/portfolio';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const banner = (sample) => '<div class="wip" role="note"><b>WIP</b> · This site is being rebuilt in the open, '
  + `<a href="${REPO}" target="_blank" rel="noopener">on GitHub</a>.${sample ? ' Sample content and numbers for now.' : ''}</div>`;

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

function refs(site, page) {
  return page.blocks.filter((b) => b.type === 'media').map((b) => resolveMedia(site, page, b.src).ref).filter(Boolean);
}

/** A card's cover: a photo as is, an embed's poster, a clip's poster as a one-width photo. */
function coverRef(ref) {
  if (ref.kind === 'photo') return ref;
  if (ref.kind === 'embed') return ref.poster;
  return {
    kind: 'photo', src: ref.poster.jpg, width: ref.width, height: ref.height, narrow: false,
    modern: [{ type: 'image/avif', set: [{ src: ref.poster.avif, w: ref.width }] }], fallback: [{ src: ref.poster.jpg, w: ref.width }],
  };
}

/** A gallery with its tag bar: a file list with tags, outside the Timeline. */
const hasTagBar = (page) => { const mask = timelineMask(page.blocks); return page.blocks.some((b, k) => !mask[k] && b.type === 'files' && b.items.some((it) => it.tags.length)); };

const hasRow = (page) => { const mask = timelineMask(page.blocks); return page.blocks.some((b, k) => mask[k] && b.type === 'files'); };

function ogImage(site, page) {
  const first = refs(site, page)[0];
  if (!first) return '/og.jpg';
  return first.kind === 'photo' ? first.src : first.kind === 'embed' ? first.poster.src : first.poster.jpg;
}

function status(page) {
  const name = page.path.split('/').pop();
  const { edits, last } = page.history;
  const parts = [`<span><b>${esc(name)}</b></span>`];
  const published = noteDate(page.path); // a note: the day in its file name
  if (published) parts.push(`<span>published ${formatDate(published)}</span>`);
  if (edits) {
    parts.push(`<span>${edits} edit${edits === 1 ? '' : 's'}</span>`, `<span>last edit ${formatDate(last)}</span>`,
      `<span><a href="${REPO}/commits/main/${esc(page.file)}" target="_blank" rel="noopener">history</a></span>`);
  } else parts.push('<span>not committed yet</span>');
  if (page.sample) parts.push('<span>sample data</span>');
  return parts.join('');
}

/** The site's doors, in the shared file bar (Luca: "as i did on readymag on top of the menu: home/my work/aboutme"), the cv
 * for recruiters, and the notes once there are some. */
function nav(page, site) {
  const here = page.path === 'index.md' ? 'home' : page.path === 'about.md' ? 'about' : page.path === 'cv.md' ? 'cv'
    : (page.path === 'projects.md' || page.path.startsWith('work/')) ? 'work' : (page.path === 'notes.md' || page.path.startsWith('notes/')) ? 'notes' : '';
  const a = (key, href) => `<a href="${href}"${here === key ? ' aria-current="page"' : ''}>${key}</a>`;
  return `<nav class="tabs" aria-label="Site">${a('home', '/')}${a('work', '/projects/')}${hasNotes(site) ? a('notes', '/notes/') : ''}${a('about', '/about/')}${a('cv', '/cv/')}</nav>`;
}

/** On frame pages, a link to a project carries its cover, so hovering it shows the work (site/peek.js). */
function peekCovers(site, html, world) {
  if (world) return html;
  return html.replace(/(?<!<li class="card"[^>]*>)<a href="\/work\/([a-z0-9-]+)\/">/g, (m, slug) => { // links in text; a card shows its cover already
    const target = site.byPath.get(`work/${slug}.md`);
    const first = target ? refs(site, target)[0] : null;
    if (!first) return m;
    const c = coverRef(first);
    return `<a href="/work/${slug}/" data-cover="${esc((c.fallback.find((f) => f.w >= 700) ?? c.fallback[0]).src)}">`;
  });
}

function breadcrumb(page) {
  const segs = page.path.split('/');
  return `<a href="/">lucamolluso.com</a>/${segs.slice(0, -1).map((s) => `${esc(s)}/`).join('')}<b>${esc(segs.at(-1))}</b>`;
}

/** @param {{dev?: boolean, template?: string}} opts template defaults to site/template.html */
export function renderPage(page, site, { dev = false, template = fs.readFileSync('site/template.html', 'utf8') } = {}) {
  const ctx = {
    link: (href) => { const r = resolveHref(site, page, href); return r.error ? { href, external: false } : r; },
    media: (b) => resolveMedia(site, page, b.src).ref ?? null,
    card: (href) => {
      const r = resolveHref(site, page, href);
      const first = r.page ? refs(site, r.page)[0] : null;
      return { href: r.error ? href : r.href, file: (r.page?.path ?? href).split('/').pop(), sample: Boolean(r.page?.sample), cover: first ? coverRef(first) : null };
    },
  };
  const home = page.path === 'index.md';
  const published = noteDate(page.path);
  const named = page.title.replace(/\.$/, '');
  // a page titled with the name itself (the CV) is named by its file: "CV · Luca Molluso"
  const title = home ? `${page.title} · Technical Artist` : `${named === 'Luca Molluso' ? page.path.replace(/\.md$/, '').toUpperCase() : named} · Luca Molluso, Technical Artist`; // Luca: "add technical artist in the title"
  const url = `${ORIGIN}${page.url}`;
  const { world } = page;
  // every font the first screen uses is preloaded: with font-display optional, one found late is skipped for the page; the
  // bar's mono is on every page, worlds too
  const mono = '/assets/fonts/jetbrains-mono.woff2';
  const fonts = world ? [...world.fonts.map((f) => `/${f}`), mono] : ['/assets/fonts/archivo-black.woff2', '/assets/fonts/dm-sans.woff2', mono];
  const head = [
    `<meta http-equiv="Content-Security-Policy" content="${csp([HEAD_SCRIPT])}">`,
    `<script>${HEAD_SCRIPT}</script>`,
    `<meta name="description" content="${esc(page.description)}">`,
    '<meta name="author" content="Luca Molluso">',
    `<link rel="canonical" href="${esc(url)}">`,
    `<link rel="alternate" type="text/markdown" href="${esc(page.raw)}">`,
    ...(hasNotes(site) ? [`<link rel="alternate" type="application/atom+xml" title="${esc(feedTitle(site))}" href="/feed.xml">`] : []),
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:type" content="${published ? 'article' : 'website'}">`,
    ...(published ? [`<meta property="article:published_time" content="${published}">`] : []),
    `<meta property="og:image" content="${esc(ORIGIN + ogImage(site, page))}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="theme-color" content="${world ? world.paper : '#eff1f5'}">`,
    '<meta name="referrer" content="strict-origin-when-cross-origin">',
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta property="og:site_name" content="Luca Molluso, Technical Artist">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    ...fonts.map((f) => `<link rel="preload" href="${esc(f)}" as="font" type="font/woff2" crossorigin>`),
  ];
  const links = (p) => p.blocks.filter((b) => b.type === 'files').flatMap((b) => b.items).filter((it) => it.href)
    .map((it) => ({ r: resolveHref(site, p, it.href), it })).filter(({ r }) => r.page).map(({ r, it }) => ({ url: `${ORIGIN}${r.href}`, name: it.title }));
  const n = site.byPath.get('notes.md');
  const blog = n && { // the notes page: its 10 newest notes, which keeps its structured data under budget; a note: its dates
    name: n.title.replace(/\.$/, ''), url: `${ORIGIN}${n.url}`, published, modified: published && lastEdit(page),
    posts: page === n ? notes(site).slice(0, 10).map((p) => ({ headline: p.title.replace(/\.$/, ''), url: `${ORIGIN}${p.url}`, datePublished: noteDate(p.path) })) : [],
  };
  const ld = graph(page, { url, image: ORIGIN + ogImage(site, page), description: page.description, links, blog });
  if (ld.length) head.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>`);
  const scripts = ['<script type="module" src="/assets/main.js"></script>', '<script type="module" src="/assets/heads.js"></script>']; // heads.js: no lone last word in a heading
  const main = peekCovers(site, renderBlocks(page.blocks, ctx, { world: Boolean(world), sizes: (name) => worldSizes(world, name), home: page.path === 'index.md' }), world);
  if (!world) scripts.push('<script type="module" src="/assets/pencil.js"></script>', '<script type="module" src="/assets/here.js"></script>'); // the frame's pencil and margin label; a world has its own look
  if (refs(site, page).some((r) => r.kind !== 'photo')) scripts.push('<script type="module" src="/assets/media.js"></script>');
  if (hasRow(page)) scripts.push('<script type="module" src="/assets/rows.js"></script>');
  if (page.blocks.some((b) => b.type === 'code' && b.lang === 'logic')) scripts.push('<script type="module" src="/assets/graph.js"></script>');
  if (hasTagBar(page)) scripts.push('<script type="module" src="/assets/tags.js"></script>');
  if (main.includes('data-cover=')) scripts.push('<script type="module" src="/assets/peek.js"></script>');
  if (world?.js) scripts.push(`<script type="module" src="/${esc(world.dir)}/world.js"></script>`);
  if (dev) scripts.push('<script type="module" src="/__reload.js"></script>');
  const fill = {
    root: world ? ` class="world" data-world="${esc(world.dir.split('/').pop())}"` : '',
    styles: world ? `<link rel="stylesheet" href="/${esc(world.dir)}/world.css">\n` : '',
    nav: nav(page, site),
    title: esc(title), head: head.join('\n'), banner: realCases(site) < 3 ? banner(site.pages.some((p) => p.sample)) : '', path: breadcrumb(page),
    raw: esc(page.raw), main, status: status(page), scripts: scripts.join('\n'),
  };
  return template.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in fill ? fill[k] : m));
}
