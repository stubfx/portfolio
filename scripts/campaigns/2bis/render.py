"""Renders the 2bis campaign from campaign.html, in the host's Chromium (the Playwright server, see the global CLAUDE.md).

Every picture and film of the campaign is a scene in campaign.html: a pure function of time drawn on a canvas.
Stills are a scene at one moment; films are every frame, piped straight into ffmpeg (no frames on disk).

    uv run -q --with playwright==1.64.1 python -I render.py list
    uv run -q --with playwright==1.64.1 python -I render.py still   <scene> <out.png> [t]
    uv run -q --with playwright==1.64.1 python -I render.py sheet   <scene> <t1,t2,...> <out.jpg>
    uv run -q --with playwright==1.64.1 python -I render.py film    <scene> <out.mp4> [first_s last_s]
    uv run -q --with playwright==1.64.1 python -I render.py cues    <scene> <out.json>

film: a near-lossless H.264 4:4:4 master (crf 8) at the scene's own fps (60), the length the scene declares. Add sound with sound.py and mux
(see make.sh). Serves this folder on a free loopback port for the length of the run, then stops.
"""
import base64
import json
import socket
import subprocess
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent


def free_port():
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    port = s.getsockname()[1]
    s.close()
    return port


def main(args):
    if not args or args[0] not in ('list', 'still', 'sheet', 'film', 'cues'):
        sys.exit(__doc__)
    port = free_port()
    server = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1', '--directory', str(HERE)],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.5)
    host = subprocess.run("ip route | awk '/^default/{print $3; exit}'", shell=True, capture_output=True, text=True).stdout.strip()
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect(f'ws://{host}:3333/', expose_network='<loopback>')
            page = browser.new_page(viewport={'width': 900, 'height': 900})
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
            scene = args[1] if len(args) > 1 else ''
            page.goto(f'http://127.0.0.1:{port}/campaign.html?s={scene}')
            page.wait_for_function('window.ready === true', timeout=20000)
            if errors:
                sys.exit(f'page errors: {errors[:3]}')
            if args[0] == 'list':
                for name, m in page.evaluate('window.scenes()').items():
                    print(f"{name:14} {m['w']}x{m['h']}  {m['dur']}s @ {m['fps']}fps")
                return
            if args[0] == 'cues':
                cues = page.evaluate(f'SCENES[{scene!r}].cues || []')
                Path(args[2]).write_text(json.dumps({'dur': page.evaluate('window.meta.dur'), 'cues': cues}))
                return
            meta = page.evaluate('window.meta')
            grab = lambda t: base64.b64decode(page.evaluate('t => window.renderFrame(t)', t).split(',', 1)[1])
            if args[0] == 'still':
                t = float(args[3]) if len(args) > 3 else 0.0
                Path(args[2]).write_bytes(grab(t))
            elif args[0] == 'sheet':
                times = [float(x) for x in args[2].split(',')]
                cols = 4 if len(times) > 6 else 3 if len(times) > 4 else 2 if len(times) > 1 else 1
                rows = -(-len(times) // cols)
                tile = 900 if meta['w'] >= meta['h'] else 480
                ff = subprocess.Popen(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', '1', '-i', '-',
                                       '-vf', f'scale={tile}:-1,tile={cols}x{rows}:padding=8:color=0x333333', '-frames:v', '1', '-q:v', '3', args[3]],
                                      stdin=subprocess.PIPE)
                for t in times:
                    ff.stdin.write(grab(t))
                ff.stdin.close()
                ff.wait()
            else:
                fps, dur = meta['fps'], meta['dur']
                first = float(args[3]) if len(args) > 3 else 0.0
                last = float(args[4]) if len(args) > 4 else dur
                n0, n1 = round(first * fps), round(last * fps)
                ff = subprocess.Popen(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'png', '-framerate', str(fps),
                                       '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '8', '-pix_fmt', 'yuv444p', args[2]], stdin=subprocess.PIPE)
                t0 = time.time()
                for i in range(n0, n1):
                    ff.stdin.write(grab(i / fps))
                    if i % (fps * 2) == 0:
                        print(f'  {scene} {i / fps:6.2f}s  ({time.time() - t0:.0f}s elapsed)', flush=True)
                ff.stdin.close()
                ff.wait()
            if errors:
                sys.exit(f'page errors: {errors[:3]}')
            browser.close()
    finally:
        server.terminate()


if __name__ == '__main__':
    main(sys.argv[1:])
