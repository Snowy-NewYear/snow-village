#!/bin/bash
# 월드 빌드: world/ 소스 → index.html (한 파일)
# 필요: python3 + Pillow(PIL). 어디서 실행해도 됨(절대경로는 임시 폴더로 자동 치환).
# world/merge/ph/ (구역 꾸밈 원본 그림, .gitignore 됨)가 있으면 전체 빌드,
# 없으면 world/base/world_base.html.gz(기존 빌드 결과)에 온라인·시작 화면만 덧붙인다.
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"
cp -r "$ROOT/world" "$T/hc"; cd "$T/hc/merge"
if [ -d ph ]; then
  sed -i "s#/home/claude#$T/hc#g" *.py ph/*.py
  python3 mk_world.py
else
  echo "ph/ 없음 → 기존 빌드 결과(world/base)에 덧붙이기 모드"
  python3 -c "import gzip,sys;open(sys.argv[2],'w',encoding='utf-8').write(gzip.open(sys.argv[1],'rt',encoding='utf-8').read())" "$ROOT/world/base/world_base.html.gz" world.html
fi
python3 post.py "$T/hc/merge/world.html"
python3 - "$T/hc/merge/world.html" "$ROOT/index.html" <<'P'
import sys
s=open(sys.argv[1],encoding='utf-8').read();i=s.rindex('</body>')
open(sys.argv[2],'w',encoding='utf-8').write(s[:i]+'<script src="minigames/games.js"></script>\n'+s[i:])
P
rm -rf "$T"; echo "OK → $ROOT/index.html"
