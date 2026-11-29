// Hover a link to a project and its cover floats beside the cursor (docs/DESIGN.md §7). Mouse only; nothing on touch.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const img = document.createElement('img');
  img.className = 'peek';
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  document.body.append(img);
  let on = null;
  const place = (e) => {
    const w = img.offsetWidth || 300, h = img.offsetHeight || 225;
    const x = Math.min(e.clientX + 28, innerWidth - w - 16);
    const y = Math.min(Math.max(e.clientY - h / 2, 60), innerHeight - h - 16);
    img.style.transform = `translate(${x}px, ${y}px)`;
  };
  addEventListener('pointerover', (e) => {
    const a = e.target.closest?.('a[data-cover]');
    if (!a || a === on) return;
    on = a;
    img.src = a.dataset.cover;
    place(e);
    img.classList.add('on');
  });
  addEventListener('pointerout', (e) => {
    if (on && !on.contains(e.relatedTarget)) { on = null; img.classList.remove('on'); }
  });
  addEventListener('pointermove', (e) => { if (on) place(e); }, { passive: true });
}
