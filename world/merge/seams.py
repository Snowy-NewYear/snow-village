import sys,json,numpy as np
sys.path.insert(0,'/home/claude/merge')
from layout import *
from PIL import Image
BUILT=['kite','lantern','wish','market','jeon','tteok','pond']
OB={n:json.load(open(f'/home/claude/{n}/objs.json')) for n in BUILT}
AL={}
def alpha(n,o):
    k=(n,o['name'])
    if k not in AL:
        try:AL[k]=np.array(Image.open(f"/home/claude/{n}/o_{o['name']}.png").convert('RGBA'))[...,3]>0
        except Exception:AL[k]=np.ones((o['h'],o['w']),bool)
    return AL[k]
def kind(o):
    w,h=o['w'],o['h'];nm=o['name']
    if 'plaque' in nm:return 'X'
    if (w>=190 and h<=40) or (h>=150 and w<=24):return 'C'
    if w<=130 and h<=120:
        if nm.startswith(('b_','hanok','house','pavilion','stall','stove','well','mill','bridge','mortar','tab','table')) or nm in('house','pavilion'):return 'X'
        return 'R'
    return 'X'
def cost(zones,rect):
    x0,y0,x1,y1=rect;c=0;info=[]
    for n in zones:
        if n not in OB:continue
        ox,oy=org(n)
        for o in OB[n]:
            bx0,by0=o['x']+ox,o['y']+oy
            # 교차 영역의 불투명 픽셀 수
            ix0=max(x0,bx0);iy0=max(y0,by0);ix1=min(x1,bx0+o['w']);iy1=min(y1,by0+o['h'])
            if ix1<=ix0 or iy1<=iy0:continue
            m=alpha(n,o)[iy0-by0:iy1-by0,ix0-bx0:ix1-bx0]
            if m.sum()<6:continue
            k=kind(o);c+={'X':1000,'C':6,'R':8}[k];info.append((n,o['name'],k))
    return c,info
