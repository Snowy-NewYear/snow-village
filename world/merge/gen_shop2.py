# 상점 2차 물건 그림 만들기 → shop2.png (한 장)
#  - 입는 그림(32x44 칸, 5열[서기·걷기4] x 4행[앞·왼·오른·뒤] = 160x176)을 물건마다 한 판씩
#  - 맨 아래 줄에 24x24 아이콘
#  - 옷(치마·도복·코트·잠옷·인형탈)은 토끼 그림의 몸 부분을 프레임마다 그대로 따라 칠함(걷기도 맞음)
#  - 머리 물건(탈·머리띠·모자·머리)은 앞/옆/뒤를 그리고 걷기 프레임은 위아래로만 옮김
# 실행: python3 gen_shop2.py  (world/merge 에서) → shop2.png, shop2.json
import json, os, re, base64, io, colorsys
import numpy as np
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__))
CH = os.path.join(H, '..', 'chars', 'characters', 'rabbit')
IDLE = np.array(Image.open(f'{CH}/rabbit_idle_sheet_128x32.png').convert('RGBA'))
WALK = np.array(Image.open(f'{CH}/rabbit_walk_sheet_128x128.png').convert('RGBA'))
DY = [0, 0, 1, -2, -1]          # 걷기 프레임 머리 높이 차(기존 머리띠 그림 기준)

def hx(c):
    c = c.lstrip('#'); return (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255)
def dark(c, k=.55):
    r, g, b, _ = hx(c) if isinstance(c, str) else c; return (int(r*k), int(g*k), int(b*k), 255)
def light(c, k=.45):
    r, g, b, _ = hx(c) if isinstance(c, str) else c; return (int(r+(255-r)*k), int(g+(255-g)*k), int(b+(255-b)*k), 255)
OUT = (74, 42, 30, 255)

def frame(d, col):
    """토끼 원본 32x32 → 32x44 칸(위 12줄 여백) 알파"""
    if col == 0:
        sx = [0, 2, 3, 1][d]*32; f = IDLE[:, sx:sx+32]
    else:
        f = WALK[d*32:(d+1)*32, (col-1)*32:col*32]
    a = np.zeros((44, 32, 4), np.uint8); a[12:] = f; return a

def blank(): return np.zeros((176, 160, 4), np.uint8)

# ---------------- 옷: 토끼 몸 따라 칠하기 ----------------
def body_paint(spec):
    """spec(d, x, y, edge, info) → 색 또는 None. 몸통(y>=36) 픽셀만"""
    S = blank()
    for d in range(4):
        for col in range(5):
            f = frame(d, col); A = f[:, :, 3] > 40
            # 걷기 중 깡충 뛰는 프레임은 몸이 위로 올라가므로, 몸 아래 끝 기준으로 같은 높이를 씀
            sh = int(np.where(A.any(1))[0].max()) - 43 if A.any() else 0
            ys, xs = np.where(A[36+sh:]); ys = ys+36+sh
            # 꼬리 빼기(옆모습)
            if d == 1: keep = xs <= 22
            elif d == 2: keep = xs >= 9
            else: keep = np.ones_like(xs, bool)
            M = np.zeros_like(A); M[ys[keep], xs[keep]] = True
            if not M.any(): continue
            yy, xx = np.where(M); info = dict(top=yy.min(), bot=yy.max(), cx=(xx.min()+xx.max())/2, x0=xx.min(), x1=xx.max(), d=d, col=col)
            for y, x in zip(yy, xx):
                edge = (f[y, x, :3].astype(int).sum() < 300)
                c = spec(d, x, y, edge, info, M)
                if c is not None: S[d*44+y, col*32+x] = c
            ext = getattr(spec, 'extra', None)
            if ext: ext(S, d, col, info, M)
    return S

def top_spec(main, trim, belt=None, collar=None, dots=None, fluffy=False):
    def f(d, x, y, edge, I, M):
        if y > I['top']+5: return None          # 윗몸·팔(다리 줄 제외)
        if edge: return dark(main, .5)
        r = y-I['top']
        if belt and r == 4: return hx(belt)
        if collar and d == 0 and r <= 3 and abs(x-I['cx']) <= max(0, 2-r)+.6: return hx(collar)
        if collar and d in (1, 2) and r <= 2 and abs(x-(I['x0']+2 if d == 1 else I['x1']-2)) <= 1: return hx(collar)
        if dots and (x*3+y*5) % 7 == 0: return hx(dots)
        if trim and d == 0 and abs(x-I['cx']) < .6 and r > 0: return hx(trim)
        if fluffy and r >= 2 and abs(x-I['cx']) <= 3 and d != 3: return light(main, .55)
        return hx(main) if (x+y) % 5 else light(main, .15)
    return f

def bottom_spec(main, dots=None, cuff=None):
    def f(d, x, y, edge, I, M):
        if y < I['top']+5: return None
        if edge: return dark(main, .5)
        if cuff and y == I['bot']-1: return hx(cuff)
        if dots and (x*3+y*5) % 7 == 0: return hx(dots)
        return hx(main)
    return f

def skirt(main, band):
    """치마: 몸 가슴 아래부터 발끝까지, 아래로 갈수록 한 칸씩 넓게"""
    def f(d, x, y, edge, I, M): return None
    def extra(S, d, col, I, M):
        t, b = I['top'], I['bot']
        cx = I['cx']; w0 = (I['x1']-I['x0'])/2-0.5
        if d in (1, 2): w0 -= .5
        for y in range(t, b+1):
            k = (y-t)/max(1, b-t); w = w0-1.5+k*4.2
            xs = [x for x in range(32) if abs(x+.0-cx) <= w]
            for x in xs:
                e = (abs(x-cx) > w-1) or y == b
                if y == t: c = hx(band) if not e else dark(band, .55)
                elif e: c = dark(main, .5)
                else:
                    c = hx(main)
                    if (x-int(cx)) % 4 == 0 and y > t+1: c = dark(main, .82)
                    if y == t+1: c = light(main, .25)
                S[d*44+y, col*32+x] = c
    f.extra = extra; return f

