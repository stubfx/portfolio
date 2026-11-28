import test from 'node:test';
import assert from 'node:assert/strict';
import { nib, START } from '../site/pencil.js';

// a stroke as the nib sees it: one speed (px/ms) per point
const run = (speeds) => speeds.reduce((pts, v) => [...pts, nib(pts.at(-1), v)], [START]);
const steps = (pts, k) => pts.slice(1).map((p, i) => Math.abs(p[k] - pts[i][k]));

test('a quick hand whose events come unevenly draws an even line: width and touch barely wobble (Luca: "when i move fast it leaves a bit of bumps")', () => {
  // about 2 px/ms, but the events land 2x apart in time, so each measured speed swings between 1 and 3
  const pts = run(Array.from({ length: 60 }, (_, i) => (i % 2 ? 3 : 1))).slice(20);
  assert.ok(Math.max(...steps(pts, 'w')) < 0.2, `width wobbles ${Math.max(...steps(pts, 'w')).toFixed(3)} px a point`);
  assert.ok(Math.max(...steps(pts, 'a')) < 0.06, `touch wobbles ${Math.max(...steps(pts, 'a')).toFixed(3)} a point`);
});

test('the nib still answers the hand: from rest to a quick 3 px/ms, thin and light within a dozen points', () => {
  const p = run(Array(12).fill(3)).at(-1);
  assert.ok(p.w < 2.2 + 0.2, `width ${p.w.toFixed(2)}`);
  assert.ok(p.a < 0.25 + 0.05, `touch ${p.a.toFixed(3)}`);
});

test('slow is full and dark, quick is thin and light', () => {
  const slow = run(Array(30).fill(0.2)).at(-1);
  const quick = run(Array(30).fill(4)).at(-1);
  assert.ok(slow.w > 4.9 && slow.a > 0.99, JSON.stringify(slow));
  assert.ok(quick.w < 2.3 && quick.a < 0.27, JSON.stringify(quick));
});
