# 연날리기 칸: 상투+망건 / 방한용품 / 장신구
from PIL import Image
import numpy as np, base64, io, re, json
B='/home/claude/chars/characters/'
OLC=(84,52,58,255)
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
def put(a,m,x,y,c):
    if 0<=y<a.shape[0] and 0<=x<a.shape[1]:a[y,x]=tuple(c)+(255,);m.add((x,y))
def outline(a,m):
    H,W=a.shape[:2]
    for (x,y) in list(m):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if (X,Y) not in m and 0<=X<W and 0<=Y<H and a[Y,X][3]==0:a[Y,X]=OLC
def head(al):
    ty=np.nonzero(al.any(1))[0].min()
    ex=[(np.nonzero(al[y])[0].min(),np.nonzero(al[y])[0].max()) for y in range(ty+4,ty+9) if al[y].any()]
    x0=int(np.median([e[0] for e in ex]));x1=int(np.median([e[1] for e in ex]));return ty,x0,x1,(x0+x1)//2
def neck(al):
    w=al.sum(1);ys=np.nonzero(w)[0];ty,by=ys.min(),ys.max()
    ymx=ty+int(np.argmax(w[ty:ty+int((by-ty)*.7)]));lo=ymx+3;hi=by-3
    return lo+int(np.argmin(w[lo:hi+1]))
HAIR=(36,30,44);HI=(84,72,98)
def sangtu(a,al):
    ty,x0,x1,cx=head(al);m=set()
    for y in (ty-1,ty,ty+1):                      # 머리카락 (정수리)
        for x in range(cx-5,cx+5):
            if y>=ty+1 and not al[y,x]:continue
            put(a,m,x,y,HAIR)
    for y in (ty+2,ty+3):                          # 망건(이마띠)
        for x in range(x0+1,x1):
            if al[y,x]:put(a,m,x,y,HAIR if (x+y)%2 else sh(HAIR,18))
    for x in range(x0+1,x1):                       # 망건 윗선
        if al[ty+2,x] and x%3==0:a[ty+2,x]=HI+(255,)
    for (x,y) in ((cx-1,ty-5),(cx,ty-5),(cx-2,ty-4),(cx-1,ty-4),(cx,ty-4),(cx+1,ty-4),(cx-2,ty-3),(cx-1,ty-3),(cx,ty-3),(cx+1,ty-3),(cx-1,ty-2),(cx,ty-2)):
        put(a,m,x,y,HI if (x+y)%3==0 else HAIR)    # 상투
    outline(a,m)
def hat(a,al,kc,bc):
    ty,x0,x1,cx=head(al);m=set()
    rows={ty-3:(cx-2,cx+1),ty-2:(cx-4,cx+3),ty-1:(cx-5,cx+4),ty:(cx-5,cx+4)}
    for y,(l,r) in rows.items():
        for x in range(l,r+1):put(a,m,x,y,kc if (x+y)%4 else sh(kc,-28))
    for y in (ty+1,ty+2):
        for x in range(cx-6,cx+6):put(a,m,x,y,bc if (x+y)%3 else sh(bc,-14))
    for (x,y) in ((cx-1,ty-5),(cx,ty-5),(cx-2,ty-4),(cx-1,ty-4),(cx,ty-4),(cx+1,ty-4)):put(a,m,x,y,(255,252,244))
    outline(a,m)
def scarf(a,al,c,c2,tail,n=None):
    n=neck(al) if n is None else n;m=set()
    for y in (n,n+1):
        xs=np.nonzero(al[y])[0]
        if not len(xs):continue
        for x in range(xs.min()-1,xs.max()+2):put(a,m,x,y,c if (x//2)%2 else c2)
    if tail:
        xs=np.nonzero(al[n+1])[0];tx=xs.max()-3
        for y in range(n+2,n+5):
            for x in (tx,tx+1):put(a,m,x,y,c if y%2 else c2)
    outline(a,m)
def apply_img(path,fn):
    im=Image.open(path).convert('RGBA');a=np.array(im);al=a[:,:,3]>0;fn(a,al);return Image.fromarray(a)
P='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/pack/characters_npc/'
out={}
out['v_tiger']=apply_img(P+'v_tiger.png',lambda a,al:sangtu(a,al))
out['v_dog']=apply_img(P+'v_dog.png',lambda a,al:sangtu(a,al))
out['v_dragon']=apply_img(P+'v_dragon.png',lambda a,al:scarf(a,al,(236,226,200),(84,150,110),True))
out['v_rabbit']=apply_img(P+'v_rabbit.png',lambda a,al:scarf(a,al,(220,72,84),(250,222,214),True))
out['v_cow']=apply_img(P+'v_cow.png',lambda a,al:scarf(a,al,(70,100,176),(244,236,214),True))
for k,v in out.items():v.save('dressed/kz_%s.png'%k)
# 돌아다니는 동물: 대기(128x32)+걷기(128x128) 시트의 모든 칸에 소품
def sheet(name,kind,fn):
    r={}
    for kd,fname in (('i','idle_sheet_128x32'),('w','walk_sheet_128x128')):
        s=Image.open(B+name+'/'+name+'_'+fname+'.png').convert('RGBA');W,H=s.size
        for cy in range(H//32):
            for cx in range(W//32):
                a=np.array(s.crop((cx*32,cy*32,cx*32+32,cy*32+32)));al=a[:,:,3]>0
                if al.any():
                    try:fn(a,al,(cy if kd=='w' else [0,3,3,1][cx])in(0,3) if False else True)
                    except Exception as e:pass
                s.paste(Image.fromarray(a),(cx*32,cy*32))
        s.save('dressed/kr_%s_%s.png'%(name,kd));r[kd]=s
    return r
sheet('pig','hat',lambda a,al,f:hat(a,al,(70,128,170),(250,244,232)))
sheet('mouse','scarf',lambda a,al,f:scarf(a,al,(220,72,84),(250,222,214),True))
sheet('sheep','scarf',lambda a,al,f:scarf(a,al,(70,130,100),(244,234,200),True,n=20))
sheet('chicken','scarf',lambda a,al,f:scarf(a,al,(84,152,112),(244,234,200),True,n=np.nonzero(al.any(1))[0].min()+17))  # 목도리는 부리 아래 목에
W=Image.new('RGBA',(5*160+10,6*160),(255,244,236,255))
for i,k in enumerate(out):
    r=out[k].resize((160,200),Image.NEAREST);W.paste(r,(i*160,0),r)
for j,n in enumerate(('pig','mouse','sheep','chicken')):
    for k,kd in enumerate(('i','w')):
        s=Image.open('dressed/kr_%s_%s.png'%(n,kd)).convert('RGBA')
        r=s.resize((s.width*2,s.height*2),Image.NEAREST) if kd=='w' else s.resize((s.width*2,s.height*2),Image.NEAREST)
        W.paste(r,(k*270 if False else (0 if k==0 else 0),0),None) if False else None
W.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/kz_v.png')
R=Image.new('RGBA',(256*2+10,4*(64+256)),(255,244,236,255))
for j,n in enumerate(('pig','mouse','sheep','chicken')):
    i=Image.open('dressed/kr_%s_i.png'%n).convert('RGBA').resize((256,64),Image.NEAREST);w=Image.open('dressed/kr_%s_w.png'%n).convert('RGBA').resize((256,256),Image.NEAREST)
    R.paste(i,(0,j*320),i);R.paste(w,(0,j*320+64),w)
R=R.crop((0,0,266,4*320))
R.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/kz_r.png')