# ---------------- 머리 물건: 앞/옆/뒤 그려서 걷기 프레임으로 옮기기 ----------------
def put(a, x0, y0, rows, pal):
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch in pal and pal[ch] is not None:
                x, y = x0+i, y0+j
                if 0 <= x < 32 and 0 <= y < 44: a[y, x] = pal[ch]
def mirror(a): return a[:, ::-1].copy()
def from_views(F, L, B=None):
    S = blank(); R = mirror(L); B = F if B is None else B
    for d, v in enumerate([F, L, R, B]):
        for col in range(5):
            dy = DY[col]
            sh = np.zeros_like(v)
            if dy >= 0: sh[dy:] = v[:44-dy] if dy else v
            else: sh[:dy] = v[-dy:]
            S[d*44:(d+1)*44, col*32:(col+1)*32] = sh
    return S
def V(): return np.zeros((44, 32, 4), np.uint8)
def outline(a, col=None):
    """채운 부분 둘레(4방향)를 진한 색으로"""
    m = a[:, :, 3] > 0; o = a.copy()
    for y in range(44):
        for x in range(32):
            if not m[y, x]: continue
            if y == 0 or x == 0 or y == 43 or x == 31 or not (m[y-1, x] and m[y+1, x] and m[y, x-1] and m[y, x+1]):
                o[y, x] = col if col else dark(tuple(a[y, x]), .45)
    return o

def ellipse_fill(a, cx, cy, rx, ry, c, ymax=99, ymin=-1, hole=None):
    for y in range(44):
        for x in range(32):
            if y > ymax or y < ymin: continue
            if ((x-cx)/rx)**2+((y-cy)/ry)**2 <= 1:
                if hole and ((x-hole[0])/hole[2])**2+((y-hole[1])/hole[3])**2 <= 1: continue
                a[y, x] = c
def shade(a, cx, cy, main):
    m = a[:, :, 3] > 0
    for y in range(44):
        for x in range(32):
            if m[y, x] and tuple(a[y, x]) == hx(main):
                if x-cx+(y-cy)*.6 > 9: a[y, x] = dark(main, .86)
                elif x-cx+(y-cy) < -14: a[y, x] = light(main, .5)

# 귀·뿔 도장(앞모습 기준). 뒤(탈 밑)에 붙는 것과 위에 얹는 것
EAR = {
 'round': ['..ooooo..', '.oaaaaao.', 'oaaiiiaao', 'oaiiiiiao', 'oaiiiiiao', 'oaiiiiiao', 'oaaiiiaao', '.oaaaaao.', '..ooooo..'],
 'tri':   ['.o.......', 'oao......', 'oaio.....', 'oaiio....', 'oaiiio...', 'oaiiiio..', 'oaiiiiao.', 'oaaaaaaao', 'oaaaaaaao'],
 'triR':  ['.......o.', '......oao', '.....oiao', '....oiiao', '...oiiiao', '..oiiiiao', '.oaiiiiao', 'oaaaaaaao', 'oaaaaaaao'],
 'long':  ['..oooo..', '.oaaaao.', 'oaaiiaao', 'oaiiiiao', 'oaiiiiao', 'oaiiiiao', 'oaiiiiao', 'oaiiiiao', 'oaiiiiao', 'oaiiiiao', 'oaaiiaao', 'oaaaaaao', 'oaaaaaao', 'oaaaaaao'],
 'horn':  ['...oo', '..oho', '.oho.', '.oho.', 'oho..', 'oho..'],
 'hornR': ['oo...', 'oho..', '.oho.', '.oho.', '..oho', '..oho'],
 'pigL':  ['oooo...', 'oiiao..', 'oiiaao.', '.oiaaao', '..oaaao', '...oooo'],
 'pigR':  ['...oooo', '..oaiio', '.oaaiio', 'oaaaio.', 'oaaao..', 'oooo...'],
 'flop':  ['.ooooo.', 'ohhhhho', 'ohhhhho', 'ohhhhho', 'ohhhhho', 'ohhhhho', 'ohhhhho', 'ohhhhho', '.ohhho.', '..ooo..'],
 'curl':  ['.oooo.', 'ohhhho', 'oh..ho', 'oh.oho', 'oh.oo.', '.ho...'],
 'curlR': ['.oooo.', 'ohhhho', 'oh..ho', 'oho.ho', '.oo.ho', '...oh.'],
 'comb':  ['.oo.oo.oo.', 'ohhohhohho', 'ohhhhhhhho', '.ohhhhhho.'],
 'mane':  ['..oo..', '.ohho.', 'ohhhho', 'ohhhho', '.ohho.', '.ohho.', '..oo..'],
 'spike': ['...o...', '..oho..', '.ohhho.', 'ohhhhho'],
}
def hood(main, inner, kind, extra=None, deco=None):
    pal = {'a': hx(main), 'i': hx(inner), 'o': dark(main, .45), 'h': hx(extra or inner)}
    BEH = {
     'round': [('F', 1, 12, 'round'), ('F', 22, 12, 'round'), ('L', 17, 11, 'round')],
     'tri':   [('F', 3, 11, 'tri'), ('F', 20, 11, 'triR'), ('L', 17, 10, 'triR')],
     'long':  [('F', 5, 2, 'long'), ('F', 19, 2, 'long'), ('L', 15, 2, 'long')],
     'horn':  [('F', 5, 9, 'horn'), ('F', 22, 9, 'hornR'), ('L', 19, 9, 'hornR')],
     'pig':   [('F', 1, 11, 'pigL'), ('F', 24, 11, 'pigR'), ('L', 19, 11, 'pigR')],
     'comb':  [('F', 11, 10, 'comb'), ('L', 12, 10, 'comb')],
     'mane':  [('F', 13, 9, 'mane'), ('L', 15, 9, 'mane')],
     'spike': [('F', 12, 10, 'spike'), ('L', 14, 10, 'spike')],
    }
    TOP = {
     'flop':  [('F', 0, 15, 'flop'), ('F', 25, 15, 'flop'), ('L', 20, 15, 'flop')],
     'curl':  [('F', 0, 17, 'curl'), ('F', 26, 17, 'curlR'), ('L', 21, 17, 'curlR')],
    }
    out = []
    for vn in 'FLB':
        v = V()
        for k in kind.split('+'):
            for (w, x, y, st) in BEH.get(k, []):
                if w == vn or (vn == 'B' and w == 'F'): put(v, x, y, EAR[st], pal)
        h = V()
        hole = (15.5, 30.0, 10.0, 6.2) if vn == 'F' else (7.0, 30.0, 7.5, 6.0) if vn == 'L' else None
        ellipse_fill(h, 15.5, 27.0, 15.2 if vn != 'L' else 14.6, 13.6, hx(main), ymax=35, hole=hole)
        # 밝은 쪽(왼쪽 위)·그늘(오른쪽 아래 가장자리)
        m = h[:, :, 3] > 0
        for y in range(44):
            for x in range(32):
                if not m[y, x]: continue
                if ((x-10)/6.5)**2+((y-18)/3.2)**2 <= 1: h[y, x] = light(main, .45)
                elif x+1 < 32 and y+2 < 44 and (not m[y, min(43, y+2) if False else y, ] if False else False): pass
        for y in range(44):
            for x in range(32):
                if m[y, x] and ((x+2 < 32 and not m[y, x+2]) or (y+2 < 44 and not m[y+2, x])) and x > 15: h[y, x] = dark(main, .85)
        if deco: deco(h, vn == 'F', vn == 'L', vn == 'B', pal)
        if hole:
            hx0, hy0, hrx, hry = hole
            for y in range(44):
                for x in range(32):
                    if h[y, x, 3] and ((x-hx0)/(hrx+1.6))**2+((y-hy0)/(hry+1.6))**2 <= 1: h[y, x] = light(main, .55) if hx(inner) == hx(main) else hx(inner) if sum(hx(inner)[:3]) > 450 else light(main, .55)
        h = outline(h, pal['o'])
        v = np.where(h[:, :, 3:4] > 0, h, v)
        for k in kind.split('+'):
            for (w, x, y, st) in TOP.get(k, []):
                if w == vn or (vn == 'B' and w == 'F'): put(v, x, y, EAR[st], pal)
        out.append(v)
    return from_views(*out)

