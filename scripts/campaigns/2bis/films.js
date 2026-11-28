// 2bis, the films. Pure functions of time. They move like the clock: snap, hold, snap; the minute hand wipes.
// Each film can list its sound cues (cues: [[t, kind, gain]]): sound.py synthesizes the soundtrack from them.

/** A time readout, centred, with an orange bis that pops. */
function readout(ctx, cx, y, size, time, bisPop = 0, color = PLATE) {
  const wt = measure(ctx, time, size, 900), wb = bisPop > 0 ? measure(ctx, 'bis', size * 0.44, 800) + size * 0.04 : 0;
  const x = cx - (wt + wb) / 2;
  text(ctx, time, x, y, { size, weight: 900, color });
  if (bisPop > 0) {
    ctx.save(); ctx.translate(x + wt + size * 0.04, y); ctx.scale(bisPop, bisPop);
    text(ctx, 'bis', 0, 0, { size: size * 0.44, weight: 800, color: SODIUM }); ctx.restore();
  }
}
/** Characters that change roll: the old one leaves, the new one arrives (dir 1: upward, forward; -1: downward, back). */
function rollText(ctx, cx, y, size, a, b, p, dir = 1, bisPop = 0) {
  if (p <= 0 || a === b) return readout(ctx, cx, y, size, a, bisPop);
  if (p >= 1) return readout(ctx, cx, y, size, b, bisPop);
  const wb = bisPop > 0 ? measure(ctx, 'bis', size * 0.44, 800) + size * 0.04 : 0;
  const W = measure(ctx, b, size, 900) + wb, x0 = cx - W / 2;
  let x = x0;
  const e = easeOutBack(p, 1.6), off = size * 0.95;
  for (let k = 0; k < b.length; k++) {
    const cw = measure(ctx, b[k], size, 900);
    if (a[k] === b[k]) text(ctx, b[k], x, y, { size, weight: 900 });
    else {
      ctx.save(); ctx.beginPath(); ctx.rect(x - 10, y - size * 0.82, cw + 20, size * 0.92); ctx.clip();
      text(ctx, a[k] || '', x, y - dir * off * e, { size, weight: 900 });
      text(ctx, b[k], x, y + dir * off * (1 - e), { size, weight: 900 });
      ctx.restore();
    }
    x += cw;
  }
  if (bisPop > 0) { ctx.save(); ctx.translate(x + size * 0.04, y); ctx.scale(bisPop, bisPop); text(ctx, 'bis', 0, 0, { size: size * 0.44, weight: 800, color: SODIUM }); ctx.restore(); }
}
/** The bell: a ring leaves the dial and fades. */
function pulse(ctx, cx, cy, R, dt, color = PLATE) {
  if (dt < 0 || dt > 0.8) return;
  const f = dt / 0.8;
  ctx.beginPath(); ctx.arc(cx, cy, R * (1 + 0.55 * easeOutCubic(f)), 0, TAU);
  ctx.lineWidth = R * 0.03 * (1 - f); ctx.strokeStyle = alpha(color === PLATE ? '#f4efe3' : color, 1 - f); ctx.stroke();
}
/** The share of the bis hour already used: a translucent orange sector on the face. */
function usedHour(ctx, cx, cy, R, frac) {
  if (frac <= 0) return;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + frac * TAU); ctx.closePath();
  ctx.fillStyle = alpha(SODIUM, 0.26); ctx.fill();
}

/**
 * The clock's state at time t in a "night" timeline: where the hands are, how far the dial has made room.
 * k: keyframes. Used by the logo loop and the film, so both tell the same night.
 */
