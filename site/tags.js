// The tag bar above a gallery (docs/DESIGN.md §7): a tag shows only the cards that carry it, #all shows them all.
// Without JavaScript the bar is hidden and every card shows.
for (const bar of document.querySelectorAll('.gallery .tags')) {
  const cards = [...bar.parentElement.querySelectorAll('.card')];
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const tag = b.dataset.tag;
    for (const x of bar.children) x.setAttribute('aria-pressed', String(x === b));
    for (const c of cards) c.hidden = Boolean(tag) && !c.dataset.tags.split(' ').includes(tag);
  });
}
