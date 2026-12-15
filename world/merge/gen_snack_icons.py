# 간식 가게 아이콘 12종을 같은 화풍(16x16, 진갈색 1px 테두리, 왼쪽 위 빛·오른쪽 아래 그늘)으로 만들어
# shop_more.js 에 넣을 JS(그림 줄 + 팔레트)를 snack_icons.js 로 씀.  실행: python3 gen_snack_icons.py
import json, math, os
N = 16
OUT = '#4a2a1e'

def blank(): return [[None]*N for _ in range(N)]
def ell(g, cx, cy, rx, ry, c, rot=0):
    ca, sa = math.cos(rot), math.sin(rot)
    for y in range(N):
        for x in range(N):
            dx, dy = x+.5-cx, y+.5-cy
            u, v = dx*ca+dy*sa, -dx*sa+dy*ca
            if (u/rx)**2+(v/ry)**2 <= 1: g[y][x] = c
def rect(g, x0, y0, x1, y1, c):
    for y in range(y0, y1+1):
        for x in range(x0, x1+1): g[y][x] = c
def poly(g, pts, c):
    for y in range(N):
        for x in range(N):
            px, py, ins = x+.5, y+.5, False
            j = len(pts)-1
            for i in range(len(pts)):
                xi, yi = pts[i]; xj, yj = pts[j]
                if (yi > py) != (yj > py) and px < (xj-xi)*(py-yi)/(yj-yi)+xi: ins = not ins
                j = i
            if ins: g[y][x] = c
def px(g, pts, c):
    for x, y in pts:
        if 0 <= x < N and 0 <= y < N: g[y][x] = c

def shade(g, base, hi, lo):
    """base 색 칸에만: 왼쪽 위 가장자리 → hi, 오른쪽 아래 가장자리 → lo"""
    m = [[g[y][x] is not None for x in range(N)] for y in range(N)]
    out = [r[:] for r in g]
    for y in range(N):
        for x in range(N):
            if g[y][x] != base: continue
            if (y+1 >= N or not m[y+1][x]) or (x+1 >= N or not m[y][x+1]) or (y+2 < N and not m[y+2][x] and x+2 < N and not m[y][x+2]): out[y][x] = lo
            elif (y-1 < 0 or not m[y-1][x]) or (x-1 < 0 or not m[y][x-1]): out[y][x] = hi
    return out
def outline(g):
    out = [r[:] for r in g]
    for y in range(N):
        for x in range(N):
            if g[y][x] is None and any(0 <= y+dy < N and 0 <= x+dx < N and g[y+dy][x+dx] not in (None, OUT) for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0))):
                out[y][x] = OUT
    return out

I = {}
# 군고구마: 비스듬한 자주 껍질 + 가운데 쪼갠 노란 속
g = blank(); ell(g, 8, 8.3, 7.2, 3.9, '#8e3f5c', rot=-.62); g = shade(g, '#8e3f5c', '#b45f7c', '#6a2c44')
ell(g, 8.3, 8, 4.8, 1.7, '#f2b53c', rot=-.62); px(g, [(7, 8), (8, 7), (9, 7), (6, 9)], '#ffe08a')
I['gogu'] = outline(g)
# 구운 감자: 둥근 갈색 + 점
g = blank(); ell(g, 8, 8.5, 6.6, 5.6, '#b8834c'); g = shade(g, '#b8834c', '#d9a66c', '#8e6034')
px(g, [(5, 7), (10, 6), (9, 10), (6, 11), (11, 9)], '#7a5028'); px(g, [(5, 5), (6, 5)], '#f0c890')
I['f_potato'] = outline(g)
# 호떡: 납작한 노릇 원 + 가운데 꿀
g = blank(); ell(g, 8, 9, 7, 4.6, '#e0a24e'); g = shade(g, '#e0a24e', '#f4c47a', '#b87a30')
ell(g, 8.5, 9.2, 2.6, 1.4, '#8a4a1c'); px(g, [(7, 8), (8, 8)], '#c07a3a'); px(g, [(4, 7), (5, 6), (12, 7)], '#f8dca0')
I['hotteok'] = outline(g)
# 곶감: 납작한 주황 감 + 하얀 분 + 초록 꼭지
g = blank(); ell(g, 8, 9.4, 6.4, 5, '#d8742c'); g = shade(g, '#d8742c', '#f09a50', '#a8521c')
px(g, [(5, 8), (8, 10), (11, 8), (6, 12), (10, 12), (9, 7)], '#fbe6c8')
rect(g, 6, 3, 10, 4, '#5a8a36'); px(g, [(5, 4), (11, 4)], '#5a8a36'); px(g, [(8, 2)], '#6a4a2a'); px(g, [(7, 3)], '#7cb04c')
I['gotgam'] = outline(g)
# 군밤: 밤 모양(아래 둥글고 위 뾰족) + 벌어진 노란 속
g = blank(); poly(g, [(8, 1.5), (13.6, 7), (14, 11), (11.5, 14.5), (4.5, 14.5), (2, 11), (2.4, 7)], '#8a4a26'); g = shade(g, '#8a4a26', '#b06a3e', '#5e3018')
poly(g, [(8, 4), (10.5, 8), (8, 9.5), (5.5, 8)], '#f2c45a'); px(g, [(8, 5), (7, 7)], '#ffe08a'); rect(g, 4, 12, 11, 12, '#c89a6a')
I['gunbam'] = outline(g)
# 붕어빵: 물고기 몸 + 꼬리 + 눈 + 비늘
g = blank(); ell(g, 7, 8.5, 5.8, 4, '#d99540'); poly(g, [(11.5, 8.5), (15, 5), (15, 12)], '#d99540'); g = shade(g, '#d99540', '#f2b866', '#a86a24')
px(g, [(4, 7)], OUT); px(g, [(7, 8), (9, 8), (8, 10), (10, 10), (6, 10)], '#b8782e'); px(g, [(3, 9), (2, 9)], '#a86a24')
I['f_bungeo'] = outline(g)
# 호빵: 하얀 반구 + 김
g = blank(); ell(g, 8, 11, 6.6, 5.6, '#f6efe2'); rect(g, 1, 12, 14, 15, None) if False else None
for y in range(12, N):
    for x in range(N): g[y][x] = None
