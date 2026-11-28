// engine.js: what every piece shares. It reads the direction file and turns it into numbers: the palette, the beat,
// the type. Nothing here holds a colour, a font or a tempo of its own: change direction.yaml and every piece follows.
// Flat 2D only (the file says so): solid fills, no gradients, no shadows, no blur.
let D, WORDS, RAW, OWNER;          // the direction, the words pass, the file's lines and the key each line belongs to
let P, A, BEAT, BPM, TYPE;         // paper, ink; accents A[0..3]; seconds per beat; type
const METRICS = {};                // what the pieces measured, for the critic (check.py)
const TAU = Math.PI * 2;

// --- deterministic randomness (the same roll plays the same way every time) ----------------------------------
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
const spring = (dt, f = 26, d = 11) => (dt < 0 ? 0 : Math.exp(-dt * d) * Math.cos(dt * f));
const bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x));
/** A pop on a beat: 0 before, overshoots, settles to 1. */
const pop = (t, at, dur) => (t < at ? 0 : easeOutBack((t - at) / (dur ?? BEAT * 0.9), 2.2));

// --- the file, read ---------------------------------------------------------------------------------------------
const WEIGHTS = { thin: 100, extralight: 200, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };
const STRETCH = ['ultra-condensed', 'extra-condensed', 'condensed', 'semi-condensed', 'normal', 'semi-expanded', 'expanded', 'extra-expanded', 'ultra-expanded'];
function readFace(spec) {
  const parts = String(spec).split(',').map((s) => s.trim().toLowerCase());
  const family = String(spec).split(',')[0].trim();
  const face = { family, weight: 400, stretch: 'normal', style: 'normal' };
  for (const p of parts.slice(1)) {
    if (p in WEIGHTS) face.weight = WEIGHTS[p];
    else if (STRETCH.includes(p)) face.stretch = p;
    else if (p === 'italic') face.style = 'italic';
  }
  return face;
}

async function load(q) {
  const get = async (f) => (await fetch(f)).text();
  const d = readYaml(await get(q.get('d') || 'direction.yaml'));
  const w = readYaml(await get(q.get('w') || 'words.yaml'));
  D = d.data; RAW = d.lines; OWNER = d.owner; WORDS = w.data;
  const pal = Object.values(D.palette);
  P = { paper: pal[0], ink: pal[1] };
  A = pal.slice(2);
  BPM = Number(/(\d+(?:\.\d+)?)\s*bpm/i.exec(D.motion)[1]);
  BEAT = 60 / BPM;
  TYPE = { display: readFace(D.type.display), voice: readFace(D.type.voice), code: readFace(D.type.code) };
  const faces = Object.values(TYPE).map((f) => `${f.style} ${f.weight} ${f.stretch} 40px "${f.family}"`);
  await Promise.all([...faces, '500 40px "DM Mono"', '400 40px "DM Mono"', '400 40px "Anybody"', '900 40px "Anybody"'].map((f) => document.fonts.load(f, 'Aa')));
  await document.fonts.ready;
}

// --- type -----------------------------------------------------------------------------------------------------
/** face: 'display' | 'voice' | 'code'; o.stretch / o.weight override the file (the film morphs between them). */
function font(ctx, face, px, o = {}) {
  const f = TYPE[face];
  const stretch = o.stretch ?? f.stretch, weight = o.weight ?? f.weight;
  ctx.font = `${f.style} ${weight} ${stretch} ${px}px "${o.family ?? f.family}"`;
  ctx.fontStretch = stretch;
  ctx.fontKerning = 'normal';
  return f;
}
function text(ctx, s, x, y, face, px, color, o = {}) {
  font(ctx, face, px, o);
  ctx.fillStyle = color;
  ctx.textAlign = o.align || 'left';
  ctx.textBaseline = o.base || 'alphabetic';
  if (o.track) ctx.letterSpacing = `${o.track * px}px`; else ctx.letterSpacing = '0px';
  ctx.fillText(s, x, y);
  ctx.letterSpacing = '0px';
}
function measure(ctx, s, face, px, o = {}) {
  font(ctx, face, px, o);
  ctx.letterSpacing = o.track ? `${o.track * px}px` : '0px';
  const w = ctx.measureText(s).width;
  ctx.letterSpacing = '0px';
  return w;
}
/** Greedy word wrap at a size. */
function wrap(ctx, s, face, px, maxW, o = {}) {
  const words = s.split(/\s+/), lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (cur && measure(ctx, t, face, px, o) > maxW) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}
