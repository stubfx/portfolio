// One line around the world: the letter, the journey, the reply and the way back, as one stroke around a small
// planet. Built in "unrolled" coordinates (s along the ground, clockwise from the top; h above the ground), timed like
// a hand, then wrapped around a circle of radius R. Used by the film, the hero loop and the key visual.
import { C, TAU, clamp, lerp, smooth, rnd, mix, hand, spline, pace, inkAge, nibStroke, decimate } from './ink.js';

export const LETTER = 'I only had ink for one letter, so this one is yours.';
export const REPLY = 'so is mine.';
export const DAY = (30 * Math.PI) / 180;             // the middle of the day side (planet angle, clockwise from the top)

/** 1 on the night side, 0 by day, smooth across dusk and dawn. */
export const nightAt = (phi) => smooth((-Math.cos(phi - DAY) + 0.18) / 0.36);

// --- the motifs: control points [s, h, corner] -----------------------------------------------------------------------
const P = (s, h, c = 0, tag) => ({ x: s, y: h, corner: c, tag });

function rooftops(s, n, seed, decor, lit = false) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const w = 1.5 + 1.4 * rnd(k, seed, 1), H = 2.4 + 2.6 * rnd(k, seed, 2), type = Math.floor(rnd(k, seed, 3) * 5);
    out.push(P(s, 0, 1), P(s, H, 1));
    if (type === 0) { out.push(P(s + w / 2, H + w * 0.45, 1), P(s + w, H, 1)); }                          // a gable
    else if (type === 1) {                                                                               // a dome
      out.push(P(s + w * 0.12, H, 1)); for (let a = 0; a <= 8; a++) out.push(P(s + w / 2 - Math.cos((a / 8) * Math.PI) * w * 0.38, H + Math.sin((a / 8) * Math.PI) * w * 0.42));
      out.push(P(s + w * 0.88, H, 1), P(s + w, H, 1));
    } else if (type === 2) {                                                                             // a chimney, smoking
      out.push(P(s + w * 0.6, H, 1), P(s + w * 0.6, H + 0.7, 1), P(s + w * 0.78, H + 0.7, 1));
      const cx = s + w * 0.69, cy = H + 0.7;
      out.push(P(cx, cy + 0.3), P(cx + 0.25, cy + 0.65), P(cx - 0.05, cy + 0.95), P(cx - 0.15, cy + 0.7), P(cx + 0.1, cy + 0.55), P(cx + 0.35, cy + 1.0), P(cx + 0.55, cy + 1.25));
      out.push(P(cx + 0.35, cy + 1.0), P(cx + 0.1, cy + 0.55), P(cx - 0.15, cy + 0.7), P(cx - 0.05, cy + 0.95), P(cx + 0.25, cy + 0.65), P(cx, cy + 0.3));
      out.push(P(s + w * 0.78, H + 0.7, 1), P(s + w * 0.78, H, 1), P(s + w, H, 1));
    } else if (type === 3) {                                                                             // a bell tower
      out.push(P(s + w * 0.25, H, 1), P(s + w * 0.25, H + 1.6, 1), P(s + w * 0.5, H + 2.6, 1), P(s + w * 0.75, H + 1.6, 1), P(s + w * 0.75, H, 1), P(s + w, H, 1));
    } else { out.push(P(s + w, H, 1)); }                                                                // flat
    out.push(P(s + w, 0, 1));
    if (lit) for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) if (rnd(k * 7 + j, i, seed + 9) < 0.55)
      decor.push({ type: 'window', s: s + w * (0.25 + 0.4 * i), h: H * (0.25 + 0.22 * j), w: 0.32, hh: 0.42, at: s + w * 0.5 });
    s += w + 0.35 + 0.8 * rnd(k, seed, 4);
    if (k < n - 1) out.push(P(s, 0, 1));
  }
  return { pts: out, s };
}

