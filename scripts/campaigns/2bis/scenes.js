// 2bis, the scenes. Each: {w, h, dur (s, 0 for a still), fps, draw(ctx, t)}. Stills first, then the films.
const SCENES = {};
const WHEN = 'Sunday 31 October';
const HOURS = '02:00 to 03:00, the second time';

// ============================================================================================ the identity
SCENES.identity = {
  w: 2400, h: 1350, dur: 0,
  draw(ctx) {
    const W = 2400, H = 1350;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    // the mark: a lit street-clock face, thirteen hours, at half past bis
    dial(ctx, 540, 560, 420, { m: 1, face: PLATE, color: NIGHT, ring: false, hA: 3.5 / 13, mA: 0.5 });
    // the wordmark and its line
    wordmark(ctx, 1080, 600, 560);
    text(ctx, 'The hour that happens twice.', 1092, 720, { size: 58, fam: SANS, weight: 700 });
    // the palette
    const sw = [['night', NIGHT, '#0b1838'], ['enamel', ENAMEL, '#1e3f94'], ['plate', PLATE, '#f4efe3'], ['sodium', SODIUM, '#ff8a1e']];
    sw.forEach(([n, c, hex], k) => {
      const x = 1092 + k * 300, y = 830;
      rrect(ctx, x, y, 270, 130, 10); ctx.fillStyle = c; ctx.fill();
      if (c === NIGHT) { ctx.lineWidth = 3; ctx.strokeStyle = alpha(PLATE, 0.5); ctx.stroke(); }
      text(ctx, n, x, y + 172, { size: 30, fam: SANS, weight: 700, color: c === SODIUM ? SODIUM : PLATE });
      text(ctx, hex, x, y + 210, { size: 26, fam: SANS, color: MUTED });
    });
    text(ctx, 'only what exists in the bis hour', 1992, 1080, { size: 24, fam: SANS, color: SODIUM });
    // the type
    text(ctx, '0123456789:', 1092, 1250, { size: 132, weight: 900 });
    text(ctx, 'Big Shoulders 800 to 900', 1100, 1300, { size: 24, fam: SANS, color: MUTED });
    para(ctx, 'Public Sans says the rest: plain, civic, readable at the end of a long night.', 1800, 1170, 520, { size: 30, lh: 1.3 });
    // small parts: the plate, the small mark, a timetable stamp
    plate(ctx, 150, 1110, 300, 140, '2', { bis: true });
    dial(ctx, 620, 1180, 72, { m: 1, nums: false, ring: PLATE, lw: 0.07, hA: 3.5 / 13, mA: 0.5 });
    stamp(ctx, 760, 1212, 84, '02:30');
  },
};

// ============================================================================================ the teaser
SCENES.clocks = {
  w: 2400, h: 1350, dur: 0,
  draw(ctx) {
    const W = 2400, H = 1350, ground = 1080;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    stars(ctx, W, 620, 70, 3, 0.45);
    // the far tower clock, in the skyline: thirteen hours too
    const city = makeCity(W, ground, 4, { towerX: 1880, towerW: 170, tall: 300 });
    ctx.fillStyle = DEEP; ctx.fillRect(1880 - 85, ground - 640, 170, 640); ctx.fillRect(1880 - 100, ground - 660, 200, 30);
    ctx.fillRect(1880 - 40, ground - 730, 80, 80); ctx.fillRect(1880 - 4, ground - 790, 8, 70);
    drawCity(ctx, city, (b, i, j) => (rnd(b.k * 31 + i, j, 77) < 0.12 ? -1 : 0), { window: WINDOW });
    // a few windows are lit, warm white (orange is not allowed yet)
    for (const b of city.b) for (let i = 0; i < b.cols; i++) for (let j = 0; j < b.rows; j++) {
      if (rnd(b.k * 31 + i, j, 77) < 0.1 && rnd(b.k * 97 + i, j, city.seed + 9) >= 0.18) {
        ctx.fillStyle = alpha(PLATE, 0.55); ctx.fillRect(b.x + (b.w - b.cols * 26) / 2 + 7 + i * 26, ground - b.h + 22 + j * 34, 12, 18);
      }
    }
    dial(ctx, 1880, ground - 520, 66, { m: 1, face: PLATE, color: NIGHT, ring: false, nums: false, hA: (10 + 47 / 60) / 13, mA: 47 / 60 });
    // pavement and rails
    ctx.fillStyle = DEEP; ctx.fillRect(0, ground, W, H - ground);
    ctx.fillStyle = '#0d1a3c'; ctx.fillRect(0, ground + 70, W, 8); ctx.fillRect(0, ground + 150, W, 8);
    // the street clock, close: a pole, a bracket, a lit face with thirteen hours
    const cx = 760, cy = 470, R = 300;
    ctx.fillStyle = '#16264f';
    ctx.fillRect(cx - 22, cy + R - 10, 44, ground - cy - R + 30);
    ctx.fillRect(cx - 60, ground - 40, 120, 50);
    ctx.fillRect(cx - 40, cy + R - 20, 80, 46);
    ctx.beginPath(); ctx.arc(cx, cy, R + 26, 0, TAU); ctx.fill();
    // the glow of a lit face, flat: two rings of plate at low alpha
    [1.5, 1.25].forEach((k, n) => { ctx.beginPath(); ctx.arc(cx, cy, R * k, 0, TAU); ctx.fillStyle = alpha(PLATE, 0.035 + n * 0.03); ctx.fill(); });
    ctx.beginPath(); ctx.arc(cx, cy, R + 26, 0, TAU); ctx.fillStyle = '#16264f'; ctx.fill();
    dial(ctx, cx, cy, R, { m: 1, face: PLATE, color: NIGHT, ring: false, hA: (10 + 47 / 60) / 13, mA: 47 / 60 });
  },
};