def stripes(col):
    def d(v, isF, isL, isB, pal):
        for y in range(14, 36):
            for x in range(32):
                if v[y, x, 3] and ((y in (15, 16) and abs(x-15.5) < 1.2) or (y in (19, 20) and (x in (3, 4, 27, 28))) or (y in (22, 23) and x in (2, 29))):
                    v[y, x] = hx(col)
    return d
def spots(col):
    def d(v, isF, isL, isB, pal):
        for (x, y) in [(6, 17), (7, 17), (6, 18), (24, 20), (25, 20), (25, 21), (12, 15), (13, 15)]:
            if v[y, x, 3]: v[y, x] = hx(col)
    return d
def scales(col):
    def d(v, isF, isL, isB, pal):
        for y in range(15, 36):
            for x in range(32):
                if v[y, x, 3] and (x+y) % 4 == 0 and (x-y) % 4 == 0: v[y, x] = hx(col)
    return d
def fluff(v, isF, isL, isB, pal):
    for y in range(14, 36):
        for x in range(32):
            if v[y, x, 3] and (x*7+y*3) % 9 == 0: v[y, x] = light(tuple(v[y, x]), .6)

# 머리띠(머리 위 가는 띠 + 작은 귀). 귀를 먼저 그리고 띠로 귀 밑동을 덮어 붙어 보이게
EARB = {
 'round': ['.ooooo.', 'oaaaaao', 'oaiiiao', 'oaiiiao', 'oaiiiao', 'oaaaaao', 'oaaaaao'],
 'tri':   ['.o.....', 'oao....', 'oaio...', 'oaiio..', 'oaiiio.', 'oaiiiao', 'oaaaaao'],
 'triR':  ['.....o.', '....oao', '...oiao', '..oiiao', '.oiiiao', 'oaiiiao', 'oaaaaao'],
 'long':  ['.oooo.', 'oaaaao', 'oaiiao', 'oaiiao', 'oaiiao', 'oaiiao', 'oaiiao', 'oaiiao', 'oaiiao', 'oaaaao', 'oaaaao'],
 'flop':  ['.oooo.', 'ohhhho', 'ohhhho', 'ohhhho', 'ohhhho', 'ohhhho', '.ohho.', '..oo..'],
}
def band(main, inner, ear, bandc=None):
    pal = {'a': hx(main), 'i': hx(inner), 'o': dark(main, .45), 'h': hx(inner)}
    F, L = V(), V()
    bc = hx(bandc or main)
    pos = {'round': [(5, 14, 'round'), (20, 14, 'round'), (17, 13, 'round')],
           'tri': [(6, 13, 'tri'), (19, 13, 'triR'), (17, 12, 'triR')],
           'long': [(7, 11, 'long'), (19, 11, 'long'), (16, 10, 'long')],
           'flop': [(3, 19, 'flop'), (23, 19, 'flop'), (20, 18, 'flop')]}[ear]
    if ear != 'flop':
        put(F, pos[0][0], pos[0][1], EARB[pos[0][2]], pal); put(F, pos[1][0], pos[1][1], EARB[pos[1][2]], pal)
        put(L, pos[2][0], pos[2][1], EARB[pos[2][2]], pal)
    arcF = {5: 23, 6: 22, 7: 21, 8: 21, 9: 20, 10: 20}; arcL = {6: 23, 7: 22, 8: 21, 9: 21, 10: 20}
    for x in range(5, 27):
        y = arcF.get(x, arcF.get(31-x, 19)); F[y-1, x] = dark(bc, .5); F[y, x] = light(bc, .3); F[y+1, x] = dark(bc, .62)
    for x in range(6, 26):
        y = arcL.get(x, arcL.get(31-x, 19)); L[y-1, x] = dark(bc, .5); L[y, x] = light(bc, .3); L[y+1, x] = dark(bc, .62)
    if ear == 'flop':
        put(F, pos[0][0], pos[0][1], EARB['flop'], pal); put(F, pos[1][0], pos[1][1], EARB['flop'], pal)
        put(L, pos[2][0], pos[2][1], EARB['flop'], pal)
    return from_views(F, L)