/** The largest size (down to min) at which s wraps into at most maxLines lines of maxW. */
function fit(ctx, s, face, maxW, maxPx, maxLines, minPx = 8, o = {}) {
  const step = Math.max(0.1, maxPx / 160);                // fine steps: a poster drawn 64 px wide must size like one drawn 1600
  for (let px = maxPx; px >= minPx; px -= step) {
    const lines = wrap(ctx, s, face, px, maxW, o);
    if (lines.length <= maxLines && lines.every((l) => measure(ctx, l, face, px, o) <= maxW)) return { px, lines };
  }
  return { px: minPx, lines: wrap(ctx, s, face, minPx, maxW, o) };
}
const CAP = { Anybody: 0.675, 'Instrument Serif': 0.72, 'DM Mono': 0.7 };
const cap = (face) => CAP[TYPE[face].family] ?? 0.7;

// --- shapes -----------------------------------------------------------------------------------------------------
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); }
function circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); }
function fillRR(ctx, x, y, w, h, r, c) { rr(ctx, x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); }
function fillCircle(ctx, x, y, r, c) { circle(ctx, x, y, r); ctx.fillStyle = c; ctx.fill(); }
function ellipse(ctx, x, y, rx, ry, c, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); ctx.fillStyle = c; ctx.fill(); }
function line(ctx, pts, w, c, cap = 'round') {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = cap; ctx.lineJoin = 'round'; ctx.stroke();
}
function with_(ctx, x, y, rot, sx, sy, fn) {
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (sx !== 1 || sy !== 1) ctx.scale(sx, sy); fn(); ctx.restore();
}
/** Sound: concentric arcs, the stroke widths of a loud room. */
function rings(ctx, x, y, r0, step, n, w, colors, a0 = 0, a1 = TAU, grow = 1) {
  for (let k = 0; k < n; k++) {
    const r = (r0 + k * step) * grow;
    if (r <= 0) continue;
    ctx.beginPath(); ctx.arc(x, y, r, a0, a1);
    ctx.lineWidth = w; ctx.strokeStyle = colors[k % colors.length]; ctx.lineCap = 'round'; ctx.stroke();
  }
}

