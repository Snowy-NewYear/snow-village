from PIL import Image
import numpy as np
O=(110,62,46);C=(250,232,200);P=(232,158,78);PD=(204,126,58);Bn=(150,98,62);W=(255,248,236);PK=(255,172,170);NS=(236,128,142);EY=(58,38,44);HK=(36,30,44);HL=(92,84,108)
def ell(cx,cy,rx,ry):
    Y,X=np.mgrid[0:32,0:32];return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def frame(i):
    bob=[0,-1,0,-1][i];ff=[0,2,0,-2][i];arm=[0,1,0,-1][i]
    col=np.zeros((32,32,4),np.uint8);m=np.zeros((32,32),bool)
    Y,X=np.mgrid[0:32,0:32]
    def paint(mask,c):col[mask]=c+(255,)
    # 두 발
    for fx in (15+ff,9-ff):
        fm=np.zeros((32,32),bool);fm[29:32,fx:fx+5]=True;fm&=ell(fx+2,29.5,2.8,1.9) if False else fm;paint(fm,PK);m|=fm
    body=ell(14,26+bob,6.4,4.6);head=ell(15.5,16.5+bob,10.5,7.6);snout=ell(25.5,18+bob,6,3.9)
    paint(body,C);paint(body&(X<12),P);paint(body&(Y>=26+bob)&(X<12),Bn);paint(body&(Y>=27+bob),(240,214,176))
    paint(head,C);paint(head&(Y<16+bob),P);paint(head&(X<9)&(Y>=16+bob),Bn)
    paint(snout,C);paint(snout&(X>=23)&(Y>=15+bob)&(Y<=21+bob),W);paint(snout&(Y<15+bob),P)
    ear=ell(8.5,12+bob,3,3.2);paint(ear,Bn);paint(ell(8.5,12.5+bob,1.4,1.7),PK)
    ar=np.zeros((32,32),bool);ar[24+bob+arm:28+bob+arm,18:21]=True;paint(ar,C)
    m|=body|head|snout|ear|ar
    ol=np.zeros_like(m)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(m,dx,1),dy,0)
    ol&=~m;col[ol]=O+(255,)
    hd=np.zeros_like(m)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):hd|=np.roll(np.roll(head|snout,dx,1),dy,0)
    col[body&hd&~(head|snout)&(Y>=22)]=O+(255,)
    for x,y in ((22,16),(23,16),(22,17),(23,17),(22,18),(23,18)):col[y+bob,x]=EY+(255,)
    for x in (19,20,21):col[20+bob,x]=PK+(255,)
    for x,y in ((30,18),(31,18),(30,19),(31,19)):
        if x<32:col[y+bob,x]=NS+(255,)
    col[22+bob,27]=O+(255,);col[22+bob,28]=O+(255,)
    hat=ell(15.5,9+bob,11.8,2.3);crown=np.zeros((32,32),bool);crown[3+bob:9+bob,10:21]=True
    hm=hat|crown;ho=np.zeros_like(hm)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ho|=np.roll(np.roll(hm,dx,1),dy,0)
    ho&=~hm;col[ho]=O+(255,);col[hm]=HK+(255,)
    col[4+bob,12:19]=HL+(255,)
    for y in range(11,21):col[y+bob,11]=(200,60,70,255)
    return Image.fromarray(col)
sheetR=Image.new('RGBA',(128,32));sheetL=Image.new('RGBA',(128,32))
from PIL import ImageOps
for i in range(4):
    f=frame(i);sheetR.alpha_composite(f,(i*32,0));sheetL.alpha_composite(ImageOps.mirror(f),(i*32,0))
sheetR.save('/home/claude/merge/gp_r.png');sheetL.save('/home/claude/merge/gp_l.png')
bg=Image.new('RGBA',(128,64),(205,225,240,255));bg.alpha_composite(sheetR,(0,0));bg.alpha_composite(sheetL,(0,32))
bg.resize((1024,512),Image.NEAREST).save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/gp.png')
