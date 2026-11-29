import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/site.mjs';
import { validate, formatProblems } from '../lib/validate.mjs';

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
