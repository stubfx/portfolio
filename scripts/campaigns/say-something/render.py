"""Renders the Say something campaign (Tall Talk) from the pages in this folder: every film, loop and still is code.

Local only, never part of the build or CI. Each page here draws in a canvas, as a pure function of time (films and
loops), or lays out in HTML and CSS (stills). They render in Chromium on the host's Playwright server (the global
CLAUDE.md: work out the host's address, never hardcode it), then ffmpeg encodes. The trailer's sound is code too:
score.py synthesises it from the cues the trailer page exports, so picture and sound share one timeline.

    R="uv run -q --with playwright==1.64.1 python -I scripts/campaigns/say-something/render.py"
    $R sheet trailer.html 2,9,21,40 /tmp/look.jpg        # single times, tiled into one image, to look at
    $R film trailer.html /tmp/trailer.mkv                 # every frame, piped to ffmpeg (resumable by chunk)
    $R cues trailer.html /tmp/cues.json                   # what score.py needs: every landing, jump and cut
    uv run -q --with numpy python -I scripts/campaigns/say-something/score.py /tmp/cues.json /tmp/score.wav
    ffmpeg -i /tmp/trailer.mkv -i /tmp/score.wav -c:v copy -c:a aac -b:a 256k -shortest /tmp/trailer.mp4
    $R still key-art.html /tmp/key-art.png                # a still: canvas pages at their own size, HTML pages by #art
    $R shots trailer.html 17.62,20.7,37.3,48.8              # frames for the store page, into shots/ beside this file
    $R still store.html /tmp/store.png                    # the store page uses those shots
    node media.mjs /tmp/trailer.mp4 work/say-something/trailer.mp4 --poster 50.2

Pages find their fonts in content/work/say-something/fonts/ (the page's own) and site/fonts/ (the frame's), so this
script serves the repo root. --root serves another folder laid out the same way.
"""
import base64
import socket
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
REL = 'scripts/campaigns/say-something'
CHUNK = 300  # frames per resumable chunk


def free_port():
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
    s.close()
    return port


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args], check=True)


def main(argv):
    root = ROOT
    if '--root' in argv:
        k = argv.index('--root')
        root = Path(argv[k + 1]).resolve()
        argv = argv[:k] + argv[k + 2:]
    if len(argv) < 3 or argv[0] not in ('sheet', 'film', 'cues', 'still', 'shots'):
        sys.exit(__doc__)
    mode, name = argv[0], argv[1]
    port = free_port()
    server = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1', '--directory', str(root)],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.6)
    host = subprocess.run("ip route | awk '/^default/{print $3; exit}'", shell=True, capture_output=True, text=True).stdout.strip()
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect(f'ws://{host}:3333/', expose_network='<loopback>')
            page = browser.new_page(viewport={'width': 1000, 'height': 700})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
            page.goto(f'http://127.0.0.1:{port}/{REL}/{name}', wait_until='load')
            page.wait_for_function('window.ready === true', timeout=30000)
            canvas = page.evaluate('typeof window.renderFrame === "function"')
            grab = lambda t: base64.b64decode(page.evaluate('t => renderFrame(t)', t).split(',', 1)[1])
            if mode == 'still':
                out = Path(argv[2])
                if canvas:
                    out.write_bytes(grab(float(argv[3]) if len(argv) > 3 else 0))
                else:
                    w, h = page.evaluate('[document.querySelector("#art").offsetWidth, document.querySelector("#art").offsetHeight]')
                    page.set_viewport_size({'width': w, 'height': h})
                    page.wait_for_timeout(300)
                    page.locator('#art').screenshot(path=str(out))
            elif mode == 'sheet':
                times = [float(x) for x in argv[2].split(',')]
                out = Path(argv[3])
                tmp = out.parent / f'.{out.stem}-sheet'
                tmp.mkdir(exist_ok=True)
                for i, t in enumerate(times):
                    (tmp / f's{i:02d}.png').write_bytes(grab(t))
                cols = 4 if len(times) > 6 else 3 if len(times) > 4 else 2 if len(times) > 1 else 1
                rows = -(-len(times) // cols)
                ffmpeg('-framerate', '1', '-i', str(tmp / 's%02d.png'), '-vf', f'scale=640:-1,tile={cols}x{rows}:padding=6:color=black',
                       '-frames:v', '1', '-q:v', '3', str(out))
                for f in tmp.iterdir():
                    f.unlink()
                tmp.rmdir()
            elif mode == 'shots':
                shots = HERE / 'shots'
                shots.mkdir(exist_ok=True)
                for i, t in enumerate(argv[2].split(',')):
                    (shots / f'{i + 1:02d}.png').write_bytes(grab(float(t)))
            elif mode == 'cues':
                Path(argv[2]).write_text(page.evaluate('JSON.stringify(cues(), null, 1)'))
            else:
                out = Path(argv[2])
                fps, dur = page.evaluate('[FPS, DURATION]')
                total = round(fps * dur)
                parts = out.parent / f'.{out.stem}-parts'
                parts.mkdir(exist_ok=True)
                chunks = []
                for c0 in range(0, total, CHUNK):
                    part = parts / f'{c0:05d}.mkv'
                    chunks.append(part)
                    if part.exists():
                        continue
                    tmp = part.with_suffix('.tmp.mkv')
                    enc = subprocess.Popen(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps),
                                            '-c:v', 'png', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'slow', '-crf', '10', '-pix_fmt', 'yuv420p',
                                            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', str(tmp)],
                                           stdin=subprocess.PIPE)
                    for i in range(c0, min(total, c0 + CHUNK)):
                        enc.stdin.write(grab(i / fps))
                    enc.stdin.close()
                    if enc.wait():
                        sys.exit('ffmpeg failed')
                    tmp.rename(part)
                    print(f'{name}: frames {c0}–{min(total, c0 + CHUNK) - 1} of {total}', flush=True)
                listing = parts / 'list.txt'
                listing.write_text(''.join(f"file '{c.name}'\n" for c in chunks))
                ffmpeg('-f', 'concat', '-safe', '0', '-i', str(listing), '-c', 'copy', str(out))
                for f in parts.iterdir():
                    f.unlink()
                parts.rmdir()
            browser.close()
            if errors:
                sys.exit(f'page errors: {errors[:3]}')
    finally:
        server.terminate()


if __name__ == '__main__':
    main(sys.argv[1:])
