# 궁(정전 중심) 오브젝트 — build_ph.py 에서 exec (gate_objs 뒤)
_lx,_ly=org('lantern');CX=_lx+230;HB=328
def stone_face(s,x0,y0,x1,y1,bw=16,bh=8,seed=1):
    for y in range(y0,y1):
        r=(y-y0)//bh
        for x in range(x0,x1):
            off=(r%2)*(bw//2)
            jx=(x-x0+off)%bw==0;jy=(y-y0)%bh==0
            c=C['rk1'] if (y-y0)%bh<2 else C['rk2']
            if (x-x0+off)%bw>=bw-3:c=C['rk3']
            if jx or jy:c=C['rk3']
            if noise(x,y,seed)>.93:c=C['rk1']
            s.px(x,y,c)
def snowcap(s,x0,x1,y,sd=5,th=3):
    for x in range(x0,x1):
        t=th+(1 if noise(x,sd,2)>.6 else 0)+(1 if (x//3)%2 else 0)
        for k in range(t):s.px(x,y+k,C['sn'] if k<t-1 or x%2 else C['sn2'])
def hall(name,x,y):
    w,h=268,132;s=S(w,h);cx=w//2
    RF=[(104,108,140),(72,76,106),(58,62,92),(44,48,74),(34,36,58),(22,24,40)]
    NAV=(26,26,44);BRN=(170,70,48);BRL=(204,104,66);BRD=(120,46,40);PNL=(146,54,44)
    def tiles(xx,yy,t0,b0):
        c=RF[2]
        if (xx%4)<1:c=RF[4]
        elif (xx%4)==2:c=RF[1]
        if yy<=t0+1:c=RF[0]
        if yy>=b0-2:c=RF[4]
        return c
    def slab(xa,xb,topf,botf,capfrom=None):
        for xx in range(xa,xb+1):
            t0=topf(xx);b0=botf(xx)
            for yy in range(t0,b0+1):s.px(xx,yy,tiles(xx,yy,t0,b0))
            if (xx-cx)%4==0:s.px(xx,b0+1,(250,244,232))
            s.px(xx,b0,RF[5])
    HWL=134;HWU=84;UP=9
    def up(d):
        e=d-(HWL-38);return int(UP*(e/38.0)**1.6) if e>0 else 0
    # 아래 지붕 (직선 처마, 양끝만 살짝 들림)
    def topL(xx):return 44-up(abs(xx-cx))
    def botL(xx):return 64-up(abs(xx-cx))
    slab(cx-HWL,cx+HWL,topL,botL)
    # 위 지붕 (직사각형 용마루부)
    RID=8
    slab(cx-HWU,cx+HWU,lambda xx:RID,lambda xx:46)
    for xx in range(cx-HWU,cx+HWU+1):
        s.px(xx,RID,RF[0]);s.px(xx,RID+1,RF[0])
        s.px(xx,47,(250,244,232) if (xx-cx)%4==0 else RF[5])
    # 용마루 끝 (살짝 들린 치미) + 눈
    for sgn in(-1,1):
        ex=cx+sgn*HWU
        for k in range(5):
            s.rect(ex-(0 if sgn>0 else 3)-sgn*0,RID-1-k,ex+(4 if sgn>0 else 1),RID-k,RF[5] if k<3 else RF[4])
        s.px(ex+sgn*2,RID-6,C['gold'])
    for xx in range(cx-HWU,cx+HWU+1):
        cap=3+(1 if noise(xx,3,3)>.6 else 0)
        for k in range(cap):s.px(xx,RID-cap+k,C['sn'] if k<cap-1 or xx%2 else C['sn2'])
    # 눈 : 아래 지붕 양끝/윗면
    for a_,b_ in((cx-HWL,cx-HWU-1),(cx+HWU+1,cx+HWL)):
        for xx in range(a_,b_):
            t0=topL(xx);cap=3+(2 if abs(xx-cx)>HWL-14 else 0)+(1 if noise(xx,5,3)>.6 else 0)
            for k in range(cap):s.px(xx,t0-cap+k,C['sn'] if k<cap-1 or xx%2 else C['sn2'])
    for ee in(cx-HWL,cx+HWL):
        s.px(ee,botL(ee)-1,C['gold'])
    # 단청 띠
    y0=66;L,R=cx-114,cx+115
    s.rect(L,y0,R,y0+10,C['g3'])
    for xx in range(L,R,8):
        s.rect(xx+1,y0+2,xx+4,y0+8,C['rd']);s.rect(xx+4,y0+2,xx+7,y0+8,C['gold']);s.px(xx+2,y0+3,(250,244,232))
    s.rect(L,y0,R,y0+1,C['g2']);s.rect(L,y0+9,R,y0+10,C['g4'])
    by=y0+10
    s.rect(L,by,R,by+5,BRN);s.rect(L,by,R,by+1,BRL);s.rect(L,by+4,R,by+5,BRD)
    top_b=by+5;base=h-9
    s.rect(L+2,top_b,R-2,base,PNL)
    # 칸마다 격자문
    pil=[cx-100,cx-34,cx+24,cx+90]
    bays=[(cx-100+10,cx-34),(cx-34+10,cx+24),(cx+24+10,cx+90)]
    for i,(a,b_) in enumerate(bays):
        dy0=top_b+(20 if i==1 else 4)
        s.rect(a,dy0,b_,base-3,BRD)
        s.rect(a+1,dy0+1,b_-1,base-4,C['cr'])
        for xx in range(a+1,b_-1):
            if (xx-a)%7==0:s.rect(xx,dy0+1,xx+1,base-4,(150,100,72))
        for yy in range(dy0+1,base-4):
            if (yy-dy0)%8==0:s.rect(a+1,yy,b_-1,yy+1,(150,100,72))
        s.rect((a+b_)//2,dy0,(a+b_)//2+1,base-3,BRD)
    # 현판 (비움)
    nx0,nx1=cx-26,cx+27;py0=top_b+1
    s.rect(nx0-2,py0,nx1+2,py0+17,C['gold']);s.rect(nx0,py0+2,nx1,py0+15,(32,26,40));s.rect(nx0,py0+2,nx1,py0+3,(60,48,72))
    # 기둥
    for px0 in [cx-107,cx-41,cx+17,cx+83,cx+114-7]:
        pass
    for px0 in (cx-112,cx-44,cx+14,cx+80,cx+106):
        s.rect(px0,top_b,px0+8,base,BRN);s.rect(px0,top_b,px0+2,base,BRL);s.rect(px0+6,top_b,px0+8,base,BRD)
    # 주춧돌/기단
    stone_face(s,cx-122,base,cx+123,h-1,bw=18,bh=4,seed=3)
    s.rect(cx-122,base,cx+123,base+1,C['rk1'])
    snowcap(s,cx-122,cx+123,base-1,3,2)
    s.outline(NAV)
    reg(name,s,x,y,y+h,None);o=OBJ[-1];o['sy']=y+h;o['fix']=1;return o
def platform(name,x,y):
    w,h=316,36;s=S(w,h);cx=w//2
    stone_face(s,16,6,w-16,17,bw=20,bh=8,seed=5)
    s.rect(16,0,w-16,6,C['rk1']);s.rect(16,5,w-16,6,C['rk3'])
    for xx in range(16,w-16,12):
        s.rect(xx,0,xx+3,5,C['rk2']);s.rect(xx,0,xx+1,5,C['rk1']);s.rect(xx+2,0,xx+3,5,C['rk3'])
    snowcap(s,16,w-16,0,7,2)
    s.rect(0,17,w,22,C['rk1']);s.rect(0,21,w,22,C['rk3'])
    stone_face(s,0,22,w,h-1,bw=22,bh=7,seed=8)
    snowcap(s,0,w,17,9,2)
    sw=50
    for yy in range(4,h-1,5):
        for xx in range(cx-sw//2,cx+sw//2):
            c=C['rk1'] if (yy//5)%2==0 else C['rk2']
            s.rect(xx,yy,xx+1,yy+3,c);s.rect(xx,yy+3,xx+1,yy+5,C['rk3'])
    for sx in (cx-sw//2-5,cx+sw//2):
        s.rect(sx,3,sx+5,h-1,C['rk2']);s.rect(sx,3,sx+2,h-1,C['rk1']);s.rect(sx+4,3,sx+5,h-1,C['rk3'])
        snowcap(s,sx,sx+5,2,sx,2)
    s.outline(C['rk3'])
    reg(name,s,x,y,y+h,None);o=OBJ[-1];o['sy']=y+h;o['fix']=1;return o
def wing(name,x,y):
    w,h=86,72;s=S(w,h);cx=w//2
    RF=[(150,164,222),(120,134,192),(96,110,170),(78,90,146),(64,74,128),(44,50,92)];NAV=(40,34,62)
    BRN=(170,70,48);BRL=(204,104,66);BRD=(120,46,40);PNL=(146,54,44)
    RF=[(104,108,140),(72,76,106),(58,62,92),(44,48,74),(34,36,58),(22,24,40)];NAV=(26,26,44)
    def slab(xa,xb,t,bt):
        for xx in range(xa,xb+1):
            t0=t(xx);b0=bt(xx)
            for yy in range(t0,b0+1):
                c=RF[2]
                if xx%4==0:c=RF[4]
                elif xx%4==2:c=RF[1]
                if yy<=t0+1:c=RF[0]
                if yy>=b0-2:c=RF[4]
                s.px(xx,yy,c)
            if (xx-cx)%4==0:s.px(xx,b0+1,(250,244,232))
            s.px(xx,b0,RF[5])
    def upw(d):
        e=d-30;return int(5*(e/13.0)**1.6) if e>0 else 0
    slab(cx-43,cx+43,lambda xx:20-upw(abs(xx-cx)),lambda xx:34-upw(abs(xx-cx)))
    slab(cx-27,cx+27,lambda xx:6,lambda xx:21)
    for xx in range(cx-27,cx+28):
        cap=3+(1 if noise(xx,3,3)>.6 else 0)
        for k in range(cap):s.px(xx,6-cap+k,C['sn'] if k<cap-1 or xx%2 else C['sn2'])
    for a_,b_ in((cx-43,cx-28),(cx+28,cx+43)):
        for xx in range(a_,b_):
            t0=20-upw(abs(xx-cx));cap=3+(1 if abs(xx-cx)>36 else 0)
            for k in range(cap):s.px(xx,t0-cap+k,C['sn'] if k<cap-1 or xx%2 else C['sn2'])
    # 몸체
    s.rect(cx-34,35,cx+35,37,BRN);s.rect(cx-34,35,cx+35,36,BRL)
    s.rect(cx-34,36,cx+35,h-8,PNL)
    for a in (cx-30,cx+4):
        s.rect(a,40,a+26,h-12,BRD);s.rect(a+1,41,a+25,h-13,C['cr'])
        for xx in range(a+1,a+25,6):s.rect(xx,41,xx+1,h-13,(150,100,72))
        for yy in range(41,h-13,7):s.rect(a+1,yy,a+25,yy+1,(150,100,72))
    for px0 in (cx-36,cx-4,cx+28):
        s.rect(px0,36,px0+7,h-8,BRN);s.rect(px0,36,px0+2,h-8,BRL);s.rect(px0+5,36,px0+7,h-8,BRD)
    stone_face(s,cx-38,h-9,cx+39,h-1,bw=14,bh=4,seed=4);snowcap(s,cx-38,cx+39,h-10,2,2)
    s.outline(NAV);reg(name,s,x,y,y+h,None);o=OBJ[-1];o['sy']=y+h;o['fix']=1;return o
def dmu(name,x,y):
    w,h=26,26;s=S(w,h)
    for yy,xx in zip(*np.where(s.ell(13,16,12,9))):s.px(xx,yy,(54,48,70) if xx>10 else (72,64,92))
    s.rect(1,10,25,13,(40,36,54));s.rect(1,10,25,11,(96,86,118))
    for yy,xx in zip(*np.where(s.ell(13,10,10,3))):s.px(xx,yy,C['sn'] if noise(xx,yy,1)>.25 else C['sn2'])
    s.rect(4,23,9,26,(40,36,54));s.rect(17,23,22,26,(40,36,54))
    s.outline((28,24,40));reg(name,s,x,y,y+h,[x+3,y+h-7,x+w-3,y+h]);o=OBJ[-1];o['sy']=y+h;o['fix']=1;return o

def camellia(name,x,y,sc=1.0):
    w=int(84*sc);h=int(74*sc);s=S(w,h)
    for yy in range(int(h*.45),h):
        t=(yy-h*.45)/(h*.55);cxk=int(w*.5+5*math.sin(t*3));wd=2+int(t*2)
        for xx in range(cxk-wd,cxk+wd+1):s.px(xx,yy,C['tn'] if xx>cxk else C['tr'])
    for (x0,y0,x1,y1) in((.5,.6,.2,.38),(.5,.55,.8,.34),(.5,.7,.3,.55),(.5,.68,.74,.5)):
        s.line(int(w*x0),int(h*y0),int(w*x1),int(h*y1),C['tn']);s.line(int(w*x0)+1,int(h*y0),int(w*x1)+1,int(h*y1),C['tr'])
    cl=[(.22,.34,12),(.5,.18,14),(.78,.3,12),(.34,.52,11),(.68,.5,11),(.5,.4,10)]
    RD=(206,44,62);RD2=(160,28,52);YL=(250,214,92)
    for i,(fx,fy,r) in enumerate(cl):
        r=int(r*sc);cx,cy=int(w*fx),int(h*fy)
        m=s.ell(cx,cy,r,r*.85)|s.ell(cx-r*.5,cy+2,r*.6,r*.6)|s.ell(cx+r*.5,cy+2,r*.6,r*.6)
        ys,xs=np.where(m);y0=ys.min();y1=ys.max()
        for yy,xx in zip(ys,xs):
            t=(yy-y0)/max(1,y1-y0);n=noise(xx,yy,i)
            c=C['g2'] if t<.55 else C['g3']
            if n>.80 and t<.7:c=C['g1']
            s.px(xx,yy,c)
        for k in range(max(2,int(3*sc))):          # 붉은 동백꽃
            fxp=cx+int((noise(i,k,7)-.5)*r*1.5);fyp=cy+int((noise(k,i,9)-.5)*r*1.1)
            for dy in (-1,0,1):
                for dx in (-1,0,1):
                    if abs(dx)+abs(dy)<2:s.px(fxp+dx,fyp+dy,RD if dy<1 else RD2)
            s.px(fxp,fyp,YL)
        for yy,xx in zip(ys,xs):
            t=(yy-y0)/max(1,y1-y0)
            if t<.34+.08*math.sin(xx/2.2+i):s.px(xx,yy,C['sn'] if t<.26 or (xx+yy)%2 else C['sn2'])
    s.outline(C['g3']);reg(name,s,x,y,y+h-1,[x+int(w*.5)-4,y+h-10,x+int(w*.5)+5,y+h])
def cauldron(name,x,y):
    w,h=28,22;s=S(w,h)
    for yy,xx in zip(*np.where(s.ell(14,14,13,8))):s.px(xx,yy,(52,48,66) if xx>10 else (76,70,96))
    s.rect(2,8,26,11,(40,36,54));s.rect(2,8,26,9,(110,100,130))
    for yy,xx in zip(*np.where(s.ell(14,8,11,3.5))):s.px(xx,yy,C['sn'] if noise(xx,yy,1)>.2 else C['sn2'])
    s.rect(5,19,10,22,(40,36,54));s.rect(18,19,23,22,(40,36,54))
    s.outline((28,24,40));reg(name,s,x,y,y+h,[x+3,y+h-8,x+w-3,y+h]);o=OBJ[-1];o['sy']=y+h;o['fix']=1;return o
# 정전 : 참고 이미지(눈꽃당)에서 뽑은 스프라이트 그대로
_hs=Image.open('/home/claude/merge/hall_ref.png').convert('RGBA');_hw,_hh=_hs.size
_S=S(_hw,_hh);_S.a=np.array(_hs)
BASE=360
reg('hallP',_S,CX-_hw//2,BASE-_hh,BASE,None);OBJ[-1]['sy']=BASE;OBJ[-1]['fix']=1;PHO.append(OBJ[-1])
PHBLX+=[[CX-150,BASE-50,CX+150,BASE-2]]

# 정전 아래 : 돌 단 + 석등 + 가마솥 + 양옆 건물
PLY=350
platform('platP',CX-158,PLY);PHO.append(OBJ[-1]);OBJ[-1]['sy']=PLY+36
PHBLX+=[[CX-158,PLY+14,CX+158,PLY+35]]
for _n,_dx in (('lanL',-55),('lanR',35)):
    stonelan(_n,CX+_dx,PLY-6);PHO.append(OBJ[-1]);OBJ[-1]['sy']=PLY+37;OBJ[-1]['fix']=1
for _n,_dx in (('cauL',-142),('cauR',114)):
    cauldron(_n,CX+_dx,PLY+2);PHO.append(OBJ[-1])
exec(open('/home/claude/merge/lbooth.py').read())
def tan_stone(nm):
    f=f'/home/claude/merge/ph/o_{nm}.png';a=np.array(Image.open(f).convert('RGBA'))
    for y in range(a.shape[0]):
        for x in range(a.shape[1]):
            r,g,b,al=map(int,a[y,x])
            if al==0 or min(r,g,b)>=225 or (r>230 and b<200) or b<r-40:continue
            L=(r+g+b)/3
            a[y,x]=(140,112,106,255) if L<135 else ((204,174,156,255) if L<190 else (226,200,180,255))
    Image.fromarray(a).save(f)
for _nm in ('platP','lanL','lanR'):tan_stone(_nm)
BPFEET=596;YROOF_Y=606;BPSC=0.93
exec(open('/home/claude/merge/plaza2.py').read())
# 가운데 큰 소나무 (첫 초안 그대로)
exec(open('/home/claude/merge/bigpine.py').read())
# 석단: 안으로 못 들어가게 (통로 위에서도 막힘)
PHBLW.append([CX-160,PLY+8,CX+160,PLY+37])

_tx,_ty=org('tteok');PHBLW.append([_tx,_ty+264,_tx+TW,_ty+322])

# 떡국 왼쪽 지푸라기 담장 + 담 아래 나무들
from PIL import Image as _I2
_sb=_I2.open('/home/claude/lantern/o_sheafBK.png').convert('RGBA');print('sheafBK',_sb.size)
_tx,_ty=org('tteok')
for _k,(_a,_b) in enumerate(((0,262),(330,456))):
    _c=_sb.crop((_a,0,_b,_sb.height));_ss=S(_c.width,_c.height);_ss.a=_n.array(_c)
    _fy=org('jeon')[1]+260
    reg(f'tsf{_k}',_ss,_tx+_a+2,_fy,_fy+_c.height,None);_o=OBJ[-1];_o['sy']=_fy+_c.height;_o['fix']=1;PHO.append(_o)
    PHBLW.append([_tx+_a+2,_fy+_c.height-14,_tx+_b+2,_fy+_c.height])
import random as _rr
_rr.seed(21)
for _i,_x in enumerate(range(_tx+14,_tx+TW-10,42)):
    _k=('p','m','c','p','b')[_i%5]
    addtreeF(_k,f'tw{_i}',_x+_rr.randint(-8,8),_ty+332+_rr.randint(-4,10),.66+_rr.random()*.22,_i%2,keep=False)


# ---- 세로 지푸라기 울타리 (가로형 짚단 울타리와 같은 디자인)
_sbk=_I2.open('/home/claude/lantern/o_sheafBK.png').convert('RGBA')
def _vstraw(h):
    U=_sbk.crop((4,0,28,30));im=_I2.new('RGBA',(24,h),(0,0,0,0))
    y=0
    while y<h-6:
        im.alpha_composite(U,(0,min(y,h-30)));y+=13
    return im
# 떡국 왼쪽 울타리 (입구 틈 남기고 위·아래)
_sv=_I2.open('/home/claude/lantern/o_sheafVL.png').convert('RGBA')
def _vwood(h):
    im=_I2.new('RGBA',(16,h),(0,0,0,0));P=im.load()
    DK=(115,61,47,255);MD=(177,112,67,255);LT=(218,154,89,255);SN=(246,236,239,255);SD=(214,168,80,255);ST=(236,200,112,255)
    for y in range(h):                       # 뒤로 뻗은 가로대(위에서 본 윗면) : 두 줄
        P[4,y]=DK;P[11,y]=DK
        for x in (5,6):P[x,y]=LT
        P[7,y]=DK;P[8,y]=DK
        for x in (9,10):P[x,y]=MD
    for y in range(3,h,6):                   # 가로대 결 / 눈 덮임
        P[5,y]=SN;P[6,y]=SN;P[9,y]=(236,226,230,255)
    pos=[];y=0
    while y+16<=h:pos.append(y);y+=22
    if not pos or pos[-1]+20<h:pos.append(h-16)
    for py in pos:
        for yy in range(py,py+16):           # 기둥 앞면
            for x in range(2,14):
                P[x,yy]=LT if x<6 else MD
            P[2,yy]=DK;P[13,yy]=DK;P[6,yy]=(196,132,78,255)
        for x in range(2,14):P[x,py+15]=DK;P[x,py+4]=DK
        for yy in range(py+1,py+4):          # 눈 쌓인 윗면
            for x in range(3,13):P[x,yy]=SN
        for x in range(2,14):P[x,py]=DK
        for x in (3,4,5,9,10,11,12):P[x,py+11]=SD   # 짚 묶음 띠
        for x in range(3,13):P[x,py+12]=ST;P[x,py+13]=SD
        for x in range(2,14):P[x,py+14]=DK
    return im
for _k,(_ya,_h) in enumerate(((37,50),(166,92))):
    _c=_vwood(_h);_s5=S(16,_h);_s5.a=_n.array(_c)
    reg(f'tvf{_k}',_s5,_tx+6,_ty+_ya,_ty+_ya+_h,None);_o=OBJ[-1];_o['sy']=_ty+_ya+_h;_o['fix']=1;PHO.append(_o)
    PHBLW.append([_tx+6,_ty+_ya+8,_tx+22,_ty+_ya+_h])

# 전 먹는 집 아래 담장 가운데 문 지붕
_JX,_JY=org('jeon')

# 장터 왼쪽 울타리 (입구는 가운데 비움)
_mx,_my=org('market')
_sv2=_I2.open('/home/claude/lantern/o_sheafVL.png').convert('RGBA')
for _k,(_y0,_y1) in enumerate(((50,98),)):
    _c=_vstraw(_y1-_y0);_s6=S(24,_y1-_y0);_s6.a=_n.array(_c)
    reg(f'mvf{_k}',_s6,_mx+4,_my+_y0,_my+_y1,None);_o=OBJ[-1];_o['sy']=_my+_y1;_o['fix']=1;PHO.append(_o)
    PHBLW.append([_mx+4,_my+_y0+6,_mx+18,_my+_y1])

# 허수아비 밑 밭 (전 몰래 먹기의 채소 밭)
_fw,_fh=88,30;_fs=S(_fw,_fh);_fs.a=_n.array(_I2.open('/home/claude/merge/scfield_new.png').convert('RGBA'))
_sx,_sy=org('tteok')[0]+30,org('tteok')[1]+86
reg('scfield',_fs,_sx,_sy,_sy+_fh,None);_o=OBJ[-1];_o['sy']=_sy+4;_o['fix']=1;PHO.append(_o)

# 장터 뒤(위쪽) 짚단 울타리 — 가게 뒤로 가려짐
def _hfence(nm,x0,x1,y):
    c=_sbk.crop((0,0,x1-x0,30));s=S(c.width,30);s.a=_n.array(c);reg(nm,s,x0,y,y+30,None);o=OBJ[-1];o['sy']=y+30;o['fix']=1;PHO.append(o)
    PHBLW.append([x0,y+18,x1,y+30])
_hfence('mtf0',_mx+6,_mx+454,_my+26)
PHBLW.append([934,262,960,276])