function cypresses(s, decor) {
  const out = [P(s, 0)];
  const hill = (x) => 1.6 * Math.sin(clamp((x - s) / 9) * Math.PI);
  for (let k = 0; k < 4; k++) {
    const x = s + 1.8 + k * 1.8 + 0.4 * rnd(k, 5, 1), y = hill(x), H = 2.6 + 1.2 * rnd(k, 5, 2);
    out.push(P(x - 0.35, hill(x - 0.35)), P(x - 0.22, y + 0.1, 1), P(x - 0.28, y + H * 0.45), P(x, y + H, 1), P(x + 0.28, y + H * 0.45), P(x + 0.22, y + 0.1, 1), P(x + 0.4, hill(x + 0.4)));
  }
  out.push(P(s + 9, 0));
  return { pts: out, s: s + 9 };
}

function sea(s, len, decor, boatAt) {
  const out = [];
  let x = s;
  while (x < s + len - 1) {
    const a = 0.8 + 0.45 * rnd(Math.floor(x * 3), 7, 1), L = 2.1;
    out.push(P(x, 0), P(x + L * 0.42, a * 0.72), P(x + L * 0.7, a), P(x + L * 0.82, a * 0.55), P(x + L * 0.64, a * 0.45), P(x + L * 0.72, a * 0.78), P(x + L, 0.05));
    x += L;
    if (boatAt != null && Math.abs(x - boatAt) < 0.7) {
      // a boat: hull, mast, sail, back down the mast, the other end of the hull
      const b = 1.6;
      out.push(P(x + 0.2 * b, 0.15 * b), P(x + 0.4 * b, 0.5 * b, 1), P(x + 2.4 * b, 0.5 * b, 1), P(x + 2.1 * b, 0.12 * b, 1), P(x + 0.7 * b, 0.12 * b, 1), P(x + 1.4 * b, 0.5 * b, 1), P(x + 1.4 * b, 3.2 * b, 1), P(x + 2.5 * b, 0.9 * b, 1), P(x + 1.4 * b, 0.9 * b, 1), P(x + 1.4 * b, 0.5 * b, 1), P(x + 2.4 * b, 0.5 * b, 1), P(x + 2.8 * b, 0.1));
      x += 2.9 * b;
      boatAt = null;
    }
  }
  out.push(P(s + len, 0));
  return { pts: out, s: s + len };
}

function mountains(s, n, seed) {
  // clean peaks: up, a sharp summit, down; a smaller shoulder on some
  const out = [P(s, 0)];
  let x = s;
  for (let k = 0; k < n; k++) {
    const w = 3.2 + 1.8 * rnd(k, seed, 1), H = 3.2 + 3.2 * rnd(k, seed, 2), px = x + w * (0.42 + 0.16 * rnd(k, seed, 3));
    if (rnd(k, seed, 5) < 0.5) out.push(P(x + (px - x) * 0.45, H * 0.5, 1), P(x + (px - x) * 0.6, H * 0.42, 1));
    out.push(P(px, H, 1));
    out.push(P(px + (x + w - px) * 0.3, H * 0.62, 1), P(px + (x + w - px) * 0.42, H * 0.7, 1));
    x += w;
    out.push(P(x, k < n - 1 ? 0.6 + 0.6 * rnd(k, seed, 4) : 0, 1));
  }
  out.push(P(x + 0.6, 0));
  return { pts: out, s: x + 0.6 };
}

