"""트레일러용 캐릭터 스프라이트: 원본(32px)을 그대로 쓰고 표정 몇 개만 픽셀 수정 → Scale2x 확대 + 외곽 음영
출력: sp/<이름>.png (64px 격자)"""
import os, sys, numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));W=os.path.join(HERE,'..','..','world')
sys.path.insert(0,os.path.join(HERE,'..','tools'))
from shade import shade
def ld(p,crop=None):
    a=np.array(Image.open(os.path.join(W,p)).convert('RGBA'))
    if crop:x,y,w,h=crop;a=a[y:y+h,x:x+w]
    return a.copy()
def hx(h):return np.array([int(h[1:3],16),int(h[3:5],16),int(h[5:7],16),255],np.uint8)
def eyes_move(a,eyes,face,dx,dy):
    for (x0,y0,w,h) in eyes:a[y0:y0+h,x0:x0+w]=hx(face)
    for (x0,y0,w,h) in eyes:a[y0+dy:y0+dy+h,x0+dx:x0+dx+w]=hx('#35222a')
    return a
def eyes_ring(a,eyes,face):
    # 놀란 눈: 진한 테두리 4x4 + 흰자 + 아래쪽 눈동자 1px
    for (x0,y0,w,h) in eyes:
        x,y=x0-1,y0-1
        a[y:y+5,x:x+4]=hx('#35222a');a[y+1:y+4,x+1:x+3]=hx('#ffffff');a[y+3,x+1]=hx('#35222a')
    return a
CH={
 'dog':ld('jeon/v_dog.png'),'mom':ld('jeon/v_mom.png'),'mom_a':ld('jeon/v_mom_a.png'),
 'tiger':ld('jeon/v_tiger.png'),'tiger_s':ld('jeon/v_tiger_s.png'),
 'jcow':ld('merge/jumo_v_cow.png'),'jdrg':ld('merge/jumo_v_dragon.png'),
 'monkey':ld('lantern/v_monkey.png'),'pig':ld('lantern/v_pig.png'),'sheep':ld('lantern/v_sheep.png'),
 'rabbit':ld('kite/v_rabbit.png'),'cow':ld('kite/v_cow.png'),'horse':ld('lantern/v_horse.png'),'chicken':ld('lantern/v_chicken.png'),
 'gp':ld('merge/ref_gp.png',(0,0,32,42)),'tiger_b':ld('chars/characters/tiger/tiger_idle_sheet_128x32.png',(32,0,32,32)),
}
DE=[(10,24,2,3),(20,24,2,3)]   # 강아지 눈
CH['dog_L']=eyes_move(CH['dog'].copy(),DE,'#f8d396',-1,0)
CH['dog_D']=eyes_move(CH['dog'].copy(),DE,'#f8d396',0,1)
CH['dog_O']=eyes_ring(CH['dog'].copy(),DE,'#f8d396')
CH['mom_O']=eyes_ring(CH['mom'].copy(),[(10,23,2,3),(20,23,2,3)],'#ffd2d3')
os.makedirs(os.path.join(HERE,'sp'),exist_ok=True)
for n,a in CH.items():Image.fromarray(shade(a,2)).save(os.path.join(HERE,'sp',n+'.png'))
print('ok',len(CH))
# 월드맵 하늘 전체: sky_top(위 130줄) + world_ground 맨 위 98줄(산 아랫부분·지평선) — 게임과 같은 이어붙임
sk=Image.open(os.path.join(W,'merge','sky_top.png')).convert('RGBA');gr=Image.open(os.path.join(W,'merge','world_ground.png')).convert('RGBA')
full=Image.new('RGBA',(sk.width,sk.height+98));full.paste(sk,(0,0));full.paste(gr.crop((0,0,gr.width,98)),(0,sk.height))
full.save(os.path.join(HERE,'sp','sky_full.png'));print('sky_full',full.size)