# 모자·링
def art(rowsF, x0, y0, pal, rowsL=None, xl=None, yl=None, rowsB=None):
    F, L = V(), V(); put(F, x0, y0, rowsF, pal); put(L, xl if xl is not None else x0, yl if yl is not None else y0, rowsL or rowsF, pal)
    B = None
    if rowsB: B = V(); put(B, x0, y0, rowsB, pal)
    return from_views(F, L, B)

def curls(main, hole_front=True):
    """뽀글머리: 작은 동그라미를 머리 둘레에 촘촘히"""
    def make(view):
        a = V(); c = hx(main); d = dark(main, .5); l = light(main, .4)
        if view == 'F': pts = [(x, y) for (x, y) in [(5, 18), (9, 15), (13, 13), (18, 13), (22, 15), (26, 18), (3, 23), (28, 23), (2, 28), (29, 28), (16, 16), (11, 18), (21, 18), (7, 20), (25, 20)]]
        elif view == 'L': pts = [(8, 15), (12, 13), (17, 13), (22, 15), (26, 19), (28, 24), (28, 29), (25, 25), (21, 18), (16, 17), (11, 18), (6, 19), (4, 22)]
        else: pts = [(5, 18), (9, 15), (13, 13), (18, 13), (22, 15), (26, 18), (3, 23), (28, 23), (2, 28), (29, 28), (16, 17), (10, 20), (21, 20), (7, 25), (24, 25), (12, 25), (19, 25), (16, 29), (5, 31), (26, 31), (10, 31), (21, 31)]
        for (px, py) in pts:
            for y in range(py-3, py+4):
                for x in range(px-3, px+4):
                    if 0 <= x < 32 and 0 <= y < 44 and (x-px)**2+(y-py)**2 <= 7.5: a[y, x] = c
        a = outline(a, d)
        for (px, py) in pts:
            if 0 <= px-1 < 32 and 0 <= py-1 < 44 and a[py-1, px-1, 3]: a[py-1, px-1] = l
        return a
    return from_views(make('F'), make('L'), make('B'))

def gachae(flower=False):
    k = hx('#2a2230'); kd = hx('#141018'); hl = hx('#4a4058'); gd = hx('#f2c14e'); rd = hx('#e04a5a'); pk = hx('#ff9ab8')
    def make(view):
        a = V()
        # 큰 머리 다발(가운데 높게, 양옆으로 땋은 둥근 모양)
        for (cx, cy, rx, ry) in ([(15.5, 13, 11, 7), (6, 18, 5.5, 5), (25, 18, 5.5, 5), (15.5, 19, 13, 4)] if view != 'L' else [(16, 13, 11, 7), (24, 18, 5.5, 5), (14, 19, 12, 4)]):
            ellipse_fill(a, cx, cy, rx, ry, k)
        a = outline(a, kd)
        for y in range(44):
            for x in range(32):
                if tuple(a[y, x]) == k and ((x+2*y) % 6 == 0): a[y, x] = hl
        # 비녀
        for x in range(3, 29) if view != 'L' else range(8, 30):
            if a[21, x, 3] == 0: pass
        put(a, 1 if view != 'L' else 6, 15, ['oggggggggggggggggggggggggggggo'[:28]], {'o': hx('#8a5a20'), 'g': gd})
        if flower:
            for (fx, fy) in ([(8, 10), (21, 9), (15, 7)] if view != 'L' else [(12, 9), (20, 8)]):
                put(a, fx-2, fy-2, ['.p.', 'prp', '.p.'], {'p': pk, 'r': hx('#ffe066')})
        else:
            put(a, 19 if view != 'L' else 20, 8, ['.r.', 'rgr', '.r.'], {'r': rd, 'g': gd})
        return a
    return from_views(make('F'), make('L'), make('B'))

# ---------------- 물건 목록 ----------------
ITEMS = []   # (id, slot, 이름, 값, 설명, 그림)
def add(i, slot, nm, pr, d, S): ITEMS.append((i, slot, nm, pr, d, S))

SK = [('red', '다홍', '#e2483e', '#ffe7b0'), ('pink', '분홍', '#f58fb0', '#fff2c8'), ('yellow', '노랑', '#f6cf4a', '#e2483e'), ('green', '연두', '#9ad46a', '#f6e8b8'),
      ('sky', '하늘', '#7cc0ee', '#fff6d8'), ('navy', '남색', '#3a4e9a', '#f2c14e'), ('purple', '보라', '#a07ad8', '#fff0f6'), ('jade', '옥색', '#7ad6c0', '#f8f0d8')]
