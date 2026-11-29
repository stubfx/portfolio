// The agent and crawler files: llms-full.txt, sitemap.xml, robots.txt, and the notes' feed.xml. (/llms.txt is index.md, copied byte for byte.)
import { resolveHref, resolveMedia } from './site.mjs';
import { hasNotes, notes, noteDate, lastEdit, feedTitle } from './notes.mjs';

export const ORIGIN = 'https://lucamolluso.com';

/** Index first, then the cases in index order, then the other pages by path. The 404 page is left out. */
export function pageOrder(site) {
  const index = site.byPath.get('index.md');
  const order = index ? [index] : [];
  if (index) {
    for (const b of index.blocks) {
      if (b.type !== 'files') continue;
      for (const it of b.items) {
        const r = it.href ? resolveHref(site, index, it.href) : null;
        if (r?.page && !order.includes(r.page)) order.push(r.page);
      }
    }
  }
  for (const p of site.pages) if (!order.includes(p) && p.path !== '404.md') order.push(p);
  return order;
}

export const llmsFull = (site) => pageOrder(site).map((p) => `Source: ${ORIGIN}${p.raw}\n\n${p.md.replace(/\s+$/, '')}\n`).join('\n---\n\n');

/** A page's pictures for image search: each photo, each clip's poster, each embed's poster. */
function images(site, page) {
  return page.blocks.filter((b) => b.type === 'media').map((b) => resolveMedia(site, page, b.src).ref).filter(Boolean)
    .map((r) => (r.kind === 'photo' ? r.src : r.kind === 'embed' ? r.poster.src : r.poster.jpg));
}

export function sitemap(site) {
  const urls = pageOrder(site).map((p) => `<url><loc>${ORIGIN}${p.url}</loc>${p.history.last ? `<lastmod>${p.history.last}</lastmod>` : ''}`
    + `${images(site, p).map((src) => `<image:image><image:loc>${ORIGIN}${src}</image:loc></image:image>`).join('')}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The notes' Atom feed, newest first; null without notes. The summary is the note's description, as plain text. */
export function feed(site) {
  if (!hasNotes(site)) return null;
  const page = site.byPath.get('notes.md');
  const at = (d) => `${d}T00:00:00Z`;
  const list = notes(site);
  const name = (p) => xml(p.title.replace(/\.$/, ''));
  const entries = list.map((p) => {
    const u = ORIGIN + p.url;
    return `<entry><title>${name(p)}</title><link href="${u}"/><id>${u}</id><published>${at(noteDate(p.path))}</published>`
      + `<updated>${at(lastEdit(p))}</updated><summary>${xml(p.description)}</summary></entry>`;
  });
  const updated = list.map(lastEdit).sort().at(-1) ?? page.history.last ?? '1970-01-01';
  return ['<?xml version="1.0" encoding="utf-8"?>', '<feed xmlns="http://www.w3.org/2005/Atom">', `<title>${xml(feedTitle(site))}</title>`,
    `<subtitle>${xml(page.description)}</subtitle>`, `<link href="${ORIGIN}${page.url}"/>`, `<link rel="self" href="${ORIGIN}/feed.xml"/>`,
    `<id>${ORIGIN}${page.url}</id>`, `<updated>${at(updated)}</updated>`, `<author><name>Luca Molluso</name><uri>${ORIGIN}/</uri></author>`,
    ...entries, '</feed>', ''].join('\n');
}

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`;