// ============================================================================================ the posters
// Each poster is drawn in a 1200 x 1800 sheet, so the street scene can paste it at any size.
function posterFoot(ctx, line, y = 1530) {
  text(ctx, line, 90, y, { size: 46, fam: SANS, weight: 700 });
  text(ctx, `${WHEN}. ${HOURS}.`, 90, y + 62, { size: 30, fam: SANS });
  text(ctx, 'Every door with the plate is open. Free.', 90, y + 104, { size: 30, fam: SANS });
  dial(ctx, 1050, y + 50, 70, { m: 1, nums: false, ring: PLATE, lw: 0.07, hA: 3.5 / 13, mA: 0.5 });
}
function posterHead(ctx, right) {
  wordmark(ctx, 90, 150, 92);
  text(ctx, right, 1110, 140, { size: 30, fam: SANS, weight: 700, align: 'right', color: PLATE });
}
const POSTERS = {
  sequence(ctx) {
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, 1200, 1800);
    posterHead(ctx, 'Sun 31.10');
    const s = 400;
    text(ctx, '2:00', 72, 600, { size: s, weight: 900, ls: -0.01 });
    const w = text(ctx, '2:00', 72, 1000, { size: s, weight: 900, color: SODIUM, ls: -0.01 });
    text(ctx, 'bis', 72 + w + 16, 1000, { size: s * 0.44, weight: 800, color: SODIUM });
    text(ctx, '3:00', 72, 1400, { size: s, weight: 900, ls: -0.01 });
    posterFoot(ctx, 'The hour that happens twice.');
  },
  meet(ctx) {
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, 1200, 1800);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1200, 1800); ctx.clip();
    dial(ctx, 820, 600, 700, { m: 1, face: PLATE, color: NIGHT, ring: false, hA: 3.5 / 13, mA: 0.5, numSize: 0.2 });
    ctx.restore();
    wordmark(ctx, 90, 150, 92);
    const y = 1440;
    text(ctx, 'See you at', 84, y, { size: 150, weight: 900 });
    const w = text(ctx, '2:30', 84, y + 150, { size: 150, weight: 900 });
    text(ctx, 'bis', 84 + w + 8, y + 150, { size: 66, weight: 800, color: SODIUM });
    text(ctx, `${WHEN}. ${HOURS}.`, 90, 1680, { size: 30, fam: SANS });
    text(ctx, 'Every door with the plate is open. Free.', 90, 1722, { size: 30, fam: SANS });
  },
  year(ctx) {
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, 1200, 1800);
    posterHead(ctx, '8,760 hours');
    // the year: one row a day, one dash an hour. 28 March loses its 02:00; 31 October gets 02:00bis, wedged in.
    const x0 = 150, y0 = 250, cw = 30, rh = 3.1, spring = 86, autumn = 303;
    const months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let d = 0;
    months.forEach((n, k) => { text(ctx, 'JFMAMJJASOND'[k], 104, y0 + (d + n / 2) * rh + 9, { size: 26, weight: 800, color: MUTED, align: 'center' }); d += n; });
    for (let day = 0; day < 365; day++) {
      const y = y0 + day * rh;
      for (let h = 0; h < 24; h++) {
        if (day === spring && h === 2) continue;
        let x = x0 + h * cw;
        if (day === autumn && h >= 2) x += cw;
        ctx.fillStyle = alpha(PLATE, 0.78);
        ctx.fillRect(x, y, cw - 7, 2);
      }
    }
    // 28 March: the hole where 02:00 should be
    const ys = y0 + spring * rh, ya = y0 + autumn * rh, gx = x0 + 2 * cw;
    ctx.fillStyle = NIGHT; ctx.fillRect(gx - 3, ys - 9, cw, 20);
    ctx.strokeStyle = PLATE; ctx.lineWidth = 3; ctx.strokeRect(gx - 3, ys - 9, cw - 1, 20);
    ctx.fillStyle = alpha(PLATE, 0.6); ctx.fillRect(x0 + 24 * cw + 4, ys + 1, 120 - 24, 2);
    text(ctx, '28.03', x0 + 24 * cw + 110, ys - 6, { size: 34, weight: 800 });
    text(ctx, '02:00 never', x0 + 24 * cw + 110, ys + 30, { size: 26, fam: SANS, color: MUTED });
    text(ctx, 'happens', x0 + 24 * cw + 110, ys + 60, { size: 26, fam: SANS, color: MUTED });
    // 31 October: one more, wedged in after the first 02:00; the rest of the row is pushed out
    ctx.fillStyle = SODIUM; ctx.fillRect(gx + cw - 2, ya - 7, cw + 3, 16);
    ctx.fillRect(x0 + 25 * cw + 4, ya + 1, 80 - 4, 2);
    text(ctx, '31.10', x0 + 24 * cw + 110, ya - 6, { size: 34, weight: 800, color: SODIUM });
    text(ctx, '02:00 again', x0 + 24 * cw + 110, ya + 30, { size: 26, fam: SANS, color: SODIUM });
    text(ctx, 'Sleep through', 84, 1495 - 20, { size: 120, weight: 900 });
    text(ctx, 'the other 8,759.', 84, 1600 - 10, { size: 120, weight: 900 });
    text(ctx, `One hour a year happens twice. ${WHEN}, 02:00bis.`, 90, 1672, { size: 30, fam: SANS });
    text(ctx, 'Every door with the plate is open. Free.', 90, 1714, { size: 30, fam: SANS });
  },
  programme(ctx) {
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, 1200, 1800);
    posterHead(ctx, 'Programme');
    // the hour's own dial: sixty minutes, an orange dot where something starts
    const cx = 600, cy = 600, R = 330;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = PLATE; ctx.stroke();
    for (let k = 0; k < 60; k++) {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((k / 60) * TAU); ctx.fillStyle = k % 5 ? alpha(PLATE, 0.45) : PLATE;
      ctx.fillRect(-(k % 5 ? 1.5 : 3), -R + 12, k % 5 ? 3 : 6, k % 5 ? 14 : 26); ctx.restore();
    }
    PROGRAMME.forEach(([mn]) => {
      const a = (mn / 60) * TAU, x = cx + Math.sin(a) * (R - 64), y = cy - Math.cos(a) * (R - 64);
      ctx.beginPath(); ctx.arc(x, y, 15, 0, TAU); ctx.fillStyle = SODIUM; ctx.fill();
      text(ctx, String(mn).padStart(2, '0'), cx + Math.sin(a) * (R + 44), cy - Math.cos(a) * (R + 44) + 13, { size: 36, weight: 800, align: 'center' });
    });
    text(ctx, '02:00', cx, cy + 14, { size: 140, weight: 900, align: 'center' });
    text(ctx, 'bis', cx, cy + 92, { size: 64, weight: 800, align: 'center', color: SODIUM });
    // the timetable
    const y = 1085, row = 47;
    PROGRAMME.forEach(([mn, what], k) => {
      stamp(ctx, 90, y + k * row, 38, `02:${String(mn).padStart(2, '0')}`, true);
      text(ctx, what, 260, y + k * row, { size: 30, fam: SANS });
    });
    text(ctx, '03:00', 90, y + 12 * row + 16, { size: 38, weight: 800, ls: 0.02 });
    text(ctx, 'The bell rings twice. It is over.', 260, y + 12 * row + 16, { size: 30, fam: SANS, weight: 700 });
  },
};
const PROGRAMME = [
  [0, 'Every plate lights. Line 2bis runs.'], [5, 'The observatory opens its dome.'], [10, 'Night swim at the Baths.'],
  [15, 'The museum, lights off, torches on.'], [20, 'A cactus flowers in the greenhouse.'], [25, 'The opera plays one act.'],
  [30, 'The library reads a chapter.'], [35, 'The bakery opens its ovens.'], [40, 'The planetarium: tonight’s sky.'],
  [45, 'Everyone to Clock Square.'], [50, 'The last swim. The dome closes.'], [55, 'The last tram of the hour.'],
];
for (const [k, f] of Object.entries(POSTERS)) SCENES[`poster-${k}`] = { w: 1200, h: 1800, dur: 0, draw: f };

