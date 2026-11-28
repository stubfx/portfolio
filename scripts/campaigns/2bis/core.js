// 2bis, the campaign's drawing kit. Flat 2D on a canvas: the palette, the type, the thirteen-hour dial, the wordmark,
// the enamel plate, the city at night, the minute-hand wipe. Everything is a pure function of its arguments.
// The direction file (direction.yaml) is the law: orange means bis; nothing else is orange. Motion ticks: snap, hold, snap.

const NIGHT = '#0b1838', DEEP = '#060f27', ENAMEL = '#1e3f94', PLATE = '#f4efe3', SODIUM = '#ff8a1e';
const MUTED = '#8796c4', DIM = '#22325c', WINDOW = '#14244a', SKY2 = '#0f1f47';
const BIG = '"Big Shoulders"', SANS = '"Public Sans"';
const TAU = Math.PI * 2;

// --- deterministic randomness (as in scripts/outcomes) -------------------------------------------------------
function pcg(v) {
  const s = (Math.imul(v >>> 0, 747796405) + 2891336453) >>> 0;
  const w = Math.imul(((s >>> ((s >>> 28) + 4)) ^ s) >>> 0, 277803737) >>> 0;
  return ((w >>> 22) ^ w) >>> 0;
}
const rnd = (i, j = 0, salt = 0) => pcg(pcg(pcg(salt * 1013 + i) + j) + 7) / 4294967296;

// --- easing ---------------------------------------------------------------------------------------------------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const easeOutBack = (x, k = 1.70158) => { x = clamp(x) - 1; return 1 + (k + 1) * x * x * x + k * x * x; };
const easeInBack = (x, k = 1.70158) => { x = clamp(x); return (k + 1) * x * x * x - k * x * x; };
const easeOutCubic = (x) => 1 - (1 - clamp(x)) ** 3;
const easeInCubic = (x) => clamp(x) ** 3;
const easeInOutCubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const easeOutQuint = (x) => 1 - (1 - clamp(x)) ** 5;
const spring = (dt, f = 30, d = 11) => (dt < 0 ? 0 : Math.exp(-dt * d) * Math.cos(dt * f));
const bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x));
/** A clock hand's jumps: holds 0 until t = every, then jumps one mark at every multiple of `every`, each jump in `dur` seconds
 *  with a small overshoot and a settle. Returns the fractional count of jumps made. */
function tickStep(t, every = 1, dur = 0.12) {
  if (t < every) return 0;
  const k = Math.floor(t / every), f = (t - k * every) / dur;
  return k - 1 + (f >= 1 ? 1 + 0.05 * spring((f - 1) * dur, 40, 18) : easeOutBack(f, 2.2));
}
function mix(c1, c2, x) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const ch = (s) => Math.round(lerp((a >> s) & 255, (b >> s) & 255, clamp(x)));
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
}
const alpha = (c, a) => { const v = parseInt(c.slice(1), 16); return `rgba(${(v >> 16) & 255},${(v >> 8) & 255},${v & 255},${a})`; };

// --- type -----------------------------------------------------------------------------------------------------
function font(ctx, size, weight = 800, fam = BIG) { ctx.font = `${weight} ${size}px ${fam}`; }
/** Draws a line of text; returns its width. o: {size, weight, fam, color, align, base, ls (em)} */
function text(ctx, s, x, y, o = {}) {
  const size = o.size || 40;
  font(ctx, size, o.weight || (o.fam === SANS ? 400 : 800), o.fam || BIG);
  ctx.letterSpacing = `${(o.ls || 0) * size}px`;
  ctx.textAlign = o.align || 'left';
  ctx.textBaseline = o.base || 'alphabetic';
  ctx.fillStyle = o.color || PLATE;
  ctx.fillText(s, x, y);
  const w = ctx.measureText(s).width;
  ctx.letterSpacing = '0px';
  return w;
}
function measure(ctx, s, size, weight = 800, fam = BIG, ls = 0) {
  font(ctx, size, weight, fam); ctx.letterSpacing = `${ls * size}px`;
  const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w;
}
/** Wraps a paragraph into lines of at most maxW; returns the lines. */
function wrap(ctx, s, maxW, size, weight = 400, fam = SANS) {
  font(ctx, size, weight, fam);
  const out = []; let line = '';
  for (const w of s.split(' ')) {
    const tryL = line ? `${line} ${w}` : w;
    if (ctx.measureText(tryL).width > maxW && line) { out.push(line); line = w; } else line = tryL;
  }
  if (line) out.push(line);
  return out;
}
function para(ctx, s, x, y, maxW, o = {}) {
  const size = o.size || 28, lh = o.lh || 1.3;
  const lines = wrap(ctx, s, maxW, size, o.weight || 400, o.fam || SANS);
  lines.forEach((l, k) => text(ctx, l, x, y + k * size * lh, { ...o, size, fam: o.fam || SANS, weight: o.weight || 400 }));
  return y + lines.length * size * lh;
}

/** The wordmark: a big 2 and a small orange bis on its baseline, set tight like a house number. Returns its width.
 *  Glyph-tight: x is the 2's left edge, y its baseline. o: {two, bis, weight, align, pop (0..1 scale of bis)} */
