# 눈꽃당 원본 이미지로 만든 작은 별채 + 풍등 만들기 부스
from PIL import ImageOps
_H=Image.open('/home/claude/merge/hall_ref.png').convert('RGBA')
_L0=_H.crop((0,99,74,209));_la=np.array(_L0);_la[:17,52:]=0;_L0=Image.fromarray(_la)   # 귀처럼 솟은 장식 제거
_keep=[x for x in range(52) if x%9 in (0,2,4,6,8)]+list(range(52,74))   # 추녀(처마 끝) 구간 폭을 줄임
_L=Image.new('RGBA',(len(_keep),110),(0,0,0,0))
for _i,_x in enumerate(_keep):_L.alpha_composite(_L0.crop((_x,0,_x+1,110)),(_i,0))
_R=ImageOps.mirror(_L);_HW=_L.width
_M=Image.new('RGBA',(_HW*2,110),(0,0,0,0));_M.alpha_composite(_L,(0,0));_M.alpha_composite(_R,(_HW,0))
# 지붕 윗선이 가운데서 잘려 보이지 않도록 용마루 한 줄
_a=np.array(_M)
for _x in range(_HW-4,_HW+4):
    for _y in range(10,22):
        if _a[_y,_x,3]==0 and _a[_y+1,_x,3]>0:
            _a[_y,_x]=(250,246,252,255);break
_M=Image.fromarray(_a)
def annex(name,cx,y):
    s=S(_HW*2,110);s.a=np.array(_M);reg(name,s,cx-_HW,y,y+110,None);o=OBJ[-1];o['sy']=y+110;o['fix']=1
    PHBLW.append([cx-_HW+14,y+110-34,cx+_HW-14,y+108]);return o
