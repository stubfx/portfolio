// Maison Vélin: the house's drawing kit. Everything the campaign shows is drawn with these functions, as a pure function
// of its inputs: the palette, the broad-nib line (it never lifts), the hand (an italic cursive, one stroke per text),
// the pen UNE, the wax seal and the planet the launch line goes around. Flat 2D on a canvas, no images.

// --- the palette (the direction file's) ---------------------------------------------------------------------------
export const C = {
  vellum: '#f2ece1', vellum2: '#e8dfcf', vellum3: '#d9cdb8', // the paper, its shadow, its fold
  fresh: '#2b47a6', ink: '#1b2236',                          // iron-gall ink: blue as it leaves the nib, blue-black once dry
  seal: '#8e1c22', seal2: '#6c1218', seal3: '#b23a3f',       // wax: only where a letter closes
  gold: '#b08a4e', gold2: '#86642f', gold3: '#d8bb82',       // the nib, and light
  night: '#131a2f', night2: '#0c1122', moon: '#ece4d4',      // the other side of the world
  lacquer: '#151b2c', lacquer2: '#26304d', lacquer3: '#39456b',
};

// --- numbers ---------------------------------------------------------------------------------------------------------
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, x) => a + (b - a) * x;
export const ramp = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const easeOutCubic = (x) => 1 - (1 - clamp(x)) ** 3;
export const easeInCubic = (x) => clamp(x) ** 3;
export const easeInOutCubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
export const easeInOutSine = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
export const easeOutBack = (x, s = 1.70158) => { x = clamp(x) - 1; return 1 + (s + 1) * x * x * x + s * x * x; };
export const easeOutExpo = (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * clamp(x)));
export const spring = (dt, f = 26, d = 11) => (dt < 0 ? 0 : Math.exp(-dt * d) * Math.cos(dt * f));
export const bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x));

function pcg(v) {
  const s = (Math.imul(v >>> 0, 747796405) + 2891336453) >>> 0;
  const w = Math.imul(((s >>> ((s >>> 28) + 4)) ^ s) >>> 0, 277803737) >>> 0;
  return ((w >>> 22) ^ w) >>> 0;
}
/** Deterministic noise in [0, 1). */
export const rnd = (a, b = 0, salt = 0) => pcg(pcg(pcg(salt * 1013 + (a | 0)) + (b | 0)) + 7) / 4294967296;

const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export function mix(c1, c2, x) {
  const a = hex(c1), b = hex(c2), k = clamp(x);
  return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join('');
}

