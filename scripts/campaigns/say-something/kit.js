// kit.js: Tall Talk's look, shared by every film, loop and still of the campaign (the direction file, on the page).
// Flat 2D. Words are platforms: CAPS are stone (Anybody 900, expanded, with a slab under them), lowercase is wood
// (Anybody 700, normal width, no slab). The caret, a white I-beam, is the hero: the only one who never talks.
// Altitude is the time of night: the sky is night at the bottom and morning at the top, in flat bands.
// Every function here is pure: same inputs, same pixels.

export const INK = '#120f2e';          // every outline, and the night itself
export const NIGHT = '#120f2e';
export const CARET = '#ffffff';
export const CHAT = ['#ff4d6d', '#ff9e2c', '#ffd23f', '#3ddc97', '#2ec4ff', '#8f7bff', '#ff7ac8']; // one per sender
export const SKY = ['#120f2e', '#1a1646', '#251c5e', '#362274', '#4f2786', '#702c90', '#962f91', '#bd3b8b', '#e0527f',
  '#f86f70', '#ff9361', '#ffb85a', '#ffd979', '#ffefbd'];
export const BAND = 760;               // altitude per sky band, in px at zoom 1
export const TAU = Math.PI * 2;

// --- numbers ---------------------------------------------------------------------------------------------------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ramp = (t, a, b) => clamp((t - a) / (b - a));
export const lerp = (a, b, x) => a + (b - a) * x;
export const easeOutBack = (x, s = 1.70158) => { x = clamp(x) - 1; return 1 + (s + 1) * x * x * x + s * x * x; };
export const easeInBack = (x, s = 1.70158) => { x = clamp(x); return (s + 1) * x * x * x - s * x * x; };
export const easeInCubic = (x) => clamp(x) ** 3;
export const easeOutCubic = (x) => 1 - (1 - clamp(x)) ** 3;
export const easeInOutCubic = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
export const easeInOutSine = (x) => -(Math.cos(Math.PI * clamp(x)) - 1) / 2;
export const easeInQuad = (x) => clamp(x) ** 2;
export const easeOutQuad = (x) => 1 - (1 - clamp(x)) ** 2;
/** A damped spring that starts at 1 and settles at 0: squash and stretch after a landing. */
export const spring = (dt, f = 26, d = 11) => (dt < 0 ? 0 : Math.exp(-dt * d) * Math.cos(dt * f));
export const bump = (x) => (x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x));

function pcg(v) {
  const s = (Math.imul(v >>> 0, 747796405) + 2891336453) >>> 0;
  const w = Math.imul(((s >>> ((s >>> 28) + 4)) ^ s) >>> 0, 277803737) >>> 0;
  return ((w >>> 22) ^ w) >>> 0;
}
/** Deterministic noise in [0, 1). */
export const rnd = (a, b = 0, c = 0) => pcg(pcg(pcg(a * 7919 + 13) + b * 104729) + c) / 4294967296;

export function mix(c1, c2, x) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const ch = (s) => Math.round(lerp((a >> s) & 255, (b >> s) & 255, clamp(x)));
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('');
}

/** The sky's colour at an altitude: flat bands, night to morning. */
export const skyAt = (alt, band = BAND) => SKY[clamp(Math.floor(alt / band), 0, SKY.length - 1)];
/** 0 at night, 1 in the morning: how much the stars have faded. */
export const dawn = (alt) => clamp(alt / (BAND * (SKY.length - 1)));

// --- type ----------------------------------------------------------------------------------------------------
export const STYLES = {
  wood: { weight: 700, stretch: 'normal', family: 'Anybody' },          // lowercase: light, bumpy
  stone: { weight: 900, stretch: 'expanded', family: 'Anybody' },       // CAPS: heavy, flat
  tall: { weight: 900, stretch: 'ultra-condensed', family: 'Anybody' }, // the title: TALL is set tall
  wide: { weight: 900, stretch: 'extra-expanded', family: 'Anybody' },  // the title: TALK is set heavy
  text: { weight: 600, stretch: 'normal', family: 'Atkinson' },
  textBold: { weight: 800, stretch: 'normal', family: 'Atkinson' },
  mono: { weight: 400, stretch: 'normal', family: 'JetBrains Mono' },
};
export const styleOf = (text) => (text === text.toUpperCase() && /[A-Z]/.test(text) ? 'stone' : 'wood');