// --- the instruments: flat, built from circles, bars and one curve each --------------------------------------
// Each draws centred on (0, 0) in a box about s tall, in its own palette c = {body, dark, light, hi}.
function tuba(ctx, s, c) {
  const u = s;
  const T = 0.105 * u;                                      // the tube's width
  ctx.save();
  // the big coil
  ctx.beginPath(); ctx.ellipse(-0.04 * u, 0.13 * u, 0.25 * u, 0.2 * u, 0, 0, TAU);
  ctx.lineWidth = T; ctx.strokeStyle = c.body; ctx.stroke();
  // the bow at the bottom and the bore up to the bell
  line(ctx, [[0.2 * u, -0.16 * u], [0.2 * u, 0.3 * u]], T, c.body, 'butt');
  ctx.beginPath(); ctx.arc(0.02 * u, 0.3 * u, 0.18 * u, 0, Math.PI); ctx.lineWidth = T; ctx.strokeStyle = c.body; ctx.lineCap = 'butt'; ctx.stroke();
  // the bell: a flare up to a wide rim
  ctx.beginPath();
  ctx.moveTo(0.2 * u - T / 2, -0.12 * u);
  ctx.bezierCurveTo(0.2 * u - T / 2, -0.32 * u, 0.02 * u, -0.42 * u, -0.06 * u, -0.5 * u);
  ctx.lineTo(0.5 * u, -0.5 * u);
  ctx.bezierCurveTo(0.38 * u, -0.42 * u, 0.2 * u + T / 2, -0.32 * u, 0.2 * u + T / 2, -0.12 * u);
  ctx.closePath(); ctx.fillStyle = c.body; ctx.fill();
  ellipse(ctx, 0.22 * u, -0.5 * u, 0.28 * u, 0.055 * u, c.body);
  ellipse(ctx, 0.22 * u, -0.497 * u, 0.235 * u, 0.036 * u, c.dark);       // the dark inside of the bell
  // a flat highlight down the bell
  ctx.beginPath();
  ctx.moveTo(0.2 * u + T * 0.18, -0.16 * u);
  ctx.bezierCurveTo(0.2 * u + T * 0.18, -0.33 * u, 0.3 * u, -0.42 * u, 0.4 * u, -0.47 * u);
  ctx.lineWidth = 0.02 * u; ctx.strokeStyle = c.hi; ctx.lineCap = 'round'; ctx.stroke();
  // three valves on the coil
  for (let k = 0; k < 3; k++) {
    const x = (-0.1 + k * 0.085) * u;
    fillRR(ctx, x - 0.028 * u, -0.1 * u, 0.056 * u, 0.25 * u, 0.012 * u, c.body);
    fillRR(ctx, x - 0.036 * u, -0.13 * u, 0.072 * u, 0.04 * u, 0.012 * u, c.dark);
    fillRR(ctx, x - 0.012 * u, -0.2 * u, 0.024 * u, 0.07 * u, 0.008 * u, c.dark);
    fillCircle(ctx, x, -0.205 * u, 0.026 * u, c.light);
    fillRR(ctx, x - 0.036 * u, 0.13 * u, 0.072 * u, 0.03 * u, 0.01 * u, c.dark);
  }
  // the lead pipe and the mouthpiece
  ctx.beginPath(); ctx.moveTo(-0.16 * u, 0.0); ctx.bezierCurveTo(-0.16 * u, -0.16 * u, -0.26 * u, -0.2 * u, -0.34 * u, -0.26 * u);
  ctx.lineWidth = T * 0.5; ctx.strokeStyle = c.body; ctx.lineCap = 'round'; ctx.stroke();
  with_(ctx, -0.35 * u, -0.27 * u, -0.6, 1, 1, () => {
    fillRR(ctx, -0.07 * u, -0.022 * u, 0.09 * u, 0.044 * u, 0.02 * u, c.dark);
    ellipse(ctx, -0.075 * u, 0, 0.022 * u, 0.05 * u, c.dark);
  });
  ctx.restore();
}

function drum(ctx, s, c, hit = 0) {
  const u = s, w = 0.5 * u, top = -0.08 * u, bot = 0.3 * u, ry = 0.12 * u;
  // sticks, crossed over the head
  for (const sgn of [-1, 1]) {
    with_(ctx, sgn * 0.1 * u, -0.34 * u - hit * 0.04 * u, sgn * (0.62 - hit * 0.12), 1, 1, () => {
      fillRR(ctx, -0.022 * u, -0.27 * u, 0.044 * u, 0.56 * u, 0.022 * u, c.light);
      fillCircle(ctx, 0, -0.27 * u, 0.034 * u, c.light);
    });
  }
  // the shell
  ctx.beginPath();
  ctx.moveTo(-w, top); ctx.lineTo(-w, bot); ctx.ellipse(0, bot, w, ry, 0, Math.PI, 0, true); ctx.lineTo(w, top); ctx.closePath();
  ctx.fillStyle = c.body; ctx.fill();
  // the zigzag lacing of a marching drum
  const zz = [];
  for (let k = 0; k <= 8; k++) {
    const x = -w + (k / 8) * 2 * w;
    const sag = Math.sqrt(Math.max(0, 1 - (x / w) ** 2)) * ry;
    zz.push([x, (k % 2 ? bot - 0.04 * u : top + 0.06 * u) + sag]);
  }
  line(ctx, zz, 0.028 * u, c.light);
  // hoops
  ctx.beginPath(); ctx.moveTo(-w - 0.01 * u, bot - 0.035 * u); ctx.lineTo(-w - 0.01 * u, bot); ctx.ellipse(0, bot, w + 0.01 * u, ry, 0, Math.PI, 0, true);
  ctx.lineTo(w + 0.01 * u, bot - 0.035 * u); ctx.ellipse(0, bot - 0.035 * u, w + 0.01 * u, ry, 0, 0, Math.PI, false); ctx.closePath(); ctx.fillStyle = c.dark; ctx.fill();
  ellipse(ctx, 0, top, w + 0.012 * u, ry + 0.012 * u, c.dark);
  ellipse(ctx, 0, top, w - 0.012 * u, ry - 0.016 * u, c.hi);              // the head
  ctx.beginPath(); ctx.ellipse(0, top + 0.035 * u, w + 0.012 * u, ry, 0, 0, Math.PI); ctx.lineWidth = 0.03 * u; ctx.strokeStyle = c.dark; ctx.stroke();
}