rect(g, 2, 11, 13, 12, '#f6efe2'); g = shade(g, '#f6efe2', '#ffffff', '#d8cbb4')
px(g, [(8, 7)], '#d8574a'); px(g, [(6, 2), (7, 1), (10, 2), (11, 1)], '#c8d8e8')
I['f_hoppang'] = outline(g)
# 만두: 반달 + 주름
g = blank(); ell(g, 8, 11, 7, 5.4, '#f4ecdc')
for y in range(12, N):
    for x in range(N): g[y][x] = None
rect(g, 1, 11, 14, 12, '#f4ecdc'); g = shade(g, '#f4ecdc', '#ffffff', '#d4c4a8')
px(g, [(4, 8), (6, 7), (8, 6), (10, 7), (12, 8), (5, 9), (7, 8), (9, 8), (11, 9)], '#d4c4a8')
I['f_mandu'] = outline(g)
# 귤: 주황 원 + 잎
g = blank(); ell(g, 8, 9.2, 6, 5.6, '#f08a24'); g = shade(g, '#f08a24', '#ffb450', '#c8641a')
px(g, [(5, 7), (6, 6)], '#ffd690'); px(g, [(8, 4), (8, 3)], '#6a4a2a'); px(g, [(9, 3), (10, 3), (10, 2), (11, 2), (9, 2)], '#5ea33c'); px(g, [(10, 2)], '#7cc456')
I['f_gyul'] = outline(g)
# 엿: 비스듬한 굵은 막대 2개
g = blank()
for k, c in ((0, '#d9a45a'),):
    for t in range(0, 9):
        x, y = 3+t, 12-t
        rect(g, x, y-2, x+2, y, c)
g = shade(g, '#d9a45a', '#f2cc8a', '#a8742e'); px(g, [(5, 10), (8, 7), (11, 4)], '#f8e0b0')
I['f_yeot'] = outline(g)
# 강정: 네모 과자 + 깨
g = blank(); rect(g, 2, 5, 13, 12, '#f0dca8'); g = shade(g, '#f0dca8', '#fff2cc', '#c8ac70')
px(g, [(4, 7), (7, 6), (10, 8), (5, 10), (9, 11), (12, 6), (11, 10)], '#8a5a30'); px(g, [(6, 8), (8, 9), (12, 9), (4, 11)], '#fffaf0')
I['f_gangjeong'] = outline(g)
# 치즈: 세모 조각 + 구멍
g = blank(); poly(g, [(1.5, 13.5), (14.5, 13.5), (14.5, 7.5), (1.5, 9.5)], '#f6cf3e'); g = shade(g, '#f6cf3e', '#ffe680', '#c89a1a')
poly(g, [(1.5, 9.5), (14.5, 7.5), (11, 3.5)], '#ffe27a'); px(g, [(5, 11), (9, 10), (12, 12), (7, 12), (12, 9)], '#c08c16')
I['gift_cheese'] = outline(g)

res = {}
for k, g in I.items():
    pal, rows = {}, []
    for r in g:
        s = ''
        for c in r:
            if c is None: s += '.'; continue
            if c not in pal: pal[c] = 'abcdefghijklmnopqrstuvwxyz'[len(pal)]
            s += pal[c]
        rows.append(s)
    res[k] = [rows, {v: c for c, v in pal.items()}]
H = os.path.dirname(os.path.abspath(__file__))
open(f'{H}/snack_icons.js', 'w').write('/* gen_snack_icons.py 가 만든 간식 아이콘(16x16) — 직접 고치지 말 것 */\nwindow.__SNK_ICO=' + json.dumps(res, separators=(',', ':')) + ';\n')
print(len(res), 'icons')
