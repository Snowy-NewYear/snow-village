# 연못 아래 담 앞 나무(pine0 소나무·plum0 매화) 새로 그리기
# 예전 그림은 담 위에 붙은 것처럼 보여서, 밑동에 눈 둔덕·그림자가 있는 '담 앞에 선' 나무로 다시 그림.
# 결과: pwt_pine.png, pwt_plum.png (지금 mk_world.py는 plum0만 pwt_plum.png로 바꿈. 소나무는 원래 그림 사용)
import math,os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))

def noise(x,y,s=1):
    v=math.sin(x*12.9898+y*78.233+s*37.719)*43758.5453
    return v-math.floor(v)

class S:
    def __init__(s,w,h):s.w,s.h=w,h;s.a=[[None]*w for _ in range(h)]
    def px(s,x,y,c):
        if 0<=x<s.w and 0<=y<s.h:s.a[y][x]=c
    def get(s,x,y):return s.a[y][x] if 0<=x<s.w and 0<=y<s.h else None
    def outline(s,c):
        add=[]
        for y in range(s.h):
            for x in range(s.w):
                if s.a[y][x] is None and any(s.get(x+dx,y+dy) is not None and s.get(x+dx,y+dy)!=c for dx,dy in((1,0),(-1,0),(0,1),(0,-1))):add.append((x,y))
        for x,y in add:s.a[y][x]=c
    def save(s,p):
        im=Image.new('RGBA',(s.w,s.h),(0,0,0,0))
        for y in range(s.h):
            for x in range(s.w):
                c=s.a[y][x]
                if c is not None:im.putpixel((x,y),c if len(c)==4 else c+(255,))
        im.save(p)

SN=(252,248,252);SN2=(230,226,242);SN3=(204,198,224)
SHD=(176,170,204,150)

def mound(s,cx,by,rw,rh):
    """밑동 눈 둔덕 + 옅은 그림자 (by=바닥선)"""
    for y in range(by-rh-1,by+3):
        for x in range(cx-rw-4,cx+rw+5):
            d=((x-cx)/(rw+4))**2+((y-by+1)/3.2)**2
            if d<=1 and s.get(x,y) is None:s.px(x,y,SHD)
    for y in range(by-rh,by+1):
        for x in range(cx-rw,cx+rw+1):
            d=((x-cx)/rw)**2+((y-by)/rh)**2
            if d<=1:
                t=(y-(by-rh))/rh
                c=SN if t<.45 else (SN2 if t<.85 else SN3)
                if t>=.45 and t<.85 and (x+y)%2==0 and noise(x,y)>.5:c=SN
                if x>cx+rw*.55 and t>.3:c=SN2 if t<.8 else SN3
                s.px(x,y,c)

# ---------------- 소나무 ----------------
def pine():
    W,H=68,90;s=S(W,H);cx=33
    G0=(30,62,54);G1=(46,90,70);G2=(70,122,88);G3=(108,156,106)
    # 층: (위 y, 아래 y, 아래 반폭, 가운데 밀림)
    tiers=[(2,22,12,0),(12,36,19,1),(24,50,25,-1),(37,64,30,1),(50,76,33,0)]
    layer=[[None]*W for _ in range(H)]
    for li,(t,b,hw,sh) in enumerate(tiers):
        c0=cx+sh
        def half(y):
            k=(y-t)/(b-t);return max(1,hw*(k**.85))
        # 아래 가장자리 물결(가지 끝)
        def bot(x):
            return b-int(2.2*abs(math.sin((x-c0)/3.1)))-(1 if noise(x,li)>.75 else 0)
        for y in range(t,b+1):
            hh=half(y)
            for x in range(int(c0-hh),int(c0+hh)+1):
                if y>bot(x):continue
                layer[y][x]=li
        # 색칠
        for y in range(t,b+1):
            hh=half(y)
            for x in range(int(c0-hh),int(c0+hh)+1):
                if layer[y][x]!=li:continue
                # 이 칸 위쪽 경계까지 거리(같은 층 안에서)
                yy=y;
                while yy-1>=t and layer[yy-1][x]==li:yy-=1
                dep=y-yy
                rel=(x-c0)/max(1,hh)
                if dep<2 or (dep<4 and noise(x,y,li)>.55) or (dep<5 and noise(x,1,li)>.82):
                    c=SN if (dep<1 or rel<.2) else SN2
                    if rel>.55 and dep>=1:c=SN3
                else:
                    c=G1
                    if rel<-.45:c=G2
                    if rel<-.7 and dep%3==0:c=G3
                    if rel>.45:c=G0
                    if bot(x)-y<=1:c=G0
                    elif noise(x,y,9)>.88 and rel<.3:c=G2
                s.px(x,y,c)
    # 줄기
    tx=cx-3
    for y in range(66,H-6):
        for x in range(tx,tx+7):
            if s.get(x,y) is not None and y<74:continue
            c=(132,84,56)
            if x<=tx+1:c=(170,114,72)
            elif x>=tx+5:c=(96,58,44)
            elif (y*3+x)%5==0:c=(112,70,50)
            s.px(x,y,c)
    s.outline((26,44,44))
    mound(s,cx,H-4,17,5)
    return s