function towers(s, n, seed, decor) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const w = 1.3 + 1.1 * rnd(k, seed, 1), H = 4.5 + 4.5 * rnd(k, seed, 2), type = Math.floor(rnd(k, seed, 3) * 3);
    out.push(P(s, 0, 1), P(s, H, 1));
    if (type === 0) out.push(P(s + w * 0.2, H, 1), P(s + w * 0.2, H + 0.8, 1), P(s + w * 0.8, H + 0.8, 1), P(s + w * 0.8, H, 1), P(s + w, H, 1));
    else if (type === 1) out.push(P(s + w * 0.5, H, 1), P(s + w * 0.5, H + 1.8, 1), P(s + w * 0.5, H, 1), P(s + w, H, 1));
    else out.push(P(s + w, H + 0.9, 1));
    out.push(P(s + w, 0, 1));
    const rows = Math.floor(H / 0.85), cols = w > 1.9 ? 3 : 2;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (rnd(k * 31 + j, i, seed + 3) < 0.42)
      decor.push({ type: 'window', s: s + (w / cols) * (i + 0.5) - 0.13, h: 0.45 + j * 0.85, w: 0.26, hh: 0.36, at: s + w * 0.5 });
    s += w + 0.25 + 0.5 * rnd(k, seed, 4);
    if (k < n - 1) out.push(P(s, 0, 1));
  }
  return { pts: out, s };
}

function house(s, decor) {
  const w = 3.2, H = 2.2;
  decor.push({ type: 'window', s: s + 0.45, h: 1.0, w: 0.7, hh: 0.7, at: s + 1, big: true });
  return {
    pts: [P(s, 0, 1), P(s, H, 1), P(s + w / 2, H + 1.5, 1), P(s + w * 0.78, H + 0.42, 1), P(s + w * 0.78, H + 1.25, 1), P(s + w * 0.9, H + 1.25, 1), P(s + w * 0.9, H + 0.21, 1),
      P(s + w, H, 1), P(s + w, 0, 1), P(s + w * 0.82, 0, 1), P(s + w * 0.82, 1.45, 1), P(s + w * 0.52, 1.45, 1), P(s + w * 0.52, 0, 1), P(s + w + 0.6, 0)],
    s: s + w + 0.6,
  };
}

function bridge(s, n) {
  // a viaduct in one pass: piers and arches left to right, then up to the deck, along it and back (a retrace is invisible)
  const span = 3.2, a0 = s + 0.6, end = a0 + n * span, out = [P(s, 0), P(a0, 0, 1)];
  for (let k = 0; k < n; k++) {
    const a = a0 + k * span;
    out.push(P(a, 1.0, 1));
    for (let q = 1; q < 8; q++) out.push(P(a + (q / 8) * span, 1.0 + Math.sin((q / 8) * Math.PI) * 1.1));
    out.push(P(a + span, 1.0, 1), P(a + span, 0, 1));
  }
  out.push(P(end, 2.5, 1), P(a0 - 0.3, 2.5, 1), P(end + 0.3, 2.5, 1), P(end + 0.3, 0, 1), P(end + 1, 0));
  return { pts: out, s: end + 1 };
}

function pines(s, n, seed) {
  const out = [P(s, 0)];
  let x = s + 0.4;
  for (let k = 0; k < n; k++) {
    const H = 2.2 + 1.8 * rnd(k, seed, 1), w = H * 0.45;
    out.push(P(x, 0, 1), P(x, 0.4, 1), P(x - w / 2, 0.4, 1));
    for (let tier = 0; tier < 3; tier++) {
      const y0 = 0.4 + tier * (H - 0.4) / 3.2, y1 = y0 + (H - 0.4) / 2.6, wi = (w / 2) * (1 - tier * 0.25);
      out.push(P(x - wi * 0.45, y1 - (H - 0.4) / 6.5, 1), P(x - wi * 0.8, y1 - (H - 0.4) / 6.5, 1));
    }
    out.push(P(x, H, 1));
    for (let tier = 2; tier >= 0; tier--) {
      const y0 = 0.4 + tier * (H - 0.4) / 3.2, y1 = y0 + (H - 0.4) / 2.6, wi = (w / 2) * (1 - tier * 0.25);
      out.push(P(x + wi * 0.8, y1 - (H - 0.4) / 6.5, 1), P(x + wi * 0.45, y1 - (H - 0.4) / 6.5, 1));
    }
    out.push(P(x + w / 2, 0.4, 1), P(x, 0.4, 1), P(x, 0, 1));
    x += w + 0.4 + 0.6 * rnd(k, seed, 2);
    out.push(P(x - 0.2, 0));
  }
  return { pts: out, s: x };
}

