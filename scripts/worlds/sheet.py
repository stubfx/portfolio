"""A contact sheet of screenshots, to review a page at a glance.

usage: uv run -q --with pillow python -I scripts/worlds/sheet.py OUT.png COLUMNS SCALE FILE...
       e.g. sheet.py desk.png 4 0.25 desk/1440-*.png"""
import sys

from PIL import Image

out, cols, s = sys.argv[1], int(sys.argv[2]), float(sys.argv[3])
ims = [Image.open(f) for f in sys.argv[4:]]
ims = [im.resize((int(im.width * s), int(im.height * s))) for im in ims]
w, h = max(i.width for i in ims), max(i.height for i in ims)
rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (w + 8), rows * (h + 8)), (110, 110, 110))
for k, im in enumerate(ims):
    sheet.paste(im, ((k % cols) * (w + 8), (k // cols) * (h + 8)))
sheet.save(out)
print(out, sheet.size)