// --- the hand: an italic cursive, x-height 1, baseline 0, y up -------------------------------------------------------
// Each glyph is a skeleton the broad nib follows: [x, y] points, a third value 1 marks a sharp corner (the pen turns
// on the spot). The first point is where the join from the previous letter arrives, the last is where it leaves.
// Nothing is lifted: an i is dotted by its own hairline running on, a t is crossed on the way out. The line never lifts.
const H = [[.52, .22], [.57, .03], [.66, .02], [.8, .22]];            // the exit hook every stem letter shares
const hook = (dx = 0) => H.map(([x, y]) => [x + dx, y]);
const TOP = [.14, 1.0];                                                 // joins into a bowl arrive over its top
const GLYPHS = {
  a: [TOP, [.5, .92, 1], [.32, 1], [.1, .82], [.01, .42], [.1, .04], [.3, .06], [.47, .5], [.54, 1, 1], ...hook()],
  c: [TOP, [.48, .9, 1], [.34, 1], [.13, .9], [.02, .5], [.1, .07], [.34, 0], [.62, .2]],
  d: [TOP, [.5, .92, 1], [.32, 1], [.1, .82], [.01, .42], [.1, .04], [.3, .06], [.47, .5], [.64, 1.74, 1], ...hook()],
  e: [[.07, .4], [.3, .55], [.47, .8], [.36, 1], [.14, .9], [.02, .5], [.1, .07], [.34, 0], [.62, .2]],
  f: [[-.04, .88], [.4, .9], [.52, 1.3], [.48, 1.66], [.32, 1.77], [.17, 1.58], [.09, .9], [0, -.04], [-.06, -.52], [-.16, -.72], [-.27, -.62], [-.2, -.42]],
  g: [TOP, [.5, .92, 1], [.32, 1], [.1, .82], [.01, .42], [.1, .04], [.3, .06], [.47, .5], [.54, 1, 1], [.5, 0], [.44, -.52], [.28, -.72], [.12, -.62], [.22, -.34], [.66, .1]],
  h: [[.12, .9], [.26, 1.5], [.16, 1.75], [.02, 1.56], [0, .5], [0, 0, 1], [.03, .52], [.18, .9], [.36, 1], [.5, .86], [.53, .55], ...hook()],
  // i: the hairline that arrives runs on up to a dot, loops it, and comes back down the same way (a retrace is invisible)
  i: [[.03, 1], [.15, 1.16], [.23, 1.27], [.2, 1.35], [.13, 1.3], [.17, 1.2, 1], [.03, 1, 1], [0, .26], [.06, .03], [.16, .02], [.32, .22]],
  k: [[.12, .9], [.26, 1.5], [.16, 1.75], [.02, 1.56], [0, .5], [0, 0, 1], [.02, .46], [.22, .86], [.42, .9], [.44, .7], [.3, .55], [.1, .48, 1], [.3, .4], [.42, .16], [.5, .03], [.62, .04], [.76, .22]],
  l: [[.12, .9], [.26, 1.5], [.16, 1.75], [.02, 1.56], [0, .6], [0, .26], [.06, .03], [.16, .02], [.32, .22]],
  m: [[.03, 1, 1], [0, 0, 1], [.02, .5], [.13, .9], [.27, 1], [.38, .86], [.4, .5], [.4, 0, 1], [.42, .5], [.53, .9], [.67, 1], [.78, .86], [.8, .55], ...hook(.28)],
  n: [[.03, 1, 1], [0, 0, 1], [.03, .52], [.18, .9], [.36, 1], [.5, .86], [.53, .55], ...hook()],
  o: [TOP, [.44, .97, 1], [.22, .98], [.05, .72], [.03, .3], [.17, .01], [.4, .05], [.54, .42], [.52, .82], [.38, 1], [.72, 1]],
  p: [[.03, 1, 1], [0, -.72, 1], [.02, .5], [.18, .92], [.38, 1], [.52, .8], [.52, .3], [.36, .02], [.12, .06], [.3, .02], [.64, .2]],
  r: [[.03, 1, 1], [0, 0, 1], [.03, .55], [.15, .9], [.3, 1], [.46, .94]],
  s: [TOP, [.46, .93, 1], [.3, 1], [.12, .9], [.11, .66], [.4, .42], [.45, .16], [.28, 0], [.04, .05], [.2, .02], [.56, .16]],
  // t: up the stem from its foot, back down to x-height, then the bar is the way out. tt shares one bar, drawn twice
  t: [[-.04, .14], [.02, .22], [.12, 1.38, 1], [.08, .9, 1], [.5, .93]],
  tH: [[-.2, .92], [.4, .93, 1], [.08, .9, 1], [.12, 1.38, 1], [.03, .26], [.09, .03], [.19, .02], [.36, .22]], // t after a high exit: in along the bar
  tt: [[-.04, .14], [.02, .22], [.12, 1.38, 1], [.04, .3], [.1, .06], [.22, .05], [.4, .14], [.46, .3], [.56, 1.38, 1], [.52, .9, 1], [-.1, .9, 1], [.88, .93]],
  u: [[0, 1, 1], [0, .28], [.09, .01], [.28, .07], [.46, .48], [.53, 1, 1], ...hook()],
  v: [[0, 1, 1], [.05, .55], [.2, .03, 1], [.42, .55], [.5, .9], [.45, 1], [.38, .9], [.48, .78], [.7, .86]],
  w: [[0, 1, 1], [.04, .5], [.17, .02, 1], [.33, .6], [.38, .82, 1], [.47, .3], [.57, .02, 1], [.72, .55], [.78, .92], [.72, 1], [.66, .9], [.76, .78], [.98, .86]],
  y: [[0, 1, 1], [0, .28], [.09, .01], [.28, .07], [.46, .48], [.53, 1, 1], [.51, 0], [.46, -.5], [.32, -.72], [.17, -.64], [.24, -.34], [.66, .12]],
  I: [[-.3, 1.3], [-.12, 1.6], [.08, 1.7], [.22, 1.66, 1], [.04, .24], [.09, .03], [.19, .02], [.36, .22]],
  ',': [[.08, .16, 1], [-.04, -.3, 1], [.04, -.1], [.2, .04]],
  '.': [[.06, .03], [.14, .1], [.08, .15], [.02, .08], [.08, .02], [.24, .1]],
};
const GAP = 0.1;    // between letters, after the exit
const SPACE = 0.62; // a word space: the join to the next word crosses it, a hairline

