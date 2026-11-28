"""The checks pass: reads the rules in direction.yaml and checks every master against them. Code, not taste.

Local only. It reads the `checks:` list and the palette from the file, so the rules are the file's, not this
script's: the numbers in them (three a second, 6 px, 64 px) are read from the sentences.

    uv run -q --with numpy --with pillow --with pyyaml python -I check.py <masters dir> [metrics.json]

  pixels    every pixel is one of the palette's colours, or on the line between two of them (an anti-aliased
            edge). Strays are counted; a pixel where three colours meet is the only honest stray.
  flashes   the films, decoded frame by frame, in a 4 x 4 grid of tiles (each about the area WCAG 2.3.1 counts):
            a flash is a pair of opposite changes of 10% relative luminance or more; the most in any one second
  headlines the posters' headline cap height when the poster is drawn 64 px wide (render.py metrics)
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import yaml
from PIL import Image

HERE = Path(__file__).resolve().parent
TOL = 4.0          # RGB units: what counts as "the same colour" after encoding
# a master made from other rolls is checked against those rolls' palettes too
ROLLS = {'rolls.png': ['rolls/hush.yaml', 'rolls/zine.yaml', 'rolls/civic.yaml']}


def hexrgb(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float64)


def colour_report(pixels, palette):
    """pixels: (n, 3) uint8. Returns (exact, edge, stray) fractions, worked on the unique colours only."""
    packed = (pixels[:, 0].astype(np.int64) << 16) | (pixels[:, 1].astype(np.int64) << 8) | pixels[:, 2]
    uniq, counts = np.unique(packed, return_counts=True)
    rgb = np.stack([(uniq >> 16) & 255, (uniq >> 8) & 255, uniq & 255], 1).astype(np.float64)
    pal = np.stack(palette)
    d_pt = np.min(np.linalg.norm(rgb[:, None, :] - pal[None, :, :], axis=2), axis=1)
    d_seg = np.full(len(rgb), np.inf)
    for i in range(len(pal)):
        for j in range(i + 1, len(pal)):
            a, b = pal[i], pal[j]
            ab = b - a
            L = ab @ ab
            if L == 0:
                continue
            t = np.clip(((rgb - a) @ ab) / L, 0, 1)
            d_seg = np.minimum(d_seg, np.linalg.norm(rgb - (a + t[:, None] * ab), axis=1))
    exact = counts[d_pt <= TOL].sum()
    edge = counts[(d_pt > TOL) & (d_seg <= TOL * 1.5)].sum()
    total = counts.sum()
    return exact / total, edge / total, (total - exact - edge) / total


def frames(path, w, h, step=1, scale=None):
    vf = [f'select=not(mod(n\\,{step}))'] if step > 1 else []
    if scale:
        vf.append(f'scale={scale[0]}:{scale[1]}:flags=area')
        w, h = scale
    cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', str(path)] + (['-vf', ','.join(vf)] if vf else []) + \
          (['-fps_mode', 'passthrough'] if step > 1 else []) + ['-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    size = w * h * 3
    while True:
        buf = p.stdout.read(size)
        if len(buf) < size:
            break
        yield np.frombuffer(buf, np.uint8).reshape(h, w, 3)
    p.wait()


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate',
                          '-of', 'csv=p=0', str(path)], capture_output=True, text=True).stdout.strip().split(',')
    num, den = out[2].split('/')
    return int(out[0]), int(out[1]), float(num) / float(den)


def rel_lum(img):
    c = img.astype(np.float64) / 255
    c = np.where(c <= 0.03928, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    return 0.2126 * c[..., 0] + 0.7152 * c[..., 1] + 0.0722 * c[..., 2]


def flashes_per_second(path):
    w, h, fps = probe(path)
    tiles = []
    for f in frames(path, w, h, scale=(192, 108)):
        L = rel_lum(f)
        tiles.append([L[r * 27:(r + 1) * 27, c * 48:(c + 1) * 48].mean() for r in range(4) for c in range(4)])
    tiles = np.array(tiles)                       # (frames, 16)
    n = len(tiles)
    worst = 0
    for k in range(16):
        s = np.concatenate([tiles[:, k], tiles[:, k]])  # the films loop: count across the seam too
        events, ref, direction = [], s[0], 0
        for i in range(1, len(s)):
            d = s[i] - ref
            if abs(d) >= 0.1 and min(s[i], ref) <= 0.8:
                dirn = 1 if d > 0 else -1
                if dirn != direction:
                    events.append(i)
                    direction = dirn
                ref = s[i]
            elif (direction > 0 and s[i] > ref) or (direction < 0 and s[i] < ref):
                ref = s[i]
        events = np.array(events)
        for i in range(0, n):
            win = ((events >= i) & (events < i + fps)).sum()
            worst = max(worst, win // 2)     # a flash is a pair of opposing changes
    return worst, n / fps


def main(args):
    if not args:
        sys.exit(__doc__)
    masters = Path(args[0])
    d = yaml.safe_load((HERE / 'direction.yaml').read_text())
    rules = d['checks']
    palette = [hexrgb(v) for v in d['palette'].values()]
    out = [f'checks: {len(rules)} rules from direction.yaml, on {masters.name}/']

    # 1. pixels
    rows, worst = [], 0.0
    for f in sorted(masters.glob('*.png')):
        px = np.asarray(Image.open(f).convert('RGB')).reshape(-1, 3)
        pal = palette + [hexrgb(v) for r in ROLLS.get(f.name, []) for v in yaml.safe_load((HERE / r).read_text())['palette'].values()]
        e, g, s = colour_report(px, pal)
        rows.append((f.name + (' *' if f.name in ROLLS else ''), e, g, s)); worst = max(worst, s)
    for f in sorted(masters.glob('*.mkv')):
        w, h, fps = probe(f)
        acc = np.zeros(3); n = 0
        for fr in frames(f, w, h, step=15):
            acc += colour_report(fr.reshape(-1, 3), palette); n += 1
        e, g, s = acc / n
        rows.append((f'{f.name} **', e, g, s)); worst = max(worst, s)
    ok1 = worst < 0.001
    out.append(f'\n1. {rules[0]}')
    out.append(f'   {"":<15}  exact   edges  strays')
    for name, e, g, s in rows:
        out.append(f'   {name:<15} {e * 100:5.2f}%  {g * 100:5.2f}%  {s * 100:5.3f}%')
    out.append('   * against its four files  ** every 15th frame')
    out.append(f'   {"ok" if ok1 else "FAIL"}: worst {worst * 100:.3f}% (allowed 0.1%)')

    # 2. flashes
    limit = int(re.search(r'(\w+) times a second', rules[1]).group(1).replace('three', '3').replace('two', '2'))
    out.append(f'\n2. {rules[1]}')
    ok2 = True
    for f in sorted(masters.glob('*.mkv')):
        worst_f, secs = flashes_per_second(f)
        ok2 &= worst_f <= limit
        out.append(f'   {f.name:<15} at most {worst_f} a second, {secs:.0f} s')
    out.append(f'   {"ok" if ok2 else "FAIL"}: limit {limit}')

    # 3. headlines
    m = re.search(r'(\d+) px tall on a poster\s+(\d+) px wide', rules[2])
    need, width = float(m.group(1)), float(m.group(2))
    out.append(f'\n3. {rules[2]}')
    ok3 = True
    if len(args) > 1:
        metrics = json.loads(Path(args[1]).read_text())
        for k, v in sorted(metrics.items()):
            if k.startswith('poster-'):
                px = v['capAt64'] * width / 64
                ok3 &= px >= need
                out.append(f'   {k:<15} {px:.1f} px  {" ".join(v["lines"])}')
    out.append(f'   {"ok" if ok3 else "FAIL"}: at least {need:g} px')
    print('\n'.join(out))
    return 0 if ok1 and ok2 and ok3 else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