SKD = {'red': '설날 아침 가장 먼저 꺼내 입는 다홍치마예요.', 'pink': '봄꽃처럼 하늘하늘 흔들리는 분홍 치마예요.', 'yellow': '햇살 한 줌을 접어 만든 노랑 치마예요.', 'green': '새싹이 돋는 들판 빛 연두 치마예요.',
       'sky': '맑은 겨울 하늘을 닮은 하늘색 치마예요.', 'navy': '밤하늘처럼 단정하고 깊은 남색 치마예요.', 'purple': '귀한 날에만 입던 보랏빛 비단 치마예요.', 'jade': '옥구슬처럼 맑은 옥색 치마예요.'}
for k, n, c, b in SK:
    add(f'skirt_{k}', 'bottom', f'치마 ({n})', 150, SKD[k], body_paint(skirt(c, b)))

add('top_musa', 'top', '무사 도복', 300, '바람을 가르는 떠돌이 무사의 도복이에요.', body_paint(top_spec('#34406e', '#e8e0cc', belt='#1e1a24', collar='#f4efe2')))
add('bottom_musa', 'bottom', '무사 바지', 220, '넓은 통으로 성큼성큼 걷기 좋은 바지예요.', body_paint(bottom_spec('#5a5e70', cuff='#2e3040')))
add('top_pirate', 'top', '해적 코트', 320, '바다 건너온 선장의 빨간 코트예요.', body_paint(top_spec('#c23a34', '#f2c14e', belt='#3a2418', collar='#fff6e0')))
add('bottom_pirate', 'bottom', '해적 바지', 220, '줄무늬가 들어간 뱃사람 바지예요.', body_paint(bottom_spec('#2e2a3a', dots='#f4efe2', cuff='#f2c14e')))
add('top_pajama', 'top', '별빛 잠옷', 260, '별이 송송 박힌 포근한 잠옷이에요.', body_paint(top_spec('#b6a8f0', None, collar='#ffffff', dots='#fff3a0')))
add('bottom_pajama', 'bottom', '별빛 잠옷 바지', 200, '꿈나라까지 입고 가는 잠옷 바지예요.', body_paint(bottom_spec('#b6a8f0', dots='#fff3a0', cuff='#ffffff')))
add('top_bearsuit', 'top', '곰 인형탈 옷', 360, '폭신폭신 곰 인형이 되는 옷이에요.', body_paint(top_spec('#b98058', None, fluffy=True)))
add('top_bunnysuit', 'top', '토끼 인형탈 옷', 360, '하얗고 보들보들한 토끼 인형 옷이에요.', body_paint(top_spec('#ffe8ee', None, fluffy=True)))

# 머리 물건 팔레트
P = lambda **k: {kk: (hx(v) if isinstance(v, str) else v) for kk, v in k.items()}
add('head_satgat', 'head', '무사 삿갓', 260, '비바람도 막아 주는 무사의 삿갓이에요.', art(
    ['..............oo..............', '.............osso.............', '...........oossssoo...........', '.........oossssssssoo.........', '.......oossdssssssdssoo.......', '.....oosssssdssssdsssssoo.....', '...oossssssssssssssssssssoo...', '.oosssdssssssssssssssssdsssoo.', 'oooooooooooooooooooooooooooooo'], 1, 11,
    P(o='#6a4a20', s='#d8b064', d='#b08a40'), rowsL=['..........oo..........', '........oossoo........', '......oossssssoo......', '....oosssddssssssoo....', '..oossssssssssssssssoo..', 'oooooooooooooooooooooooo'], xl=4, yl=14))
add('hand_sword', 'hand', '무사 목검', 240, '연습할 때 쓰는 단단한 나무 칼이에요.', None)
add('head_pirate', 'head', '해적 모자', 300, '해골 무늬가 번쩍이는 선장 모자예요.', art(
    ['.......ooooooooooooo........', '....ooobbbbbbbbbbbbbooo.....', '..oobbbbbbbwwwbbbbbbbbboo...', '.obbbbbbbbbwkwbbbbbbbbbbbo..', 'obbbbbbbbbbbwbbbbbbbbbbbbbo.', 'oggggggggggggggggggggggggggo', '.oooooooooooooooooooooooooo.'], 2, 12,
    P(o='#141020', b='#2c2840', w='#ffffff', k='#141020', g='#f2c14e'), rowsL=['....oooooooooooo....', '..oobbbbbbbbbbbbbo..', '.obbbbbbbbbwwbbbbbo.', 'obbbbbbbbbwkwbbbbbbo', 'oggggggggggggggggggo', '.oooooooooooooooooo.'], xl=6, yl=13))
add('hand_cutlass', 'hand', '해적 칼', 260, '반짝이는 굽은 칼, 장난감이라 안전해요.', None)
add('head_nightcap', 'head', '수면 모자', 200, '쓰기만 해도 하품이 나오는 모자예요.', art(
    ['..................ww....', '...............oowwo....', '............oolllo......', '.........oollllllo......', '......oollllllllllo.....', '....olllllllllllllllo...', '..oollllllllllllllllloo.', '.owwwwwwwwwwwwwwwwwwwwwo', '..oooooooooooooooooooo..'], 4, 11,
    P(o='#6a5aa8', l='#b6a8f0', w='#ffffff')))
add('head_bearhood', 'head', '곰 인형탈 모자', 320, '귀가 쫑긋한 곰 인형탈 모자예요.', hood('#b98058', '#f6d8b8', 'round'))
add('head_bunnyhood', 'head', '토끼 인형탈 모자', 320, '긴 귀가 달린 토끼 인형탈 모자예요.', hood('#ffe8ee', '#ff9ab8', 'long'))

