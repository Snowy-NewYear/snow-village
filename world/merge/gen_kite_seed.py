# 연 구경하기에 미리 걸어 두는 연(주민 연 + 예시 유저 연) 도안 → kite_seed.js
# 칸은 공방과 같은 14x18(테두리 안쪽), 색 번호는 공방 팔레트(PAL) 0~15. 실행: python3 gen_kite_seed.py [미리보기.png]
import json, math, os, sys
W, H = 14, 18
PAL = ['#fffaf0', '#1f1a2e', '#d9453f', '#ef8a3c', '#f5d049', '#6dbb59', '#2f9e8f', '#3b7ddd', '#5b4bc4', '#c75fb5', '#f4a6bd', '#8a5a3b', '#b0b0b8', '#6b6b78', '#ffd9a8', '#a0e0f0']
WH, NV, RD, OR, YE, GR, TE, BL, IN, MA, PK, BR, LG, GY, PE, SK = range(16)

def new(c): return [[c]*W for _ in range(H)]
def put(g, x, y, c):
    if 0 <= x < W and 0 <= y < H: g[y][x] = c
def ell(g, cx, cy, rx, ry, c):
    for y in range(H):
        for x in range(W):
            if ((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2 <= 1: g[y][x] = c
def ring(g, cx, cy, rx, ry, c, inner):
    m = [[((x+.5-cx)/rx)**2+((y+.5-cy)/ry)**2 <= 1 for x in range(W)] for y in range(H)]
    for y in range(H):
        for x in range(W):
            if m[y][x] and any(not (0 <= y+dy < H and 0 <= x+dx < W and m[y+dy][x+dx]) for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0))): g[y][x] = c
            elif m[y][x] and inner is not None: g[y][x] = inner
def rect(g, x0, y0, x1, y1, c):
    for y in range(y0, y1+1):
        for x in range(x0, x1+1): put(g, x, y, c)
def pts(g, P, c):
    for x, y in P: put(g, x, y, c)
def frame(g, c):
    for x in range(W): g[0][x] = g[H-1][x] = c
    for y in range(H): g[y][0] = g[y][W-1] = c

K = []
# 애기돼햄맘: 하늘 바탕에 하얀 동글이(둥근 귀·감은 눈·분홍 볼·작은 입·짧은 팔다리)
g = new(SK)
for y in range(H):
    if y > 13: g[y] = [PK if (x+y) % 3 == 0 else SK for x in range(W)]
ring(g, 3.6, 4.4, 1.7, 1.6, NV, WH); ring(g, 10.4, 4.4, 1.7, 1.6, NV, WH)
ring(g, 7, 9.4, 5.9, 6.1, NV, WH)
pts(g, [(4, 9), (5, 8), (6, 9)], NV); pts(g, [(8, 9), (9, 8), (10, 9)], NV)      # 감은 눈 ^ ^
pts(g, [(2, 10), (3, 10), (11, 10), (12, 10)], PK)                               # 볼
pts(g, [(6, 11), (8, 11), (7, 12)], NV)                                          # 입 ω
pts(g, [(0, 11), (13, 11)], NV)                                                  # 팔
pts(g, [(5, 15), (5, 16), (8, 15), (8, 16)], NV); pts(g, [(6, 16), (7, 16)], WH)  # 발
K.append(('애기돼햄맘', g))

# 양 사장님: 태극 + 네 귀퉁이 괘
g = new(WH); frame(g, NV)
for y in range(H):
    for x in range(W):
        dx, dy = x+.5-7, y+.5-9
        if dx*dx+dy*dy <= 4.6**2:
            up = dy < 0
            if (dx+2.3)**2+dy*dy <= 2.3**2: up = False
            if (dx-2.3)**2+dy*dy <= 2.3**2: up = True
            g[y][x] = RD if (dy < 0 and not ((dx+2.3)**2+dy*dy <= 2.3**2)) or ((dx-2.3)**2+dy*dy <= 2.3**2) else BL
for (x0, y0) in ((2, 2), (10, 2), (2, 15), (10, 15)):
    rect(g, x0, y0, x0+1, y0, NV)
K.append(('양 사장님', g))

# 아기 양: 무지개 + 구름
g = new(SK)
for i, c in enumerate([RD, OR, YE, GR, BL, IN]):
    ring(g, 7, 13, 7.2-i, 7.2-i, c, None)
for y in range(13, H):
    for x in range(W): g[y][x] = SK
ell(g, 3, 14.2, 2.6, 1.7, WH); ell(g, 11, 14.2, 2.6, 1.7, WH); ell(g, 7, 15.4, 3.2, 1.8, WH)
pts(g, [(2, 3), (11, 2)], WH)
K.append(('아기 양', g))

# 쥐 사장님: 밤하늘 + 초승달 + 별
g = new(IN)
for y in range(H):
    for x in range(W):
        if y > 11: g[y][x] = NV
ell(g, 7, 6.2, 4.2, 4.2, YE); ell(g, 9.2, 4.8, 3.6, 3.6, IN)
for (x, y) in ((2, 2), (4, 9), (11, 11), (2, 13), (6, 15), (12, 15), (9, 13)): put(g, x, y, WH)
pts(g, [(11, 9), (10, 9), (12, 9), (11, 8), (11, 10)], YE)
for x in range(W): put(g, x, 16 - (1 if x % 4 == 1 else 0), GY)
for x in range(W): put(g, x, 17, GY)
K.append(('쥐 사장님', g))

