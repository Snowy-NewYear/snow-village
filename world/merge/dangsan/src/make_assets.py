"""당산나무·정자·보라 훈장 그림 + 지도 칸 3개를 시트 한 장(sheet.png)으로, 지도 전체 그림(mapin.png)도 만듦.
그림을 바꿀 때만 실행: python3 make_assets.py  (Pillow, numpy, opencv 필요. 지도는 mapin_orig.png 기준)"""
import os, sys, json
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(H)
sys.path.insert(0, H)
import art, mapart, mapart2
from PIL import Image
MAP = mapart2.build(mapart.build(H), Image.open(os.path.join(H, 'mapin_orig.png')))   # mapart: 풍등 자리 등 1차, mapart2: 눈 쌓인 언덕·눈꽃당·이름표 바탕
for f in ('mapin_new', 'mti2', 'mti4'): os.remove(os.path.join(H, f + '.png'))   # mapart 가 남기는 중간 파일은 안 씀
tree, _ = art.dangsan_big(1.1)
pav = art.jeongja2(156)
hj = art.purple_hunjang(os.path.join(H, 'tg.png'))
# 폰 지도 칸 그림(지도에서 오려 냄): m1 위 가운데 · m2 오른쪽 위 · m4 가운데
m1, m2, m4 = [MAP.crop(b).convert('RGBA') for b in ((460, 87, 800, 337), (880, 87, 1220, 337), (460, 411, 800, 661))]
items = [('tree', tree), ('pav', pav), ('hj', hj), ('m2', m2), ('m4', m4), ('m1', m1)]
W = max(im.width for _, im in items); Hh = sum(im.height for _, im in items)
sh = Image.new('RGBA', (W, Hh), (0, 0, 0, 0)); y = 0; R = {}
for k, im in items:
    sh.paste(im, (0, y)); R[k] = [0, y, im.width, im.height]; y += im.height
sh.save(os.path.join(OUT, 'sheet.png'))
json.dump(R, open(os.path.join(OUT, 'sheet.json'), 'w'))
MAP.save(os.path.join(OUT, 'mapin.png'))
print('sheet', sh.size, R)