ZOD = [('mouse', '쥐', '#c9c9dc', '#ffc0d0', 'round', None, None, '꾀 많은 첫째 띠, 쥐를 닮은 탈이에요.'),
       ('ox', '소', '#fbf8f0', '#ffc0d0', 'horn', '#f2d27a', spots('#3a3440'), '우직하고 성실한 소 얼굴 탈이에요.'),
       ('tiger', '호랑이', '#f8a848', '#fff0dc', 'tri', None, stripes('#4a2a1e'), '산속의 왕, 귀여운 아기 호랑이 탈이에요.'),
       ('rabbit', '토끼', '#ffffff', '#ffb6c8', 'long', None, None, '달나라에서 떡 찧던 토끼 탈이에요.'),
       ('dragon', '용', '#82dcbc', '#fff2b0', 'horn+spike', '#ffd860', scales('#5ab898'), '구름 타고 내려온 아기 용 탈이에요.'),
       ('snake', '뱀', '#a8e07a', '#fff0a0', 'none', None, scales('#f6e27a'), '반질반질 비늘이 고운 뱀 탈이에요.'),
       ('horse', '말', '#d8a070', '#ffe0c0', 'tri+mane', '#7a4a2a', None, '바람처럼 달리는 말 탈이에요.'),
       ('sheep', '양', '#fff6e6', '#ffd8c8', 'curl', '#d8a86a', fluff, '몽글몽글 구름 같은 양 탈이에요.'),
       ('monkey', '원숭이', '#c88a5a', '#f8d8b8', 'round', None, None, '재주 많은 장난꾸러기 원숭이 탈이에요.'),
       ('rooster', '닭', '#ffffff', '#ffd860', 'comb', '#ff5a50', None, '새벽을 깨우는 닭 탈이에요.'),
       ('dog', '개', '#f8e2c0', '#c08a50', 'flop', '#c08a50', None, '꼬리 흔드는 충직한 강아지 탈이에요.'),
       ('pig', '돼지', '#ffc6d4', '#ff8aa8', 'pig', None, None, '복을 몰고 오는 돼지 탈이에요.')]
for k, n, m, i, kind, ex, deco, d in ZOD:
    pal_override = None
    if k == 'rooster':
        S = hood(m, i, 'comb', extra=ex)
        # 볏은 빨갛게
    add(f'hood_{k}', 'head', f'{n} 탈', 380, d, hood(m, i, kind, extra=ex, deco=deco) if k != 'rooster' else hood('#ffffff', '#ffd860', 'comb', extra='#ff5a50'))

BANDS = [('bear', '곰', '#a8704a', '#e8b890', 'round', '#7a4a30', '동글동글 곰 귀가 달린 머리띠예요.'),
         ('bunny', '토끼', '#ffffff', '#ffb6c8', 'long', '#ffb6c8', '쫑긋 선 토끼 귀 머리띠예요.'),
         ('cat', '고양이', '#f6d8a8', '#ffb6c8', 'tri', '#e08a5a', '살금살금 고양이 귀 머리띠예요.'),
         ('puppy', '강아지', '#c08a5a', '#e8c098', 'flop', '#8a5a3a', '축 늘어진 강아지 귀 머리띠예요.'),
         ('fox', '여우', '#f08a3a', '#ffffff', 'tri', '#c0602a', '꼬리 아홉 여우를 닮은 귀 머리띠예요.'),
         ('panda', '판다', '#2e2a34', '#5a5468', 'round', '#ffffff', '흑백이 귀여운 판다 귀 머리띠예요.')]
for k, n, m, i, ear, bc, d in BANDS:
    add(f'band_{k}', 'band', f'{n} 귀 머리띠', 260, d, band(m, i, ear, bc))

add('head_ribbon', 'head', '리본', 220, '머리 위에 사뿐히 얹은 커다란 리본이에요.', art(
    ['ooo.......ooo', 'orro.....orro', 'orrro...orrro', 'orrlrooorlrro', 'orrrrokorrrro', 'orrlrooorlrro', 'orrro...orrro', 'orro.....orro', 'ooo.......ooo'], 9, 10,
    P(o='#8a1e2a', r='#e8404e', l='#ff8a96', k='#ffd0d6'), rowsL=['ooo...ooo', 'orrooorro', 'orrokorro', 'orrooorro', 'ooo...ooo'], xl=13, yl=12))
add('head_hwangjini', 'head', '황진이 전모', 360, '기생 황진이가 쓰던 꽃무늬 전모예요.', art(
    ['............oooooo............', '..........oossssssoo..........', '........oossrsssssssoo........', '......oossssssssrssssssoo......', '....oossrssssssssssssssrssoo....', '..oosssssssrssssssssrssssssssoo..', 'oossssrsssssssssssssssssssrssssoo', 'ooooooooooooooooooooooooooooooooo'], 0, 10,
    P(o='#2a2430', s='#6e6878', r='#e8404e'), rowsL=['........oooo........', '......oossssoo......', '....oossrsssssoo....', '..oossssssssrssssoo..', 'oossrssssssssssssssoo', 'ooooooooooooooooooooo'], xl=5, yl=12))
add('head_crown', 'head', '황금 왕관', 420, '임금님만 쓴다는 반짝반짝 금관이에요.', art(
    ['o....o....o....o', 'oo..ogo..oro..oo', 'ogo.oggo.ogo.ogo', 'oggoggggogggoggo', 'ogggglgggggggggo', 'ogbgggrgggbggrgo', 'oooooooooooooooo'], 8, 12,
    P(o='#8a5a10', g='#f2c14e', l='#fff0a0', r='#e8404e', b='#4ab0e8'), rowsL=['o...o...o..o', 'oo.ogo.oro.o', 'ogoogggogggo', 'ogggglgggggo', 'ogbgggrgggbo', 'oooooooooooo'], xl=10, yl=13))
add('head_halo', 'head', '천사 링', 400, '착한 일을 하면 머리 위에 떠오르는 링이에요.', art(
    ['....oooooooo....', '..ooyyyyyyyyoo..', '.oyll......llyo.', '..ooyyyyyyyyoo..', '....oooooooo....'], 8, 5,
    P(o='#e0a820', y='#fff070', l='#ffffff')))
