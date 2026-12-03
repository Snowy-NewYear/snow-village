# 연못 동쪽 가장자리: 소나무·바위로 막기 + 선착장 (월드 좌표)
PX0,PY0=org('pond')
_L=open('/home/claude/pond/objs.py').read().split('\n')
exec('\n'.join(_L[35:51]))
def dock(name,x,y):
    w,h=76,30;s=S(w,h)
    # 판자: 가로줄, 왼쪽(물쪽) 끝은 들쭉날쭉
    for yy in range(4,26):
        r=(yy-4)//5
        for xx in range(0,w):
            if xx<(3 if r%2 else 0):continue
            col=C['wd2'] if ((xx+r*7)//12)%2==0 else C['wd1']
            if (yy-4)%5==0:col=C['wd4']
            elif (yy-4)%5==1:col=C['wd1']
            elif (yy-4)%5==4:col=C['wd3']
            if (xx+r*7)%12==0:col=C['wd4']
            s.px(xx,yy,col)
    # 눈 얹힘 (가장자리 군데군데)
    for xx in range(0,w):
        if noise(xx,1,4)>.6:
            s.px(xx,4,C['sn']);s.px(xx,5,C['sn2']) if xx%2 else None
    for xx in range(20,34):s.rect(xx,10,xx+1,11,C['sn'])
    # 말뚝 (가장자리 4개)
    for px0 in(2,26,50):
        for py0 in(1,24):
            s.rect(px0,py0,px0+5,py0+7,C['wd3']);s.rect(px0,py0,px0+2,py0+7,C['wd2']);s.rect(px0+4,py0,px0+5,py0+7,C['wd4'])
            s.rect(px0,py0,px0+5,py0+2,C['sn']);s.px(px0+1,py0+2,C['sn2'])
    # 밧줄 감김 + 양동이 대신 그루터기
    s.rect(60,9,72,19,C['wd3']);s.rect(60,9,72,12,C['wd1']);s.rect(60,18,72,19,C['wd4']);s.rect(60,9,61,19,C['wd2'])
    s.rect(61,10,71,11,C['sn']);s.px(65,13,C['wd4']);s.px(67,14,C['wd4'])
    s.outline(C['wd4'])
    reg(name,s,x,y,y,None);o=OBJ[-1];o['sy']=y-1;return o
_d=dock('dock1',PX0+404,PY0+118);_d['fix']=1;PHO.append(_d)
def _pine(nm,x,y,sc,v):
    pine(nm,PX0+x,PY0+y,sc,v);o=OBJ[-1];o['sy']=o['y']+o['h']-2;PHO.append(o)
def _rock(nm,x,y):
    rock_big(nm,PX0+x,PY0+y);o=OBJ[-1];o['sy']=o['y']+o['h'];PHO.append(o)
def _rk(nm,x,y):
    rock_small(nm,PX0+x,PY0+y);o=OBJ[-1];o['sy']=o['y']+o['h'];PHO.append(o)
def _sh(nm,x,y):
    shrub(nm,PX0+x,PY0+y,34,22);o=OBJ[-1];o['sy']=o['y']+o['h'];PHO.append(o)
# A: 다리 위쪽 (북동 모서리)
_rock('er0',434,14);_rk('er1',452,4);_rk('er2',414,30)
# B: 다리~선착장 사이
_rock('er3',426,84);_sh('es0',450,94);_rk('er4',446,106)
# C: 선착장 아래
_rock('er5',418,150);_pine('ep3',372,148,.7,0);_rk('er6',410,174)
PHBLW=[[404,PY0+8,PX0+462,PY0+44],[424,PY0+84,PX0+462,PY0+117],[424,PY0+147,PX0+462,PY0+196]]
DOCKS=[[PX0+400,PY0+119,PX0+480,PY0+146]]
# ---- 맨 아래 확장 구역: 가로 눈꽃길 아래 나무 띠
import random as _rr
_rr.seed(5)
BY=BOT0
kinds=['p','h','m','p','p','h']
x=10;i=0
while x<WW-30:
    k=kinds[i%len(kinds)];nm=f'bt{i}'
    yy=BY+36+_rr.randint(0,3)
    if k=='p':
        pine(nm,x,yy,.5+_rr.random()*.06,i%2);o=OBJ[-1];o['sy']=o['y']+o['h']-2
    elif k=='h':
        plum(nm,x+4,yy+6,.55);o=OBJ[-1];o['sy']=o['y']+o['h']-1
    else:
        peony(nm,x+2,yy+34);o=OBJ[-1];o['sy']=o['y']+o['h']
    PHO.append(o);x+=34+_rr.randint(0,10);i+=1
for j,xx in enumerate(range(40,WW-40,150)):
    rock_small(f'btr{j}',xx+_rr.randint(0,50),BY+WH-WH+86+_rr.randint(-4,6) if False else BY+58);o=OBJ[-1];o['sy']=o['y']+o['h'];PHO.append(o)
# ---- 연못 윗둘레: 자연물로 눈길과 분리
exec('\n'.join(_L[63:77]))
def _top(kind,x,i):
    nm=f'tp{i}'
    if kind=='pine':
        pine(nm,PX0+x,0,.86,i%2);o=OBJ[-1];base=44
    elif kind=='plum':
        plum(nm,PX0+x,0,1.0);o=OBJ[-1];base=44
    elif kind=='lan':
        stonelan(nm,PX0+x,0);o=OBJ[-1];base=24
    elif kind=='reed':
        reeds(nm,3,PX0+x,0);o=OBJ[-1];base=22
    else:
        rock_small(nm,PX0+x,0);o=OBJ[-1];base=20
    o['y']=PY0+base-o['h'];PHO.append(o)
for i,(k,x) in enumerate([('pine',0),('plum',66),('lan',150),('lan',286),('plum',334),('pine',416)]):
    _top(k,x,i)
# ---- 다리 동쪽 끝 정리 (난간 기둥 + 돌계단 + 눈둔덕)
def bpost(name,x,y,h):
    s=S(9,h)
    s.rect(1,3,8,h,(177,112,67));s.rect(1,3,3,h,(228,180,116));s.rect(6,3,8,h,(115,61,47))
    s.rect(0,0,9,4,C['sn']);s.px(1,3,C['sn2']);s.px(4,3,C['sn2'])
    s.outline((92,48,40));reg(name,s,x,y,y+h,None);return OBJ[-1]
def bsteps(name,x,y):
    s=S(26,22)
    for k in range(3):
        x0=k*7;s.rect(x0,2+k,x0+7,20-k,C['rk2']);s.rect(x0,2+k,x0+7,4+k,C['rk1']);s.rect(x0+5,2+k,x0+7,20-k,C['rk3'])
    for xx in range(0,26):
        if noise(xx,2,5)>.5:s.px(xx,1,C['sn']);s.px(xx,20,C['sn2'])
    s.outline(C['rk3']);reg(name,s,x,y,y+22,None);return OBJ[-1]
def bmound(name,x,y,w,h,seed):
    s=S(w,h);m=s.ell(w/2,h/2,w/2-1,h/2-1);ys,xs=np.where(m)
    for yy,xx in zip(ys,xs):
        t=(yy-ys.min())/max(1,ys.max()-ys.min());s.px(xx,yy,C['sn'] if t<.6 else (C['sn2'] if (xx+yy)%2 else C['sn']))
    s.outline((214,204,230));reg(name,s,x,y,y+h,None);return OBJ[-1]
o=bsteps('bstep',PX0+457,PY0+46);o['fix']=1;o['sy']=PY0+40;PHO.append(o)
o=bpost('bpb',PX0+451,PY0+32,19);o['fix']=1;o['sy']=PY0+44;PHO.append(o)
o=bpost('bpf',PX0+451,PY0+55,22);o['fix']=1;o['sy']=PY0+84;PHO.append(o)
o=bmound('bmd1',PX0+462,PY0+36,26,12,1);o['fix']=1;o['sy']=PY0+40;PHO.append(o)
o=bmound('bmd2',PX0+462,PY0+66,28,12,2);o['fix']=1;o['sy']=PY0+72;PHO.append(o)

# ---- 연못 담 문 위 지붕
def door_roof(name,x,y):
    w,h=88,32;s=S(w,h);cx=44
    RF=[(150,164,222),(120,134,192),(96,110,170),(78,90,146),(64,74,128),(44,50,92)]
    def bot(xx):
        d=abs(xx-cx);return 26-(int(((d-26)/18.0)**2*7) if d>26 else 0)
    def top(xx):
        d=abs(xx-cx);return 8 if d<=26 else 8+int(((d-26)/18.0)**1.4*12)
    for xx in range(cx-43,cx+44):
        t0=top(xx);b0=bot(xx)
        for yy in range(t0,b0+1):
            k=xx-cx;rel=(yy-t0)/max(1,b0-t0)
            col=RF[1] if (k//3)%2==0 else RF[2]
            if rel<.16:col=RF[0]
            elif rel>.75:col=RF[3] if (k//3)%2==0 else RF[4]
            if k%3==0 and rel>.1:col=RF[4]
            s.px(xx,yy,col)
        if (xx-cx)%4==0:s.px(xx,b0,(250,244,232));s.px(xx,b0+1,(206,194,176))
        else:s.px(xx,b0,RF[5])
    for xx in range(cx-28,cx+29):s.rect(xx,5,xx+1,9,RF[5]);s.px(xx,6,RF[3])
    for sgn in(-1,1):
        ex=cx+sgn*28;s.rect(ex-(0 if sgn>0 else 2),1,ex+(3 if sgn>0 else 1),8,RF[5]);s.px(ex+sgn,0,C['gold'])
        e2=cx+sgn*42;s.px(e2,bot(e2)-1,C['gold'])
    for xx in range(cx-43,cx+44):
        t0=top(xx)-3 if abs(xx-cx)<=28 else top(xx)
        cap=3+int(1.4*math.sin(xx/3.0))+(1 if noise(xx,3,3)>.7 else 0)
        for yy in range(t0,t0+cap):s.px(xx,yy,C['sn'] if yy<t0+cap-1 or xx%2 else C['sn2'])
    s.outline((40,34,62));reg(name,s,x,y,y+h,None);o=OBJ[-1];o['fix']=1;o['sy']=PY0+248;PHO.append(o)
door_roof('droof',PX0+229-44,PY0+205-28)

# 물레방아 위 큰 소나무
pine('wpine',PX0+66,0,.72,1);o=OBJ[-1];o['y']=PY0+16-o['h'];o['x']=PX0+70;PHO.append(o)

# ---- 연못 윗담: 연못 돌 색으로 낮은 돌담 (가운데 계단 자리는 틔움)
def pond_stone_wall():
    print('rk',[C[k] for k in C if k.startswith('rk')][:6])
    cols=[C['rk0'],C['rk1'],C['rk2'],C['rk3']] if 'rk0' in C else [(160,150,178),(140,130,160),(120,112,140),(96,88,116)]
    def piece(name,x0,x1):
        w=x1-x0;h=28;s=S(w,h)
        TOPY=[min(6,max(0,int(3+3*__import__('math').sin(x/23.0)+2*__import__('math').sin(x/7.0+1)))) if True else 0 for x in range(w)]
        for x in range(w):
            for y in range(h):
                if y<TOPY[x]:continue
                y0=y-TOPY[x]
                if y0<3:c=C['sn'] if (y<2 or x%2) else C['sn2']
                else:
                    row=(y-3)//7;off=(row%2)*9;bx=(x+off)%18
                    c=cols[1]
                    if bx<2:c=cols[3]
                    elif (y-3)%7==0:c=cols[3]
                    elif (y-3)%7==1 or bx<5:c=cols[0]
                    elif (y-3)%7>=5:c=cols[2]
                s.px(x,y,c)
        for y in range(h):s.px(0,y,cols[3]);s.px(w-1,y,cols[3])
        s.outline((70,62,96))
        reg(name,s,x0,PY0+2,PY0+2+h,None);o=OBJ[-1];o['fix']=1;o['sy']=PY0+34;PHO.append(o)
        PHBLW.append([x0,PY0+8,x1,PY0+2+h])
    piece('pwl',PX0+8,PX0+452)
pond_stone_wall()
