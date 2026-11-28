// Blocks to HTML: block syntax stays visible (grey, hanging, hidden from screen readers), inline markers don't.
import { parseInline, renderInline, inlineText, escapeHtml as esc } from './inline.mjs';
import { timelineMask, entry } from './timeline.mjs';
import { graph, graphSVG } from './graph.mjs';

const MK = (s) => `<span class="mk" aria-hidden="true">${esc(s)}</span>`;
const HANG = (s) => `<span class="mk hang" aria-hidden="true">${esc(s)}</span>`;
const SIZES = '(min-width: 1560px) 1280px, 92vw';
const SERVICE = { youtube: 'YouTube', vimeo: 'Vimeo' };
const CARD_SIZES = '(min-width: 720px) 22rem, 72vw';
// a gallery card: a third of the text column from 900 px (capped with it), half from 600 px, the full column below
const GRID = [['(min-width: 1560px)', 480, 'px'], ['(min-width: 900px)', 30, 'vw'], ['(min-width: 600px)', 46, 'vw'], ['', 92, 'vw']];
/** A cover is cropped to 4:3, so a wider picture shows only its middle: ask for a file that much wider. */
function cardSizes({ width, height }) {
  const f = Math.max(1, width / height / (4 / 3));
  return f < 1.01 ? CARD_SIZES : `(min-width: 720px) calc(22rem * ${f.toFixed(2)}), calc(72vw * ${f.toFixed(2)})`;
}
function gridSizes({ width, height }) {
  const f = Math.max(1, width / height / (4 / 3));
  return GRID.map(([q, n, u]) => `${q ? `${q} ` : ''}${Math.round(n * f)}${u}`).join(', ');
}

