// The notes (docs/CONTENT.md, "The notes"): a note is content/notes/YYYY-MM-DD-name.md, the date in its name is the day
// it was published. content/notes.md is the notes page: its <!-- notes --> line becomes the list of notes, newest first, in
// the page and in the published Markdown alike, so people and agents read the same list and nobody keeps it by hand.
// Notes, not a blog (Luca, 2026-11-29): process from the work, with no promise of a schedule.
import { parseInline } from './inline.mjs';

export const MARKER = '<!-- notes -->';
const NOTE = /^notes\/(\d{4})-(\d{2})-(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;
const BAD_NAME = 'a note is content/notes/YYYY-MM-DD-name.md, with a real date and a name in lowercase letters, digits and dashes';
const isMarker = (b) => b.type === 'comment' && b.text === 'notes';

/** @returns {string|null} the note's publish date, YYYY-MM-DD, or null when the path isn't a note's */
export function noteDate(p) {
  const m = NOTE.exec(p);
  if (!m) return null;
  const [y, mo, d] = m.slice(1).map(Number);
  const t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

export const hasNotes = (site) => site.byPath.has('notes.md');

/** The feed's name, for readers and for the head link: "Notes · Luca Molluso". */
export const feedTitle = (site) => `${site.byPath.get('notes.md').title.replace(/\.$/, '')} · Luca Molluso`;

/** A note's last edit: git's, or the publish date when git's is older (written before it was published) or missing. */
export function lastEdit(page) {
  const d = noteDate(page.path);
  const l = page.history.last;
  return l && l > d ? l : d;
}

/** The notes, newest first: by date, then by file name, both descending. */
export const notes = (site) => site.pages.filter((p) => noteDate(p.path)).sort((a, b) => b.path.localeCompare(a.path));

const raw = (page, type) => page.blocks.find((b) => b.type === type && (type !== 'heading' || b.level === 1))?.text ?? '';

/** The list on the notes page: title, link (from notes.md), description and date of each note. */
export const listed = (site) => notes(site).map((p) => ({ title: raw(p, 'heading'), href: p.path, note: raw(p, 'quote'), date: noteDate(p.path) }));

/**
 * Turns the notes page's marker into the list, and records what the build refuses as page errors (validate reports them
 * with the rest). Runs once, after every page has loaded.
 */
export function expandNotes(site) {
  const err = (page, line, message) => page.errors.push({ line, message });
  for (const p of site.pages) {
    if (!p.path.startsWith('notes/')) continue;
    if (!noteDate(p.path)) { err(p, 0, BAD_NAME); continue; }
    const quote = p.blocks.find((b) => b.type === 'quote');
    if (quote && parseInline(quote.text).nodes.some((n) => n.t === 'link')) {
      err(p, quote.line, 'a note\'s description has no links: it is also its line on the notes page and its summary in the feed');
    }
  }
  const page = site.byPath.get('notes.md');
  if (!page) {
    for (const p of notes(site)) err(p, 0, 'a note needs the notes page, content/notes.md, to be listed');
    return;
  }
  const items = listed(site);
  if (!items.length) err(page, 0, 'the notes page needs at least one note in content/notes/');
  const marks = page.blocks.filter(isMarker);
  if (!marks.length) { err(page, 1, `the notes page needs a ${MARKER} line, under a ## heading: the list of notes goes there`); return; }
  for (const extra of marks.slice(1)) err(page, extra.line, `only one ${MARKER} line`);
  const k = page.blocks.indexOf(marks[0]);
  const above = page.blocks[k - 1];
  if (!above || above.type !== 'heading' || above.level !== 2) err(page, marks[0].line, `the ${MARKER} line goes right under a ## heading (## All notes)`);
  page.blocks[k] = { type: 'notes', line: marks[0].line, items };
  page.md = page.md.replace(/^<!--\s*notes\s*-->[ \t]*(?=\r?$)/m, items.map((it) => `- [${it.title}](${it.href}): ${it.note}`).join('\n'));
}
