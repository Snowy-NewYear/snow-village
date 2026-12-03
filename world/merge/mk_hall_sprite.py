import numpy as np
from PIL import Image
from collections import deque
nat=np.array(Image.open('/home/claude/merge/ref_native.png').convert('RGB')).astype(int)
H,W,_=nat.shape
# 1) 대칭축 찾기
best=None
for a2 in range(340,356):          # 2*axis
    err=0;n=0
    for x in range(30,140):
        xm=a2-x
        if xm<175 or xm>=W:continue
        for y in range(8,95):
            err+=abs(nat[y,x]-nat[y,xm]).sum();n+=1
    e=err/max(1,n)
    if best is None or e<best[0]:best=(e,a2)
print('axis*2',best)
a2=best[1]
# 2) 배경 제거 (오른쪽 반 기준이 아니라 전체에서)
lum=nat.mean(2);sat=nat.max(2)-nat.min(2)
cand=(lum>150)&(sat<=70)
bg=np.zeros((H,W),bool);dq=deque()
for x in range(W):
    for y in (0,H-1):
        if cand[y,x]:bg[y,x]=1;dq.append((y,x))
for y in range(H):
    for x in (0,W-1):
        if cand[y,x] and not bg[y,x]:bg[y,x]=1;dq.append((y,x))
while dq:
    y,x=dq.popleft()
    for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
        yy,xx=y+dy,x+dx
        if 0<=yy<H and 0<=xx<W and cand[yy,xx] and not bg[yy,xx]:bg[yy,xx]=1;dq.append((yy,xx))
mask=~bg
# 가장 큰 연결성분만
lab=np.zeros((H,W),int);cur=0;sizes={}
for y in range(H):
    for x in range(W):
        if mask[y,x] and not lab[y,x]:
            cur+=1;dq=deque([(y,x)]);lab[y,x]=cur;n=0
            while dq:
                yy,xx=dq.popleft();n+=1
                for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                    y2,x2=yy+dy,xx+dx
                    if 0<=y2<H and 0<=x2<W and mask[y2,x2] and not lab[y2,x2]:lab[y2,x2]=cur;dq.append((y2,x2))
            sizes[cur]=n
big=max(sizes,key=sizes.get);mask=lab==big
np.save('/tmp/hall_mask.npy',mask)
vis=nat.copy();vis[~mask]=(255,0,255)
Image.fromarray(vis.astype(np.uint8)).resize((W*3,H*3),Image.NEAREST).save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/mask_ref.png')

# 3) 오른쪽 반 구성 + 거울 복원
AX=a2//2
def srcpix(x,y):
    """오른쪽(x>=AX)용 원본 픽셀,마스크"""
    xm=a2-x
    if x>=312 and 100<=y<=160:
        return nat[y,xm],mask[y,xm]
    return nat[y,x],mask[y,x]
rect=[]
def inrect(x,y):
    return ((174<=x<=305 and 202<=y<=213) or (174<=x<=301 and 196<=y<=201) or (174<=x<=210 and 202<=y<=214)
            or (294<=x<=302 and 184<=y<=197))
XMAX=346
Rc=np.zeros((H,XMAX+1,3),int);Rm=np.zeros((H,XMAX+1),bool)
for y in range(H):
    for x in range(AX,XMAX+1):
        c,m=srcpix(x,y)
        if inrect(x,y):m=True
        if y>214:m=False
        Rc[y,x]=c;Rm[y,x]=m
FW=2*(XMAX-AX)+1
full=np.zeros((H,FW,3),int);fm=np.zeros((H,FW),bool)
for y in range(H):
    for x in range(AX,XMAX+1):
        i=x-AX+(XMAX-AX)
        full[y,i]=Rc[y,x];fm[y,i]=Rm[y,x]
        j=(XMAX-AX)-(x-AX)
        full[y,j]=Rc[y,x];fm[y,j]=Rm[y,x]
# 현판(글자)은 거울 대신 원본
for y in range(68,102):
    for x in range(138,212):
        full[y,x-2]=nat[y,x];fm[y,x-2]=mask[y,x]
# 얇은 잔선 제거
lum2=full.mean(2);sat2=full.max(2)-full.min(2)
for x in range(FW):
    y=0
    while y<H:
        if fm[y,x]:
            y1=y
            while y1<H and fm[y1,x]:y1+=1
            if y1-y<=2 and all(95<lum2[k,x]<178 and sat2[k,x]<55 for k in range(y,y1)):
                fm[y:y1,x]=False
            y=y1
        else:y+=1
# 가장 큰 성분만
lab=np.zeros(fm.shape,int);cur=0;sizes={}
for y in range(H):
    for x in range(FW):
        if fm[y,x] and not lab[y,x]:
            cur+=1;dq=deque([(y,x)]);lab[y,x]=cur;n=0
            while dq:
                yy,xx=dq.popleft();n+=1
                for dy,dx in((1,0),(-1,0),(0,1),(0,-1)):
                    y2,x2=yy+dy,xx+dx
                    if 0<=y2<H and 0<=x2<FW and fm[y2,x2] and not lab[y2,x2]:lab[y2,x2]=cur;dq.append((y2,x2))
            sizes[cur]=n
keep=[k for k,v in sizes.items() if v>=60];fm=np.isin(lab,keep)
lum3=full.mean(2);sat3=full.max(2)-full.min(2)
for y in range(0,H):
    for x in range(FW):
        if fm[y,x] and (x<44 or x>FW-45) and 150<=y<=158 and 90<lum3[y,x]<178 and sat3[y,x]<60 and not (full[y,x][2]>full[y,x][0]+25):fm[y,x]=False
ys,xs=np.where(fm);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
rgba=np.zeros((y1-y0,x1-x0,4),np.uint8)
rgba[...,:3]=full[y0:y1,x0:x1];rgba[...,3]=(fm[y0:y1,x0:x1])*255
Image.fromarray(rgba).save('/home/claude/merge/hall_ref.png');print('sprite',rgba.shape)
bgc=np.full(rgba.shape[:2]+(3,),(232,226,240),np.uint8)
a=rgba[...,3:4]/255.0;prev=(rgba[...,:3]*a+bgc*(1-a)).astype(np.uint8)
Image.fromarray(prev).resize((prev.shape[1]*3,prev.shape[0]*3),Image.NEAREST).save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/hall_prev.png')
