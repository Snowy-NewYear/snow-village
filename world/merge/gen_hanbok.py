from PIL import Image
import numpy as np
B='/home/claude/chars/characters'
CF={'rabbit':((232,96,106),(255,226,140),(60,40,52)),'pig':((86,140,226),(255,250,232),(70,44,52)),'mouse':((74,170,120),(255,226,196),(54,40,56)),'dog':((150,110,216),(214,242,228),(66,44,50))}
def lum(p):return .3*p[0]+.59*p[1]+.11*p[2]
def sh(c,d):return tuple(max(0,min(255,v+d)) for v in c)
def dress(name):
    ch,jg,hair=CF[name]
    src=Image.open(f'{B}/{name}/{name}_walk_sheet_128x128.png').convert('RGBA')
    out=Image.new('RGBA',(128,32),(0,0,0,0))
    for f in range(4):
        fr=src.crop((f*32,64,f*32+32,96));a=np.array(fr)
        al=a[:,:,3]>0;ys,xs=np.nonzero(al);ty,by=ys.min(),ys.max()
        w=al.sum(1);mw=w.max();ymx=int(np.argmax(w))
        he=ymx
        while he+1<=by and w[he+1]>=.62*mw:he+=1
        if by-he<4:he=by-6
        mid=he+3
        row=al[mid];idx=np.nonzero(row)[0]
        # 가장 긴 연속 구간 = 몸
        runs=[];s=idx[0];pv=idx[0]
        for x in idx[1:]:
            if x!=pv+1:runs.append((s,pv));s=x
            pv=x
        runs.append((s,pv));x0,x1=max(runs,key=lambda r:r[1]-r[0])
        res=a.copy();K=lambda p:lum(p)<125
        def setp(x,y,c):
            if 0<=x<32 and 0<=y<32:res[y,x]=c+(255,)
        OL=(92,52,52)
        for y in range(he+1,by+1):
            r=y-he;ext=0 if r<=3 else min(2,(r-3)//2+1)
            for x in range(x0-1-ext,x1+2+ext):
                inside=0<=x<32 and al[y,x]
                edge=(x==x0-1-ext or x==x1+1+ext)
                if edge and (r>3):
                    if not (inside and K(a[y,x])):setp(x,y,OL)
                    continue
                if inside:
                    if K(a[y,x]) and x in(x0-1,x1+1):continue
                if r<=3:
                    if inside:setp(x,y,sh(jg,12 if r==1 else 0))
                else:
                    if y==by:c=sh(ch,-35)
                    elif r==4:c=sh(ch,18)
                    else:c=ch
                    setp(x,y,c)
        for y in range(he+2,he+5):setp(x1-2,y,(226,64,90))        # 고름
        setp(x1-1,he+1,(255,255,255))                                  # 동정
        for y in (he+2,he+3):setp(x0,y,sh(ch,10))                      # 끝동
        sx=(x1+1-2) if f%2 else (x0+2)                                 # 버선/신
        for dx in (0,1):setp(sx+dx,by+1,(250,244,236));setp(sx+dx,by,(250,244,236))
        # 댕기 머리 (머리 뒤쪽 = 왼쪽)
        hy0=ty+4;hy1=min(he,ty+14)
        hx0=min(np.nonzero(al[y])[0].min() for y in range(hy0,hy1+1))
        lay=np.zeros_like(res);top=ty+7;bot=min(by-1,he+4)
        for y in range(top,bot+1):
            sw=(1 if (f%2 and y>(top+bot)//2) else 0)+(1 if (not f%2 and y>bot-3) else 0)*0
            c=hair if (y-top)%3 else sh(hair,34)
            for x in (hx0-3-sw,hx0-2-sw,hx0-1-sw):
                if 0<=x<32:lay[y,x]=c+(255,)
        for y in range(bot-1,bot+2):
            for x in range(hx0-3,hx0):
                if 0<=x<32:lay[y,x]=(226,64,90,255)
        # 합성: 댕기(뒤) → 몸
        base=Image.alpha_composite(Image.fromarray(lay),Image.fromarray(res))
        out.alpha_composite(base,(f*32,0))
    return out
if __name__=='__main__':
    sheet=Image.new('RGBA',(128,32*4),(205,225,240,255))
    for i,n in enumerate(CF):
        im=dress(n);im.save(f'/home/claude/merge/hb_{n}.png');sheet.alpha_composite(im,(0,i*32))
    sheet.resize((sheet.width*4,sheet.height*4),Image.NEAREST).save('/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/hb.png')
