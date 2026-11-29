// Widows and orphans in headings (docs/DESIGN.md §7): a lone last word is bound to the one before it, when the two fit.
const NB = ' ';
const glued = [];

const words = (el) => {
  const out = [];
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    if (n.parentElement.closest('.mk, .vh')) continue;
    for (const x of n.data.matchAll(/[^\s]+/g)) out.push({ n, s: x.index, e: x.index + x[0].length });
  }
  return out;
};
const rect = (w) => { const r = document.createRange(); r.setStart(w.n, w.s); r.setEnd(w.n, w.e); return r.getBoundingClientRect(); };

function fix() {
  for (const g of glued.splice(0)) g.n.data = `${g.n.data.slice(0, g.i)} ${g.n.data.slice(g.i + 1)}`; // undo, re-measure
  for (const h of document.querySelectorAll('main h1, main h2, main h3')) {
    const ws = words(h);
    if (ws.length < 3) continue;
    const a = ws.at(-2), b = ws.at(-1), ra = rect(a), rb = rect(b);
    if (rb.top - ra.top < ra.height / 2) continue; // already on one line
    let n, i;
    if (b.s > 0 && b.n.data[b.s - 1] === ' ') { n = b.n; i = b.s - 1; } else if (a.n.data[a.e] === ' ') { n = a.n; i = a.e; } else continue;
    const cs = getComputedStyle(h);
    if (ra.width + rb.width + parseFloat(cs.fontSize) * 0.3 > h.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) continue; // can't fit
    n.data = `${n.data.slice(0, i)}${NB}${n.data.slice(i + 1)}`;
    glued.push({ n, i });
  }
}

fix();
document.fonts?.ready.then(fix);
let t;
addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fix, 150); });
