import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/site.mjs';
import { validate, formatProblems } from '../lib/validate.mjs';
import { loadManifest } from '../lib/media.mjs';

test('the real content is valid', () => {
  assert.equal(formatProblems(validate(loadSite({ contentDir: 'content', repoDir: '.' }))), '');
});

test('the CV keeps Accenture Song as one timeline entry, both titles under it, newest first (the career repo\'s CV pattern: "never split per title")', () => {
  const cv = loadSite({ contentDir: 'content', repoDir: '.' }).byPath.get('cv.md');
  const entries = cv.blocks.filter((b) => b.type === 'heading' && b.level === 3 && /Accenture/.test(b.text));
  assert.equal(entries.length, 1, entries.map((b) => b.text).join(' | '));
  assert.match(entries[0].text, /^2021–: Accenture Song, Rome\.$/);
  const titles = cv.blocks[cv.blocks.indexOf(entries[0]) + 1].text;
  assert.ok(titles.indexOf('Business Architecture Sr Analyst') >= 0 && titles.indexOf('Business Architecture Sr Analyst') < titles.indexOf('Senior Business Analyst'), titles);
});

test('the homepage links the note about the site from its Now section, where now.md lists building it', () => {
  const home = loadSite({ contentDir: 'content', repoDir: '.' }).byPath.get('index.md');
  const at = home.blocks.findIndex((b) => b.type === 'heading' && b.level === 2 && b.text === 'Now');
  const end = home.blocks.findIndex((b, i) => i > at && b.type === 'heading' && b.level === 2);
  const now = home.blocks.slice(at + 1, end).map((b) => b.text || '').join('\n');
  assert.match(now, /\]\(notes\/2026-11-29-this-site\.md\)/, now);
});

test('the homepage punch line: the how is cheap now, the why is what matters most (Luca, 2026-12-04)', () => {
  const home = loadSite({ contentDir: 'content', repoDir: '.' }).byPath.get('index.md');
  assert.equal(home.blocks.find((b) => b.type === 'punch').text, 'The **how** is cheap now. The **why** is what matters most.');
});

test('the homepage loop is the idea frame: idea.mp4 right after the punch line, its line the whole caption, not sample (spec 2026-12-04)', () => {
  const site = loadSite({ contentDir: 'content', repoDir: '.' });
  const home = site.byPath.get('index.md');
  const fig = home.blocks[home.blocks.findIndex((b) => b.type === 'punch') + 1];
  assert.deepEqual([fig.type, fig.src, fig.alt], ['media', 'idea.mp4', 'It starts here, before any tool.']);
  assert.equal(home.sample, false);
  const m = loadManifest('content');
  assert.ok(Math.abs(m['idea.mp4'].duration - 5.5) < 0.05, String(m['idea.mp4'].duration));
  assert.equal(m['idea.mp4'].posterAt, 2.5);
  assert.equal(m['idea.mp4'].sample, undefined);
  assert.equal(m['outcomes.mp4'], undefined);
  for (const p of site.pages) assert.ok(!p.blocks.some((b) => b.type === 'media' && /outcomes\.mp4$/.test(b.src)), p.path);
});
