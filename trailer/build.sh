#!/bin/bash
# 트레일러 전체 빌드: 촬영용 페이지 → 프레임 900장 → 사운드 → mp4
set -e
cd "$(dirname "$0")"
python3 make_page.py
rm -rf build/frames && node render.js all 30
python3 tools/audio.py
ffmpeg -v error -y -framerate 30 -i build/frames/f_%05d.png -i build/trailer_audio.wav \
  -c:v libx264 -preset slow -crf 16 -tune animation -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart \
  out/snow_village_trailer.mp4
echo "OK → trailer/out/snow_village_trailer.mp4"