function flute(ctx, s, c) {
  // s is the length; the flute lies along x
  const u = s, h = 0.034 * u;
  fillRR(ctx, -0.5 * u, -h / 2, u, h, h / 2, c.body);
  fillRR(ctx, -0.5 * u, -h * 0.62, 0.035 * u, h * 1.24, h * 0.3, c.dark);             // crown
  fillRR(ctx, -0.25 * u, -h / 2, 0.012 * u, h, 2, c.dark);                             // joints
  fillRR(ctx, 0.31 * u, -h / 2, 0.012 * u, h, 2, c.dark);
  ellipse(ctx, -0.39 * u, -h * 0.1, 0.03 * u, h * 0.62, c.hi);                          // lip plate
  ellipse(ctx, -0.39 * u, -h * 0.1, 0.012 * u, h * 0.24, c.dark);
  line(ctx, [[-0.16 * u, -h * 0.78], [0.29 * u, -h * 0.78]], h * 0.22, c.light);       // key rod
  const keys = [-0.13, -0.08, -0.03, 0.03, 0.08, 0.13, 0.19, 0.24, 0.27, 0.38, 0.44];
  keys.forEach((x, k) => {
    const r = (k === 3 || k === 9 ? 0.6 : 0.5) * h;
    fillCircle(ctx, x * u, 0, r, c.light);
    if (k % 3 !== 2) fillCircle(ctx, x * u, 0, r * 0.42, c.dark);
  });
}

function trumpet(ctx, s, c) {
  const u = s, T = 0.045 * u;
  // the loop under the valves
  rr(ctx, -0.27 * u, -0.02 * u, 0.42 * u, 0.2 * u, 0.1 * u); ctx.lineWidth = T; ctx.strokeStyle = c.body; ctx.stroke();
  // the bell pipe and the flare
  line(ctx, [[-0.42 * u, -0.06 * u], [0.12 * u, -0.06 * u]], T, c.body, 'butt');
  ctx.beginPath();
  ctx.moveTo(0.1 * u, -0.06 * u - T / 2);
  ctx.bezierCurveTo(0.3 * u, -0.06 * u - T / 2, 0.42 * u, -0.1 * u, 0.5 * u, -0.22 * u);
  ctx.lineTo(0.5 * u, 0.1 * u);
  ctx.bezierCurveTo(0.42 * u, -0.02 * u, 0.3 * u, -0.06 * u + T / 2, 0.1 * u, -0.06 * u + T / 2);
  ctx.closePath(); ctx.fillStyle = c.body; ctx.fill();
  ellipse(ctx, 0.5 * u, -0.06 * u, 0.03 * u, 0.16 * u, c.body);
  ellipse(ctx, 0.505 * u, -0.06 * u, 0.016 * u, 0.13 * u, c.dark);
  for (let k = 0; k < 3; k++) {
    const x = (-0.12 + k * 0.075) * u;
    fillRR(ctx, x - 0.024 * u, -0.17 * u, 0.048 * u, 0.33 * u, 0.01 * u, c.body);
    fillRR(ctx, x - 0.03 * u, -0.19 * u, 0.06 * u, 0.035 * u, 0.01 * u, c.dark);
    fillRR(ctx, x - 0.01 * u, -0.25 * u, 0.02 * u, 0.06 * u, 0.006 * u, c.dark);
    fillCircle(ctx, x, -0.255 * u, 0.022 * u, c.light);
  }
  with_(ctx, -0.45 * u, -0.06 * u, 0, 1, 1, () => {
    fillRR(ctx, -0.05 * u, -0.014 * u, 0.06 * u, 0.028 * u, 0.012 * u, c.dark);
    ellipse(ctx, -0.05 * u, 0, 0.014 * u, 0.034 * u, c.dark);
  });
}
const INSTRUMENTS = { tuba, drum, flute, trumpet };

