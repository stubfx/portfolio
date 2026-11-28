"""Renders the Ink for One Letter campaign (Maison Vélin, UNE) from its pages, frame by frame.

Local only, never part of the site's build. Every piece is a page in this folder that draws on a canvas as a pure
function of time (or of its query string, for stills): window.ready, then window.renderFrame(t) returns a PNG data URL.
It renders in Chromium on the host's Playwright server (see the global CLAUDE.md), then ffmpeg.

    R="uv run -q --with playwright==1.64.1 python -I render.py"
    $R still  stills/identity.html out/identity.png                 # a still, at the page's own size
    $R still  'stills/poster.html?city=3' out/poster-03.png         # stills take a query string
    $R sheet  film/index.html 2,8,20,41,52,58 out/film-sheet.jpg      # single times, tiled, to look at
    $R video  loops/hero.html out/hero.mp4 [--fps 60] [--from 0 --to 12] [--audio score.wav]
    $R data   film/index.html 'filmData()' out/film-data.json        # anything the page computes (the score's cues)

video pipes PNG frames straight into ffmpeg (no frames on disk): H.264 at CRF 10, the master media.mjs encodes from.
A loop's length is the page's window.LOOP, a film's window.DURATION, unless --from/--to say otherwise.
"""
import base64
import json
import socket
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

SRC = Path(__file__).resolve().parent


def free_port():
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
    s.close()
    return port


def opt(args, name, default=None, cast=str):
    if name in args:
        i = args.index(name)
        v = cast(args[i + 1])
        del args[i:i + 2]
        return v
    return default


def main(args):
    if len(args) < 3 or args[0] not in ('still', 'sheet', 'video', 'data'):
        sys.exit(__doc__)
    fps = opt(args, '--fps', 60, int)
    t0 = opt(args, '--from', None, float)
    t1 = opt(args, '--to', None, float)
    audio = opt(args, '--audio')
    mode, page_path = args[0], args[1]
    port = free_port()
    server = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1', '--directory', str(SRC)],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.5)
    host = subprocess.run("ip route | awk '/^default/{print $3; exit}'", shell=True, capture_output=True, text=True).stdout.strip()
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect(f'ws://{host}:3333/', expose_network='<loopback>')
            errors = []

            def open_page():
                pg = browser.new_page(viewport={'width': 1280, 'height': 800})
                pg.on('pageerror', lambda e: errors.append(str(e)))
                pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
                pg.goto(f'http://127.0.0.1:{port}/{page_path}')
                try:
                    pg.wait_for_function('window.ready === true', timeout=120000)
                except Exception:
                    sys.exit(f'page never got ready: {errors[:3]}')
                return pg

            page = open_page()

            def frame(t):
                # a watchdog: on a busy host a tab can hang for good. A frame that takes over a minute gets a fresh tab
                nonlocal page
                for attempt in range(4):
                    try:
                        data = page.wait_for_function('t => renderFrame(t)', arg=t, timeout=60000).json_value()
                        return base64.b64decode(data.split(',', 1)[1])
                    except Exception as e:
                        print(f'frame at {t:.3f} s: {type(e).__name__}, reopening the page', file=sys.stderr)
                        try:
                            page.close()
                        except Exception:
                            pass
                        page = open_page()
                sys.exit(f'frame at {t} s failed four times')
            if mode == 'still':
                out = Path(args[2]); out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(frame(t0 or 0))
            elif mode == 'data':
                out = Path(args[3]); out.parent.mkdir(parents=True, exist_ok=True)
                out.write_text(json.dumps(page.evaluate(args[2])))
            elif mode == 'sheet':
                times = [float(x) for x in args[2].split(',')]
                out = Path(args[3]); out.parent.mkdir(parents=True, exist_ok=True)
                tmp = out.parent / f'.{out.stem}'
                tmp.mkdir(exist_ok=True)
                for i, t in enumerate(times):
                    (tmp / f's{i:02d}.png').write_bytes(frame(t))
                cols = 4 if len(times) > 6 else 3 if len(times) > 4 else 2
                rows = -(-len(times) // cols)
                subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-framerate', '1', '-i', str(tmp / 's%02d.png'),
                                '-vf', f'scale=720:-1,tile={cols}x{rows}:padding=8:color=0x1b2236', '-frames:v', '1', '-q:v', '3', str(out)], check=True)
                for f in tmp.iterdir():
                    f.unlink()
                tmp.rmdir()
            else:
                out = Path(args[2]); out.parent.mkdir(parents=True, exist_ok=True)
                length = page.evaluate('window.LOOP || window.DURATION')
                a, b = t0 or 0, t1 if t1 is not None else length
                n = round((b - a) * fps)
                silent = out.with_name(f'.{out.stem}.silent.mp4') if audio else out
                cmd = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', str(fps), '-c:v', 'png', '-i', '-',
                       '-c:v', 'libx264', '-preset', 'slow', '-crf', '10', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(silent)]
                enc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
                started = time.time()
                for i in range(n):
                    enc.stdin.write(frame(a + i / fps))
                    if i % 120 == 0:
                        print(f'{out.name}: {i}/{n} frames, {time.time() - started:.0f} s', file=sys.stderr)
                enc.stdin.close()
                if enc.wait():
                    sys.exit('ffmpeg failed')
                if audio:
                    # the sound goes on in a second pass, from files: -shortest on a piped input cuts the picture short
                    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(silent), '-i', audio, '-map', '0:v', '-map', '1:a',
                                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', str(out)], check=True)
                    silent.unlink()
            browser.close()
            if errors:
                sys.exit(f'page errors: {errors[:3]}')
    finally:
        server.terminate()


if __name__ == '__main__':
    main(sys.argv[1:])
