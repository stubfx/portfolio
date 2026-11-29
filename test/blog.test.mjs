import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { tmpSite } from './_site.mjs';
import { loadSite, resolveHref } from '../lib/site.mjs';
import { validate } from '../lib/validate.mjs';
import { MARKER, postDate, posts, hasBlog } from '../lib/blog.mjs';
import { feed } from '../lib/outputs.mjs';

const site = (files) => {
  const root = tmpSite(files);
  return loadSite({ contentDir: path.join(root, 'content'), repoDir: root });
};
const PAGE = (title, body = '', d = 'd') => `# ${title}\n\n> ${d}\n\n${body}\n`;
const BLOG = PAGE('Blog.', `Intro.\n\n## Posts\n\n${MARKER}\n\n---\n\n[index](index.md)`, 'Notes from the work.');
const POSTS = {
  'blog/2026-11-29-this-site.md': PAGE('How this site is built.', 'Body.', 'Markdown pages, **zero** dependencies.'),
  'blog/2026-10-02-older.md': PAGE('An older post.', 'Body.', 'Older.'),
};
const problems = (s) => validate(s).map((p) => `${p.file}:${p.line}: ${p.message}`);

test('a post\'s date is the real date at the start of its file name, directly in blog/', () => {
  assert.equal(postDate('blog/2026-11-29-this-site.md'), '2026-11-29');
  assert.equal(postDate('blog/2024-02-29-leap.md'), '2024-02-29');
  for (const p of ['blog/2026-02-30-no.md', 'blog/2026-13-01-no.md', 'blog/2026-11-29.md', 'blog/2026-11-29-Caps.md',
    'blog/2026-11-29-a--b.md', 'blog/sub/2026-11-29-x.md', 'work/2026-11-29-x.md', 'blog/2026-11-29-x.jpg']) assert.equal(postDate(p), null, p);
});

test('posts are newest first, by date then file name', () => {
  const s = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, ...POSTS, 'blog/2026-11-29-another.md': PAGE('Another.') });
  assert.deepEqual(posts(s).map((p) => p.path), ['blog/2026-11-29-this-site.md', 'blog/2026-11-29-another.md', 'blog/2026-10-02-older.md']);
  assert.equal(hasBlog(s), true);
  assert.equal(hasBlog(site({ 'index.md': PAGE('Home') })), false);
});

test('the marker becomes the list of posts: a posts block for the page, a file list in the published Markdown', () => {
  const s = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, ...POSTS });
  const blog = s.byPath.get('blog.md');
  const b = blog.blocks.find((x) => x.type === 'posts');
  assert.ok(b, 'a posts block');
  assert.equal(blog.blocks.some((x) => x.type === 'comment'), false);
  assert.deepEqual(b.items, [
    { title: 'How this site is built.', href: 'blog/2026-11-29-this-site.md', note: 'Markdown pages, **zero** dependencies.', date: '2026-11-29' },
    { title: 'An older post.', href: 'blog/2026-10-02-older.md', note: 'Older.', date: '2026-10-02' },
  ]);
  assert.equal(b.line, 9);
  assert.ok(blog.md.includes('## Posts\n\n- [How this site is built.](blog/2026-11-29-this-site.md): Markdown pages, **zero** dependencies.\n- [An older post.](blog/2026-10-02-older.md): Older.\n\n---'), blog.md);
  assert.equal(blog.md.includes(MARKER), false);
  assert.deepEqual(problems(s), []);
});

