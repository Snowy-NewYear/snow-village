# 잎 없는 겨울나무 (가지만, 가지 위에 눈)
def bare(name,x,y,sc=1.0,v=0):
    w=int(80*sc);h=int(96*sc);s=S(w,h);rnd=random.Random(int(x*7+y*13+v))
    TR=(86,60,52);TL=(122,88,70);TD=(58,40,40);SN=C['sn'];SN2=C['sn2']
    def seg(x0,y0,x1,y1,th):
        s.line(x0,y0,x1,y1,TR)
        if th>=2:s.line(x0+1,y0,x1+1,y1,TD);
        if th>=3:s.line(x0-1,y0,x1-1,y1,TL)
    def br(x0,y0,ang,ln,d):
        if d>4 or ln<4:return
        x1=x0+math.cos(ang)*ln;y1=y0-math.sin(ang)*ln
        seg(round(x0),round(y0),round(x1),round(y1),3 if d==0 else (2 if d<3 else 1))
        k=2 if d<3 else 2
        for i in range(k):
            da=rnd.uniform(.35,.8)*(1 if i==0 else -1)
            br(x1,y1,ang+da,ln*rnd.uniform(.62,.78),d+1)
        if d>=1 and rnd.random()<.5:br(x1,y1,ang+rnd.uniform(-.2,.2),ln*.5,d+2)
    cx=w*.5
    br(cx,h-1,math.pi/2+(.08 if v else -.08),h*.34,0)
    # 눈: 위가 비어있는 가지 픽셀을 흰색으로
    a=s.a.copy()
    for yy in range(1,h):
        for xx in range(w):
            if a[yy,xx,3] and not a[yy-1,xx,3] and yy<h*.8 and rnd.random()<.72:
                s.px(xx,yy-1,SN if rnd.random()<.7 else SN2)
                if rnd.random()<.4:s.px(xx,yy,SN2)
    # 뿌리 쪽 눈 덩어리
    for xx in range(int(cx)-6,int(cx)+7):
        if abs(xx-cx)<5 or rnd.random()<.5:s.px(xx,h-1,SN2)
    s.outline((52,38,40))
    reg(name,s,x,y,y+h-1,[int(x+cx)-4,y+h-10,int(x+cx)+5,y+h])