// --- the identity -----------------------------------------------------------------------------------------------
/** The knob: v from 0 (seven o'clock) to 1 (five o'clock). ticks: draw the scale around it. */
function knob(ctx, x, y, r, v, c, ticks = false, lit = null) {
  if (ticks) {
    for (let k = 0; k <= 10; k++) {
      const a = ((120 + 30 * k) * Math.PI) / 180, on = k / 10 <= v + 1e-6;
      const r0 = r * 1.22, r1 = r * (1.36 + k * 0.024);
      line(ctx, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], r * 0.085, on ? (lit || c.hot) : c.ring);
    }
  }
  fillCircle(ctx, x, y, r, c.knob);
  const a = ((120 + 300 * v) * Math.PI) / 180;
  line(ctx, [[x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3], [x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78]], r * 0.2, c.notch);
}
/** The wordmark: the name, its O a volume knob. Returns its width. h is the cap height. */
function wordmark(ctx, x, y, h, color, notch, v = 1, o = {}) {
  const name = (WORDS.name || 'Volume').toUpperCase();
  const px = h / cap('display');
  const i = name.indexOf('O');
  const a = name.slice(0, i), b = name.slice(i + 1);
  const gap = px * 0.03, R = h * 0.56;
  const wa = measure(ctx, a, 'display', px, o), wb = measure(ctx, b, 'display', px, o);
  const total = wa + gap + 2 * R + gap + wb;
  let x0 = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
  if (!o.measureOnly) {
    const t = { ...o, align: 'left' };
    text(ctx, a, x0, y, 'display', px, color, t);
    knob(ctx, x0 + wa + gap + R, y - h / 2, R, v, { knob: color, notch, ring: color, hot: color });
    text(ctx, b, x0 + wa + gap + 2 * R + gap, y, 'display', px, color, t);
  }
  return total;
}

/** Does the file ask every piece to lead with the sign? (example.rule, added in the morning read) */
const signLeads = () => /sign/i.test(String(D.example?.rule || ''));

/** The library sign: a plate with two screws. flip in [0, 1] turns it around (the back is the new side). */
function signPlate(ctx, x, y, w, rot, colors, flip = 1, o = {}) {
  const h = w * (o.ratio || 0.2), sx = Math.cos(Math.PI * (1 - flip));
  const back = sx < 0 ? 0 : 1;            // which side faces us
  const plate = back ? colors.plate : colors.oldPlate, ink = back ? colors.text : colors.oldText;
  const str = back ? (WORDS.line || '') : (WORDS.sign || '');
  with_(ctx, x, y, rot, Math.max(0.002, Math.abs(sx)), 1, () => {
    if (o.strings) {
      line(ctx, [[-w * 0.36, -h / 2], [-w * 0.3, -h / 2 - o.strings]], w * 0.006, colors.string);
      line(ctx, [[w * 0.36, -h / 2], [w * 0.3, -h / 2 - o.strings]], w * 0.006, colors.string);
    }
    fillRR(ctx, -w / 2, -h / 2, w, h, h * 0.14, plate);
    for (const sx2 of [-1, 1]) fillCircle(ctx, sx2 * (w / 2 - h * 0.17), 0, h * 0.045, ink);
    const f = fit(ctx, str, back ? 'display' : 'code', w - h * 0.9, h * 0.5, 1, 6, back ? {} : { weight: 500 });
    text(ctx, f.lines[0], 0, f.px * cap(back ? 'display' : 'code') / 2, back ? 'display' : 'code', f.px, ink, { align: 'center', ...(back ? {} : { weight: 500 }) });
  });
}

