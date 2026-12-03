# 중앙 광장: 윷놀이 판과 같은 나무판 + 울타리 틀
_PD='/home/claude/pilot/'
_stg=np.array(Image.open(_PD+'stage.png').convert('RGBA'));_bk=np.array(Image.open(_PD+'back.png').convert('RGBA'));_fr=np.array(Image.open(_PD+'front.png').convert('RGBA'))
def _tile(src,W,H):
    out=np.zeros((H,W,4),np.uint8);sh,sw=src.shape[:2]
    for y in range(H):
        for x in range(W):out[y,x]=src[y%sh,x%sw]
    return out
def stage_parts(W,H,gap=(60,110)):
    floor=_tile(_stg[124:140,8:232],W,H)                # 판자 바닥
    # 가장자리: 윗선, 아랫 테두리(두께)
    for x in range(W):
        for y in range(0,6):floor[y,x]=_stg[y,8+x%224]
        for y in range(H-14,H):floor[y,x]=_stg[146+(y-(H-14)),8+x%224]
    for y in range(H):
        floor[y,0]=_stg[60,0];floor[y,1]=_stg[60,1];floor[y,W-1]=_stg[60,239];floor[y,W-2]=_stg[60,238]
    # 뒤쪽 울타리(위+양옆) : back 이미지 조각을 타일로
    back=np.zeros((H,W,4),np.uint8)
    top=_tile(_bk[7:28,22:58],W-14,21)
    back[0:21,7:W-7]=np.where(top[...,3:4]>0,top,back[0:21,7:W-7])
    side=_tile(_bk[30:66,6:16],10,H-22)
    back[20:H-2,4:14]=np.where(side[...,3:4]>0,side,back[20:H-2,4:14])
    back[20:H-2,W-14:W-4]=np.where(side[...,3:4]>0,side,back[20:H-2,W-14:W-4])
    # 앞쪽 울타리 (가운데 입구 비움)
    front=np.zeros((H,W,4),np.uint8)
    fs=_tile(_fr[130:152,14:50],W,22)
    front[H-22:H,6:gap[0]]=fs[:, 6:gap[0]];front[H-22:H,gap[1]:W-6]=fs[:,gap[1]:W-6]
    return floor,back,front
def add_stage(tag,x0,y0,W,H,gap):
    fl,bk,fr=stage_parts(W,H,gap)
    base=fl.copy();m=bk[...,3:4]>0;base=np.where(m,bk,base)
    s=S(W,H);s.a=base.astype(np.uint8);reg(f'{tag}_f',s,x0,y0,y0+6,None);o=OBJ[-1];o['sy']=y0+6;o['fix']=1;PHO.append(o)
    s=S(W,H);s.a=fr.astype(np.uint8);reg(f'{tag}_r',s,x0,y0,y0+H,None);o=OBJ[-1];o['sy']=y0+H+2;o['fix']=1;PHO.append(o)
    PHBLW.extend([[x0+4,y0+8,x0+W-4,y0+22],[x0+3,y0+10,x0+14,y0+H-6],[x0+W-14,y0+10,x0+W-3,y0+H-6],
                  [x0+6,y0+H-18,x0+gap[0],y0+H-6],[x0+gap[1],y0+H-18,x0+W-6,y0+H-6]])
SW,SH=170,128
SLX,SRX,SY0=466,744,476
add_stage('stgL',SLX,SY0,SW,SH,(60,110));add_stage('stgR',SRX,SY0,SW,SH,(60,110))
# 풍등 만들기 소품 (좌측 판 위)
import json as _j,shutil as _sh
_LO={o['name']:o for o in _j.load(open('/home/claude/lantern/objs.json'))}
def put(n,lx,ly,ox=SLX,oy=SY0):
    o=_LO[n];_sh.copy(f'/home/claude/lantern/o_{n}.png',f'/home/claude/merge/ph/o_ln_{n}.png')
    ddx=ox+lx-o['x'];ddy=oy+ly-o['y']
    PHO.append(dict(name=f'ln_{n}',x=o['x']+ddx,y=o['y']+ddy,sy=o['sy']+ddy,w=o['w'],h=o['h'],block=None,fix=1))
    b=o.get('block')
    if b:PHBLW.append([b[0]+ddx,b[1]+ddy,b[2]+ddx,b[3]+ddy])
def vend(n,lx,ly,ox=SLX,oy=SY0):
    _sh.copy(f'/home/claude/lantern/v_{n}.png',f'/home/claude/merge/ph/o_lv_{n}.png')
    PHO.append(dict(name=f'lv_{n}',x=ox+lx,y=oy+ly,sy=oy+ly+38,w=32,h=40,block=None,fix=1))
put('tab',50,42);put('bkA',18,58);put('bkB',24,76);put('hanji',92,84)
put('lB',112,30);put('lA',138,36);put('lE',136,66);put('lamp',150,84)
vend('horse',52,14);vend('pig',100,60);vend('mouse',16,86)
