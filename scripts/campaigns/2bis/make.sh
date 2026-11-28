#!/bin/sh
# Re-renders every master of the 2bis campaign from code, into ../masters (or $1).
# Needs: the host's Playwright server (render.py finds it), uv, ffmpeg. Runs from this folder.
set -e
cd "$(dirname "$0")"
M=${1:-../masters}; mkdir -p "$M"
R="uv run -q --with playwright==1.64.1 python -I render.py"
for s in identity clocks poster-sequence poster-meet poster-year poster-programme wall plate line invites; do
  $R still "$s" "$M/$s.png"
  ffmpeg -hide_banner -loglevel error -y -i "$M/$s.png" -pix_fmt rgb24 "$M/$s.rgb.png" && mv "$M/$s.rgb.png" "$M/$s.png"   # opaque: no alpha channel
done
$R film dial "$M/dial.mp4"          # the logo, running: 10 s seamless loop, 1440 x 1440
$R film story "$M/story.mp4"        # the 9:16 story: 8 s seamless loop
$R film film "$M/film-picture.mp4"  # the opening film, picture: 36 s
$R cues film "$M/film-cues.json"    # its sound cues, from the same scene
uv run -q --with numpy --with scipy python -I sound.py "$M/film-cues.json" "$M/film.wav"
ffmpeg -hide_banner -loglevel error -y -i "$M/film-picture.mp4" -i "$M/film.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest "$M/film.mp4"
rm "$M/film-picture.mp4" "$M/film-cues.json"