export function setFont(ctx, size, style) {
  const s = STYLES[style];
  ctx.font = `${s.weight} ${size}px "${s.family}"`;
  ctx.fontStretch = s.stretch;
  ctx.letterSpacing = style === 'tall' ? `${size * 0.01}px` : '0px';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
}

const MEASURES = new Map();
/** A word's box: width, and how far its ink rises above and drops below the baseline. */
export function measure(ctx, text, size, style = styleOf(text)) {
  const key = `${text}|${size}|${style}`;
  if (MEASURES.has(key)) return MEASURES.get(key);
  setFont(ctx, size, style);
  const m = ctx.measureText(text);
  const r = { w: m.actualBoundingBoxRight + m.actualBoundingBoxLeft, left: m.actualBoundingBoxLeft, adv: m.width,
    asc: m.actualBoundingBoxAscent, desc: Math.max(0, m.actualBoundingBoxDescent), size, style };
  MEASURES.set(key, r);
  return r;
}

/**
 * One word, as an object in the world. (x, y) is the middle of its bottom edge on screen (the descenders included),
 * so a word stands where it lands. o: {size, color, style, sx, sy, rot, alpha, slab, outline, letters(i) => {dx, dy, rot, a}}
 */
export function word(ctx, text, x, y, o = {}) {
  const size = o.size ?? 100, style = o.style ?? styleOf(text), color = o.color ?? CHAT[0];
  const m = measure(ctx, text, size, style);
  const slab = o.slab ?? (style === 'stone' || style === 'wide' ? size * 0.1 : style === 'tall' ? size * 0.05 : 0);
  const line = o.outline ?? size * 0.11;
  ctx.save();
  ctx.globalAlpha *= o.alpha ?? 1;
  ctx.translate(x, y);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.sx ?? 1, o.sy ?? 1);
  setFont(ctx, size, style);
  ctx.lineJoin = 'round';
  ctx.lineWidth = line;
  ctx.strokeStyle = o.ink ?? INK;
  const bx = -m.w / 2 + m.left, by = -m.desc - slab;      // baseline origin, so the box sits on (0, 0)
  const each = (fn) => {
    if (!o.letters) { fn(text, bx, by, 0); return; }
    [...text].forEach((ch, i) => {
      const pen = bx + ctx.measureText(text.slice(0, i)).width, adv = ctx.measureText(ch).width;
      const L = o.letters(i, ch);
      if (L.a === 0) return;
      const mx = pen + adv / 2, my = by - m.asc / 2;
      ctx.save();
      ctx.translate(mx + (L.dx || 0), my + (L.dy || 0));
      ctx.rotate(L.rot || 0);
      ctx.scale(L.s ?? 1, L.s ?? 1);
      ctx.translate(-mx, -my);
      fn(ch, pen, by, i);
      ctx.restore();
    });
  };
  if (slab) {
    const shade = o.shade ?? mix(color, INK, 0.5);
    each((s, px, py) => { ctx.strokeText(s, px, py + slab); });
    ctx.fillStyle = shade;
    each((s, px, py) => { ctx.fillText(s, px, py + slab); });
  }
  each((s, px, py) => ctx.strokeText(s, px, py));
  ctx.fillStyle = color;
  each((s, px, py) => ctx.fillText(s, px, py));
  if (o.shine !== false && style !== 'text') {            // one flat highlight band across the top of the letters
    ctx.save();
    ctx.beginPath();
    ctx.rect(-m.w, by - m.asc - line, m.w * 2, m.asc * 0.3 + line);
    ctx.clip();
    ctx.fillStyle = mix(color, '#ffffff', 0.38);
    each((s, px, py) => ctx.fillText(s, px, py));
    ctx.restore();
  }
  ctx.restore();
  return m;
}
/** The full height of a word's box (ink plus slab), at scale 1. */
export function wordHeight(ctx, text, size, style = styleOf(text)) {
  const m = measure(ctx, text, size, style);
  const slab = style === 'stone' || style === 'wide' ? size * 0.1 : style === 'tall' ? size * 0.05 : 0;
  return m.asc + m.desc + slab;
}

// --- the caret -------------------------------------------------------------------------------------------------
/**
 * The hero: a white I-beam. (x, y) is between its feet. o: {h, sx, sy, rot, on (false: blinked off), color, ink, look}
 * The bars are its hat and its feet; it has no face. It squashes, stretches, leans, and blinks like a cursor.
 */