function hills(s, len) {
  const out = [];
  for (let k = 0; k <= 12; k++) { const x = s + (k / 12) * len; out.push(P(x, 0.9 * Math.sin((k / 12) * Math.PI * 2) ** 2)); }
  return { pts: out, s: s + len };
}

// --- the whole line ----------------------------------------------------------------------------------------------------
/**
 * Builds the line: samples {s, h, t, part} (t in seconds of the film), decor {type, s, h, at(t)...}, and the parts' times.
 * times: when each part starts and ends; R: the planet's radius in x-heights.
 */
export function buildLine({ R = 30, times = {}, letter = LETTER, reply = REPLY } = {}) {
  const T = { touch: 2.8, letterEnd: 17.2, flourishEnd: 19.0, there: 33.0, reply: 34.5, replyEnd: 40.0, back: 48.0, ...times };
  const C2 = TAU * R;
  const decor = [];
  const parts = [];
  const add = (name, ctrl, t0, t1, step, opts = {}) => {
    const sp = spline(ctrl, step);
    pace(sp, { speed: 9, ...opts });
    const d = sp[sp.length - 1].t || 1;
    for (const p of sp) { p.t = t0 + (p.t / d) * (t1 - t0); p.part = name; }
    parts.push(sp);
    return sp;
  };
  // the letter, from the top of the world (s = 0) to the right
  const L = hand(letter);
  const lp = L.pts.map((p) => ({ ...p, x: p.x + 0.6 }));
  add('letter', lp, T.touch, T.letterEnd, 0.012);
  const e = lp[lp.length - 1];
  // the paraph: the line rises, loops, and lands on the ground running
  const fl = [P(e.x, e.y), P(e.x + 0.9, 0.9), P(e.x + 2.0, 2.6), P(e.x + 1.5, 3.4), P(e.x + 0.7, 2.7), P(e.x + 1.6, 1.4), P(e.x + 3.2, 0.25), P(e.x + 4.4, 0)];
  add('flourish', fl, T.letterEnd, T.flourishEnd, 0.02);
  // the way there
  let s = e.x + 4.4;
  const there = [P(s, 0)];
  const push = (m) => { there.push(...m.pts); s = m.s; };
  const city = rooftops(s + 0.8, 7, 11, decor); push(city);
  there.push(P(s + 0.8, 0)); s += 0.8;
  push(cypresses(s, decor));
  push(sea(s + 0.5, 19, decor, s + 7));
  push(mountains(s + 0.6, 3, 21));
  push(towers(s + 0.5, 6, 31, decor));
  there.push(P(s + 0.6, 0)); s += 0.6;
  const houseAt = s;
  push(house(s, decor));
  add('there', there, T.flourishEnd, T.there, 0.03, { turn: 0.5 });
  // the reply, by night
  const Rp = hand(reply, { lead: false });
  const rp = [P(s, 0), ...Rp.pts.map((p) => ({ ...p, x: p.x + s + 0.9 }))];
  add('reply', rp, T.there, T.replyEnd, 0.012);
  s = rp[rp.length - 1].x;
  // the way back, to where it started
  const back = [P(s, rp[rp.length - 1].y), P(s + 0.8, 0)];
  s += 0.8;
  const pushB = (m) => { back.push(...m.pts); s = m.s; };
  pushB(bridge(s + 0.6, 4));
  pushB(pines(s + 0.4, 7, 41));
  const rest = C2 - s;                                   // whatever is left of the circle: hills, then home
  pushB(hills(s, rest * 0.42));
  pushB(rooftops(s + 0.4, 5, 51, decor, false));
  back.push(P(C2 - 0.6, 0), P(C2 + 0.05, 0.02));
  add('back', back, T.replyEnd, T.back, 0.035, { turn: 0.4 });
  const pts = parts.flat();
  for (const p of pts) { p.s = p.x; p.h = p.y; }
  // windows light up when the line passes them; stars, the moon and the sun belong to the sky
  for (const d of decor) d.t = timeAtS(pts, d.at);
  for (let k = 0; k < 70; k++) {
    const phi = (110 + 160 * rnd(k, 1, 77)) * Math.PI / 180;
    decor.push({ type: 'star', s: phi * R, h: 8 + 26 * rnd(k, 2, 77), r: 0.06 + 0.08 * rnd(k, 3, 77), tw: rnd(k, 4, 77) });
  }
  decor.push({ type: 'moon', s: houseAt + 1.5, h: 9.5, r: 1.1 });
  decor.push({ type: 'sun', s: C2 - 34, h: 3.2, r: 1.25 });
  return { pts, decor, R, C: C2, T, houseAt };
}