/**
 * The hand writes a text in one stroke. Returns control points [{x, y, corner, ch, word}] (x-height units, y up,
 * baseline 0, slant applied) plus the text's width. ch: index of the character a point belongs to.
 * join: the first letter is joined from outside (a line arrives into it), so it keeps its join waypoint and no lead-in.
 */
export function hand(text, { slant = 0.13, lead = true, join = false } = {}) {
  const out = [];
  let x = 0, word = 0, first = true;
  const chars = [...text];
  for (let k = 0; k < chars.length; k++) {
    const c = chars[k];
    if (c === ' ') { x += SPACE - GAP; word++; continue; }
    const high = out.length && out[out.length - 1].y > 0.6;
    const key = c === 't' && chars[k + 1] === 't' ? 'tt' : c === 't' && high ? 'tH' : c;
    let g = GLYPHS[key] ?? GLYPHS[c.toLowerCase()];
    if (!g) throw new Error(`no glyph for ${c}`);
    if (first && join) first = false;
    if (first) {
      // the first letter: no join to arrive by. A bowl starts at its own start; a stem gets a short lead-in hairline
      if (g[0] === TOP) g = [[g[1][0], g[1][1]], ...g.slice(2)];
      else if (lead && c === c.toLowerCase()) out.push({ x: g[0][0] - 0.16, y: g[0][1] - 0.36, corner: 0, ch: k, word });
      first = false;
    }
    g.forEach(([gx, gy, corner]) => out.push({ x: x + gx, y: gy, corner: corner ? 1 : 0, ch: k, word }));
    const exit = g[g.length - 1], right = Math.max(...g.map((p) => p[0]));
    x += Math.max(exit[0], right - 0.2) + GAP;
    if (key === 'tt') k++;
  }
  for (const p of out) p.x += p.y * slant;
  return { pts: out, width: x };
}

// --- curves --------------------------------------------------------------------------------------------------------
/** Centripetal Catmull-Rom through control points, sharp at corners, sampled every `step`. Returns [{x, y, ...tags}]. */
export function spline(ctrl, step = 0.012) {
  const runs = [];
  let run = [ctrl[0]];
  for (let i = 1; i < ctrl.length; i++) {
    run.push(ctrl[i]);
    if (ctrl[i].corner && i < ctrl.length - 1) { runs.push(run); run = [ctrl[i]]; }
  }
  runs.push(run);
  const out = [];
  for (const r of runs) {
    if (r.length < 2) continue;
    const p = [extrap(r[0], r[1]), ...r, extrap(r[r.length - 1], r[r.length - 2])];
    for (let i = 1; i < p.length - 2; i++) {
      const [p0, p1, p2, p3] = [p[i - 1], p[i], p[i + 1], p[i + 2]];
      const n = Math.max(2, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / step));
      for (let k = out.length ? 1 : 0; k <= n; k++) {
        const q = cr(p0, p1, p2, p3, k / n);
        out.push({ x: q.x, y: q.y, ch: p1.ch, word: p1.word, tag: p1.tag });
      }
    }
  }
  return out;
}
const extrap = (a, b) => ({ x: 2 * a.x - b.x, y: 2 * a.y - b.y });
function cr(p0, p1, p2, p3, t) {
  const d = (a, b) => Math.max(1e-4, Math.hypot(b.x - a.x, b.y - a.y) ** 0.5);
  const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const u = lerp(t1, t2, t);
  const L = (a, b, ta, tb) => ({ x: ((tb - u) * a.x + (u - ta) * b.x) / (tb - ta), y: ((tb - u) * a.y + (u - ta) * b.y) / (tb - ta) });
  const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
  const B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3);
  return L(B1, B2, t1, t2);
}

