"""마을 전 부치기 마당의 전 그림(번철 위 전·소반 위 전·곁상 접시 전·소쿠리 전·전 더미)을 '전 훔쳐먹기' 게임의 전 6종으로 다시 그림.
게임 전 도트(12×10)는 jesa-game src/jeon/sprites.ts 의 JEON_ART 를 그대로 옮김.
원본: world/jeon/o_jtab.png·o_rtab.png·o_stab.png·o_sk0.png·o_jpile.png (처음 실행 때 *_orig.png 로 백업해 두고 늘 원본에서 다시 그림)
결과: 같은 파일 + world/merge/zones.js 안 IM 그림(jtab·rtab·stab·sk0·jpile)도 바꿔 넣음.
사용: python3 world/merge/jeon_from_game.py
"""
import os, io, re, base64, shutil
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
JD = os.path.join(HERE, '..', 'jeon')

ART = {
 'hobak': (['...xxxxxx...','..xGGGGGGx..','.xGPPppppGx.','xGppkpprppGx','xGppkpprppGx','xGpppkrpppGx','xGppppppppGx','.xGppppppGx.','..xGGGGGGx..','...xxxxxx...'],
           {'x':'#733d2f','G':'#a9c75c','p':'#ffcf86','P':'#ffe2ac','k':'#2f7a3e','r':'#c8423a'}),
 'dongtae': (['..xxxxxxxx..','.xCCCCCCCCx.','xCccccccccCx','xCcckccrccCx','xCcckccrccCx','xCccckrcccCx','xCccccccccCx','xCccccccccCx','.xCCCCCCCCx.','..xxxxxxxx..'],
             {'x':'#733d2f','C':'#f6cf8c','c':'#ffeebc','k':'#2f7a3e','r':'#c8423a'}),
 'ttaeng': (['...xxxxxx...','..xOOOOOOx..','.xOookkooOx.','xOookkkkooOx','xOoookkoooOx','xOookkkkooOx','xOoooKkoooOx','.xOooooooOx.','..xOOOOOOx..','...xxxxxx...'],
            {'x':'#733d2f','O':'#f2a64e','o':'#fbbd68','k':'#236e3a','K':'#18502a'}),
 'kkochi': (['.....s......','.xxxxxxxxxx.','xYYYYsYYYYYx','xGGGGsGGGGGx','xPPPPsPPPPPx','xRRRRsRRRRRx','xRRRRsRRRRRx','.xxxxxxxxxx.','.....s......','.....s......'],
            {'x':'#733d2f','s':'#b9783e','Y':'#f7e33a','G':'#1f8a3c','P':'#ffe0c8','R':'#ee6f5f'}),
 'pyogo': (['...xxxxxx...','..xbbwwbbx..','.xbwbwwbwbx.','xbbbwwwwbbbx','xbwwwbbwwwbx','xbbbwwwwbbbx','xbbwbwwbwbbx','.xbbbwwbbbx.','..xbbbbbbx..','...xxxxxx...'],
           {'x':'#3a2010','b':'#5a3416','w':'#ffe8b4'}),
 'gamja': (['...xxxxxx...','..xYYYYYYx..','.xYyyyyyyYx.','xYyyLLyyyyYx','xYyLyyyyyyYx','xYyyyyyyyyYx','xYyyyyyyyyYx','.xYyyyyyyYx.','..xYYYYYYx..','...xxxxxx...'],
           {'x':'#733d2f','Y':'#f8d25a','y':'#f2bf30','L':'#ffe08a'}),
}
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5)) + (255,)
def jeon(k, flip=False, drop=()):
    rows, col = ART[k]; rows = [r for i, r in enumerate(rows) if i not in drop]
    im = Image.new('RGBA', (12, len(rows)), (0, 0, 0, 0))
    for y, r in enumerate(rows):
        for x in range(12):
            ch = r[11 - x if flip else x]
            if ch in col: im.putpixel((x, y), hx(col[ch]))
    return im

OLD_JEON = {(244,196,84),(214,150,52),(255,232,150),(236,110,70),(150,200,110)}
def erase(im, box, fill):
    x0, y0, x1, y1 = box
    for y in range(y0, y1):
        for x in range(x0, x1):
            p = im.getpixel((x, y))
            if p[3] and p[:3] in OLD_JEON: im.putpixel((x, y), fill)

def src(name):
    o = os.path.join(JD, name + '_orig.png'); f = os.path.join(JD, name + '.png')
    if not os.path.exists(o): shutil.copy(f, o)
    return Image.open(o).convert('RGBA')