export function slug(text) {
  const s = inlineText(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return s || 'section';
}

// Ids the page shell (site/template.html) already uses: a heading never takes one.
const SHELL_IDS = ['grain', 'path', 'copy', 'themeseg', 't-day', 't-night', 'viewseg', 'v-rendered', 'v-raw', 'page', 'raw', 'raw-pre', 'status'];

/** Heading ids in document order; repeats (and the shell's ids) get -2, -3. */
export function anchors(blocks) {
  const seen = new Map(SHELL_IDS.map((id) => [id, 1]));
  return blocks.filter((b) => b.type === 'heading').map((b) => {
    const base = slug(b.text);
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
}

function codeHTML(lines, lang) {
  if (lang === 'yaml') return lines.map((l) => {
    const m = /^([\w-]+:)(.*)$/.exec(l);
    return m ? `<span class="k">${esc(m[1])}</span>${esc(m[2])}` : esc(l);
  }).join('\n');
  if (lang === 'log') return lines.map((l) => {
    const m = /^([0-9a-f]{7,40})(\s+)(.*?)(\s{2,})(\S.*)$/.exec(l);
    return m ? `<span class="k">${m[1]}</span>${m[2]}${esc(m[3])}${m[4]}<span class="k">${esc(m[5])}</span>` : esc(l);
  }).join('\n');
  return lines.map(esc).join('\n');
}

// A world places its pictures anywhere, full bleed included: ask for the screen's width.
const WORLD_SIZES = (ref) => (ref.narrow ? '(min-width: 720px) 50vw, 100vw' : '100vw');

function picture(ref, alt, eager, sizes = ref.narrow ? '440px' : SIZES) {
  const set = (list) => list.map((v) => `${esc(v.src)} ${v.w}w`).join(', ');
  const load = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return `<picture>${ref.modern.map((m) => `<source type="${m.type}" srcset="${set(m.set)}" sizes="${sizes}">`).join('')}`
    + `<img src="${esc(ref.src)}" srcset="${set(ref.fallback)}" sizes="${sizes}" alt="${esc(alt)}" width="${ref.width}" height="${ref.height}" ${load} decoding="async"></picture>`;
}

function mediaHTML(b, ref, eager, world, own = () => null) {
  // On a world page every figure carries its file name, so the page's stylesheet can place it, and may size it (--sizes).
  const file = (ref.kind === 'embed' ? ref.poster.src : b.src).split('/').pop().replace(/\.[^.]+$/, '');
  const m = world ? ` data-m="${esc(file)}"` : '';
  const cap = `<figcaption aria-hidden="true"><span class="mk">![</span><span class="alt">${esc(b.alt)}</span><span class="mk">](</span>${esc(b.src)}<span class="mk">)</span></figcaption>`;
  const narrow = ref.kind !== 'embed' && ref.height > ref.width ? ' class="narrow"' : '';
  if (ref.kind === 'photo') {
    const cls = [ref.height > ref.width && 'narrow', ref.transparent && 'cutout'].filter(Boolean).join(' ');
    return `<figure${m}${cls ? ` class="${cls}"` : ''}>${cap}${picture(ref, b.alt, eager, world ? own(file) ?? WORLD_SIZES(ref) : undefined)}</figure>`;
  }
  if (ref.kind === 'loop' || ref.kind === 'player') {
    const attrs = ref.kind === 'loop' ? 'class="loop" muted loop playsinline preload="metadata"' : 'class="player" preload="none"';
    const sources = ref.sources.map((s) => `<source src="${esc(s.src)}" type="${esc(s.type)}">`).join('');
    return `<figure${m}${narrow}>${cap}<video ${attrs} controls poster="${esc(ref.poster.jpg)}" width="${ref.width}" height="${ref.height}" aria-label="${esc(b.alt)}">${sources}</video></figure>`;
  }
  const name = SERVICE[ref.service];
  return `<figure${m}>${cap}<a class="embed" href="${esc(ref.url)}" data-embed="${esc(ref.iframe)}" data-title="${esc(b.alt)}" aria-label="Play: ${esc(b.alt)} (${name})">`
    + `${picture(ref.poster, '', eager, world ? own(file) ?? WORLD_SIZES(ref.poster) : undefined)}<span class="play" aria-hidden="true">▶</span><span class="tag" aria-hidden="true">${name} · loads on play</span></a></figure>`;
}

/**
 * @param {object[]} blocks from parse()
 * @param {{link: (href: string) => {href: string, external: boolean}, media: (block: object) => object|null,
 *   card?: (href: string) => {href: string, file: string, sample: boolean, cover: object|null}}} ctx  card: for rows in a ## Timeline
 * @param {{world?: boolean, sizes?: (name: string) => string|null}} opts  world: the page has its own stylesheet; wrap the intro
 *   and each ## section, name each figure. sizes: a figure's own `sizes`, by file name, when the world draws it wider than the screen
 */
export function renderBlocks(blocks, ctx, { world = false, sizes = () => null } = {}) {
  const inl = (text) => renderInline(parseInline(text).nodes, ctx.link);
  const ids = anchors(blocks);
  const mask = timelineMask(blocks);
  let h = 0;
  let firstMedia = true;

  // A card: cover (from the linked page), file name, title, note; in a gallery, its tags too. Planned: dashed, no link.
  const card = (it, { sizes = cardSizes, attrs = '', chips = false } = {}) => {
    const tags = chips && it.tags.length ? `<span class="chips">${it.tags.map((t) => `<span>#${esc(t)}</span>`).join('')}</span>` : '';
    const text = `<span class="title">${inl(it.title)}</span><span class="note">${inl(it.note)}</span>`;
    if (!it.href) return `<li class="card planned"${attrs}><span class="cover"></span>${text}${tags}</li>`;
    const c = ctx.card(it.href);
    const cover = c.cover ? picture(c.cover, '', false, sizes(c.cover)) : '';
    return `<li class="card"${attrs}><a href="${esc(c.href)}"><span class="cover">${cover}</span><span class="file">${esc(c.file)}${c.sample ? ' · sample' : ''}</span>${text}${tags}</a></li>`;
  };

  // A file list inside the Timeline: a row of cards, edge to edge.
  const row = (b) => `<div class="row"><ul class="cards">${b.items.map((it) => card(it)).join('')}</ul>`
    + '<button class="row-btn prev" type="button" aria-label="Scroll left">◀</button><button class="row-btn next" type="button" aria-label="Scroll right">▶</button></div>';

  // A file list with tags: a gallery grid, #pick first (each group in file order), a bar of tags to filter by
  // (site/tags.js). The homepage's picks: the same grid, no bar, no chips.
  const gallery = (items, { picks = false } = {}) => {
    const sorted = [...items.filter((it) => it.tags.includes('pick')), ...items.filter((it) => !it.tags.includes('pick'))];
    const cards = sorted.map((it) => card(it, { sizes: gridSizes, attrs: ` data-tags="${esc(it.tags.join(' '))}"`, chips: !picks })).join('');
    if (picks) return `<div class="gallery picks"><ul class="grid">${cards}</ul></div>`;
    const tags = [...new Set(['pick', ...items.flatMap((it) => it.tags)])].filter((t) => t !== 'pick' || items.some((it) => it.tags.includes('pick')));
    const button = (t, on) => `<button type="button" data-tag="${esc(t)}" aria-pressed="${on}">#${esc(t || 'all')}</button>`;
    return `<div class="gallery"><div class="tags" role="group" aria-label="Filter by tag">${button('', true)}${tags.map((t) => button(t, false)).join('')}</div>`
      + `<ul class="grid">${cards}</ul></div>`;
  };
  const picks = ctx.picks?.() ?? [];

  let open = false;
  const out = world ? ['<header class="s" data-s="intro">'] : [];
  let part = world ? '</header>' : ''; // what closes the intro or the current ## section
  blocks.forEach((b, k) => {
    const isEntry = mask[k] && b.type === 'heading' && b.level === 3;
    if (open && (!mask[k] || isEntry)) { out.push('</section>'); open = false; }
    if (world && b.type === 'heading' && b.level === 2) { out.push(part, `<section class="s" data-s="${ids[h]}">`); part = '</section>'; }
    const e = isEntry && entry(b.text);
    if (e) {
      // The visible year is for eyes; screen readers get it inside the heading, so heading navigation hears it.
      out.push(`<section class="entry"><p class="when" aria-hidden="true">${esc(e.year)}</p><h3 id="${ids[h++]}">${HANG('###')}<span class="vh">${esc(e.year)}: </span>${inl(e.title)}</h3>`);
      open = true;
    } else if (b.type === 'files' && mask[k]) out.push(row(b));
    else if (b.type === 'files' && b.items.some((it) => it.tags.length)) out.push(gallery(b.items));
    else {
      out.push(block(b));
      // the homepage's ## Work opens with the projects picked in projects.md (docs/CONTENT.md, "Tags")
      if (picks.length && b.type === 'heading' && b.level === 2 && inlineText(b.text) === 'Work') out.push(gallery(picks, { picks: true }));
    }
  });
  if (open) out.push('</section>');
  out.push(part);
  return out.join('');

  // a punch line of several sentences: one span each, so the line can break between them (Luca: "not break the
  // phrase in a weird way"); left whole when a sentence break would cut through emphasis, a link or code
  function sentences(text) {
    const parts = text.split(/(?<=[.?!](?:\*\*|[*_"')\u2019\u201d])*)\s+(?=\S)/);
    const n = (p, re) => (p.match(re) ?? []).length;
    const whole = (p) => n(p, /\*\*/g) % 2 === 0 && n(p.replace(/\*\*/g, ''), /\*/g) % 2 === 0 && n(p, /`/g) % 2 === 0 && n(p, /\[/g) === n(p, /\]/g);
    return parts.length > 1 && parts.every(whole) ? parts.map((x) => `<span>${inl(x)}</span>`).join(' ') : inl(text);
  }

  function block(b) {
    switch (b.type) {
      case 'heading': return `<h${b.level} id="${ids[h++]}">${HANG('#'.repeat(b.level))}${inl(b.text)}</h${b.level}>`;
      case 'quote': return `<blockquote>${HANG('>')}${inl(b.text)}</blockquote>`;
      case 'para': return `<p>${inl(b.text)}</p>`;
      case 'punch': return `<p class="punch">${MK('==')}<mark>${sentences(b.text)}</mark>${MK('==')}</p>`;
      case 'list': {
        const tag = b.ordered ? 'ol' : 'ul';
        return `<${tag}>${b.items.map((it) => `<li>${HANG(b.ordered ? `${it.n}.` : '-')}${inl(it.text)}</li>`).join('')}</${tag}>`;
      }
      case 'files': {
        const rows = b.items.map((it, k) => {
          const title = it.href ? `<a href="${esc(ctx.link(it.href).href)}">${inl(it.title)}</a>` : `<span class="planned">${inl(it.title)}</span>`;
          return `<tr><td class="c0">${HANG('-')}${String(k + 1).padStart(2, '0')}</td><td class="c1">${title}</td><td class="c2">${inl(it.note)}</td><td class="c3">${it.year ?? ''}</td></tr>`;
        }).join('');
        return '<div class="tbl index"><table><thead><tr><th class="c0">#</th><th class="c1">case</th><th class="c2">idea</th><th class="c3">year</th></tr></thead>'
          + `<tbody>${rows}</tbody></table></div>`;
      }
      case 'table': {
        const head = b.head.map((c, k) => `<th class="c${k}">${inl(c)}</th>`).join('');
        const rows = b.rows.map((r) => `<tr>${r.map((c, k) => `<td class="c${k}">${inl(c)}</td>`).join('')}</tr>`).join('');
        return `<div class="tbl">${HANG('|')}<table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      }
      case 'media': {
        const ref = ctx.media(b);
        if (!ref) return '';
        const html = mediaHTML(b, ref, firstMedia, world, sizes);
        firstMedia = false;
        return html;
      }
      case 'code': {
        // a logic diagram is drawn as a graph that plays when it comes into view (lib/graph.mjs, site/graph.js)
        const inner = b.lang === 'logic' ? graphSVG(graph(b.lines), esc) : `<pre>${codeHTML(b.lines, b.lang)}</pre>`;
        return `<div class="code${b.lang === 'logic' ? ' logic' : ''}"><div class="fence" aria-hidden="true">\`\`\`${esc(b.lang)}</div>${inner}<div class="fence" aria-hidden="true">\`\`\`</div></div>`;
      }
      case 'hr': return '<div class="hr" aria-hidden="true">---</div>';
      case 'comment': return `<p class="comment">${esc(b.raw)}</p>`;
      default: throw new Error(`unknown block type: ${b.type}`);
    }
  }
}
