"""Download, instance and subset the site's fonts into site/fonts/.

Local only, never part of the build or CI: run it again only to refresh the fonts, then commit site/fonts/.
    uv run -q --with fonttools --with brotli python -I scripts/fonts.py

Sources: google/fonts on GitHub at a pinned commit (ofl/<family>/), all under the SIL Open Font License,
whose texts ship next to the fonts. Writes the woff2 subsets, fonts.css (faces plus metric-matched
fallbacks, so the swap doesn't move the page) and coverage.json (what each subset can render, for the
glyph coverage test). Adapted from the previous site's scripts/fonts.py (commit 5ed1192).
"""
import collections
import hashlib
import io
import json
import re
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'site' / 'fonts'
CONTENT = ROOT / 'content'
# Pinned so a rerun reproduces these exact files; bump it on purpose to pick up upstream font updates.
GOOGLE_FONTS_COMMIT = 'a0b5fecfb2274abee69ebf3be32d4510b8ddf56c'
RAW = 'https://github.com/google/fonts/raw/' + GOOGLE_FONTS_COMMIT + '/ofl/{}/{}'
BUDGET = 150 * 1024

# (output, family dir, source file, axis limits, licence name, css family, css weight, fallback, bold fallback)
# The bold fallback, where a page sets the family heavy: the instance it's measured from, and the CSS weights it covers.
# The punch line is DM Sans 600 at 32 px and up (optical size 40): without its own fallback the browser fakes a bold
# Arial whose widths differ, the line re-wraps when DM Sans arrives, and the page shifts.
# Archivo Black has one weight, so its bold fallback is a family of its own, "Archivo Black bold fallback" (no instance, no
# weights), for the punch line's bold words: the line around them falls back to Arial Bold, and in Arial Regular they
# would read lighter than it (spec 2026-12-04-idea-loop-design.md).
FONTS = [
    ('archivo-black.woff2', 'archivoblack', 'ArchivoBlack-Regular.ttf', None, 'OFL-ArchivoBlack.txt', 'Archivo Black', '400', 'sans',
     (None, None)),
    ('dm-sans.woff2', 'dmsans', 'DMSans[opsz,wght].ttf', {'wght': (400, 700)}, 'OFL-DMSans.txt', 'DM Sans', '400 700', 'sans',
     ({'wght': 600, 'opsz': 40}, '600 700')),
    ('jetbrains-mono.woff2', 'jetbrainsmono', 'JetBrainsMono[wght].ttf', {'wght': 400}, 'OFL-JetBrainsMono.txt', 'JetBrains Mono', '400', 'mono', None),
]
# The instance a regular fallback is measured at, where it isn't the default. DM Sans has an optical-size axis and the
# browser sets opsz to the font size, so its default (opsz 9) is wider than the body text, which is 19 px on a phone.
# Measured there: a phone's narrow column is where a line flips soonest (the homepage intro once wrapped one line more in
# the fallback and the page jumped 0.063 when DM Sans arrived; the budget is 0.05).
METRICS_AT = {'dm-sans.woff2': {'opsz': 19, 'wght': 400}}
# The local fonts the fallbacks map onto. Arial is measured from Arimo (its metric-compatible twin, OFL) when the script
# runs, with the same weights as the web fonts: a published average (capsize's 904 for Arial) is weighted another way,
# and left the fallback about 3% wider than DM Sans on the site's text. Courier New is monospaced: any weighting gives 1229.
FALLBACK = {
    'sans': {'local': ['Arial', 'Liberation Sans', 'Arimo'], 'measure': ('arimo', 'Arimo[wght].ttf', {'wght': 400})},
    'mono': {'local': ['Courier New', 'Liberation Mono', 'Cousine'], 'upm': 2048, 'x_width_avg': 1229},
    'sans-bold': {'local': ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'Arimo Bold'], 'measure': ('arimo', 'Arimo[wght].ttf', {'wght': 700})},
}
# Basic Latin and Latin-1 always, so new copy in any Western European language still renders.
LATIN = set(range(0x20, 0x7F)) | set(range(0xA0, 0x100))
TYPOGRAPHY = {0x2018, 0x2019, 0x201C, 0x201D, 0x2013, 0x2014, 0x2026, 0x00B7, 0x2022, 0x20AC, 0x2122,
              0x2190, 0x2191, 0x2192, 0x2193}
# The logic diagrams: box drawing and the four solid triangles; the embed's play mark is one of them.
MONO_EXTRA = set(range(0x2500, 0x2580)) | {0x25B2, 0x25B6, 0x25BC, 0x25C0}


def fetch(family, name, into):
    """Download one source file into the scratch dir (downloads stay data: only fontTools parses them)."""
    path = into / f'{family}-{name}'
    if not path.exists():
        with urllib.request.urlopen(RAW.format(family, urllib.parse.quote(name)), timeout=60) as r:
            path.write_bytes(r.read())
    return path


def content_chars():
    chars = set()
    for f in CONTENT.rglob('*.md'):
        chars |= {ord(c) for c in f.read_text(encoding='utf-8')}
    return {c for c in chars if c >= 0x20}


