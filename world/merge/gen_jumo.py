# 떡국 칸 젖소·용: 가채(땋은 머리) + 주모 한복 입히기
import re,io,base64
from PIL import Image
import numpy as np
P='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/pack/characters_npc/'
OL=(84,52,58)
HAIR=(52,40,58);HI=(98,78,100);HD=(34,26,40)
RIB=(226,64,90);RIBD=(168,40,62)
WHITE=(255,250,242)
def rows(spec):
    m={}
    for y,(a,b) in spec.items():
        for x in range(a,b+1):m[(x,y)]=1
    return m
def hair(img,top,bot,xs):
    # xs: dict y->(x0,x1)
    m=rows(xs)
    for (x,y) in m:
        c=HAIR
        if (x+y*2)%5==0:c=HI
        elif (x-y*2)%7==0:c=HD
        img[(x,y)]=c
    # 윤곽
    for (x,y) in list(m):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+dx,y+dy) not in m:img.setdefault((x+dx,y+dy),OL)
    # 아래 이음선(머리와 연결)
def dress(img,sk,jg,jgD,skD,hemc,cuff,gor,collar,jrows,srows,hemrow,shoerow,sx):
    m={}
    for y,(a,b) in jrows.items():
        for x in range(a,b+1):m[(x,y)]=jg if (x+y)%6 else jgD
    for y,(a,b) in srows.items():
        for x in range(a,b+1):m[(x,y)]=sk if (x%4!=0 or y==min(srows)) else skD
    a,b=hemrow[1]
    for x in range(a,b+1):m[(x,hemrow[0])]=hemc
    # 끝동(소매 끝)
    ys=sorted(jrows);yl=ys[-1];a,b=jrows[yl]
    for x in (a,a+1,b-1,b):m[(x,yl)]=cuff
    # 동정/깃
    y0=ys[0];cx=16
    for x in (cx-3,cx-2,cx+1,cx+2):m[(x,y0)]=collar
    for x in (cx-1,cx):m[(x,y0)]=WHITE
    # 고름
    for y in range(ys[1],min(srows)+2):
        m[(cx+1,y)]=gor;m[(cx+2,y)]=gor
    # 윤곽
    full=dict(m)
    for (x,y) in list(m):
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+dx,y+dy) not in m:full.setdefault((x+dx,y+dy),OL)
    # 버선
    for x in sx:
        full[(x,shoerow)]=WHITE;full[(x+1,shoerow)]=WHITE
    for k,v in full.items():img[k]=v
def build(name,spec):
    src=Image.open(P+name+'.png').convert('RGBA');a=np.array(src)
    for (x0,x1,y0,y1) in spec['clear']:a[y0:y1+1,x0:x1+1]=0
    im={}
    hair(im,0,0,spec['hair'])
    # 가채 아래쪽 연결(머리 위 한 줄)
    dress(im,**spec['dress'])
    # 리본: 가채 왼쪽에 매듭 + 늘어진 댕기
    for (x,y) in spec['ribbon']:im[(x,y)]=RIB
    for (x,y) in spec['ribbon_d']:im[(x,y)]=RIBD
    out=Image.new('RGBA',(32,40));out.paste(Image.fromarray(a.copy(),'RGBA'),(0,0))
    for (x,y),c in im.items():
        if 0<=x<32 and 0<=y<40:out.putpixel((x,y),c+(255,))
    return out
# ---- 젖소: 청록 저고리 + 살구색 치마 (사진 1)
cow=dict(
 clear=[(5,26,32,39)],
 hair={1:(12,19),2:(10,21),3:(9,22),4:(8,23),5:(8,23),6:(8,23),7:(9,22),8:(10,21),9:(11,20),10:(12,19),11:(12,19),12:(12,19),13:(12,19),14:(12,19)},
 ribbon=[(8,4),(9,4),(7,5),(8,5),(8,6),(7,7),(7,8),(7,9),(7,10),(7,11),(7,12),(6,13)],
 ribbon_d=[(8,7),(8,8),(8,9),(8,10),(8,11),(6,12)],
 dress=dict(sk=(222,176,158),jg=(84,132,152),jgD=(66,108,130),skD=(200,152,138),hemc=(62,66,116),cuff=(240,224,210),gor=(104,62,46),collar=(104,70,54),
   jrows={32:(11,20),33:(7,24),34:(7,24)},srows={35:(9,22),36:(8,23),37:(7,24)},hemrow=(38,(6,25)),shoerow=39,sx=[9,10,20,21][:2]+[19,20]))
# ---- 용: 다홍 저고리 + 녹색 치마 (사진 2)
dra=dict(
 clear=[(6,25,30,39)],
 hair={0:(12,19),1:(10,21),2:(8,23),3:(8,23),4:(8,23),5:(8,23),6:(9,22),7:(10,21),8:(12,19),9:(12,19),10:(12,19)},
 ribbon=[(8,3),(9,3),(7,4),(8,4),(8,5),(7,6),(7,7),(7,8),(6,9),(6,10)],
 ribbon_d=[(8,6),(8,7),(8,8),(7,9)],
 dress=dict(sk=(86,124,100),jg=(168,40,58),jgD=(144,30,48),skD=(66,100,80),hemc=(52,60,96),cuff=(244,206,200),gor=(52,76,180),collar=(40,48,104),
   jrows={30:(11,20),31:(7,24),32:(7,24)},srows={33:(9,22),34:(8,23),35:(8,23),36:(7,24),37:(7,24)},hemrow=(38,(6,25)),shoerow=39,sx=[10,11,19,20]))
cow['dress']['sx']=[10,11,19,20]
for n,s in (('v_cow',cow),('v_dragon',dra)):
    build(n,s).save('jumo_%s.png'%n)
