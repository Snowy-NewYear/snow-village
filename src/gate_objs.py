# 정문 오브젝트 (월드 좌표) — build_ph.py 에서 exec
GX,GY=org('gate')
WYT=188                      # 담장 윗선 (타일 로컬)
BASEY=GY+246                 # 문 기둥 바닥선(월드)
def add(o,sy=None,block='keep'):
    o=OBJ[-1] if o is None else o
    if sy is not None:o['sy']=sy
    PHO.append(o);return o
def navy_tile(s,x,top,bot,seed):
    pass
def gate_main(name,x,y):
    w,h=176,128;s=S(w,h);cx=88
    RF=[(150,164,222),(120,134,192),(96,110,170),(78,90,146),(64,74,128),(44,50,92)]
    NAV=(40,34,62)
    BRN=(170,70,48);BRL=(204,104,66);BRD=(120,46,40);PNL=(146,54,44)
    RIDGE=18;BOTMID=58
    def bot(xx):
        d=abs(xx-cx)
        return BOTMID-(int(((d-44)/40.0)**2*11) if d>44 else 0)
    def top(xx):
        d=abs(xx-cx)
        return RIDGE if d<=56 else RIDGE+int(((d-56)/28.0)**1.4*22)
    def roof():
        for xx in range(cx-84,cx+85):
            t0=top(xx);b0=bot(xx)
            for yy in range(t0,b0+1):
                k=xx-cx;rel=(yy-t0)/max(1,b0-t0)
                col=RF[1] if (k//3)%2==0 else RF[2]
                if rel<.14:col=RF[0]
                elif rel>.78:col=RF[3] if (k//3)%2==0 else RF[4]
                if k%3==0 and rel>.1:col=RF[4]
                s.px(xx,yy,col)
            if (xx-cx)%4==0:
                s.px(xx,b0,(250,244,232));s.px(xx,b0+1,(206,194,176))
            else:s.px(xx,b0,RF[5])
        # 용마루 띠
        for xx in range(cx-58,cx+59):
            s.rect(xx,RIDGE-3,xx+1,RIDGE+2,RF[5]);s.px(xx,RIDGE-2,RF[3])
        # 치미 (용마루 양끝)
        for sgn in(-1,1):
            ex=cx+sgn*58
            s.rect(ex-(0 if sgn>0 else 3),RIDGE-8,ex+(4 if sgn>0 else 1),RIDGE+3,RF[5]);s.px(ex+sgn*2,RIDGE-9,C['gold']);s.px(ex+sgn*2,RIDGE-6,C['gold'])
        # 처마 끝 금점
        for sgn in(-1,1):
            ex=cx+sgn*83;s.px(ex,bot(ex)-1,C['gold']);s.px(ex-sgn,bot(ex)-1,C['gold'])
        # 지붕 눈 : 윗면 두껍게 + 처마 끝 살짝
        for xx in range(cx-84,cx+85):
            t0=top(xx)-3 if abs(xx-cx)<=58 else top(xx)
            cap=4+int(1.6*math.sin(xx/3.0))+(1 if noise(xx,3,3)>.7 else 0)
            for yy in range(t0,t0+cap):s.px(xx,yy,C['sn'] if yy<t0+cap-1 or xx%2 else C['sn2'])
        for a,b_ in((cx-80,cx-58),(cx+58,cx+80)):
            for xx in range(a,b_):
                b0=bot(xx);s.px(xx,b0-1,C['sn']);s.px(xx,b0-2,C['sn'] if xx%2 else C['sn2'])
    # 단청 띠
    y0=53
    s.rect(cx-62,y0,cx+63,y0+9,C['g3'])
    for xx in range(cx-62,cx+63,8):
        s.rect(xx+1,y0+2,xx+4,y0+7,C['rd']);s.rect(xx+4,y0+2,xx+7,y0+7,C['gold']);s.px(xx+2,y0+3,(250,244,232))
    s.rect(cx-62,y0,cx+63,y0+1,C['g2']);s.rect(cx-62,y0+8,cx+63,y0+9,C['g4'])
    # 들보
    by=y0+9
    s.rect(cx-62,by,cx+63,by+5,BRN);s.rect(cx-62,by,cx+63,by+1,BRL);s.rect(cx-62,by+4,cx+63,by+5,BRD)
    # 몸통 : 좌우 벽체 (기둥 바깥) + 가운데 현판
    top_b=by+5;base=h-10
    for a in(cx-56,cx+32):
        s.rect(a,top_b,a+24,base,PNL);s.rect(a,top_b,a+24,top_b+1,BRL)
        for dx in(3,):
            s.rect(a+dx,top_b+5,a+dx+14,base-4,BRD);s.rect(a+dx+1,top_b+6,a+dx+13,base-5,(132,48,44))
            s.rect(a+dx+6,top_b+6,a+dx+8,base-5,BRD)
            for yy in range(top_b+12,base-8,10):
                s.px(a+dx+3,yy,C['gold']);s.px(a+dx+10,yy,C['gold'])
        s.rect(a,base-3,a+24,base,BRD)
    # 현판 틀 (비움)
    nx0,nx1=cx-30,cx+31;py0=top_b
    s.rect(nx0-2,py0,nx1+2,py0+21,(96,44,48));s.rect(nx0-2,py0,nx1+2,py0+1,BRL);s.rect(nx0-2,py0+19,nx1+2,py0+21,BRD)
    # 현판 글씨 "눈꽃마을"
    from PIL import Image as _PI,ImageDraw as _PD,ImageFont as _PF
    _f=_PF.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc',12,index=1)
    _t=_PI.new('L',(48,15),0);_PD.Draw(_t).text((0,-2),'눈꽃마을',font=_f,fill=255);_ta=np.array(_t)
    s.rect(nx0,py0+2,nx1,py0+19,(34,30,54));s.rect(nx0,py0+2,nx1,py0+3,(214,168,72));s.rect(nx0,py0+18,nx1,py0+19,(214,168,72));s.rect(nx0,py0+2,nx0+1,py0+19,(214,168,72));s.rect(nx1-1,py0+2,nx1,py0+19,(214,168,72))
    for _yy in range(14):
        for _xx in range(48):
            if _ta[_yy,_xx]>140:s.px(cx-24+_xx,py0+4+_yy,(255,226,132))
    # 안쪽 그림자 (통로 위)
    s.rect(cx-32,py0+21,cx+33,py0+25,(96,44,48))
    # 기둥 (몸통과 같은 갈색계열) + 주춧돌
    for px0 in(cx-42,cx+32):
        s.rect(px0,top_b,px0+10,base,BRN);s.rect(px0,top_b,px0+3,base,BRL);s.rect(px0+8,top_b,px0+10,base,BRD)
        s.rect(px0-2,base-1,px0+12,h-1,C['rk2']);s.rect(px0-2,base-1,px0+12,base,C['rk1']);s.rect(px0-2,h-3,px0+12,h-1,C['rk3'])
    # 홍등
    for lx in(cx-22,cx+22):
        s.rect(lx,py0+25,lx+1,py0+29,C['gold'])
        for yy,xx in zip(*np.where(s.ell(lx,py0+35,5,6))):s.px(xx,yy,(244,168,52))
        s.rect(lx-3,py0+29,lx+4,py0+31,C['gold']);s.rect(lx-3,py0+40,lx+4,py0+42,C['gold'])
        s.px(lx-2,py0+33,(255,236,150));s.px(lx-2,py0+34,(255,236,150));s.px(lx+1,py0+36,(255,214,110))
    roof()
    s.outline(NAV)
    reg(name,s,x,y,y+h,None)
    o=OBJ[-1];o['sy']=BASEY;return s
def stonelan(name,x,y):
    s=S(20,42);D=1
    def R(a,b,c,d,col):s.rect(a+D,b+D,c+D,d+D,col)
    R(2,34,16,40,C['rk2']);R(2,34,16,35,C['rk1']);R(2,38,16,40,C['rk3'])
    R(6,26,12,34,C['rk2']);R(6,26,8,34,C['rk1']);R(10,26,12,34,C['rk3'])
    R(3,12,15,26,C['rk2']);R(3,12,15,13,C['rk1']);R(13,13,15,26,C['rk3'])
    R(5,15,13,24,(110,70,50));R(6,16,12,23,C['gold']);R(7,17,11,22,(255,240,170));s.px(9+D,19+D,(255,255,230))
    R(0,8,18,13,C['rk2']);R(0,8,18,9,C['rk1']);R(0,12,18,13,C['rk3'])
    R(4,4,14,8,C['rk2']);R(6,1,12,4,C['rk2']);R(1,6,17,8,C['sn']);R(5,3,13,5,C['sn']);s.px(9+D,0+D,C['sn'])
    s.outline(C['rk3']);reg(name,s,x-1,y-1,y+41,[x+2,y+34,x+16,y+40]);OBJ[-1]['sy']=y+40
    return OBJ[-1]
def flag2(name,x,y):
    s=S(22,70)
    s.rect(9,10,12,70,C['wd3']);s.rect(9,10,10,70,C['wd2']);s.rect(11,10,12,70,C['wd4'])
    circ(s,10,7,4,C['gold'])
    s.rect(2,12,20,46,C['cr']);s.rect(2,12,20,14,(255,246,230));s.rect(2,44,20,46,(226,204,176))
    for k in range(4):s.rect(2+k*5,46,2+k*5+3,52-(k%2)*3,C['cr'])
    for _cx,_cy,_rx,_ry in ((11,35,4.6,3.6),(6,29,1.9,2.6),(9.5,25,1.9,2.7),(13.5,25,1.9,2.7),(17,29,1.9,2.6)):
        for _yy,_xx in zip(*np.where(s.ell(_cx,_cy,_rx,_ry))):s.px(_xx,_yy,C['rd'])
    s.px(10,34,(255,150,140));s.px(9,34,(255,150,140));s.px(8,28,(255,150,140));s.px(9,24,(255,150,140));s.px(13,24,(255,150,140))
    s.outline(C['ol']);reg(name,s,x,y,y+68,[x+7,y+60,x+14,y+70]);OBJ[-1]['sy']=y+70
    return OBJ[-1]
def jang(name,x,y,h,kind,seed=1):
    """장승: 모자(격자) + 얼굴 + 세로 한자. kind m=천하대장군 f=지하여장군 s=작은 장승"""
    s=S(22,h);W1=(212,178,138);WD=(184,146,104);WM=(150,112,78);WK=(112,80,56);K=(34,28,36)
    SN=(248,240,250);SNS=(204,194,228)
    # 몸통(기둥)
    s.rect(6,26,16,h-3,WD);s.rect(6,26,8,h-3,W1);s.rect(13,26,16,h-3,WM);s.rect(15,26,16,h-3,WK)
    for yy in range(30,h-6,9):s.px(9,yy,WK);s.px(12,yy+3,WK)
    # 머리 나무
    s.rect(5,9,17,27,WD);s.rect(5,9,7,27,W1);s.rect(14,9,17,27,WM)
    # 모자(격자무늬)
    s.rect(3,2,19,10,(70,56,46))
    for gx in range(3,19,3):s.rect(gx,2,gx+1,10,(122,98,74))
    for gy in range(2,10,3):s.rect(3,gy,19,gy+1,(122,98,74))
    s.rect(4,0,18,2,SN);s.rect(6,1,16,3,SN);s.px(5,2,SN);s.px(17,2,SN)
    # 양 옆 팔(귀) : 알록달록 가로대
    for k,xx in enumerate(list(range(0,4))+list(range(18,22))):
        c=((74,114,190),(250,246,236),(210,70,64))[k%3]
        s.px(xx,9,c);s.px(xx,10,c)
    # 눈썹/눈/코/입
    s.rect(6,13,10,14,K);s.rect(12,13,16,14,K)
    if kind=='m':
        s.rect(6,15,10,18,(250,246,236));s.rect(12,15,16,18,(250,246,236))
        s.rect(8,15,10,18,K);s.rect(12,15,14,18,K)
    else:
        s.rect(6,15,10,17,(250,246,236));s.rect(12,15,16,17,(250,246,236))
        s.rect(8,15,10,17,K);s.rect(12,15,14,17,K)
    s.rect(10,16,12,23,W1);s.rect(12,17,13,23,WK)
    if kind=='m':
        s.rect(7,23,15,27,(150,40,52));s.rect(7,23,15,24,(250,246,236));s.rect(8,26,14,27,(250,246,236))
        s.rect(8,27,14,32,K);s.rect(9,32,13,34,K)           # 수염
    elif kind=='f':
        s.rect(8,24,14,25,(150,40,52));s.px(7,23,K);s.px(14,23,K)
        s.rect(6,19,8,21,(224,62,62));s.rect(14,19,16,21,(224,62,62))   # 볼연지
        s.rect(10,10,12,12,(64,98,206))                                   # 이마 점
    else:
        s.rect(8,24,14,25,K)
        s.rect(6,19,8,21,(224,62,62));s.rect(14,19,16,21,(224,62,62))
    # 세로 한자
    import random as _rr
    _rr.seed(seed);y0=36 if kind=='m' else 31
    for gy in range(y0,h-10,8):
        for xx in (8,12):pass
        s.rect(9,gy,13,gy+6,K)
        for _k in range(3):
            a,b=_rr.randint(9,12),_rr.randint(gy+1,gy+4)
            s.px(a,b,WD);s.px(a+1 if a<12 else a,b,WD)
    # 눈 쌓인 바닥
    for yy,xx in zip(*np.where(s.ell(11,h-3,10,3))):s.px(xx,yy,SN if yy<h-2 else SNS)
    s.outline((72,48,38))
    reg(name,s,x,y,y+h-3,[x+6,y+h-8,x+16,y+h]);OBJ[-1]['sy']=y+h
    return OBJ[-1]

def peony(name,x,y):
    w,h=44,30;s=S(w,h)
    m=s.ell(22,20,20,9)|s.ell(10,21,10,7)|s.ell(34,21,10,7)
    ys,xs=np.where(m)
    for yy,xx in zip(ys,xs):
        t=(yy-ys.min())/max(1,ys.max()-ys.min());c=C['g2'] if t<.5 else (C['g3'] if t<.85 else C['g4'])
        if noise(xx,yy,3)>.82:c=C['g1']
        s.px(xx,yy,c)
    for i,(fx,fy,r) in enumerate(((12,12,6),(24,8,7),(34,13,6),(18,17,5),(29,18,5))):
        for yy in range(-r,r+1):
            for xx in range(-r,r+1):
                d=math.hypot(xx,yy)
                if d<=r:
                    c=C['pk1'] if d<r*.4 else (C['pk2'] if d<r*.8 else C['pk3'])
                    if (xx+yy+i)%4==0 and d>r*.4 and d<r*.8:c=C['pk1']
                    if xx<0 and yy<0 and d<r*.9 and d>r*.3:c=C['pk1']
                    s.px(fx+xx,fy+yy,c)
        s.px(fx,fy,C['gold']);s.px(fx+1,fy,C['gold']);s.px(fx,fy+1,C['or_'])
    for xx in range(6,40):
        if m[min(h-1,12),xx] and noise(xx,2,6)>.6:s.px(xx,22,C['sn'])
    return OBJ[-1]
def snowman(name,x,y,hat,big=True):
    w,h=(26,38) if big else (18,26);s=S(w,h)
    r1,r2=(9,7) if big else (6,5)
    cx=w//2
    for (cy,r) in((h-r1-1,r1),(h-2*r1-r2+1,r2)):
        for yy in range(-r,r+1):
            for xx in range(-r,r+1):
                d=math.hypot(xx,yy)
                if d<=r+.3:
                    c=(252,250,255) if (xx+yy)<r*.4 else (226,218,240)
                    s.px(cx+xx,cy+yy,c)
    hy=h-2*r1-r2*2+1
    s.px(cx-2,hy+r2-1,(40,34,50));s.px(cx+2,hy+r2-1,(40,34,50));s.px(cx,hy+r2+1,C['or_'])
    s.rect(cx-r2,hy+2*r2-3,cx+r2+1,hy+2*r2-1,hat[1])     # 목도리
    if hat[0]=='gat':
        s.rect(cx-r2-3,hy+1,cx+r2+4,hy+2,(52,44,70));s.rect(cx-r2+1,hy-4,cx+r2,hy+1,(52,44,70));s.rect(cx-r2+1,hy-1,cx+r2,hy,(120,90,60))
    else:
        s.rect(cx-r2+1,hy-3,cx+r2,hy+1,C['rd']);s.rect(cx-r2,hy,cx+r2+1,hy+1,C['rdk']);s.px(cx,hy-4,C['gold'])
    s.line(cx-r1,h-2*r1,cx-r1-5,h-2*r1-4,C['tn']);s.line(cx+r1,h-2*r1,cx+r1+5,h-2*r1-4,C['tn'])
    s.outline((120,106,150));reg(name,s,x,y,y+h-1,[x+4,y+h-8,x+w-4,y+h]);OBJ[-1]['sy']=y+h
    return OBJ[-1]
GLOW=[]
gx0=GX+230-88
gate_main('gate_main',gx0,BASEY-128);PHO.append(OBJ[-1])
PHBLX=[[GX+188,BASEY-40,GX+198,BASEY],[GX+262,BASEY-40,GX+272,BASEY]]
for nm,xx,yy,fn in(('slL',GX+156,GY+216,stonelan),('slR',GX+286,GY+216,stonelan)):
    PHO.append(fn(nm,xx,yy))
    GLOW.append([xx+9,yy+20,26])
_B=GY+190
for _nm,_cx,_hh,_dy,_k,_sd in (('jgL0',GX+101,86,2,'s',3),('jgL1',GX+126,98,1,'f',5),('jgL2',GX+112,114,0,'m',1),
                              ('jgR0',GX+330,98,1,'m',7),('jgR1',GX+304,86,2,'s',9),('jgR2',GX+318,114,0,'f',11)):
    PHO.append(jang(_nm,_cx-11,_B+_dy-_hh,_hh,_k,_sd))
def _ball(s,cx,cy,r,w_=True):
    for yy in range(-r,r+1):
        for xx in range(-r,r+1):
            if math.hypot(xx,yy)<=r+.3:
                s.px(cx+xx,cy+yy,(252,250,255) if (xx+yy)<r*.4 else (226,218,240))
def snowman_k(name,x,y,kind):
    BLK=(44,38,60);RED=(214,64,78);GLD=(236,190,84)
    if kind=='gat':
        w,h,r1,r2=44,60,14,11
    else:
        w,h,r1,r2=30,42,10,8
    s=S(w,h);cx=w//2
    cy1=h-r1-1;cy2=h-2*r1-r2+1;hy=cy2-r2
    _ball(s,cx,cy1,r1);_ball(s,cx,cy2,r2)
    # 눈코입
    ey=cy2-1
    s.px(cx-3,ey,(40,34,50));s.px(cx+3,ey,(40,34,50));s.px(cx-3,ey+1,(40,34,50));s.px(cx+3,ey+1,(40,34,50))
    s.px(cx,cy2+2,C['or_']);s.px(cx+1,cy2+2,C['or_']);s.px(cx-1,cy2+4,(40,34,50));s.px(cx,cy2+5,(40,34,50));s.px(cx+1,cy2+5,(40,34,50));s.px(cx+2,cy2+4,(40,34,50))
    s.px(cx-5,cy2+2,(255,190,200));s.px(cx+5,cy2+2,(255,190,200))
    # 팔
    s.line(cx-r1,cy1-r1//2,cx-r1-7,cy1-r1//2-6,C['tn']);s.line(cx+r1,cy1-r1//2,cx+r1+7,cy1-r1//2-6,C['tn'])
    if kind=='gat':
        # 갓: 넓은 챙 + 높은 대우 + 갓끈
        s.rect(cx-r2-5,hy+2,cx+r2+6,hy+4,BLK)
        s.rect(cx-r2-3,hy+1,cx+r2+4,hy+2,(78,66,100))
        s.rect(cx-6,hy-7,cx+7,hy+2,BLK);s.rect(cx-5,hy-8,cx+6,hy-7,BLK);s.rect(cx-6,hy-1,cx+7,hy,(96,80,60))
        s.line(cx-r2-2,hy+4,cx-5,cy2+r2-2,RED);s.line(cx+r2+3,hy+4,cx+5,cy2+r2-2,RED)
        # 동정 + 고름 + 대님 (한복)
        ny=cy2+r2-1
        s.rect(cx-6,ny,cx+7,ny+2,(250,246,240));s.line(cx-6,ny,cx,ny+6,(236,230,236));s.line(cx+6,ny,cx,ny+6,(236,230,236))
        s.rect(cx-4,ny+2,cx+5,ny+4,(88,150,232))      # 저고리 깃 (청색)
        s.px(cx,ny+3,RED);s.px(cx+1,ny+3,RED);s.line(cx,ny+4,cx-2,ny+12,RED);s.line(cx+1,ny+4,cx+3,ny+11,(238,198,90))
        s.rect(cx-r1+3,cy1-1,cx+r1-2,cy1+1,(88,150,232))   # 허리띠
        s.rect(cx-r1+3,cy1+1,cx+r1-2,cy1+2,GLD)
    else:
        # 복건 + 색동 고름
        s.rect(cx-r2+1,hy-1,cx+r2,hy+5,BLK);s.rect(cx-r2+3,hy-3,cx+r2-2,hy-1,BLK);s.px(cx,hy-4,BLK);s.px(cx-1,hy-4,BLK)
        s.rect(cx-r2,hy+3,cx-r2+2,hy+10,BLK);s.rect(cx+r2-1,hy+3,cx+r2+1,hy+10,BLK)
        s.rect(cx-r2+1,hy+5,cx+r2,hy+6,(112,92,60))
        ny=cy2+r2-1
        s.rect(cx-5,ny,cx+6,ny+2,(250,246,240));s.rect(cx-3,ny+2,cx+4,ny+3,(238,120,150))
        s.px(cx-1,ny+4,RED);s.px(cx,ny+4,(238,198,90));s.px(cx+1,ny+4,(96,190,130));s.px(cx+2,ny+4,(88,150,232))
        s.line(cx,ny+4,cx-2,ny+9,RED);s.line(cx+1,ny+4,cx+3,ny+8,(96,190,130))
        s.rect(cx-r1+2,cy1,cx+r1-1,cy1+1,(238,120,150))
    s.outline((120,106,150))
    reg(name,s,x,y,y+h-1,[x+7,y+h-8,x+w-7,y+h]);OBJ[-1]['sy']=y+h
    return OBJ[-1]
PHO.append(snowman_k('sm1',GX+346,GY+128-4,'gat'));PHO.append(snowman_k('sm2',GX+394,GY+142-12,'bok'))
def quest_snowman(name,x,y):
    w,h=56,78;s=S(w,h);cx=w//2
    r1,r2=21,19;cy1=h-r1-1;cy2=cy1-r1-r2+8
    K=(40,34,50)
    _ball(s,cx,cy1,r1);_ball(s,cx,cy2,r2)
    # 짧고 통통한 나뭇가지 팔
    s.line(cx-r1+1,cy1-6,cx-r1-8,cy1-13,C['tn']);s.line(cx-r1-8,cy1-13,cx-r1-11,cy1-17,C['tn']);s.line(cx-r1-8,cy1-13,cx-r1-12,cy1-12,C['tn'])
    s.line(cx+r1-1,cy1-6,cx+r1+8,cy1-13,C['tn']);s.line(cx+r1+8,cy1-13,cx+r1+11,cy1-17,C['tn']);s.line(cx+r1+8,cy1-13,cx+r1+12,cy1-12,C['tn'])
    # 얼굴 (둥글고 큰 눈, 볼터치)
    ey=cy2-2
    for ex in (cx-7,cx+5):
        for _yy in range(ey,ey+4):
            for _xx in range(ex,ex+3):s.px(_xx,_yy,K)
        s.px(ex,ey,(255,255,255))
    s.rect(cx-1,cy2+3,cx+3,cy2+6,C['or_']);s.px(cx+3,cy2+4,(238,120,60));s.px(cx+4,cy2+4,(238,120,60))
    for dx,dy in ((-4,8),(-3,9),(-2,9),(-1,9),(0,9),(1,9),(2,9),(3,8)):s.px(cx+dx,cy2+dy,K)
    s.rect(cx-14,cy2+2,cx-7,cy2+7,(255,170,190));s.rect(cx+8,cy2+2,cx+15,cy2+7,(255,170,190));s.rect(cx-13,cy2+3,cx-10,cy2+4,(255,200,212));s.rect(cx+12,cy2+3,cx+14,cy2+4,(255,200,212))
    # 배 단추
    for by_ in (cy1-6,cy1,cy1+6):s.rect(cx-1,by_,cx+2,by_+3,K)
    s.outline((120,106,150))
    from PIL import Image as _I
    _w2,_h2=round(w*1.04),round(h*0.93);_im=_I.fromarray(s.a).resize((_w2,_h2),_I.NEAREST)
    s=S(_w2,_h2);s.a=np.array(_im);ox=(w-_w2)//2;y=y+(h-_h2);x=x+ox;w,h=_w2,_h2
    reg(name,s,x,y,y+h-1,[x+12,y+h-9,x+w-12,y+h]);OBJ[-1]['sy']=y+h
    return OBJ[-1]
QSX,QSY=540,156
PHO.append(quest_snowman('qsm',QSX-28,QSY-74))
# 담 밑 나무 : 소나무 / 매화 / 모란
import random as _r
_r.seed(11)
def lineup(side):
    xs=[-6,34,70,102] if side=='L' else [300,344,390,426]
    kinds=['p','h','m','p'] if side=='L' else ['h','p','m','h']
    for i,(x,k) in enumerate(zip(xs,kinds)):
        nm=f'gt{side}{i}'
        if k=='p':
            pine(nm,GX+x,GY+200+(i%2)*4,.58+.04*(i%2),i%2);o=OBJ[-1]
        elif k=='m':
            plum(nm,GX+x+4,GY+204,.6);o=OBJ[-1]
        else:
            peony(nm,GX+x+2,GY+218);o=OBJ[-1]
        o['sy']=o['y']+o['h']-1;PHO.append(o)
lineup('L');lineup('R')
for nm,xx,yy in(('gsh1',GX+168,GY+246),('gsh2',GX+262,GY+248)):
    shrub(nm,xx,yy,30,20);o=OBJ[-1];o['sy']=o['y']+o['h'];PHO.append(o)