# 호랑이 사장님: 호랑이 얼굴
g = new(OR)
for y in range(H):
    for x in range(W):
        if x in (0, 13) or y in (0, 17): g[y][x] = NV
pts(g, [(1, 1), (2, 1), (1, 2), (12, 1), (11, 1), (12, 2)], NV)
for (x, y) in ((6, 1), (7, 1), (6, 2), (7, 2), (6, 3), (7, 3), (2, 5), (3, 5), (10, 5), (11, 5), (1, 8), (2, 8), (11, 8), (12, 8), (1, 11), (2, 11), (11, 11), (12, 11)): put(g, x, y, NV)
ell(g, 7, 12.2, 4.3, 3.4, WH)
pts(g, [(4, 7), (9, 7), (4, 8), (9, 8)], NV); pts(g, [(5, 7), (8, 7)], WH)
pts(g, [(6, 10), (7, 10), (6, 11), (7, 11)], PK); pts(g, [(5, 13), (6, 12), (7, 12), (8, 13)], NV)
pts(g, [(1, 13), (2, 12), (12, 13), (11, 12)], NV)
K.append(('호랑이 사장님', g))

# 소 아저씨: 전통 방패연(빨간 꼭지·방구멍·파란 허리·노란 치마)
g = new(WH); frame(g, NV)
ell(g, 7, 2.6, 2.4, 1.8, RD)
for x in range(1, 13): g[9][x] = NV
ell(g, 7, 9, 2.7, 2.7, SK); ring(g, 7, 9, 2.7, 2.7, NV, None)
for y in range(1, 17): g[y][7] = NV if not (7 <= y <= 11) else g[y][7]
for k in range(1, 13):
    put(g, k, k, NV) if not (5 <= k <= 9) else None
    put(g, 13-k, k, NV) if not (5 <= k <= 9) else None
for y in range(13, 17):
    for x in range(1, 13):
        if g[y][x] == WH: g[y][x] = YE
for x in range(1, 13):
    if g[12][x] == WH: g[12][x] = BL
K.append(('소 아저씨', g))

# 돼지 사장님: 벚꽃
g = new(PE)
for (cx, cy, c) in ((3, 3, PK), (10, 5, PK), (5, 10, PK), (11, 12, WH), (3, 15, WH), (8, 15, PK)):
    pts(g, [(cx, cy-1), (cx-1, cy), (cx+1, cy), (cx, cy+1)], c); put(g, cx, cy, YE if c == PK else RD)
for (x, y) in ((6, 2), (12, 2), (1, 7), (8, 8), (12, 8), (2, 12), (7, 13)): put(g, x, y, PK)
for k in range(0, 9): put(g, k, 17-k if k < 9 else 0, BR)
K.append(('돼지 사장님', g))

# 용 사장님: 붉은 해 + 눈 덮인 두 봉우리 + 물결
g = new(SK)
ell(g, 7, 3.4, 2.3, 2.3, RD)
for y in range(H):
    for x in range(W):
        if y >= 6+abs(x-3.5)*1.15: g[y][x] = WH if y < 8 else GR
        if y >= 7.5+abs(x-10)*1.15: g[y][x] = WH if y < 9.5 else TE
for y in range(13, H):
    for x in range(W): g[y][x] = WH if (x+(y % 2)*2) % 4 == 0 and y % 2 == 1 else BL
K.append(('용 사장님', g))

# 훈장님: 매화 가지
g = new(WH); frame(g, BR)
for (x, y) in ((2, 15), (3, 14), (3, 13), (4, 12), (5, 11), (5, 10), (6, 9), (7, 8), (8, 7), (9, 6), (10, 5), (10, 4), (11, 3), (6, 10), (7, 11), (8, 11), (9, 12), (4, 9), (3, 8)):
    put(g, x, y, BR)
for (cx, cy) in ((11, 2), (9, 5), (3, 7), (10, 12), (6, 7), (12, 6)):
    pts(g, [(cx, cy-1), (cx-1, cy), (cx+1, cy), (cx, cy+1)], RD); put(g, cx, cy, YE)
pts(g, [(1, 3), (2, 3), (1, 4), (2, 4)], RD)
K.append(('훈장님', g))

H_ = os.path.dirname(os.path.abspath(__file__))
data = [[n, ''.join('0123456789abcdef'[c] for r in g for c in r)] for n, g in K]
open(f'{H_}/kite_seed.js', 'w').write('/* gen_kite_seed.py 가 만든 연 도안(14x18, 공방 색 번호) — 직접 고치지 말 것 */\nwindow.__KITE_SEED=' + json.dumps(data, ensure_ascii=False) + ';\n')
if len(sys.argv) > 1:
    from PIL import Image
    im = Image.new('RGB', (len(K)*(W*10+20), H*10+20), (233, 220, 196))
    for i, (n, g) in enumerate(K):
        for y in range(H):
            for x in range(W):
                c = PAL[g[y][x]]; im.paste(tuple(int(c[j:j+2], 16) for j in (1, 3, 5)), (i*(W*10+20)+10+x*10, 10+y*10, i*(W*10+20)+20+x*10, 20+y*10))
    im.save(sys.argv[1])
print(len(K), 'kites')
