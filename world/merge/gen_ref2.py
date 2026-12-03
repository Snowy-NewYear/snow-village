OFF=10;H=42
from PIL import Image
import numpy as np
SRC='/tmp/gpz/guineapig_characters/frames/guineapig_cow/guineapig_cow_idle_down_0.png'
_b=np.array(Image.open(SRC).convert('RGBA'));base=np.zeros((42,32,4),np.uint8);base[OFF:]=_b
OL=(84,56,72);M1=(196,232,214);M2=(224,246,234);M3=(150,202,178);TI=(104,156,136);HK=(34,30,44);HL=(78,72,98);PK=(255,176,176)
OFF=10;H=42
Y,X=np.mgrid[0:H,0:32]
def ell(cx,cy,rx,ry):return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def outline(col,m):
    ol=np.zeros_like(m)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(m,dx,1),dy,0)
    ol&=~m;col[ol&(col[:,:,3]==0)]=OL+(255,)
def frame(i):
    col=base.copy()
    lum=col[:,:,:3].astype(int).sum(axis=2)/3
    body=(col[:,:,3]>0)&(Y>=15+OFF)&(Y<=28+OFF)&(lum>95)
    col[body]=M1+(255,)
    col[body&(X<=11)]=M3+(255,)
    col[body&(X>=17)&(X<=20)]=M2+(255,)
    # 옷깃 V
    for k in range(5):
        for xx in (14+k//2,17-k//2):col[15+k+OFF,xx]=(252,244,232,255)
    col[22+OFF,9:23]=TI+(255,);col[23+OFF,15:17]=TI+(255,)
    # 소매
    wave=(i==2)
    sl=ell(5,22+OFF,3.2,5.0)&~((X>=7))
    m=sl;col[m]=M1+(255,);col[m&(X<=4)]=M3+(255,);outline(col,m)
    col[27+OFF,4:7]=PK+(255,)
    if wave:
        sr=ell(27,13+OFF,3.0,5.2);col[sr]=M1+(255,);col[sr&(X>=28)]=M3+(255,);outline(col,sr);col[7+OFF,26:29]=PK+(255,)
    else:
        sr=ell(26,22+OFF,3.2,5.0)&~(X<=24);col[sr]=M1+(255,);col[sr&(X>=28)]=M3+(255,);outline(col,sr);col[27+OFF,25:28]=PK+(255,)
    # 유건
    hat=np.zeros((H,32),bool);hat[6:12,10:22]=True;hat[12:14,9:23]=True
    peaks=np.zeros((H,32),bool);peaks[2:6,11:14]=True;peaks[2:6,18:21]=True
    hm=hat|peaks;col[hm]=HK+(255,)
    for x in range(11,21,2):col[8,x]=HL+(255,)
    for x in range(10,22,2):col[10,x]=HL+(255,)
    outline(col,hm)
    out=col
    if i==1:
        out=np.zeros_like(col);out[:H-1]=col[1:]
    return Image.fromarray(out)
sheet=Image.new('RGBA',(128,H))
for i in range(4):sheet.paste(frame(i),(i*32,0))
sheet.save('/home/claude/merge/ref_gp.png')
bg=Image.new('RGBA',(768,H*6),(240,220,170,255));bg.alpha_composite(sheet.resize((768,H*6),Image.NEAREST));bg.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/ref_prev.png')
