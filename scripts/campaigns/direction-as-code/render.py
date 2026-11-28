"""Plays the roll: renders every still and film of Direction as code from direction.yaml, in the host browser.

Local only, never part of the build or CI. index.html is the piano: it reads direction.yaml (and words.yaml, the
words pass) and draws each piece as a pure function of the file and of time. This script serves this folder, drives
the page on the host's Playwright server (see the global CLAUDE.md) and saves PNGs; the films are piped into lossless
H.264 RGB masters (bit-exact, so check.py reads the real pixels). check.py and holes.py sit beside it.

    uv run -q --with playwright==1.64.1 python -I render.py still poster out/poster-1.png n=1
    uv run -q --with playwright==1.64.1 python -I render.py still poster out/vol1-hush.png n=1 d=rolls/hush.yaml   (another roll, same piano)
    uv run -q --with playwright==1.64.1 python -I render.py sheet roll 1,6,12,20 out/look.jpg
    uv run -q --with playwright==1.64.1 python -I render.py film roll out/roll.mkv            (the master: every frame, 60 fps, lossless)
    uv run -q --with playwright==1.64.1 python -I render.py frames roll 0 1559 out/roll      (single PNGs, resumable)
    uv run -q --with playwright==1.64.1 python -I render.py metrics out/metrics.json          (for check.py)
    uv run -q --with playwright==1.64.1 python -I render.py all out [--stills]                (every master on the page)

Change one line of direction.yaml and run it again: every piece follows. Fonts are read from ./fonts, else from the
page's own folder in the site (content/work/direction-as-code/fonts).
"""
import base64
import functools
import http.server
import json
import socket
import subprocess
import sys
import threading
from pathlib import Path
from urllib.parse import urlencode

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
FONTS = next((p for p in [HERE / 'fonts', HERE.parents[2] / 'content/work/direction-as-code/fonts', HERE.parent / 'build/fonts'] if p.is_dir()), None)
FPS = 60


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        if path.startswith('/fonts/') and FONTS:
            return str(FONTS / Path(path.split('?')[0]).name)
        return super().translate_path(path)

    def log_message(self, *a):
        pass


def serve():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Handler, directory=str(HERE)))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, port


def png(data_url):
    return base64.b64decode(data_url.split(',', 1)[1])


def main(args):
    if args and args[0] == 'all':
        return render_all(Path(args[1]), films='--stills' not in args)
    if not args or args[0] not in ('still', 'sheet', 'frames', 'metrics', 'film'):
        sys.exit(__doc__)
    httpd, port = serve()
    host = subprocess.run("ip route | awk '/^default/{print $3; exit}'", shell=True, capture_output=True, text=True).stdout.strip()
    kv = dict(a.split('=', 1) for a in args if '=' in a and not a.startswith('/'))
    pos = [a for a in args if not ('=' in a and not a.startswith('/'))]
    query = {k: v for k, v in kv.items() if k in ('d', 'w')}
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect(f'ws://{host}:3333/', expose_network='<loopback>')
            page = browser.new_page(viewport={'width': 1000, 'height': 700})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(f'http://127.0.0.1:{port}/index.html?{urlencode(query)}')
            page.wait_for_function('window.ready === true', timeout=30000)
            if pos[0] == 'still':
                name, out = pos[1], Path(pos[2])
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(png(page.evaluate('([n, o]) => renderStill(n, o)', [name, kv])))
            elif pos[0] == 'film':
                film, out = pos[1], Path(pos[2])
                out.parent.mkdir(parents=True, exist_ok=True)
                n = round(page.evaluate('(f) => FILMS[f].length', film) * FPS)
                enc = subprocess.Popen(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-i', '-',
                                        '-c:v', 'libx264rgb', '-qp', '0', '-preset', 'slow', str(out)], stdin=subprocess.PIPE)
                for i in range(n):
                    enc.stdin.write(png(page.evaluate('([f, t]) => renderFrame(f, t)', [film, i / FPS])))
                    if i % 150 == 0:
                        print(f'{film}: frame {i}/{n}', flush=True)
                enc.stdin.close()
                enc.wait()
            elif pos[0] == 'metrics':
                out = Path(pos[1])
                for n in (1, 2, 3):   # the real poster, measured as it would stand scaled down to 64 px
                    page.evaluate('([n, o]) => renderStill(n, o)', ['poster', {'n': n}])
                out.write_text(json.dumps(page.evaluate('METRICS'), indent=1))
            elif pos[0] == 'sheet':
                film, times, out = pos[1], [float(x) for x in pos[2].split(',')], Path(pos[3])
                tmp = out.parent / f'.{out.stem}'
                tmp.mkdir(parents=True, exist_ok=True)
                for i, t in enumerate(times):
                    (tmp / f's{i:02d}.png').write_bytes(png(page.evaluate('([f, t]) => renderFrame(f, t)', [film, t])))
                cols = 4 if len(times) > 6 else 3 if len(times) > 4 else 2
                rows = -(-len(times) // cols)
                subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-framerate', '1', '-i', str(tmp / 's%02d.png'),
                                '-vf', f'scale=800:-1,tile={cols}x{rows}:padding=6:color=black', '-frames:v', '1', '-q:v', '3', str(out)], check=True)
                for f in tmp.iterdir():
                    f.unlink()
                tmp.rmdir()
            else:
                film, first, last, outdir = pos[1], int(pos[2]), int(pos[3]), Path(pos[4])
                outdir.mkdir(parents=True, exist_ok=True)
                for i in range(first, last + 1):
                    f = outdir / f'f{i:04d}.png'
                    if not f.exists():
                        f.write_bytes(png(page.evaluate('([f, t]) => renderFrame(f, t)', [film, i / FPS])))
            browser.close()
            if errors:
                sys.exit(f'page errors: {errors[:3]}')
    finally:
        httpd.shutdown()


