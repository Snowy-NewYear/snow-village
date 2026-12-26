"""지도 그림 2차 손질 (2026-12-26): mapart.build() 결과 위에
 - 위 가운데 칸: 눈꽃당 → 눈 쌓인 언덕(마을 눈사람 + 지도 소나무·매화 + 뒤쪽 산)
 - 가운데 칸: 눈꽃당(작게) + 당산나무 + 정자
 - 이름표 말풍선 9개의 바탕을 모두 같은 가로 크기로 (글자는 화면에서 얹음: tpl_world.html·apply.py의 이름표 목록과 같은 자리)
지도 그림은 도트 1칸 = 3px."""
import os, random
import numpy as np
from PIL import Image, ImageDraw
import art

H = os.path.dirname(os.path.abspath(__file__))
PH = os.path.join(H, '..', '..', 'ph')
SNOW = (243, 240, 250); WH = (255, 255, 255); DOT = (217, 214, 238)
LABEL_CX = (212, 632, 1052); LABEL_Y = (6, 330, 654); LABEL_HALF = 124; LABEL_H = 63   # 이름표 바탕 자리(가로 248 통일)


def cut(im, stop):
    """그림 조각을 도트 단위로 줄이고, 가장자리에서 번져 들어가 배경을 투명하게. stop(색)=테두리면 멈춤"""
    a = np.asarray(im.convert('RGB'))[1::3, 1::3]
    im = Image.fromarray(a.copy()).convert('RGBA'); q = im.load(); w, h = im.size
    st = [(x, y) for x in range(w) for y in (0, h-1)] + [(x, y) for y in range(h) for x in (0, w-1)]; seen = set()
    while st:
        p = st.pop()
        if p in seen or not (0 <= p[0] < w and 0 <= p[1] < h) or stop(q[p][:3]): continue
        seen.add(p); x, y = p; st += [(x+1, y), (x-1, y), (x, y+1), (x, y-1)]
    for p in seen: q[p] = (0, 0, 0, 0)
    return im


def biggest(im):
    """따로 떨어진 조각(옆 덤불 등)은 버리고 가장 큰 덩어리만"""
    import cv2
    a = np.asarray(im).copy(); n, l, st, _ = cv2.connectedComponentsWithStats((a[..., 3] > 0).astype(np.uint8), connectivity=4)
    a[l != 1 + st[1:, 4].argmax()] = 0
    return Image.fromarray(a)


def up(im, k): return im.resize((im.width*k, im.height*k), Image.NEAREST)


