exec(open('gen_vend.py').read().split("# ---- 물지게꾼")[0])
HAT=(206,166,96);HD=(150,110,60);HL=(236,204,134)
def hat(a,cx,ty,fx):
    for k,(w,y) in enumerate(((2,ty-5),(4,ty-4),(7,ty-3),(10,ty-2),(12,ty-1),(13,ty))):
        for x in range(cx-w,cx+w+1):
            P(a,x,y,HL if (x+y)%5==0 else (HD if y==ty else HAT))
    for x in range(cx-13,cx+14):P(a,x,ty+1,HD)
    outl=[(x,y) for y in range(ty-6,ty+3) for x in range(cx-15,cx+16) if a[y,x,3]==0 and any(0<=y+dy<a.shape[0] and a[y+dy,x+dx,3] and tuple(a[y+dy,x+dx,:3])in(HAT,HD,HL) for dx,dy in((1,0),(-1,0),(0,1),(0,-1)))]
    for x,y in outl:P(a,x,y,(84,52,40))
# 강태공 (돼지)
fr=cells('pig',48,56,8,14);res=[]
for i,a in enumerate(fr):
    r=i//4;fx=-1 if r==0 else 1;al=a[:,:,3]>0;cx=24;ty=19
    paint(a,al,39,45,(132,166,112),stripe=(7,(106,140,90)))
    R(a,cx+fx*2-2,36,cx+fx*2+2,40,(250,248,240));R(a,cx+fx*2-1,40,cx+fx*2+1,42,(250,248,240))   # 흰 수염
    hat(a,cx,ty,fx)
    x0=cx+fx*3;y0=40
    for k in range(0,20):P(a,x0+fx*k,y0-k*7//10,(138,98,58))                                       # 낚싯대
    ex,ey=x0+fx*19,y0-14;sw=1 if i%2 else 0
    for k in range(0,13):P(a,ex,ey+k,(220,214,200))
    R(a,ex-1,ey+13+sw,ex+2,ey+15+sw,(110,170,220))
    res.append(a)
sheet(res,48,56,'dressed/vd_pig.png')
# 검객 (개)
fr=cells('dog',48,56,8,14);res=[]
for i,a in enumerate(fr):
    r=i//4;fx=-1 if r==0 else 1;al=a[:,:,3]>0;cx=24;ty=19
    paint(a,al,40,46,(54,58,72),stripe=(5,(40,44,58)))
    hat(a,cx,ty,fx)
    sw=1 if i%2 else 0
    for k in range(0,9):                                                                      # 휘날리는 망토
        for y in range(38+k//3,47+(k//2)):P(a,cx-fx*(5+k),y+(sw if k>3 else 0),(48,52,66) if (k+y)%4 else (30,32,44))
    R(a,cx-4,38,cx+5,40,(48,52,66))
    for k in range(0,10):P(a,cx+fx*(1+k),44-k//5,(34,30,36))                                  # 칼집
    R(a,cx+fx*1-1,43,cx+fx*1+1,45,(150,100,56))
    res.append(a)
sheet(res,48,56,'dressed/vd_dog.png')
from PIL import Image as I
W=I.new('RGBA',(600,400),(255,244,236,255));y=0
for n in ('vd_dog',):
    im=I.open('dressed/%s.png'%n);im=im.resize((im.width*3,im.height*3),I.NEAREST);W.paste(im,(0,y),im);y+=im.height+4
W.save('/tmp/vd2.png')