export function caret(ctx, x, y, o = {}) {
  if (o.on === false) return;
  const h = o.h ?? 110, s = h * 0.17, b = h * 0.56, th = h * 0.13, r = th * 0.5;
  ctx.save();
  ctx.globalAlpha *= o.alpha ?? 1;
  ctx.translate(x, y);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.sx ?? 1, o.sy ?? 1);
  const parts = [[-s / 2, -h, s, h], [-b / 2, -th, b, th], [-b / 2, -h, b, th]];
  ctx.lineJoin = 'round';
  ctx.lineWidth = o.line ?? h * 0.1;
  ctx.strokeStyle = o.ink ?? INK;
  for (const p of parts) { ctx.beginPath(); ctx.roundRect(...p, r); ctx.stroke(); }
  ctx.fillStyle = o.color ?? CARET;
  for (const p of parts) { ctx.beginPath(); ctx.roundRect(...p, r); ctx.fill(); }
  ctx.restore();
}
/** A cursor's blink: on for a beat, off for a beat. */
export const blinkOn = (t, beat = 0.5, phase = 0) => Math.floor((t + phase) / beat) % 2 === 0;

// --- the world around ------------------------------------------------------------------------------------------
/** Fills the screen with the sky for a camera: cy is the altitude at the middle of the screen, z the zoom. */
export function sky(ctx, W, H, cy, z = 1, band = BAND) {
  const top = cy + H / 2 / z, bot = cy - H / 2 / z;
  for (let k = Math.floor(bot / band); k <= Math.floor(top / band); k++) {
    const a0 = Math.max(bot, k * band), a1 = Math.min(top, (k + 1) * band);
    const y0 = H / 2 - (a1 - cy) * z, y1 = H / 2 - (a0 - cy) * z;
    ctx.fillStyle = SKY[clamp(k, 0, SKY.length - 1)];
    ctx.fillRect(0, Math.floor(y0), W, Math.ceil(y1 - y0) + 1);
  }
}

