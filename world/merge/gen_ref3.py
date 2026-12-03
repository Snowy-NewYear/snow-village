from PIL import Image
import numpy as np
OFF=10;H=42
SRC='/tmp/gpz/guineapig_characters/frames/guineapig_brown/guineapig_brown_idle_up_0.png'
_b=np.array(Image.open(SRC).convert('RGBA'));base=np.zeros((H,32,4),np.uint8);base[OFF:]=_b
OL=(84,56,72);HK=(34,30,44);HL=(78,72,98);PK=(255,176,176)
PAL=[((214,200,240),(236,228,252),(170,152,208),(128,108,176)),
     ((248,200,214),(255,226,234),(214,150,172),(176,104,130)),
     ((190,216,246),(222,238,255),(144,172,214),(100,128,176)),
     ((248,226,160),(255,242,200),(216,190,112),(176,148,70)),
     ((246,196,160),(255,224,196),(212,152,116),(172,108,76))]
Y,X=np.mgrid[0:H,0:32]
def ell(cx,cy,rx,ry):return ((X-cx)/rx)**2+((Y-cy)/ry)**2<=1
def outline(col,m):
    ol=np.zeros_like(m)
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):ol|=np.roll(np.roll(m,dx,1),dy,0)
    ol&=~m;col[ol&(col[:,:,3]==0)]=OL+(255,)
def frame(pal):
    M1,M2,M3,TI=pal;col=base.copy()
    a=col[:,:,3]>0
    notol=(col[:,:,:3]!=np.array(OL_B:=(110,70,56))).any(axis=2)
    notpk=(col[:,:,:3]!=np.array((255,175,182))).any(axis=2)
    body=a&notol&notpk&(Y>=15+OFF)&(Y<=28+OFF)
    col[body]=M1+(255,);col[body&(X<=11)]=M3+(255,);col[body&(X>=17)&(X<=20)]=M2+(255,)
    col[body&(X>=15)&(X<=16)]=M3+(255,)  # back seam
    col[22+OFF,6:26]=TI+(255,);col[23+OFF,14:18]=TI+(255,);col[24+OFF,13:15]=TI+(255,);col[24+OFF,17:19]=TI+(255,)
    for cx,sx in ((5,lambda X:X>=7),(26,lambda X:X<=24)):
        sl=ell(cx,21+OFF,3.2,5.0)&~sx(X);col[sl]=M1+(255,);col[sl&((X<=4)|(X>=28))]=M3+(255,);outline(col,sl);col[26+OFF,cx-1:cx+2]=PK+(255,)
    # 층층 사모 (3단, 양끝 치켜올림, 봉우리 2개)
    h=np.zeros((H,32),bool)
    h[2:6,12:14]=True;h[2:6,18:20]=True          # 두 봉우리
    h[5:8,11:21]=True                              # 윗단
    h[8:10,9:23]=True                              # 가운데단
    h[10:13,7:25]=True                             # 아랫단(챙)
    h[8:10,6:8]=True;h[8:10,24:26]=True            # 치켜올린 끝
    h[6:8,5:7]=False
    col[h]=HK+(255,)
    for x in range(12,20,2):col[6,x]=HL+(255,)
    for x in range(10,22,2):col[8,x]=HL+(255,)
    for x in range(8,24,2):col[11,x]=HL+(255,)
    outline(col,h)
    return Image.fromarray(col)
sheet=Image.new('RGBA',(32*len(PAL),H))
for i,p in enumerate(PAL):sheet.paste(frame(p),(i*32,0))
sheet.save('/home/claude/merge/ref_gp_brown.png')
bg=Image.new('RGBA',(sheet.width*6,H*6),(240,220,170,255));bg.alpha_composite(sheet.resize((sheet.width*6,H*6),Image.NEAREST));bg.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/brown_prev.png')