function nightClock(t, k) {
  // k: {sec0: t when :57 shows, three: t of the first 03:00, back: [t0, t1] rewind, room: [t0, t1] morph,
  //     hour: [t0, t1] the bis hour plays, three2: second 03:00, close: [t0, t1] the dial closes}
  const st = { m: 0, bis: 0, h: 0, mn: 0, s: 0, used: 0, label: '02:59', labelBis: 0 };
  if (t < k.three + 0.3) {                             // 02:59:5x, ticking to three
    const sec = 60 - (k.three - k.sec0) / k.step + tickStep(Math.max(0, t - k.sec0), k.step);
    st.s = sec / 60; st.mn = (59 + clamp(sec - 59, 0, 1.2)) / 60; st.h = (2 + Math.min(1, st.mn)) / 12; st.label = t >= k.three ? '03:00' : '02:59';
    return st;
  }
  if (t < k.back[0]) { st.s = 0; st.mn = 0; st.h = 3 / 12; st.label = '03:00'; return st; }
  if (t < k.room[0]) {                                 // the clock goes back an hour
    const f = easeInOutCubic(ramp(t, k.back[0], k.back[1]));
    st.mn = -f; st.h = (3 - f) / 12; st.s = 0; st.label = f > 0.5 ? '02:00' : '03:00';
    return st;
  }
  if (t < k.hour[0]) {                                 // the dial makes room; the hour hand moves onto 2bis
    const f = ramp(t, k.room[0], k.room[1]);
    st.m = f; st.bis = easeOutBack(ramp(t, lerp(k.room[0], k.room[1], 0.35), lerp(k.room[0], k.room[1], 0.75)), 2.4);
    st.h = lerp(2 / 12, BIS13, easeOutBack(ramp(f, 0.25, 0.9), 1.4)); st.mn = 0; st.label = '02:00'; st.labelBis = st.bis;
    return st;
  }
  if (t < k.three2) {                                  // the bis hour, in twelve jumps of five minutes
    const steps = 12, each = (k.three2 - k.hour[0]) / steps;
    const j = Math.min(steps, tickStep(t - k.hour[0], each, 0.14));
    st.m = 1; st.bis = 1; st.mn = j / steps; st.h = (3 + j / steps) / 13; st.used = st.mn;
    const mins = Math.min(55, Math.floor((t - k.hour[0]) / each + 1e-6) * 5);
    st.label = `02:${String(mins).padStart(2, '0')}`; st.labelBis = 1;
    return st;
  }
  // the second three o'clock; then the dial closes
  const f = ramp(t, k.close[0], k.close[1]);
  st.m = 1 - easeInOutCubic(f); st.bis = 1 - easeInBack(ramp(t, k.close[0], lerp(k.close[0], k.close[1], 0.5)), 2);
  st.mn = 0; st.used = 1 - easeInCubic(ramp(t, k.close[0] - 0.25, k.close[0] + 0.15));
  st.h = lerp(4 / 13, 3 / 12, easeInOutCubic(f)); st.label = '03:00';
  return st;
}
function drawNightClock(ctx, cx, cy, R, st, o = {}) {
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = PLATE; ctx.fill();
  usedHour(ctx, cx, cy, R * 0.985, st.used);
  dial(ctx, cx, cy, R, { m: st.m, bis: st.bis, color: NIGHT, ring: false, hA: st.h, mA: st.mn, sA: o.seconds === false ? null : st.s, ...o });
}

// ============================================================================================ the logo, running (hero loop)
const DIAL_K = { sec0: 0, step: 0.5, three: 1.5, back: [1.85, 2.55], room: [2.6, 3.6], hour: [3.6, 7.0], three2: 7.0, close: [7.55, 8.35] };
SCENES.dial = {
  w: 1440, h: 1440, dur: 10,
  draw(ctx, t) {
    const W = 1440, cx = 720, cy = 636, R = 405;   // dial, halo and readout inside the middle 4:3 band (y 180 to 1260): the homepage card and the page crop to it
    const scene = (tt) => {
      ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, W);
      const st = nightClock(tt, DIAL_K);
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, TAU); ctx.fillStyle = alpha(PLATE, 0.04); ctx.fill();
      drawNightClock(ctx, cx, cy, R, st);
      [1.5, 7.0, 7.35].forEach((b) => pulse(ctx, cx, cy, R, tt - b));
      // the readout under the dial: rolls forward, and back when the clock goes back
      const y = 1238, size = 170;
      if (tt >= 1.5 - 0.15 && tt < 1.5 + 0.3) rollText(ctx, cx, y, size, '02:59', '03:00', ramp(tt, 1.5, 1.5 + 0.22), 1);
      else if (tt >= 2.1 && tt < 2.45) rollText(ctx, cx, y, size, '03:00', '02:00', ramp(tt, 2.1, 2.35), -1);
      else readout(ctx, cx, y, size, st.label, st.labelBis);
    };
    // after the second three, the minute hand wipes the night back to 02:59:57, and it starts again
    const p = easeInOutCubic(ramp(t, 8.6, 9.5));
    wipe(ctx, W, W, p, () => scene(Math.min(t, 8.6)), () => scene(0), { cx, cy, w: 14 });
  },
};

