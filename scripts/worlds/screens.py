"""Viewport screenshots while scrolling: what a visitor sees, scroll-driven reveals included (a full-page screenshot hides
them). The alignment check's evidence (docs/WORLDS.md, step 3). Runs in the host's Chromium (the global CLAUDE.md).

usage: uv run -q --with playwright==1.64.1 python -I scripts/worlds/screens.py OUTDIR URL WIDTH [STEP]
       e.g. screens.py /tmp/.../desk http://127.0.0.1:8099/work/waylay/ 1440 900
       writes OUTDIR/<width>-00.png, -01.png… one per STEP px of scroll (default 800 on desktop, 700 on phones)"""
import os
import subprocess
import sys

from playwright.sync_api import sync_playwright

out, url, w = sys.argv[1], sys.argv[2], int(sys.argv[3])
step = int(sys.argv[4]) if len(sys.argv) > 4 else (800 if w > 800 else 700)
os.makedirs(out, exist_ok=True)
host = subprocess.run("ip route | awk '/^default/{print $3; exit}'", shell=True, capture_output=True, text=True).stdout.strip()
with sync_playwright() as p:
    b = p.chromium.connect(f'ws://{host}:3333/', expose_network='<loopback>')
    pg = b.new_context(viewport={'width': w, 'height': 900 if w > 800 else 844}).new_page()
    errors = []
    pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.goto(url, wait_until='networkidle')
    pg.wait_for_timeout(1500)
    h = pg.evaluate('document.documentElement.scrollHeight')
    for i, y in enumerate(range(0, h, step)):
        pg.evaluate(f'window.scrollTo(0, {y})')
        pg.wait_for_timeout(900)
        pg.screenshot(path=f'{out}/{w}-{i:02d}.png')
    print(out, w, 'height', h, 'sideways scroll', pg.evaluate('document.documentElement.scrollWidth') > w, 'errors', errors[:3])
    b.close()
