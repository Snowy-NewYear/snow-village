"""당산나무·정자·보라 훈장 그림 + 지도 칸 2개를 시트 한 장(sheet.png)으로, 지도 전체 그림(mapin.png)도 만듦.
그림을 바꿀 때만 실행: python3 make_assets.py  (Pillow, numpy, opencv 필요. 지도는 mapin_orig.png 기준)"""
import os, sys, json
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(H)
sys.path.insert(0, H)
import art, mapart
from PIL import Image
mapart.build(H)  # mapin_new.png, mti2.png, mti4.png 를 src 폴더에 씀
tree, _ = art.dangsan_big(1.1)
pav = art.jeongja2(156)
hj = art.purple_hunjang(os.path.join(H, 'tg.png'))
m2 = Image.open(os.path.join(H, 'mti2.png')).convert('RGBA'); m4 = Image.open(os.path.join(H, 'mti4.png')).convert('RGBA')
items = [('tree', tree), ('pav', pav), ('hj', hj), ('m2', m2), ('m4', m4)]
W = max(im.width for _, im in items); Hh = sum(im.height for _, im in items)
sh = Image.new('RGBA', (W, Hh), (0, 0, 0, 0)); y = 0; R = {}
for k, im in items:
    sh.paste(im, (0, y)); R[k] = [0, y, im.width, im.height]; y += im.height
sh.save(os.path.join(OUT, 'sheet.png'))
json.dump(R, open(os.path.join(OUT, 'sheet.json'), 'w'))
Image.open(os.path.join(H, 'mapin_new.png')).save(os.path.join(OUT, 'mapin.png'))
print('sheet', sh.size, R)