def jtab():
    """번철 위 전 4장: 애호박전·동그랑땡·동태전·감자전 (가운데 한 줄을 빼 9줄로 — 번철 안에 들어가게)"""
    im = src('o_jtab'); erase(im, (0, 0, 80, 20), (76, 66, 88, 255))
    for i, k in enumerate(['hobak', 'ttaeng', 'dongtae', 'gamja']):
        im.alpha_composite(jeon(k, flip=i % 2 == 1, drop=(5,)), (10 + i * 14, 6))
    return im

def rtab():
    """소반 위 전 세 장(뒤 감자전, 앞 동그랑땡·애호박전)"""
    im = src('o_rtab'); erase(im, (0, 0, 44, 22), (251, 234, 213, 255))
    for k, x, y in [('gamja', 16, 4), ('ttaeng', 9, 8), ('hobak', 23, 8)]:
        im.alpha_composite(jeon(k, flip=(k == 'hobak'), drop=(5,)), (x, y))
    return im

def stab():
    """곁상 접시 위 전 두 장(동태전·동그랑땡)"""
    im = src('o_stab')
    for y in range(5, 13):
        for x in range(7, 31):
            p = im.getpixel((x, y))
            if y < 12: im.putpixel((x, y), (0, 0, 0, 0))
            elif p[:3] in OLD_JEON or p[:3] == (115, 61, 47): im.putpixel((x, y), (251, 234, 213, 255))
    im.alpha_composite(jeon('dongtae'), (17, 3)); im.alpha_composite(jeon('ttaeng', flip=True), (8, 4))
    return im

def sk0():
    """소쿠리에 담긴 전(애호박전·감자전·동그랑땡). 소쿠리 앞쪽(11줄부터)은 전 위에 다시 그려 안에 담긴 듯이"""
    o = src('o_sk0'); W, H = o.size
    BASK = {(115,61,47),(150,102,60),(60,38,30),(120,76,46),(98,60,38)}
    base = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for y in range(9, H):
        for x in range(W):
            p = o.getpixel((x, y))
            if p[3] and p[:3] in BASK: base.putpixel((x, y), p)
    im = base.copy()
    for k, x, y, f in [('hobak', 3, 2, False), ('gamja', 15, 2, True), ('ttaeng', 9, 3, False)]:
        im.alpha_composite(jeon(k, flip=f, drop=(5,)), (x, y))
    front = base.crop((0, 11, W, H)); im.alpha_composite(front, (0, 11))
    return im

def tray(W, H, cx, cy, rx, ry):
    """둥글넓적한 대나무 소쿠리(채반): 짙은 밤색 테두리 + 밝은 테 + 엮은 무늬"""
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    OUT, RIM, RIMD, W1, W2, IN = (115,61,47,255), (214,170,104,255), (176,124,70,255), (196,146,84,255), (160,108,58,255), (138,90,50,255)
    for y in range(H):
        for x in range(W):
            d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2
            if d > 1: continue
            d2 = ((x + .5 - cx) / (rx - 3.2)) ** 2 + ((y + .5 - cy + .8) / (ry - 2.4)) ** 2
            if d > .80 and d2 > 1: c = OUT if d > .93 else (RIM if y < cy else RIMD)
            elif d2 <= 1: c = (W1 if (x // 2 + y) % 3 else W2) if (x + y) % 2 else IN
            else: c = RIM if y < cy else RIMD
            im.putpixel((x, y), c)
    return im

def jpile():
    """전 더미: 소쿠리(채반) 위에 탑 세 개(애호박·감자·동태) + 흩어진 동그랑땡·표고전"""
    o = src('o_jpile'); W, H = o.size
    im = tray(W, H, 30, 43.5, 29.5, 6.5)
    # 종류별로 한 탑씩, 가운데 탑이 뒤에. 한 장 위로 3칸씩
    for k, bx, by, n in [('gamja', 21, 30, 5), ('hobak', 9, 33, 4), ('dongtae', 33, 33, 4)]:
        for j in range(n):
            im.alpha_composite(jeon(k, flip=j % 2 == 1), (bx, by - j * 3))
    im.alpha_composite(jeon('ttaeng', drop=(5,)), (2, 39)); im.alpha_composite(jeon('pyogo', flip=True, drop=(5,)), (45, 39))
    return im

def main():
    out = {'jtab': jtab(), 'rtab': rtab(), 'stab': stab(), 'sk0': sk0(), 'jpile': jpile()}
    zp = os.path.join(HERE, 'zones.js'); z = open(zp, encoding='utf-8').read()
    for k, im in out.items():
        im.save(os.path.join(JD, 'o_' + k + '.png'))
        b = io.BytesIO(); im.save(b, 'PNG')
        u = 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
        z, n = re.subn(r'"%s": "data:image/png;base64,[^"]+"' % k, '"%s": "%s"' % (k, u), z)
        assert n == 1, (k, n)
    open(zp, 'w', encoding='utf-8').write(z)
    print('ok', list(out))

if __name__ == '__main__':
    main()