/** Four-pointed sparkles fixed in the sky (parallax p), fading as morning comes. */
export function stars(ctx, W, H, cy, t, z = 1, p = 0.25, n = 90) {
  for (let i = 0; i < n; i++) {
    const alt = rnd(i, 1) * BAND * 5.5;                    // stars live in the first bands
    const fade = 1 - ramp(alt + cy * (1 - p), BAND * 3, BAND * 6.5);
    if (fade <= 0) continue;
    const x = rnd(i, 2) * (W + 200) - 100;
    const y = H / 2 - (alt - cy * p) * z * 0.9;
    const yy = ((y % (H * 2.4)) + H * 2.4) % (H * 2.4) - H * 0.7;
    if (yy < -40 || yy > H + 40) continue;
    const tw = 0.55 + 0.45 * Math.sin(t * (1.5 + rnd(i, 3) * 2.5) + i);
    const r = (2.5 + rnd(i, 4) * 6) * tw * Math.max(0.5, z);
    ctx.fillStyle = i % 7 === 0 ? '#ffd979' : '#ffffff';
    ctx.globalAlpha = fade * (0.5 + 0.5 * tw);
    ctx.beginPath();
    ctx.moveTo(x, yy - r * 2); ctx.quadraticCurveTo(x, yy, x + r * 2, yy); ctx.quadraticCurveTo(x, yy, x, yy + r * 2);
    ctx.quadraticCurveTo(x, yy, x - r * 2, yy); ctx.quadraticCurveTo(x, yy, x, yy - r * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** The far towers: other people's streams, stacks of blank word-bricks on the horizon (parallax p). */
export function farTowers(ctx, W, H, cy, t, z = 1, o = {}) {
  const p = o.p ?? 0.18, seed = o.seed ?? 5, n = o.n ?? 9, tint = o.tint ?? 0.16, base = o.base ?? -380;
  const groundY = H / 2 - (base - cy * p) * z * (o.zf ?? 0.6);
  for (let i = 0; i < n; i++) {
    const cx = (i + 0.5) / n * W * 1.25 - W * 0.12 + (rnd(seed, i, 1) - 0.5) * W * 0.08;
    if (o.clear && Math.abs(cx - o.clear[0]) < o.clear[1]) continue;
    const bricks = 6 + Math.floor(rnd(seed, i, 2) * (o.tall ?? 26));
    let y = groundY;
    for (let k = 0; k < bricks; k++) {
      const bw = (60 + rnd(seed, i * 50 + k, 3) * 120) * (o.scale ?? 1) * Math.max(0.6, z);
      const bh = (22 + rnd(seed, i * 50 + k, 4) * 20) * (o.scale ?? 1) * Math.max(0.6, z);
      const dx = (rnd(seed, i * 50 + k, 5) - 0.5) * bw * 0.6;
      const base = o.colorAt ? o.colorAt(y - bh / 2) : skyAt(cy + (H / 2 - y) / z);
      ctx.fillStyle = mix(base, o.toward ?? '#ffffff', tint);
      if (y - bh < H + 10 && y > -10) { ctx.beginPath(); ctx.roundRect(cx + dx - bw / 2, y - bh, bw, bh, bh * 0.35); ctx.fill(); }
      // a lit window now and then: someone is typing over there
      if (o.lit && rnd(seed, i * 50 + k, 6) < 0.3) {
        const on = Math.sin(t * 2.2 + i * 1.7 + k) > 0.2;
        if (on) { ctx.fillStyle = CHAT[(i + k) % CHAT.length]; ctx.globalAlpha = o.litAlpha ?? 0.5; ctx.beginPath(); ctx.roundRect(cx + dx - bw * 0.3, y - bh * 0.7, bw * 0.6 * rnd(seed, k, 7), bh * 0.4, bh * 0.2); ctx.fill(); ctx.globalAlpha = 1; }
      }
      y -= bh + 4 * Math.max(0.6, z);
    }
  }
}

/** The sun, at an altitude, with flat rings. */
export function sun(ctx, x, y, r, t = 0) {
  const rings = ['#fff6d8', '#ffe7a6', '#ffd56f'];
  for (let k = 2; k >= 0; k--) {
    ctx.fillStyle = rings[k];
    ctx.globalAlpha = k ? 0.35 : 1;
    ctx.beginPath(); ctx.arc(x, y, r * (1 + k * 0.28 + 0.02 * Math.sin(t * 2 + k)), 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** A landing puff: flat circles rolling out along the ground for 0.4 s. */
export function puff(ctx, x, y, dt, w = 120, color = '#ffffff', n = 6, seed = 1) {
  if (dt < 0 || dt > 0.45) return;
  const u = dt / 0.45;
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, k = Math.floor(i / 2);
    const dist = w * 0.5 + easeOutCubic(u) * (40 + k * 30 + rnd(seed, i) * 30);
    const r = (10 + rnd(seed, i, 2) * 10) * bump(Math.min(1, u * 1.1 + 0.05)) * (1 - k * 0.15);
    if (r <= 0) continue;
    ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.arc(x + side * dist, y - r * 0.7 - k * 6 * u, r, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Impact lines: short strokes thrown out sideways from a heavy landing. */
export function impact(ctx, x, y, dt, w, color = '#ffffff') {
  if (dt < 0 || dt > 0.3) return;
  const u = dt / 0.3;
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 8 * (1 - u);
  for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
    const a = (-0.35 - k * 0.35), r0 = w / 2 + 20 + 120 * easeOutCubic(u), r1 = r0 + 40 * (1 - u);
    ctx.beginPath();
    ctx.moveTo(x + side * Math.cos(a) * r0, y + Math.sin(a) * r0 * 0.6);
    ctx.lineTo(x + side * Math.cos(a) * r1, y + Math.sin(a) * r1 * 0.6);
    ctx.stroke();
  }
}

/** Speed lines above something falling fast. */
export function speed(ctx, x, y, w, v, color = '#ffffff') {
  if (v < 0.15) return;
  ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.globalAlpha = Math.min(0.8, v);
  for (let k = 0; k < 3; k++) {
    const dx = (k - 1) * w * 0.3, len = 60 + 160 * v * (k === 1 ? 1 : 0.6);
    ctx.beginPath(); ctx.moveTo(x + dx, y - 30); ctx.lineTo(x + dx, y - 30 - len); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/** The night rising from below: everything under its wavy edge has scrolled away. y is the edge on screen. */
export function tide(ctx, W, H, y, t) {
  if (y > H + 40) return;
  ctx.fillStyle = mix(INK, '#2a2370', 0.5);
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 24) ctx.lineTo(x, y - 18 - 14 * Math.sin(x * 0.006 + t * 3.1) - 8 * Math.sin(x * 0.017 - t * 4.3));
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 24) ctx.lineTo(x, y + 6 - 12 * Math.sin(x * 0.008 - t * 2.4 + 1) - 6 * Math.sin(x * 0.021 + t * 3.7));
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  // what the night takes, going: little squares sinking under the edge
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 40; i++) {
    const x = rnd(i, 9) * W, life = (t * (0.5 + rnd(i, 10)) + rnd(i, 11)) % 1;
    const s = 10 * (1 - life);
    ctx.globalAlpha = 0.45 * (1 - life);
    ctx.fillRect(x, y + 20 + life * 120, s, s);
  }
  ctx.globalAlpha = 1;
}

/** The chat box: the floor every stream starts on. text typed so far; the placeholder shows when it's empty. */
export function inputBox(ctx, x, y, w, h, o = {}) {
  ctx.save();
  ctx.lineWidth = o.line ?? 5;
  ctx.fillStyle = o.fill ?? '#221d4f';
  ctx.strokeStyle = o.stroke ?? '#4c4492';
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  const fs = o.fontSize ?? h * 0.4;
  setFont(ctx, fs, 'text');
  ctx.textBaseline = 'middle';
  const tx = x - w / 2 + h * 0.55;
  if (o.text) { ctx.fillStyle = '#ffffff'; ctx.fillText(o.text, tx, y + 2); }
  else if (o.placeholder) { ctx.fillStyle = o.phColor ?? '#8a84c4'; ctx.fillText(o.placeholder, tx + (o.phOffset ?? 0), y + 2); }
  ctx.restore();
  return { tx, textW: o.text ? (setFont(ctx, fs, 'text'), ctx.measureText(o.text).width) : 0 };
}

/** The studio's mark: a snail whose shell is a speech bubble, typing forever. (x, y) is under its foot. */
export function snail(ctx, x, y, s = 1, t = 0, o = {}) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const ink = o.ink ?? INK, body = o.body ?? '#ffd23f', shell = o.shell ?? '#ffffff';
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = ink;
  // the foot, with its two stalks
  const foot = () => { ctx.beginPath(); ctx.roundRect(-70, -34, 150, 34, 17); };
  ctx.beginPath(); ctx.moveTo(56, -30); ctx.lineTo(64, -78); ctx.moveTo(72, -30); ctx.lineTo(90, -72); ctx.stroke();
  foot(); ctx.stroke(); ctx.fillStyle = body; foot(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(56, -30); ctx.lineTo(64, -78); ctx.moveTo(72, -30); ctx.lineTo(90, -72);
  ctx.lineWidth = 9; ctx.stroke();
  ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(64, -80, 7, 0, TAU); ctx.arc(90, -74, 7, 0, TAU); ctx.fill();
  // the shell: a speech bubble, its tail on the foot
  const bubble = () => {
    ctx.beginPath();
    ctx.roundRect(-76, -150, 128, 100, 44);
    ctx.moveTo(-50, -60); ctx.lineTo(-62, -26); ctx.lineTo(-20, -56);
  };
  ctx.lineWidth = 9; bubble(); ctx.stroke(); ctx.fillStyle = shell; bubble(); ctx.fill();
  // typing… forever, slowly
  for (let k = 0; k < 3; k++) {
    const up = bump(((t * 0.8 - k * 0.18) % 1 + 1) % 1 * 1.6);
    ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(-44 + k * 32, -100 - up * 9, 10, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

/** What a chat says while someone climbs. Reactions to the climb, never to the game (the direction file). */
export const CHATTER = ['hi', 'hey', 'hello', 'yo', 'LEFT', 'jump', 'GO GO', 'lol', 'JUMP', 'up', 'wait', 'nice', 'NO',
  'go left', 'hii', 'UP', 'omg', 'almost', 'WOW', 'climb', 'again', 'yes', 'YES', 'so close', 'keep going', 'right',
  'oh no', 'hold on', 'AAAA', 'okay', 'hi chat', 'lets go', 'one more', 'higher', 'UP UP', 'careful', 'RIGHT', 'o/',
  'hiii', 'ok ok', 'nooo', 'there', 'GO', 'woo', 'look', 'HERE', 'wait what', 'hop', 'easy', 'clutch', 'ayy', 'yay',
  'whoa', 'NICE', 'left!', 'up!', 'brb', 'back', 'ty', 'gl', 'hf', 'wb', 'ez', 'pog?', 'hehe', 'oops', 'sorry', 'mine',
  'YOLO', 'trust', 'big jump', 'tiny jump', 'now', 'NOW', 'faster', 'hmm', 'ok', 'k', 'cozy', 'morning', 'night',
  'go on', 'you got it', 'breathe', 'step', 'climb on', 'HOLD', 'yep', 'nope', 'hi mom', 'early', 'late', 'here!'];