# ---------------- 매화(분홍) ----------------
def plum():
    W,H=84,86;s=S(W,H)
    P0=(160,72,104);P1=(214,112,146);P2=(240,150,176);P3=(252,196,212);WB=(255,240,246)
    T0=(84,50,42);T1=(118,74,54);T2=(152,100,68);T3=(186,132,88)
    base=H-6
    # 줄기·가지: 굵기 있는 선 (x0,y0,x1,y1,굵기)
    def seg(x0,y0,x1,y1,r0,r1):
        n=int(max(abs(x1-x0),abs(y1-y0))*2)+1
        for i in range(n+1):
            k=i/n;x=x0+(x1-x0)*k;y=y0+(y1-y0)*k;r=r0+(r1-r0)*k
            for yy in range(int(y-r),int(y+r)+1):
                for xx in range(int(x-r),int(x+r)+1):
                    if (xx-x)**2+(yy-y)**2<=r*r+.3:
                        d=(xx-x)/max(.6,r)
                        c=T1
                        if d<-.35:c=T2
                        if d<-.7:c=T3
                        if d>.45:c=T0
                        s.px(xx,yy,c)
    seg(40,base-2,38,base-14,4.2,3.6)
    seg(38,base-14,44,base-28,3.6,3.0)   # 살짝 휜 줄기
    seg(44,base-28,40,base-40,3.0,2.4)
    seg(42,base-30,58,base-44,2.2,1.3)   # 오른 가지
    seg(39,base-22,24,base-36,2.2,1.2)   # 왼 가지
    seg(24,base-36,18,base-42,1.2,.8)
    seg(58,base-44,64,base-50,1.2,.8)
    # 꽃 뭉치: (cx,cy,r)
    cl=[(20,40,11),(64,36,11),(42,20,13),(29,27,11),(56,22,11),(42,40,10),(13,30,7),(71,26,7),(48,8,8)]
    cl.sort(key=lambda c:c[1])
    canopy=[[False]*W for _ in range(H)]
    for (ccx,ccy,r) in cl[::-1]:
        pass
    # 뒤(위) 뭉치부터 그리고 앞(아래) 뭉치를 위에 덮음
    for (ccx,ccy,r) in cl:
        for y in range(ccy-r,ccy+r+1):
            for x in range(ccx-r-1,ccx+r+2):
                dx=(x-ccx)/(r+.6);dy=(y-ccy)/r
                bump=.08*math.sin(math.atan2(dy,dx)*6+ccx)
                if dx*dx+dy*dy>1+bump:continue
                lx,ly=dx+.35,dy+.4
                lit=-(dx*.6+dy*.8)
                c=P1
                if lit>.35:c=P2
                if lit>.7:c=P3
                if lit<-.45:c=P0 if dx*dx+dy*dy>.55 else P1
                # 위쪽 눈 얹힘
                top=-dy
                if top>.62-.12*math.sin(x*1.3) and abs(dx)<.85:c=SN if top>.8 or noise(x,y)>.4 else SN2
                elif noise(x,y,3)>.93 and lit>-.2:c=WB   # 작은 꽃
                elif noise(x,y,5)>.95:c=P0
                s.px(x,y,c);canopy[y][x]=True
        # 뭉치 아래 테두리 진하게(겹침 구분)
        for x in range(ccx-r,ccx+r+1):
            for y in range(ccy+r,ccy-1,-1):
                if canopy[y][x] if 0<=y<H and 0<=x<W else False:
                    if s.get(x,y+1) is not None and s.get(x,y+1)[0]>150 and s.get(x,y+1) not in (SN,SN2):s.px(x,y+1,P0)
                    break
    # 떨어지는 꽃잎 몇 개
    for (x,y) in ((8,50),(74,48),(66,58),(14,60)):
        s.px(x,y,P2)
    s.outline((120,52,80))
    mound(s,40,base+2,15,4)
    return s

if __name__=='__main__':
    pine().save(os.path.join(D,'pwt_pine.png'))
    plum().save(os.path.join(D,'pwt_plum.png'))
    print('pwt ok')
