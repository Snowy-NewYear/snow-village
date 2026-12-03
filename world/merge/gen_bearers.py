# 가마꾼 걷기 시트 (갓 + 두루마기). 위쪽 8px 여유를 둬서 32x40 칸으로 다시 만든다
from PIL import Image
import numpy as np
B='/home/claude/chars/characters/'
OLC=(84,52,58,255)
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
def head(al):
    ty=np.nonzero(al.any(1))[0].min()
    ex=[(np.nonzero(al[y])[0].min(),np.nonzero(al[y])[0].max()) for y in range(ty+4,ty+9) if al[y].any()]
    x0=int(np.median([e[0] for e in ex]));x1=int(np.median([e[1] for e in ex]));return ty,x0,x1,(x0+x1)//2
def neck(al):
    w=al.sum(1);ys=np.nonzero(w)[0];ty,by=ys.min(),ys.max()
    ymx=ty+int(np.argmax(w[ty:ty+int((by-ty)*.7)]));lo=ymx+3;hi=by-3
    return lo+int(np.argmin(w[lo:hi+1])),by
def paint(a,al,y0,y1,c,stripe=None):
    for y in range(y0,y1+1):
        xs=np.nonzero(al[y])[0]
        if not len(xs):continue
        for x in range(xs.min(),xs.max()+1):
            if not al[y,x]:continue
            p=a[y,x][:3]
            if lum(p)<100 or x in(xs.min(),xs.max()):continue
            cc=c
            if stripe and (x+y)%stripe[0]==0:cc=stripe[1]
            a[y,x]=tuple(cc)+(255,)
COAT=(64,66,98);PANT=(238,232,220);BELT=(70,110,190)
def robe(a,al):
    n,by=neck(al);j1=min(by-2,n+4)
    paint(a,al,n+1,j1,COAT,stripe=(5,sh(COAT,-14)))
    paint(a,al,n+3,n+3,BELT)                       # 전대(허리띠)
    paint(a,al,j1+1,by-1,PANT,stripe=None)
def gat(a,al):
    ty,x0,x1,cx=head(al);m=set()
    def P(x,y,c):
        if 0<=x<32 and 0<=y<a.shape[0]:a[y,x]=tuple(c)+(255,);m.add((x,y))
    K=(34,30,42);HI=(78,70,92)
    for y in (ty-3,ty-2,ty-1):                      # 갓 모자(양태 위 둥근 부분)
        for x in range(cx-3,cx+3):P(x,y,K if (x+y)%4 else HI)
    for x in range(cx-7,cx+7):P(x,ty,K if x%3 else HI)   # 양태(넓은 챙)
    for x in range(cx-6,cx+6):P(x,ty+1,sh(K,22))
    for (x,y) in list(m):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if (X,Y) not in m and 0<=X<32 and 0<=Y<a.shape[0] and a[Y,X][3]==0:a[Y,X]=OLC
for name in ('tiger','horse','dog','cow','monkey'):
    src=Image.open(B+name+'/'+name+'_walk_sheet_128x128.png').convert('RGBA')
    out=Image.new('RGBA',(128,160),(0,0,0,0))
    for r in range(4):
        for c in range(4):
            cell=Image.new('RGBA',(32,40),(0,0,0,0));cell.paste(src.crop((c*32,r*32,c*32+32,r*32+32)),(0,8))
            a=np.array(cell);al=a[:,:,3]>0
            if al.any():
                try:robe(a,al);al=a[:,:,3]>0;gat(a,al)
                except Exception as e:print('skip',name,r,c,e)
            out.paste(Image.fromarray(a),(c*32,r*40))
    out.save('dressed/bw_%s.png'%name)
W=Image.new('RGBA',(5*130*2,160*2),(255,244,236,255))
for i,n in enumerate(('tiger','horse','dog','cow','monkey')):
    im=Image.open('dressed/bw_%s.png'%n).resize((256,320),Image.NEAREST);W.paste(im,(i*260,0),im)
W.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/bw.png')
