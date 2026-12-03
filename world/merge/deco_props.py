# 눈사람(눈코입만) / 장독대 / 마을 가로등 — 월드 프롭 생성
import numpy as np, io, base64
from PIL import Image
def _pil_b64(im):
    f=io.BytesIO();im.save(f,'PNG');return 'data:image/png;base64,'+base64.b64encode(f.getvalue()).decode()
def _canvas(w,h):return np.zeros((h,w,4),np.uint8)
def _fill(a,mask,c):a[mask]=tuple(c)+(255,)
def _ellmask(w,h,cx,cy,rx,ry):
    Y,X=np.mgrid[0:h,0:w];return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def _outline(a,col):
    m=np.pad(a[:,:,3]>0,1);ol=np.zeros_like(m)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(m,dx,1),dy,0)
    ol&=~m;ol=ol[1:-1,1:-1];ol&=(a[:,:,3]==0);a[ol]=tuple(col)+(255,)
def snowman():
    w,h=24,32;a=_canvas(w,h)
    sh=_ellmask(w,h,12,29,9,2);a[sh&(a[:,:,3]==0)]=(120,100,150,70)
    B=_ellmask(w,h,12,21,9,8);H=_ellmask(w,h,12,9,7,6.5)
    for m in (B,H):
        _fill(a,m,(253,252,255))
    Y,X=np.mgrid[0:h,0:w]
    for m,cx,cy in ((B,12,21),(H,12,9)):
        sd=m&((X-cx)*.8+(Y-cy)>5);_fill(a,sd,(228,226,246))
    _outline(a,(176,180,222))
    # 눈 코 입 (장식 없음)
    K=(52,40,58)
    a[8,9]=K+(255,);a[9,9]=K+(255,);a[8,15]=K+(255,);a[9,15]=K+(255,)
    a[8,9][:3]=K;a[8,15][:3]=K
    a[11,12]=(255,150,70,255);a[11,13]=(255,150,70,255);a[12,13]=(236,112,48,255)
    for x,y in ((9,13),(10,14),(11,14),(14,14),(15,13)):a[y,x]=K+(255,)
    a[13,16]=(0,0,0,0) if False else a[13,16]
    # 볼
    a[11,8]=(255,196,206,255);a[11,16]=(255,196,206,255)
    return Image.fromarray(a),(w,h)
def jars():
    w,h=40,30;a=_canvas(w,h)
    a[_ellmask(w,h,20,27,17,2.5)&(a[:,:,3]==0)]=(120,100,150,70)
    def jar(cx,by,jw,jh,seed):
        top=by-jh
        for y in range(top,by+1):
            t=(y-top)/jh
            wd=jw/2*(0.62+0.38*np.sin(np.pi*min(1,t*1.15+.12)))
            if t<.12:wd=jw/2*.55
            for x in range(int(cx-wd),int(cx+wd)+1):
                if 0<=x<w and 0<=y<h:
                    d=(x-cx)/max(1,wd)
                    c=(178,110,72)
                    if d<-.35:c=(214,146,98)
                    elif d>.45:c=(132,78,52)
                    if t<.1:c=(224,168,116)
                    if abs(t-.28)<.04:c=(132,78,52)
                    a[y,x]=c+(255,)
        # 뚜껑 + 눈
        for x in range(cx-int(jw*.32),cx+int(jw*.32)+1):
            a[top-1,x]=(96,60,44,255);a[top-2,x]=(253,252,255,255) if x%5 else (226,224,246,255)
        for x in range(cx-int(jw*.22),cx+int(jw*.22)+1):a[top-3,x]=(253,252,255,255)
    jar(11,26,14,17,1);jar(27,26,15,19,2);jar(19,28,10,10,3);jar(34,28,8,9,4)
    _outline(a,(86,52,40))
    return Image.fromarray(a),(w,h)
def lamp():
    w,h=22,50;a=_canvas(w,h)
    a[_ellmask(w,h,11,47,7,2)&(a[:,:,3]==0)]=(120,100,150,70)
    for y in range(14,48):
        a[y,10]=(150,100,70,255);a[y,11]=(190,132,92,255);a[y,12]=(120,76,54,255)
    a[44:47,8:15]=(110,72,52,255);a[44,8:15]=(150,100,70,255)
    a[12:14,10:13]=(110,72,52,255);a[12,5:17]=(110,72,52,255);a[13,5:17]=(86,52,40,255)
    # 등 (종이등)
    for y in range(14,27):
        t=(y-14)/12.0;wd=int(3+3*np.sin(np.pi*t*.9+.2))
        for x in range(11-wd,11+wd+1):
            c=(255,150,84)
            if abs(x-11)<wd-2:c=(255,222,134)
            if abs(x-11)<=1 and 3<y-14<9:c=(255,246,200)
            a[y,x]=c+(255,)
    a[14,8:15]=(86,52,40,255);a[26,8:15]=(86,52,40,255)
    a[15,7:16]=(253,252,255,255);a[13,8:14]=(253,252,255,255)
    for x in (9,13):a[27,x]=(255,120,70,255);a[28,x]=(255,120,70,255)
    _outline(a,(100,56,44))
    return Image.fromarray(a),(w,h)
