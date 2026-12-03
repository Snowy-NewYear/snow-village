from PIL import Image
import numpy as np
O=(96,58,56);WH=(252,242,230);OR=(236,162,86);BK=(52,42,56);PK=(255,176,176);NS=(232,126,140);EY=(40,30,40)
HK=(34,30,44);HL=(74,68,92);M1=(196,232,214);M2=(222,246,232);M3=(150,202,178);TI=(108,160,140)
Y,X=np.mgrid[0:32,0:32]
def ell(cx,cy,rx,ry):return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def rect(x0,y0,x1,y1):
    m=np.zeros((32,32),bool);m[y0:y1+1,x0:x1+1]=True;return m
def frame(i):
    bob=[0,1,0,0][i];wave=(i==2)
    col=np.zeros((32,32,4),np.uint8);allm=np.zeros((32,32),bool)
    def P(mask,c):
        col[mask]=c+(255,);allm[mask]=True
    # 발
    P(rect(11,30,14,31)&~(Y<30),(110,70,60));P(rect(17,30,20,31),(110,70,60))
    # 몸 (도포)
    body=(Y>=21+bob)&(Y<=29)&(abs(X-15.5)<=(5.2+(Y-21-bob)*.38))
    P(body,M1);P(body&(X>=16)&(X<=19),M2);P(body&(X<=11),M3)
    # 옷깃 (V)
    for k in range(5):
        col[21+bob+k,14+k//2]=WH+(255,);col[21+bob+k,17-k//2]=WH+(255,)
    col[24+bob,12:20]=TI+(255,);col[25+bob,15:17]=TI+(255,)
    # 소매
    sl=ell(7,25+bob,3.4,4.2);P(sl,M1);P(sl&(X<=6),M3)
    if wave:
        sr=ell(25,18,3.2,4.6);P(sr,M1);P(sr&(X>=26),M3);P(ell(26,13,1.6,1.6),PK)
    else:
        sr=ell(24,25+bob,3.4,4.2);P(sr,M1);P(sr&(X>=25),M3);P(ell(24,29+bob,1.5,1.2),PK)
    P(ell(7,29+bob,1.5,1.2),PK)
    # 머리
    head=ell(15.5,15+bob,8.6,6.4)
    P(head,WH);P(head&(X<=13)&(Y<=15+bob),OR);P(head&(X>=21)&(Y>=14+bob),BK);P(head&(X<=11)&(Y>=17+bob),OR)
    P(ell(8,13+bob,2.6,3.2),OR);P(ell(23,13+bob,2.6,3.2),BK)
    # 얼굴
    for x,y in ((12,15),(13,15),(12,16),(13,16)):col[y+bob,x]=EY+(255,)
    for x,y in ((18,15),(19,15),(18,16),(19,16)):col[y+bob,x]=EY+(255,)
    col[15+bob,12]=(255,255,255,255);col[15+bob,18]=(255,255,255,255)
    col[18+bob,15:17]=NS+(255,);col[19+bob,14]=(150,80,80,255);col[19+bob,17]=(150,80,80,255);col[19+bob,15:17]=(150,80,80,255)
    for x in (10,11):col[18+bob,x]=PK+(255,)
    for x in (20,21):col[18+bob,x]=PK+(255,)
    # 유건 (검은 사모형)
    hat=rect(10,5+bob,21,10+bob)|rect(9,10+bob,22,11+bob)
    peaks=rect(11,3+bob,14,4+bob)|rect(17,3+bob,20,4+bob)
    hm=hat|peaks
    P(hm,HK)
    for x in range(11,21,2):col[6+bob,x]=HL+(255,)
    for x in range(10,22,2):col[8+bob,x]=HL+(255,)
    # 외곽선
    ol=np.zeros_like(allm)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(allm,dx,1),dy,0)
    ol&=~allm;col[ol]=O+(255,)
    return Image.fromarray(col)
sheet=Image.new('RGBA',(128,32))
for i in range(4):sheet.paste(frame(i),(i*32,0))
sheet.save('/home/claude/merge/ref_gp.png')
bg=Image.new('RGBA',(128*6,32*6),(240,220,170,255));bg.alpha_composite(sheet.resize((768,192),Image.NEAREST));bg.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/ref_prev.png')
