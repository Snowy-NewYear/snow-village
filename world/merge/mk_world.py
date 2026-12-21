import sys,json,base64,os
sys.path.insert(0,'/home/claude/merge')
from layout import *
def b(p):return 'data:image/png;base64,'+base64.b64encode(open(p,'rb').read()).decode()
t=open('/home/claude/merge/tpl_world.html').read()
ORG={n:[*org(n),*GRID[n]] for n in GRID}
PHO=json.load(open('/home/claude/merge/ph_objs.json'))
_DROP={'tt0','tt2','tt6','ph4','ph2','wt2','kt7'};PHO=[o for o in PHO if o['name'] not in _DROP]
for _o in PHO:
    if _o['name']=='pwl':_o['sy']=690
_WSH=24
for _o in PHO:
    if 620<=_o['x']<=870 and 440<=_o['y']<=620 and (_o['name'][:2] in('rt','rr','rl') or _o['name'] in('pbigmat','pjd1')):
        _o['y']-=_WSH;_o['sy']-=_WSH
_tw=json.load(open('/home/claude/merge/twall.json'));PHO.append(dict(name='twall',x=_tw['x'],y=_tw['y'],sy=_tw['sy'],w=_tw['w'],h=_tw['h'],block=None,fix=1))
# 담·밭은 그리는 순서(sy)를 막힌 바닥선(WALLS)에 맞춤: 담 위쪽(뒤)에 선 캐릭터가 담에 가려지게
_SYFIX={'pwl':734,'twall':933,'scfield':738}
for _o in PHO:
    if _o['name'] in _SYFIX:_o['sy']=_SYFIX[_o['name']]
PHIM={o['name']:b(f"/home/claude/merge/ph/o_{o['name']}.png") for o in PHO}
PHBL=[o['block'] for o in PHO if o.get('block')]

lx_,ly_=org('lantern');PHBL.append([lx_,ly_+206,lx_+2*TW,ly_+262])
ox,oy=org('gate');WY=oy+190
PHBL+=[[ox,WY+2,ox+196,WY+58],[ox+264,WY+2,ox+460,WY+58]]
GE=json.load(open('/home/claude/merge/gate_extra.json'));
for _b in GE['blkw']:
    if 470<=_b[1]<=613 and 625<=_b[0]<=860:_b[1]-=_WSH;_b[3]-=_WSH
for _g in GE['glow']:
    if 620<=_g[0]<=870 and 470<=_g[1]<=620:_g[1]-=_WSH
PHBL+=GE['blk']
CORR=[c["r"] for c in corridors()]+[[896,598,944,632],[258,824,366,902],[914,516,946,598],[914,630,946,728]];CORRRM=[c['r'] for c in corridors() if c['k']!='B']
px,py=org('plaza');PX=690;PY=958
ZPATCH=[('"name": "pilL", "x": 191, "y": 206, "sy": 266','"name": "pilL", "x": 191, "y": 206, "sy": 258'),('"name": "pilR", "x": 259, "y": 206, "sy": 266','"name": "pilR", "x": 259, "y": 206, "sy": 258'),('"name": "plB", "x": 384, "y": 236, "sy": 286, "w": 58, "h": 51, "block": [409, 277, 418, 287]','"name": "plB", "x": 364, "y": 236, "sy": 302, "w": 58, "h": 51, "block": [389, 277, 398, 287]'),
('"name": "pn1", "x": 424, "y": 236, "sy": 294, "w": 67, "h": 59, "block": [447, 283, 458, 295]','"name": "pn1", "x": 390, "y": 236, "sy": 294, "w": 67, "h": 59, "block": [413, 283, 424, 295]'),
('"name": "stab", "x": 298,','"name": "stab", "x": 286,'),('[406, 230, 442, 241], ',''),('[0, 0, 462, 74]','[0, 50, 462, 74]'),('[301, 190, 351, 202]','[289, 190, 339, 202]'),
('"name": "logs", "x": 352, "y": 112, "sy": 150','"name": "logs", "x": 330, "y": 98, "sy": 112'),('[354, 134, 402, 150]','[332, 122, 380, 138]')]
_z=open('/home/claude/merge/zones.js').read()
import re as _re
def _rm(z,mod,names):
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j
    seg=z[i:j]
    for nm in names:
        mm=_re.search(r'(, )?\{"name": "%s", [^}]*\}'%nm,seg)
        if not mm:print('noobj',mod,nm);continue
        txt=mm.group(0);bl=_re.search(r'"block": (\[[^\]]*\])',txt)
        seg=seg.replace(txt,'',1).replace('[, ','[').replace('[,','[')
        if bl:
            for pat in (', '+bl.group(1),bl.group(1)+', '):
                if pat in seg:seg=seg.replace(pat,'',1);break
    return z[:i]+seg+z[j:]
def _scale(z,mod,names,f):
    import io,base64 as _b64
    from PIL import Image as _I
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j;seg=z[i:j]
    for nm in names:
        mm=_re.search(r'\{"name": "%s", "x": (-?\d+), "y": (-?\d+), "sy": (-?\d+), "w": (\d+), "h": (\d+)'%nm,seg)
        if not mm:print('noscale',nm);continue
        x,y,sy,w,h=map(int,mm.groups());nw,nh=max(1,round(w*f)),max(1,round(h*f))
        nx=x+(w-nw)//2;ny=y+h-nh
        seg=seg.replace(mm.group(0),'{"name": "%s", "x": %d, "y": %d, "sy": %d, "w": %d, "h": %d'%(nm,nx,ny,sy,nw,nh),1)
        km=_re.search(r'"%s": "data:image/png;base64,([^"]+)"'%nm,seg)
        im=_I.open(io.BytesIO(_b64.b64decode(km.group(1)))).convert('RGBA').resize((nw,nh),_I.NEAREST)
        bf=io.BytesIO();im.save(bf,'PNG')
        seg=seg.replace(km.group(0),'"%s": "data:image/png;base64,%s"'%(nm,_b64.b64encode(bf.getvalue()).decode()),1)
    return z[:i]+seg+z[j:]