/** A library stamp, inked: flat colour, the paper showing through where the ink missed. */
function stamp(ctx, x, y, w, rot, color, lines, seed = 1) {
  const h = w * 0.46;
  const cv = new OffscreenCanvas(Math.ceil(w * 1.1), Math.ceil(h * 1.2));
  const g = cv.getContext('2d');
  g.translate(cv.width / 2, cv.height / 2);
  rr(g, -w / 2, -h / 2, w, h, h * 0.16); g.lineWidth = h * 0.07; g.strokeStyle = color; g.stroke();
  rr(g, -w / 2 + h * 0.11, -h / 2 + h * 0.11, w - h * 0.22, h - h * 0.22, h * 0.09); g.lineWidth = h * 0.025; g.stroke();
  text(g, lines[0], 0, -h * 0.02, 'display', h * 0.3, color, { align: 'center', stretch: 'expanded' });
  text(g, lines[1], 0, h * 0.27, 'code', h * 0.17, color, { align: 'center', weight: 500, track: 0.08 });
  // where the ink missed: speckles knocked out, the same every time
  g.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 260; k++) {
    const sx = (rnd(k, seed, 11) - 0.5) * w, sy = (rnd(k, seed, 12) - 0.5) * h, sr = 0.5 + rnd(k, seed, 13) ** 3 * h * 0.035;
    g.beginPath(); g.arc(sx, sy, sr, 0, TAU); g.fill();
  }
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.drawImage(cv, -cv.width / 2, -cv.height / 2);
  ctx.restore();
}

/** A strip of punched holes: the roll's rhythm, used as the identity's texture. Slots run along y. */
function holes(ctx, x, y, w, h, cols, color, seed = 3, unit = null) {
  const cw = w / cols, slot = unit || cw * 0.8;
  for (let c0 = 0; c0 < cols; c0++) {
    let yy = y + rnd(c0, seed, 1) * slot * 2;
    while (yy < y + h) {
      const len = slot * (0.6 + Math.floor(rnd(c0, Math.floor(yy), seed) * 4) * 0.9);
      const end = Math.min(y + h, yy + len);
      if (end - yy > slot * 0.4) fillRR(ctx, x + c0 * cw + (cw - slot * 0.62) / 2, yy, slot * 0.62, end - yy, slot * 0.31, color);
      yy = end + slot * (0.7 + Math.floor(rnd(c0, Math.floor(yy) + 9, seed) * 5) * 0.8);
    }
  }
}

// --- boot -------------------------------------------------------------------------------------------------------
const canvas = () => document.getElementById('c');
function surface(w, h, bg) {
  const cv = canvas(); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d'); // alpha on: grey anti-aliased text, never coloured sub-pixel fringes (the checks caught them)
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  return ctx;
}
async function boot() {
  const q = new URLSearchParams(location.search);
  await load(q);
  window.ready = true;
  if (q.get('piece')) renderStill(q.get('piece'), Object.fromEntries(q));
  else if (q.get('film')) renderFrame(q.get('film'), Number(q.get('t') || 0));
}
/** A still: draws it and returns a PNG data URL. */
function renderStill(name, opts = {}) {
  PIECES[name](opts);
  return canvas().toDataURL('image/png');
}
/** A film frame at time t (seconds). */
function renderFrame(name, t) {
  FILMS[name].draw(t);
  return canvas().toDataURL('image/png');
}
