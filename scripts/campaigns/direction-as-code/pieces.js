// pieces.js: the stills. Each one reads the direction (palette, type) and the words pass (what it says), and
// nothing else. Sizes are the masters' sizes; media.mjs makes the web files.
const lum = (hex) => {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/** Paper or ink, whichever reads better on bg. */
const on = (bg) => (contrast(P.paper, bg) >= contrast(P.ink, bg) ? P.paper : P.ink);

/** Each volume's colours: background, the disc behind the instrument, the instrument's own palette. */
function volumeLook(n) {
  const [red, blue, brass, pink] = A;
  return [
    { bg: blue, disc: pink, inst: { body: brass, dark: P.ink, light: P.paper, hi: P.paper }, sound: P.paper },
    { bg: red, disc: brass, inst: { body: blue, dark: P.ink, light: P.paper, hi: P.paper }, sound: P.ink },
    { bg: pink, disc: blue, inst: { body: P.paper, dark: P.ink, light: brass, hi: P.paper }, sound: red },
  ][(n - 1) % 3];
}

/** A curved arrow: the sign was just turned around. */
function turnArrow(ctx, x, y, r, c) {
  ctx.beginPath(); ctx.arc(x, y, r, Math.PI * 0.95, Math.PI * 2.25); ctx.lineWidth = r * 0.22; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.stroke();
  const a = Math.PI * 2.25, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
  ctx.beginPath(); ctx.moveTo(ex + r * 0.42, ey - r * 0.2); ctx.lineTo(ex - r * 0.06, ey + r * 0.42); ctx.lineTo(ex - r * 0.36, ey - r * 0.22); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
}

/** The spine label: a library's call-number sticker. */
function spineLabel(ctx, x, y, w, n, name, fg, bg) {
  const h = w * 0.62;
  fillRR(ctx, x, y, w, h, w * 0.06, bg);
  text(ctx, `VOL. ${String(n).padStart(2, '0')}`, x + w / 2, y + h * 0.43, 'code', h * 0.26, fg, { align: 'center', weight: 500, track: 0.04 });
  ctx.fillStyle = fg; ctx.fillRect(x + w * 0.12, y + h * 0.56, w * 0.76, Math.max(2, h * 0.025));
  text(ctx, name.toUpperCase(), x + w / 2, y + h * 0.84, 'code', h * 0.2, fg, { align: 'center', weight: 500, track: 0.12 });
}

function drawInstrument(ctx, name, x, y, s, look, t = 0) {
  if (name === 'tuba') with_(ctx, x, y, 0, 1, 1, () => tuba(ctx, s, look.inst));
  if (name === 'drum') with_(ctx, x, y, 0, 1, 1, () => drum(ctx, s, look.inst, t));
  if (name === 'flute') with_(ctx, x, y, -0.5, 1, 1, () => flute(ctx, s * 1.55, look.inst));
  if (name === 'trumpet') with_(ctx, x, y, -0.12, 1, 1, () => trumpet(ctx, s, look.inst));
}

/** A poster, 2:3. o.w sets the width (the critic renders it at 64 px wide too). */
function poster(ctx, W, n, o = {}) {
  const H = W * 1.5, u = W / 1600, M = 96 * u;
  const vol = WORDS.volumes[(n - 1) % WORDS.volumes.length];
  const look = volumeLook(n), fg = on(look.bg);
  ctx.fillStyle = look.bg; ctx.fillRect(0, 0, W, H);
  // the disc and the sound (lower when the sign leads)
  const lead = signLeads();
  const cx = W * 0.5, cy = H * (lead ? 0.395 : 0.3), sc = lead ? 0.86 : 1;
  fillCircle(ctx, cx, cy, (lead ? 410 : 480) * u, look.disc);
  if (vol.instrument === 'tuba') {
    if (lead) rings(ctx, cx + 200 * u, cy - 420 * u, 150 * u, 85 * u, 4, 20 * u, [look.sound], -Math.PI * 0.42, Math.PI * 0.02);
    else rings(ctx, cx + 230 * u, cy - 520 * u, 170 * u, 95 * u, 5, 22 * u, [look.sound], -Math.PI * 0.86, -Math.PI * 0.14);
  }
  if (vol.instrument === 'drum') {
    for (let k = 0; k < 9; k++) {
      const a = -Math.PI / 2 + (k - 4) * (lead ? 0.36 : 0.28), r0 = 560 * u * sc, r1 = (k % 2 ? 680 : 740) * u * sc;
      if (lead && Math.abs(k - 4) < 2) continue;
      line(ctx, [[cx + Math.cos(a) * r0, cy - 60 * u + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy - 60 * u + Math.sin(a) * r1]], 22 * u, look.sound);
    }
  }
  if (vol.instrument === 'flute') {
    for (let k = 0; k < 5; k++) fillCircle(ctx, cx - 520 * u * sc + k * 70 * u, cy - 330 * u * sc - k * 40 * u, (20 - k * 2.6) * u, look.sound);
  }
  drawInstrument(ctx, vol.instrument, cx, cy + (vol.instrument === 'drum' ? 60 * u * sc : vol.instrument === 'tuba' && lead ? -46 * u : 0), (vol.instrument === 'flute' ? 760 : 980) * u * sc, look);
  // the label, top left; or, when the sign leads, the sign hangs there, just turned around
  if (lead) {
    const sw = W - 2 * M;
    signPlate(ctx, W / 2, 250 * u, sw, -0.035, { plate: P.ink, text: P.paper, string: fg }, 1, { strings: 260 * u, ratio: 0.19 });
    turnArrow(ctx, M + 70 * u, 470 * u, 76 * u, look.sound);
    spineLabel(ctx, W - M - 250 * u, cy + 240 * u, 250 * u, vol.n, vol.instrument, P.ink, P.paper);
  } else spineLabel(ctx, M, M, 250 * u, vol.n, vol.instrument, P.ink, P.paper);
  // the headline: as big as the width allows, never below the critic's line
  const maxW = W - 2 * M;
  // the headline may only grow until the sub still clears the foot
  const top = H * (lead ? 0.6 : 0.585), floor = H - M - 178 * u - 40 * u - 128 * u * 1.15;
  let head = fit(ctx, vol.head, 'display', maxW, (lead ? 300 : 330) * u, 2, 120 * u);
  for (let px = head.px; px > 120 * u; px -= 4 * u) {
    const f = fit(ctx, vol.head, 'display', maxW, px, 2, 120 * u);
    if (top + f.px * cap('display') + (f.lines.length - 1) * f.px * 0.94 + f.px * 0.3 <= floor) { head = f; break; }
  }
  const lh = head.px * 0.94;
  let y = top + head.px * cap('display');
  head.lines.forEach((l, k) => text(ctx, l, M - head.px * 0.04, y + k * lh, 'display', head.px, fg));
  y += (head.lines.length - 1) * lh;
  const sub = fit(ctx, vol.sub, 'voice', maxW, 128 * u, 1, 72 * u);
  text(ctx, sub.lines[0], M, y + head.px * 0.3 + sub.px * 0.92, 'voice', sub.px, fg);
  // the foot: the line, the small print, the mark
  const fy = H - M;
  ctx.fillStyle = fg; ctx.fillRect(M, fy - 178 * u, W - 2 * M, 6 * u);
  if (!lead) text(ctx, WORDS.line, M, fy - 76 * u, 'display', 60 * u, fg, { stretch: 'expanded' });
  else text(ctx, WORDS.descriptor, M, fy - 76 * u, 'voice', 76 * u, fg);
  text(ctx, WORDS.small, M, fy, 'code', 30 * u, fg, { weight: 500 });
  wordmark(ctx, W - M, fy - 76 * u, 62 * u, fg, look.bg, 1, { align: 'right' });
  METRICS[`poster-${n}`] = { headPx: head.px, capAt64: (head.px * cap('display')) / W * 64, lines: head.lines };
}

/** A poster drawn at width w into its own canvas, to place in a scene. */
function posterImage(w, n) {
  const cv = new OffscreenCanvas(w, Math.round(w * 1.5));
  poster(cv.getContext('2d'), w, n);
  return cv;
}

/** The library card: lends instruments. */
function libraryCard(ctx, x, y, w, rot) {
  const h = w / 1.585, r = w * 0.045;
  with_(ctx, x, y, rot, 1, 1, () => {
    fillRR(ctx, -w / 2, -h / 2, w, h, r, A[1]);
    wordmark(ctx, -w / 2 + w * 0.07, -h / 2 + w * 0.15, w * 0.075, P.paper, A[1], 1);
    text(ctx, WORDS.labels.card.toUpperCase(), -w / 2 + w * 0.07, -h / 2 + w * 0.22, 'code', w * 0.026, P.paper, { weight: 500, track: 0.1 });
    text(ctx, WORDS.descriptor, -w / 2 + w * 0.07, h * 0.06, 'voice', w * 0.06, P.paper);
    // the number, punched like a roll
    fillRR(ctx, -w / 2 + w * 0.07, h * 0.18, w * 0.86, h * 0.2, w * 0.02, P.paper);
    ctx.save(); rr(ctx, -w / 2 + w * 0.07, h * 0.18, w * 0.86, h * 0.2, w * 0.02); ctx.clip();
    for (let k = 0; k < 34; k++) {
      const len = 0.4 + Math.floor(rnd(k, 2, 41) * 3) * 0.3;
      fillRR(ctx, -w / 2 + w * 0.09 + k * w * 0.024, h * 0.2 + (1 - len) * h * 0.08, w * 0.011, h * 0.16 * len, w * 0.005, P.ink);
    }
    ctx.restore();
    text(ctx, 'NO. 0007 2026 1128', -w / 2 + w * 0.07, h / 2 - w * 0.05, 'code', w * 0.028, P.paper, { weight: 500, track: 0.12 });
    knob(ctx, w / 2 - w * 0.12, -h / 2 + w * 0.12, w * 0.05, 1, { knob: A[2], notch: P.ink, ring: A[2], hot: A[2] });
  });
}

/** The due slip, stamped three times. */
function dueSlip(ctx, x, y, w, rot, n = 3) {
  const h = w * 1.25;
  with_(ctx, x, y, rot, 1, 1, () => {
    fillRR(ctx, -w / 2, -h / 2, w, h, w * 0.02, P.paper);
    text(ctx, (WORDS.stamp || '').toUpperCase(), -w * 0.42, -h * 0.38, 'display', w * 0.06, P.ink, { stretch: 'expanded' });
    wordmark(ctx, w * 0.42, -h * 0.38, w * 0.032, P.ink, P.paper, 1, { align: 'right' });
    for (let k = 0; k < 7; k++) fillRR(ctx, -w * 0.42, -h * 0.3 + k * h * 0.1, w * 0.84, Math.max(2, w * 0.005), 2, P.ink);
    WORDS.stamps.map((d) => String(d).toUpperCase()).slice(0, n).forEach((d, k) =>
      stamp(ctx, [-w * 0.1, w * 0.1, -w * 0.05][k], -h * 0.17 + k * h * 0.22, w * 0.62, [-0.12, 0.08, -0.05][k], A[0], [(WORDS.stamp || '').toUpperCase(), d], k + 1));
  });
}

const PIECES = {
  /** the identity: the mark, the knob, the colours as books, the type, the sign, the stamp */
  identity() {
    const W = 2400, H = 1500, ctx = surface(W, H, P.paper);
    wordmark(ctx, 120, 290, 150, P.ink, P.paper, 1);
    text(ctx, WORDS.descriptor, 124, 420, 'voice', 92, P.ink);
    // the knob, turning up
    [0, 0.5, 1].forEach((v, k) => {
      knob(ctx, 250 + k * 390, 700, 100, v, { knob: P.ink, notch: P.paper, ring: P.ink, hot: A[0] }, true);
      text(ctx, ['0', '5', '10'][k], 250 + k * 390, 880, 'code', 30, P.ink, { align: 'center', weight: 500 });
    });
    signPlate(ctx, 560, 1060, 880, -0.02, { plate: P.ink, text: P.paper }, 1, { ratio: 0.17 });
    stamp(ctx, 1250, 1050, 380, -0.1, A[0], [(WORDS.stamp || '').toUpperCase(), String(WORDS.stamps[2]).toUpperCase()], 4);
    // the type
    const faces = [['display', 'Aa', TYPE.display.family], ['voice', 'Aa', TYPE.voice.family], ['code', 'Aa', TYPE.code.family]];
    faces.forEach(([face, s, name], k) => {
      text(ctx, s, 120 + k * 400, 1360, face, 150, P.ink, face === 'code' ? { weight: 500 } : {});
      text(ctx, name, 124 + k * 400, 1420, 'code', 26, P.ink);
    });
    // the colours, as books on a shelf
    const names = Object.keys(D.palette), hexes = Object.values(D.palette);
    const sx = 1580, sw = 112, base = 1300;
    fillRR(ctx, sx - 40, base, 6 * (sw + 12) + 66, 30, 8, P.ink);
    hexes.forEach((hex, k) => {
      const h = [1040, 980, 1100, 1010, 1070, 960][k], x = sx + k * (sw + 12);
      fillRR(ctx, x, base - h, sw, h, 8, hex);
      if (hex.toLowerCase() === P.paper.toLowerCase()) { rr(ctx, x, base - h, sw, h, 8); ctx.lineWidth = 5; ctx.strokeStyle = P.ink; ctx.stroke(); }
      const fg = on(hex);
      fillRR(ctx, x + 18, base - h + 40, sw - 36, 10, 4, fg);
      fillRR(ctx, x + 18, base - 70, sw - 36, 10, 4, fg);
      with_(ctx, x + sw / 2, base - h / 2, -Math.PI / 2, 1, 1, () => {
        text(ctx, names[k], -h / 2 + 110, 14, 'display', 40, fg, { stretch: 'expanded' });
        text(ctx, hex.toUpperCase(), h / 2 - 110, 11, 'code', 28, fg, { align: 'right', weight: 500 });
      });
    });
  },
  /** the card and the slip */
  card() {
    const ctx = surface(2400, 1500, A[2]);
    dueSlip(ctx, 1640, 760, 720, 0.07);
    libraryCard(ctx, 860, 720, 1240, -0.06);
  },
  /** in place: the library's front, the banner, the shelter */
  street() {
    const W = 2400, H = 1500, ctx = surface(W, H, A[1]);
    // the library: steps, columns, the old name, the banner of the new sign
    const fx = 260, fw = 1300, top = 300, ground = 1220;
    fillRR(ctx, fx - 60, top - 90, fw + 120, 110, 10, P.paper);
    ctx.beginPath(); ctx.moveTo(fx - 80, top - 80); ctx.lineTo(fx + fw / 2, top - 280); ctx.lineTo(fx + fw + 80, top - 80); ctx.closePath(); ctx.fillStyle = P.paper; ctx.fill();
    ctx.beginPath(); ctx.moveTo(fx + 60, top - 105); ctx.lineTo(fx + fw / 2, top - 235); ctx.lineTo(fx + fw - 60, top - 105); ctx.closePath(); ctx.fillStyle = A[1]; ctx.fill();
    text(ctx, WORDS.labels.building.toUpperCase(), fx + fw / 2, top - 6, 'code', 54, P.ink, { align: 'center', weight: 500, track: 0.3 });
    fillRR(ctx, fx, top + 40, fw, ground - top - 40, 0, P.paper);
    for (let k = 0; k < 5; k++) fillRR(ctx, fx + 110 + k * 236, top + 80, 166, ground - top - 200, 83, P.ink);
    for (let k = 0; k < 4; k++) fillRR(ctx, fx - 40 - k * 40, ground - 80 + k * 30, fw + 80 + k * 80, 30, 4, P.paper);
    // the banner: the sign, turned around, three storeys tall
    const bw = 640;
    fillRR(ctx, fx + fw / 2 - bw / 2, top + 60, bw, 780, 10, A[0]);
    fillCircle(ctx, fx + fw / 2 - bw / 2 + 40, top + 100, 12, P.paper); fillCircle(ctx, fx + fw / 2 + bw / 2 - 40, top + 100, 12, P.paper);
    const ws = WORDS.line.split(' ');
    const bpx = Math.min(...ws.map((w) => fit(ctx, w, 'display', bw - 90, 150, 1, 20).px));
    ws.forEach((w, k) => text(ctx, w, fx + fw / 2, top + 300 + k * bpx * 1.2, 'display', bpx, on(A[0]), { align: 'center' }));
    wordmark(ctx, fx + fw / 2, top + 760, 44, P.paper, A[0], 1, { align: 'center' });
    // the pavement
    fillRR(ctx, 0, ground + 40, W, H - ground - 40, 0, P.ink);
    // the shelter, with volume one in it
    const sx = 1720, sy = 470;
    fillRR(ctx, sx - 40, sy - 70, 600, 50, 10, P.ink);
    fillRR(ctx, sx + 500, sy - 40, 30, ground + 40 - sy + 40, 6, P.ink);
    fillRR(ctx, sx - 20, sy - 20, 520, 780, 16, P.ink);
    ctx.drawImage(posterImage(480, 1), sx, sy, 480, 720);
    fillRR(ctx, sx + 520, sy + 520, 0, 0, 0, P.ink);
    // a tree-shaped bit of flat green would be a seventh colour: the street keeps to the six
  },
  /** six squares for the feed */
  social() {
    const W = 2400, H = 1600, S = 760, G = 40, ctx = surface(W, H, P.paper);
    const cell = (i, bg, fn) => {
      const x = 20 + (i % 3) * (S + G), y = 20 + Math.floor(i / 3) * (S + G);
      ctx.save(); rr(ctx, x, y, S, S, 18); ctx.clip(); ctx.fillStyle = bg; ctx.fillRect(x, y, S, S);
      ctx.translate(x, y); fn(); ctx.restore();
      if (bg.toLowerCase() === P.paper.toLowerCase()) { rr(ctx, x, y, S, S, 18); ctx.lineWidth = 4; ctx.strokeStyle = P.ink; ctx.stroke(); }
    };
    const say = (s, fg, y, px = 74) => {
      const f = fit(ctx, s, 'display', S - 110, px, 3, 30);
      f.lines.forEach((l, k) => text(ctx, l, 55, y + k * f.px * 1.02, 'display', f.px, fg));
    };
    cell(0, P.ink, () => {
      const shh = fit(ctx, 'Shh', 'display', S - 110, 300, 1, 40).px;
      text(ctx, 'Shh', 55, 380, 'display', shh, P.paper);
      fillRR(ctx, 30, 380 - shh * 0.36, 700, 40, 8, A[0]);
      say(WORDS.social[0], P.paper, 560, 60);
    });
    cell(1, A[0], () => {
      signPlate(ctx, S / 2, 300, 640, -0.04, { plate: P.ink, text: P.paper, string: P.ink }, 1, { strings: 300, ratio: 0.2 });
      wordmark(ctx, S / 2, 640, 56, on(A[0]), A[0], 1, { align: 'center' });
    });
    cell(2, A[1], () => {
      say(WORDS.social[1], on(A[1]), 150, 76);
      stamp(ctx, S / 2 + 60, 560, 420, -0.12, A[3], [WORDS.labels.overdue.toUpperCase(), WORDS.labels.play.toUpperCase()], 9);
    });
    cell(3, A[3], () => {
      with_(ctx, S / 2, 330, 0, 1, 1, () => drum(ctx, 520, { body: A[1], dark: P.ink, light: P.paper, hi: P.paper }));
      text(ctx, WORDS.line, S / 2, 690, 'display', 48, P.ink, { align: 'center', stretch: 'expanded' });
    });
    cell(4, P.paper, () => {
      spineLabel(ctx, 55, 70, 300, 4, '???', P.paper, P.ink);
      say(WORDS.social[2], P.ink, 440, 80);
    });
    cell(5, A[2], () => {
      knob(ctx, S / 2, 330, 170, 1, { knob: P.ink, notch: A[2], ring: P.ink, hot: A[0] }, true);
      text(ctx, WORDS.social[3], S / 2, 680, 'display', 64, P.ink, { align: 'center' });
    });
  },
  /** ?piece=poster&n=1 */
  poster(o) {
    const W = Number(o.w || 1600);
    const ctx = surface(W, Math.round(W * 1.5), P.paper);
    poster(ctx, W, Number(o.n || 1), o);
  },
  /** every instrument, to look at */
  instruments() {
    const ctx = surface(2400, 900, P.paper);
    ['tuba', 'drum', 'flute', 'trumpet'].forEach((name, k) => {
      const look = volumeLook(k + 1);
      fillRR(ctx, 30 + k * 590, 30, 560, 840, 20, look.bg);
      drawInstrument(ctx, name, 310 + k * 590, 450, name === 'flute' ? 380 : 480, look);
    });
  },
};
