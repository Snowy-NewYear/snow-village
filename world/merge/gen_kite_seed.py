# 연 구경하기에 미리 걸어 두는 연(주민 사장님 연 + 예시 유저 연) 도안 → kite_seed.js
# 공방 연(16x20)보다 고운 28x36 그림. 색은 그림마다 팔레트로 저장. 실행: python3 gen_kite_seed.py [미리보기.png]
import json, math, os, sys
W, H = 28, 36
def hx(s): s = s.lstrip('#'); return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16))
def mix(a, b, t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def dk(c, k=.72): return tuple(int(v*k) for v in c)
def lt(c, k=.4): return tuple(int(v+(255-v)*k) for v in c)
NV, WH, HJ = hx('#1f1a2e'), hx('#fffaf0'), hx('#f6ecd6')

def new(c): return [[c]*W for _ in range(H)]
def put(g, x, y, c):
    if 0 <= x < W and 0 <= y < H: g[int(y)][int(x)] = c
def vgrad(g, a, b, y0=0, y1=H-1):
    for y in range(y0, y1+1):
        c = mix(a, b, (y-y0)/max(1, y1-y0))
        for x in range(W): g[y][x] = c
def inell(x, y, cx, cy, rx, ry): return ((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2 <= 1
def ell(g, cx, cy, rx, ry, c, shade=False):
    for y in range(H):
        for x in range(W):
            if inell(x, y, cx, cy, rx, ry):
                if shade:
                    d = ((x+.5-cx+rx*.35)/rx)**2+((y+.5-cy+ry*.35)/ry)**2
                    g[y][x] = lt(c, .35) if d < .18 else dk(c, .82) if not inell(x-1, y-1, cx, cy, rx, ry) or (x+.5-cx)/rx+(y+.5-cy)/ry > 1.05 else c
                else: g[y][x] = c
def inpoly(px_, py, P):
    ins, j = False, len(P)-1
    for i in range(len(P)):
        xi, yi = P[i]; xj, yj = P[j]
        if (yi > py) != (yj > py) and px_ < (xj-xi)*(py-yi)/(yj-yi)+xi: ins = not ins
        j = i
    return ins
def poly(g, P, c):
    for y in range(H):
        for x in range(W):
            if inpoly(x+.5, y+.5, P): g[y][x] = c
def line(g, x0, y0, x1, y1, c, w=1):
    n = int(max(abs(x1-x0), abs(y1-y0))*2)+1
    for i in range(n+1):
        t = i/n; x, y = x0+(x1-x0)*t, y0+(y1-y0)*t
        for dx in range(w):
            for dy in range(w): put(g, round(x)+dx-(w//2), round(y)+dy-(w//2), c)
def rect(g, x0, y0, x1, y1, c):
    for y in range(y0, y1+1):
        for x in range(x0, x1+1): put(g, x, y, c)
def outline(g, region, c):
    """region: 칸→bool. 그 둘레 바깥 한 칸을 c로"""
    m = [[region(x, y) for x in range(W)] for y in range(H)]
    for y in range(H):
        for x in range(W):
            if not m[y][x] and any(0 <= y+dy < H and 0 <= x+dx < W and m[y+dy][x+dx] for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0))): g[y][x] = c
def frame(g, c, c2=None):
    for x in range(W): g[0][x] = g[H-1][x] = c
    for y in range(H): g[y][0] = g[y][W-1] = c
    if c2:
        for x in range(1, W-1): g[1][x] = g[H-2][x] = c2
        for y in range(1, H-1): g[y][1] = g[y][W-2] = c2
def star(g, x, y, c, big=False):
    put(g, x, y, c)
    if big:
        for d in (-1, 1): put(g, x+d, y, c); put(g, x, y+d, c)
def flower(g, cx, cy, petal, core, r=1):
    for dx, dy in ((0, -r), (-r, 0), (r, 0), (0, r), (-r, -r) if r > 1 else (0, 0)):
        put(g, cx+dx, cy+dy, petal)
    if r > 1:
        for dx, dy in ((0, -2), (-2, 0), (2, 0), (0, 2), (-1, -1), (1, -1), (-1, 1), (1, 1)): put(g, cx+dx, cy+dy, petal)
        for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)): put(g, cx+dx, cy+dy, lt(petal, .45))
    put(g, cx, cy, core)

K = []
# ---------- 양 사장님: 태극 + 건곤감리 ----------
g = new(HJ); frame(g, NV, hx('#e8d8b8'))
RD, BL = hx('#d23a36'), hx('#2f5fb8')
cx, cy, R = 14, 18, 7.6
for y in range(H):
    for x in range(W):
        dx, dy = x+.5-cx, y+.5-cy
        if dx*dx+dy*dy <= R*R:
            inL, inR = (dx+R/2)**2+dy*dy <= (R/2)**2, (dx-R/2)**2+dy*dy <= (R/2)**2
            red = (dy < 0 and not inL) or inR
            c = RD if red else BL
            if dx*dx+dy*dy > (R-1.1)**2: c = dk(c, .8)
            elif (dx+3)**2+(dy+3)**2 < 6: c = lt(c, .25)
            g[y][x] = c
# 괘: 건(☰) 왼위, 곤(☷) 오아래, 감(☵) 오위, 리(☲) 왼아래 — 대각선 방향 짧은 막대
def gwae(x0, y0, pat, flip):
    for k, solid in enumerate(pat):
        y = y0+k*2
        for i in range(6):
            if not solid and i in (2, 3): continue
            put(g, x0+i, y, NV)
gwae(3, 3, [1, 1, 1], 0); gwae(19, 28, [0, 0, 0], 0); gwae(19, 3, [0, 1, 0], 0); gwae(3, 28, [1, 0, 1], 0)
K.append(('양 사장님', g))

# ---------- 아기 양: 무지개 언덕 + 구름 + 해 ----------
g = new(WH); vgrad(g, hx('#7cc6ef'), hx('#d6f0fb'))
ell(g, 22, 6, 3.2, 3.2, hx('#ffd23c'), shade=True)
for i in range(8):
    a = math.pi*2*i/8; put(g, 22+round(math.cos(a)*5), 6+round(math.sin(a)*5), hx('#ffe27a'))
cols = [hx(c) for c in ('#e8483e', '#f08a2c', '#f5cd3a', '#6cbf4a', '#3b86dd', '#6a52c8')]
for i, c in enumerate(cols):
    for y in range(H):
        for x in range(W):
            d = math.hypot(x+.5-14, y+.5-27)
            if 11.5-i*1.6 >= d > 10-i*1.6 and y < 27: g[y][x] = c
for (ccx, ccy, rx, ry) in ((5, 26, 5, 3), (10, 28, 5, 3.2), (19, 28, 5, 3.2), (24, 26, 4.6, 3)):
    ell(g, ccx, ccy, rx, ry, WH)
for y in range(29, H):
    for x in range(W): g[y][x] = mix(hx('#8fd06a'), hx('#5aa83e'), (y-29)/7)
for (sx, sy) in ((6, 32), (15, 31), (22, 33)):
    ell(g, sx, sy, 2.2, 1.6, WH); put(g, sx-2, sy, NV); put(g, sx+1, sy+2, NV); put(g, sx-1, sy+2, NV)
outline(g, lambda x, y: False, NV)
K.append(('아기 양', g))

# ---------- 쥐 사장님: 달밤 마을 ----------
g = new(NV); vgrad(g, hx('#1c1846'), hx('#5a4bb8'), 0, 26)
for y in range(H):
    for x in range(W):
        if inell(x, y, 15, 10, 6.2, 6.2) and not inell(x, y, 18.2, 8.2, 5.4, 5.4):
            g[y][x] = hx('#ffe27a') if (x+y) % 7 else hx('#ffd23c')
for (x, y, b) in ((4, 4, 1), (24, 5, 0), (6, 14, 0), (23, 15, 1), (3, 21, 0), (10, 3, 0), (26, 22, 0), (19, 20, 0)):
    star(g, x, y, hx('#fff6c8'), b)
# 기와지붕 마을 실루엣 + 노란 창
ROOF = hx('#2a2440')
for (x0, x1, top) in ((0, 9, 25), (8, 19, 23), (18, 27, 26)):
    for y in range(top, H):
        for x in range(x0, x1+1):
            if y < top+3 and (x < x0+(top+3-y) or x > x1-(top+3-y)): continue
            g[y][x] = ROOF
    for x in range(x0, x1+1): put(g, x, top+3, hx('#4a3a6a'))
for (x, y) in ((3, 30), (6, 30), (12, 28), (15, 28), (12, 32), (22, 31), (25, 31)):
    rect(g, x, y, x+1, y+1, hx('#ffcf5a'))
K.append(('쥐 사장님', g))

# ---------- 호랑이 사장님: 호랑이 얼굴 ----------
OR, OD, BK = hx('#f28a2a'), hx('#c8641a'), hx('#2a1c18')
g = new(hx('#ffe9b8')); frame(g, NV)
ell(g, 6, 7, 3.6, 3.6, OR); ell(g, 22, 7, 3.6, 3.6, OR); ell(g, 6, 7.4, 1.8, 1.8, hx('#ffb6c8')); ell(g, 22, 7.4, 1.8, 1.8, hx('#ffb6c8'))
ell(g, 14, 19, 12, 12.5, OR)
for y in range(H):
    for x in range(W):
        if g[y][x] == OR and not inell(x, y, 14, 18, 11, 11.5): g[y][x] = OD
ell(g, 14, 25, 7.5, 5.5, WH); ell(g, 7, 21, 3, 2.5, WH); ell(g, 21, 21, 3, 2.5, WH)
for (x0, y0, x1, y1) in ((13, 8, 13, 12), (15, 8, 15, 12), (11, 9, 12, 11), (16, 9, 17, 11), (3, 15, 6, 16), (25, 15, 22, 16), (3, 19, 5, 19), (25, 19, 23, 19), (3, 23, 5, 22), (25, 23, 23, 22)):
    line(g, x0, y0, x1, y1, BK)
for ex in (9, 19):
    rect(g, ex-1, 16, ex+1, 18, BK); put(g, ex-1, 16, WH); ell(g, ex, 14.5, 2.4, .8, BK) if False else line(g, ex-2, 14, ex+2, 14, BK)
poly(g, [(12, 21), (16, 21), (14, 23.5)], hx('#f07aa0')); put(g, 13, 21, hx('#ffb6c8'))
line(g, 14, 24, 14, 25, BK); line(g, 11, 26, 13, 25, BK); line(g, 17, 26, 15, 25, BK)
for (x, y) in ((9, 24), (10, 26), (18, 24), (19, 26)): put(g, x, y, hx('#c8a890'))
K.append(('호랑이 사장님', g))

# ---------- 소 아저씨: 전통 방패연 ----------
g = new(HJ); frame(g, NV)
ell(g, 14, 5, 4.2, 3.2, hx('#d23a36'), shade=True)
for y in (11, 12):
    for x in range(2, W-2): g[y][x] = hx('#2f5fb8')
for y in range(27, H-1):
    for x in range(1, W-1): g[y][x] = mix(hx('#f5c63a'), hx('#e89a2a'), (y-27)/8)
for x in range(1, W-1): g[26][x] = hx('#3a9a5a')
# 대나무 살: 가운데 세로·가로·대각선
for (x0, y0, x1, y1) in ((14, 1, 14, 34), (1, 18, 26, 18), (1, 1, 26, 34), (26, 1, 1, 34)):
    line(g, x0, y0, x1, y1, hx('#8a5a3b'))
ell(g, 14, 18, 4.2, 4.2, hx('#b9e4f4')); outline(g, lambda x, y: inell(x, y, 14, 18, 4.2, 4.2), hx('#8a5a3b'))
for x in range(1, W-1): g[H-1][x] = NV
K.append(('소 아저씨', g))

# ---------- 돼지 사장님: 벚꽃 가지 ----------
g = new(WH); vgrad(g, hx('#ffe4ec'), hx('#fff6e8'))
BR = hx('#7a4a30')
for (x0, y0, x1, y1, w) in ((-1, 33, 10, 22, 2), (10, 22, 19, 15, 2), (19, 15, 27, 9, 1), (10, 22, 9, 12, 1), (9, 12, 6, 6, 1), (19, 15, 22, 24, 1), (14, 19, 17, 28, 1)):
    line(g, x0, y0, x1, y1, BR, w)
PK, CO = hx('#f48aae'), hx('#ffd23c')
for (x, y, r) in ((6, 5, 2), (11, 11, 2), (16, 15, 1), (22, 8, 2), (26, 11, 1), (22, 25, 2), (17, 29, 2), (8, 22, 1), (12, 25, 1), (3, 29, 1), (25, 18, 1)):
    flower(g, x, y, PK, CO, r)
for (x, y) in ((4, 14), (19, 3), (25, 30), (7, 32), (14, 6), (2, 20)): put(g, x, y, lt(PK, .3)); put(g, x+1, y+1, lt(PK, .5))
frame(g, hx('#e89ab8'))
K.append(('돼지 사장님', g))

# ---------- 용 사장님: 일월오봉 ----------
g = new(hx('#6aa8d8')); vgrad(g, hx('#4a86c8'), hx('#a8d8f0'), 0, 20)
ell(g, 6, 6, 3, 3, hx('#e8483e'), shade=True); ell(g, 22, 6, 2.6, 2.6, WH)
for (pk, h, c) in ((14, 9, hx('#2e8a5a')), (6, 14, hx('#3a9a62')), (22, 14, hx('#3a9a62')), (2, 19, hx('#4aaa6a')), (26, 19, hx('#4aaa6a'))):
    for y in range(h, 27):
        for x in range(W):
            if abs(x+.5-pk) <= (y-h)*.85: g[y][x] = c if (y-h) > 2 else WH
    for y in range(h+3, 27):
        for x in range(W):
            if abs(x+.5-pk) <= (y-h)*.85 and x+.5 > pk and g[y][x] == c: g[y][x] = dk(c, .8)
for y in range(26, H):
    for x in range(W):
        g[y][x] = hx('#2f6fc8') if y > 27 else hx('#5a9ae0')
        if (x+(y//2)*3) % 6 in (0, 1) and y % 2 == 0: g[y][x] = WH
for (x, y) in ((4, 24), (24, 24)):
    line(g, x, y, x, y-5, hx('#7a4a30')); ell(g, x, y-6, 2.2, 1.6, hx('#1e6a3a'))
frame(g, hx('#b8302a'))
K.append(('용 사장님', g))

# ---------- 훈장님: 한지에 매화 + 낙관 ----------
g = new(HJ)
for y in range(H):
    for x in range(W):
        if (x*7+y*13) % 23 == 0: g[y][x] = hx('#eee0c2')
for (x0, y0, x1, y1, w) in ((2, 34, 8, 24, 2), (8, 24, 15, 18, 2), (15, 18, 24, 6, 1), (8, 24, 6, 14, 1), (15, 18, 22, 23, 1), (11, 21, 12, 27, 1)):
    line(g, x0, y0, x1, y1, hx('#3a2a24'), w)
for (x, y, r) in ((24, 5, 2), (19, 11, 1), (6, 13, 2), (21, 23, 2), (12, 28, 1), (15, 17, 1), (10, 20, 1), (25, 12, 1)):
    flower(g, x, y, hx('#d8324a'), hx('#ffd23c'), r)
rect(g, 3, 3, 7, 7, hx('#c8302a')); rect(g, 4, 4, 6, 6, hx('#e85a4a')); put(g, 5, 5, hx('#c8302a'))
for x in range(W): g[0][x] = g[H-1][x] = hx('#7a4a30')
for y in range(H): g[y][0] = g[y][W-1] = hx('#7a4a30')
K.append(('훈장님', g))

# ---------- 애기돼햄맘(예시 유저): 하얀 동글이 ----------
SK = hx('#bfe6f6')
g = new(SK); vgrad(g, hx('#a8dcf2'), hx('#e6f6fc'))
for y in range(29, H):
    for x in range(W):
        if (x//2+y//2) % 2 == 0: g[y][x] = hx('#ffd0dc')
BODY = lambda x, y: inell(x, y, 14, 19.5, 10.5, 10.8) or inell(x, y, 6.2, 8.6, 3, 2.8) or inell(x, y, 21.8, 8.6, 3, 2.8)
for y in range(H):
    for x in range(W):
        if BODY(x, y): g[y][x] = WH
for y in range(H):
    for x in range(W):
        if BODY(x, y) and (x+.5-14)/10.5 + (y+.5-19.5)/10.8 > .95: g[y][x] = hx('#e8e4ea')
outline(g, BODY, NV)
# 팔·발
for (x, y) in ((2, 21), (3, 22), (25, 21), (24, 22)): put(g, x, y, NV)
for (x0, x1) in ((9, 11), (16, 18)):
    for x in range(x0, x1+1): put(g, x, 31, NV)
    put(g, x0-1, 30, NV); put(g, x1+1, 30, NV)
# 감은 눈(웃는 ^ ^), 볼, 입(ω)
for (x, y) in ((8, 16), (9, 15), (10, 15), (11, 16), (16, 16), (17, 15), (18, 15), (19, 16)): put(g, x, y, NV)
for (x, y) in ((8, 13), (9, 13), (18, 13), (19, 13)): put(g, x, y, NV)
for (bx, by) in ((7, 19), (20, 19)):
    ell(g, bx+.5, by+.5, 2.3, 1.3, hx('#f7a8be'))
    for d in (-1, 0, 1): put(g, bx+d, by, hx('#e07a96'))
for (x, y) in ((12, 19), (13, 20), (14, 19), (15, 20), (16, 19), (14, 21)): put(g, x, y, NV)
K.append(('애기돼햄맘', g))

H_ = os.path.dirname(os.path.abspath(__file__))
CH = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
data = []
for n, g in K:
    pal = []
    s = ''
    for r in g:
        for c in r:
            if c not in pal: pal.append(c)
            s += CH[pal.index(c)]
    assert len(pal) <= len(CH), (n, len(pal))
    data.append([n, W, H, ['#%02x%02x%02x' % c for c in pal], s])
open(f'{H_}/kite_seed.js', 'w').write('/* gen_kite_seed.py 가 만든 연 도안(28x36, 그림마다 팔레트) — 직접 고치지 말 것 */\nwindow.__KITE_SEED=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
if len(sys.argv) > 1:
    from PIL import Image
    S = 6
    im = Image.new('RGB', (len(K)*(W*S+16), H*S+16), (233, 220, 196))
    for i, (n, g) in enumerate(K):
        for y in range(H):
            for x in range(W):
                im.paste(g[y][x], (i*(W*S+16)+8+x*S, 8+y*S, i*(W*S+16)+8+x*S+S, 8+y*S+S))
    im.save(sys.argv[1])
print(len(K), 'kites')
