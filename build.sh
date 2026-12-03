#!/bin/bash
# 월드 빌드: world/ 소스 → index.html (한 파일)
# 필요: python3 + Pillow(PIL). 어디서 실행해도 됨(절대경로는 임시 폴더로 자동 치환).
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"
cp -r "$ROOT/world" "$T/hc"; cd "$T/hc/merge"
sed -i "s#/home/claude#$T/hc#g" *.py ph/*.py
python3 mk_world.py
python3 - "$T/hc/merge/world.html" "$ROOT/index.html" <<'P'
import sys
s=open(sys.argv[1]).read();i=s.rindex('</body>')
open(sys.argv[2],'w').write(s[:i]+'<script src="minigames/games.js"></script>\n'+s[i:])
P
rm -rf "$T"; echo "OK → $ROOT/index.html"
