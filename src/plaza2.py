# 중앙 광장: 소나무 둘레로 둥글게 모인 풍등 작업대
import json as _j,shutil as _sh
_LO={o['name']:o for o in _j.load(open('/home/claude/lantern/objs.json'))}
from PIL import Image as _PI
_t=_PI.open('/home/claude/lantern/o_tab.png').convert('RGBA');_t2=_PI.new('RGBA',(56,32),(0,0,0,0));_t2.alpha_composite(_t.crop((0,0,56,28)),(0,0));_t2.alpha_composite(_t.crop((0,34,56,38)),(0,28));_t2.save('/home/claude/lantern/o_tabS.png')
_LO0={'tabS':dict(name='tabS',x=190,y=170,w=56,h=32,sy=170+32,block=[192,186,244,200])}
def put(n,x,y,tag):
    y+=10;x-=36
    if n=='tabS':_LO.update(_LO0)
    o=_LO[n];_sh.copy(f'/home/claude/lantern/o_{n}.png',f'/home/claude/merge/ph/o_{tag}_{n}.png')
    ddx=x-o['x'];ddy=y-o['y']
    PHO.append(dict(name=f'{tag}_{n}',x=x,y=y,sy=o['sy']+ddy,w=o['w'],h=o['h'],block=None,fix=1))
    b=o.get('block')
    if b:PHBLW.append([b[0]+ddx,b[1]+ddy,b[2]+ddx,b[3]+ddy])
def vend(n,x,y):
    y+=10;x-=36
    _sh.copy(f'/home/claude/lantern/v_{n}.png',f'/home/claude/merge/ph/o_lv_{n}.png')
    PHO.append(dict(name=f'lv_{n}',x=x-16,y=y-38,sy=y,w=32,h=40,block=None,fix=1))
# 둥근 배치: (작업대 x,y, 사람, 풍등 목록)
import random as _r
_r.seed(11)
def vend(n,x,y):
    y+=10
    _sh.copy(f'/home/claude/lantern/v_{n}.png',f'/home/claude/merge/ph/o_lv_{n}.png')
    pass
_T=((690,524,'horse'),(748,524,'mouse'),(718,552,'sheep'),(776,552,'chicken'))
for _i,(_tx,_ty,_npc) in enumerate(_T):
    put('tabS',_tx,_ty+6,f'rt{_i}');vend(_npc,_tx-8,_ty+14)
put('rack',740,456,'rr');put('rack',812,456,'rr2')
# 풍등 무더기: 서로 겹치게
_CL=[(668,556,['lB','lA','lE']),(834,560,['lC','lB','lS']),(828,516,['lA','lS']),(676,512,['lE','lA'])]
_OF=[(0,0),(11,6),(-9,9),(6,-10)]
_k=0
for _cx,_cy,_L in _CL:
    for _j,_n in enumerate(_L):
        put(_n,_cx+_OF[_j][0],_cy+_OF[_j][1],f'rl{_k}');_k+=1

# ---- 풍등 무리 뒤 배경: 작은 기와집 + 담 + 수레 + 항아리 + 수풀
from PIL import Image as _P
DXB=-36
_WSi=_P.open('/home/claude/pond/o_wall.png').convert('RGBA')
def _bg(name,img,x,y,sy,block=None):
    x+=DXB
    s=S(img.width,img.height);s.a=np.array(img);reg(name,s,x,y,y+img.height,None);o=OBJ[-1];o['sy']=sy;o['fix']=1;PHO.append(o)
    if block:PHBLW.append([block[0]+DXB,block[1],block[2]+DXB,block[3]])
def _pr(name,img,x,y,sy,block=None):
    s=S(img.width,img.height);s.a=np.array(img);reg(name,s,x,y,y+img.height,None);o=OBJ[-1];o['sy']=sy;o['fix']=1;PHO.append(o)
    pass  # 꾸밈 소품: 충돌 제거
_ct=_P.open('/home/claude/market/o_cart.png').convert('RGBA');_ct=_ct.resize((int(_ct.width*.85),int(_ct.height*.85)),_P.NEAREST)
_jd=_P.open('/home/claude/market/o_jangdok.png').convert('RGBA')
_ccx=790+_ct.width//2;_jcx=818+_jd.width//2
_jcx-=46
_pr('pcart1',_ct,_jcx-_ct.width//2,670-_ct.height,670,[_jcx-_ct.width//2+4,650,_jcx-_ct.width//2+_ct.width-4,668])
_RSY=[o['sy'] for o in PHO if o['name']=='rr2_rack'][0]
_pr('pjd1',_jd,_ccx-_jd.width//2,490-_jd.height,_RSY-3,[_ccx-_jd.width//2+2,474,_ccx-_jd.width//2+_jd.width-2,488])
_pr('pjd2',_P.open('/home/claude/market/o_jarpair.png').convert('RGBA'),828,740-28,740,[830,726,870,738])
for _i,(_x,_y) in enumerate(((600,470),(842,520),(552,800))):
    shrub(f'bgsh{_i}',_x,_y-22,34,22);PHO.append(OBJ[-1]);OBJ[-1]['sy']=_y;OBJ[-1]['fix']=1
# 우측 하단 아주 작은 소나무


# 책상 밑 멍석 (넓게)
_m0=_P.open('/home/claude/market/o_mat0.png').convert('RGBA')
_mw,_mh=176,64;_mm=_P.new('RGBA',(_mw,_mh),(0,0,0,0))
for _x in range(0,_mw,_m0.width):
    for _y in range(0,_mh,_m0.height):_mm.alpha_composite(_m0,(_x,_y))
_mm=_mm.crop((0,0,_mw,_mh))
_ma=np.array(_mm)
for _y in range(_mh):
    for _x in range(_mw):
        if _x in(0,_mw-1) or _y in(0,_mh-1):_ma[_y,_x]=(150,104,56,255)
_pr('pbigmat',_P.fromarray(_ma),638,546,546)
# 지푸라기 세운 것 (파란 원)
for _i,(_n,_x,_y) in enumerate((('haystack',578,650),('hay3',630,654))):
    _h=_P.open(f'/home/claude/tteok/o_{_n}.png').convert('RGBA');_pr(f'phay{_i}',_h,_x,_y-_h.height,_y,[_x+8,_y-12,_x+_h.width-8,_y])
# 우측 하단: 중앙 큰 소나무와 같은 모양(작게)
_bp=_P.open('/home/claude/merge/bigpine_src.png').convert('RGBA');_bp=_bp.resize((int(_bp.width*.42),int(_bp.height*.42)),_P.NEAREST)
_pr('bigpine2',_bp,850-_bp.width//2,786-_bp.height,786,[850-10,774,850+10,785])