// ============================================================================================ on the wall
SCENES.wall = {
  w: 2400, h: 1080, dur: 0,
  draw(ctx) {
    ctx.translate(0, -70);                       // the street from the lamp to the kerb: the posters are the subject
    const W = 2400, H = 1350, ground = 1110;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    // the wall, and the light of one streetlight on it (plate at low alpha: orange is for the bis hour only)
    ctx.fillStyle = '#0f1d47'; ctx.fillRect(0, 180, W, ground - 180);
    const g = ctx.createRadialGradient(1300, 120, 40, 1300, 300, 1300);
    g.addColorStop(0, alpha(PLATE, 0.11)); g.addColorStop(0.55, alpha(PLATE, 0.035)); g.addColorStop(1, alpha(PLATE, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 180, W, ground - 180);
    ctx.fillStyle = '#0c183d'; for (let y = 240; y < ground; y += 110) ctx.fillRect(0, y, W, 3);   // panel joints
    // six posters, pasted in a row, the way the street does it
    const order = ['sequence', 'meet', 'year', 'sequence', 'meet'], s = 0.36, pw = 1200 * s, ph = 1800 * s;
    order.forEach((k, n) => {
      const x = 330 + n * (pw + 16), y = 330;
      ctx.save(); ctx.translate(x, y); ctx.scale(s, s); POSTERS[k](ctx); ctx.restore();
      ctx.fillStyle = alpha('#000000', 0.18); ctx.fillRect(x, y + ph, pw, 10);
    });
    // the lamp
    ctx.fillStyle = '#1a2b5c'; ctx.fillRect(1290, 0, 20, 110); rrect(ctx, 1230, 100, 140, 34, 17); ctx.fill();
    ctx.fillStyle = PLATE; ctx.fillRect(1250, 130, 100, 8);
    // the pavement and the kerb, and the pool of lamplight
    ctx.fillStyle = DEEP; ctx.fillRect(0, ground, W, H - ground);
    ctx.beginPath(); ctx.ellipse(1300, ground + 120, 700, 90, 0, 0, TAU); ctx.fillStyle = alpha(PLATE, 0.025); ctx.fill();
    ctx.fillStyle = '#16264f'; ctx.fillRect(0, ground, W, 14);
    // the tram stop: a pole, and the dial as its sign
    ctx.fillStyle = '#1a2b5c'; ctx.fillRect(172, 330, 16, ground - 330 + 60);
    dial(ctx, 180, 330, 92, { m: 1, nums: false, face: ENAMEL, ring: PLATE, lw: 0.06, hA: 3.5 / 13, mA: 0.5 });
    rrect(ctx, 100, 450, 160, 64, 8); ctx.fillStyle = ENAMEL; ctx.fill();
    text(ctx, 'LINE', 120, 494, { size: 30, weight: 800 });
    wordmark(ctx, 186, 500, 44);
  },
};

// ============================================================================================ the plate on the door
SCENES.plate = {
  w: 2400, h: 1350, dur: 0,
  draw(ctx) {
    const W = 2400, H = 1350, ground = 1150;
    ctx.fillStyle = '#132355'; ctx.fillRect(0, 0, W, H);
    // stone courses
    ctx.fillStyle = '#10204d'; for (let y = 60; y < ground; y += 120) ctx.fillRect(0, y, W, 4);
    // windows above, dark
    [[300, 90], [1900, 90]].forEach(([x, y]) => { ctx.fillStyle = WINDOW; ctx.fillRect(x, y, 220, 300); ctx.fillStyle = '#132355'; ctx.fillRect(x + 104, y, 12, 300); ctx.fillRect(x, y + 140, 220, 12); });
    // the door: an arch, open; the light inside is orange (it is the bis hour)
    const dx = 820, dw = 560, dy = 330;
    ctx.fillStyle = '#0c1840';
    ctx.beginPath(); ctx.moveTo(dx - 40, ground); ctx.lineTo(dx - 40, dy + dw / 2); ctx.arc(dx + dw / 2, dy + dw / 2, dw / 2 + 40, Math.PI, 0); ctx.lineTo(dx + dw + 40, ground); ctx.fill();
    ctx.fillStyle = SODIUM;
    ctx.beginPath(); ctx.moveTo(dx, ground); ctx.lineTo(dx, dy + dw / 2); ctx.arc(dx + dw / 2, dy + dw / 2, dw / 2, Math.PI, 0); ctx.lineTo(dx + dw, ground); ctx.fill();
    // inside: a staircase, flat steps in a deeper orange
    ctx.fillStyle = '#e8701a';
    for (let k = 0; k < 7; k++) ctx.fillRect(dx + 150 + k * 40, ground - 60 - k * 60, dw - 150 - k * 40, 60);
    // the open leaf of the door, swung inward, cut by the arch
    ctx.save();
    ctx.beginPath(); ctx.moveTo(dx, ground); ctx.lineTo(dx, dy + dw / 2); ctx.arc(dx + dw / 2, dy + dw / 2, dw / 2, Math.PI, 0); ctx.lineTo(dx + dw, ground); ctx.clip();
    ctx.fillStyle = '#0a1638';
    ctx.beginPath(); ctx.moveTo(dx - 10, ground); ctx.lineTo(dx - 10, dy - 40); ctx.lineTo(dx + 120, dy + 40); ctx.lineTo(dx + 120, ground - 36); ctx.closePath(); ctx.fill();
    ctx.restore();
    // the pavement, and the light the door throws on it
    ctx.fillStyle = DEEP; ctx.fillRect(0, ground, W, H - ground);
    ctx.fillStyle = mix(DEEP, SODIUM, 0.82);
    ctx.beginPath(); ctx.moveTo(dx, ground); ctx.lineTo(dx + dw, ground); ctx.lineTo(dx + dw + 300, H); ctx.lineTo(dx - 200, H); ctx.fill();
    // the house number, and the plate beside it
    plate(ctx, 1500, 520, 270, 170, '14');
    plate(ctx, 1500, 720, 340, 170, '2', { bis: true });
    // a bell push
    rrect(ctx, 1500, 950, 60, 90, 8); ctx.fillStyle = '#0c1840'; ctx.fill();
    ctx.beginPath(); ctx.arc(1530, 995, 14, 0, TAU); ctx.fillStyle = PLATE; ctx.fill();
  },
};

// ============================================================================================ the line map
const STOPS = ['Central Station', 'Observatory', 'Municipal Baths', 'Clock Square', 'Museum', 'Greenhouse', 'Opera',
  'Market Square', 'Central Library', 'Cinema', 'Planetarium', 'University', 'Old Port'];
SCENES.line = {
  w: 2400, h: 1350, dur: 0,
  draw(ctx) {
    const W = 2400, H = 1350, cx = 760, cy = 675, R = 430;
    ctx.fillStyle = NIGHT; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.lineWidth = 34; ctx.strokeStyle = PLATE; ctx.stroke();
    STOPS.forEach((name, k) => {
      const a = (k / 13) * TAU, x = cx + Math.sin(a) * R, y = cy - Math.cos(a) * R, bis = k === 3;
      ctx.beginPath(); ctx.arc(x, y, bis ? 34 : 24, 0, TAU); ctx.fillStyle = bis ? SODIUM : NIGHT; ctx.fill();
      ctx.lineWidth = 9; ctx.strokeStyle = bis ? SODIUM : PLATE; ctx.stroke();
      const lx = cx + Math.sin(a) * (R + 70), ly = cy - Math.cos(a) * (R + 70) + 14;
      const align = Math.abs(Math.sin(a)) < 0.2 ? 'center' : Math.sin(a) > 0 ? 'left' : 'right';
      text(ctx, name, lx, ly + (Math.cos(a) < -0.9 ? 24 : 0), { size: 38, fam: SANS, weight: bis ? 700 : 400, color: bis ? SODIUM : PLATE, align });
    });
    // inside the ring: the clock's own hands, at half past bis
    hand(ctx, cx, cy, 3.5 / 13, R * 0.45, 26, alpha(PLATE, 0.18), 0);
    hand(ctx, cx, cy, 0.5, R * 0.78, 16, alpha(PLATE, 0.18), 0);
    // the tram, on the ring between Observatory and the Baths
    const ta = (1.55 / 13) * TAU;
    ctx.save(); ctx.translate(cx + Math.sin(ta) * R, cy - Math.cos(ta) * R); ctx.rotate(ta);
    rrect(ctx, -70, -26, 140, 52, 22); ctx.fillStyle = SODIUM; ctx.fill();
    ctx.fillStyle = NIGHT; for (let k = 0; k < 3; k++) ctx.fillRect(-52 + k * 38, -12, 26, 18);
    ctx.restore();
    // the legend
    const lx = 1640;
    text(ctx, 'LINE', lx, 470, { size: 120, weight: 900 });
    wordmark(ctx, lx + 250, 470, 120);
    para(ctx, 'One ring, thirteen stops, laid out like the dial. The extra stop is the square with the clock.', lx, 570, 640, { size: 36 });
    stamp(ctx, lx, 800, 64, '02:00'); text(ctx, 'to 03:00', lx + 250, 800, { size: 64, weight: 800 });
    text(ctx, 'A tram every five minutes. Free.', lx, 870, { size: 36, fam: SANS, weight: 700 });
  },
};

// ============================================================================================ the invitations
// Pick a minute and a door; the card draws itself, its own dial at that minute. Six of them.
const INVITES = [
  [5, 'The observatory, under the dome.', NIGHT], [10, 'The baths, lane three.', ENAMEL], [20, 'The greenhouse, by the cactus.', PLATE],
  [30, 'The library, chapter one.', ENAMEL], [45, 'Clock Square, under the clock.', NIGHT], [55, 'The last tram of the hour.', PLATE],
];
function invite(ctx, mn, place, bg) {
  const S = 720, ink = bg === PLATE ? NIGHT : PLATE;
  rrect(ctx, 0, 0, S, S, 28); ctx.fillStyle = bg; ctx.fill();
  wordmark(ctx, 56, 116, 72, { two: ink });
  if (bg === PLATE) dial(ctx, S - 140, 130, 88, { m: 1, nums: false, face: NIGHT, ring: false, color: PLATE, hA: (3 + mn / 60) / 13, mA: mn / 60 });
  else dial(ctx, S - 140, 130, 88, { m: 1, nums: false, face: PLATE, ring: false, color: NIGHT, hA: (3 + mn / 60) / 13, mA: mn / 60 });
  text(ctx, 'See you at', 50, 392, { size: 96, weight: 900, color: ink });
  const w = text(ctx, `2:${String(mn).padStart(2, '0')}`, 46, 590, { size: 190, weight: 900, color: ink });
  text(ctx, 'bis', 46 + w + 8, 590, { size: 84, weight: 800, color: SODIUM });
  text(ctx, place, 56, 664, { size: 34, fam: SANS, weight: 700, color: ink });
}
SCENES.invites = {
  w: 2400, h: 1640, dur: 0,
  draw(ctx) {
    ctx.fillStyle = DEEP; ctx.fillRect(0, 0, 2400, 1640);
    INVITES.forEach(([mn, place, bg], k) => {
      ctx.save(); ctx.translate(60 + (k % 3) * 780, 60 + Math.floor(k / 3) * 800); invite(ctx, mn, place, bg); ctx.restore();
    });
  },
};
