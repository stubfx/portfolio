// films.js: the films, each a pure function of the direction file and of time t (seconds), seamless loops.
//   roll: the method. direction.yaml runs through the tracker bar, one line a beat; each line, as it passes,
//         plays the parts it directs, and the campaign builds itself on the right. Its length is the file's.
//   spot: the worked example's own film, Volume, 20 s at the file's tempo.

// --- the roll ---------------------------------------------------------------------------------------------------
const LANES = ['words', 'pictures', 'film', 'checks'];
/** Which parts act on a line of the file, by the key it belongs to. These are the holes punched in the roll. */
function lanesFor(key) {
  if (!key) return [];
  const k = key.split('.');
  const table = {
    story: ['words', 'film'], audience: ['words', 'pictures'], tone: ['words', 'pictures', 'film'],
    motion: ['film'], never: ['pictures', 'film', 'checks'], checks: ['checks'],
    'example.brand': ['words', 'pictures'], 'example.problem': ['words'], 'example.idea': ['words', 'pictures', 'film'],
    'example.rule': ['pictures', 'film'], 'type.display': ['pictures', 'film'], 'type.voice': ['words', 'pictures'],
    'type.code': ['words', 'checks'],
  };
  if (k[0] === 'palette') return k.length > 1 ? ['pictures', 'film', 'checks'] : [];
  if (k[0] === 'type' || k[0] === 'example') return table[key] || [];
  return table[k[0]] || [];
}

const RL = { x: 96, w: 720, pitch: 44, trackY: 640, text: 17, band: 664, lane: 32 };
const STAGE = { cx: 1370 };
// the table is drawn in its own coordinates, then set into the frame a little smaller and to the left, so a 4:3 crop
// of the frame (the homepage card) still holds the whole campaign
const TABLE = { x: 1250, y: 540, s: 0.86 };
const onTable = ([x, y]) => [TABLE.x + (x - STAGE.cx) * TABLE.s, TABLE.y + (y - 540) * TABLE.s];
let ROLLCACHE = null;
function rollSetup() {
  if (ROLLCACHE) return ROLLCACHE;
  const rows = RAW.map((s, i) => ({ s, key: OWNER[i] }));
  while (rows.length && !rows[rows.length - 1].s.trim()) rows.pop();
  for (let k = 0; k < 5; k++) rows.push({ s: '', key: null });          // the tail: five beats to clear the table
  const N = rows.length, LOOP = N * BEAT;
  rows.forEach((r) => { r.lanes = lanesFor(r.key); });
  const first = (pred) => { const i = rows.findIndex((r) => r.key && pred(r.key)); return i < 0 ? null : i * BEAT; };
  const at = (key) => first((k) => k === key || k.startsWith(`${key}.`));
  const T = {
    brand: at('example.brand'), problem: at('example.problem'), idea: at('example.idea'), rule: at('example.rule'),
    audience: at('audience'), tone: at('tone'), display: at('type.display'), voice: at('type.voice'), code: at('type.code'),
    motion: at('motion'), never: at('never'), checks: [0, 1, 2].map((i) => at(`checks.${i}`)),
    colour: Object.keys(D.palette).map((name) => at(`palette.${name}`)),
    clear: LOOP - 4 * BEAT,
  };
  // the posters, cached in two states: before the type line (the code face everywhere) and after (the file's type)
  const pw = 280, ph = 420, cache = [];
  for (const n of [1, 2, 3]) {
    const pair = {};
    for (const state of ['mono', 'final']) {
      const cv = new OffscreenCanvas(pw, ph), g = cv.getContext('2d');
      const keep = TYPE;
      if (state === 'mono') TYPE = { display: TYPE.code, voice: TYPE.code, code: TYPE.code };
      poster(g, pw, n);
      TYPE = keep;
      pair[state] = cv;
    }
    cache.push(pair);
  }
  ROLLCACHE = { rows, N, LOOP, T, pw, ph, posters: cache };
  return ROLLCACHE;
}

