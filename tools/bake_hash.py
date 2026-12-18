# 옷 굽기 입력 지문: 이 파일들이 바뀌면 outfit/ 묶음을 다시 구워야 함(build.sh가 확인)
# 쓰는 법: python3 tools/bake_hash.py [저장소 루트]
import hashlib, glob, os, sys
R = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..'))
M = os.path.join(R, 'world', 'merge')
FILES = [os.path.join(M, f) for f in ('shop_more.js', 'outfit_data.js', 'shop2.json', 'shop2.png', 'outfit_bake.js')]
FILES += sorted(glob.glob(os.path.join(R, 'world', 'chars', 'characters', '*', '*_sheet_*.png')))
FILES += [os.path.join(R, 'tools', f) for f in ('bake_outfits.js', 'outfit_probe.js')]
h = hashlib.sha1()
for f in FILES:
    h.update(os.path.relpath(f, R).encode()); h.update(b'\0')
    with open(f, 'rb') as fp: h.update(fp.read())
print(h.hexdigest()[:12])
