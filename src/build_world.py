import json
import sys,os,json,math
sys.path.insert(0,'/home/claude/merge');sys.path.insert(0,'/home/claude/merge/ph');os.chdir('/home/claude/merge/ph')
import numpy as np
from PIL import Image
from layout import *
from lib import noise,vnoise,C
os.chdir('/home/claude')
G=np.zeros((WH,WW,3),np.uint8)
def put(x,y,c):
    if 0<=x<WW and 0<=y<WH:G[y,x]=c
def rect(x0,y0,x1,y1,c):
    x0=max(0,x0);y0=max(0,y0);x1=min(WW,x1);y1=min(WH,y1)
    if x1>x0 and y1>y0:G[y0:y1,x0:x1]=c
SN=C['sn'];SN2=C['sn2']
# ---- 눈 바탕
G[:]=SN
for y in range(WH):
    for x in range(WW):
        if noise(x//9,y//7,1)>.78 and (x+y)%2==0:G[y,x]=SN2
        if noise(x//6,y//5,7)>.9 and (x+y)%3==0:G[y,x]=(238,230,246)
# ---- 배경 하늘 + 동양풍 산 (위로 EXT만큼 확장)
EXT=130
HZ=TOP+6
KH=EXT+HZ+4
K=np.zeros((KH,WW,3),dtype=np.uint8)
bay=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0
stops=[(0,(118,132,200)),(.3,(150,152,210)),(.55,(204,172,216)),(.8,(247,202,204)),(1,(255,208,168))]
def skycol(f):
    for (a_,ca),(b_,cb) in zip(stops,stops[1:]):
        if f<=b_:u=(f-a_)/(b_-a_);return [ca[i]+(cb[i]-ca[i])*u for i in range(3)]
    return list(stops[-1][1])
NB=9
for y in range(KH):
    f=min(1,y/(EXT+HZ))
    for x in range(WW):
        t=f*NB;lo=int(t);fr=t-lo;lvl=lo+(1 if fr>bay[y%4,x%4] else 0)
        K[y,x]=[int(v) for v in skycol(min(1,lvl/NB))]
def kput(x,y,c):
    if 0<=x<WW and 0<=y<KH:K[y,x]=c
# 별
_r=np.random.RandomState(11)
for _ in range(110):
    sx=int(_r.randint(0,WW));sy=int(_r.randint(2,EXT+20))
    kput(sx,sy,(255,246,214))
    if _r.rand()<.25:
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):kput(sx+dx,sy+dy,(214,200,236))
def swirl_cloud(cx,cy,w,h=14,sw=2):
    # 납작한 구름 + 소용돌이 무늬
    for yy in range(-h,h//3+1):
        for xx in range(-w//2,w//2+1):
            u=(xx/(w/2.0))**2
            lump=h*(0.55+0.45*abs(math.sin(xx/(w/6.0)+cx)))*(1-u)**.6
            if -lump<=yy<=h//4*(1-u)**.3 and (xx+yy)%2>=0:
                if yy<-lump*.3:c=(255,238,238)
                elif yy<h//8:c=(252,224,226)
                else:c=(242,204,216)
                kput(cx+xx,cy+yy,c)
    for k in range(sw):
        sx=cx-w//3+int(k*w*.55);sy=cy-h//4
        for t_ in range(0,60):
            ang=t_*.28;r=1.0+t_*.14
            if r>h*.55:break
            kput(int(sx+r*math.cos(ang)),int(sy+r*math.sin(ang)*.9),(236,176,196))
def mist(y0,hh,col,al=.0):
    for y in range(y0,y0+hh):
        for x in range(WW):
            f=(y-y0)/float(hh)
            if bay[y%4,x%4]*1.0<f**.9*(1.0 if f<.5 else 1.0) and noise(x//11,y//5,3)>.18:kput(x,y,col)
def dome(cx,hw,hh,base):
    return [(x,base-hh*max(0,1-((x-cx)/float(hw))**2)**.62) for x in range(max(0,cx-hw),min(WW,cx+hw+1))]
def mount_layer(peaks,base,c_top,c_bot,c_shadow,snow,seed):
    top=[base+60]*WW
    for (cx,hw,hh) in peaks:
        for x,y in dome(cx,hw,hh,base):top[x]=min(top[x],y+1.4*math.sin(x/6.0+seed))
    for x in range(WW):
        t0=int(top[x])
        if t0>=base+60:continue
        for y in range(max(0,t0),HZ+EXT+3):
            f=min(1,(y-t0)/90.0)
            c=[c_top[i]+(c_bot[i]-c_top[i])*f for i in range(3)]
            # 오른쪽 사면 그림자
            sh=0
            for (cx,hw,hh) in peaks:
                if cx<=x<cx+hw and abs(x-cx)<hw:
                    if (x-cx)/float(hw)>0.12+0.25*((y-t0)/90.0):sh=1
            if sh:c=[c[i]*.88+c_shadow[i]*.12 for i in range(3)]
            if (x+y)%2==0 and f<.7:c=[v*.985 for v in c]
            # 능선 선
            kput(x,y,tuple(int(v) for v in c))
        kput(x,t0-1,(118,106,170))
        # 눈 덮인 봉우리
        if snow:
            cap=int(snow*(1-min(1,abs(x-min(peaks,key=lambda p:abs(p[0]-x))[0])/float(min(peaks,key=lambda p:abs(p[0]-x))[1]))**1.3)+2*math.sin(x/2.5+seed))
            for y in range(t0,t0+max(0,cap)):
                kput(x,y,(254,246,250) if (y<t0+cap-2 or (x+y)%2) else (238,222,240))
def pines(layer_top,xs,col=(54,98,104),scale=1):
    for x in xs:
        t0=int(layer_top[x]) if layer_top[x]<9999 else None
def umbrella_pine(x,y,s=1):
    # 우산 모양 소나무 (능선 위)
    th=int(10*s)
    for k in range(th):kput(x,y-k,(64,50,66))
    for (dy,w) in ((th,7),(th-4,5),(th-8,4)):
        for xx in range(-int(w*s),int(w*s)+1):
            for yy in range(-2,1):
                if abs(xx)<=w*s-abs(yy):kput(x+xx,y-dy+yy,(78,100,128) if yy>-2 else (246,240,250))
rngp=np.random.RandomState(8)
def pk(n,w0,w1,h0,h1,g0,g1,x0=-40):
    out=[];x=x0
    while x<WW+60:
        out.append((x,int(rngp.randint(w0,w1)),int(rngp.randint(h0,h1))));x+=int(rngp.randint(g0,g1))
    return out
BASEM=HZ+EXT
# 뒷산 (크고 연보라, 눈 덮임)
L1=pk(0,90,140,150,215,140,210)
mount_layer(L1,BASEM,(192,178,230),(242,204,218),(150,134,200),15,1)
# 달 (크게)
mx,my=690,EXT-38;R=38
for yy in range(-R-30,R+31):
    for xx in range(-R-30,R+31):
        d=math.hypot(xx,yy)
        if d<=R:
            c=(255,222,160) if (xx+yy)%7 else (255,200,130)
            if (xx*3+yy*5)%53==0 and d<R-6:c=(250,186,116)
            kput(mx+xx,my+yy,c)
        elif d<=R+3:kput(mx+xx,my+yy,(255,238,200))
        elif d<=R+26 and (xx+yy)%3==0 and d<R+4+22*noise(xx,yy,4):kput(mx+xx,my+yy,(255,214,196))


mist(BASEM-70,40,(250,210,216))
for (cx_,cy_,w_) in [(60,EXT-10,86),(380,EXT+4,100),(700,EXT-22,92),(1020,EXT-4,96),(1290,EXT-16,84)]:swirl_cloud(cx_,cy_,w_)
# 가운데 산 (푸른 회색)
L2=pk(0,75,115,95,150,110,170,x0=-10)
mount_layer(L2,BASEM,(146,168,212),(222,196,222),(110,122,184),11,5)
mist(BASEM-46,34,(255,212,190))
for (cx_,cy_,w_) in [(180,EXT+34,90),(520,EXT+46,104),(860,EXT+38,96),(1180,EXT+44,100)]:swirl_cloud(cx_,cy_,w_)
# 앞산 (청록, 소나무)
L3=pk(0,65,100,50,90,100,150,x0=-30)
mount_layer(L3,BASEM,(128,142,198),(204,170,202),(92,100,160),6,9)
for (cx,hw,hh) in L3:
    for dx in (-hw//3,hw//5):
        px_=cx+dx
        if 0<=px_<WW:
            yy_=BASEM-hh*max(0,1-((dx)/float(hw))**2)**.62
            umbrella_pine(px_,int(yy_)+3,.9)
mist(BASEM-22,26,(255,218,190))
for (cx_,cy_,w_) in [(90,EXT+78,110),(460,EXT+84,120),(820,EXT+76,110),(1180,EXT+82,120)]:swirl_cloud(cx_,cy_,w_,12)
pc=(90,84,150)
Gsky=K[EXT:EXT+HZ+4]
G[0:HZ+4]=Gsky
Image.fromarray(K[:EXT]).save('/home/claude/merge/sky_top.png')
def put(x,y,c):
    if 0<=x<WW and 0<=y<WH:G[y,x]=c
# 눈 언덕 능선 + 작은 소나무
for x in range(WW):
    r=int(TOP-4+5*math.sin(x/41.0)+3*math.sin(x/13.0+1))
    for y in range(r,TOP+22):
        if y>=TOP+22:break
        G[y,x]=SN if (y<r+3 or (x+y)%2) else SN2
    put(x,r-1,(222,206,236))
for x in range(14,WW,17+int(0)):
    xx=x+int(noise(x,3,5)*9);r=int(TOP-4+5*math.sin(xx/41.0)+3*math.sin(xx/13.0+1))
    for k in range(7):
        w=1+k//2
        for dx in range(-w,w+1):put(xx+dx,r-9+k,C['g3'] if dx<=0 else C['g4'])
        if k in(1,3,5):
            for dx in range(-w,w+1):
                if dx<=0:put(xx+dx,r-9+k,C['sn'])
    put(xx,r-1,C['tn'])
# ---- 구역 그라운드 붙이기
import glob
def paste(name,path):
    ox,oy=org(name);im=np.array(Image.open(path).convert('RGB'))
    h,w=im.shape[:2];G[oy:oy+h,ox:ox+w]=im
for n in('wish','market','jeon','pond'):paste(n,f'/home/claude/{n}/ground.png')
# 연못 돌담 뒤: 하늘색 얼음 무늬 안 보이게 눈으로 덮기
_px,_py=org('pond')
for _y in range(_py,_py+36):
    for _x in range(_px,_px+TW):
        _c=G[_y,_x]
        if int(_c[2])-int(_c[0])>14 or (int(_c[2])>int(_c[0]) and int(_c[0])<215):
            G[_y,_x]=G[_py-1-((_y-_py)%14),_x]
# 연날리기: 위쪽 하늘/능선 → 눈밭으로 교체
im=np.array(Image.open('/home/claude/kite/ground.png').convert('RGB'));im[0:64]=im[70:134]
ox,oy=org('kite');G[oy:oy+290,ox:ox+460]=im
# ---- 도로(placeholder)
PKA=[(244,238,250),(240,232,248)]
def brick(x0,y0,x1,y1,edge=True):
    for y in range(y0,y1):
        for x in range(x0,x1):
            c=PKA[(x//3+y//2)%2] if noise(x//5,y//4,5)>.55 else PKA[0]
            n=noise(x,y,8)
            if n>.9:c=(224,214,238)
            elif n<.05:c=(255,252,255)
            if (x+2*y)%11==0 and noise(x//3,y//3,2)>.7:c=(228,218,242)
            put(x,y,c)
    if edge:
        for x in range(x0,x1):
            for dy in(0,1,2):
                if noise(x,dy,3)>.2:put(x,y0-1-dy if dy==0 else y0-1,(214,204,230) if (x//2)%2 else (232,224,244))
                put(x,y1+dy if dy==0 else y1,(214,204,230) if (x//2)%2 else (232,224,244))
        for y in range(y0,y1):
            put(x0-1,y,(214,204,230) if (y//2)%2 else (232,224,244));put(x1,y,(214,204,230) if (y//2)%2 else (232,224,244))
ROADS=json.load(open('/home/claude/merge/roads.json'))
CRR=corridors()
SD=np.full((WH,WW),99.0)
def addrect(x0,y0,x1,y1,rad=9):
    pad=8;X0=max(0,x0-pad);X1=min(WW,x1+pad);Y0=max(0,y0-pad);Y1=min(WH,y1+pad)
    ys,xs=np.mgrid[Y0:Y1,X0:X1];cx=(x0+x1)/2.0;cy=(y0+y1)/2.0;hx=(x1-x0)/2.0-rad;hy=(y1-y0)/2.0-rad
    dx=np.abs(xs-cx)-hx;dy=np.abs(ys-cy)-hy
    d=np.hypot(np.maximum(dx,0),np.maximum(dy,0))+np.minimum(np.maximum(dx,dy),0)-rad
    d=d+1.3*np.sin(xs/5.0+ys/7.0)+0.9*np.sin(xs/2.7-ys/3.9)
    SD[Y0:Y1,X0:X1]=np.minimum(SD[Y0:Y1,X0:X1],d)
for n,x0,y0,x1,y1 in ROADS:
    ox,oy=org(n);addrect(x0,y0,x1,y1)
for c in CRR:
    x0,y0,x1,y1=c['r']
    if c['k']=='B':continue
    if c['k']=='V':addrect(x0+4,y0,x1-4,y1,4)
    else:addrect(x0,y0+4,x1,y1-4,4)
E1=(214,204,230);E2=(232,224,244)
ys,xs=np.where(SD<-1e9)   # 길 텍스쳐 제거
for y,x in zip(ys,xs):
    cur=G[y,x];icy=int(cur[2])-int(cur[0])>20
    if icy:continue
    d=SD[y,x]
    if d<-1.6:
        c=PKA[(x//3+y//2)%2] if noise(x//5,y//4,5)>.55 else PKA[0]
        n_=noise(x,y,8)
        if n_>.9:c=(224,214,238)
        elif n_<.05:c=(255,252,255)
        if (x+2*y)%11==0 and noise(x//3,y//3,2)>.7:c=(228,218,242)
        put(x,y,c)
    else:
        put(x,y,E1 if (x//2+y//2)%2 else E2)

# ---- 윷놀이 바닥 (원형 석판 제거)
ox,oy=org('plaza')
pil=np.array(Image.open('/home/claude/pilot/ground.png').convert('RGB'))
PX,PY=110,290
G[oy+PY:oy+PY+160,ox+PX:ox+PX+240]=pil
# ---- 정문 자리: 연못의 담(기와+주황 돌) 그대로 이어서 일직선

def icicles(x0,x1,wy,seed):
    import random as _ri
    _ri.seed(seed);x=x0+3
    while x<x1-3:
        if tuple(G[wy+16,x])==(145,86,60):
            L=_ri.choice((3,4,5,6,7,8,5,4));
            for k in range(L):
                put(x,wy+17+k,(238,248,255) if k<L-1 else (170,204,240))
                if k<L-3:put(x+1,wy+17+k,(190,216,246))
                if k==0:put(x-1,wy+17,(222,238,252))
        x+=_ri.randint(5,12)
ox,oy=org('gate')
WY=oy+190;WB=WY+58
WS=np.array(Image.open('/home/claude/pond/o_wall.png').convert('RGBA'))
def wallcol(c,x_world):
    sc=32+(x_world)%128
    for yy in range(58):
        px=WS[yy,sc]
        if px[3]>0:put(ox+c,WY+yy,px[:3])
for c in range(0,TW):
    if 196<=c<264:continue
    wallcol(c,ox+c)
STN=(226,172,104);STS=(196,140,84);STO=(140,92,60);CPN=(78,84,126);CPL=(112,120,168)
def pier(x0,x1):
    for y in range(WY,WB):
        for x in range(x0,x1):
            c=STN if (x-x0)<5 else (STS if x>=x1-4 else (232,180,112))
            if (y-WY)%14==13:c=STS
            put(x,y,c)
    for y in range(WY-6,WB):put(x0,y,STO);put(x1-1,y,STO)
    for x in range(x0,x1):put(x,WB-1,STO)
    for y in range(WY-12,WY+2):
        for x in range(x0-2,x1+2):
            put(x,y,CPL if y<WY-8 else (CPN if (x//2)%2 else (92,98,142)))
    for x in range(x0-2,x1+2):put(x,WY-12,(44,50,92));put(x,WY+1,(44,50,92))
    for y in range(WY-12,WY+2):put(x0-2,y,(44,50,92));put(x1+1,y,(44,50,92))
    for x in range(x0-2,x1+2):put(x,WY-13,(236,230,246) if x%2 else (250,246,252))
pier(ox+TW-14,ox+TW)
icicles(ox,ox+TW-14,WY,11)
# 가운데 문틈: 길로 채움

# ---- 떡국 아래 담: 연못/정문과 같은 담장 — 스프라이트로 만들어 에셋을 살짝 가림
tx_,ty_=org('tteok');WY=ty_+262;WB=WY+58
_G0=G.copy()
for c in range(0,TW-14):
    sc=32+(tx_+c)%128
    for yy in range(58):
        px=WS[yy,sc]
        if px[3]>0:put(tx_+c,WY+yy,px[:3])
pier(tx_+TW-14,tx_+TW)
icicles(tx_,tx_+TW-14,WY,12)
_y0=WY-14
_d=(G!=_G0).any(2)[_y0:WB,tx_:tx_+TW]
_a=np.dstack([G[_y0:WB,tx_:tx_+TW],(_d*255).astype(np.uint8)])
Image.fromarray(_a).save('/home/claude/merge/ph/o_twall.png')
json.dump(dict(x=tx_,y=_y0,w=TW,h=WB-_y0,sy=WY+16),open('/home/claude/merge/twall.json','w'))
G[:]=_G0
# ---- 통로
def stairs(x0,y0,x1,y1):
    n=max(1,(y1-y0)//9)
    for i in range(n):
        yy=y0+i*(y1-y0)//n;h=(y1-y0)//n
        for x in range(x0,x1):
            put(x,yy,(255,252,255));put(x,yy+1,(240,232,248))
            for y in range(yy+2,yy+h-2):put(x,y,(222,212,236) if (x+i)%7 else (206,196,224))
            for y in range(yy+h-2,yy+h):put(x,y,(188,176,208))
    for y in range(y0,y1):put(x0-1,y,C['wl4']);put(x1,y,C['wl4'])
# 계단 : 담장 지나는 곳
pass
# ---- 언덕(돌담) 연장: 연날리기 돌담을 풍등/궁 칸으로 이어붙임
KG=np.array(Image.open('/home/claude/kite/ground.png').convert('RGB'))
lx,ly=org('lantern')
for x in range(lx,lx+TW):
    for yy in range(213,264):
        G[ly+yy,x]=KG[yy,(x-lx)%180]


# ---- 소원빌기 언덕: 연날리기와 같은 담 높이/질감/계단
wx_,wy_=org('wish')
for yy in range(205,290):G[wy_+yy,wx_:wx_+460]=KG[yy,0:460]
mx_,my_=org('market')
for yy in range(0,54):
    for x in range(460):G[my_+yy,mx_+x]=KG[266+yy%24,x%180]
# ---- 궁 앞마당 : 박석(돌판) 포장 + 어도
ppx,ppy=org('lantern')
PV=[(214,204,222),(200,190,212),(190,178,204)]
def paving(x0,y0,x1,y1,sd):
    for y in range(y0,y1):
        r=(y-y0)//10
        for x in range(x0,x1):
            off=(r%2)*11;u=(x-x0+off)%22;v=(y-y0)%10
            c=PV[(((x-x0+off)//22)+r*3)%3 if noise((x-x0+off)//22,r,sd)>.3 else 0]
            if u==0 or v==0:c=(166,152,186)
            elif u==1 or v==1:c=(226,218,236)
            if noise(x,y,sd+1)>.9:c=(240,234,248)
            put(x,y,c)
    for x in range(x0,x1):
        put(x,y0-1,(214,204,230) if (x//2)%2 else (232,224,244));put(x,y1,(214,204,230) if (x//2)%2 else (232,224,244))
    for y in range(y0,y1):
        put(x0-1,y,(214,204,230) if (y//2)%2 else (232,224,244));put(x1,y,(214,204,230) if (y//2)%2 else (232,224,244))
# ---- 가로 통로: 위쪽 눈길 질감으로 통일 + 드문 얼음웅덩이
kx0,ky0=org('kite');jx0,jy0=org('jeon')
for yy in range(jy0,jy0+44):
    for x in range(6,454):G[yy,x]=KG[266+(yy-jy0)%24,x%180]
import random as _r
_r.seed(7)
def ice(cx,cy,rw,rh):
    for y in range(cy-rh-2,cy+rh+3):
        for x in range(cx-rw-2,cx+rw+3):
            d=((x-cx)/rw)**2+((y-cy)/rh)**2+_r.random()*.12
            if d<1.0:
                c=(226,236,252) if d<.55 else (204,218,244)
                if d<.5 and (x+y)%9==0:c=(244,249,255)
                G[y,x]=c
            elif d<1.25:G[y,x]=(184,198,228)
for cx,cy,rw,rh in((60,ky0+277,22,4),(420,ky0+279,24,4)):ice(cx,cy,rw,rh)



# ---- 광장 흙 바닥 (장터 흙 텍스처 재사용)
import math as _m2
_MG=np.array(Image.open('/home/claude/market/ground.png').convert('RGB'))
_src=_MG[70:240,20:440]
_RX0,_RX1,_RY0,_RY1=541,864,426,836
_W_,_H_=_RX1-_RX0,_RY1-_RY0
_T=np.zeros((_H_,_W_,3),np.uint8)
for _y in range(_H_):
    _r=_y%(2*_src.shape[0]);_r=_r if _r<_src.shape[0] else 2*_src.shape[0]-1-_r
    _T[_y]=_src[_r,:_W_]
for _y in range(_H_):
    for _x in range(_W_):
        _d=min(_x,_W_-1-_x,_y,_H_-1-_y)
        _j=5*_m2.sin(_x/9.0)+4*_m2.sin(_y/7.0+1)+3*_m2.sin((_x+_y)/13.0)
        if _d+_j>5:G[_RY0+_y,_RX0+_x]=_T[_y,_x]

# ---- 눈길 (사용자 표시 구역): 다져진 눈 + 바퀴자국 + 웅덩이/풀/눈더미
import random as _rs
_rs.seed(73)
_REG=[(0,352,515,416,'h'),(468,400,540,900,'v'),(0,655,500,706,'h'),(862,390,935,900,'v'),(455,826,925,898,'h'),(0,975,1380,1030,'h')]
_yy,_xx=np.mgrid[0:WH,0:WW]
_snow=(G[:,:,0]>222)&(G[:,:,1]>208)&(G[:,:,2]>222)&(G[:,:,2]-G[:,:,1]<40)
_M=np.zeros((WH,WW),bool);_AX=np.zeros((WH,WW),np.int8)
for x0,y0,x1,y1,ax in _REG:
    d=np.minimum(np.minimum(_xx-x0,x1-1-_xx),np.minimum(_yy-y0,y1-1-_yy))
    j=5*np.sin(_xx/9.0)+4*np.sin(_yy/7.0+1)+3*np.sin((_xx+_yy)/13.0)
    m=(d+j>4)&(_xx>=x0)&(_xx<x1)&(_yy>=y0)&(_yy<y1)
    _M|=m;_AX[m]=1 if ax=='h' else 2
_M&=_snow
_n1=np.zeros((WH,WW));_n2=np.zeros((WH,WW))
for y in range(0,WH):
    for x in range(0,WW):
        if _M[y,x]:
            _n1[y,x]=noise(x//5,y//4,31);_n2[y,x]=noise(x//2,y//2,47)
RUT=(240,234,248);PK1=(255,252,254);PK2=(250,244,252);HI=(255,255,255)
for y in range(WH):
    for x in range(WW):
        if not _M[y,x]:continue
        c=PK1
        if _n1[y,x]>.55:c=PK2
        if _n2[y,x]>.93 and (x+y)%2==0:c=(226,238,255)
        G[y,x]=c
def _blob(cx,cy,rw,rh,fill,rim,hi=None):
    for y in range(cy-rh-1,cy+rh+2):
        for x in range(cx-rw-1,cx+rw+2):
            if not(0<=x<WW and 0<=y<WH):continue
            d=((x-cx)/rw)**2+((y-cy)/rh)**2
            if d<1.0:
                G[y,x]=fill;
                if hi and d<.5 and y<cy:G[y,x]=hi
            elif d<1.35:G[y,x]=rim
def _ok(cx,cy,r=10):
    return all(0<=cx+a<WW and 0<=cy+b<WH and _M[cy+b,cx+a] for a in (-r,0,r) for b in (-3,0,3))
def _pts(n,minsep):
    out=[];tries=0;ys,xs=np.where(_M)
    while len(out)<n and tries<4000:
        tries+=1;i=_rs.randrange(len(xs));x,y=int(xs[i]),int(ys[i])
        if all((x-a)**2+(y-b)**2>minsep**2 for a,b in out):out.append((x,y))
    return out
_used=[]
# 귀여운 눈 무늬: 몽글 얼룩 + 반짝 십자 + 발자국 + 점
_cr=_rs.Random(5)
for cx,cy in _pts(260,13):
    if not _ok(cx,cy,6):continue
    kind=_cr.random()
    if kind<.4:   # 몽글 구름 얼룩 (연보라 그림자 + 흰 하이라이트)
        for dx,dy,r in ((-4,0,3),(0,-1,4),(4,0,3)):
            _blob(cx+dx,cy+dy,r,max(2,r-1),(252,248,255),(226,218,248))
        for dx,dy in ((-1,-3),(-5,-1),(3,-2)):put(cx+dx,cy+dy,(255,255,255))
    elif kind<.7: # 반짝 십자
        c1=(180,212,250) if _cr.random()<.55 else (250,186,212)
        for d in (-2,-1,1,2):put(cx+d,cy,c1);put(cx,cy+d,c1)
        put(cx,cy,(255,255,255))
        for dx,dy in ((-1,-1),(1,-1),(-1,1),(1,1)):put(cx+dx,cy+dy,(240,246,255))
    else:         # 동글 발자국(콩 모양 발바닥 + 발가락 4개)
        pc=(214,204,240)
        for dx in range(-2,3):
            for dy in range(0,3):
                if abs(dx)+dy<4:put(cx+dx,cy+dy,pc)
        for dx,dy in ((-3,-1),(-1,-2),(1,-2),(3,-1)):put(cx+dx,cy+dy,pc)
# 웅덩이
for cx,cy in _pts(34,34):
    if not _ok(cx,cy,9):continue
    rw=_rs.randint(7,15);rh=max(2,rw//3)
    _blob(cx,cy,rw,rh,(196,224,248),(160,192,230),(228,242,255));_blob(cx-rw//3,cy-1,max(2,rw//3),1,(228,242,255),(228,242,255))
    _used.append((cx,cy))
# 눈더미
for cx,cy in _pts(46,26):
    if not _ok(cx,cy,8) or any((cx-a)**2+(cy-b)**2<30**2 for a,b in _used):continue
    rw=_rs.randint(6,13);rh=_rs.randint(3,6)
    for y in range(cy-rh,cy+2):
        for x in range(cx-rw,cx+rw+1):
            d=((x-cx)/rw)**2+((y-cy)/(rh+1))**2
            if d<1.0 and y<=cy:
                c=(255,255,255)
                if y>cy-rh*0.45 or x>cx+rw*0.35:c=(240,236,252)
                if y>=cy-1:c=(222,218,244)
                G[y,x]=c
            elif d<1.25 and y<=cy:G[y,x]=(214,212,240)
    _used.append((cx,cy))
# 자란 풀
GR=[(96,142,92),(134,172,104),(78,120,84),(176,170,104)]
for cx,cy in _pts(46,26):
    if not _ok(cx,cy,5) or any((cx-a)**2+(cy-b)**2<18**2 for a,b in _used):continue
    for b in range(_rs.randint(3,6)):
        bx=cx+b*2-4+_rs.randint(-1,1);h=_rs.randint(4,9);col=GR[_rs.randrange(4)]
        for k in range(h):
            put(bx+(k//3)*(1 if b%2 else -1),cy-k,col)
        put(bx+((h-1)//3)*(1 if b%2 else -1),cy-h,(250,250,255))
    for x in range(cx-5,cx+6):
        if _rs.random()<.7:put(x,cy+1,(214,212,236))
    _used.append((cx,cy))

# ---- 흙 바닥: 다채롭게 (색 번짐 + 조약돌 + 납작돌 + 마른풀 + 눈 얼룩)
_dr=_rs.Random(88)
def _dirt_mask(x0,y0,x1,y1):
    m=np.zeros((WH,WW),bool)
    sub=G[y0:y1,x0:x1].astype(int)
    m[y0:y1,x0:x1]=((sub[:,:,0]-sub[:,:,2])>=14)&(sub[:,:,0]>=190)&(sub[:,:,1]>=170)&(sub[:,:,2]>=120)&((sub[:,:,0]-sub[:,:,2])<=90)
    return m
_DM=_dirt_mask(541,426,864,836)|_dirt_mask(920,362,1380,700)
PAL=[(250,234,206),(252,240,216),(248,228,198),(251,236,210),(247,230,202),(253,242,222)]
ys,xs=np.where(_DM)
for y,x in zip(ys,xs):
    o=G[y,x].astype(float);lum=o.mean()/232.0
    k=(.5+.22*math.sin(x/17.0+y/29.0)+.16*math.sin(y/13.0-x/23.0+1)+.12*math.sin((x+y)/9.0+2))%1.0;k=min(.999,max(0,k));k2=noise(x//3,y//3,92)
    i=int(k*len(PAL))%len(PAL)
    if k2>.86 and (x+y)%2==0:i=(i+1)%len(PAL)
    c=np.array(PAL[i],float)*min(1.02,max(.95,lum))
    G[y,x]=np.clip(c*.92+o*.08,0,255).astype(np.uint8)
def _dok(cx,cy,r=4):
    return all(0<=cx+a<WW and 0<=cy+b<WH and _DM[cy+b,cx+a] for a in (-r,0,r) for b in (-r,0,r))
_dp=[]
ys,xs=np.where(_DM)
def _dpts(n,sep):
    out=[];t=0
    while len(out)<n and t<6000:
        t+=1;i=_dr.randrange(len(xs));x,y=int(xs[i]),int(ys[i])
        if all((x-a)**2+(y-b)**2>sep**2 for a,b in out+_dp):out.append((x,y))
    return out
for cx,cy in _dpts(22,22):   # 납작돌 (징검돌)
    if not _dok(cx,cy,5):continue
    for k in range(_dr.randint(2,4)):
        ox=cx+_dr.randint(-9,9);oy=cy+_dr.randint(-5,5);w=_dr.randint(3,5);h=_dr.randint(2,3)
        for yy in range(-h,h+1):
            for xx in range(-w,w+1):
                d=(xx/w)**2+(yy/h)**2
                if d<=1.0:
                    c=(255,248,236) if yy<0 else (240,226,206)
                    if d>.7:c=(222,202,176)
                    put(ox+xx,oy+yy,c)
    _dp.append((cx,cy))
for cx,cy in _dpts(60,14):   # 조약돌
    if not _dok(cx,cy,3):continue
    c=_dr.choice([(232,214,186),(238,220,192),(228,212,190)])
    put(cx,cy,c);put(cx+1,cy,c);put(cx,cy-1,(255,250,240));put(cx+1,cy+1,(214,192,164))
for cx,cy in _dpts(22,22):   # 마른풀
    if not _dok(cx,cy,4):continue
    for b in range(_dr.randint(3,5)):
        bx=cx+b*2-4;h=_dr.randint(3,6);col=_dr.choice([(222,196,128),(232,208,144),(190,198,128)])
        for k in range(h):put(bx+(k//3)*(1 if b%2 else -1),cy-k,col)
for cx,cy in _dpts(28,22):   # 눈 얼룩
    if not _dok(cx,cy,5):continue
    for dx,dy,r in ((-3,0,3),(2,-1,4),(6,1,2)):
        _blob(cx+dx,cy+dy,r,max(2,r-1),(252,250,255),(232,226,244))
Image.fromarray(G).save('/home/claude/merge/world_ground.png');print(G.shape)
