// The margin label (docs/DESIGN.md section 8): the name of the section you're in, at the middle of the left margin, as
// Markdown ("## Timeline"; the page's "# Title" above the first section). A new name sweeps in along the line as the old
// one sweeps out. Frame pages only; decorative (the headings themselves are the real navigation).
const heads = [...document.querySelectorAll('main h1, main h2')];
if (heads.length && !document.documentElement.classList.contains('world')) { // a page with only its title says so too
  const box = document.createElement('div');
  box.className = 'here';
  box.setAttribute('aria-hidden', 'true');
  document.body.append(box);
  const name = (h) => `${h.tagName === 'H1' ? '#' : '##'} ${[...h.childNodes].filter((n) => !n.classList?.contains('mk')).map((n) => n.textContent).join('').trim()}`;
  let shown = null;
  const show = (h) => {
    if (h === shown) return;
    shown = h;
    const now = document.createElement('span');
    now.textContent = name(h);
    for (const old of box.children) { old.classList.add('out'); setTimeout(() => old.remove(), 600); }
    box.append(now);
    now.getBoundingClientRect(); // start from the hidden state, so the sweep plays
    now.classList.add('in');
  };
  const pick = () => {
    let k = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.45) k = i; });
    show(heads[k]);
  };
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; pick(); }); } }, { passive: true });
  addEventListener('resize', pick);
  pick();
}
