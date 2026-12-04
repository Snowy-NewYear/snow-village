# 게시판(애완동물 자랑·건의함) 붙이기: board.js + 미리 넣은 사진(world/board/pet*.jpg)을 한 장짜리 JPEG 판으로 묶어 넣음
import os, io, base64, glob
from PIL import Image, ImageOps
H = os.path.dirname(os.path.abspath(__file__))
# 사진별 가운데(가로, 세로 비율) — 정사각형으로 자를 때 얼굴이 가운데 오도록
CEN = {1: (.635, .5), 2: (.5, .485), 3: (.5, .45), 4: (.5, .38), 5: (.5, .47)}
S = 360
def sheet():
    fs = sorted(glob.glob(f'{H}/../board/pet*.jpg'), key=lambda f: int(os.path.basename(f)[3:-4]))
    out = Image.new('RGB', (S * len(fs), S), 'white')
    for i, f in enumerate(fs):
        n = int(os.path.basename(f)[3:-4]); im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
        w, h = im.size; s = min(w, h); cx, cy = CEN.get(n, (.5, .5))
        x0 = min(max(0, int(cx * w - s / 2)), w - s); y0 = min(max(0, int(cy * h - s / 2)), h - s)
        out.paste(im.crop((x0, y0, x0 + s, y0 + s)).resize((S, S), Image.LANCZOS), (i * S, 0))
    b = io.BytesIO(); out.save(b, 'JPEG', quality=80, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode(), len(fs)
def inject(t):
    uri, n = sheet()
    js = open(f'{H}/board.js', encoding='utf-8').read()
    blk = '<script>window.__PET_IMG=`' + uri + '`;window.__PET_N=' + str(n) + ';</script><script>' + js + '</script>'
    i = t.index('<body>') + len('<body>')
    print('board sheet', len(uri) // 1024, 'KB', n, 'photos')
    return t[:i] + blk + t[i:]