def stand(M, im, x, by): M.paste(im, (x - im.width//2, by - im.height), im)


def hill(M, O, hall):
    """위 가운데 칸"""
    X0, Y0, X1, Y1 = 474, 87, 798, 306
    T = Image.fromarray(np.asarray(M)[Y0:Y1, X0:X1][1::3, 1::3].copy()); W, HH = T.size
    px = T.load(); dr = ImageDraw.Draw(T); cx = (632 - X0)//3
    ha = np.asarray(hall)[..., 3] > 0
    for y in range(HH):                 # 건물과 받침만 지우고 원래 배경(산·나무)은 그대로
        for x in range(W):
            X, Y = X0 + x*3, Y0 + y*3; i, j = (Y-99)//3, (X-510)//3
            if ((X-632)/160)**2 + ((Y-270)/38)**2 < 1.14 or (0 <= i < ha.shape[0] and 0 <= j < ha.shape[1] and ha[i, j]): px[x, y] = SNOW
    MO, MF, MD, MW = (141, 134, 176), (188, 181, 218), (171, 163, 205), (253, 250, 255)   # 지도에 있던 산과 같은 색
    base = (204 - Y0)//3
    for c, h in ((cx-32, 20), (cx+33, 20), (cx-13, 30), (cx+13, 26)):
        for y in range(base-h, base+1):
            d = y - (base-h); hw = int(d*.95 + 1.4)
            for x in range(c-hw, c+hw+1):
                if not (0 <= x < W and 0 <= y < HH) or (sum(px[x, y]) < 560 and px[x, y] not in (MO, MF, MD)): continue
                cap = h*.36 + [0, 2, 3, 1, -1, 1, 3, 2][(x-c) % 8]
                px[x, y] = MO if abs(x-c) >= hw else MW if d < cap else MD if x > c + hw*.25 else MF
    r = random.Random(2)
    for _ in range(16):
        x, y = r.randrange(12, W-14), r.randrange(8, HH-4); n = r.randint(1, 2) if px[x, y] == SNOW and y < 54 else 0
        if n: dr.line((x, y, x+n, y), fill=r.choice([WH, DOT]))
    dr.ellipse((cx-50, 57, cx+54, 71), fill=(224, 220, 240), outline=(195, 190, 224))
    M.paste(up(T, 3), (X0, Y0))
    pine = cut(O.crop((396, 867, 462, 948)), lambda c: sum(c) < 420); pine = up(pine.crop(pine.getbbox()), 3)
    plum = cut(O.crop((40, 660, 130, 768)), lambda c: c[0]-c[1] > 40 and sum(c) < 380); plum = up(plum.crop(plum.getbbox()), 3)
    for x, by in ((646, 276), (744, 276), (790, 282)): stand(M, pine, x, by)
    stand(M, plum, 696, 290)
    stand(M, up(Image.open(os.path.join(PH, 'o_qsm.png')).convert('RGBA'), 2), 558, 290)   # 마을에 서 있는 눈사람


def center(M, hall):
    """가운데 칸"""
    c = ImageDraw.Draw(M); sn = (244, 240, 250); tail = M.crop((620, 390, 644, 409))
    for y in range(395, 413):           # 옛 풍등 불빛 자국 지우기(말풍선 꼬리는 남김)
        for x in range(575, 695):
            a = M.getpixel((x, y))
            if (a[0] > 225 and a[0]-a[2] > 4 and not 618 <= x <= 646) or (y >= 400 and 618 <= x < 647 and 205 < a[2] < 232 and abs(a[0]-0xf0) < 8 and abs(x-632) > (411-y)+3): M.putpixel((x, y), sn)
    E = Image.new('L', M.size, 0); e = ImageDraw.Draw(E)
    e.polygon([(553, 410), (735, 410), (775, 470), (775, 560), (480, 560), (480, 470), (498, 440), (553, 436)], fill=255); e.ellipse((490, 540, 776, 632), fill=255)
    M.paste(Image.new('RGB', M.size, sn), (0, 0), E)
    r = random.Random(4)
    for _ in range(16):
        x = 486 + 3*r.randrange(95); y = 414 + 3*r.randrange(68)
        if E.getpixel((x, y)): c.rectangle((x, y, x + 3*r.randint(1, 3) - 1, y+2), fill=r.choice([WH, DOT]))
    M.paste(tail, (620, 390)); c.ellipse((474, 548, 792, 620), fill=(222, 212, 222))
    tree, _ = art.dangsan_big(1.0); pav = art.jeongja2(118); h2 = up(hall.crop(hall.getbbox()), 2)
    B = M.convert('RGBA')
    B.alpha_composite(h2, (670 - h2.width//2, 407)); B.alpha_composite(pav, (678, 604 - pav.height)); B.alpha_composite(tree, (462, 448))
    M.paste(B.convert('RGB'))


def labels(M, O):
    """이름표 바탕: 크기가 제각각이던 옛 바탕을 지우고 같은 크기로"""
    old = (((77, 347), (534, 730), (929, 1175)), ((42, 383), (557, 708), (977, 1128)), ((137, 287), (534, 730), (893, 1212)))
    c = ImageDraw.Draw(M); g = np.asarray(M).copy()
    snowy = lambda v: v[2] > 215 and v[2] >= v[1] and sum(int(i) for i in v) > 640
    for r, y in enumerate(LABEL_Y):
        for k, cx in enumerate(LABEL_CX):
            a, b = old[r][k]; L, R = cx - LABEL_HALF, cx + LABEL_HALF
            for x0, x1, sx in ((a, L, a-3), (R, b, b+3)):      # 새 바탕보다 넓던 부분은 옆 눈밭 색으로
                if x0 >= x1: continue
                rows = range(y-3, y+72, 3); ok = [tuple(int(v) for v in g[yy+1, sx]) for yy in rows if snowy(g[yy+1, sx]) and tuple(g[yy+1, sx]) != (253, 250, 255)]
                last = ok[0] if ok else (234, 230, 245)
                for yy in rows:
                    v = tuple(int(i) for i in g[yy+1, sx])
                    if v in ok: last = v
                    c.rectangle((x0, yy, x1, yy+2), fill=last)
    bush = cut(O.crop((444, 306, 510, 351)), lambda v: sum(v) < 330); bush = up(bush.crop(bush.getbbox()), 3)
    M.paste(bush, (850, 654), bush)                              # 옛 떡국 이름표에 잘려 있던 덤불
    for r, y in enumerate(LABEL_Y):
        for cx in LABEL_CX: c.rounded_rectangle((cx - LABEL_HALF, y, cx + LABEL_HALF, y + LABEL_H), 6, fill=(255, 246, 228), outline=(138, 74, 42), width=3)


def build(M, O):
    M = M.convert('RGB').copy(); O = O.convert('RGB')
    hall = biggest(cut(O.crop((510, 99, 756, 285)), lambda c: sum(c) < 330))
    hill(M, O, hall); center(M, hall); labels(M, O)
    return M


if __name__ == '__main__':
    build(Image.open(os.path.join(H, '..', 'mapin.png')), Image.open(os.path.join(H, 'mapin_orig.png'))).save('/tmp/map/new.png')
