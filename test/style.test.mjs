// site/style.css rules the design depends on, beyond the contrast table.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync('site/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}@]+)\{([^{}]*)\}/g)].map(([, sel, body]) => ({ sel: sel.trim(), body }));
const rule = (sel) => rules.filter((r) => r.sel.split(',').map((s) => s.trim()).includes(sel)).map((r) => r.body).join(';');

test('column styles belong to the index; a generic table reads as text', () => {
  for (const r of rules) if (/\.tbl/.test(r.sel) && /\.c[0-3]\b/.test(r.sel)) assert.match(r.sel, /\.index/, r.sel);
  assert.match(rule('.tbl:not(.index) th'), /color:var\(--grey\)/);
  assert.doesNotMatch(rule('.tbl:not(.index) th') + rule('.tbl td'), /--mk/);
});

test('a generic table keeps its header on a phone: its numbers mean nothing without it, and its width keeps a figure like 500,279 whole', () => {
  assert.equal(rule('.tbl thead'), ''); // only the index hides its header on a phone: its columns explain themselves
  assert.match(rule('.tbl.index thead'), /display:none/);
});

test('long words wrap instead of widening the page', () => {
  for (const sel of ['h1', 'h2', 'h3', 'p,li', 'blockquote']) assert.match(rules.find((r) => r.sel === sel)?.body ?? '', /overflow-wrap/, sel);
  assert.match(rule('.tbl td'), /overflow-wrap:anywhere/);
  assert.doesNotMatch(css, /\.tbl\.index td\.c1\{white-space:nowrap\}/);
});

test('rows bleed edge to edge, snap, and never scroll the page', () => {
  assert.match(rule('.row'), /margin:[^;]*calc\(-1 \* var\(--bleed-r\)\)[^;]*calc\(-1 \* var\(--bleed-l\)\)/);
  assert.match(rule('.cards'), /scroll-snap-type:x mandatory/);
  assert.match(rule('.cards'), /scrollbar-width:none/); // Luca, 2026-11-28: no visible scrollbars in the rows
  assert.match(rule('.cards::-webkit-scrollbar'), /display:none/);
  assert.match(rule('body'), /overflow-x:clip/);
  assert.match(rule('html:not(.js) .row-btn'), /display:none/);
});

test('transparent images get no placeholder background, so the page shows through', () => {
  assert.match(rule('.cutout img'), /background:none/);
});

test('.vh hides text visually and keeps it for screen readers', () => {
  assert.match(rule('.vh'), /position:absolute/);
  assert.match(rule('.vh'), /clip-path:inset\(50%\)/);
});