/**
 * Times a sampled path like a hand: quick on the straights, slower in the turns, a beat on each sharp corner.
 * Writes p.t (seconds from 0) on every sample and returns the total. speed: x-heights per second on a straight.
 */
export function pace(pts, { speed = 9, turn = 0.9, dwell = 0.03 } = {}) {
  let t = 0;
  pts[0].t = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], ds = Math.hypot(b.x - a.x, b.y - a.y);
    let bend = 0;
    if (i > 1) {
      const z = pts[i - 2];
      const a1 = Math.atan2(a.y - z.y, a.x - z.x), a2 = Math.atan2(b.y - a.y, b.x - a.x);
      bend = Math.abs(((a2 - a1 + 3 * Math.PI) % TAU) - Math.PI);
    }
    t += ds / (speed / (1 + turn * bend / Math.max(ds, 1e-3) * 0.05)) + (bend > 1.2 ? dwell : 0);
    b.t = t;
  }
  return t;
}

/** Index of the last sample with p.t <= t (binary search), and the fraction to the next one. */
export function at(pts, t) {
  let lo = 0, hi = pts.length - 1;
  if (t <= pts[0].t) return { i: 0, f: 0 };
  if (t >= pts[hi].t) return { i: hi, f: 0 };
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m].t <= t) lo = m; else hi = m; }
  const span = pts[hi].t - pts[lo].t;
  return { i: lo, f: span > 0 ? (t - pts[lo].t) / span : 0 };
}

// --- the broad nib -----------------------------------------------------------------------------------------------------
/**
 * Draws the stroke a broad nib leaves along screen points: the union of the parallelograms the nib's edge sweeps.
 * pts: [{x, y}] in screen pixels; nib: (i) => [nx, ny], half the nib's edge in screen pixels at sample i;
 * hair: the thinnest line, px. Colour per segment from color(i) (bucketed, so a whole line is a few fills).
 */
export function nibStroke(ctx, pts, i0, i1, nib, color, hair = 1) {
  const paths = new Map();
  const vw = ctx.canvas.width, vh = ctx.canvas.height, m = 200;
  for (let i = Math.max(0, i0); i < Math.min(i1, pts.length - 1); i++) {
    const a = pts[i], b = pts[i + 1];
    if ((a.x < -m && b.x < -m) || (a.y < -m && b.y < -m) || (a.x > vw + m && b.x > vw + m) || (a.y > vh + m && b.y > vh + m)) continue;
    let [nx, ny] = nib(i);
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1e-6;
    // a hairline at least: push the edge out along the normal when the stroke runs along the nib
    const px = -dy / L, py = dx / L, w = Math.abs(nx * px + ny * py);
    if (w < hair / 2) { const s = Math.sign(nx * px + ny * py) || 1; nx += px * (hair / 2 - w) * s; ny += py * (hair / 2 - w) * s; }
    const c = color(i);
    let p = paths.get(c);
    if (!p) { p = new Path2D(); paths.set(c, p); }
    if (dx * ny - dy * nx > 0) { p.moveTo(a.x + nx, a.y + ny); p.lineTo(b.x + nx, b.y + ny); p.lineTo(b.x - nx, b.y - ny); p.lineTo(a.x - nx, a.y - ny); }
    else { p.moveTo(a.x - nx, a.y - ny); p.lineTo(b.x - nx, b.y - ny); p.lineTo(b.x + nx, b.y + ny); p.lineTo(a.x + nx, a.y + ny); }
    p.closePath();
  }
  for (const [c, p] of paths) { ctx.fillStyle = c; ctx.fill(p, 'nonzero'); }
}

/** Indices of screen points at least `min` px apart (the first and last always kept): a line sampled finer than the
 *  screen can show draws the same with far fewer quads. i0..i1 like nibStroke. */