add('head_devil', 'head', '악마 링', 400, '장난기 가득한 꼬마 악마의 뿔과 링이에요.', art(
    ['....oooooooo....', '..ookkkkkkkkoo..', '.okpp......ppko.', '..ookkkkkkkkoo..', '....oooooooo....', '................', '................', '................', '................', '..o..........o..', '.oro........oro.', '.orro......orro.', 'orrro......orrro', 'oooo........oooo'], 8, 5,
    P(o='#2a0e1e', k='#6a2a8a', p='#ff5ac8', r='#e8404e')))
add('hair_perm_brown', 'hair', '부처님 머리 (갈색)', 280, '자글자글 동글동글, 부처님을 닮은 머리예요.', curls('#8a5a34'))
add('hair_perm_black', 'hair', '부처님 머리 (검정)', 280, '자글자글 까만 부처님 머리예요.', curls('#3a3038'))
add('hair_gachae', 'hair', '큰 가채', 340, '머리를 높이 올려 비녀로 꽂은 가채예요.', gachae(False))
add('hair_gachae_flower', 'hair', '꽃 가채', 380, '꽃 장식을 꽂아 더 화려한 가채예요.', gachae(True))

# ---- 얼굴: 토끼 기준 눈(앞 x10-11·20-21, 옆 x8-9, y28-30), 볼(앞 x4-8·23-27, 옆 x9-13, y31-33). 동물마다 눈 높이 차는 실행 중에 맞춤
def face(F, L):
    return from_views(F, L, V())
def blush(main, kind):
    F, L = V(), V(); c = hx(main); h = light(main, .55); d = dark(main, .8)
    if kind == 'dot':
        st = ['.ccc.', 'ccccc', '.ccc.']
    elif kind == 'line':
        st = ['.c.c.c', 'c.c.c.', '......']
    elif kind == 'heart':
        st = ['cc.cc', 'ccccc', '.ccc.', '..c..']
    elif kind == 'star':
        st = ['..c..', 'ccccc', '.ccc.', '.c.c.']
    else:
        st = ['.hcc.', 'hcccc', '.ccd.']
    pal = {'c': c, 'h': h, 'd': d}
    put(F, 4, 31, st, pal); put(F, 23, 31, st, pal); put(L, 9, 31, st, pal)
    return face(F, L)
def glasses(sun=False):
    F, L = V(), V()
    o = hx('#3a2a30' if not sun else '#1e1a24'); g = hx('#2a2a3a'); w = hx('#8ab0d8'); r = (0, 0, 0, 0)
    ring = ['.oooo.', 'o....o', 'o....o', 'o....o', '.oooo.'] if not sun else ['oooooo', 'oggggo', 'owgggo', 'oggggo', '.oooo.']
    pal = {'o': o, 'g': g, 'w': w}
    put(F, 8, 27, ring, pal); put(F, 18, 27, ring, pal)
    for x in range(14, 18): F[28, x] = o
    for x in range(3, 8): F[28, x] = o
    for x in range(24, 29): F[28, x] = o
    put(L, 6, 27, ring, pal)
    for x in range(12, 22): L[28, x] = o
    return face(F, L)