_z=_rm(_z,'kite',['pn4','pn5','plB','pn1','rk1'])
_z=_rm(_z,'kite',['rk0'])

_z=_rm(_z,'jeon',['tp0','tm1','tp2','tp3','tm4','tp5','tp6','tm7','tp8'])

_z=_rm(_z,'kite',['plaque']+['tp0','tm1','tp2','tp3','tm4','tp5','tp6','tm7','tp8']+['pn%d'%i for i in range(8)]+['bt%d'%i for i in range(6)]);_z=_rm(_z,'wish',['plaque','stairrail','railB','railC','shrub3','shrub4']);_z=_rm(_z,'jeon',['plaque']);_z=_rm(_z,'tteok',['plaque','fenceB','pn0','pn4','camC','pn3']);_z=_rm(_z,'market',['sign','sign'])
ZPATCH+=[("['tiger',122,170,","['tiger',122,136,"),("['dragon',160,172,","['dragon',160,138,"),("['rabbit',198,170,","['rabbit',198,136,"),("['kA',130,157,60","['kA',130,123,60"),("['kB',208,157,424,6","['kB',208,123,246,-45"),("['kC',168,159,122","['kC',168,125,122"),('const PX=110,PY=280;','const PX=110,PY=290;'),('g.drawImage(L.sign,0,0);',''),('g.drawImage(L.reel,v[1]+4,v[2]-15+b-hop)','g.drawImage(L.reel,v[1]+5,v[2]-9+b-hop)'),
 ('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAMCAYAAACwXJejAAAATElEQVR4XmOcpmL2n4EAYPx7PJ6gIiZCpoAAUYoYQW4K89ID6/h05RmGwTsevSHOJBaQVv6aQrAJ/NgcaJUIUfSxpR+ndcQ7nL7hBADfRBaRb/y7vwAAAABJRU5ErkJggg==','data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAKCAYAAACJxx+AAAAAVUlEQVR4XmNkYGBg2FCh8x9Eo4OAjiuMLCBJ74ot2OQZNjD4/GcByTBdr8dQ8PTmTbAYE7LMP81GMEYGYBNgAJtJ9DIB3WEgvqQmAwNDhw8DI6GAAgCb4iLXjT5K2wAAAABJRU5ErkJggg==')]
def _shift(z,mod,names,dy):
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j;seg=z[i:j]
    for nm in names:
        mm=_re.search(r'\{"name": "%s", "x": (-?\d+), "y": (-?\d+), "sy": (-?\d+)([^}]*)\}'%nm,seg)
        if not mm:print('noshift',nm);continue
        t=mm.group(0);u=t.replace('"y": %s,'%mm.group(2),'"y": %d,'%(int(mm.group(2))+dy),1).replace('"sy": %s'%mm.group(3),'"sy": %d'%(int(mm.group(3))+dy),1)
        bl=_re.search(r'"block": \[(\d+), (\d+), (\d+), (\d+)\]',t)
        if bl:
            a,b_,c,d=map(int,bl.groups());u=u.replace(bl.group(0),'"block": [%d, %d, %d, %d]'%(a,b_+dy,c,d+dy))
            ob='[%s, %s, %s, %s]'%bl.groups();nb='[%d, %d, %d, %d]'%(a,b_+dy,c,d+dy)
            seg=seg.replace(ob,nb)
        seg=seg.replace(t,u,1)
    return z[:i]+seg+z[j:]
def _shy(z,mod,nm,dy):
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j;seg=z[i:j]
    mm=_re.search(r'\{"name": "%s", "x": (-?\d+), "y": (-?\d+), "sy": (-?\d+)([^}]*)\}'%nm,seg);t=mm.group(0)
    u=t.replace('"y": %s,'%mm.group(2),'"y": %d,'%(int(mm.group(2))+dy),1).replace('"sy": %s'%mm.group(3),'"sy": %d'%(int(mm.group(3))+dy),1)
    bl=_re.search(r'"block": \[(-?\d+), (-?\d+), (-?\d+), (-?\d+)\]',t)
    if bl:
        a,b_,c,d=map(int,bl.groups());u=u.replace(bl.group(0),'"block": [%d, %d, %d, %d]'%(a,b_+dy,c,d+dy))
    seg=seg.replace(t,u,1);return z[:i]+seg+z[j:]
_z=_rm(_z,'market',['hanok_b'])
def _shx(z,mod,nm,dx):
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j;seg=z[i:j]
    mm=_re.search(r'\{"name": "%s", "x": (-?\d+)([^}]*)\}'%nm,seg);t=mm.group(0);u=t.replace('"x": %s,'%mm.group(1),'"x": %d,'%(int(mm.group(1))+dx),1)
    bl=_re.search(r'"block": \[(\d+), (\d+), (\d+), (\d+)\]',t);a,b_,c,d=map(int,bl.groups());nb='[%d, %d, %d, %d]'%(a+dx,b_,c+dx,d);u=u.replace(bl.group(0),'"block": '+nb)
    seg=seg.replace(t,u,1);return z[:i]+seg+z[j:]

def _setpos(z,mod,nm,x,y,blk=True):
    i=z.index("ZM['%s']=function"%mod);j=z.find("ZM['",i+10);j=len(z) if j<0 else j;seg=z[i:j]
    mm=_re.search(r'\{"name": "%s", "x": (-?\d+), "y": (-?\d+), "sy": (-?\d+), "w": (\d+), "h": (\d+), "block": \[[^\]]*\]\}'%nm,seg)
    w,h=int(mm.group(4)),int(mm.group(5))
    b=[x+6,y+h-10,x+w-6,y+h] if blk else [0,0,0,0]
    u='{"name": "%s", "x": %d, "y": %d, "sy": %d, "w": %d, "h": %d, "block": %s}'%(nm,x,y,y+h-1,w,h,b)
    seg=seg.replace(mm.group(0),u,1);return z[:i]+seg+z[j:]