function wordmark(ctx, x, y, size, o = {}) {
  const w2 = measure(ctx, '2', size, o.weight || 900), wb = measure(ctx, 'bis', size * 0.44, 800, BIG, 0.01);
  const gap = size * 0.035, W = w2 + gap + wb;
  const x0 = o.align === 'center' ? x - W / 2 : o.align === 'right' ? x - W : x;
  text(ctx, o.twoText || '2', x0, y, { size, weight: o.weight || 900, color: o.two || PLATE });
  const pop = o.pop ?? 1;
  if (pop > 0) {
    ctx.save();
    ctx.translate(x0 + w2 + gap, y);
    ctx.scale(pop, pop);
    text(ctx, 'bis', 0, 0, { size: size * 0.44, weight: 800, color: o.bis || SODIUM, ls: 0.01 });
    ctx.restore();
  }
  return W;
}

// --- the dial -------------------------------------------------------------------------------------------------
// Twelve numbers, and between 2 and 3 a thirteenth: 2bis. m morphs the dial from 12 places (0) to 13 (1); each
// number is pushed round in turn, from the 3 onwards, and lands with a small overshoot. Angles are in turns, 0 at 12.
const NUMS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const idx13 = (h) => (h === 12 ? 0 : h <= 2 ? h : h + 1);
function numAngle(h, m) {
  const a12 = (h % 12) / 12, a13 = idx13(h) / 13;
  const order = h === 12 ? 0 : h, d = 0.035;                     // the push travels round the dial
  const local = clamp((m - (order >= 3 ? (order - 3) * d : 0)) / (1 - 9 * d));
  return lerp(a12, a13, m <= 0 ? 0 : m >= 1 ? 1 : easeOutBack(local, 1.4));
}
const BIS12 = 2.5 / 12, BIS13 = 3 / 13;
function hand(ctx, cx, cy, ang, len, w, color, tail = 0.12) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang * TAU);
  ctx.fillStyle = color;
  ctx.fillRect(-w / 2, -len, w, len * (1 + tail));
  ctx.restore();
}
/**
 * o: {m, bis (0..1 scale of the 2bis number), hA, mA, sA (hand angles in turns, null to hide), face, ring, color,
 *     nums (bool), numSize (fraction of R), ticks (bool), lw (ring width, fraction of R), bisColor}
 */
function dial(ctx, cx, cy, R, o = {}) {
  const m = o.m ?? 1, bis = o.bis ?? m, color = o.color || PLATE, numR = R * (o.numR || 0.69);
  if (o.face) { ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = o.face; ctx.fill(); }
  if (o.ring !== false) {
    ctx.beginPath(); ctx.arc(cx, cy, R * (1 - (o.lw || 0.025) / 2), 0, TAU);
    ctx.lineWidth = R * (o.lw || 0.025); ctx.strokeStyle = o.ring || color; ctx.stroke();
  }
  const tick = (ang, c, s = 1) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang * TAU); ctx.fillStyle = c;
    const w = R * 0.024 * s, l = R * 0.075 * s; ctx.fillRect(-w / 2, -R * 0.945, w, l); ctx.restore();
  };
  if (o.ticks !== false) {
    NUMS.forEach((h) => tick(numAngle(h, m), color));
    if (bis > 0) tick(lerp(BIS12, BIS13, clamp(m)), o.bisColor || SODIUM, bis);
  }
  if (o.nums !== false) {
    const size = R * (o.numSize || 0.19);
    NUMS.forEach((h) => {
      const a = numAngle(h, m) * TAU;
      text(ctx, String(h), cx + Math.sin(a) * numR, cy - Math.cos(a) * numR + size * 0.36, { size, weight: 800, color, align: 'center' });
    });
    if (bis > 0) {
      const a = lerp(BIS12, BIS13, clamp(m)) * TAU, x = cx + Math.sin(a) * numR, y = cy - Math.cos(a) * numR;
      ctx.save(); ctx.translate(x, y); ctx.scale(bis, bis);
      wordmark(ctx, 0, size * 0.36, size, { align: 'center', two: o.bisColor || SODIUM, bis: o.bisColor || SODIUM, weight: 800 });
      ctx.restore();
    }
  }
  if (o.hA != null) hand(ctx, cx, cy, o.hA, R * 0.5, R * 0.075, o.handColor || color, 0.16);
  if (o.mA != null) hand(ctx, cx, cy, o.mA, R * 0.84, R * 0.045, o.handColor || color, 0.16);
  if (o.sA != null) hand(ctx, cx, cy, o.sA, R * 0.9, R * 0.014, o.secColor || color, 0.24);
  if (o.hA != null || o.mA != null) { ctx.beginPath(); ctx.arc(cx, cy, R * 0.055, 0, TAU); ctx.fillStyle = o.handColor || color; ctx.fill(); }
}