// ============================================================================================ the story (9:16)
SCENES.story = {
  w: 1080, h: 1920, dur: 8,
  draw(ctx, t) {
    const W = 1080, H = 1920;
    const frame = (tt) => {
      ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
      stars(ctx, W, 1100, 40, 11, 0.4);
      // the skyline: the windows turn orange, in ticks, when the hour starts
      const city = STORY_CITY;
      drawCity(ctx, city, (b, i, j) => (rnd(b.k * 13 + i, j, 5) < (Math.floor(ramp(tt, 3.0, 3.8) * 6) / 6) * 0.75 ? 1 : 0));
      text(ctx, 'Sunday 31 October', W / 2, 330, { size: 44, fam: SANS, weight: 700, align: 'center' });
      const y = 700, size = 360;
      const bis = easeOutBack(ramp(tt, 2.75, 3.0), 2.6);
      if (tt < 0.8) readout(ctx, W / 2, y, size, '2:58');
      else if (tt < 1.6) rollText(ctx, W / 2, y, size, '2:58', '2:59', ramp(tt, 0.8, 1.0), 1);
      else if (tt < 2.2) rollText(ctx, W / 2, y, size, '2:59', '3:00', ramp(tt, 1.6, 1.8), 1);
      else rollText(ctx, W / 2, y, size, '3:00', '2:00', ramp(tt, 2.2, 2.5), -1, bis);
      // the notification
      const f = easeOutBack(ramp(tt, 3.4, 3.75), 1.2), cy = lerp(H + 40, 880, f);
      if (f > 0) {
        rrect(ctx, 70, cy, W - 140, 300, 40); ctx.fillStyle = ENAMEL; ctx.fill();
        ctx.beginPath(); ctx.arc(150, cy + 80, 40, 0, TAU); ctx.fillStyle = NIGHT; ctx.fill();
        dial(ctx, 150, cy + 80, 40, { m: 1, nums: false, ring: PLATE, lw: 0.08, hA: BIS13, mA: 0, color: PLATE });
        wordmark(ctx, 214, cy + 98, 54);
        text(ctx, 'now', W - 120, cy + 94, { size: 34, fam: SANS, color: '#b9c4e6', align: 'right' });
        text(ctx, 'The hour is open. Every door with', 110, cy + 180, { size: 40, fam: SANS });
        const w = text(ctx, 'the plate. See you at 2:30', 110, cy + 236, { size: 40, fam: SANS, weight: 700 });
        text(ctx, 'bis.', 110 + w + 4, cy + 236, { size: 40, fam: SANS, color: SODIUM, weight: 700 });
      }
    };
    const p = easeInOutCubic(ramp(t, 6.7, 7.5));
    wipe(ctx, W, H, p, () => frame(Math.min(t, 6.7)), () => frame(0), { cx: W / 2, cy: 620, w: 12 });
  },
};
const STORY_CITY = makeCity(1080, 1920, 21, { tower: false, tall: 420 });

// ============================================================================================ the opening film
// 36 s at 60 fps, with sound. The night of the second 02:00, in one breath.
const FILM_K = { sec0: 0, step: 1, three: 4, back: [4.45, 5.35], room: [5.9, 6.9], hour: [99, 100], three2: 100, close: [100, 101] };
const FILM_CITY = makeCity(1920, 1080 - 120, 8, { towerX: 960, towerW: 190, tall: 400 });
const FILM_END_K = { sec0: 25.5 - 1, step: 1, three: 28, back: [99, 99], room: [99, 99], hour: [99, 99], three2: 99, close: [99, 99] };