_z=_shx(_z,'tteok','fw0',40)
_z=_shx(_z,'wish','wishtree',-90);_z=_shy(_z,'wish','wishtree',-30)
for _nm,_dx in (('cairnL',-50),('cairnL2',-26),('cairnR',-90),('cairnR2',-90)):_z=_shx(_z,'wish',_nm,_dx);_z=_shy(_z,'wish',_nm,-30)
for _nm,_x,_y,_b in (('cairnL',29,-3,False),('cairnL2',-1,59,False),('cairnR',190,10,True),('cairnR2',222,57,True)):_z=_setpos(_z,'wish',_nm,_x,_y,_b)
_z=_rm(_z,'wish',['camA','shrub0'])
_z=_rm(_z,'pond',['pine1','pine3','shrub1','shrub8','shrub7'])
# 저잣거리 옷 가게 뒤 소나무(tp9)는 매화·지붕에 반쯤 가려 가지 테두리만 떠 보여서 뺌
_z=_rm(_z,'market',['tp9'])
for _nm,_dx,_dy in (('pine0',-6,-31),('plum0',-34,-77),('pine2',-14,-77),('plum1',-22,9)):_z=_shx(_z,'pond',_nm,_dx);_z=_shy(_z,'pond',_nm,_dy)
for _nm in ('pine0','plum0','pine2'):
    _i=_z.index("ZM['pond']=function");_mm=_re.search(r'(\{"name": "%s", "x": -?\d+, "y": -?\d+, "sy": )(-?\d+)'%_nm,_z[_i:]);_s=_i+_mm.start(2);_z=_z[:_s]+'251'+_z[_s+len(_mm.group(2)):]
# 연못 아래 담 앞 매화(plum0)는 새로 그린 그림으로 교체: 밑동 눈 둔덕이 담 아래 눈길에 닿게 (pond_wall_trees.py)
import subprocess as _sp5
_sp5.run([sys.executable,'/home/claude/merge/pond_wall_trees.py'],check=True)
# 왼쪽 소나무(pine0)는 원래 그림 그대로, 5픽셀만 아래로
_z=_shy(_z,'pond','pine0',5)
for _nm,_png,_x,_by in (('plum0','pwt_plum.png',102,256),):
    from PIL import Image as _PIw
    _pth='/home/claude/merge/'+_png;_w,_h=_PIw.open(_pth).size
    _i=_z.index("ZM['pond']=function");_j=_z.find("ZM['",_i+10);_j=len(_z) if _j<0 else _j;_sg=_z[_i:_j]
    _m=_re.search(r'\{"name": "%s"[^{}]*\}'%_nm,_sg);_y=_by-_h
    _sg=_sg.replace(_m.group(0),'{"name": "%s", "x": %d, "y": %d, "sy": %d, "w": %d, "h": %d, "block": null}'%(_nm,_x,_y,_by-4,_w,_h),1)
    _m=_re.search(r'"%s": "data:image/png;base64,[^"]*"'%_nm,_sg)
    _sg=_sg.replace(_m.group(0),'"%s": "%s"'%(_nm,b(_pth)),1)
    _z=_z[:_i]+_sg+_z[_j:]
for _nm in ('shrub1','shrub2'):_z=_shx(_z,'wish',_nm,-50)
for _nm,_dx in (('runeA',-80),('runeB',-90)):_z=_shx(_z,'wish',_nm,_dx);_z=_shy(_z,'wish',_nm,-30)
for _nm in ('runeA','runeB'):
    _i=_z.index("ZM['wish']=function");_j=_z.find("ZM['",_i+10);_j=len(_z) if _j<0 else _j;_sg=_z[_i:_j]
    _m=_re.search(r'\{"name": "%s"[^{}]*\}'%_nm,_sg);_sg=_sg.replace(_m.group(0),_re.sub(r'"block": \[[^\]]*\]','"block": null',_m.group(0)),1);_z=_z[:_i]+_sg+_z[_j:]
ZPATCH+=[("const LAN=[[170, 23], [292, 23], [232, 14], [200, 53], [264, 51], [216, 41], [246, 37], [180, 89], [280, 85], [208, 22], [256, 20], [225, 63], [240, 76], [154, 48], [310, 44], [198, 72], [170, 122], [136, 132], [292, 112], [326, 126], [200, 134], [264, 128]]","const LAN=[[80, -7], [202, -7], [142, -16], [110, 23], [174, 21], [126, 11], [156, 7], [90, 59], [190, 55], [118, -8], [166, -10], [135, 33], [150, 46], [64, 18], [220, 14], [108, 42], [80, 92], [46, 102], [202, 82], [236, 96], [110, 104], [174, 98]]"),("HOL=[[227, 144]]","HOL=[[137, 114]]"),("STN=[[141, 184], [319, 184]]","STN=[[61, 154], [229, 154]]"),
 ("['rabbit',212,200,","['rabbit',104,170,"),("['snake',250,202,","['snake',178,172,"),
 ("sy=172+17*gz*Math.sin((a0+a1)/2)","sy=142+17*gz*Math.sin((a0+a1)/2)"),("g.ellipse(230,172,64*gz,17*gz","g.ellipse(140,142,64*gz,17*gz"),
 ("x=230+64*gz*Math.cos(a),y=172+17*gz*Math.sin(a)","x=140+64*gz*Math.cos(a),y=142+17*gz*Math.sin(a)"),
 ("x=230+Math.sin(ph*7+i*2.3)","x=140+Math.sin(ph*7+i*2.3)"),("y=166-ph*120","y=136-ph*120")]