function timeAtS(pts, s) {
  for (const p of pts) if (p.part !== 'letter' && p.part !== 'reply' && p.s >= s) return p.t;
  return pts[pts.length - 1].t;
}

// --- wrapped around the planet ---------------------------------------------------------------------------------------
/** World position (y up, planet centre at 0,0) of an unrolled point. */
export function wrap(R, s, h) {
  const phi = s / R;
  return { x: (R + h) * Math.sin(phi), y: (R + h) * Math.cos(phi), phi };
}

/** The line's ink colour at sample p, at film time t: blue-black by day, moonlight by night, fresh while wet. */
export function inkColor(p, t, R) {
  const n = Math.round(nightAt(p.s / R) * 6) / 6;
  const age = t - p.t;
  return mix(inkAge(age), inkAge(age, 1.5, '#b9c6ee', C.moon), n);
}

// --- the world, drawn from far: the emblem ------------------------------------------------------------------------------
/** Prepares a built line for drawing: world positions and the nib's edge per sample (nib at 40 degrees, width w). */
export function prepare(line, { nib = 40, w = 0.2 } = {}) {
  const a = (nib * Math.PI) / 180, R = line.R;
  for (const p of line.pts) {
    const q = wrap(R, p.s, p.h); p.wx = q.x; p.wy = q.y; p.phi = q.phi;
    const tx = Math.cos(p.phi), ty = -Math.sin(p.phi), nx = Math.sin(p.phi), ny = Math.cos(p.phi);
    p.ex = (Math.cos(a) * tx + Math.sin(a) * nx) * w / 2;
    p.ey = (Math.cos(a) * ty + Math.sin(a) * ny) * w / 2;
    p.night = smooth((nightAt(p.phi) - 0.3) / 0.4);
  }
  return line;
}

/**
 * Draws the planet with its line: sky as an atmosphere (night only near the world), ground, stars, moon, sun, windows,
 * then the line. cam: {cx, cy, z, ax, ay, theta}. color(p, k): a colour for sample k, or null to skip it.
 * opts.twinkle: a phase for the stars; opts.windows(d): whether a window is lit.
 */