test('the build refuses posts it can\'t list', () => {
  const nested = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, ...POSTS, 'blog/old/2026-01-01-x.md': PAGE('X.'), 'blog/2026-02-30-bad.md': PAGE('Bad.') });
  assert.deepEqual(problems(nested), [
    'content/blog/2026-02-30-bad.md:0: a post is content/blog/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes',
    'content/blog/old/2026-01-01-x.md:0: a post is content/blog/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes',
  ]);
  assert.deepEqual(problems(site({ 'index.md': PAGE('Home'), ...POSTS })), [
    'content/blog/2026-10-02-older.md:0: a post needs the posts page, content/blog.md, to be listed',
    'content/blog/2026-11-29-this-site.md:0: a post needs the posts page, content/blog.md, to be listed',
  ]);
  const linked = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, 'blog/2026-11-29-x.md': PAGE('X.', '', 'See [home](../index.md).') });
  assert.deepEqual(problems(linked), ['content/blog/2026-11-29-x.md:3: a post\'s description has no links: it is also its line on the posts page and its summary in the feed']);
});

test('the posts page needs one marker, under a ## heading, and at least one post', () => {
  const p = (body) => problems(site({ 'index.md': PAGE('Home'), 'blog.md': PAGE('Blog.', body), ...POSTS }));
  assert.deepEqual(p('Intro.'), [`content/blog.md:1: the posts page needs a ${MARKER} line, under a ## heading: the list of posts goes there`]);
  assert.deepEqual(p(`## Posts\n\n${MARKER}\n\n${MARKER}`), [`content/blog.md:9: only one ${MARKER} line`]);
  assert.deepEqual(p(`Intro.\n\n${MARKER}`), [`content/blog.md:7: the ${MARKER} line goes right under a ## heading (## Posts)`]);
  assert.deepEqual(problems(site({ 'index.md': PAGE('Home'), 'blog.md': BLOG })), ['content/blog.md:0: the posts page needs at least one post in content/blog/']);
});

test('feed.xml is a link target once there is a blog', () => {
  const s = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, ...POSTS });
  assert.deepEqual(resolveHref(s, s.byPath.get('blog.md'), 'feed.xml'), { href: '/feed.xml', external: false });
  const none = site({ 'index.md': PAGE('Home') });
  assert.match(resolveHref(none, none.byPath.get('index.md'), 'feed.xml').error, /no such file/);
});

test('the feed: Atom, newest first, each post with its publish date, its last edit and its description as plain text', () => {
  const s = site({ 'index.md': PAGE('Home'), 'blog.md': BLOG, ...POSTS, 'blog/2026-01-05-amp.md': PAGE('Fish & chips.', '', 'Salt & vinegar.') });
  const xml = feed(s);
  assert.match(xml, /^<\?xml version="1\.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom">\n/);
  assert.match(xml, /<title>Blog · Luca Molluso<\/title>\n<subtitle>Notes from the work\.<\/subtitle>\n<link href="https:\/\/lucamolluso\.com\/blog\/"\/>\n<link rel="self" href="https:\/\/lucamolluso\.com\/feed\.xml"\/>\n<id>https:\/\/lucamolluso\.com\/blog\/<\/id>\n<updated>2026-11-29T00:00:00Z<\/updated>\n<author><name>Luca Molluso<\/name><uri>https:\/\/lucamolluso\.com\/<\/uri><\/author>\n/);
  assert.match(xml, /<entry><title>How this site is built<\/title><link href="https:\/\/lucamolluso\.com\/blog\/2026-11-29-this-site\/"\/><id>https:\/\/lucamolluso\.com\/blog\/2026-11-29-this-site\/<\/id><published>2026-11-29T00:00:00Z<\/published><updated>2026-11-29T00:00:00Z<\/updated><summary>Markdown pages, zero dependencies\.<\/summary><\/entry>/);
  assert.match(xml, /<title>Fish &amp; chips<\/title>.*<summary>Salt &amp; vinegar\.<\/summary>/);
  assert.deepEqual([...xml.matchAll(/<published>(.*?)</g)].map((m) => m[1].slice(0, 10)), ['2026-11-29', '2026-10-02', '2026-01-05']);
  assert.match(xml, /<\/feed>\n$/);
  assert.equal(feed(site({ 'index.md': PAGE('Home') })), null);
});
