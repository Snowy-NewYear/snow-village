from PIL import Image
import numpy as np
OFF=10;H=42
SRC='/tmp/gpz/guineapig_characters/frames/guineapig_brown/guineapig_brown_idle_down_0.png'
_b=np.array(Image.open(SRC).convert('RGBA'));col=np.zeros((H,32,4),np.uint8);col[OFF:]=_b
OL=(84,56,72);HK=(34,30,44);HL=(78,72,98);PK=(255,175,182)
M1=(214,200,240);M2=(236,228,252);M3=(170,152,208);TI=(128,108,176)
Y,X=np.mgrid[0:H,0:32]
a=col[:,:,3]>0
notol=(col[:,:,:3]!=np.array((110,70,56))).any(axis=2);notpk=(col[:,:,:3]!=np.array(PK)).any(axis=2)
body=a&notol&notpk&(Y>=19+OFF)
col[body]=M1+(255,);col[body&(X<=11)]=M3+(255,);col[body&(X>=17)&(X<=20)]=M2+(255,)
for k in range(4):
    for xx in (14+k//2,17-k//2):col[19+k+OFF,xx]=(252,244,232,255)
col[24+OFF,6:26]=TI+(255,) if False else col[24+OFF,6:26]
def outline(m):
    mm=np.pad(m,1);ol=np.zeros_like(mm)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(mm,dx,1),dy,0)
    ol=ol[1:-1,1:-1]&~m&(col[:,:,3]==0);col[ol]=OL+(255,)
h=np.zeros((H,32),bool)
h[2:6,12:14]=True;h[2:6,18:20]=True;h[5:8,11:21]=True;h[8:10,9:23]=True;h[10:13,7:25]=True;h[8:10,6:8]=True;h[8:10,24:26]=True
col[h]=HK+(255,)
for x in range(12,20,2):col[6,x]=HL+(255,)
for x in range(10,22,2):col[8,x]=HL+(255,)
for x in range(8,24,2):col[11,x]=HL+(255,)
outline(h)
Image.fromarray(col).save('/home/claude/merge/v_gpb.png')
S='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/'
bg=Image.new('RGBA',(32,H),(240,220,170,255));bg.alpha_composite(Image.fromarray(col));bg.resize((256,H*8),Image.NEAREST).save(S+'gpb_prev.png')