export function decimate(S, i0, i1, min = 0.6) {
  const keep = [i0];
  let a = S[i0];
  for (let i = i0 + 1; i < i1 - 1; i++) { const b = S[i]; if (Math.abs(b.x - a.x) + Math.abs(b.y - a.y) >= min) { keep.push(i); a = b; } }
  if (i1 - 1 > i0) keep.push(i1 - 1);
  return keep;
}

/** The ink's colour by age: iron gall leaves the nib blue and dries blue-black in about a second and a half. */
export function inkAge(age, dry = 1.5, fresh = C.fresh, ink = C.ink) {
  const k = Math.round(clamp(age / dry) * 6) / 6;
  return mix(fresh, ink, smooth(k));
}

// --- the pen: UNE -----------------------------------------------------------------------------------------------------
/**
 * The pen, flat, drawn from the nib's tip at (x, y), its barrel along `angle` (radians, screen, pointing from the tip
 * back to the end), `size` = the barrel's diameter in px. cap: true draws it capped (the tip is then the cap's end).
 * rings: lines engraved on the cap, one per letter written. ink: how full the window is (one letter = 1).
 * posted: false leaves the cap off the end. cap with length 0 draws the cap alone.
 */
export function drawPen(ctx, x, y, angle, size, { cap = false, rings = 0, length = 13, shadow = true, ink = 1, posted = true } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const d = size, r = d / 2;
  // the pen lies along +x from the tip; y is across it
  const nibL = d * 1.55, secL = d * 0.85, barL = d * length;
  if (shadow) {
    ctx.fillStyle = 'rgba(27,34,54,0.10)';
    ctx.beginPath(); ctx.moveTo(d * 0.4, r * 0.9); ctx.lineTo(nibL + secL + barL, r * 1.9); ctx.lineTo(nibL + secL + barL, r * 3.1); ctx.lineTo(nibL, r * 2.2); ctx.closePath(); ctx.fill();
  }
  if (!cap) {
    // the nib: gold, two planes, a slit and a breather hole
    ctx.fillStyle = C.gold;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(nibL * 0.35, -r * 0.18, nibL * 0.7, -r * 0.82, nibL, -r * 0.8); ctx.lineTo(nibL, r * 0.8);
    ctx.bezierCurveTo(nibL * 0.7, r * 0.82, nibL * 0.35, r * 0.18, 0, 0); ctx.fill();
    ctx.fillStyle = C.gold2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(nibL * 0.35, r * 0.18, nibL * 0.7, r * 0.82, nibL, r * 0.8); ctx.lineTo(nibL, r * 0.1); ctx.lineTo(nibL * 0.3, r * 0.04); ctx.fill();
    ctx.fillStyle = C.gold3;
    ctx.beginPath(); ctx.moveTo(nibL * 0.42, -r * 0.2); ctx.bezierCurveTo(nibL * 0.6, -r * 0.42, nibL * 0.8, -r * 0.62, nibL, -r * 0.64); ctx.lineTo(nibL, -r * 0.5); ctx.bezierCurveTo(nibL * 0.8, -r * 0.46, nibL * 0.62, -r * 0.3, nibL * 0.42, -r * 0.2); ctx.fill();
    ctx.strokeStyle = C.lacquer; ctx.lineWidth = Math.max(1, d * 0.025);
    ctx.beginPath(); ctx.moveTo(d * 0.03, 0); ctx.lineTo(nibL * 0.55, 0); ctx.stroke();
    ctx.fillStyle = C.lacquer;
    ctx.beginPath(); ctx.ellipse(nibL * 0.58, 0, d * 0.07, d * 0.055, 0, 0, TAU); ctx.fill();
    // the section: lacquer with a gold ring
    ctx.fillStyle = C.lacquer;
    ctx.beginPath(); ctx.moveTo(nibL * 0.92, -r * 0.84); ctx.lineTo(nibL + secL, -r * 0.94); ctx.lineTo(nibL + secL, r * 0.94); ctx.lineTo(nibL * 0.92, r * 0.84); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.gold;
    ctx.fillRect(nibL + secL - d * 0.12, -r * 0.96, d * 0.12, d * 0.96);
  }
  const x0 = cap ? 0 : nibL + secL;
  // the barrel (or the cap, when capped): lacquer, one highlight, a window on the one letter of ink
  const body = (a, b, rr) => { ctx.beginPath(); ctx.moveTo(a, -rr); ctx.lineTo(b, -rr); ctx.arc(b, 0, rr, -Math.PI / 2, Math.PI / 2); ctx.lineTo(a, rr); ctx.closePath(); };
  ctx.fillStyle = C.lacquer;
  body(x0, x0 + barL, r); ctx.fill();
  ctx.fillStyle = C.lacquer2;
  ctx.fillRect(x0, -r * 0.62, barL, r * 0.2);
  if (!cap) {
    ctx.fillStyle = C.lacquer3;
    ctx.fillRect(x0 + d * 0.5, -r * 0.3, d * 1.6, r * 0.6);
    ctx.fillStyle = C.fresh;
    ctx.fillRect(x0 + d * 0.5, -r * 0.3, d * 1.6 * clamp(ink), r * 0.6);
  }
  // the cap at the end (posted), with its gold clip and the engraved rings
  if (!cap && !posted) { ctx.restore(); return; }
  const capA = cap ? 0 : x0 + barL - d * 4.2, capB = cap ? d * 5.4 : x0 + barL;
  ctx.fillStyle = C.lacquer;
  body(capA, capB, r * 1.08); ctx.fill();
  ctx.fillStyle = C.gold;
  ctx.fillRect(capA, -r * 1.1, d * 0.16, d * 1.1);
  ctx.fillStyle = C.lacquer2;
  ctx.fillRect(capA, -r * 0.7, capB - capA, r * 0.2);
  ctx.strokeStyle = C.gold3; ctx.lineWidth = Math.max(0.6, d * 0.02);
  for (let k = 0; k < rings; k++) {
    const rx = capA + d * 0.45 + k * Math.min(d * 0.09, (capB - capA - d * 1.2) / Math.max(1, rings));
    ctx.beginPath(); ctx.moveTo(rx, -r * 1.02); ctx.lineTo(rx, r * 1.02); ctx.stroke();
  }
  ctx.fillStyle = C.gold;
  ctx.beginPath(); ctx.moveTo(capA + d * 0.6, -r * 1.08); ctx.lineTo(capB - d * 0.3, -r * 1.08); ctx.lineTo(capB - d * 0.2, -r * 1.5);
  ctx.lineTo(capA + d * 1.9, -r * 1.42); ctx.quadraticCurveTo(capA + d * 0.9, -r * 1.42, capA + d * 0.6, -r * 1.08); ctx.fill();
  ctx.restore();
}