def eyepatch():
    # 해적 안대: 한쪽 눈만 덮고, 끈은 이마 위로 비스듬히 (안경처럼 가로줄 X)
    F, L = V(), V(); k = hx('#24202a'); s = hx('#5a5064')
    pt = ['.kkkk.', 'kkskkk', 'kskkkk', 'kkkkkk', '.kkkk.']
    put(F, 18, 26, pt, {'k': k, 's': s})
    for i in range(12):  # 패치 왼쪽 위 → 이마 위로 비스듬히
        F[26 - (i * 5) // 11, 18 - i] = k
    for x in range(24, 28): F[27 - (x - 24) // 2, x] = k  # 오른쪽 짧은 끈
    put(L, 5, 26, pt, {'k': k, 's': s})
    for i in range(12):  # 옆: 패치 → 뒤통수 쪽 위로
        L[27 - (i * 5) // 11, 11 + i] = k
    return face(F, L)
def bandaid():
    F, L = V(), V(); b = hx('#f2c89a'); d = hx('#c8905a'); p = hx('#ffe6cc')
    st = ['dddddd', 'dbppbd', 'dbppbd', 'dddddd']
    put(F, 22, 31, st, {'d': d, 'b': b, 'p': p}); put(L, 9, 31, st, {'d': d, 'b': b, 'p': p})
    # 이마에 작은 X 반창고
    put(F, 8, 23, ['d...d', '.dbd.', '..p..', '.dbd.', 'd...d'], {'d': d, 'b': b, 'p': p})
    return face(F, L)
for k, n, c, kind, d in [('pink', '분홍 볼터치', '#ff8aa8', 'dot', '동글동글 분홍 볼, 언제나 수줍은 얼굴이에요.'),
                         ('red', '빨개진 볼', '#ff5a5a', 'line', '부끄러워서 빗금처럼 빨개진 볼이에요.'),
                         ('peach', '복숭아 볼', '#ffa070', 'soft', '말랑말랑 복숭아처럼 물든 볼이에요.'),
                         ('heart', '하트 볼', '#ff5a8a', 'heart', '좋아하는 마음이 볼에 하트로 떠올랐어요.'),
                         ('star', '반짝 별 볼', '#ffd34a', 'star', '신나서 볼에 별이 반짝반짝 떴어요.')]:
    add(f'face_blush_{k}', 'face', n, 120, d, blush(c, kind))
add('face_bandaid', 'face', '반창고', 80, '넘어져도 씩씩하게! 볼과 이마에 붙인 반창고예요.', bandaid())
add('face_eyepatch', 'face', '안대', 160, '해적 선장처럼 한쪽 눈을 가린 안대예요.', eyepatch())
add('face_glasses', 'face', '동그란 안경', 180, '책 읽는 훈장님 같은 동그란 안경이에요.', glasses(False))
add('face_sunglasses', 'face', '선글라스', 220, '눈밭 햇살도 끄떡없는 멋쟁이 선글라스예요.', glasses(True))

# 손에 드는 칼: 기존 복주머니 손 위치에 그림
def held(rows, pal):
    """손 위치(기존 복주머니 그림의 자리)에 세로로 든 물건"""
    S = blank()
    hp = HAND_POS
    for d in range(4):
        for col in range(5):
            x, y = hp[d][col]
            v = V(); put(v, x-1, y-len(rows)+4, rows if d in (0, 2) else [r[::-1] for r in rows], pal)
            if d == 3: v = v  # 뒤에서는 그대로
            S[d*44:(d+1)*44, col*32:(col+1)*32] = np.where(v[:, :, 3:4] > 0, v, S[d*44:(d+1)*44, col*32:(col+1)*32])
    return S

# 기존 그림(복주머니) 읽기
src = open(f'{H}/outfit_data.js', encoding='utf-8').read()
def old_layer(k):
    m = re.search(r'"%s": "data:image/png;base64,([^"]+)"' % re.escape(k), src[src.index('OW_LAYER='):])
    return np.array(Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA'))
POUCH = old_layer('hand_pouch')
HAND_POS = []
for d in range(4):
    row = []
    for col in range(5):
        a = POUCH[d*44:(d+1)*44, col*32:(col+1)*32, 3]; ys, xs = np.where(a > 40); row.append((int(xs.min()), int(ys.min())))
    HAND_POS.append(row)

SWORD = ['.ll', '.ll', '.ll', '.ll', '.ll', '.ll', '.ll', '.ll', 'gggg', '.hh', '.hh']
CUT = ['...s', '..ss', '..sl', '.ssl', '.sl.', 'ssl.', 'sl..', 'sl..', 'gggg', '.hh.', '.hh.']
for i, it in enumerate(ITEMS):
    if it[0] == 'hand_sword': ITEMS[i] = it[:5]+(held(SWORD, P(l='#c89a5a', g='#5a3a20', h='#7a4a2a')),)
    if it[0] == 'hand_cutlass': ITEMS[i] = it[:5]+(held(CUT, P(s='#e8eef8', l='#a8b8d0', g='#f2c14e', h='#6a2a2a')),)

# 복주머니 색깔별: 빨간 부분 색만 바꿈
def recolor(A, hue, sat=None):
    B = A.copy()
    for y in range(A.shape[0]):
        for x in range(A.shape[1]):
            r, g, b, a = A[y, x]
            if a == 0: continue
            h, l, s = colorsys.rgb_to_hls(r/255, g/255, b/255)
            if s > .35 and (h < .06 or h > .93):
                r2, g2, b2 = colorsys.hls_to_rgb(hue, l, sat if sat is not None else s)
                B[y, x] = (int(r2*255), int(g2*255), int(b2*255), a)
    return B
PO = [('pink', '분홍', .93, None, '분홍 비단에 복을 가득 담은 주머니예요.'), ('yellow', '노랑', .13, None, '금빛 복이 들어온다는 노랑 주머니예요.'), ('green', '초록', .33, None, '건강을 비는 초록 복주머니예요.'),
      ('blue', '파랑', .6, None, '소원을 담아 두는 파랑 복주머니예요.'), ('purple', '보라', .76, None, '귀한 손님께 드리는 보라 복주머니예요.')]
for k, n, h, s, d in PO:
    add(f'hand_pouch_{k}', 'hand', f'복주머니 ({n})', 190, d, recolor(POUCH, h, s))

# ---------------- 아이콘: 앞모습 서기 그림을 잘라 24x24에 ----------------
def icon(S):
    v = S[0:44, 0:32]; ys, xs = np.where(v[:, :, 3] > 0)
    if not len(xs): return np.zeros((24, 24, 4), np.uint8)
    c = v[ys.min():ys.max()+1, xs.min():xs.max()+1]
    h, w = c.shape[:2]; k = max(1, min(22//w, 22//h)) if max(w, h) <= 22 else 1
    im = Image.fromarray(c).resize((w*k, h*k), Image.NEAREST)
    if max(im.size) > 22: im.thumbnail((22, 22), Image.NEAREST)
    o = Image.new('RGBA', (24, 24), (0, 0, 0, 0)); o.paste(im, ((24-im.width)//2, (24-im.height)//2)); return np.array(o)

N = len(ITEMS); COLS = 8; rows = (N+COLS-1)//COLS
sheet = np.zeros((rows*176+((N+COLS*2-1)//(COLS*2))*24, COLS*2*80 if False else COLS*160, 4), np.uint8)
meta = []
for i, (k, slot, nm, pr, d, S) in enumerate(ITEMS):
    x, y = (i % COLS)*160, (i//COLS)*176
    sheet[y:y+176, x:x+160] = S
    if slot == 'face':
        base = frame(0, 0).copy(); v = S[0:44, 0:32]; m = v[:, :, 3:4] > 0; base = np.where(m, v, base)
        c = base[14:38, 4:28]; ic = np.array(Image.fromarray(c).resize((24, 24), Image.NEAREST))
    else: ic = icon(S)
    ix, iy = (i % (COLS*160//24))*24, rows*176+(i//(COLS*160//24))*24
    sheet[iy:iy+24, ix:ix+24] = ic
    meta.append(dict(id=k, slot=slot, nm=nm, price=pr, d=d, lx=x, ly=y, ix=ix, iy=iy))
used_h = rows*176+((N-1)//(COLS*160//24)+1)*24
Image.fromarray(sheet[:used_h]).save(f'{H}/shop2.png', optimize=True)
json.dump(meta, open(f'{H}/shop2.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(N, 'items', sheet[:used_h].shape, os.path.getsize(f'{H}/shop2.png'))