def render_all(out, films=True):
    """Every master on the page, from the file: the stills, the films, and the rows the page shows."""
    out.mkdir(parents=True, exist_ok=True)
    tmp = out / '.parts'
    tmp.mkdir(exist_ok=True)
    me = [sys.executable, '-I', __file__]
    for name in ('identity', 'card', 'street', 'social'):
        subprocess.run(me + ['still', name, str(tmp / f'{name}.png')], check=True)
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(tmp / f'{name}.png'), '-pix_fmt', 'rgb24', str(out / f'{name}.png')], check=True)
    for n in (1, 2, 3):
        subprocess.run(me + ['still', 'poster', str(tmp / f'poster-{n}.png'), f'n={n}'], check=True)
    subprocess.run(me + ['still', 'poster', str(tmp / 'before-1.png'), 'n=1', 'd=rolls/v1.yaml'], check=True)
    for r in ('hush', 'zine', 'civic'):
        subprocess.run(me + ['still', 'poster', str(tmp / f'roll-{r}.png'), 'n=1', f'd=rolls/{r}.yaml'], check=True)
    subprocess.run(me + ['metrics', str(out / 'metrics.json')], check=True)

    def row(parts, dest, gap=48, bg=None):
        bg = bg or json.loads(page_palette())['paper'].lstrip('#')
        ins = sum((['-i', str(tmp / p)] for p in parts), [])
        n = len(parts)
        pads = ''.join(f'[{i}]pad=iw+{gap if i < n - 1 else 0}:ih:0:0:0x{bg}[p{i}];' for i in range(n))
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *ins, '-filter_complex',
                        pads + ''.join(f'[p{i}]' for i in range(n)) + f'hstack={n},pad=iw+{2 * gap}:ih+{2 * gap}:{gap}:{gap}:0x{bg},format=rgb24',
                        str(out / dest)], check=True)
    room = json.loads(page_palette())['ink'].lstrip('#')       # the rows hang in the dark room; the pair sits on the roll
    row(['poster-1.png', 'poster-2.png', 'poster-3.png'], 'posters.png', bg=room)
    row(['before-1.png', 'poster-1.png'], 'redirect.png', gap=96)
    row(['poster-1.png', 'roll-hush.png', 'roll-zine.png', 'roll-civic.png'], 'rolls.png', bg=room)
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()
    for film in ('roll', 'spot') if films else ():
        subprocess.run(me + ['film', film, str(out / f'{film}.mkv')], check=True)


def page_palette():
    """The file's paper and ink, read straight from direction.yaml (for the composites' grounds)."""
    import re
    src = (HERE / 'direction.yaml').read_text()
    return json.dumps({k: re.search(rf'^\s*{k}:\s*"(#[0-9A-Fa-f]{{6}})"', src, re.M).group(1) for k in ('paper', 'ink')})


if __name__ == '__main__':
    main(sys.argv[1:])
