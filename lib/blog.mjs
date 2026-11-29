// The blog (docs/CONTENT.md, "The blog"): a post is content/blog/YYYY-MM-DD-name.md, the date in its name is the day it
// was published. content/blog.md is the posts page: its <!-- posts --> line becomes the list of posts, newest first, in
// the page and in the published Markdown alike, so people and agents read the same list and nobody keeps it by hand.
import { parseInline } from './inline.mjs';

export const MARKER = '<!-- posts -->';
const POST = /^blog\/(\d{4})-(\d{2})-(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
const BAD_NAME = 'a post is content/blog/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes';
const isMarker = (b) => b.type === 'comment' && b.text === 'posts';

/** @returns {string|null} the post's publish date, YYYY-MM-DD, or null when the path isn't a post's */
export function postDate(p) {
  const m = POST.exec(p);
  if (!m) return null;
  const [y, mo, d] = m.slice(1).map(Number);
  const t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export const hasBlog = (site) => site.byPath.has('blog.md');

/** The feed's name, for readers and for the head link: "Blog · Luca Molluso". */
export const feedTitle = (site) => `${site.byPath.get('blog.md').title.replace(/\.$/, '')} · Luca Molluso`;

/** A post's last edit: git's, or the publish date when git's is older (written before it was published) or missing. */
export function lastEdit(page) {
  const d = postDate(page.path);
  const l = page.history.last;
  return l && l > d ? l : d;
}

/** The posts, newest first: by date, then by file name, both descending. */
export const posts = (site) => site.pages.filter((p) => postDate(p.path)).sort((a, b) => b.path.localeCompare(a.path));

const raw = (page, type) => page.blocks.find((b) => b.type === type && (type !== 'heading' || b.level === 1))?.text ?? '';

/** The list on the posts page: title, link (from blog.md), description and date of each post. */
export const listed = (site) => posts(site).map((p) => ({ title: raw(p, 'heading'), href: p.path, note: raw(p, 'quote'), date: postDate(p.path) }));

/**
 * Turns the posts page's marker into the list, and records what the build refuses as page errors (validate reports them
 * with the rest). Runs once, after every page has loaded.
 */
export function expandBlog(site) {
  const err = (page, line, message) => page.errors.push({ line, message });
  for (const p of site.pages) {
    if (!p.path.startsWith('blog/')) continue;
    if (!postDate(p.path)) { err(p, 0, BAD_NAME); continue; }
    const quote = p.blocks.find((b) => b.type === 'quote');
    if (quote && parseInline(quote.text).nodes.some((n) => n.t === 'link')) {
      err(p, quote.line, 'a post\'s description has no links: it is also its line on the posts page and its summary in the feed');
    }
  }
  const blog = site.byPath.get('blog.md');
  if (!blog) {
    for (const p of posts(site)) err(p, 0, 'a post needs the posts page, content/blog.md, to be listed');
    return;
  }
  const items = listed(site);
  if (!items.length) err(blog, 0, 'the posts page needs at least one post in content/blog/');
  const marks = blog.blocks.filter(isMarker);
  if (!marks.length) { err(blog, 1, `the posts page needs a ${MARKER} line, under a ## heading: the list of posts goes there`); return; }
  for (const extra of marks.slice(1)) err(blog, extra.line, `only one ${MARKER} line`);
  const k = blog.blocks.indexOf(marks[0]);
  const above = blog.blocks[k - 1];
  if (!above || above.type !== 'heading' || above.level !== 2) err(blog, marks[0].line, `the ${MARKER} line goes right under a ## heading (## Posts)`);
  blog.blocks[k] = { type: 'posts', line: marks[0].line, items };
  blog.md = blog.md.replace(/^<!--\s*posts\s*-->[ \t]*(?=\r?$)/m, items.map((it) => `- [${it.title}](${it.href}): ${it.note}`).join('\n'));
}
