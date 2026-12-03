# 연 구경 동물(원숭이·호랑이·젖소) 전통 한복 + 광장 주변 동물 방한 소품
from PIL import Image
import numpy as np
B='/home/claude/chars/characters/'
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
WH=(255,252,244)
def neck_rows(al):
    w=al.sum(1);ys=np.nonzero(w)[0];ty,by=ys.min(),ys.max()
    ymx=ty+int(np.argmax(w[ty:ty+int((by-ty)*.7)]))
    lo=ymx+3;hi=by-3
    seg=w[lo:hi+1];n=lo+int(np.argmin(seg)) if len(seg) else by-6
    return n,by
def paint(a,al,y0,y1,c,stripe=None,keep_outline=True,xr=None):
    for y in range(y0,y1+1):
        xs=np.nonzero(al[y])[0]
        if not len(xs):continue
        for x in range(xs.min(),xs.max()+1):
            if not al[y,x]:continue
            p=a[y,x][:3]
            if keep_outline and (lum(p)<100 or x in(xs.min(),xs.max())):continue
            cc=c
            if stripe and (x+y)%stripe[0]==0:cc=stripe[1]
            a[y,x]=tuple(cc)+(255,)
def dress_frame(a,jc,bc,kind,gor,front):
    al=a[:,:,3]>0;n,by=neck_rows(al)
    j0=n+1;j1=min(by-2,n+3)
    paint(a,al,n,n,WH if front else sh(jc,20),keep_outline=True)           # 깃·동정
    paint(a,al,j0,j1,jc,stripe=(5,sh(jc,-18)))
    paint(a,al,j1+1,by-1,bc,stripe=(4,sh(bc,-14)) if kind=='chima' else None)
    # 아랫단
    paint(a,al,by-1,by-1,sh(bc,-38))
    if front and gor:
        xs=np.nonzero(al[j0])[0];cx=(xs.min()+xs.max())//2
        for y in (j0,j0+1,j0+2):
            if y<=j1+1 and 0<=cx+1<32:a[y,cx+1]=tuple(gor)+(255,)
    # 끝동
    xs=np.nonzero(al[j1])[0]
    for x in (xs.min()+1,xs.max()-1):
        if not (lum(a[j1,x][:3])<100):a[j1,x]=(250,238,224,255)
def dress_sheet(src,dst,jc,bc,kind,gor,frames=(0,1,2,3),fronts=(0,)):
    sh_=Image.open(src).convert('RGBA')
    for fr in frames:
        a=np.array(sh_.crop((fr*32,0,fr*32+32,32)))
        dress_frame(a,jc,bc,kind,gor,fr in fronts)
        sh_.paste(Image.fromarray(a),(fr*32,0))
    sh_.save(dst);return sh_
# 전통 한복: 호랑이 = 다홍 저고리 + 쪽빛 바지 / 원숭이 = 하늘 저고리 + 흰 바지 / 젖소 = 노랑 저고리 + 다홍 치마
dress_sheet(B+'tiger/tiger_idle_sheet_128x32.png','dressed/k_tiger.png',(226,70,84),(66,86,150),'baji',(250,240,220))
dress_sheet(B+'monkey/monkey_idle_sheet_128x32.png','dressed/k_monkey.png',(96,150,206),(238,232,218),'baji',(230,70,90))
dress_sheet(B+'cow/cow_idle_sheet_128x32.png','dressed/k_cow.png',(246,206,90),(220,70,96),'chima',(70,90,180))
# ---- 광장 주변 동물 방한 소품
def put(a,pts,c):
    for x,y in pts:
        if 0<=x<32 and 0<=y<32:a[y,x]=tuple(c)+(255,)
def rect(a,y,x0,x1,c):put(a,[(x,y) for x in range(x0,x1+1)],c)
def outline(a,mask):
    for (x,y) in list(mask):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+dx,y+dy) not in mask and 0<=x+dx<32 and 0<=y+dy<32 and a[y+dy,x+dx][3]==0:a[y+dy,x+dx]=(84,52,58,255)
def hat(a,rows,band,kc,bc,pom=None):
    m=set()
    for y,(x0,x1) in rows.items():
        for x in range(x0,x1+1):
            m.add((x,y));a[y,x]=tuple(kc if (x+y)%4 else sh(kc,-26))+(255,)
    for y,(x0,x1) in band.items():
        for x in range(x0,x1+1):
            m.add((x,y));a[y,x]=tuple(bc if (x+y)%3 else sh(bc,-16))+(255,)
    if pom:
        for (x,y) in pom:m.add((x,y));a[y,x]=(255,252,244,255)
    outline(a,m)
def scarf(a,rows,c,c2,tail):
    m=set()
    for y,(x0,x1) in rows.items():
        for x in range(x0,x1+1):
            m.add((x,y));a[y,x]=tuple(c if (x//2)%2 else c2)+(255,)
    for (x,y) in tail:m.add((x,y));a[y,x]=tuple(c if y%2 else c2)+(255,)
    outline(a,m)
def earmuff(a,cx,cy,c=(222,92,104)):
    m=set()
    for y in range(cy-3,cy+4):
        for x in range(cx-3,cx+4):
            if (x-cx)**2+(y-cy)**2<=9:m.add((x,y));a[y,x]=tuple(c if (x+y)%3 else (255,226,230))+(255,)
    outline(a,m)
def edit(name,fr,fn):
    p='dressed/sp_%s.png'%name
    try:s=Image.open(p).convert('RGBA')
    except Exception:s=Image.open(B+name+'/'+name+'_idle_sheet_128x32.png').convert('RGBA')
    a=np.array(s.crop((fr*32,0,fr*32+32,32)));fn(a);s.paste(Image.fromarray(a),(fr*32,0));s.save(p)
edit('tiger',0,lambda a:scarf(a,{23:(6,25),24:(9,22)},(216,66,78),(250,214,208),[(23,25),(24,25),(23,26),(24,26),(23,27)]))
edit('horse',1,lambda a:hat(a,{2:(12,19),3:(11,20),4:(11,20),5:(11,20)},{6:(10,21),7:(10,21)},(214,70,84),(250,244,232),[(15,0),(16,0),(14,1),(15,1),(16,1),(17,1)]))
edit('sheep',1,lambda a:hat(a,{1:(12,19),2:(11,20),3:(11,20)},{4:(9,22),5:(9,22)},(70,112,176),(250,244,232),[(15,0),(16,0)]))
edit('chicken',1,lambda a:scarf(a,{7:(7,24),8:(6,25)},(84,152,112),(244,234,200),[(8,9),(8,10),(8,11),(9,9),(9,10),(9,11)]) if False else scarf(a,{7:(7,24),8:(6,25)},(84,152,112),(244,234,200),[(22,9),(23,9),(22,10),(23,10),(22,11)]))
edit('snake',1,lambda a:hat(a,{3:(12,19),4:(11,20),5:(10,21)},{6:(8,23),7:(8,23)},(236,196,84),(250,244,232),[(15,2),(16,2)]))