const laneColor = (name) => A[LANES.indexOf(name) % A.length];
const laneX = (i) => RL.band + i * RL.lane + RL.lane / 2;

function drawRollPaper(ctx, t, R) {
  const { rows, N } = R, v = RL.pitch / BEAT;
  ctx.fillStyle = P.paper; ctx.fillRect(RL.x, 0, RL.w, 1080);
  const shift = (t * v) % (N * RL.pitch);
  const g0 = Math.floor((-RL.trackY + shift) / RL.pitch) - 1, g1 = g0 + Math.ceil(1080 / RL.pitch) + 3;
  const yOf = (g) => RL.trackY + g * RL.pitch - t * v;
  const band = [RL.trackY - RL.pitch / 2, RL.trackY + RL.pitch / 2];
  // holes: one slot per run of rows that share a lane, like a held note
  LANES.forEach((lane, li) => {
    for (let g = g0; g <= g1; g++) {
      const r = rows[((g % N) + N) % N];
      if (!r.lanes.includes(lane)) continue;
      const prev = rows[(((g - 1) % N) + N) % N];
      if (prev.lanes.includes(lane) && g > g0) continue;
      let e = g; while (rows[(((e + 1) % N) + N) % N].lanes.includes(lane) && e < g1 + 8) e++;
      const y0 = yOf(g) - RL.pitch * 0.36, y1 = yOf(e) + RL.pitch * 0.36, x = laneX(li) - 8;
      fillRR(ctx, x, y0, 16, y1 - y0, 8, P.ink);
      const a = Math.max(y0, band[0]), b = Math.min(y1, band[1]);
      if (b > a) { ctx.save(); rr(ctx, x, y0, 16, y1 - y0, 8); ctx.clip(); ctx.fillStyle = laneColor(lane); ctx.fillRect(x, a, 16, b - a); ctx.restore(); }
    }
  });
  // the file, printed on the roll
  for (let g = g0; g <= g1; g++) {
    const r = rows[((g % N) + N) % N], y = yOf(g) + RL.text * 0.36;
    if (!r.s) continue;
    const x = RL.x + 36;
    const com = r.s.indexOf('#') >= 0 && (r.s.trim().startsWith('#') || / #/.test(r.s)) ? r.s.search(/(^|\s)#/) : -1;
    const body = com >= 0 ? r.s.slice(0, com) : r.s, note = com >= 0 ? r.s.slice(com) : '';
    const m = /^(\s*)(- )?([\w-]+:)?(.*)$/.exec(body);
    let cx = x;
    const put = (s, color, w = 400) => { if (!s) return; text(ctx, s, cx, y, 'code', RL.text, color, { weight: w }); cx += measure(ctx, s, 'code', RL.text, { weight: w }); };
    put(m[1], P.ink); put(m[2], A[0], 500); put(m[3], P.ink, 500); put(m[4], P.ink); put(note, A[1]);
  }
  // the tracker bar: two brass rails either side of the line being read
  for (const y of band) fillRR(ctx, RL.x - 40, y - 3, RL.w + 80, 6, 3, A[2]);
  fillRR(ctx, RL.x - 52, band[0] - 10, 16, RL.pitch + 20, 6, A[2]);
  fillRR(ctx, RL.x + RL.w + 36, band[0] - 10, 16, RL.pitch + 20, 6, A[2]);
}

/** The lanes, named: each colour of hole is one part of the pipeline. */
function legend(ctx) {
  let x = onTable([1840, 0])[0];
  [...LANES].reverse().forEach((lane) => {
    const w = measure(ctx, lane, 'code', 19);
    text(ctx, lane, x, 66, 'code', 19, P.paper, { align: 'right' });
    x -= w + 14;
    fillRR(ctx, x - 9, 46, 9, 26, 4.5, laneColor(lane));
    x -= 34;
  });
}

/** Where each line of the file sends its sparks: the piece it directs. */
function target(key) {
  const k = key.split('.')[0];
  if (key.startsWith('example.brand')) return [STAGE.cx, 160];
  if (key.startsWith('example')) return [STAGE.cx, 330];
  if (k === 'palette') return [1080, 910];
  if (k === 'never') return [1610, 910];
  if (k === 'checks') return [1630, 640];
  if (k === 'type') return [STAGE.cx - 200, 180];
  if (k === 'story') return [990, 320];
  return [STAGE.cx, 630];
}

function sparks(ctx, t, R) {
  const { rows, N, LOOP } = R;
  for (let i = 0; i < N; i++) {
    const r = rows[i];
    if (!r.lanes.length) continue;
    let dt = t - i * BEAT; if (dt < -LOOP / 2) dt += LOOP;
    if (dt < 0 || dt > 0.55) continue;
    const [tx, ty] = onTable(target(r.key));
    r.lanes.forEach((lane) => {
      const li = LANES.indexOf(lane), sx = laneX(li), sy = RL.trackY;
      const head = easeOutCubic(dt / 0.3), tail = easeInCubic(ramp(dt, 0.12, 0.55));
      const mx = (sx + tx) / 2, my = Math.min(sy, ty) - 80 - li * 26;
      const pt = (u) => [(1 - u) ** 2 * sx + 2 * (1 - u) * u * mx + u * u * tx, (1 - u) ** 2 * sy + 2 * (1 - u) * u * my + u * u * ty];
      const pts = []; for (let s = 0; s <= 24; s++) { const u = lerp(tail, head, s / 24); pts.push(pt(u)); }
      if (head - tail > 0.01) line(ctx, pts, 7, laneColor(lane));
      if (dt < 0.3) fillCircle(ctx, sx, sy, 13 * (1 - dt / 0.3), laneColor(lane));
    });
  }
}

/** The table, as the file has built it by time t. */
function drawStage(ctx, t, R) {
  const { T, pw, ph } = R;
  const has = (x) => x !== null && t >= x;
  const out = t >= T.clear ? (k) => Math.max(0, 1 - easeInBack(ramp(t, T.clear + k * 0.05, T.clear + k * 0.05 + BEAT * 0.9))) : () => 1;
  const beatPh = has(T.motion) ? (t % BEAT) : 99;
  const bounce = (k) => (has(T.motion) ? 1 + 0.045 * spring(beatPh - k * 0.03, 30, 9) : 1);
  const colourAt = (name) => { const i = Object.keys(D.palette).indexOf(name); return i < 0 ? null : T.colour[i]; };
  const accTime = (k) => T.colour[2 + k];               // when accent k arrived

  // the story, typed while the stage is empty, swept away when the brand arrives
  const ts = (() => { const i = R.rows.findIndex((r) => r.key === 'story'); return i < 0 ? null : i * BEAT; })();
  if (ts !== null && t >= ts && (T.brand === null || t < T.brand + BEAT * 0.6)) {
    const sweep = T.brand !== null && t > T.brand ? easeInBack(ramp(t, T.brand, T.brand + BEAT * 0.6)) : 0;
    const str = String(D.story), n = Math.floor((t - ts) / 0.035);
    const lines = wrap(ctx, str, 'code', 40, 820);
    let left = n;
    lines.forEach((l, i) => {
      const part = l.slice(0, Math.max(0, left)); left -= l.length + 1;
      if (part) text(ctx, part, 960 + sweep * -40, 330 + i * 62 - sweep * 900, 'code', 40, P.paper);
    });
  }
  // the wordmark: typed in the code face, then the display face slams in; the knob turns up on the beat
  if (has(T.brand)) {
    const s = out(0) * bounce(0);
    with_(ctx, STAGE.cx, 210, 0, s, s, () => {
      const name = (WORDS.name || '').toUpperCase();
      if (!has(T.display)) {
        const n = Math.min(name.length, Math.floor((t - T.brand) / (BEAT / 4)) + 1);
        text(ctx, name.slice(0, n), 0, 0, 'code', 130, P.paper, { align: 'center', weight: 500 });
      } else {
        const p = pop(t, T.display, BEAT * 1.2), sy = lerp(0.2, 1, p), sx = lerp(1.6, 1, p);
        const v = has(T.motion) ? clamp(Math.floor((t - T.motion) / BEAT) / 10) : 0.15;
        with_(ctx, 0, 0, 0, sx, sy, () => wordmark(ctx, 0, 0, 96, P.paper, P.ink, v, { align: 'center' }));
      }
    });
  }
  // the sign: the old one appears, then turns around; red when red arrives
  if (has(T.problem)) {
    const s = out(1) * bounce(1) * pop(t, T.problem);
    const flip = has(T.idea) ? easeInOutCubic(ramp(t, T.idea, T.idea + BEAT)) : 0;
    const red = accTime(0) !== null && t >= accTime(0);
    const keep = TYPE; if (!has(T.display)) TYPE = { display: TYPE.code, voice: TYPE.code, code: TYPE.code };
    with_(ctx, STAGE.cx, 335, Math.sin(t * 2.1) * 0.01 * (has(T.motion) ? 1 : 0), s, s, () =>
      signPlate(ctx, 0, 0, 700, -0.02, { plate: red ? A[0] : P.paper, text: on(red ? A[0] : P.paper), oldPlate: P.paper, oldText: P.ink, string: P.paper }, flip, { ratio: 0.17 }));
    TYPE = keep;
  }
  // the posters: frames when the rule arrives, then the instrument, the headline; colour floods in; the type slams
  if (has(T.rule) || has(T.audience)) {
    const t0 = T.rule ?? T.audience;
    [0, 1, 2].forEach((k) => {
      const x = STAGE.cx - 450 + k * 310 + pw / 2, y = 420 + ph / 2;
      const tilt = has(T.tone) ? [-0.05, 0.03, -0.02][k] * easeOutBack(ramp(t, T.tone + k * 0.08, T.tone + k * 0.08 + BEAT)) : 0;
      const s = out(2 + k) * bounce(2 + k) * pop(t, t0 + k * BEAT / 3);
      if (s <= 0) return;
      with_(ctx, x, y, tilt, s, s, () => {
        const look = volumeLook(k + 1), vol = WORDS.volumes[k];
        const ca = accTime([1, 0, 3][k]);                        // blue, red, pink: the poster's own colour
        const coloured = ca !== null && t >= ca ? easeOutCubic(ramp(t, ca, ca + BEAT * 1.2)) : 0;
        // the wireframe: paper card, ink outline, the parts as they arrive
        fillRR(ctx, -pw / 2, -ph / 2, pw, ph, 8, P.paper);
        rr(ctx, -pw / 2, -ph / 2, pw, ph, 8); ctx.lineWidth = 3; ctx.strokeStyle = P.ink; ctx.stroke();
        const keep = TYPE; TYPE = { display: TYPE.code, voice: TYPE.code, code: TYPE.code };
        if (T.rule !== null && has(T.rule)) signPlate(ctx, 0, -ph * 0.42, pw * 0.88, -0.035, { plate: P.ink, text: P.paper, string: P.ink }, 1, { ratio: 0.19 });
        if (has(T.audience)) {
          const ink = { inst: { body: P.ink, dark: P.paper, light: P.ink, hi: P.paper } };
          const ps = pop(t, T.audience + k * BEAT / 3);
          with_(ctx, 0, -ph * 0.1, 0, ps, ps, () => drawInstrument(ctx, vol.instrument, 0, 0, (vol.instrument === 'flute' ? 130 : 170), ink));
        }
        if (has(T.tone)) {
          const f = fit(ctx, vol.head, 'code', pw - 34, 34, 2, 10, { weight: 500 });
          f.lines.forEach((l, i) => text(ctx, l, -pw / 2 + 17, ph * 0.2 + i * f.px * 1.05, 'code', f.px, P.ink, { weight: 500 }));
        }
        TYPE = keep;
        // the colour floods in from the middle, carrying the poster as the file has it so far
        if (coloured > 0) {
          ctx.save(); circle(ctx, 0, 0, coloured * ph * 0.95); ctx.clip();
          ctx.drawImage(has(T.display) ? R.posters[k].final : R.posters[k].mono, -pw / 2, -ph / 2);
          ctx.restore();
        }
        if (has(T.display) && coloured >= 1) {
          const p = 1 - pop(t, T.display + k * 0.06, BEAT);
          if (p > 0) { rr(ctx, -pw / 2, -ph / 2, pw, ph, 8); ctx.lineWidth = 10 * p; ctx.strokeStyle = P.paper; ctx.stroke(); }
        }
      });
    });
  }
  // the chips, one a line
  T.colour.forEach((tc, i) => {
    if (tc === null || t < tc) return;
    const s = out(5 + i * 0.3) * pop(t, tc) * bounce(5 + i);
    const name = Object.keys(D.palette)[i], hex = Object.values(D.palette)[i];
    with_(ctx, 950 + i * 82, 900, 0, s, s, () => {
      fillRR(ctx, -32, -32, 64, 64, 10, hex);
      if (hex.toLowerCase() === P.ink.toLowerCase()) { rr(ctx, -32, -32, 64, 64, 10); ctx.lineWidth = 3; ctx.strokeStyle = P.paper; ctx.stroke(); }
      text(ctx, name, 0, 58, 'code', 16, P.paper, { align: 'center' });
    });
  });
  // never: the list, struck through one word a half beat
  if (has(T.never)) {
    const s = out(8) * pop(t, T.never) * bounce(9);
    const words = String(D.never).split(',').map((w) => w.trim());
    with_(ctx, 1425, 900, 0, s, s, () => {
      let x = 0;
      text(ctx, 'never', x, 8, 'code', 20, A[0], { weight: 500 }); x += 82;
      words.forEach((w, i) => {
        const ww = measure(ctx, w, 'code', 20);
        text(ctx, w, x, 8, 'code', 20, P.paper);
        const p = easeOutCubic(ramp(t, T.never + (i + 1) * BEAT / 2, T.never + (i + 1) * BEAT / 2 + 0.18));
        if (p > 0) line(ctx, [[x - 4, 1], [x - 4 + (ww + 8) * p, 1]], 5, A[0], 'butt');
        x += ww + 18;
      });
    });
  }
  // checks: a tick on each piece a rule covers
  const tick = (x, y, tt, k) => {
    if (tt === null || t < tt) return;
    const s = out(2 + k) * pop(t, tt + k * 0.07);
    with_(ctx, x, y, 0, s, s, () => {
      fillCircle(ctx, 0, 0, 22, A[3]);
      line(ctx, [[-10, 1], [-3, 8], [11, -8]], 6, P.ink);
    });
  };
  tick(944, 856, T.checks[0], 0); tick(1435, 330 - 50, T.checks[1], 0);
  [0, 1, 2].forEach((k) => tick(STAGE.cx - 450 + k * 310 + pw - 4, 424, T.checks[2], k));
}

// --- the spot: Volume, 20 s ------------------------------------------------------------------------------------
const SPOT_BEATS = 40;
/** A flood: a circle of colour c growing from (x, y) between beats a and a + d. Returns true once it covers all. */
function flood(ctx, b, a, x, y, c, d = 0.6) {
  const p = easeInCubic(ramp(b, a, a + d));
  if (p <= 0) return false;
  fillCircle(ctx, x, y, p * 2300, c);
  return p >= 1;
}
function soundBurst(ctx, x, y, b, at, r0, colors, w = 14) {
  const p = ramp(b, at, at + 2.2);
  if (p <= 0 || p >= 1) return;
  for (let k = 0; k < 4; k++) {
    const q = ramp(p, k * 0.12, k * 0.12 + 0.7);
    if (q <= 0 || q >= 1) continue;
    ctx.beginPath(); ctx.arc(x, y, r0 + easeOutCubic(q) * 420, 0, TAU);
    ctx.lineWidth = w * (1 - q); ctx.strokeStyle = colors[k % colors.length]; ctx.stroke();
  }
}
function superLine(ctx, s, x, y, px, color, b, at, face = 'display') {
  if (b < at) return;
  const p = pop(b * BEAT, at * BEAT, BEAT * 0.8);
  with_(ctx, x, y, 0, lerp(1.25, 1, clamp(p)), p, () => text(ctx, s, 0, 0, face, px, color, { align: 'center' }));
}
function spotOpening(ctx, b) {
  // the old sign, hanging, then turned around
  const flip = easeInOutCubic(ramp(b, 4, 5));
  const grow = 1 + 0.32 * pop(b * BEAT, 5 * BEAT, BEAT);
  const sway = Math.sin(b * 1.3) * 0.02 * (1 - flip) + (b > 5 ? spring((b - 5) * BEAT, 18, 5) * 0.06 : 0);
  const shake = b > 3.4 && b < 4 ? Math.sin(b * 80) * 6 : 0;
  const lift = easeInBack(ramp(b, 6, 7)) * -900;
  soundBurst(ctx, 960, 520 + lift, b, 5, 420, A, 34);
  with_(ctx, 960 + shake, 520 + lift, sway, grow, grow, () => {
    const w = 1180;
    signPlate(ctx, 0, 0, w, 0, { plate: A[0], text: on(A[0]), oldPlate: P.ink, oldText: P.paper, string: P.ink }, flip, { strings: 520, ratio: 0.2 });
  });
}
function spotShelf(ctx, b) {
  const sx = 960, base = [300, 570], rise = -easeInOutCubic(ramp(b, 7.5, 8.1)) * 250;
  const enter = (k) => easeOutBack(ramp(b, 6 + k * 0.25, 6.9 + k * 0.25), 1.4);
  // the shelves and their books
  base.forEach((y, row) => {
    const e = enter(row);
    with_(ctx, (1 - e) * 1400, rise, 0, 1, 1, () => {
      fillRR(ctx, 160, y, 1600, 26, 6, P.ink);
      let x = 190;
      for (let k = 0; x < 1720; k++) {
        const w = 34 + Math.floor(rnd(k, row, 21) * 4) * 14, h = 150 + Math.floor(rnd(k, row, 22) * 5) * 18;
        const c = [A[0], A[1], A[2], A[3], P.ink][Math.floor(rnd(k, row, 23) * 5)];
        const pull = row === 1 && k % 7 === 3 && k < 28 ? 1 : 0;
        const away = pull ? easeInBack(ramp(b, 7.6 + Math.floor(k / 7), 8 + Math.floor(k / 7))) : 0;
        if (away < 1) with_(ctx, x + w / 2, y - h / 2, 0, 1 - away, 1 - away, () => {
          fillRR(ctx, -w / 2, -h / 2, w, h, 4, c);
          fillRR(ctx, -w / 2 + 6, -h / 2 + 18, w - 12, 8, 3, c === P.ink ? P.paper : P.ink);
          fillRR(ctx, -w / 2 + 6, h / 2 - 30, w - 12, 8, 3, c === P.ink ? P.paper : P.ink);
        });
        x += w + 6;
      }
    });
  });
  // four volumes come off the shelf as instruments, one a beat
  ['tuba', 'drum', 'flute', 'trumpet'].forEach((name, k) => {
    const at = 8 + k;
    if (b < at) return;
    const p = pop(b * BEAT, at * BEAT, BEAT);
    const x = 340 + k * 413, y = 660;
    const look = { inst: k === 2 ? { body: P.paper, dark: P.ink, light: A[2], hi: P.paper } : { body: [A[2], A[1], 0, A[2]][k], dark: P.ink, light: P.paper, hi: P.paper } };
    with_(ctx, x, y - (1 - clamp(p)) * 140, 0, p, p, () => {
      fillCircle(ctx, 0, 0, 190, [A[3], A[2], A[1], A[0]][k]);
      drawInstrument(ctx, name, 0, name === 'drum' ? 20 : 0, name === 'flute' ? 260 : 330, look);
    });
  });
  superLine(ctx, WORDS.film[2], 960, 1000, 92, P.ink, b, 12);
}
function spotSlip(ctx, b) {
  const y0 = 480 + (1 - easeOutBack(ramp(b, 14.5, 15.4), 1.3)) * 900;
  const shake = [16, 17, 18].reduce((s, at) => s + (b > at && b < at + 0.5 ? spring((b - at) * BEAT, 60, 14) * 14 : 0), 0);
  with_(ctx, 960 + shake, y0, -0.03, 1, 1, () => {
    fillRR(ctx, -360, -400, 720, 800, 14, P.paper);
    text(ctx, (WORDS.stamp || '').toUpperCase(), -300, -300, 'display', 44, P.ink, { stretch: 'expanded' });
    wordmark(ctx, 300, -300, 28, P.ink, P.paper, 1, { align: 'right' });
    for (let k = 0; k < 6; k++) fillRR(ctx, -300, -220 + k * 100, 600, 4, 2, P.ink);
    WORDS.stamps.map((d) => String(d).toUpperCase()).forEach((d, k) => {
      const at = 16 + k;
      if (b < at) return;
      const p = pop(b * BEAT, at * BEAT, BEAT * 0.5);
      with_(ctx, [-90, 70, -40][k], -150 + k * 200, 0, lerp(1.6, 1, clamp(p)), lerp(1.6, 1, clamp(p)), () =>
        stamp(ctx, 0, 0, 470, [-0.12, 0.08, -0.05][k], A[0], [(WORDS.stamp || '').toUpperCase(), d], k + 1));
    });
  });
  superLine(ctx, WORDS.film[3], 960, 1030, 92, on(A[1]), b, 18.5);
}
function spotBlock(ctx, b) {
  // a block of flats; a window lights each half beat, an instrument in it
  const up = easeOutBack(ramp(b, 20.2, 21.2), 1.2);
  with_(ctx, 0, (1 - up) * 900, 0, 1, 1, () => {
    fillRR(ctx, 470, 150, 980, 1000, 18, P.ink);
    fillRR(ctx, 430, 130, 1060, 40, 10, P.ink);
    const names = ['drum', 'tuba', 'flute', 'trumpet'];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const i = r * 4 + c, x = 540 + c * 225, y = 220 + r * 250;
      const at = 21 + [5, 0, 9, 3, 7, 1, 11, 4, 2, 10, 6, 8][i] * 0.5;
      const lit = b >= at;
      fillRR(ctx, x, y, 165, 190, 10, lit ? [A[2], A[3], A[1], A[0]][i % 4] : P.paper);
      if (lit) {
        const p = pop(b * BEAT, at * BEAT, BEAT * 0.7), name = names[(i * 3) % 4];
        const look = { inst: { body: name === 'flute' ? P.paper : (i % 4 === 0 ? A[1] : A[2]), dark: P.ink, light: P.paper, hi: P.paper } };
        if (look.inst.body === [A[2], A[3], A[1], A[0]][i % 4]) look.inst.body = P.paper;
        ctx.save(); rr(ctx, x, y, 165, 190, 10); ctx.clip();
        const sq = 1 + 0.08 * spring(b * BEAT - at * BEAT - BEAT * 0.4, 34, 8);
        with_(ctx, x + 82, y + 100, 0, p * sq, p / sq, () => drawInstrument(ctx, name, 0, 0, name === 'flute' ? 120 : 140, look));
        ctx.restore();
      }
    }
  });
  if (b >= 25) {
    const p = pop(b * BEAT, 25 * BEAT, BEAT * 0.8);
    with_(ctx, 960, 960, -0.02, p, p, () => {
      const w = measure(ctx, WORDS.film[4], 'display', 72) + 80;
      fillRR(ctx, -w / 2, -70, w, 110, 14, P.paper);
      text(ctx, WORDS.film[4], 0, 8, 'display', 72, P.ink, { align: 'center' });
    });
  }
}
function spotKnob(ctx, b) {
  const steps = clamp(Math.floor(b - 28) / 5);
  const punch = 1 + 0.06 * spring((b - Math.floor(b)) * BEAT, 30, 10) * (b < 33.5 ? 1 : 0);
  const p = pop(b * BEAT, 28 * BEAT, BEAT);
  with_(ctx, 960, 540, 0, p * punch, p * punch, () => knob(ctx, 0, 0, 260, steps, { knob: P.paper, notch: P.ink, ring: P.paper, hot: A[0] }, true));
}
function spotEnd(ctx, b) {
  const down = ramp(b, 37.6, 39);
  const p = pop(b * BEAT, 34 * BEAT, BEAT);
  with_(ctx, 960, 440, 0, lerp(1.4, 1, clamp(p)), p, () => wordmark(ctx, 0, 0, 150, on(A[0]), A[0], 1 - easeInOutCubic(down), { align: 'center' }));
  superLine(ctx, WORDS.film[5], 960, 600, 92, on(A[0]), b, 35, 'voice');
  if (b >= 36) {
    const q = pop(b * BEAT, 36 * BEAT, BEAT);
    with_(ctx, 960, 800, -0.025, q, q, () => signPlate(ctx, 0, 0, 720, 0, { plate: P.ink, text: P.paper, string: P.ink }, 1, { ratio: 0.17 }));
  }
}
function spotDraw(t) {
  const L = SPOT_BEATS * BEAT;
  t = ((t % L) + L) % L;
  const b = t / BEAT;
  const ctx = surface(1920, 1080, P.paper);
  if (b < 14.6) {
    if (b < 7.2) spotOpening(ctx, b);
    if (b >= 6) spotShelf(ctx, b);
    if (flood(ctx, b, 14, 960, 1080, A[1], 0.6)) spotSlip(ctx, b);
  } else if (b < 20.6) {
    ctx.fillStyle = A[1]; ctx.fillRect(0, 0, 1920, 1080);
    spotSlip(ctx, b);
    if (flood(ctx, b, 20, 960, 540, A[3], 0.6)) spotBlock(ctx, b);
  } else if (b < 28.6) {
    ctx.fillStyle = A[3]; ctx.fillRect(0, 0, 1920, 1080);
    spotBlock(ctx, b);
    if (flood(ctx, b, 28, 960, 540, P.ink, 0.6)) spotKnob(ctx, b);
  } else if (b < 34.6) {
    ctx.fillStyle = P.ink; ctx.fillRect(0, 0, 1920, 1080);
    spotKnob(ctx, b);
    if (flood(ctx, b, 34, 960, 540, A[0], 0.6)) spotEnd(ctx, b);
  } else {
    ctx.fillStyle = A[0]; ctx.fillRect(0, 0, 1920, 1080);
    spotEnd(ctx, b);
    // back to the quiet sign, for the loop
    const p = easeInCubic(ramp(b, 39.2, 40));
    if (p > 0) {
      ctx.save(); circle(ctx, 960, 440, p * 2300); ctx.clip();
      ctx.fillStyle = P.paper; ctx.fillRect(0, 0, 1920, 1080);
      spotOpening(ctx, 0);
      ctx.restore();
    }
  }
}

const FILMS = {
  spot: { get length() { return SPOT_BEATS * BEAT; }, draw: spotDraw },
  roll: {
    get length() { return rollSetup().LOOP; },
    draw(t) {
      const R = rollSetup();
      t = ((t % R.LOOP) + R.LOOP) % R.LOOP;
      const ctx = surface(1920, 1080, P.ink);
      drawRollPaper(ctx, t, R);
      legend(ctx);
      sparks(ctx, t, R);
      ctx.save();
      ctx.translate(TABLE.x, TABLE.y); ctx.scale(TABLE.s, TABLE.s); ctx.translate(-STAGE.cx, -540);
      drawStage(ctx, t, R);
      ctx.restore();
    },
  },
};
