import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { tmpSite } from './_site.mjs';
import { loadSite, resolveHref } from '../lib/site.mjs';
import { validate } from '../lib/validate.mjs';
import { MARKER, noteDate, notes, hasNotes } from '../lib/notes.mjs';
import { feed } from '../lib/outputs.mjs';

const site = (files) => {
  const root = tmpSite(files);
  return loadSite({ contentDir: path.join(root, 'content'), repoDir: root });
};
const PAGE = (title, body = '', d = 'd') => `# ${title}\n\n> ${d}\n\n${body}\n`;
const NOTES = PAGE('Notes.', `Intro.\n\n## All notes\n\n${MARKER}\n\n---\n\n[index](index.md)`, 'Notes from the work.');
const POSTS = {
  'notes/2026-11-29-this-site.md': PAGE('How this site is built.', 'Body.', 'Markdown pages, **zero** dependencies.'),
  'notes/2026-10-02-older.md': PAGE('An older note.', 'Body.', 'Older.'),
};
const problems = (s) => validate(s).map((p) => `${p.file}:${p.line}: ${p.message}`);

test('a note\'s date is the real date at the start of its file name, directly in notes/', () => {
  assert.equal(noteDate('notes/2026-11-29-this-site.md'), '2026-11-29');
  assert.equal(noteDate('notes/2024-02-29-leap.md'), '2024-02-29');
  for (const p of ['notes/2026-02-30-no.md', 'notes/2026-13-01-no.md', 'notes/2026-11-29.md', 'notes/2026-11-29-Caps.md',
    'notes/2026-11-29-a--b.md', 'notes/sub/2026-11-29-x.md', 'work/2026-11-29-x.md', 'notes/2026-11-29-x.jpg']) assert.equal(noteDate(p), null, p);
});

test('notes are newest first, by date then file name', () => {
  const s = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, ...POSTS, 'notes/2026-11-29-another.md': PAGE('Another.') });
  assert.deepEqual(notes(s).map((p) => p.path), ['notes/2026-11-29-this-site.md', 'notes/2026-11-29-another.md', 'notes/2026-10-02-older.md']);
  assert.equal(hasNotes(s), true);
  assert.equal(hasNotes(site({ 'index.md': PAGE('Home') })), false);
});

test('the marker becomes the list of notes: a notes block for the page, a file list in the published Markdown', () => {
  const s = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, ...POSTS });
  const notes = s.byPath.get('notes.md');
  const b = notes.blocks.find((x) => x.type === 'notes');
  assert.ok(b, 'a notes block');
  assert.equal(notes.blocks.some((x) => x.type === 'comment'), false);
  assert.deepEqual(b.items, [
    { title: 'How this site is built.', href: 'notes/2026-11-29-this-site.md', note: 'Markdown pages, **zero** dependencies.', date: '2026-11-29' },
    { title: 'An older note.', href: 'notes/2026-10-02-older.md', note: 'Older.', date: '2026-10-02' },
  ]);
  assert.equal(b.line, 9);
  assert.ok(notes.md.includes('## All notes\n\n- [How this site is built.](notes/2026-11-29-this-site.md): Markdown pages, **zero** dependencies.\n- [An older note.](notes/2026-10-02-older.md): Older.\n\n---'), notes.md);
  assert.equal(notes.md.includes(MARKER), false);
  assert.deepEqual(problems(s), []);
});

test('the build refuses notes it can\'t list', () => {
  const nested = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, ...POSTS, 'notes/old/2026-01-01-x.md': PAGE('X.'), 'notes/2026-02-30-bad.md': PAGE('Bad.') });
  assert.deepEqual(problems(nested), [
    'content/notes/2026-02-30-bad.md:0: a note is content/notes/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes',
    'content/notes/old/2026-01-01-x.md:0: a note is content/notes/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes',
  ]);
  assert.deepEqual(problems(site({ 'index.md': PAGE('Home'), ...POSTS })), [
    'content/notes/2026-10-02-older.md:0: a note needs the notes page, content/notes.md, to be listed',
    'content/notes/2026-11-29-this-site.md:0: a note needs the notes page, content/notes.md, to be listed',
  ]);
  const linked = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, 'notes/2026-11-29-x.md': PAGE('X.', '', 'See [home](../index.md).') });
  assert.deepEqual(problems(linked), ['content/notes/2026-11-29-x.md:3: a note\'s description has no links: it is also its line on the notes page and its summary in the feed']);
});

test('the notes page needs one marker, under a ## heading, and at least one note', () => {
  const p = (body) => problems(site({ 'index.md': PAGE('Home'), 'notes.md': PAGE('Notes.', body), ...POSTS }));
  assert.deepEqual(p('Intro.'), [`content/notes.md:1: the notes page needs a ${MARKER} line, under a ## heading: the list of notes goes there`]);
  assert.deepEqual(p(`## All notes\n\n${MARKER}\n\n${MARKER}`), [`content/notes.md:9: only one ${MARKER} line`]);
  assert.deepEqual(p(`Intro.\n\n${MARKER}`), [`content/notes.md:7: the ${MARKER} line goes right under a ## heading (## All notes)`]);
  assert.deepEqual(problems(site({ 'index.md': PAGE('Home'), 'notes.md': NOTES })), ['content/notes.md:0: the notes page needs at least one note in content/notes/']);
});

test('feed.xml is a link target once there are notes', () => {
  const s = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, ...POSTS });
  assert.deepEqual(resolveHref(s, s.byPath.get('notes.md'), 'feed.xml'), { href: '/feed.xml', external: false });
  const none = site({ 'index.md': PAGE('Home') });
  assert.match(resolveHref(none, none.byPath.get('index.md'), 'feed.xml').error, /no such file/);
});

test('the feed: Atom, newest first, each note with its publish date, its last edit and its description as plain text', () => {
  const s = site({ 'index.md': PAGE('Home'), 'notes.md': NOTES, ...POSTS, 'notes/2026-01-05-amp.md': PAGE('Fish & chips.', '', 'Salt & vinegar.') });
  const xml = feed(s);
  assert.match(xml, /^<\?xml version="1\.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www\.w3\.org\/2005\/Atom">\n/);
  assert.match(xml, /<title>Notes · Luca Molluso<\/title>\n<subtitle>Notes from the work\.<\/subtitle>\n<link href="https:\/\/lucamolluso\.com\/notes\/"\/>\n<link rel="self" href="https:\/\/lucamolluso\.com\/feed\.xml"\/>\n<id>https:\/\/lucamolluso\.com\/notes\/<\/id>\n<updated>2026-11-29T00:00:00Z<\/updated>\n<author><name>Luca Molluso<\/name><uri>https:\/\/lucamolluso\.com\/<\/uri><\/author>\n/);
  assert.match(xml, /<entry><title>How this site is built<\/title><link href="https:\/\/lucamolluso\.com\/notes\/2026-11-29-this-site\/"\/><id>https:\/\/lucamolluso\.com\/notes\/2026-11-29-this-site\/<\/id><published>2026-11-29T00:00:00Z<\/published><updated>2026-11-29T00:00:00Z<\/updated><summary>Markdown pages, zero dependencies\.<\/summary><\/entry>/);
  assert.match(xml, /<title>Fish &amp; chips<\/title>.*<summary>Salt &amp; vinegar\.<\/summary>/);
  assert.deepEqual([...xml.matchAll(/<published>(.*?)</g)].map((m) => m[1].slice(0, 10)), ['2026-11-29', '2026-10-02', '2026-01-05']);
  assert.match(xml, /<\/feed>\n$/);
  assert.equal(feed(site({ 'index.md': PAGE('Home') })), null);
});
