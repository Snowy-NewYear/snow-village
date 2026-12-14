import math, random, base64, io
from PIL import Image

def blank(w, h):
    return Image.new('RGBA', (w, h), (0, 0, 0, 0))

def hexc(h, a=255):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)

OUT = hexc('#3b2a3a')

# ------------------------------------------------------------------ 당산나무
def dangsan():
    W, H = 176, 156
    R = random.Random(7)
    im = blank(W, H)
    px = im.load()
    BX, BY = 88, 146  # trunk base centre

    # --- trunk mask (gnarled, flared roots) ---
    trunk = set()
    for y in range(70, BY + 1):
        t = (y - 70) / (BY - 70)            # 0 top .. 1 base
        half = 8 + 5 * t + (14 * max(0, t - .72) ** 1.6 * 9)
        cx = BX + 3 * math.sin(y / 9.0) - 2 * t
        for x in range(int(cx - half), int(cx + half) + 1):
            trunk.add((x, y))
    # root flares
    for side in (-1, 1):
        for k in range(3):
            ang = side * (0.35 + 0.28 * k)
            L = 16 + 5 * k
            for s in range(L):
                x = BX + side * (14 + s * math.cos(abs(ang)) * 1.1)
                y = BY - 6 + s * 0.32 + k
                for d in range(-2 + s // 9, 3 - s // 9):
                    trunk.add((int(x), int(y + d)))
    # main branches into the canopy
    branches = [((-1), 0.75, 46), (1, 0.7, 50), (-1, 0.32, 44), (1, 0.3, 46), (0, 0, 30)]
    bmask = set()
    for side, slope, L in branches:
        x0, y0 = BX + side * 4, 92
        for s in range(L):
            x = x0 + side * s * (1.0 if side else 0) + (0 if side else math.sin(s / 4) * 2)
            y = y0 - s * (slope if side else 1.2) - (s * s) * 0.004
            w = max(1, 4 - s // 12)
            for dx in range(-w, w + 1):
                for dy in range(-1, 2):
                    bmask.add((int(x + dx), int(y + dy)))
            if s % 9 == 4 and s > 8:  # twigs
                for k in range(8):
                    bmask.add((int(x + side * k * 0.6 + (k if not side else 0) * .5), int(y - k)))
    wood = trunk | bmask

    # --- canopy clumps: back to front ---
    blobs = [(88, 22, 24), (64, 34, 26), (112, 34, 26), (38, 48, 21), (138, 48, 21), (88, 46, 30),
             (52, 64, 26), (124, 64, 26), (22, 78, 17), (154, 78, 17), (88, 58, 24), (58, 76, 17), (118, 76, 17),
             (36, 86, 14), (140, 86, 14)]
    own = {}
    for bi, (cx, cy, r) in enumerate(blobs):
        for y in range(cy - r - 3, cy + r + 3):
            for x in range(cx - r - 3, cx + r + 3):
                rr = r + 2.0 * math.sin(math.atan2(y - cy, x - cx) * 6 + bi * 1.7)
                if math.hypot(x - cx, (y - cy) * 1.08) <= rr and 0 <= x < W and 0 <= y < H:
                    own[(x, y)] = bi
    holes = []
    for (hx, hy, hr) in holes:
        for q in list(own):
            if math.hypot(q[0] - hx, (q[1] - hy) * 1.2) < hr:
                del own[q]
    can = own
    D0, D1, D2, D3, D4 = hexc('#1d3b36'), hexc('#24473f'), hexc('#2f5e4c'), hexc('#3f7a5a'), hexc('#5d9a68')
    T1, T2, T3 = hexc('#4a2f2a'), hexc('#6b4434'), hexc('#8c5d43')
    SN, SN2 = hexc('#fbfaff'), hexc('#d8d2ee')

    def draw_wood(ymin):
        for (x, y) in wood:
            if not (0 <= x < W and 0 <= y < H) or y < ymin:
                continue
            cxl = BX + 3 * math.sin(y / 9.0)
            rel = x - cxl
            c = T3 if rel < -5 else (T2 if rel < 4 else T1)
            if y > 84 and ((x - int(cxl)) % 6 == 0) and (y // 3) % 3 != 0:
                c = T1 if c != T1 else hexc('#3a2420')
            px[x, y] = c
    draw_wood(0)
    for (x, y), bi in own.items():
        cx, cy, r = blobs[bi]
        v = ((x - cx) * 0.55 + (y - cy)) / r + (R.random() - .5) * .25
        c = D4 if v < -.6 else D3 if v < -.1 else D2 if v < .5 else D1
        px[x, y] = c
    # separation shadow: pixel of a back clump directly under a front clump edge
    for (x, y), bi in own.items():
        for dy in (1, 2):
            q = (x, y + dy)
            if q in own and own[q] < bi and (x, y + dy - 1) in own and own[(x, y + dy - 1)] == bi:
                pass
        q = (x, y + 1)
        if q in own and own[q] != bi and blobs[own[q]][1] < blobs[bi][1] - 2:
            pass
    for (x, y), bi in list(own.items()):
        dn = (x, y + 1)
        if dn in own and own[dn] != bi and own[dn] < bi:
            # bi is front, below it is a back clump -> nothing
            pass
        up = (x, y - 1)
        if up in own and own[up] != bi and own[up] > bi:
            px[x, y] = D0  # back clump right under a front clump's lower rim
        if up in own and own[up] < bi and own[(x, y)] == bi:
            # top edge of a front clump sitting on a back clump -> highlight + snow
            pass
    # leaf specks
    for (x, y), bi in own.items():
        h = (x * 73856093 ^ y * 19349663) % 29
        if h == 0 and (x + 1, y) in own:
            cx, cy, r = blobs[bi]
            if (y - cy) < r * .3:
                px[x, y] = D4; px[x + 1, y] = D4
        elif h == 1 and (x, y + 1) in own:
            px[x, y + 1] = D1
    # snow on each clump's upper rim (where frontmost)
    for (x, y), bi in own.items():
        cx, cy, r = blobs[bi]
        up1 = (x, y - 1)
        top_edge = up1 not in own or own[up1] < bi
        if not top_edge or (y - cy) > r * .25:
            continue
        lim = 2 + int(1.5 * (math.sin(x * .9 + bi) + 1))
        for d in range(lim):
            q = (x, y + d)
            if q in own and own[q] == bi:
                px[q] = SN if d < lim - 1 else SN2
    # lower parts of the branches show in front of the canopy bottom
    draw_wood(74)
    # outline
    solid = set(own) | {p for p in wood if 0 <= p[0] < W and 0 <= p[1] < H}
    for (x, y) in list(solid):
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (x + dx, y + dy)
            if q not in solid and 0 <= q[0] < W and 0 <= q[1] < H:
                px[q] = OUT
    for (x, y) in [(BX - 3, 116), (BX - 2, 116), (BX - 3, 117), (BX - 2, 117), (BX - 1, 117), (BX - 2, 118)]:
        px[x, y] = hexc('#2a1a1c')

    # --- 금줄 (straw rope with paper) around trunk ---
    ry = 106
    ROPE, ROPE2 = hexc('#d8b066'), hexc('#9c7434')
    xs = [x for (x, y) in trunk if y == ry]
    x0, x1 = min(xs) - 1, max(xs) + 1
    for x in range(x0, x1 + 1):
        yy = ry + int(round(1.5 * math.sin((x - x0) / (x1 - x0) * math.pi)))
        px[x, yy] = ROPE if x % 3 else ROPE2
        px[x, yy + 1] = ROPE2 if x % 3 else ROPE
    for i, x in enumerate(range(x0 + 2, x1 - 1, 5)):
        yy = ry + 2 + int(round(1.5 * math.sin((x - x0) / (x1 - x0) * math.pi)))
        for k, (dx, dy) in enumerate([(0, 0), (1, 1), (0, 2), (1, 3), (0, 4)]):
            px[x + dx, yy + dy] = hexc('#ffffff') if k % 2 == 0 else hexc('#e6e0f2')
    # 오색천 ribbons on lower branches + wish papers
    COLS = ['#e8495a', '#f6c24a', '#4a8fe0', '#58b57a', '#ffffff', '#f48fb8', '#b48cf0']
    spots = [(44, 96), (58, 100), (72, 99), (104, 99), (118, 100), (132, 96), (30, 92), (146, 92), (95, 100), (81, 101)]
    for i, (sx, sy) in enumerate(spots):
        # find canopy/branch bottom near sx
        y = sy
        while y > 50 and (sx, y) not in solid:
            y -= 1
        c = hexc(COLS[i % len(COLS)])
        L = 6 + (i * 3) % 5
        px[sx, y + 1] = hexc('#3b2a3a')
        for k in range(L):
            xx = sx + (1 if (k // 2) % 2 else 0)
            if 0 <= y + 2 + k < H:
                px[xx, y + 2 + k] = c
        if i % 2 == 0:  # paper note
            for dx in range(-1, 2):
                for dy in range(3):
                    px[sx + dx + 3, y + 3 + dy] = hexc('#fff8e0')
            px[sx + 3, y + 2] = hexc('#3b2a3a')
            px[sx + 2, y + 4] = hexc('#c24a4a')

    # --- stone ring with snow at the base ---
    for i in range(14):
        a = math.pi * (0.06 + 0.88 * i / 13)
        sx = int(BX + math.cos(a + math.pi) * -40 * 1.0 * (1 if i < 7 else 1))
        sx = int(BX - 40 * math.cos(a))
        sy = int(BY + 2 + 7 * math.sin(a))
        for dx in range(-3, 4):
            for dy in range(-2, 3):
                if dx * dx / 10 + dy * dy / 5 <= 1.1:
                    c = hexc('#a49cb4') if dy >= 0 else hexc('#c9c3d8')
                    if dy == -2 or (dy == -1 and abs(dx) < 2):
                        c = SN
                    if 0 <= sx + dx < W and 0 <= sy + dy < H:
                        px[sx + dx, sy + dy] = c
        for dx in range(-3, 4):
            if 0 <= sy + 3 < H:
                px[sx + dx, sy + 3] = hexc('#6e6680')
    return im, (BX, BY)

# ------------------------------------------------------------------ 풍등 공방(가판)
def lampstall():
    W, H = 104, 74
    im = blank(W, H)
    px = im.load()
    def rect(x, y, w, h, c):
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                if 0 <= xx < W and 0 <= yy < H:
                    px[xx, yy] = hexc(c) if isinstance(c, str) else c
    # posts
    for x in (8, 92):
        rect(x - 1, 8, 6, 62, '#3b2a3a'); rect(x, 9, 4, 60, '#8c5d43'); rect(x, 9, 1, 60, '#b07a55')
        rect(x - 2, 66, 8, 4, '#3b2a3a'); rect(x - 1, 66, 6, 3, '#6b4434')
    # beam
    rect(2, 6, 100, 7, '#3b2a3a'); rect(3, 7, 98, 5, '#8c5d43'); rect(3, 7, 98, 1, '#b07a55')
    rect(1, 3, 102, 4, '#fbfaff'); rect(1, 6, 102, 1, '#d8d2ee')  # snow on beam
    # hanging lanterns (round paper lanterns)
    cols = [('#e8495a', '#ff9aa4'), ('#f6c24a', '#ffe7a0'), ('#f48fb8', '#ffd3e2'), ('#e8495a', '#ff9aa4'), ('#f6c24a', '#ffe7a0')]
    for i, x in enumerate((20, 35, 50, 65, 80)):
        c1, c2 = cols[i]
        y0 = 13 + (i % 2) * 4
        rect(x + 3, 12, 1, y0 - 12 + 1, '#3b2a3a')
        rect(x + 1, y0, 6, 1, '#3b2a3a')
        rect(x, y0 + 1, 8, 9, '#3b2a3a'); rect(x - 1, y0 + 2, 10, 7, '#3b2a3a')
        rect(x + 1, y0 + 1, 6, 9 - 1, c1); rect(x, y0 + 2, 8, 6, c1)
        rect(x + 2, y0 + 2, 3, 5, c2)
        rect(x + 1, y0 + 4, 6, 1, '#3b2a3a')
        rect(x + 2, y0 + 10, 4, 1, '#3b2a3a'); rect(x + 3, y0 + 11, 2, 3, '#f6c24a')
    # table
    rect(18, 46, 68, 6, '#3b2a3a'); rect(19, 47, 66, 4, '#a86f4a'); rect(19, 47, 66, 1, '#c8915f')
    rect(18, 44, 68, 2, '#fbfaff')
    for x in (22, 78):
        rect(x, 52, 4, 16, '#3b2a3a'); rect(x + 1, 52, 2, 15, '#6b4434')
    # lanterns being made on the table (white paper frames)
    def sky(x, y, paper, frame='#3b2a3a'):
        rect(x + 1, y, 8, 1, frame); rect(x, y + 1, 10, 9, frame)
        rect(x + 1, y + 1, 8, 8, paper); rect(x + 1, y + 1, 8, 1, '#ffffff')
        rect(x + 3, y + 1, 1, 8, frame); rect(x + 6, y + 1, 1, 8, frame)
        rect(x + 2, y + 10, 6, 1, frame)
    sky(26, 34, '#fff6e6'); sky(40, 33, '#ffe2ea'); sky(56, 34, '#fff6e6')
    # brush & ink
    rect(70, 41, 6, 3, '#3b2a3a'); rect(71, 41, 4, 2, '#2a2230')
    rect(72, 36, 1, 6, '#8c5d43'); rect(72, 35, 1, 1, '#3b2a3a')
    # little sign
    rect(40, 56, 26, 11, '#3b2a3a'); rect(41, 57, 24, 9, '#f3dfb2')
    rect(52, 52, 2, 4, '#3b2a3a')
    return im

def b64(im):
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()

if __name__ == '__main__':
    t, base = dangsan()
    s = lampstall()
    t.resize((t.width * 4, t.height * 4), Image.NEAREST).save('/tmp/tree.png')
    s.resize((s.width * 5, s.height * 5), Image.NEAREST).save('/tmp/stall.png')
    print(len(b64(t)), len(b64(s)), base)

# ------------------------------------------------------------------ 큰 당산나무 (K배)
def _seg_d(px_, py_, ax, ay, bx, by):
    vx, vy = bx - ax, by - ay
    L2 = vx * vx + vy * vy or 1
    t = max(0, min(1, ((px_ - ax) * vx + (py_ - ay) * vy) / L2))
    return math.hypot(px_ - (ax + t * vx), py_ - (ay + t * vy)), t

def dangsan_big(K=1.5):
    W0, H0, BX, BY = 176, 156, 88, 146
    W, H = int(W0 * K), int(H0 * K)
    R = random.Random(11)
    im = blank(W, H); px = im.load()
    D0, D1, D2, D3, D4 = hexc('#1d3b36'), hexc('#24473f'), hexc('#2f5e4c'), hexc('#3f7a5a'), hexc('#5d9a68')
    T0, T1, T2, T3 = hexc('#3a2420'), hexc('#4a2f2a'), hexc('#6b4434'), hexc('#8c5d43')
    SN, SN2 = hexc('#fbfaff'), hexc('#d8d2ee')
    # branch polylines in design space (x,y,width)
    BR = []
    for side, slope, L in [(-1, .62, 40), (1, .58, 42), (-1, 1.15, 30), (1, 1.1, 30), (0, 0, 34), (-1, .4, 30), (1, .38, 30)]:
        pts = []
        for s in range(0, L + 1, 2):
            x = BX + side * 4 + (side * s if side else math.sin(s / 4) * 2)
            y = 92 - s * (slope if side else 1.2) - s * s * .004
            pts.append((x, y, max(.9, 4.2 - s / 12)))
        BR.append(pts)
    ROOTS = []
    for side in (-1, 1):
        for k in range(3):
            ang = .35 + .28 * k; L = 17 + 5 * k
            ROOTS.append(((BX + side * 12, BY - 7 + k * .5), (BX + side * (12 + L * math.cos(ang) * 1.1), BY - 7 + L * .32 + k), 2.6 - k * .3))
    def wood(xd, yd):
        if 70 <= yd <= BY:
            t = (yd - 70) / (BY - 70)
            half = 8.5 + 5 * t + (14 * max(0, t - .72) ** 1.6 * 9)
            cx = BX + 3 * math.sin(yd / 9.0) - 2 * t
            if abs(xd - cx) <= half: return 'T'
        for (a, b, w) in ROOTS:
            d, t = _seg_d(xd, yd, a[0], a[1], b[0], b[1])
            if d <= w * (1 - .55 * t): return 'T'
        for pts in BR:
            for i in range(len(pts) - 1):
                (ax, ay, aw), (bx, by, bw) = pts[i], pts[i + 1]
                d, t = _seg_d(xd, yd, ax, ay, bx, by)
                if d <= aw + (bw - aw) * t: return 'B'
        return None
    blobs = [(88, 22, 24), (64, 34, 26), (112, 34, 26), (38, 48, 21), (138, 48, 21), (88, 46, 30),
             (52, 64, 26), (124, 64, 26), (22, 78, 17), (154, 78, 17), (88, 58, 24), (58, 76, 17), (118, 76, 17),
             (36, 86, 14), (140, 86, 14), (74, 14, 14), (104, 14, 14), (60, 88, 11), (116, 88, 11), (46, 80, 12), (130, 80, 12)]
    def owner(xd, yd):
        o = None
        for bi, (cx, cy, r) in enumerate(blobs):
            rr = r + 2.0 * math.sin(math.atan2(yd - cy, xd - cx) * 6 + bi * 1.7)
            if math.hypot(xd - cx, (yd - cy) * 1.08) <= rr: o = bi
        return o
    own, wd = {}, {}
    for Y in range(H):
        for X in range(W):
            xd, yd = (X + .5) / K, (Y + .5) / K
            w = wood(xd, yd)
            if w: wd[(X, Y)] = w
            o = owner(xd, yd)
            if o is not None: own[(X, Y)] = o
    # wood colours
    def paint_wood(ymin, over=False):
        for (X, Y), w in wd.items():
            yd = Y / K
            if yd < ymin: continue
            if over and (X, Y) in own and (w == 'B' or yd < 92): continue
            cxl = (BX + 3 * math.sin(yd / 9.0)) * K
            rel = (X - cxl) / K
            c = T3 if rel < -5 else (T2 if rel < 4 else T1)
            if w == 'T' and yd > 84 and int(X - cxl) % 7 == 0 and (Y // 4) % 3 != 0:
                c = T0 if c == T1 else T1
            px[X, Y] = c
    paint_wood(0)
    for (X, Y), bi in own.items():
        cx, cy, r = blobs[bi]
        v = ((X / K - cx) * .55 + (Y / K - cy)) / r + (R.random() - .5) * .22
        px[X, Y] = D4 if v < -.6 else D3 if v < -.1 else D2 if v < .5 else D1
    for (X, Y), bi in own.items():
        up = (X, Y - 1)
        if up in own and own[up] > bi: px[X, Y] = D0
    for (X, Y), bi in own.items():
        h = (X * 73856093 ^ Y * 19349663) % 31
        cx, cy, r = blobs[bi]
        if h == 0 and (X + 1, Y) in own and (Y / K - cy) < r * .3:
            px[X, Y] = D4; px[X + 1, Y] = D4
        elif h == 1 and (X, Y + 1) in own and (X + 1, Y + 1) in own:
            px[X, Y + 1] = D1; px[X + 1, Y + 1] = D1
    for (X, Y), bi in own.items():
        cx, cy, r = blobs[bi]
        up = (X, Y - 1)
        if not (up not in own or own[up] < bi) or (Y / K - cy) > r * .25: continue
        lim = int((2 + 1.5 * (math.sin(X / K * .9 + bi) + 1)) * K * .85) + 1
        for d in range(lim):
            q = (X, Y + d)
            if q in own and own[q] == bi: px[q] = SN if d < lim - 1 else SN2
    paint_wood(74, True)
    solid = set(own) | set(wd)
    for (X, Y) in list(solid):
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            q = (X + dx, Y + dy)
            if q not in solid and 0 <= q[0] < W and 0 <= q[1] < H: px[q] = OUT
    # knot
    for dx in range(3):
        for dy in range(3):
            if dx + dy < 4: px[int((BX - 3) * K) + dx, int(116 * K) + dy] = hexc('#2a1a1c')
    # 금줄
    ry = int(106 * K)
    xs = [X for (X, Y), w in wd.items() if Y == ry and w == 'T']
    x0, x1 = min(xs) - 1, max(xs) + 1
    ROPE, ROPE2 = hexc('#d8b066'), hexc('#9c7434')
    for X in range(x0, x1 + 1):
        yy = ry + int(round(2 * math.sin((X - x0) / (x1 - x0) * math.pi)))
        for k in range(3):
            px[X, yy + k] = ROPE if (X + k) % 3 else ROPE2
    for X in range(x0 + 3, x1 - 2, 6):
        yy = ry + 3 + int(round(2 * math.sin((X - x0) / (x1 - x0) * math.pi)))
        for k in range(7):
            px[X + ((k // 2) % 2), yy + k] = hexc('#ffffff') if k % 2 == 0 else hexc('#e6e0f2')
    # ribbons + notes
    COLS = ['#e8495a', '#f6c24a', '#4a8fe0', '#58b57a', '#ffffff', '#f48fb8', '#b48cf0']
    for i, sxd in enumerate([30, 44, 58, 72, 81, 95, 104, 118, 132, 146]):
        X = int(sxd * K); Y = int(104 * K)
        while Y > 40 and (X, Y) not in solid: Y -= 1
        c = hexc(COLS[i % len(COLS)]); L = int((6 + (i * 3) % 5) * K)
        px[X, Y + 1] = OUT
        for k in range(L):
            if Y + 2 + k < H:
                px[X + ((k // 2) % 2), Y + 2 + k] = c; px[X + 1 + ((k // 2) % 2), Y + 2 + k] = c
        if i % 2 == 0:
            for dx in range(-2, 3):
                for dy in range(5):
                    px[X + dx + 5, Y + 4 + dy] = hexc('#fff8e0')
            for dx in range(-3, 4):
                px[X + dx + 5, Y + 3] = OUT if abs(dx) == 3 else hexc('#fff8e0')
            px[X + 5, Y + 2] = OUT; px[X + 4, Y + 6] = hexc('#c24a4a'); px[X + 5, Y + 6] = hexc('#c24a4a')
    # stone ring
    BXo, BYo = int(BX * K), int(BY * K)
    for i in range(16):
        a = math.pi * (.05 + .9 * i / 15)
        sx = int(BXo - 60 * math.cos(a)); sy = int(BYo + 3 + 10 * math.sin(a))
        for dx in range(-5, 6):
            for dy in range(-3, 4):
                if dx * dx / 28 + dy * dy / 10 <= 1.05 and 0 <= sx + dx < W and 0 <= sy + dy < H:
                    c = hexc('#a49cb4') if dy >= 0 else hexc('#c9c3d8')
                    if dy <= -2 or (dy == -1 and abs(dx) < 3): c = SN
                    px[sx + dx, sy + dy] = c
        for dx in range(-4, 5):
            if sy + 4 < H: px[sx + dx, sy + 4] = hexc('#6e6680')
    return im, (BXo, BYo)

# ------------------------------------------------------------------ 정자 (육각 정자, 정면)
def jeongja():
    W, H = 120, 108
    im = blank(W, H); px = im.load()
    def P(x, y, c):
        if 0 <= x < W and 0 <= y < H: px[x, y] = hexc(c) if isinstance(c, str) else c
    def R(x, y, w, h, c):
        for yy in range(y, y + h):
            for xx in range(x, x + w): P(xx, yy, c)
    CX = 60
    # stone base (기단) with snow
    R(14, 92, 92, 10, '#3b2a3a'); R(15, 93, 90, 8, '#b9b2c8'); R(15, 98, 90, 3, '#9a92ac')
    for x in range(17, 104, 9): R(x, 93, 1, 8, '#8a829c')
    R(13, 90, 94, 3, '#fbfaff'); R(13, 92, 94, 1, '#d8d2ee')
    # steps (front)
    for i in range(3):
        R(CX - 12 - i * 2, 100 + i * 2, 24 + i * 4, 3, '#3b2a3a'); R(CX - 11 - i * 2, 100 + i * 2, 22 + i * 4, 2, '#c9c3d8')
        R(CX - 11 - i * 2, 100 + i * 2, 22 + i * 4, 1, '#fbfaff')
    # floor (마루)
    R(18, 72, 84, 6, '#3b2a3a'); R(19, 73, 82, 4, '#c98a52'); R(19, 73, 82, 1, '#e0aa6e')
    # short stone posts under floor
    for x in (22, 46, 70, 94):
        R(x - 2, 78, 6, 13, '#3b2a3a'); R(x - 1, 78, 4, 12, '#a49cb4'); R(x - 1, 78, 1, 12, '#c9c3d8')
    # pillars
    for x in (24, 44, 76, 96):
        R(x - 2, 30, 6, 43, '#3b2a3a'); R(x - 1, 30, 4, 42, '#b8743f'); R(x - 1, 30, 1, 42, '#d99a5c'); R(x + 2, 30, 1, 42, '#8c5530')
    # back pillars (darker, smaller, behind)
    for x in (34, 86):
        R(x - 1, 34, 4, 38, '#5a3a32'); R(x, 34, 2, 38, '#8c5530')
    # back beam and back railing seen through the pavilion
    R(26, 40, 68, 2, '#8c5530'); R(26, 54, 68, 2, '#8c5530')
    for x in range(28, 93, 6): R(x, 56, 1, 4, '#8c5530')
    # dark interior shadow between pillars (top)
    R(22, 30, 76, 6, '#6b4434')
    # bracket/beam (창방, 공포)
    R(16, 26, 88, 6, '#3b2a3a'); R(17, 27, 86, 4, '#b8743f'); R(17, 27, 86, 1, '#e0aa6e')
    for x in range(20, 101, 8):
        R(x, 31, 3, 3, '#3b2a3a'); R(x, 31, 2, 2, '#4a8f7a')  # 단청 dots
    R(17, 29, 86, 1, '#4a8f7a')
    # railing (난간) with pattern
    R(16, 60, 88, 3, '#3b2a3a'); R(17, 61, 86, 1, '#e0aa6e')
    R(16, 70, 88, 2, '#3b2a3a')
    for x in range(18, 103, 6):
        R(x, 63, 2, 7, '#3b2a3a'); R(x, 63, 1, 7, '#c98a52')
    for x in range(21, 101, 12):
        R(x, 65, 3, 3, '#3b2a3a'); P(x + 1, 66, '#e0aa6e')
    R(15, 59, 90, 1, '#fbfaff')  # snow on railing
    R(CX - 9, 60, 18, 12, (0, 0, 0, 0))  # opening at the front
    R(CX - 10, 60, 2, 12, '#3b2a3a'); R(CX + 8, 60, 2, 12, '#3b2a3a')
    # roof: curved eaves (처마) and tiles
    def roof_y(x):  # lower edge of eaves, curving up at the ends
        u = (x - CX) / 58.0
        return int(round(28 - 12 * abs(u) ** 3.2 - 2 * u * u))
    top = 3
    for x in range(1, W - 1):
        ye = roof_y(x)
        u = abs(x - CX) / 58.0
        yt = int(round(top + 15 * u ** 1.05)) if abs(x - CX) < 56 else ye - 3
        yt = min(yt, ye - 3)
        for y in range(yt, ye + 1):
            P(x, y, '#4a5070' if (x + (y // 3)) % 6 else '#3a3f5c')
        # tile rows
        for y in range(yt + 3, ye, 4):
            P(x, y, '#5c6488')
        # eave edge (light underside + outline)
        P(x, ye, '#3b2a3a'); P(x, ye - 1, '#7a82a8')
        P(x, yt - 1, '#3b2a3a')
        # snow on roof top
        for k in range(3):
            if yt + k <= ye - 2: P(x, yt + k, '#fbfaff' if k < 2 else '#d8d2ee')
    for s_ in (-1, 1):
        for k in range(0, 56):
            x = CX + s_ * k; u = k / 58.0
            yt = int(round(top + 15 * u ** 1.05)); y = yt + int(k * 0.28)
            if y < roof_y(x) - 1:
                P(x, y, '#2e3350'); P(x, y - 1, '#fbfaff')
    for y in range(top + 2, roof_y(CX) - 1):
        P(CX, y, '#2e3350')
    # upturned tips
    for s in (-1, 1):
        x = CX + s * 58
        for k in range(5):
            P(x + s * (1 if k > 2 else 0), roof_y(x) - k, '#3b2a3a')
    # ridge ornament (절병통)
    R(CX - 4, 2, 8, 5, '#3b2a3a'); R(CX - 3, 3, 6, 3, '#4a5070'); R(CX - 1, 0, 2, 3, '#3b2a3a'); P(CX, 0, '#d8b066')
    R(CX - 4, 1, 8, 1, '#fbfaff')
    # hanging plaque (현판)
    R(CX - 14, 33, 28, 9, '#3b2a3a'); R(CX - 13, 34, 26, 7, '#3b2a3a'); R(CX - 12, 35, 24, 5, '#f3dfb2')
    for x in range(CX - 9, CX + 10, 4): R(x, 36, 2, 3, '#3b2a3a')
    # icicles
    for x in range(10, 112, 7):
        ye = roof_y(x)
        L = 2 + (x * 7) % 4
        for k in range(L): P(x, ye + 1 + k, '#e6f2ff' if k < L - 1 else '#c3dcf5')
    return im

def jeongja2(W=156):
    H = 98
    im = blank(W, H); px = im.load()
    def P(x, y, c):
        if 0 <= x < W and 0 <= y < H: px[x, y] = hexc(c) if isinstance(c, str) else c
    def R(x, y, w, h, c):
        for yy in range(y, y + h):
            for xx in range(x, x + w): P(xx, yy, c)
    CX = W // 2; HW = W // 2 - 2      # roof half width
    L, Rr = 16, W - 16                # body left/right
    FY = 70                           # floor top
    # stone base (낮은 기단)
    R(L - 4, FY + 13, Rr - L + 8, 8, '#3b2a3a'); R(L - 3, FY + 14, Rr - L + 6, 6, '#b9b2c8'); R(L - 3, FY + 18, Rr - L + 6, 2, '#9a92ac')
    for x in range(L, Rr, 9): R(x, FY + 14, 1, 6, '#8a829c')
    R(L - 5, FY + 11, Rr - L + 10, 3, '#fbfaff'); R(L - 5, FY + 13, Rr - L + 10, 1, '#d8d2ee')
    for i in range(2):
        R(CX - 12 - i * 2, FY + 20 + i * 3, 24 + i * 4, 3, '#3b2a3a'); R(CX - 11 - i * 2, FY + 20 + i * 3, 22 + i * 4, 2, '#c9c3d8'); R(CX - 11 - i * 2, FY + 20 + i * 3, 22 + i * 4, 1, '#fbfaff')
    # floor
    R(L + 2, FY, Rr - L - 4, 6, '#3b2a3a'); R(L + 3, FY + 1, Rr - L - 6, 4, '#c98a52'); R(L + 3, FY + 1, Rr - L - 6, 1, '#e0aa6e')
    # short posts (짧게)
    cols = [L + 6, L + (Rr - L) // 3, Rr - (Rr - L) // 3, Rr - 6]
    for x in cols:
        R(x - 2, FY + 6, 6, 6, '#3b2a3a'); R(x - 1, FY + 6, 4, 5, '#a49cb4'); R(x - 1, FY + 6, 1, 5, '#c9c3d8')
    # back structure
    R(L + 10, 38, Rr - L - 20, 2, '#8c5530'); R(L + 10, 52, Rr - L - 20, 2, '#8c5530')
    for x in range(L + 12, Rr - 10, 6): R(x, 54, 1, 4, '#8c5530')
    for x in (L + (Rr - L) // 6 + 4, Rr - (Rr - L) // 6 - 4, CX):
        R(x - 1, 32, 4, 38, '#5a3a32'); R(x, 32, 2, 38, '#8c5530')
    R(L + 6, 28, Rr - L - 12, 5, '#6b4434')
    # front pillars
    for x in cols:
        R(x - 2, 28, 6, 43, '#3b2a3a'); R(x - 1, 28, 4, 42, '#b8743f'); R(x - 1, 28, 1, 42, '#d99a5c'); R(x + 2, 28, 1, 42, '#8c5530')
    # beam + 단청
    R(L, 24, Rr - L, 6, '#3b2a3a'); R(L + 1, 25, Rr - L - 2, 4, '#b8743f'); R(L + 1, 25, Rr - L - 2, 1, '#e0aa6e'); R(L + 1, 27, Rr - L - 2, 1, '#4a8f7a')
    for x in range(L + 4, Rr - 3, 8): R(x, 29, 3, 3, '#3b2a3a'); R(x, 29, 2, 2, '#4a8f7a')
    # railing
    R(L, 58, Rr - L, 3, '#3b2a3a'); R(L + 1, 59, Rr - L - 2, 1, '#e0aa6e'); R(L, 68, Rr - L, 2, '#3b2a3a')
    for x in range(L + 2, Rr - 1, 6): R(x, 61, 2, 7, '#3b2a3a'); R(x, 61, 1, 7, '#c98a52')
    for x in range(L + 5, Rr - 3, 12): R(x, 63, 3, 3, '#3b2a3a'); P(x + 1, 64, '#e0aa6e')
    R(L - 1, 57, Rr - L + 2, 1, '#fbfaff')
    R(CX - 10, 57, 20, 13, (0, 0, 0, 0))
    R(CX - 11, 58, 2, 12, '#3b2a3a'); R(CX + 9, 58, 2, 12, '#3b2a3a')
    # plaque
    R(CX - 14, 31, 28, 9, '#3b2a3a'); R(CX - 12, 33, 24, 5, '#f3dfb2')
    for x in range(CX - 9, CX + 10, 4): R(x, 34, 2, 3, '#3b2a3a')
    # roof
    top = 3
    def roof_y(x):
        u = (x - CX) / HW
        return int(round(26 - 12 * abs(u) ** 3.2 - 2 * u * u))
    def yt_of(x):
        u = abs(x - CX) / (HW - 2)
        return min(int(round(top + 15 * u ** 1.05)), roof_y(x) - 3)
    for x in range(1, W - 1):
        ye, yt = roof_y(x), yt_of(x)
        for y in range(yt, ye + 1): P(x, y, '#4a5070' if (x + (y // 3)) % 6 else '#3a3f5c')
        for y in range(yt + 3, ye, 4): P(x, y, '#5c6488')
        P(x, ye, '#3b2a3a'); P(x, ye - 1, '#7a82a8'); P(x, yt - 1, '#3b2a3a')
        for k in range(3):
            if yt + k <= ye - 2: P(x, yt + k, '#fbfaff' if k < 2 else '#d8d2ee')
    for s_ in (-1, 1):
        for k in range(0, HW - 2):
            x = CX + s_ * k; y = yt_of(x) + int(k * 0.22)
            if y < roof_y(x) - 1: P(x, y, '#2e3350'); P(x, y - 1, '#fbfaff')
        x = CX + s_ * HW
        for k in range(5): P(x + s_ * (1 if k > 2 else 0), roof_y(x) - k, '#3b2a3a')
    for y in range(top + 2, roof_y(CX) - 1): P(CX, y, '#2e3350')
    R(CX - 4, 2, 8, 5, '#3b2a3a'); R(CX - 3, 3, 6, 3, '#4a5070'); R(CX - 1, 0, 2, 3, '#3b2a3a'); P(CX, 0, '#d8b066'); R(CX - 4, 1, 8, 1, '#fbfaff')
    for x in range(8, W - 6, 7):
        ye = roof_y(x); Lk = 2 + (x * 7) % 4
        for k in range(Lk): P(x, ye + 1 + k, '#e6f2ff' if k < Lk - 1 else '#c3dcf5')
    return im

def purple_hunjang(tg_png):
    im = Image.open(tg_png).convert('RGBA'); px = im.load()
    M = {'becfe8': 'd6c8f0', '8ea6ca': 'aa98d0', 'dce6f6': 'ece4fc', '60789c': '806cb0',
         '93899a': 'eabd91', 'ada4b3': 'f3cfa6', '807687': 'd8a77c', '685d6f': 'c08a62', '4e4862': '6e4638'}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            k = '%02x%02x%02x' % (r, g, b)
            if a and k in M: px[x, y] = hexc(M[k], a)
    return im

# ------------------------------------------------------------------ 작은 초가집
def chogajip():
    W, H = 92, 72
    R0 = random.Random(5)
    im = blank(W, H); px = im.load()
    def P(x, y, c):
        if 0 <= x < W and 0 <= y < H: px[x, y] = hexc(c) if isinstance(c, str) else c
    def R(x, y, w, h, c):
        for yy in range(y, y + h):
            for xx in range(x, x + w): P(xx, yy, c)
    CX = W // 2
    # stone foundation
    R(10, 62, 72, 8, '#3b2a3a'); R(11, 63, 70, 6, '#b9b2c8'); R(11, 67, 70, 2, '#9a92ac')
    for x in range(14, 80, 8): R(x, 63, 1, 6, '#8a829c')
    R(9, 61, 74, 2, '#fbfaff')
    # walls
    R(14, 34, 64, 28, '#3b2a3a'); R(15, 35, 62, 27, '#e8d3a8'); R(15, 35, 62, 2, '#cdb48a')
    for x in (15, 38, 54, 75):
        R(x, 35, 3, 27, '#8c5d43'); R(x, 35, 1, 27, '#b07a55')
    R(15, 48, 62, 2, '#8c5d43')
    # door (창호지 문)
    R(41, 39, 12, 23, '#3b2a3a'); R(42, 40, 10, 21, '#fff6e0')
    for y in range(43, 61, 4): R(42, y, 10, 1, '#c9a46a')
    R(46, 40, 2, 21, '#c9a46a'); P(50, 51, '#3b2a3a')
    # window
    R(21, 39, 12, 8, '#3b2a3a'); R(22, 40, 10, 6, '#ffe7a0')
    R(26, 40, 1, 6, '#c9a46a'); R(22, 42, 10, 1, '#c9a46a')
    R(59, 39, 12, 8, '#3b2a3a'); R(60, 40, 10, 6, '#ffe7a0'); R(64, 40, 1, 6, '#c9a46a'); R(60, 42, 10, 1, '#c9a46a')
    # 툇마루
    R(16, 58, 60, 3, '#3b2a3a'); R(17, 58, 58, 2, '#c98a52')
    # thatched roof (rounded)
    for x in range(2, W - 2):
        u = (x - CX) / (CX - 2)
        top = int(round(6 + 14 * u * u))
        bot = int(round(38 - 3 * u * u))
        for y in range(top, bot + 1):
            t = (y - top) / max(1, bot - top)
            c = '#e2bd66' if t < .35 else '#cfa04a' if t < .75 else '#b88a3a'
            if (x * 3 + y * 5 + R0.randrange(3)) % 7 == 0: c = '#a77a30'
            P(x, y, c)
        P(x, top - 1, '#3b2a3a'); P(x, bot + 1, '#3b2a3a'); P(x, bot, '#8c6428')
        # snow cap
        sn = 4 - int(abs(u) * 2)
        for k in range(max(1, sn)):
            if top + k < bot - 3: P(x, top + k, '#fbfaff' if k < sn - 1 else '#d8d2ee')
    for y in range(6, 40):  # side outlines
        for x in range(1, W - 1):
            if px[x, y][3] and (not px[x - 1, y][3] or not px[x + 1, y][3]): P(x, y, '#3b2a3a')
    # rope ties on roof
    for x in (CX - 22, CX, CX + 22):
        u = (x - CX) / (CX - 2); top = int(round(6 + 14 * u * u)) + 3; bot = int(round(38 - 3 * u * u))
        for y in range(top, bot): P(x, y, '#8c6428')
    # straw fringe
    for x in range(4, W - 4, 3):
        u = (x - CX) / (CX - 2); bot = int(round(38 - 3 * u * u))
        P(x, bot + 2, '#b88a3a'); P(x, bot + 1, '#cfa04a')
    # icicles
    for x in range(6, W - 6, 6):
        u = (x - CX) / (CX - 2); bot = int(round(38 - 3 * u * u))
        for k in range(2 + x % 3): P(x, bot + 3 + k, '#e6f2ff')
    # jars beside
    for (jx, c) in ((4, '#8a5a3a'), (82, '#6b4434')):
        R(jx, 56, 8, 8, '#3b2a3a'); R(jx + 1, 57, 6, 6, c); R(jx + 1, 56, 6, 1, '#fbfaff'); P(jx + 2, 58, '#b07a55')
    return im