_z=_scale(_z,'market',['pine2','pine3','pine4','pine5','plumA','plumB'],.7)
_z=_shx(_z,'market','house_l',228)
_z=_shx(_z,'tteok','camD',324)
_z=_shift(_z,'tteok',['camD'],-8)
_z=_rm(_z,'tteok',['tp6','field','field2','field3','fc','fg','fh','ca','cb','pL'])
_z=_rm(_z,'market',['pine2','pine3','plumA'])
_z=_shift(_z,'market',['house_l'],-8)
_z=_z
_z=_shift(_z,'tteok',['jang1','jar3','jar3e','jar3f','jang2','reedA','camD'],-10)
import pickle as _pk,io as _io,base64 as _b64
_KT=_pk.load(open('/home/claude/merge/kites.pkl','rb'))
def _kb64(k):
    f=_io.BytesIO();_KT[k].save(f,'PNG');return _b64.b64encode(f.getvalue()).decode()
def _kitepatch(z):
    i=z.index("ZM['kite']=function");j=z.find("ZM['",i+10);seg=z[i:j]
    for k in ('kA','kB','kC'):
        seg=_re.sub(r'"%s": "data:image/png;base64,[^"]*"'%k,'"%s": "data:image/png;base64,%s"'%(k,_kb64(k)),seg,count=1)
    seg=seg.replace('"kA": "data:','"kD": "data:image/png;base64,%s", "kE": "data:image/png;base64,%s", "kA": "data:'%(_kb64('kD'),_kb64('kE')),1)
    return z[:i]+seg+z[j:]
_z=_kitepatch(_z)
ZPATCH+=[("['kC',168,125,122,2,4.0,1]","['kD',168,125,122,2,4.0,1]"),("g.drawImage(L.kA,Math.round(kx),Math.round(ky))","g.drawImage(L.kE,Math.round(kx),Math.round(ky))")]