function cityNight(ctx, t, o) {
  // o: {lit (0..1 share of windows orange), wave (0..1 lights going off from the tower outwards), clock: st, R}
  const W = 1920, H = 1080, g = 1080 - 120;
  ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
  stars(ctx, W, 520, 90, 2, 0.5);
  const city = FILM_CITY;
  const litF = (b, i, j) => {
    const r = rnd(b.k * 13 + i, j, 3);
    let v = r < o.lit * 0.8 ? 1 : 0;
    if (o.wave > 0) { const d = Math.abs(b.x + b.w / 2 - 960) / 1000; if (o.wave > d) v = 0; }
    if (o.white && r > 0.93) return -1;
    return v;
  };
  drawCity(ctx, city, litF);
  if (o.white) for (const b of city.b) for (let i = 0; i < b.cols; i++) for (let j = 0; j < b.rows; j++)
    if (rnd(b.k * 13 + i, j, 3) > 0.93 && rnd(b.k * 97 + i, j, city.seed + 9) >= 0.18) { ctx.fillStyle = alpha(PLATE, 0.5 * o.white); ctx.fillRect(b.x + (b.w - b.cols * 26) / 2 + 7 + i * 26, g - b.h + 22 + j * 34, 12, 18); }
  // the tower: a shaft, a cornice, the clock
  ctx.fillStyle = DEEP; ctx.fillRect(960 - 110, g - 700, 220, 700); ctx.fillRect(960 - 140, g - 722, 280, 28);
  ctx.fillRect(960 - 56, g - 800, 112, 80); ctx.fillRect(960 - 6, g - 880, 12, 82);
  ctx.fillStyle = DEEP; ctx.fillRect(0, g, W, H - g);
  ctx.fillStyle = '#0d1a3c'; ctx.fillRect(0, g + 50, W, 6); ctx.fillRect(0, g + 100, W, 6);
  return { cx: 960, cy: g - 520, R: 165 };
}
function filmCaption(ctx, time, line, t0, t) {
  const f = ramp(t, t0, t0 + 0.12);
  if (f <= 0) return;
  stamp(ctx, 90, 140, 72, time);
  text(ctx, line, 90, 1080 - 80, { size: 44, fam: SANS, weight: 700 });
}

