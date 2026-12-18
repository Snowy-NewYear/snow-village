#!/bin/bash
# 월드 빌드: world/ 소스 → index.html (한 파일)
# 필요: python3 + Pillow(PIL) + numpy. 어디서 실행해도 됨(소스 속 /home/claude 경로는 임시 폴더로 자동 치환).
# 순서: mk_world.py(월드 전체) → post.py(함께 하기·시작 화면) → dangsan/apply.py(당산나무 마당 등) → games.js 연결
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
python3 -c "import PIL, numpy" 2>/dev/null || { echo "❌ python3 Pillow, numpy 가 필요해요:  pip install Pillow numpy"; exit 1; }
# 옷 굽기 지문(옷 코드·옷 그림·동물 그림이 바뀌면 달라짐) — index.html에 넣고, outfit/ 묶음과 맞는지 확인
export BAKE_HASH="$(python3 "$ROOT/tools/bake_hash.py" "$ROOT")"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
cp -r "$ROOT/world" "$T/hc"; cd "$T/hc/merge"
mkdir -p ph
# ph 그림(물체 그림)이 없으면 지금 index.html 안에서 꺼내 씀
if ! ls ph/o_*.png >/dev/null 2>&1; then
  echo "ph 그림이 없어 index.html에서 복구해요"; python3 extract_ph.py "$ROOT/index.html" ph
fi
sed -i "s#/home/claude#$T/hc#g" *.py
if ls ph/*.py >/dev/null 2>&1; then sed -i "s#/home/claude#$T/hc#g" ph/*.py; fi
python3 mk_world.py
python3 post.py "$T/hc/merge/world.html"
# 당산나무 마당·클릭 대화·저잣거리 넓히기 등(시험판에서 만든 변경) 덧입히기
python3 dangsan/apply.py "$T/hc/merge/world.html"
python3 - "$T/hc/merge/world.html" "$T/out.html" <<'P'
import sys
s=open(sys.argv[1],encoding='utf-8').read();i=s.rindex('</body>')
open(sys.argv[2],'w',encoding='utf-8').write(s[:i]+'<script>window.MINIGAMES=window.MINIGAMES||{};</script><script src="minigames/games.js"></script>\n'+s[i:])
P
# 결과가 멀쩡할 때만 index.html 교체
grep -q 'PHIM=' "$T/out.html" && grep -q 'window.__AT=' "$T/out.html" || { echo "❌ 빌드 결과가 이상해서 index.html은 그대로 뒀어요"; exit 1; }
mv "$T/out.html" "$ROOT/index.html"
echo "OK → $ROOT/index.html"
# 옷 그림 미리 굽기: 지문이 바뀌었거나 ./build.sh --bake 면 다시 구움(Playwright 없으면 건너뜀 → 게임은 실행 중 계산으로 대신)
HAVE="$(python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get('h',''))" "$ROOT/outfit/rabbit.json" 2>/dev/null || true)"
if [ "${1:-}" = "--bake" ] || [ "$HAVE" != "$BAKE_HASH" ]; then
  if command -v node >/dev/null && node -e "require('playwright')" 2>/dev/null; then
    echo "옷 그림 굽는 중(지문 $BAKE_HASH)…"; node "$ROOT/tools/bake_outfits.js" || echo "⚠️ 옷 굽기 실패 — 게임은 실행 중 계산으로 대신 돌아가요"
  else
    echo "⚠️ Playwright가 없어 옷 굽기를 건너뜀(저장된 outfit/ 지문 ${HAVE:-없음} ≠ $BAKE_HASH → 게임은 실행 중 계산으로 대신)"
  fi
else echo "옷 굽기: 그대로(지문 $BAKE_HASH)"; fi