import re as _r2,base64 as _b64,io as _io
from PIL import Image as _PI2
def _plaza_back(z):
    import random as _rd
    i=z.index("ZM['plaza']=function");j=z.find("ZM['",i+10);seg=z[i:j]
    def dec(k):
        mm=_r2.search(r'"%s": "data:image/png;base64,([^"]*)"'%k,seg);return _PI2.open(_io.BytesIO(_b64.b64decode(mm.group(1)))).convert('RGBA'),mm.group(1)
    st,stb=dec('stage');bk,bkb=dec('back');fr,frb=dec('front')
    mat=_PI2.new('RGBA',(240,160),(0,0,0,0));P=mat.load();_rd.seed(3)
    x0,y0,x1,y1=20,14,220,148
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            e=min(x-x0,x1-x,y-y0,y1-y)
            if e<=1:c=(120,84,46)
            elif e<=4:c=(176,132,70) if (x//2+y//2)%2 else (160,118,62)
            else:
                u=(x+y)//3%2;v=(x-y)//3%2
                c=[(226,196,118),(208,174,96),(214,184,104),(196,160,84)][u*2+v]
                if y%7==0:c=(188,152,78)
                if _rd.random()<.04:c=(240,214,140)
            P[x,y]=c+(255,)
    for (cx,cy,dx,dy) in ((x0,y0,1,1),(x1,y0,-1,1),(x0,y1,1,-1),(x1,y1,-1,-1)):
        for a in range(4):
            for b_ in range(4-a):P[cx+dx*a,cy+dy*b_]=(0,0,0,0)
    mat.alpha_composite(st.crop((78,40,163,124)),(78,40))
    def b64(im):
        f=_io.BytesIO();im.save(f,'PNG');return _b64.b64encode(f.getvalue()).decode()
    blank=_PI2.new('RGBA',(240,160),(0,0,0,0))
    seg=seg.replace(stb,b64(mat),1).replace(bkb,b64(blank),1).replace(frb,b64(blank),1)
    seg=seg.replace("const NPC=[['monkey',47,58,2],['dog',47,112,2],['pig',193,58,1],['cow',193,112,1]];","const NPC=[['monkey',62,50,2],['dog',60,118,2],['pig',180,50,1],['cow',182,118,1]];",1)
    seg=seg.replace("const YL=[[['monkey',47,58,'내가 오늘 여기서 인생역전 한다'],['cow',193,112,'인생 여전이겠지']],[['dog',47,112,'인생은 하이리스크 하이리턴'],['pig',193,58,'이번 판 억까 레전드']]];","const YL=[[['monkey',62,50,'내가 오늘 여기서 인생역전 한다'],['cow',182,118,'인생 여전이겠지']],[['dog',60,118,'인생은 하이리스크 하이리턴'],['pig',180,50,'이번 판 억까 레전드']]];",1)
    import re as _r3
    seg=_r3.sub(r"const BL=\[\[[^;]*\]\];","const BL=[];",seg,count=1)
    seg=_r3.sub(r"const hit=\(x,y\)=>[^;]*;","const hit=(x,y)=>false;",seg,count=1)
    return z[:i]+seg+z[j:]
_z=_plaza_back(_z)

# ---- 담벼락 나무 밑동: 눈 더미 (공중부양 방지)
import numpy as _np
def _mound(w,H=12):
    a=_np.zeros((H,w,4),dtype=_np.uint8);cx=(w-1)/2.0;cy=H*0.62;ry=H*0.62;rx=w/2.0
    for y in range(H):
        for x in range(w):
            d=((x-cx)/rx)**2+((y-cy)/ry)**2
            if d>1 or y>H-1:continue
            if y<3:c=(252,249,254)
            elif (x+y)%2==0:c=(240,234,249)
            else:c=(246,241,252)
            if d>.72 and y>cy:c=(214,204,234)
            if y==H-1 or (d>.88 and y>cy*.8):c=(206,196,228)
            a[y,x]=(*c,255)
    return _PI2.fromarray(a,'RGBA')
def _foot(im,ox,oy):
    arr=_np.array(im.convert('RGBA'));al=arr[:,:,3]>40;ys=_np.where(al.any(axis=1))[0]
    if len(ys)==0:return None
    y1=ys[-1];xs=_np.where(al[max(0,y1-2):y1+1].any(axis=0))[0]
    return ox+float(xs.mean()),oy+int(y1)
_MD=[]
def _addm(nm,fx,fy,sy,wd):
    w=int(wd)|1;f=_io.BytesIO();_mound(w).save(f,'PNG')
    PHIM['mnd_'+nm]='data:image/png;base64,'+_b64.b64encode(f.getvalue()).decode()
    PHO.append(dict(name='mnd_'+nm,x=int(fx-w/2),y=int(fy-7),sy=sy+1,w=w,h=12,block=None,fix=1))
_SKIP={'gtL1','gtR0','gtR3'}
for o in list(PHO):
    n=o['name']
    if (n.startswith('gtL') or n.startswith('gtR') or n.startswith('tw')) and n not in _SKIP and not n.startswith('twall'):
        ft=_foot(_PI2.open(f"/home/claude/merge/ph/o_{n}.png"),o['x'],o['y'])
        if ft:_addm(n,ft[0],ft[1],o['sy'],max(30,min(46,o['w']*.5)))
_pi=_z.index("ZM['pond']=function");_pj=_z.find("ZM['",_pi+10);_ps=_z[_pi:_pj]
for _n in ('pine0','plum0','pine2','plum1'):
    _mm=_r2.search(r'\{"name": "%s", "x": (-?\d+), "y": (-?\d+), "sy": (-?\d+), "w": (\d+), "h": (\d+)'%_n,_ps)
    _im=_r2.search(r'"%s": "data:image/png;base64,([^"]*)"'%_n,_ps)
    if _mm and _im:
        _ox,_oy=org('pond');_i2=_PI2.open(_io.BytesIO(_b64.b64decode(_im.group(1))))
        ft=_foot(_i2,_ox+int(_mm.group(1)),_oy+int(_mm.group(2)))
        if ft:_addm('pd_'+_n,ft[0],ft[1],_oy+int(_mm.group(3)),max(30,min(46,int(_mm.group(4))*.5)))
# 담 앞 소나무(왼쪽 pine0·오른쪽 pine2)는 기둥이 짧아 눈 둔덕에 다 가려짐 → 둔덕을 7픽셀 내려 기둥이 보이게
for _o in PHO:
    if _o['name'] in ('mnd_pd_pine0','mnd_pd_pine2'):_o['y']+=7
# 떡국·정문 담 앞 소나무(gtL·gtR·tw)도 둔덕이 짧은 기둥을 가려서 7픽셀 내림 (소나무만: 초록이 많고 붉은 열매·분홍 꽃이 없는 그림)
import numpy as _np7
def _is_pine_only(pth):
    try:a=_np7.array(_PI2.open(pth).convert('RGBA')).astype(int)
    except Exception:return False
    op=a[:,:,3]>40;r,g,b_=a[:,:,0][op],a[:,:,1][op],a[:,:,2][op]
    if op.sum()<50:return False
    return ((g>r+12)&(g>=b_-6)).mean()>.12 and ((r>g+50)).mean()<.05
_seen7=set()
for _o in PHO:
    _n=_o['name']
    if _n.startswith('mnd_') and _n[4:].startswith(('gtL','gtR','tw')) and id(_o) not in _seen7 and _is_pine_only(f"/home/claude/merge/ph/o_{_n[4:]}.png"):
        _seen7.add(id(_o));_o['y']+=7;print('mound down',_n)

DECO_SNOWMEN=[(505,560),(895,610),(60,388),(430,684),(300,942),(1010,1002),(1300,962),(150,640)]
DECO_JARS=[(1050,862),(1288,880),(350,205),(1345,640),(196,676),(500,372),]
DECO_LAMPS=[(480,470),(480,800),(884,470),(884,800),(120,402),(380,402),(250,690),(200,1000),(1180,1000),(1345,420)]

import deco_props as _dc
def _addprop(nm,im,fx,fy,block=True,glow=None):
    PHIM[nm]=_dc._pil_b64(im);w,h=im.size
    PHO.append(dict(name=nm,x=int(fx-w/2),y=int(fy-h+2),sy=int(fy),w=w,h=h,block=None,fix=1))
    if block:PHBL.append([int(fx-6),int(fy-5),int(fx+6),int(fy+1)])
    if glow:GE['glow'].append(glow)
_sm,_=_dc.snowman();_jr,_=_dc.jars();_lp,_=_dc.lamp()
for _i,(_x,_y) in enumerate(DECO_SNOWMEN):_addprop('dsm%d'%_i,_sm,_x,_y)
for _i,(_x,_y) in enumerate(DECO_JARS):_addprop('djr%d'%_i,_jr,_x,_y)
import quest_props as _qp
from PIL import Image as _PI
_wd=lambda im:im.resize((int(im.width*1.3),im.height),_PI.NEAREST)
GE['blkw']=[r for r in GE['blkw'] if list(r)!=[830,726,870,738]]

_addprop('qboard',_wd(_qp.board()),771,400,block=False);_addprop('rboard',_wd(_qp.rank_board()),607,400,block=False)
_addprop('pboard',_qp.pet_board(),552,400,block=False);_addprop('fboard',_qp.fb_board(),826,400,block=False)  # 애완동물 자랑·건의함
# ---- 떡국 밭 빈 곳 채우기 + 왼쪽 울타리 위쪽 연장
import re as _re,json as _js,base64 as _b64,io as _io
from PIL import Image as _PI
_zt=open('/home/claude/merge/zones.js').read();_ti=_zt.index("ZM['tteok']");_tj=_zt.index("ZM['pond']");_tt=_zt[_ti:_tj]
_IMt,_=_js.JSONDecoder().raw_decode(_tt[_tt.index("const IM=")+9:])
_fld=_PI.open(_io.BytesIO(_b64.b64decode(_IMt['field'].split(',')[1]))).convert('RGBA')
def _fprop(nm,x0,y0,cx,w,sy):
    im=_fld.crop((cx,0,cx+w,32));_addprop(nm,im,x0+w/2,y0+30,block=False);PHO[-1]['sy']=sy
_tv=_PI.open(_io.BytesIO(_b64.b64decode(PHIM['tvf0'].split(',')[1]))).convert('RGBA') if 'tvf0' in PHIM else None
if _tv is not None:_addprop('tvf1',_tv.crop((0,0,16,23)),934,669,block=False);PHO[-1]['sy']=669
if _tv is not None:
    for _k,_fy in enumerate((765,813,861,893)):
        if _k<2:continue  # 입구: 0,1번 울타리 제거
        _addprop('tvg%d'%_k,_tv,934,_fy,block=False);PHO[-1]['sy']=_fy+4
# ---- 동숲풍 텃밭: 고랑 3줄, 작물 간격 일정
from PIL import ImageDraw as _ID
def _farm():
    W,H=168,62;im=_PI.new('RGBA',(W,H),(0,0,0,0));d=_ID.Draw(im) if hasattr(_ID,'Draw') else _ID.ImageDraw(im)
    SO,SD,SN,ED='#8a5a3b','#6e4630','#f6f1f8','#5a3a2a'
    for r in range(3):
        y=r*22
        d.rectangle([0,y+1,W-1,y+15],fill=ED);d.rectangle([1,y,W-2,y+16],fill=ED)
        d.rectangle([1,y+2,W-2,y+14],fill=SO)
        for x in range(2,W-2,6):d.line([x,y+13,x+3,y+13],fill=SD)
        for x in range(4,W-2,14):d.point((x,y+3),fill=SN)
        d.line([1,y+1,W-2,y+1],fill=SN)
        for c in range(8):
            cx=10+c*20
            if r==0:   # 양배추
                d.ellipse([cx-5,y-1,cx+5,y+9],fill='#2f7a3a');d.ellipse([cx-4,y,cx+4,y+8],fill='#8fd06a');d.ellipse([cx-2,y+1,cx+2,y+4],fill='#c6ee9a');d.point((cx,y+6),fill='#2f7a3a')
            elif r==1: # 무
                d.polygon([(cx-6,y+7),(cx-2,y-1),(cx,y+4),(cx+2,y-2),(cx+6,y+7)],fill='#4f9e48');d.ellipse([cx-3,y+5,cx+3,y+11],fill='#fffaf0');d.point((cx,y+7),fill='#e7d9c4')
            else:      # 당근
                d.polygon([(cx-5,y+6),(cx-2,y-1),(cx,y+3),(cx+2,y-1),(cx+5,y+6)],fill='#4f9e48');d.polygon([(cx-3,y+6),(cx+3,y+6),(cx,y+12)],fill='#ef8a3c')
    return im
_addprop('tfarm',_farm(),946+84,717,block=False);PHO[-1]['sy']=660

GE['glow']+=[[668,926,30],[712,926,30]]
for _i,(_x,_y) in enumerate(DECO_LAMPS):_addprop('dlp%d'%_i,_lp,_x,_y,glow=[_x,_y-30,46])
for _a,_b in ZPATCH:
    assert _a in _z,_a;_z=_z.replace(_a,_b)
_z=_z.replace('[289, 190, 339, 202], ','')
_z=_z.replace('"block": [278, 236, 314, 250]','"block": null').replace('[278, 236, 314, 250], ','').replace(', [278, 236, 314, 250]','')
# ---- 꾸밈 에셋(나무/풀/바위/등/짚단/항아리 등) 충돌 제거: 건물·울타리·가게 카운터만 막기
import re as _re4
_DECOR=_re4.compile(r'^(pn\d+|pl[A-Za-z]?\d*|plum\w*|pine\w*|oak\d+|cam\w*|shrub\w*|rk\d+|rock\w*|peb\d+|sh\d+|bt\d+|lmp\w*|jpile|bales|logs|firewood|fw\d+|pL|pR|sacks|reedA|scare|cairn\w*|rune\w*|bucket\d*|jrow|jar\w*|haystack\w*|hay\d*)$')
_rmrect=[]
def _unb(m):
    if _DECOR.match(m.group(2)):
        _rmrect.append(m.group(4));return m.group(1)+'null'
    return m.group(0)
_z=_re4.sub(r'(\{"name": "([^"]+)"[^{}]*?"block": )(\[[^\]]*\])',lambda m:_unb(type('M',(),{'group':lambda self,i:{0:m.group(0),1:m.group(1),2:m.group(2),4:m.group(3)}[i]})()),_z)
_nrm=0
for _r in set(_rmrect):
    for _p in (_r+', ',', '+_r):
        _nrm+=_z.count(_p);_z=_z.replace(_p,'')
print('decor unblocked',len(_rmrect),'rect-list removed',_nrm)

import re as _re3
_n3=len(_re3.findall(r'"name": "bales"[^}]*?"block": \[[^\]]*\]',_z));_z=_re3.sub(r'("name": "bales"[^}]*?"block": )\[[^\]]*\]',r'\1null',_z);print('bales',_n3)
_RMB=[[706,489,775,498],[778,489,847,498],[636,570,653,579],[645,570,662,579],[625,573,642,582],[800,568,817,577],[813,580,830,589],[790,569,800,573],[794,524,811,533],[804,522,814,526],[642,520,659,529],[653,526,670,535],[772,650,833,668]]
_i=_z.index("ZM['wish']=function");_j=_z.find("ZM['",_i+10);_j=len(_z) if _j<0 else _j;_sg=_z[_i:_j]
_sg=_sg.replace('BL=[[204, 146, 256, 174]','BL=[[114, 116, 166, 144]',1).replace('[65, 164, 89, 172], ','').replace('[53, 133, 64, 145], ','').replace('[289, 190, 339, 202], ','').replace('[289, 190, 339, 202]','[0,0,0,0]')
_z=_z[:_i]+_sg+_z[_j:]

GE['blkw']=[b for b in GE['blkw'] if list(b) not in _RMB]
GE['blkw']=[b for b in GE['blkw'] if list(b) not in [[365,472,382,484],[398,472,422,480],[384,448,420,460],[402,452,438,464]]]
GE['blkw'].extend([[948,684,1016,712],[972,652,1016,678]])

# ---- 길안내용 '에셋 발자국' 목록 (길찾기에서 피해서 가도록)
import json as _j5,re as _r5
DECO=[]
_skip=_r5.compile(r'field|mat|ground|board|path|rug|floor|plaque|glow',_r5.I)
for _zn in ['kite','wish','market','jeon','tteok','pond','plaza','lantern','hall']:
    _m=_z.find("ZM['%s']"%_zn)
    if _m<0 or _zn not in ORG:continue
    _e=_z.find("ZM[",_m+20);_e=len(_z) if _e<0 else _e;_tt=_z[_m:_e];_ko=_tt.find('OBJ=[')
    if _ko<0:continue
    try:_dec=_j5.JSONDecoder().raw_decode(_tt[_ko+4:])[0]
    except Exception as _ex:print('deco parse',_zn,_ex);continue
    _ox,_oy=ORG[_zn][0],ORG[_zn][1]
    for _o in _dec:
        if _skip.search(_o['name']) or _o['h']<24:continue
        DECO.append([int(_ox+_o['x']),int(_oy+_o['y']+_o['h']*.55),int(_ox+_o['x']+_o['w']),int(_oy+_o['y']+_o['h'])])
for _o in PHO:
    if _skip.search(_o['name']) or _o['h']<24 or _o['name'].startswith(('tsf','tvf','tvg','mvf','mtf')):continue
    DECO.append([int(_o['x']),int(_o['y']+_o['h']*.55),int(_o['x']+_o['w']),int(_o['y']+_o['h'])])
print('deco rects',len(DECO))
# ---- 소나무 가지 끝 잘림 고치기: 그림 틀에 닿아 세로로 잘린 가지 끝을 둥글게 (pine_edge_fix.py, 그림 크기는 그대로)
import pine_edge_fix as _pef,re as _re6,io as _io6,base64 as _b66
def _pefx(d):
    im=_PI.open(_io6.BytesIO(_b66.b64decode(d)));f,_,_=_pef.fix(im)
    if f is im:return None
    o=_io6.BytesIO();f.save(o,'PNG');return _b66.b64encode(o.getvalue()).decode()
_npf=[0]
def _pefr(m):
    r=_pefx(m.group(2))
    if r is None:return m.group(0)
    _npf[0]+=1;return '"%s": "data:image/png;base64,%s"'%(m.group(1),r)
_z=_re6.sub(r'"((?:pine|tp|tm|pn)\d+)": "data:image/png;base64,([^"]+)"',_pefr,_z)
for _o in PHO:
    _n=_o['name']
    if _re6.match(r'^(pine\w*|tp\d+|tm\d+|pn\d+|bt\d+|ep\d+|wpine)$',_n) and _n in PHIM and PHIM[_n].startswith('data:image/png;base64,'):
        _r=_pefx(PHIM[_n].split(',',1)[1])
        if _r:PHIM[_n]='data:image/png;base64,'+_r;_npf[0]+=1
print('pine edge fixed',_npf[0])
# ---- 떡집 떡메: 절구 그림 속 잘린 메를 지우고 옆에 통나무 떡메를 세워 둠(tteok_mallet.py, 그림 폭 +14)
import tteok_mallet as _tml
def _tmr(m):
    im=_tml.fix(_PI.open(_io6.BytesIO(_b66.b64decode(m.group(1)))));f=_io6.BytesIO();im.save(f,'PNG')
    return '"mortar": "data:image/png;base64,'+_b66.b64encode(f.getvalue()).decode()+'"'
_z,_nmt=_re6.subn(r'"mortar": "data:image/png;base64,([^"]+)"',_tmr,_z)
_z=_z.replace('"name": "mortar", "x": 362, "y": 138, "sy": 180, "w": 44,','"name": "mortar", "x": 362, "y": 138, "sy": 180, "w": 58,')
print('mortar mallet',_nmt)
# ---- 나무 표시: 뒤로 지나가면 반투명(tpl_world의 PHO 그리기에서 o.tr 사용). 그림으로 판별(tree_class.py)
import tree_class as _tcl
_TRX={'hallP','rr_rack','rr2_rack','tfarm','fboard'}  # 초록이 섞였지만 나무가 아닌 것
_ntr=0
for _o in PHO:
    _n=_o['name']
    if _n in _TRX or _n.startswith('mnd_') or _n not in PHIM or not PHIM[_n].startswith('data:image/png;base64,'):continue
    if _tcl.is_tree(_PI.open(_io6.BytesIO(_b66.b64decode(PHIM[_n].split(',',1)[1])))):_o['tr']=1;_ntr+=1
print('tree fade',_ntr)
t=(t.replace('@ZONES@',_z).replace('@TOP@',str(TOP)).replace('@GAP@',str(GAP)).replace('@RS@',str(RS)).replace('@RT@',str(RT)).replace('@PLX@',str(px+110)).replace('@PLY@',str(py+290)).replace('@WW@',str(WW)).replace('@WH@',str(WH))
 .replace('@DECO@',json.dumps(DECO)).replace('@ORG@',json.dumps(ORG)).replace('@GRIDM@','0').replace('@CORR@',json.dumps(CORR)).replace('@CORRRM@',json.dumps(CORRRM)).replace('@PHO@',json.dumps(PHO)).replace('@PHBL@',json.dumps(PHBL)).replace('@PHIM@',json.dumps(PHIM)).replace('@PHGLOW@',json.dumps(GE['glow'])).replace('@PHBLW@',json.dumps(GE['blkw'])).replace('@DOCKS@',json.dumps(GE['docks']))
 .replace('@SKYT@',json.dumps(b('/home/claude/merge/sky_top.png'))).replace('@GROUND@',json.dumps(b('/home/claude/merge/world_ground.png'))).replace('@PX@',str(PX)).replace('@PY@',str(PY)))
import glob
import glob as _g2
_CHM={}
for _n in ('rabbit','pig','mouse','dog'):_CHM['m_'+_n]=b(f'/home/claude/merge/hb_{_n}.png')
_CHM['v_monkey']=b('/home/claude/lantern/v_monkey.png')
for _n in ('horse','sheep','chicken'):_CHM['v_'+_n]=b(f'/home/claude/lantern/v_{_n}.png')
_CHM['v_mouse_sleep']=b('/home/claude/merge/v_mouse_sleep.png');_CHM['gp_r']=b('/home/claude/merge/gp_r.png');_CHM['gp_l']=b('/home/claude/merge/gp_l.png')
for _n in ('tiger','dragon','horse','sheep','chicken','snake','mouse','rabbit'):_CHM['sp_'+_n]=b(f'/home/claude/chars/characters/{_n}/{_n}_idle_sheet_128x32.png')
_CHM['ref_gp']=b('/home/claude/merge/ref_gp.png')
_CHM['ref_gpb']=b('/home/claude/merge/ref_gp_brown.png')
_CHM['tg']=b('/home/claude/merge/tg.png');_CHM['tg_s']=b('/home/claude/merge/tg_s.png')
_CHM['v_gpb']=b('/home/claude/merge/v_gpb.png')

for _n in ('tiger','horse','sheep','rabbit','chicken','snake'):
    import os as _os
    _p=f'/home/claude/merge/dressed/sp_{_n}.png'
    if _os.path.exists(_p):_CHM['sp_'+_n]=b(_p)

for _n in ('tiger','horse','dog','cow','monkey'):_CHM['bw_'+_n]=b(f'/home/claude/merge/dressed/bw_{_n}.png')
_CHM['bw_dog_t']=b('/home/claude/merge/dressed/bw_dog_t.png')
for _n in ('monkey','mom','kid','pig','dog'):_CHM['vd_'+_n]=b(f'/home/claude/merge/dressed/vd_{_n}.png')
_CHM['sp_dog']=b('/home/claude/chars/characters/dog/dog_idle_sheet_128x32.png')
for _n in ('monkey','tiger','cow'):_CHM['k_'+_n]=b(f'/home/claude/merge/dressed/k_{_n}.png')
PORTALS=[[246,608,'jeon','전 훔쳐먹기',335,180],[160,274,'kite','연 날리기',198,85],[1061,268,'wish','소원나무',352,70],[258,788,'pond','연못',48,103],[691,786,'yut','윷놀이',105,90],[744,639,'lamp','풍등 만들기',272,141],[1151,886,'tteok','떡국 만들기',24,100]]
t=t.replace('@PORTALS@',json.dumps(PORTALS))
t=t.replace('@ONLINE@',open('/home/claude/merge/online.js').read())
_s2=open('/home/claude/merge/kite_seed.js').read()+'\n'+open('/home/claude/merge/snack_icons.js').read()+'\n'+open('/home/claude/merge/inv_short.js').read()+'\n'+open('/home/claude/merge/shop_more.js').read().replace('@SHOP2META@',open('/home/claude/merge/shop2.json').read()).replace('@SHOP2PNG@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/shop2.png','rb').read()).decode())+'\n'+open('/home/claude/merge/shop_fix.js').read();t=t.replace('@SHOP2@',_s2)
import snowdoll as _sdl;_owjs=open('/home/claude/merge/outfit_data.js').read();t=t.replace('@OUTFIT@',_owjs+_sdl.build(_owjs));t=t.replace('@UIX@',open('/home/claude/merge/ui_extra.js').read());t=t.replace('@SNOWHELP@',open('/home/claude/merge/snow_help.js').read()).replace('@SNOWINV@',open('/home/claude/merge/snow_inventory.js').read());t=t.replace('@IC_GEAR@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/ic_gear.png','rb').read()).decode());t=t.replace('@IC_POUCH@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/ic_pouch.png','rb').read()).decode());t=t.replace('@MAPIN@',open('/home/claude/merge/mapin.txt').read());t=t.replace('@MAPTILES@',open('/home/claude/merge/maptiles.json').read());t=t.replace('@CHM@',json.dumps(_CHM)).replace('@BGM@','data:audio/mpeg;base64,'+base64.b64encode(open('/home/claude/merge/bgm.mp3','rb').read()).decode()).replace('@HI_DPAD@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/hi_dpad.png','rb').read()).decode()).replace('@HI_MAP@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/hi_map.png','rb').read()).decode()).replace('@HI_MAG@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/hi_mag.png','rb').read()).decode()).replace('@HI_STICK@','data:image/png;base64,'+base64.b64encode(open('/home/claude/merge/hi_stick.png','rb').read()).decode()).replace('@MAPIMG@',b('/home/claude/merge/map_scroll.png'))
t=t.replace('@RABI@',json.dumps(b(glob.glob('/home/claude/chars/characters/rabbit/rabbit_idle_sheet_128x32.png')[0]))).replace('@RABW@',json.dumps(b(glob.glob('/home/claude/chars/characters/rabbit/rabbit_walk_sheet_128x128.png')[0])))
# ---- 삽입 이미지를 아틀라스 몇 장으로 묶기 (공유 검토용 이미지 개수 줄이기)
exec(open('/home/claude/merge/atlas_pack.py').read())
def _anis():
    from PIL import Image as _I
    import io as _io
    o=_I.new('RGBA',(512,480),(0,0,0,0))
    for k,a in enumerate(['mouse','cow','tiger','rabbit','dragon','snake','horse','sheep','monkey','chicken','dog','pig']):
        d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','chars','characters',a)
        o.paste(_I.open(f'{d}/{a}_idle_sheet_128x32.png').convert('RGBA'),((k%4)*128,(k//4)*160))
        o.paste(_I.open(f'{d}/{a}_walk_sheet_128x128.png').convert('RGBA'),((k%4)*128,(k//4)*160+32))
    bb=_io.BytesIO();o.save(bb,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(bb.getvalue()).decode()
t=t.replace('@ANIS@',json.dumps(_anis()))
t=atlas_pack(t)
open('/home/claude/merge/world.html','w').write(t);print(len(t))
