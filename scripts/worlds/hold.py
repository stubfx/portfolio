"""Commit one page while others are still in review (docs/WORLDS.md, "One page, one commit").

Pages share content/media.json and content/index.md, so a page's commit must not list another page's media or link to a
page that isn't in it, or that commit can't build on its own. `hold` writes both files without the held pages: their media
entries (their folder, and the embed posters their Markdown points at, which sit beside the page in content/work/) and
their homepage card turned back into a planned item, and any table row linking to them dropped. Stage and commit, then `restore` puts the full files back.

usage: python3 -I scripts/worlds/hold.py hold SLUG...   then: gitt add …; gitt commit …   then: python3 -I scripts/worlds/hold.py restore
The originals wait in .git/hold/, which git never commits."""
import json
import os
import re
import shutil
import sys

repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
content, keep = os.path.join(repo, 'content'), os.path.join(repo, '.git', 'hold')
mode, slugs = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
if mode == 'hold':
    os.makedirs(keep, exist_ok=True)
    for f in ('media.json', 'index.md'):
        shutil.copy(os.path.join(content, f), os.path.join(keep, f))
    posters = set()
    for slug in slugs:
        page = os.path.join(content, 'work', f'{slug}.md')
        md = open(page).read() if os.path.exists(page) else ''
        posters |= {f'work/vimeo-{v}.jpg' for v in re.findall(r'vimeo\.com/(\d+)', md)}
        posters |= {f'work/youtube-{v}.jpg' for v in re.findall(r'youtu(?:\.be/|be\.com/watch\?v=)([\w-]+)', md)}
    media = json.load(open(os.path.join(content, 'media.json')))
    media = {k: v for k, v in media.items() if not any(k.startswith(f'work/{s}/') for s in slugs) and k not in posters}
    open(os.path.join(content, 'media.json'), 'w').write(json.dumps(media, indent=2, ensure_ascii=False) + '\n')
    index = open(os.path.join(content, 'index.md')).read()
    for slug in slugs:  # "- [Title](work/slug.md): note" becomes "- Title: note", a planned card
        index = re.sub(rf'^- \[([^\]]+)\]\(work/{re.escape(slug)}\.md\):', r'- \1:', index, flags=re.M)
        # a table row that links to it (the Generated section's production table) waits with it
        index = re.sub(rf'^\|[^\n]*\]\(work/{re.escape(slug)}\.md\)[^\n]*\|\n', '', index, flags=re.M)
    open(os.path.join(content, 'index.md'), 'w').write(index)
    print('held:', ', '.join(slugs), f'({len(posters)} embed posters)')
elif mode == 'restore':
    for f in ('media.json', 'index.md'):
        shutil.copy(os.path.join(keep, f), os.path.join(content, f))
    print('restored')
else:
    sys.exit(__doc__)
