// The timeline (docs/CONTENT.md §5): inside a `## Timeline` section, each `### YEAR: Title` heading is an entry,
// and a file list renders as a row of cards. YEAR is YYYY, YYYY–YYYY or YYYY– (an en dash, U+2013).
import { inlineText } from './inline.mjs';

export const ENTRY_RE = /^(\d{4}(?:–(?:\d{4})?)?): (.+)$/;

/** @returns {{year: string, title: string} | null} */
export function entry(text) {
  const m = ENTRY_RE.exec(text);
  return m ? { year: m[1], title: m[2] } : null;
}

/** True for each block inside a `## <name>` section (after that heading, up to the next # or ## heading). */
const sectionMask = (blocks, names) => {
  let inside = false;
  return blocks.map((b) => {
    if (b.type === 'heading' && b.level <= 2) {
      inside = b.level === 2 && names.includes(inlineText(b.text));
      return false;
    }
    return inside;
  });
};

/** True for each block inside a `## Timeline` section: where `### YEAR: Title` entries live. */
export const timelineMask = (blocks) => sectionMask(blocks, ['Timeline']);

/** True where a file list renders as a row of cards: the Timeline, and the generated campaigns (docs/CONTENT.md §5). */
export const rowMask = (blocks) => sectionMask(blocks, ['Timeline', 'Generated']);