# ---- 풍등 부스
def lbooth(name,cx,by):
    G0=Image.open('/home/claude/kite/o_gstall.png').convert('RGBA');a=np.array(G0)
    DK=(92,62,52,255)
    # 내부 비우기 (빨간 등, 고구마, 화로)
    for y in range(18,46):
        for x in range(6,78):
            if tuple(a[y,x][:3]) not in ((92,62,52),) and a[y,x,3]>0 and not (y>=44 and tuple(a[y,x][:3])==(115,61,47)):
                if 17<y<46:a[y,x]=DK
    base=Image.fromarray(a)
    W=132;B=Image.new('RGBA',(W,66),(0,0,0,0))
    B.alpha_composite(base.crop((0,0,30,66)),(0,0));B.alpha_composite(base.crop((54,0,84,66)),(W-30,0))
    for k in range(3):B.alpha_composite(base.crop((30,0,54,66)),(30+24*k,0))
    b=np.array(B)
    def px(x,y,c):
        if 0<=x<W and 0<=y<66:b[y,x]=(*c,255)
    OR=(255,170,66);OR2=(236,128,52);CR=(255,238,186);GL=(255,214,120);HL=(255,250,226)
    def hang(x,top,h,w=9):
        for y in range(top-4,top):px(x+w//2,y,(150,110,50))
        for yy in range(h):
            for xx in range(w):
                c=OR if 1<=yy<h-1 else CR
                if xx==0 or xx==w-1:c=OR2
                if 3<=yy<h-3 and 3<=xx<=w-4:c=CR if (xx+yy)%5 else HL
                px(x+xx,top+yy,c)
        px(x+w//2,top+h,(222,66,74));px(x+w//2,top+h+1,(222,66,74))
    for hx,tp,hh in ((12,22,13),(32,20,15),(56,22,13),(80,20,15),(104,22,13),(120,24,11)):hang(hx,tp,hh)
    # 카운터 위 풍등 상자
    def box(x0,y0,w=11,h=11):
        for yy in range(h):
            for xx in range(w):
                c=CR
                if xx in(0,w-1) or yy in(0,h-1):c=OR2
                elif xx in(1,w-2) or yy in(1,h-2):c=OR
                px(x0+xx,y0+yy,c)
        px(x0+w//2,y0+h//2,HL);px(x0+w//2-1,y0+h//2,GL);px(x0+w//2+1,y0+h//2,GL)
    for bx in (9,22,92,106,119):box(bx,34,10,11)
    B=Image.fromarray(b)
    # 점원(뱀): 카운터 뒤
    sn=Image.open('/home/claude/wish/v_snake.png').convert('RGBA');B.alpha_composite(sn,(W//2-16,10))
    # 카운터(앞면)를 다시 덮기
    ctr=Image.new('RGBA',(W,66),(0,0,0,0));ctr.alpha_composite(base.crop((0,0,30,66)),(0,0));ctr.alpha_composite(base.crop((54,0,84,66)),(W-30,0))
    for k in range(3):ctr.alpha_composite(base.crop((30,0,54,66)),(30+24*k,0))
    cr=ctr.crop((0,46,W,66));B.alpha_composite(cr,(0,46))
    # 위로 떠오르는 풍등
    FH=48;full=Image.new('RGBA',(W,66+FH),(0,0,0,0));full.alpha_composite(B,(0,FH))
    fa=np.array(full)
    def lant(x,y,w=9,h=12):
        for yy in range(-2,h+2):
            for xx in range(-2,w+2):
                inside=0<=xx<w and 0<=yy<h
                if inside:
                    c=CR if 3<=xx<=w-4 and 3<=yy<=h-4 else OR
                    if xx in(0,w-1) or yy in(0,h-1):c=OR2
                    if xx==w//2 and yy==h//2:c=HL
                    fa[y+yy,x+xx]=(*c,255)
                else:
                    d=max(-xx,xx-w+1,-yy,yy-h+1)
                    if d<=2 and fa[y+yy,x+xx,3]==0:fa[y+yy,x+xx]=(255,214,120,90 if d==1 else 50)
    for lx,ly,lw,lh in ((20,16,11,15),(60,2,13,17),(98,18,10,14)):lant(lx,ly,lw,lh)
    full=Image.fromarray(fa)
    s=S(W,66+FH);s.a=np.array(full)
    x0=cx-W//2;y0=by-FH
    reg(name,s,x0,y0,by+66,None);o=OBJ[-1];o['sy']=by+66;o['fix']=1
    PHBLW.append([x0+8,by+44,x0+W-8,by+64]);return o

# ---- 널뛰기 (목업)
def neol(name,cx,by):
    W,H=110,74;s=S(W,H)
    SD=(150,100,52);SL=(214,160,92);ST=(236,204,120);ST2=(206,166,84);SK=(120,84,50)
    # 짚단 받침
    for yy,xx in zip(*np.where(s.ell(55,H-14,17,11))):s.px(xx,yy,ST if yy<H-16 else ST2)
    for xx in range(40,71,6):s.line(xx,H-24,xx,H-4,SK)
    # 널판 (왼쪽이 높게)
    for t in range(0,101):
        x=5+t;y=int(H-48+ (t/100.0)*14)
        for k in range(4):s.px(x,y+k,SL if k<2 else SD)
    s.outline((86,58,40))
    # 캐릭터
    tg=Image.open('/home/claude/kite/v_tiger.png').convert('RGBA');rb=Image.open('/home/claude/kite/v_rabbit.png').convert('RGBA')
    im=s.img();im.alpha_composite(tg,(-4,H-48-40+2-14));im.alpha_composite(rb,(W-32+2,H-34-40+4))
    s.a=np.array(im)
    reg(name,s,cx-W//2,by-H,by,None);o=OBJ[-1];o['sy']=by;o['fix']=1
    PHBLW.append([cx-W//2+30,by-18,cx+W//2-30,by-2]);return o

# ---- 윷놀이 위 기와 지붕 (눈꽃당 그림 조각을 늘려서)
def yut_roof(name,cx,ytop,W=300):
    H0=_H.crop((0,99,80,209))
    ka=[x for x in range(52) if x%9 in (0,2,4,6,8)]   # 추녀 줄이기
    cols=[H0.crop((x,14,x+1,62)) for x in ka]+[H0.crop((x,14,x+1,62)) for x in range(52,72)]
    mid=[H0.crop((x,14,x+1,62)) for x in range(66,72)]
    half=W//2
    left=cols[:]
    while len(left)<half:left.append(mid[len(left)%len(mid)]) if False else left.insert(len(ka)+20,mid[len(left)%len(mid)])
    left=left[:half]
    img=Image.new('RGBA',(W,48),(0,0,0,0))
    for i,c in enumerate(left):img.alpha_composite(c,(i,0))
    R=ImageOps.mirror(img.crop((0,0,half,48)));img.alpha_composite(R,(half,0))
    s=S(W,48);s.a=np.array(img);reg(name,s,cx-half,ytop,ytop+48,None);o=OBJ[-1];o['sy']=ytop+49;o['fix']=1
    PHO.append(o)
    # 기둥 두 개
    pil=_H.crop((53,58,61,94))
    for k,px in enumerate((cx-half+40,cx+half-48)):
        s2=S(8,36);s2.a=np.array(pil);reg(f'{name}_p{k}',s2,px,ytop+44,ytop+80,None);o2=OBJ[-1];o2['sy']=ytop+80;o2['fix']=1;PHO.append(o2)

# ---- 윷놀이 위 기와 지붕 (별채 지붕을 가로로 늘려 사용)
def yroof(name,cx,eave_y,W=300):
    half=_M.crop((0,14,51,62));hw=half.width;ext=(W//2)-hw
    sl=_M.crop((30,14,40,62));k=ext//10+1
    L=Image.new('RGBA',(hw+k*10,48),(0,0,0,0));L.alpha_composite(half.crop((0,0,30,48)),(0,0))
    for i in range(k):L.alpha_composite(sl,(30+i*10,0))
    L.alpha_composite(half.crop((30,0,51,48)),(30+k*10,0))
    R=ImageOps.mirror(L);Wf=L.width*2;im=Image.new('RGBA',(Wf,48),(0,0,0,0));im.alpha_composite(L,(0,0));im.alpha_composite(R,(L.width,0))
    s=S(Wf,48);s.a=np.array(im);reg(name,s,cx-Wf//2,eave_y-48,eave_y+2,None);o=OBJ[-1];o['sy']=eave_y+2;o['fix']=1
    return o
def pillar(name,x,y0,y1):
    h=y1-y0;s=S(6,h)
    for yy in range(h):
        s.px(0,yy,(110,40,34));s.px(1,yy,(178,64,46));s.px(2,yy,(200,86,60));s.px(3,yy,(178,64,46));s.px(4,yy,(150,52,40));s.px(5,yy,(110,40,34))
    for xx in range(-1,7):s.px(xx,h-1,(86,60,52))
    reg(name,s,x,y0,y1,None);o=OBJ[-1];o['sy']=y1;o['fix']=1;return o
