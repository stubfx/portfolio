// The pencil (docs/DESIGN.md section 8): the mouse draws graphite on the paper, behind the text; it scrolls with the
// page and fades from its tail. Smooth curves through every sample; a paper-tooth texture. Mouse only; decorative.
const LIFE = 6000;   // ms a mark lasts (Luca: "2x")
const STEADY = 0.4;  // how far each sample moves the tip toward the mouse (1: no steadying)
const root = globalThis.document?.documentElement; // absent when a test imports the nib

// The nib: from the last point and the hand's speed (px/ms) to the next point's width and touch. Quick is thinner and
// lighter (Luca: "the faster i move, the lighter the touch!"). A quick hand's events land unevenly in time, so its
// measured speed jitters: the speed is steadied first, then width and touch ease, so neither leaves bumps (Luca).
export const START = { w: 4, a: 0.85, v: 0 };
export function nib(prev, speed) {
  const v = prev.v + (speed - prev.v) * 0.5;
  const ease = (x, to) => x + (to - x) * 0.3;
  return { v, w: ease(prev.w, Math.min(5.2, Math.max(2.2, 5.2 - v))), a: ease(prev.a, Math.min(1, Math.max(0.25, 1.1 - 0.3 * v))) };
}

if (root && !root.classList.contains('world') && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const c = document.createElement('canvas');
  c.className = 'pencil';
  c.setAttribute('aria-hidden', 'true');
  document.body.prepend(c);
  const ctx = c.getContext('2d');
  let dpr = 1;
  let grain = null;
  const strokes = [];
  let pen = null; // the steadied pencil tip, in page coordinates
  let frame = 0;

  const size = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    c.width = Math.round(innerWidth * dpr);
    c.height = Math.round(innerHeight * dpr);
    texture();
  };
  // graphite: holes and an uneven deposit where the paper's tooth catches it
  function texture() {
    const n = 64;
    const t = document.createElement('canvas');
    t.width = t.height = n;
    const tc = t.getContext('2d');
    tc.fillStyle = getComputedStyle(root).getPropertyValue('--pencil').trim() || '#3a3d52';
    const [r, g, b] = (tc.fillStyle.match(/[0-9a-f]{2}/gi) ?? ['3a', '3d', '52']).map((h) => parseInt(h, 16));
    const img = tc.createImageData(n, n);
    for (let i = 0; i < n * n; i++) {
      const v = Math.random();
      img.data.set([r, g, b, v < 0.1 ? 0 : 255 * (0.55 + 0.45 * Math.random())], i * 4);
    }
    tc.putImageData(img, 0, 0);
    grain = ctx.createPattern(t, 'repeat');
    grain.setTransform(new DOMMatrix([1 / dpr, 0, 0, 1 / dpr, 0, 0])); // one texture pixel per device pixel
  }

  function draw() {
    frame = 0;
    const now = performance.now();
    for (const s of strokes) while (s.length && now - s[0].t > LIFE) s.shift();
    for (let i = strokes.length - 1; i >= 0; i--) if (!strokes[i].length) strokes.splice(i, 1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.setTransform(dpr, 0, 0, dpr, -scrollX * dpr, -scrollY * dpr); // page coordinates: the marks move with the page
    ctx.strokeStyle = grain;
    ctx.lineCap = 'butt'; // flat ends: the pieces meet on the curve; round ones overlap into beads
    ctx.lineJoin = 'round';
    for (const s of strokes) {
      const mid = (i) => [(s[i].x + s[i + 1].x) / 2, (s[i].y + s[i + 1].y) / 2];
      // a few segments at a time, each at its own age, one smooth curve through midpoints
      for (let a = 1; a < s.length - 1; a += 3) {
        const b = Math.min(a + 3, s.length - 1);
        const p = s[Math.min(b, s.length - 1)];
        const life = 1 - (now - s[a].t) / LIFE;
        if (life <= 0) continue;
        ctx.globalAlpha = life ** 1.5 * p.a; // its age, and how hard the hand pressed
        ctx.lineWidth = p.w;
        ctx.beginPath();
        ctx.moveTo(...mid(a - 1));
        for (let i = a; i < b; i++) ctx.quadraticCurveTo(s[i].x, s[i].y, ...mid(i));
        ctx.stroke();
      }
    }
    if (strokes.some((s) => s.length)) frame = requestAnimationFrame(draw);
  }

  let mouse = null; // where the mouse rests in the window (client coordinates), or null when it's outside
  let on = true;
  // a point under the pencil: from the mouse moving, or from the page scrolling under a resting mouse
  const add = (cx, cy, scrolled) => {
    const raw = { x: cx + scrollX, y: cy + scrollY, t: performance.now() };
    const s = strokes.at(-1);
    const prev = s?.at(-1);
    // a jump or a pause starts a new line instead of a straight connector (a wheel jumps further than a hand)
    if (!prev || raw.t - prev.t > (scrolled ? 400 : 90) || Math.hypot(raw.x - prev.x, raw.y - prev.y) > (scrolled ? 900 : 160)) {
      pen = { ...raw };
      strokes.push([{ ...pen, ...START }]);
      return;
    }
    const k = scrolled ? 1 : STEADY; // a scrolled line is straight already: it lands right under the resting mouse
    pen.x += (raw.x - pen.x) * k;
    pen.y += (raw.y - pen.y) * k;
    const speed = Math.hypot(pen.x - prev.x, pen.y - prev.y) / Math.max(1, raw.t - prev.t);
    s.push({ x: pen.x, y: pen.y, t: raw.t, ...nib(prev, speed) });
  };
  const kick = () => { if (!frame) frame = requestAnimationFrame(draw); };
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    for (const ev of e.getCoalescedEvents?.() ?? [e]) {
      mouse = { x: ev.clientX, y: ev.clientY };
      if (on) add(ev.clientX, ev.clientY, false);
    }
    kick();
  }, { passive: true });
  root.addEventListener('pointerleave', () => { mouse = null; });
  // the paper slides under a resting pencil: scrolling draws too (Luca: "the pencil should draw even when i scroll")
  addEventListener('scroll', () => { if (on && mouse) add(mouse.x, mouse.y, true); if (strokes.some((s) => s.length)) kick(); }, { passive: true });

  // the opt-out (Luca: "an accessibility button on the bottom right corner [...] disable the pencil"), remembered
  const btn = document.createElement('button');
  btn.className = 'btn pencil-switch';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Pencil drawing');
  const set = (v) => {
    on = v;
    btn.setAttribute('aria-pressed', String(v));
    btn.textContent = v ? 'pencil on' : 'pencil off';
    c.hidden = !v;
    if (!v) strokes.length = 0;
    try { localStorage.setItem('pencil', v ? 'on' : 'off'); } catch { /* storage blocked: this visit only */ }
  };
  btn.addEventListener('click', () => set(!on));
  let saved = null;
  try { saved = localStorage.getItem('pencil'); } catch { /* storage blocked */ }
  set(saved !== 'off');
  document.body.append(btn);
  addEventListener('resize', size);
  new MutationObserver(texture).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  size();
}