// --- the vignettes: each a place, opening on the tick -------------------------------------------------------
const V = {
  observatory(ctx, t) {            // t from 0 at the vignette's start
    const W = 1920, H = 1080;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    stars(ctx, W, 800, 160, 31, 0.3 + 0.5 * (Math.floor(t * 2) % 2 ? 1 : 0.8));
    ctx.fillStyle = DEEP; ctx.beginPath(); ctx.ellipse(960, 1240, 1400, 420, 0, Math.PI, 0); ctx.fill();
    const open = easeOutBack(ramp(t, 0.5, 0.75), 2) * 0.5 + easeOutBack(ramp(t, 1.0, 1.25), 2) * 0.5;
    // the drum and the dome
    ctx.fillStyle = '#16264f'; ctx.fillRect(660, 600, 600, 300);
    ctx.save(); ctx.beginPath(); ctx.arc(960, 600, 300, Math.PI, 0); ctx.closePath(); ctx.clip();
    ctx.fillStyle = PLATE; ctx.fillRect(660, 290, 600, 320);
    const slit = 30 + 170 * open;
    ctx.fillStyle = SODIUM; ctx.fillRect(960 - slit / 2, 290, slit, 320);
    ctx.restore();
    // the telescope rises through the slit
    const tilt = easeOutBack(ramp(t, 1.5, 1.85), 1.8);
    ctx.save(); ctx.translate(960, 560); ctx.rotate(lerp(0.9, 0.35, tilt));
    rrect(ctx, -38, -330 * tilt - 30, 76, 330 * tilt + 30, 14); ctx.fillStyle = NIGHT; ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#0f1d47'; ctx.fillRect(900, 760, 120, 140);
  },
  baths(ctx, t) {
    const W = 1920, H = 1080;
    ctx.fillStyle = '#0a1534'; ctx.fillRect(0, 0, W, H);
    const px = 260, py = 170, pw = 1400, ph = 740;
    ctx.fillStyle = ENAMEL; ctx.fillRect(px, py, pw, ph);
    for (let k = 1; k < 6; k++) for (let x = px; x < px + pw; x += 40) { ctx.fillStyle = k === 3 ? SODIUM : PLATE; ctx.fillRect(x, py + k * ph / 6 - 3, 22, 6); }
    // the lights come on in the water, row by row, on the tick
    const rows = Math.floor(ramp(t, 0.2, 0.9) * 4 + 1e-6);
    for (let k = 0; k < rows; k++) { ctx.fillStyle = alpha(PLATE, 0.08); ctx.fillRect(px, py + k * ph / 4, pw, ph / 4 - 40); }
    // a swimmer down lane three: an orange cap, arms on the beat
    const sx = px + 80 + (pw - 200) * easeInOutCubic(ramp(t, 0.6, 2.9)), sy = py + 2.5 * ph / 6;
    for (let r = 0; r < 4; r++) {
      const dt = t - 0.6 - r * 0.35; if (dt < 0) continue;
      const rx = px + 80 + (pw - 200) * easeInOutCubic(ramp(t - r * 0.35, 0.6, 2.9));
      ctx.beginPath(); ctx.arc(rx - 40, sy, 30 + 30 * r, -1.2, 1.2); ctx.lineWidth = 4; ctx.strokeStyle = alpha(PLATE, 0.35 - r * 0.08); ctx.stroke();
    }
    const arm = Math.sin(t * TAU * 2) * 40;
    ctx.fillStyle = PLATE; ctx.fillRect(sx - 100, sy - 24 + arm * 0.6, 110, 20); ctx.fillRect(sx - 100, sy + 4 - arm * 0.6, 110, 20);
    ctx.beginPath(); ctx.arc(sx, sy, 40, 0, TAU); ctx.fillStyle = SODIUM; ctx.fill();
  },
  greenhouse(ctx, t) {
    const W = 1920, H = 1080;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    // the glass house, in white lines
    ctx.strokeStyle = alpha(PLATE, 0.5); ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(460, 940); ctx.lineTo(460, 480); ctx.arc(960, 480, 500, Math.PI, 0); ctx.lineTo(1460, 940); ctx.stroke();
    for (let x = 560; x < 1460; x += 100) { ctx.beginPath(); ctx.moveTo(x, 940); ctx.lineTo(x, 480 - Math.sqrt(Math.max(0, 500 * 500 - (x - 960) ** 2)) + 10); ctx.stroke(); }
    ctx.fillStyle = DEEP; ctx.fillRect(0, 940, W, 140);
    // the cactus
    ctx.fillStyle = '#1f6b5b';
    rrect(ctx, 920, 560, 80, 380, 40); ctx.fill();
    rrect(ctx, 820, 660, 60, 200, 30); ctx.fill(); ctx.fillRect(850, 820, 80, 40);
    rrect(ctx, 1040, 620, 60, 170, 30); ctx.fill(); ctx.fillRect(990, 760, 80, 40);
    // the flower opens, petal by petal, on the tick
    const n = 10;
    for (let k = 0; k < n; k++) {
      const f = easeOutBack(ramp(t, 0.5 + k * 0.08, 0.75 + k * 0.08), 2.2);
      if (f <= 0) continue;
      ctx.save(); ctx.translate(960, 540); ctx.rotate((k / n) * TAU); ctx.scale(f, f);
      ctx.beginPath(); ctx.ellipse(0, -90, 34, 90, 0, 0, TAU); ctx.fillStyle = PLATE; ctx.fill();
      ctx.restore();
    }
    const c = easeOutBack(ramp(t, 1.4, 1.7), 2.4);
    if (c > 0) { ctx.beginPath(); ctx.arc(960, 540, 44 * c, 0, TAU); ctx.fillStyle = SODIUM; ctx.fill(); }
  },
  library(ctx, t) {
    const W = 1920, H = 1080;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    // shelves of spines; one by one some turn orange
    for (let r = 0; r < 4; r++) {
      let x = 80;
      for (let k = 0; x < W - 80; k++) {
        const w = 26 + rnd(k, r, 41) * 30, h = 150 + rnd(k, r, 42) * 50;
        const on = rnd(k, r, 43) < 0.12 && t > 0.3 + rnd(k, r, 44) * 1.5;
        ctx.fillStyle = on ? SODIUM : rnd(k, r, 45) < 0.5 ? '#16264f' : '#1c2f5e';
        ctx.fillRect(x, 60 + r * 250 + (200 - h), w, h);
        x += w + 4;
      }
      ctx.fillStyle = DEEP; ctx.fillRect(60, 60 + r * 250 + 200, W - 120, 18);
    }
    // the open book, pages turning on the tick
    ctx.fillStyle = alpha(NIGHT, 0.82); ctx.fillRect(0, 0, W, H);
    const bx = 960, by = 560, pw = 560, ph = 400;
    ctx.fillStyle = PLATE;
    ctx.beginPath(); ctx.moveTo(bx, by - ph / 2); ctx.lineTo(bx - pw, by - ph / 2 + 30); ctx.lineTo(bx - pw, by + ph / 2 + 30); ctx.lineTo(bx, by + ph / 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(bx, by - ph / 2); ctx.lineTo(bx + pw, by - ph / 2 + 30); ctx.lineTo(bx + pw, by + ph / 2 + 30); ctx.lineTo(bx, by + ph / 2); ctx.fill();
    for (let l = 0; l < 8; l++) { ctx.fillStyle = alpha(NIGHT, 0.25); ctx.fillRect(bx - pw + 70, by - ph / 2 + 80 + l * 38, pw - 130, 10); ctx.fillRect(bx + 60, by - ph / 2 + 80 + l * 38, pw - 130, 10); }
    for (let k = 0; k < 4; k++) {
      const f = easeInOutCubic(ramp(t, 0.4 + k * 0.5, 0.75 + k * 0.5));
      if (f <= 0 || f >= 1) continue;
      const x = bx + pw * Math.cos(f * Math.PI), lift = Math.sin(f * Math.PI) * 60;
      ctx.beginPath(); ctx.moveTo(bx, by - ph / 2); ctx.lineTo(x, by - ph / 2 + 30 - lift); ctx.lineTo(x, by + ph / 2 + 30 - lift); ctx.lineTo(bx, by + ph / 2);
      ctx.fillStyle = mix(PLATE, '#c9c3b4', Math.abs(Math.cos(f * Math.PI))); ctx.fill();
    }
    ctx.fillStyle = SODIUM; ctx.fillRect(bx - 3, by - ph / 2, 6, ph);
  },
  tram(ctx, t) {
    const W = 1920, H = 1080, g = 860;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    // the square: low buildings with orange windows, the wire above, the rails below
    const c = TRAM_CITY;
    drawCity(ctx, c, (b, i, j) => (rnd(b.k * 13 + i, j, 3) < 0.6 ? 1 : 0));
    ctx.fillStyle = DEEP; ctx.fillRect(0, g, W, H - g);
    ctx.fillStyle = alpha(PLATE, 0.4); ctx.fillRect(0, 300, W, 3);
    ctx.fillStyle = '#0d1a3c'; ctx.fillRect(0, g + 60, W, 8);
    // the stop
    ctx.fillStyle = '#1a2b5c'; ctx.fillRect(452, 430, 16, g - 430);
    dial(ctx, 460, 430, 70, { m: 1, nums: false, face: ENAMEL, ring: PLATE, lw: 0.07, hA: (3 + 0.75) / 13, mA: 0.75 });
    // the tram glides in and stops, then its doors open on the tick
    const x = lerp(2000, 640, easeOutCubic(ramp(t, 0.1, 1.2)));
    rrect(ctx, x, g - 300, 1100, 270, 40); ctx.fillStyle = SODIUM; ctx.fill();
    ctx.fillStyle = PLATE; ctx.fillRect(x + 360, 300, 6, g - 300 - 300); ctx.fillRect(x + 300, 300, 130, 6);
    for (let k = 0; k < 6; k++) { ctx.fillStyle = NIGHT; ctx.fillRect(x + 60 + k * 170, g - 260, 120, 110); }
    const d = easeOutBack(ramp(t, 1.6, 1.8), 2);
    [x + 300, x + 760].forEach((dx) => { ctx.fillStyle = mix(SODIUM, NIGHT, d * 0.85); ctx.fillRect(dx, g - 280, 110, 250); });
    text(ctx, 'LINE', x + 920, g - 70, { size: 46, weight: 900, color: NIGHT });
    wordmark(ctx, x + 1010, g - 70, 64, { two: NIGHT, bis: NIGHT });
    ctx.fillStyle = '#0b1530'; [x + 150, x + 950].forEach((wx) => { ctx.beginPath(); ctx.arc(wx, g - 26, 34, 0, TAU); ctx.fill(); });
  },
};
const TRAM_CITY = makeCity(1920, 860, 15, { tower: false, tall: 160 });
const VIGNETTES = [
  [9.6, 'observatory', '02:05', 'The observatory opens its dome.'],
  [12.6, 'baths', '02:10', 'Night swim at the Baths.'],
  [15.6, 'greenhouse', '02:20', 'A cactus flowers in the greenhouse.'],
  [18.6, 'library', '02:30', 'The library reads a chapter.'],
  [21.6, 'tram', '02:45', 'Everyone to Clock Square. A tram every five minutes.'],
];
const WIPE = 0.5;

SCENES.film = {
  w: 1920, h: 1080, dur: 36,
  cues: [],
  draw(ctx, t) {
    const W = 1920, H = 1080;
    // --- 0 to 9.6: the city, three o'clock, the clock goes back, the dial makes room, the windows turn orange
    const opening = (tt) => {
      const st = nightClock(tt, FILM_K);
      const zoomIn = easeInOutCubic(ramp(tt, 5.0, 5.8)), zoomOut = easeInOutCubic(ramp(tt, 7.2, 8.0));
      const z = zoomIn * (1 - zoomOut);
      const lit = Math.floor(ramp(tt, 8.0, 9.5) * 6 + 1e-6) / 6;
      ctx.save();
      const k = lerp(1, 2.3, z), fx = 960, fy = 1080 - 120 - 520;
      ctx.translate(lerp(fx, 960, z), lerp(fy, 540, z)); ctx.scale(k, k); ctx.translate(-fx, -fy);
      const c = cityNight(ctx, tt, { lit, wave: 0, white: 1 - ramp(tt, 4.0, 4.3) });
      drawNightClock(ctx, c.cx, c.cy, c.R, st);
      pulse(ctx, c.cx, c.cy, c.R, tt - 4.0);
      ctx.restore();
      if (tt >= 8.0) filmCaption(ctx, '02:00', 'Every door with the plate opens.', 8.0, tt);
      else if (tt >= 5.9) { stamp(ctx, 90, 140, 72, '02:00', false); text(ctx, 'It is two o\u2019clock again.', 90, 1080 - 80, { size: 44, fam: SANS, weight: 700 }); }
      else if (tt >= 4.0) { stamp(ctx, 90, 140, 72, '03:00', false); text(ctx, 'The clocks go back an hour.', 90, 1080 - 80, { size: 44, fam: SANS, weight: 700 }); }
      else if (tt >= 0.3) { stamp(ctx, 90, 140, 72, '02:59', false); text(ctx, 'The last Sunday of October.', 90, 1080 - 80, { size: 44, fam: SANS, weight: 700 }); }
    };
    // --- 24.6 to 29.5: back to the city at 02:59bis; three o'clock, twice; the lights go out
    const closing = (tt) => {
      const s60 = 56 + tickStep(Math.max(0, tt - 24), 1), live = tt < 28.3;
      const sec = Math.min(59, Math.floor(s60 + 1e-6));
      const cl = ramp(tt, 29.0, 29.8);
      const mn = live ? (59 + clamp(s60 - 59, 0, 1.2)) / 60 : 0;
      const st = { m: 1 - easeInOutCubic(cl), bis: 1 - easeInBack(ramp(tt, 29.0, 29.4), 2), s: live ? s60 / 60 : 0,
        used: tt < 28.8 ? 59 / 60 : 1 - easeInCubic(ramp(tt, 28.8, 29.1)),
        mn, h: tt < 29 ? (3 + Math.min(1, mn)) / 13 : lerp(4 / 13, 3 / 12, easeInOutCubic(cl)) };
      const wave = Math.floor(ramp(tt, 28.4, 29.3) * 8) / 8;
      const c = cityNight(ctx, tt, { lit: 1, wave, white: 0 });
      drawNightClock(ctx, c.cx, c.cy, c.R, st);
      pulse(ctx, c.cx, c.cy, c.R, tt - 28.0); pulse(ctx, c.cx, c.cy, c.R, tt - 29.0);
      if (tt < 28) filmCaption(ctx, `02:${sec}`, 'The last seconds of the hour.', 24.6, tt);
      else { stamp(ctx, 90, 140, 72, '03:00', false); text(ctx, 'The bell rings twice. It is over.', 90, 1080 - 80, { size: 44, fam: SANS, weight: 700 }); }
    };
    // --- 29.8 to 36: the end card
    const endcard = (tt) => {
      ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
      const a = easeOutBack(ramp(tt, 30.0, 30.3), 1.8);
      if (a > 0) {
        ctx.save(); ctx.translate(560, 540); ctx.scale(a, a);
        const sec = (tickStep(Math.max(0, tt - 30.0), 1) % 60) / 60;
        dial(ctx, 0, 0, 330, { m: 1, face: PLATE, color: NIGHT, ring: false, hA: 3.5 / 13, mA: 0.5, sA: sec });
        ctx.restore();
      }
      if (tt >= 30.5) wordmark(ctx, 1000, 520, 330, { pop: easeOutBack(ramp(tt, 30.8, 31.0), 2.4) });
      if (tt >= 31.3) text(ctx, 'The hour that happens twice.', 1010, 650, { size: 60, fam: SANS, weight: 700 });
      if (tt >= 31.8) { text(ctx, `${WHEN}.`, 1010, 735, { size: 42, fam: SANS }); text(ctx, `${HOURS}.`, 1010, 790, { size: 42, fam: SANS }); }
      if (tt >= 32.4) { const w = text(ctx, 'See you at 2', 1010, 910, { size: 84, weight: 900 }); text(ctx, 'bis.', 1010 + w + 4, 910, { size: 84, weight: 900, color: SODIUM }); }
    };

    if (t < VIGNETTES[0][0]) return opening(t);
    // the vignettes, each wiped in by the minute hand from the one before
    for (let n = 0; n < VIGNETTES.length; n++) {
      const [t0, name, time, line] = VIGNETTES[n];
      const next = n + 1 < VIGNETTES.length ? VIGNETTES[n + 1][0] : 24.6;
      if (t >= t0 && t < next) {
        const prev = n ? () => { V[VIGNETTES[n - 1][1]](ctx, t - VIGNETTES[n - 1][0]); filmCaption(ctx, VIGNETTES[n - 1][2], VIGNETTES[n - 1][3], 0, 1); } : () => opening(t);
        const cur = () => { V[name](ctx, t - t0); filmCaption(ctx, time, line, 0, 1); };
        return wipe(ctx, W, H, easeInOutCubic(ramp(t, t0, t0 + WIPE)), prev, cur, { w: 12 });
      }
    }
    if (t < 29.8) {
      const last = VIGNETTES[VIGNETTES.length - 1];
      return wipe(ctx, W, H, easeInOutCubic(ramp(t, 24.6, 24.6 + WIPE)), () => { V[last[1]](ctx, t - last[0]); filmCaption(ctx, last[2], last[3], 0, 1); }, () => closing(t), { w: 12 });
    }
    return wipe(ctx, W, H, easeInOutCubic(ramp(t, 29.8, 30.0 + 0.1)), () => closing(t), () => endcard(t), { w: 12 });
  },
};
// The film's sound: [time, kind, gain]. sound.py turns these into a soundtrack.
SCENES.film.cues = [
  ...[0, 1, 2, 3].map((s) => [s, 'tick', 0.5]), [4, 'bell', 0.7], [4.45, 'rewind', 0.8], [6.25, 'bis', 0.9],
  ...[0, 1, 2, 3, 4, 5].map((k) => [8.0 + k * 0.25, 'switch', 0.5]),
  ...VIGNETTES.map(([t0]) => [t0, 'wipe', 0.6]), [24.6, 'wipe', 0.6], [29.8, 'wipe', 0.5],
  [10.1, 'slide', 0.6], [10.6, 'slide', 0.6], [11.1, 'chime', 0.4], [13.2, 'splash', 0.6], [14.4, 'splash', 0.4],
  [16.1, 'chime', 0.5], [17.0, 'chime', 0.7], ...[0, 1, 2, 3].map((k) => [19.0 + k * 0.5, 'page', 0.6]),
  [21.7, 'tram', 0.5], [22.9, 'ding', 0.8], [23.2, 'ding', 0.8], [23.2 + 0.0, 'doors', 0.4],
  ...[25, 26, 27].map((s) => [s, 'tick', 0.5]), [28, 'bell', 0.7], [29, 'bell', 0.7],
  [30.0, 'tick', 0.5], [30.8, 'bis', 0.8], [32.4, 'end', 0.9],
  ['pad', 7.0, 28.6],
];
