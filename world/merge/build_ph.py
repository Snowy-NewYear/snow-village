import sys,os
sys.path.insert(0,'/home/claude/merge');sys.path.insert(0,'/home/claude/merge/ph');os.chdir('/home/claude/merge/ph')
from layout import *
exec(open('lhead.py').read())
import random
random.seed(7)
CR=corridors()
def keepout():
    K=[]
    for c in CR:
        x0,y0,x1,y1=c['r'];K.append((x0-14,y0-10,x1+14,y1+10))
    return K
KO=keepout()
# 길(도로) : 월드 좌표 사각형 (그라운드 생성과 공유)
ROADS=[]
def road(n,x0,y0,x1,y1):
    ox,oy=org(n);ROADS.append((n,ox+x0,oy+y0,ox+x1,oy+y1))
road('lantern',200,266,260,290)

road('plaza',0,88,60,148);road('plaza',200,0,260,50);road('plaza',200,240,260,290);road('plaza',400,100,460,160)
road('gate',0,98,460,158);road('gate',200,98,260,290)
import json
json.dump(ROADS,open('/home/claude/merge/roads.json','w'))
exec(open('/home/claude/merge/bare_tree.py').read())
def inK(x0,y0,x1,y1,pad=0):
    for k in KO+[(r[1]-8,r[2]-8,r[3]+8,r[4]+8) for r in ROADS]:
        if x0<k[2]+pad and x1>k[0]-pad and y0<k[3]+pad and y1>k[1]-pad:return True
    return False
PHO=[]
def addtreeF(kind,name,x,feet,sc,v=0,keep=True):
    h=int(92*sc) if kind=='p' else (int(96*sc) if kind=='b' else int(74*sc))
    addtree(kind,name,x,feet-h+1,sc,v,keep)
def addtree(kind,name,x,y,sc,v=0,keep=True):
    n0=len(OBJ)
    (pine(name,x,y,sc,v) if kind=='p' else bare(name,x,y,sc,v) if kind=='b' else camellia(name,x,y,sc) if kind=='c' else plum(name,x,y,sc))
    o=OBJ[-1]
    if keep and inK(o['x'],o['y'],o['x']+o['w'],o['y']+o['h']):
        OBJ.pop();return
    PHO.append(o)
def addrock(name,x,y):
    rock_small(name,x,y);o=OBJ[-1]
    if inK(o['x'],o['y'],o['x']+o['w'],o['y']+o['h']):OBJ.pop();return
    PHO.append(o)
def addshrub(name,x,y):
    shrub(name,x,y);o=OBJ[-1]
    if inK(o['x'],o['y'],o['x']+o['w'],o['y']+o['h']):OBJ.pop();return
    PHO.append(o)
cnt=0
def belt(n,sides,sp=40):
    global cnt
    ox,oy=org(n)
    for s in sides:
        if s=='T':
            for x in range(-20,TW,sp):
                cnt+=1;addtree('p' if cnt%3 else 'm',f'ph{cnt}',ox+x+random.randint(-6,6),oy-30+random.randint(-6,10),1.0+random.random()*.15,cnt%2)
        if s=='B':
            for x in range(-20,TW,sp):
                cnt+=1;addtree('p' if cnt%3 else 'm',f'ph{cnt}',ox+x+random.randint(-6,6),oy+TH-62+random.randint(-6,6),.9+random.random()*.15,cnt%2)
        if s=='L':
            for y in range(40,TH-40,sp+8):
                cnt+=1;addtree('p',f'ph{cnt}',ox-26+random.randint(-4,6),oy+y,.85+random.random()*.15,cnt%2)
        if s=='R':
            for y in range(40,TH-40,sp+8):
                cnt+=1;addtree('p',f'ph{cnt}',ox+TW-58+random.randint(-6,4),oy+y,.85+random.random()*.15,cnt%2)
def scatter(n,k,x0=30,x1=430,y0=60,y1=250):
    global cnt
    ox,oy=org(n)
    for i in range(k):
        cnt+=1;x=ox+random.randint(x0,x1);y=oy+random.randint(y0,y1);r=random.random()
        if r<.45:addtree('p',f'ph{cnt}',x,y,.8+random.random()*.25,cnt%2)
        elif r<.65:addtree('m',f'ph{cnt}',x,y,.75)
        elif r<.85:addshrub(f'ph{cnt}',x,y)
        else:addrock(f'ph{cnt}',x,y)
scatter('lantern',5,y0=40,y1=150)
import shutil
lx_,ly_=org('lantern')
kx_,ky_=org('kite')
for xx,yy in((300,192),(405,190)):
    cnt+=1;addtreeF('p' if xx!=300 else 'm',f'hk{cnt}',kx_+xx,ky_+yy,.7,cnt%2,keep=False)
KBLK=[]
KT=[('p',-10,70,1.15,0,0),('b',92,44,1.0,1,0),('p',172,40,.8,1,0),('m',262,44,1.0,0,0),('b',330,52,1.1,0,0),('p',398,62,1.0,1,0),
    ('b',-6,138,.95,1,0),('p',405,98,.9,0,0),
    ('p',-5,262,1.0,0,1),('m',58,264,.9,0,1),('b',108,262,1.0,0,1),('p',296,262,.85,1,1),('p',388,262,1.1,0,1)]