def text_weights():
    """How often each character appears in the site's own text, as the text faces set it: the average width size-adjust
    matches. (An English letter table has no capitals, digits or punctuation, where these faces differ most.)"""
    out = collections.Counter()
    for f in sorted(CONTENT.rglob('*.md')):
        s = f.read_text(encoding='utf-8')
        s = re.sub(r'```.*?```', ' ', s, flags=re.S)                            # code fences: mono
        s = re.sub(r'`[^`]*`', ' ', s)                                          # inline code: mono
        s = re.sub(r'!\[[^\]]*\]\([^)]*\)', ' ', s)                              # media lines: captions are mono
        s = re.sub(r'\]\([^)]*\)', ']', s)                                      # link targets aren't shown
        s = re.sub(r'^\s*(#{1,6}|>|-|\d+\.|\||---)\s*', '', s, flags=re.M)        # block markers: the margin, in mono
        s = re.sub(r'[*_=\[\]|]', '', s)                                         # inline markers are hidden
        out.update(c for c in re.sub(r'\s+', ' ', s) if c >= ' ')
    return out


WEIGHTS = text_weights()


def x_width_avg(font):
    cmap, hmtx = font.getBestCmap(), font['hmtx']
    have = {c: n for c, n in WEIGHTS.items() if ord(c) in cmap}
    return sum(hmtx[cmap[ord(c)]][0] * n for c, n in have.items()) / sum(have.values())


def fallback_face(css_family, font, kind, weight=None):
    fb = FALLBACK[kind]
    upm, hhea = font['head'].unitsPerEm, font['hhea']
    size_adjust = (x_width_avg(font) / upm) / (fb['x_width_avg'] / fb['upm'])
    pct = lambda v: f'{v / (upm * size_adjust) * 100:.2f}%'
    src = ','.join(f'local("{name}")' for name in fb['local'])
    w = f'font-weight:{weight};' if weight else ''
    family = f'{css_family} bold fallback' if kind == 'sans-bold' and not weight else f'{css_family} fallback'  # see FONTS
    return (f'@font-face{{font-family:"{family}";src:{src};{w}size-adjust:{size_adjust * 100:.2f}%;'
            f'ascent-override:{pct(hhea.ascent)};descent-override:{pct(abs(hhea.descent))};line-gap-override:{pct(hhea.lineGap)}}}')


def measure_fallbacks(scratch):
    """Fill in the fallbacks measured at run time (Arial and Arial Bold, from Arimo)."""
    for fb in FALLBACK.values():
        if 'measure' in fb:
            family, name, limits = fb['measure']
            font = instancer.instantiateVariableFont(TTFont(fetch(family, name, scratch)), limits)
            fb['upm'], fb['x_width_avg'] = font['head'].unitsPerEm, x_width_avg(font)


def build(scratch):
    OUT.mkdir(parents=True, exist_ok=True)
    wanted = content_chars()
    css, coverage, total = [], {}, 0
    measure_fallbacks(scratch)
    for out, family, name, limits, licence, css_family, weight, kind, bold in FONTS:
        bold_face = None
        if bold:  # measured from the full source, at the weight and optical size the page sets it
            heavy = TTFont(fetch(family, name, scratch))
            if bold[0]:
                heavy = instancer.instantiateVariableFont(heavy, bold[0])
            bold_face = fallback_face(css_family, heavy, 'sans-bold', bold[1])
        font = TTFont(fetch(family, name, scratch))
        if limits:
            font = instancer.instantiateVariableFont(font, limits)
        metrics_font = TTFont(io.BytesIO(_save(font)))  # before subsetting: full hmtx for the fallback maths
        if out in METRICS_AT:
            metrics_font = instancer.instantiateVariableFont(metrics_font, METRICS_AT[out])
        unicodes = LATIN | TYPOGRAPHY | wanted | (MONO_EXTRA if kind == 'mono' else set())
        opts = subset.Options()
        opts.flavor = 'woff2'
        opts.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'case'] if kind == 'mono' else ['*']
        opts.name_IDs = ['*']
        opts.notdef_outline = True
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=unicodes)
        sub.subset(font)
        path = OUT / out
        subset.save_font(font, str(path), opts)
        data = path.read_bytes()
        total += len(data)
        saved = TTFont(str(path))
        has_ligatures = 'GSUB' in saved and any(
            fr.FeatureTag in ('liga', 'calt', 'dlig') for fr in saved['GSUB'].table.FeatureList.FeatureRecord)
        coverage[out] = {'sha256': hashlib.sha256(data).hexdigest(), 'codepoints': sorted(saved.getBestCmap()),
                         'ligatures': has_ligatures}
        # optional, not swap: the fonts are preloaded, so they are there in time on almost every visit; when they aren't, the
        # page keeps the matched fallback rather than jump when they arrive (the layout shift budget, docs/BUILD.md section 12)
        css.append(f'@font-face{{font-family:"{css_family}";src:url(fonts/{out}) format("woff2");'
                   f'font-weight:{weight};font-style:normal;font-display:optional}}')
        css.append(fallback_face(css_family, metrics_font, kind))
        if bold_face:
            css.append(bold_face)
        (OUT / licence).write_bytes(fetch(family, 'OFL.txt', scratch).read_bytes())
        print(f'{out}: {len(data) / 1024:.1f} KB, {len(coverage[out]["codepoints"])} glyphs')
    (OUT / 'fonts.css').write_text('/* Generated by scripts/fonts.py. Do not edit. */\n' + '\n'.join(css) + '\n')
    (OUT / 'coverage.json').write_text(json.dumps(coverage, separators=(',', ':')) + '\n')
    print(f'total {total / 1024:.1f} KB (budget {BUDGET // 1024} KB)')
    if total > BUDGET:
        sys.exit('over the fonts budget')


def _save(font):
    buf = io.BytesIO()
    font.save(buf)
    return buf.getvalue()


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as tmp:
        build(Path(tmp))
