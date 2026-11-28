// The pencil (docs/DESIGN.md section 8): the mouse draws graphite on the paper, behind the text; it scrolls with the
// page and fades from its tail. Smooth curves through every sample; a paper-tooth texture. Mouse only; decorative.
const LIFE = 6000;   // ms a mark lasts (Luca: "2x")
const STEADY = 0.4;  // how far each sample moves the tip toward the mouse (1: no steadying)
const root = document.documentElement;

if (!root.classList.contains('world') && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
        ctx.globalAlpha = life ** 1.5;
        ctx.lineWidth = p.w;
        ctx.beginPath();
        ctx.moveTo(...mid(a - 1));
        for (let i = a; i < b; i++) ctx.quadraticCurveTo(s[i].x, s[i].y, ...mid(i));
        ctx.stroke();
      }
    }
    if (strokes.some((s) => s.length)) frame = requestAnimationFrame(draw);
  }

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    for (const ev of e.getCoalescedEvents?.() ?? [e]) {
      const raw = { x: ev.clientX + scrollX, y: ev.clientY + scrollY, t: performance.now() };
      const s = strokes.at(-1);
      const prev = s?.at(-1);
      // a jump or a pause starts a new line instead of a straight connector
      if (!prev || raw.t - prev.t > 90 || Math.hypot(raw.x - prev.x, raw.y - prev.y) > 160) {
        pen = { ...raw };
        strokes.push([{ ...pen, w: 4 }]);
        continue;
      }
      pen.x += (raw.x - pen.x) * STEADY;
      pen.y += (raw.y - pen.y) * STEADY;
      const speed = Math.hypot(pen.x - prev.x, pen.y - prev.y) / Math.max(1, raw.t - prev.t);
      // a quick stroke lays down less graphite: thinner
      s.push({ x: pen.x, y: pen.y, t: raw.t, w: prev.w + (Math.min(5.2, Math.max(2.2, 5.2 - speed)) - prev.w) * 0.35 }); // the width eases
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  addEventListener('scroll', () => { if (!frame && strokes.some((s) => s.length)) frame = requestAnimationFrame(draw); }, { passive: true });
  addEventListener('resize', size);
  new MutationObserver(texture).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  size();
}
