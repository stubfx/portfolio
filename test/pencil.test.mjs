import test from 'node:test';
import assert from 'node:assert/strict';
import { nib, START, joins, steady } from '../site/pencil.js';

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

// Luca: "on slow pc's the fast movement breaks the pencil strokes, we need to patch it with a line"
const at = (x, y, t) => ({ x, y, t });
test('a quick hand on a slow computer keeps one line: a far, late event still joins it', () => {
  assert.equal(joins(at(0, 0, 0), at(300, 40, 120), false, false), true);
  assert.equal(joins(at(0, 0, 0), at(900, 0, 400), false, false), true);
});

test('the pencil lifts only when the mouse comes back into the window, after a long rest, or when a scroll jumps far', () => {
  assert.equal(joins(null, at(0, 0, 0), false, false), false);
  assert.equal(joins(at(0, 0, 0), at(10, 0, 50), false, true), false);
  assert.equal(joins(at(0, 0, 0), at(10, 0, 2000), false, false), false);
  assert.equal(joins(at(0, 0, 0), at(0, 1200, 50), true, false), false);
  assert.equal(joins(at(0, 0, 0), at(0, 300, 50), true, false), true);
});

test('steadying goes by time, not by event: a late event pulls the tip almost all the way, so it never lags behind', () => {
  assert.ok(Math.abs(steady(8) - 0.4) < 0.001, String(steady(8)));
  assert.ok(steady(48) > 0.9, String(steady(48)));
  assert.ok(steady(2) < 0.2, String(steady(2)));
});