for _i,(_k,_x,_f,_sc,_v,_w) in enumerate(KT):
    addtreeF(_k,f'kt{_i}',kx_+_x,ky_+_f,_sc,_v,keep=False)
    if _w:PHO[-1]['sy']=ky_+250;PHO[-1]['fix']=1
    if PHO[-1].get('block'):KBLK.append(PHO[-1]['block'])

wx_,wy_=org('wish')
for _i,(_n,_x) in enumerate([('rfL0',-2),('rfL1',38),('rfL2',78),('rfL3',118),('rfL4',158),('rfR0',270),('rfR1',310),('rfR2',350),('rfR3',390),('rfR4',430)]):
    shutil.copy(f'/home/claude/kite/o_{_n}.png',f'/home/claude/merge/ph/o_wf{_i}.png')
    PHO.append(dict(name=f'wf{_i}',x=wx_+_x,y=wy_+184,sy=wy_+224,w=50,h=34,block=None,fix=1))
for _n,_x in (('pilL',191),('pilR',259)):
    shutil.copy(f'/home/claude/kite/o_{_n}.png',f'/home/claude/merge/ph/o_w{_n}.png')
    PHO.append(dict(name=f'w{_n}',x=wx_+_x,y=wy_+206,sy=wy_+258,w=14,h=58,block=None,fix=1))
KBLK+=[[wx_,wy_+216,wx_+205,wy_+262],[wx_+259,wy_+216,wx_+460,wy_+262],[wx_-1,wy_+208,wx_+207,wy_+218],[wx_+271,wy_+208,wx_+460,wy_+218],[wx_+191,wy_+246,wx_+205,wy_+264],[wx_+259,wy_+246,wx_+273,wy_+264]]
for i,xx in enumerate(range(490,900,125)):
    cnt+=1
    if 440<xx<940 and i%2:continue
    
    addtreeF('b' if i%3==1 else ('p' if i%4!=2 else 'm'),f'hu{cnt}',xx+random.randint(-8,8),ly_+190+random.randint(-2,2),.75+random.random()*.1,cnt%2,keep=False)
for i,xx in enumerate(range(lx_+6,lx_+TW-40,44)):
    cnt+=1
    if lx_-2<xx<lx_+TW:continue
    addtreeF('p' if i%3!=1 else 'm',f'ph{cnt}',xx+random.randint(-6,6),ly_+265+random.randint(0,3),.85+random.random()*.1,cnt%2,keep=False)
for i,xx in enumerate(range(lx_-2,lx_+TW,40)):
    shutil.copy('/home/claude/kite/o_rfL3.png',f'/home/claude/merge/ph/o_hf{i}.png')
    PHO.append(dict(name=f'hf{i}',x=xx,y=ly_+184,sy=ly_+224,w=50,h=34,block=None,fix=1))
exec(open('/home/claude/merge/gate_objs.py').read())
exec(open('/home/claude/merge/pond_objs.py').read())
exec(open('/home/claude/merge/jeon_walls.py').read())
exec(open('/home/claude/merge/palace_objs.py').read())
for _i,(_x,_sc,_k) in enumerate(((46,1.25,'c'),(170,.95,'p'),(300,1.25,'m'))):
    addtreeF(_k,f'jt{_i}',_x,org('jeon')[1]+66,_sc,_i%2,keep=False)
# 눈꽃당 터: 밧줄 울타리 몇 개 (공사중 느낌)
ox,oy=org('lantern')
for i in range(5):
    pass
for o in PHO:
    if not o.get('fix'):o['sy']=o['y']+o['h']-1
# 나무 뒤쪽 줄 : 앞 줄에 놓이는 것들은 sy 정상. 상단 벨트는 항상 뒤
for o in PHO:
    if o['name'].startswith('ph') and o['y']<org('lantern')[1]+10 and o['y']>org('lantern')[1]-60:o['sy']=min(o['sy'],org('lantern')[1]+50)
for _i,_x in enumerate(range(548,860,44)):
    addtreeF(('p','m','p','b','p','m','p')[_i%7],f'tt{_i}',_x+random.randint(-6,6),118+random.randint(-6,8),.72+random.random()*.18,_i%2,keep=False)
# 소원 구역 옆 빈 언덕 (파란 원)
for _i,(_k,_x,_f,_s) in enumerate((('p',826,282,.8),('m',852,262,1.0),('p',878,284,.85))):
    addtreeF(_k,f'wt{_i}',_x,_f,_s,_i%2,keep=False)
shrub('wsh',958,268,30,20);_o=OBJ[-1];_o['sy']=_o['y']+_o['h'];PHO.append(_o)
PHBLW+=KBLK
json.dump(PHO,open('/home/claude/merge/ph_objs.json','w'));json.dump(dict(blk=PHBLX,glow=GLOW,blkw=PHBLW,docks=DOCKS),open('/home/claude/merge/gate_extra.json','w'))
print(len(PHO))