// --- the seal ----------------------------------------------------------------------------------------------------------
/** A flat wax seal, centre (x, y), radius r, with the house's V pressed in. press: 0..1, how far the stamp has gone in. */
export function drawSeal(ctx, x, y, r, { press = 1, seed = 3, rot = -0.2 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const N = 72, blob = (R, amp, salt) => {
    ctx.beginPath();
    for (let k = 0; k <= N; k++) {
      const a = (k / N) * TAU;
      const n = amp * (Math.sin(a * 3 + seed) * 0.5 + Math.sin(a * 7 + seed * 2.1) * 0.3 + (rnd(k % N, seed, salt) - 0.5) * 0.4);
      const rr = R * (1 + n);
      k ? ctx.lineTo(rr * Math.cos(a), rr * Math.sin(a)) : ctx.moveTo(rr * Math.cos(a), rr * Math.sin(a));
    }
    ctx.closePath();
  };
  ctx.fillStyle = C.seal2; blob(r * 1.02, 0.07, 1); ctx.translate(r * 0.03, r * 0.05); ctx.fill(); ctx.translate(-r * 0.03, -r * 0.05);
  ctx.fillStyle = C.seal; blob(r, 0.07, 1); ctx.fill();
  if (press > 0) {
    ctx.globalAlpha = clamp(press);
    ctx.fillStyle = C.seal2; ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, TAU); ctx.fill();
    ctx.fillStyle = C.seal3; ctx.beginPath(); ctx.arc(-r * 0.025, -r * 0.03, r * 0.66, 0, TAU); ctx.fill();
    ctx.fillStyle = C.seal; ctx.beginPath(); ctx.arc(0, 0, r * 0.64, 0, TAU); ctx.fill();
    // the V, as the nib would write it in one stroke: a thick down, a hairline up, a loop to finish
    const v = [{ x: -0.4, y: 0.4 }, { x: -0.28, y: 0.48 }, { x: -0.04, y: -0.44, corner: 1 }, { x: 0.18, y: 0.2 }, { x: 0.3, y: 0.44 }, { x: 0.42, y: 0.5 }];
    const sp = spline(v.map((p) => ({ ...p, corner: p.corner || 0 })), 0.01).map((p) => ({ x: p.x * r, y: -p.y * r }));
    const ang = (40 * Math.PI) / 180, w = r * 0.16;
    const nib = () => [Math.cos(ang) * w / 2, -Math.sin(ang) * w / 2];
    ctx.translate(-r * 0.02, -r * 0.025); nibStroke(ctx, sp, 0, sp.length, nib, () => C.seal3, r * 0.03);
    ctx.translate(r * 0.04, r * 0.05); nibStroke(ctx, sp, 0, sp.length, nib, () => C.seal2, r * 0.03);
    ctx.translate(-r * 0.02, -r * 0.025); nibStroke(ctx, sp, 0, sp.length, nib, () => C.seal, r * 0.03);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// --- text on canvas ----------------------------------------------------------------------------------------------------
export const SERIF = '"Bodoni Moda"';
/** Sets Bodoni Moda with an optical size (canvas has no font-variation-settings: the page sets it on a font face per opsz). */
export function caps(ctx, text, x, y, size, { track = 0.32, color = C.ink, align = 'center', weight = 500, family = SERIF } = {}) {
  ctx.save();
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.letterSpacing = `${track * size}px`;
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  const w = ctx.measureText(text).width - track * size;
  const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  ctx.textAlign = 'left';
  ctx.fillText(text, x0, y);
  ctx.restore();
  return w;
}

/** Loads the house's faces; resolves when canvas can use them. */
export async function fonts(base = '../fonts/') {
  const faces = [
    // canvas can't set an optical size, so the house's drawings use Bodoni Moda instanced at opsz 36: hairlines that
    // survive being scaled down, still unmistakably a Bodoni
    new FontFace('Bodoni Moda', `url(${base}bodoni-moda-36.woff2)`, { weight: '400 900', style: 'normal' }),
    new FontFace('Bodoni Moda', `url(${base}bodoni-moda-italic-36.woff2)`, { weight: '400 900', style: 'italic' }),
  ];
  for (const f of faces) { await f.load(); document.fonts.add(f); }
}

// --- a written text, ready to draw ---------------------------------------------------------------------------------------
/**
 * Writes `text` with the hand and paces it: samples in x-height units (y up), each with its time t (s from 0).
 * opts: hand() options, plus speed (x-heights/s), step.
 */
export function written(text, opts = {}) {
  const { pts, width } = hand(text, opts);
  const sp = spline(pts, opts.step ?? 0.012);
  const dur = pace(sp, opts);
  return { pts: sp, width, dur };
}

/** Draws a written text on a flat page: origin (x, y) is the baseline start in px, xh = x-height in px. upto: time. */
export function drawWritten(ctx, w, x, y, xh, { upto = Infinity, nibAngle = 40, nibW = 0.2, color = () => C.ink, hair = 0.9 } = {}) {
  const S = w.pts.map((p) => ({ x: x + p.x * xh, y: y - p.y * xh }));
  const { i } = at(w.pts, upto);
  const a = (nibAngle * Math.PI) / 180, hw = (nibW * xh) / 2;
  nibStroke(ctx, S, 0, upto >= w.dur ? S.length : i + 1, () => [Math.cos(a) * hw, -Math.sin(a) * hw], (k) => color(k, w.pts[k]), hair);
  return S;
}
