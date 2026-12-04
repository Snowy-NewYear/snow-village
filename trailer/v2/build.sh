#!/bin/bash
# 트레일러 v2 빌드: 캐릭터 스프라이트(음영) → 프레임 900장 → 효과음/배경음 → mp4
set -e
cd "$(dirname "$0")"
python3 mk_sprites.py
node render.js all
python3 ../tools/audio.py
mkdir -p ../out
ffmpeg -y -framerate 30 -i ../build/v2frames/f%04d.png -i ../build/trailer_audio.wav \
  -vf "scale=1920:1080:flags=neighbor" -c:v libx264 -crf 16 -preset slow -tune animation -pix_fmt yuv420p \
  -c:a aac -b:a 192k -shortest ../out/snow_village_trailer_v2.mp4
echo done: ../out/snow_village_trailer_v2.mp4