export function drawWorld(ctx, line, cam, color, { twinkle = 0, windows = () => true, atmosphere = [6, 15], hair = 1.1, scratch } = {}) {
  const { R, pts, decor } = line, W = ctx.canvas.width, H = ctx.canvas.height;
  const co = Math.cos(cam.theta), si = Math.sin(cam.theta), z = cam.z;
  const toScreen = (x, y) => { const dx = x - cam.cx, dy = y - cam.cy; return { x: cam.ax + (dx * co - dy * si) * z, y: cam.ay - (dx * si + dy * co) * z }; };
  const vec = (x, y) => ({ x: (x * co - y * si) * z, y: -(x * si + y * co) * z });
  const centre = toScreen(0, 0), top = vec(0, 1), aTop = Math.atan2(top.y, top.x);
  const sky = ctx.createConicGradient(aTop, centre.x, centre.y), gnd = ctx.createConicGradient(aTop, centre.x, centre.y);
  for (let k = 0; k <= 48; k++) { const n = nightAt((k / 48) * TAU); sky.addColorStop(k / 48, mix(C.vellum, C.night, n)); gnd.addColorStop(k / 48, mix(C.vellum2, C.night2, n)); }
  ctx.fillStyle = C.vellum; ctx.fillRect(0, 0, W, H);
  const sk = scratch ?? Object.assign(document.createElement('canvas'), { width: W, height: H }), sx = sk.getContext('2d');
  sx.globalCompositeOperation = 'source-over'; sx.clearRect(0, 0, W, H); sx.fillStyle = sky; sx.fillRect(0, 0, W, H);
  const fall = sx.createRadialGradient(centre.x, centre.y, (R + atmosphere[0]) * z, centre.x, centre.y, (R + atmosphere[1]) * z);
  fall.addColorStop(0, '#000'); fall.addColorStop(1, 'rgba(0,0,0,0)');
  sx.globalCompositeOperation = 'destination-in'; sx.fillStyle = fall; sx.fillRect(0, 0, W, H);
  ctx.drawImage(sk, 0, 0);
  for (const d of decor) {
    if (d.type === 'window') continue;
    const w = wrap(R, d.s, d.h), q = toScreen(w.x, w.y), n = nightAt(w.phi);
    if (d.type === 'star' && n > 0.3) {
      const r = Math.max(0.8, d.r * z * (0.75 + 0.35 * Math.sin(twinkle * TAU * (1 + Math.floor(d.tw * 3)) + d.tw * 9)));
      ctx.fillStyle = mix(C.night, C.moon, n); ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, TAU); ctx.fill();
    } else if (d.type === 'moon') {
      const r = d.r * z; ctx.fillStyle = C.moon; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, TAU); ctx.fill();
      const off = vec(0.45, 0.25); ctx.fillStyle = C.night; ctx.beginPath(); ctx.arc(q.x + off.x * d.r, q.y + off.y * d.r, r * 0.92, 0, TAU); ctx.fill();
    } else if (d.type === 'sun') { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(q.x, q.y, d.r * z, 0, TAU); ctx.fill(); }
  }
  ctx.fillStyle = gnd; ctx.beginPath(); ctx.arc(centre.x, centre.y, (R - 0.02) * z, 0, TAU); ctx.fill();
  for (const d of decor) {
    if (d.type !== 'window' || !windows(d)) continue;
    const a = wrap(R, d.s, d.h);
    if (nightAt(a.phi) < 0.5) continue;
    const q = toScreen(a.x, a.y), u = vec(Math.cos(a.phi), -Math.sin(a.phi)), v = vec(Math.sin(a.phi), Math.cos(a.phi));
    ctx.fillStyle = C.gold3; ctx.beginPath();
    ctx.moveTo(q.x, q.y); ctx.lineTo(q.x + u.x * d.w, q.y + u.y * d.w); ctx.lineTo(q.x + u.x * d.w + v.x * d.hh, q.y + u.y * d.w + v.y * d.hh); ctx.lineTo(q.x + v.x * d.hh, q.y + v.y * d.hh); ctx.fill();
  }
  // the line: only runs of visible samples
  const S = pts.map((p) => { const dx = p.wx - cam.cx, dy = p.wy - cam.cy; return { x: cam.ax + (dx * co - dy * si) * z, y: cam.ay - (dx * si + dy * co) * z }; });
  const cols = pts.map((p, k) => color(p, k));
  const ex = (k) => { const p = pts[k]; return [(p.ex * co - p.ey * si) * z, -(p.ex * si + p.ey * co) * z]; };
  let a = -1;
  for (let k = 0; k <= pts.length; k++) {
    const on = k < pts.length && cols[k] != null;
    if (on && a < 0) a = k;
    if (!on && a >= 0) {
      const keep = decimate(S, a, k), SK = keep.map((i) => S[i]);
      nibStroke(ctx, SK, 0, SK.length, (i) => ex(keep[i]), (i) => cols[keep[i]] ?? cols[a], hair);
      a = -1;
    }
  }
  return { toScreen, vec, S };
}
