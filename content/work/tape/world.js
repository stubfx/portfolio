// TAPE: the typescale is a type tester. Each line's alphabet becomes editable; type in one and all five sizes follow.
// Without this script the five lines show the alphabet, as written. Nothing here moves.
const rows = document.querySelectorAll('[data-s="typescale"] li');
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lines = [];
for (const li of rows) {
  const label = li.querySelector('strong');
  const text = label && label.nextSibling;
  if (!text || text.nodeType !== 3) continue;
  const span = document.createElement('span');
  span.className = 'try';
  span.textContent = text.data.trim();
  try { span.contentEditable = 'plaintext-only'; } catch { span.contentEditable = 'true'; }
  span.spellcheck = false;
  span.setAttribute('role', 'textbox');
  span.setAttribute('aria-label', `Type to try TAPE at ${label.textContent}`);
  text.replaceWith(span);
  lines.push(span);
}
const sync = (from) => { for (const s of lines) if (s !== from) s.textContent = from.textContent; };
for (const s of lines) {
  s.addEventListener('input', () => sync(s));
  s.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); s.blur(); } });
  s.addEventListener('blur', () => { if (!s.textContent.trim()) { s.textContent = ABC; sync(s); } });
}
if (lines.length) document.documentElement.dataset.tester = '';
