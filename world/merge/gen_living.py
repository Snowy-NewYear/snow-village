# 광장 주변 동물: 생활한복(저고리+바지) 입히기. 실루엣 안쪽만 칠해서 포즈가 달라도 맞음
from PIL import Image
import numpy as np
B='/home/claude/chars/characters/'
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
CFG={ # name:(frame, view, 저고리 rows, 바지 rows, 저고리색, 바지색, 고름색)
 'tiger':(0,'front',(25,27),(28,31),(70,96,146),(238,228,204),(226,70,86)),
 'horse':(1,'back',(23,26),(27,31),(120,152,112),(238,228,204),None),
 'sheep':(1,'back',(21,25),(26,29),(150,178,210),(150,134,176),None),
 'rabbit':(3,'side',(24,26),(27,31),(226,130,122),(104,134,146),(255,240,220)),
}
for n,(f,view,jr,br,jc,bc,gc) in CFG.items():
    sheet=Image.open(B+n+'/'+n+'_idle_sheet_128x32.png').convert('RGBA')
    # 같은 모양인 프레임(앞=0, 뒤=1, 옆=2,3)만 각 프레임 위치에 맞춰 입힘
    for fr in range(4):
        if fr!=f:continue
        a=np.array(sheet.crop((fr*32,0,fr*32+32,32)))
        al=a[:,:,3]>0
        for y in range(jr[0],br[1]+1):
            xs=np.nonzero(al[y])[0]
            if not len(xs):continue
            inj=jr[0]<=y<=jr[1]
            c0=jc if inj else bc
            for x in range(xs.min(),xs.max()+1):
                if not al[y,x]:continue
                p=a[y,x][:3]
                if lum(p)<118 and (x in(xs.min(),xs.max()) or y==br[1]):continue   # 외곽선 유지
                if lum(p)<95:continue
                c=c0
                if inj and (x+y)%5==0:c=sh(c,-18)
                if not inj and y==br[1]-0 and False:pass
                a[y,x]=c+(255,)
        # 바지 아랫단 대님(발목 묶음)
        yy=br[1]-1
        xs=np.nonzero(al[yy])[0]
        for x in xs:
            if not (x in(xs.min(),xs.max())) and lum(a[yy,x][:3])>=95 and tuple(a[yy,x][:3])==bc:a[yy,x]=sh(bc,-45)+(255,)
        if view=='front':
            y0=jr[0];xs=np.nonzero(al[y0])[0];cx=(xs.min()+xs.max())//2
            for x in (cx,cx+1):a[y0,x]=(255,252,244,255)           # 동정
            for y in (y0+1,y0+2):a[y,cx+1]=gc+(255,)               # 고름
        elif view=='side' and gc:
            y0=jr[0];xs=np.nonzero(al[y0])[0];a[y0,xs.max()-2]=gc+(255,);a[y0+1,xs.max()-2]=gc+(255,)
        elif view=='back':
            ys=range(jr[0],jr[1]+1)
            for y in ys:
                xs=np.nonzero(al[y])[0];cx=(xs.min()+xs.max())//2
                a[y,cx]=sh(jc,-28)+(255,)                          # 등솔기
        sheet.paste(Image.fromarray(a),(fr*32,0))
    sheet.save('dressed/sp_%s.png'%n)
