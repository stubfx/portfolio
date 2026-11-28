"""Punches the page's own roll: the holes down both edges of the Direction as code page, from direction.yaml.

Local only. One row per line of the file; a hole in a lane wherever that part of the pipeline acts on the line
(the same routing as the film, films.js lanesFor). Left edge: words, pictures. Right edge: film, checks.
The page's tracker bar lights each lane in its colour as the holes pass under it (world.css).

    python3 -I holes.py <out dir>      writes holes-l.svg and holes-r.svg
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PITCH, COL, HOLE = 24, 10, 6

TABLE = {
    'story': ['words', 'film'], 'audience': ['words', 'pictures'], 'tone': ['words', 'pictures', 'film'],
    'motion': ['film'], 'never': ['pictures', 'film', 'checks'], 'checks': ['checks'],
    'example.brand': ['words', 'pictures'], 'example.problem': ['words'], 'example.idea': ['words', 'pictures', 'film'],
    'example.rule': ['pictures', 'film'], 'type.display': ['pictures', 'film'], 'type.voice': ['words', 'pictures'],
    'type.code': ['words', 'checks'],
}


def owners(lines):
    """The key each line belongs to, by indentation (enough for a direction file)."""
    out, top, sub, item = [], None, None, -1
    for line in lines:
        body = line.split(' #')[0].rstrip() if not line.lstrip().startswith('#') else ''
        if not body.strip():
            out.append(None)
            continue
        ind = len(line) - len(line.lstrip())
        m = re.match(r'\s*([\w-]+):', body)
        if ind == 0 and m:
            top, sub, item = m.group(1), None, -1
        elif ind == 2 and m and not body.strip().startswith('-'):
            sub = m.group(1)
        elif body.strip().startswith('- '):
            item += 1
            sub = str(item)
        out.append(f'{top}.{sub}' if sub is not None else top)
    return out


def lanes(key):
    if not key:
        return []
    k = key.split('.')
    if k[0] == 'palette':
        return ['pictures', 'film', 'checks'] if len(k) > 1 else []
    if k[0] in ('type', 'example'):
        return TABLE.get(key, [])
    return TABLE.get(k[0], [])


def svg(rows, names, ink):
    h = len(rows) * PITCH
    parts = []
    for c, name in enumerate(names):
        x = c * COL + (COL - HOLE) / 2
        g = 0
        while g < len(rows):
            if name in rows[g]:
                e = g
                while e + 1 < len(rows) and name in rows[e + 1]:
                    e += 1
                y0, y1 = g * PITCH + 4, (e + 1) * PITCH - 4
                parts.append(f'<rect x="{x:g}" y="{y0}" width="{HOLE}" height="{y1 - y0}" rx="{HOLE / 2:g}"/>')
                g = e + 1
            else:
                g += 1
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{COL * len(names)}" height="{h}" viewBox="0 0 {COL * len(names)} {h}">'
            f'<g fill="{ink}">{"".join(parts)}</g></svg>\n')


def main(args):
    if not args:
        sys.exit(__doc__)
    src = (HERE / 'direction.yaml').read_text()
    ink = re.search(r'^\s*ink:\s*"(#[0-9A-Fa-f]{6})"', src, re.M).group(1)
    lines = src.rstrip('\n').split('\n')
    rows = [lanes(k) for k in owners(lines)]
    out = Path(args[0])
    out.mkdir(parents=True, exist_ok=True)
    (out / 'holes-l.svg').write_text(svg(rows, ['words', 'pictures'], ink))
    (out / 'holes-r.svg').write_text(svg(rows, ['film', 'checks'], ink))
    print(f'{len(rows)} rows, {sum(1 for r in rows if r)} punched')


if __name__ == '__main__':
    main(sys.argv[1:])