test('the header sits in the frame layer, above any world; a world page hides the theme switch', () => {
  const src = fs.readFileSync('site/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').trim();
  assert.match(src, /^@layer base,world,frame;/);
  const at = src.indexOf('@layer frame{');
  assert.ok(at > 0, 'a frame layer');
  const [base, frame] = [src.slice(0, at), src.slice(at)];
  for (const sel of ['.bar{', '.btn{', '.seg button{', '.wip{']) {
    assert.ok(frame.includes(sel), `${sel} in the frame layer`);
    assert.ok(!base.includes(sel), `${sel} only in the frame layer`);
  }
  assert.match(frame, /html\.world #themeseg\{display:none\}/);
  assert.match(base, /^@layer base,world,frame;\s*@layer base\{/);
});

test('a video box has no placeholder colour: at fractional widths a GPU-drawn video leaves a sliver of it (Luca: "a tiny little line on the right")', () => {
  assert.doesNotMatch(rule('figure video'), /background:var\(--line\)/);
  assert.match(rule('figure video'), /background:none/);
});

test('logic graphs: hidden before they play only with JavaScript and motion; reduced motion and no-JS show them drawn', () => {
  const src = fs.readFileSync('site/style.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const motion = /@media \(prefers-reduced-motion:no-preference\)\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  const inside = [...src.matchAll(motion)].map((m) => m[1]).join('');
  assert.match(inside, /\.graph\.armed:not\(\.play\) \.t/); // armed by graph.js: if it never runs, nothing stays hidden
  assert.match(inside, /\.graph\.play \.s\{animation:/);
  const outside = src.replace(motion, '');
  assert.doesNotMatch(outside, /\.graph\.armed|\.graph\.play/);
  assert.match(rule('.graph'), /max-width:100%/);
});

test('the pencil draws on top of the page, under the header, never in the way of a click or in print', () => {
  assert.match(rule('.pencil'), /position:fixed/);
  assert.match(rule('.pencil'), /z-index:30/); // above the content (Luca: "on top of everything in the page"), under the header (40) and the grain (50)
  assert.match(rule('.pencil'), /mix-blend-mode:multiply/); // by day graphite darkens what it crosses, like pencil on a print
  assert.match(rule('.pencil'), /pointer-events:none/);
  assert.match(rule('html:not(.world) body'), /background:none/); // the paper is html's, so a layer under the body still shows
  assert.match(css, /--pencil:/);
  assert.match(fs.readFileSync('site/style.css', 'utf8'), /@media print\{[^}]*\.pencil/);
});

test('the margin label: fixed at the middle of the left margin, reading upward, only where the margin is free, never printed', () => {
  assert.match(rule('.here'), /position:fixed/);
  assert.match(rule('.here'), /top:50%/);
  assert.match(rule('.here span'), /writing-mode:vertical-rl/); // each name on its own: one leaving never moves another
  assert.match(rule('.here'), /pointer-events:none/);
  const src = fs.readFileSync('site/style.css', 'utf8');
  assert.match(src, /@media \(max-width:1099px\)\{[^}]*\.here\{display:none\}/);
  assert.match(src, /@media print\{[^}]*\.here/);
});

test('print marks frame the margin label: registration, process chips and a black ramp, trim marks; frame pages, wide screens, never printed', () => {
  assert.match(rule('html:not(.world) body::before'), /mask:url\("data:image\/svg\+xml/); // the registration mark, in the marker grey
  const chips = rule('html:not(.world) body::after');
  for (const c of ['#00aeef', '#ec008c', '#fff200', '#000']) assert.ok(chips.includes(c), c);
  assert.match(rule('html:not(.world) main::before'), /position:fixed/); // the trim marks
  const src = fs.readFileSync('site/style.css', 'utf8');
  assert.match(src, /@media \(max-width:1099px\)\{[^}]*body::before[^}]*display:none/);
  assert.match(src, /@media print\{[^}]*html:not\(\.world\) body::before/);
});

test('the pencil has its switch, bottom right, in the header buttons\' layer so nothing restyles it, never printed', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  const frame = src.slice(src.indexOf('@layer frame{'));
  assert.match(frame, /\.btn\.pencil-switch\{position:fixed;right:16px;bottom:16px/);
  assert.match(src, /@media print\{[^}]*\.pencil-switch/);
});

test('the punch line breaks between its sentences, and a sentence that must wrap wraps evenly (Luca: "not break the phrase in a weird way")', () => {
  assert.match(rule('html:not(.world) p.punch mark>span'), /display:inline-block/);
  assert.match(rule('html:not(.world) p.punch mark>span'), /text-wrap:balance/);
  assert.match(rule('html:not(.world) p.punch'), /text-wrap:balance/); // one sentence wraps evenly too: no orphan
});

test('the punch line: red, large, in the text face at 600, not the heavy display face (Luca: "that font looks a bit too heavy")', () => {
  assert.match(rule('p.punch'), /font-family:var\(--sans\)/);
  assert.match(rule('p.punch'), /font-weight:600/);
});

test('the gallery: one column, two from 600 px, three from 900 px; tag buttons in the bar-button style, pressed is inverted; no bar without JavaScript', () => {
  assert.match(rule('.grid'), /display:grid/);
  assert.match(rule('.grid'), /grid-template-columns:1fr/);
  assert.match(css, /@media \(min-width:600px\)\{\.grid\{grid-template-columns:repeat\(2,1fr\)\}\}/);
  assert.match(css, /@media \(min-width:900px\)\{\.grid\{grid-template-columns:repeat\(3,1fr\)\}\}/);
  assert.match(rule('.tags button'), /border:1px solid var\(--ink\)/);
  assert.match(rule('.tags button[aria-pressed="true"]'), /background:var\(--ink\)/);
  assert.match(rule('html:not(.js) .tags'), /display:none/);
  assert.match(rule('.grid .card[hidden]'), /display:none/);
  assert.match(rule('.card .chips'), /font:12px\/1\.4 var\(--mono\)/);
});

test('the three doors sit in the file bar, the current one underlined; on a phone they take the path\'s place', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  const frame = src.slice(src.indexOf('@layer frame{'));
  assert.match(frame, /\.bar \.tabs a\[aria-current="page"\]\{[^}]*text-decoration:underline/);
  assert.match(frame, /@media \(max-width:720px\)\{\.bar\{grid-template-columns:auto 1fr\}\.bar \.path\{display:none\}/);
});

test('the hover cover floats under the pointer, never in its way, and is never printed', () => {
  assert.match(rule('.peek'), /position:fixed/);
  assert.match(rule('.peek'), /pointer-events:none/);
  assert.match(fs.readFileSync('site/style.css', 'utf8'), /@media print\{[^}]*\.peek/);
});

test('a second blockquote right under the description is a small note in mono (the homepage: "Looking for my cv.md?")', () => {
  assert.match(rule('html:not(.world) h1 + blockquote + blockquote'), /font:[^;]*var\(--mono\)/);
});

test('day only, for now: the theme switch is hidden (Luca: "you can remove the day night selector [...] this is paper after all")', () => {
  assert.match(rule('#themeseg'), /display:none/);
});

test('a generic table in the frame look: its label column never splits a word; on a phone each row stacks, the label above its value', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  assert.match(src, /@media \(min-width:721px\)\{html:not\(\.world\) \.tbl:not\(\.index\) td\.c0\{overflow-wrap:normal/);
  const phone = src.slice(src.indexOf('@media (max-width:720px){\n'));
  assert.match(phone, /html:not\(\.world\) \.tbl:not\(\.index\) td\{display:block/);
  assert.match(phone, /html:not\(\.world\) \.tbl:not\(\.index\) thead\{display:none\}/);
});
test('the doors never move: the path has a column of its own, wide enough for the longest page name (Luca: "reserve enough space for the page names")', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  const frame = src.slice(src.indexOf('@layer frame{'));
  assert.match(frame, /\.bar\{[^}]*display:grid;grid-template-columns:minmax\(0,46ch\) auto 1fr/);
});

test('a list under a ## Skills heading sets in a grid: three columns from 900 px, two from 600 px (the CV pattern: "9 to 12 short items in a three-column grid")', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  assert.match(src, /html:not\(\.world\) h2#skills \+ ul\{[^}]*display:grid/);
  assert.match(src, /@media \(min-width:900px\)\{html:not\(\.world\) h2#skills \+ ul\{grid-template-columns:repeat\(3,1fr\)\}\}/);
});

test('the copy button keeps one width whatever it says (copy.md, copied, selected), on a phone too (Luca: "it should stay fixed")', () => {
  const src = fs.readFileSync('site/style.css', 'utf8');
  const frame = src.slice(src.indexOf('@layer frame{'));
  assert.match(frame, /\.bar #copy\{min-width:calc\(8ch \+ 22px\)\}/); // 2 px over the longest label, so the fallback face's rounding can't widen it either
});

test('the notes list is a list of timeline entries: no bullets, no indent (the date column sits where a year does)', () => {
  assert.match(rule('.notes'), /list-style:none/);
  assert.match(rule('.notes'), /padding:0/);
});

test('?nograin hides the grain layer on every page, over any world\'s own #grain rule', () => {
  assert.match(rule('html.nograin #grain'), /display:none/);
});

test('a caption below its media keeps the 12 px gap on top, none below', () => {
  assert.match(rule('figcaption.below'), /margin:12px 0 0/);
});

test('on a frame page, bold words in the punch line are set in the display face (Luca, 2026-12-04: "how and why in bold", option 3); worlds keep their own', () => {
  const r = rule('html:not(.world) p.punch strong');
  assert.match(r, /font-family:var\(--display-bold\)/); // the headline face, falling back to Arial Bold like the line around it
  assert.match(css, /--display-bold:"Archivo Black","Archivo Black bold fallback",sans-serif;/);
  assert.match(r, /font-weight:400/);
  assert.match(r, /letter-spacing:-\.045em/);
  assert.equal(rules.filter((x) => /p\.punch strong/.test(x.sel) && !/html:not\(\.world\)/.test(x.sel)).length, 0);
});