// --- the enamel plate -----------------------------------------------------------------------------------------
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
/** A house-number plate: enamel blue, a white rule inset, two screws. label like '14', or '2' with bis. */
function plate(ctx, x, y, w, h, label, o = {}) {
  const r = h * 0.16;
  rrect(ctx, x, y, w, h, r); ctx.fillStyle = o.field || ENAMEL; ctx.fill();
  const i = h * 0.07; rrect(ctx, x + i, y + i, w - 2 * i, h - 2 * i, r * 0.6);
  ctx.lineWidth = h * 0.028; ctx.strokeStyle = o.rule || PLATE; ctx.stroke();
  [x + h * 0.2, x + w - h * 0.2].forEach((sx) => { ctx.beginPath(); ctx.arc(sx, y + h / 2, h * 0.035, 0, TAU); ctx.fillStyle = alpha(PLATE, 0.55); ctx.fill(); });
  const size = h * 0.66, base = y + h / 2 + size * 0.35;
  if (o.bis) wordmark(ctx, x + w / 2, base, size, { align: 'center', twoText: label, two: PLATE, bis: SODIUM, weight: 800 });
  else text(ctx, label, x + w / 2, base, { size, weight: 800, color: PLATE, align: 'center' });
}

// --- the city at night ----------------------------------------------------------------------------------------
/** A skyline: buildings with a grid of windows, and a clock tower in the middle. Deterministic. */
function makeCity(W, ground, seed = 1, o = {}) {
  const out = []; let x = -20, k = 0;
  const towerX = o.towerX ?? W / 2, towerW = o.towerW ?? 150;
  while (x < W + 20) {
    const w = 90 + rnd(k, 1, seed) * 170, h = 160 + rnd(k, 2, seed) * (o.tall || 360);
    if (Math.abs(x + w / 2 - towerX) < towerW * 0.5 + w / 2 + 10 && o.tower !== false) { x = towerX + towerW / 2 + 12; k++; continue; }
    const cols = Math.max(2, Math.floor((w - 24) / 26)), rows = Math.max(3, Math.floor((h - 40) / 34));
    out.push({ x, w, h, cols, rows, k, roof: rnd(k, 3, seed) < 0.3 ? 'step' : 'flat' });
    x += w + 6 + rnd(k, 4, seed) * 12; k++;
  }
  return { b: out, ground, towerX, towerW, seed };
}
/** lit(b, i, j) returns 0..1 for each window: how orange it is. */
function drawCity(ctx, city, lit, o = {}) {
  const g = city.ground;
  for (const b of city.b) {
    ctx.fillStyle = o.body || DEEP;
    ctx.fillRect(b.x, g - b.h, b.w, b.h + 2);
    if (b.roof === 'step') ctx.fillRect(b.x + b.w * 0.25, g - b.h - 26, b.w * 0.5, 28);
    const ww = 12, wh = 18, sx = (b.w - b.cols * 26) / 2 + 7;
    for (let i = 0; i < b.cols; i++) for (let j = 0; j < b.rows; j++) {
      if (rnd(b.k * 97 + i, j, city.seed + 9) < 0.18) continue;   // some walls have no window
      const v = lit ? lit(b, i, j) : 0;
      ctx.fillStyle = v > 0 ? mix(o.window || WINDOW, SODIUM, v) : (o.window || WINDOW);
      ctx.fillRect(b.x + sx + i * 26, g - b.h + 22 + j * 34, ww, wh);
    }
  }
}

// --- the minute-hand wipe -------------------------------------------------------------------------------------
/** Draws `a`, then `b` inside a sector that sweeps clockwise from 12 by p (0..1), with the hand along its edge. */
function wipe(ctx, W, H, p, a, b, o = {}) {
  const cx = o.cx ?? W / 2, cy = o.cy ?? H / 2, R = Math.hypot(W, H);
  if (p <= 0) { a(); return; }
  if (p >= 1) { b(); return; }
  a();
  const a0 = -Math.PI / 2, a1 = a0 + p * TAU;
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a0, a1); ctx.closePath(); ctx.clip(); b(); ctx.restore();
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(p * TAU);
  ctx.fillStyle = o.hand || PLATE; ctx.fillRect(-(o.w || 10) / 2, -R, o.w || 10, R + 40);
  ctx.beginPath(); ctx.arc(0, 0, (o.w || 10) * 2.2, 0, TAU); ctx.fill();
  ctx.restore();
}

/** Small mono-ish stamp, like a timetable cell: "02:14" white with "bis" orange after it. */
function stamp(ctx, x, y, size, time, bis = true, o = {}) {
  const w = text(ctx, time, x, y, { size, weight: 800, color: o.color || PLATE, ls: 0.02, align: 'left' });
  if (bis) text(ctx, 'bis', x + w + size * 0.06, y, { size: size * 0.62, weight: 800, color: SODIUM, ls: 0.02 });
  return w;
}

function stars(ctx, W, H, n, seed, a = 0.5) {
  for (let k = 0; k < n; k++) {
    const x = rnd(k, 1, seed) * W, y = rnd(k, 2, seed) * H, r = 1 + rnd(k, 3, seed) * 2.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = alpha(PLATE, a * (0.35 + 0.65 * rnd(k, 4, seed))); ctx.fill();
  }
}
