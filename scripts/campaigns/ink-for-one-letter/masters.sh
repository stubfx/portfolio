#!/bin/sh
# Renders every master of the campaign into the folder given (default ../masters), from the pages in this folder.
# Needs uv, ffmpeg and the host's Playwright server (render.py). Long: the film alone is 3600 frames.
set -e
cd "$(dirname "$0")"
OUT=${1:-../masters}
R="uv run -q --with playwright==1.64.1 python -I render.py"
mkdir -p "$OUT"
# the film: its cues, its score, then the picture with the sound
$R data film/index.html 'filmData()' "$OUT/film-data.json"
uv run -q --with numpy python -I film/score.py "$OUT/film-data.json" "$OUT/une-lettre-score.wav"
$R video film/index.html "$OUT/une-lettre.mp4" --audio "$OUT/une-lettre-score.wav"
# the loops
$R video loops/hero.html "$OUT/hero.mp4" --fps 30
$R video 'loops/relay.html?night=1' "$OUT/relay.mp4" --fps 30
$R video loops/box.html "$OUT/box.mp4" --fps 30
$R video loops/social.html "$OUT/social.mp4" --fps 30
# the stills (PNG; media.mjs makes the JPEGs)
$R still 'stills/identity.html?sheet=marks' "$OUT/marks.png"
$R still 'stills/identity.html?sheet=system' "$OUT/system.png"
$R still stills/pen.html "$OUT/pen.png"
$R still 'stills/kv.html?n=1' "$OUT/kv-letter.png"
$R still 'stills/kv.html?n=2' "$OUT/kv-world.png"
$R still 'stills/kv.html?n=3' "$OUT/kv-cap.png"
$R still stills/posters.html "$OUT/posters.png"
$R still 'stills/posters.html?n=7' "$OUT/poster-london.png"
$R still stills/street.html "$OUT/street.png"
# the page's divider mask (world.css uses it as line.png)
$R still stills/divider.html "$OUT/line.png"
