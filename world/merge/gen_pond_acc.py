from PIL import Image
import numpy as np, base64, io, re
B='/home/claude/chars/characters/'
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
OLC=(84,52,58,255)
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
def put(a,m,x,y,c):
    if 0<=x<32 and 0<=y<32:a[y,x]=tuple(c)+(255,);m.add((x,y))
def outline(a,m):
    for (x,y) in list(m):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            X,Y=x+dx,y+dy
            if (X,Y) not in m and 0<=X<32 and 0<=Y<32 and a[Y,X][3]==0:a[Y,X]=OLC
def head(al):
    ys=np.nonzero(al.any(1))[0];ty=ys.min()
    ex=[(np.nonzero(al[y])[0].min(),np.nonzero(al[y])[0].max()) for y in range(ty+4,ty+9) if al[y].any()]
    x0=int(np.median([e[0] for e in ex]));x1=int(np.median([e[1] for e in ex]))
    return ty,x0,x1,(x0+x1)//2
def neck(al):
    w=al.sum(1);ys=np.nonzero(w)[0];ty,by=ys.min(),ys.max()
    ymx=ty+int(np.argmax(w[ty:ty+int((by-ty)*.7)]));lo=ymx+3;hi=by-3
    return lo+int(np.argmin(w[lo:hi+1]))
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
        for x in range(xs.min()-1,xs.max()+2):put(a,m,x,y,c if (x//2)%2 else c2)
    if tail:
        xs=np.nonzero(al[n+1])[0];tx=xs.max()-3
        for y in range(n+2,n+5):
            for x in (tx,tx+1):put(a,m,x,y,c if y%2 else c2)
    outline(a,m)
def earmuff(a,al,c,front):
    ty,x0,x1,cx=head(al);m=set();my=ty+8
    spots=[x0+1,x1-1] if front else [cx]
    for sx in spots:
        for y in range(my-3,my+4):
            for x in range(sx-3,sx+4):
                if (x-sx)**2+(y-my)**2<=9:put(a,m,x,y,c if (x+y)%3 else (255,238,240))
    if front:
        for x in range(x0+3,x1-2):put(a,m,x,ty+1,(110,110,130))
    outline(a,m)
def make(name,fn,out=None):
    s=Image.open(B+name+'/'+name+'_idle_sheet_128x32.png').convert('RGBA')
    for fr in range(4):
        a=np.array(s.crop((fr*32,0,fr*32+32,32)));al=a[:,:,3]>0
        fn(a,al,fr);s.paste(Image.fromarray(a),(fr*32,0))
    return s
D={}
D['tiger']=make('tiger',lambda a,al,fr:hat(a,al,(214,66,80),(250,244,232)))
D['pig']=make('pig',lambda a,al,fr:None)
D['horse']=make('horse',lambda a,al,fr:scarf(a,al,(220,72,84),(250,222,214),fr in(0,1)))
D['sheep']=make('sheep',lambda a,al,fr:scarf(a,al,(70,130,100),(244,234,200),fr in(0,1),n=20))
D['snake']=make('snake',lambda a,al,fr:hat(a,al,(236,196,84),(250,244,232)))
D['monkey']=Image.open('dressed/k_monkey.png').convert('RGBA')
for k,v in D.items():v.save('dressed/pond_%s.png'%k)
W=Image.new('RGBA',(640,160*len(D)),(255,244,236,255))
for i,(k,v) in enumerate(D.items()):
    r=v.resize((640,160),Image.NEAREST);W.paste(r,(0,i*160),r)
W.save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/pond_acc.png')
