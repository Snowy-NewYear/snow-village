# 전 훔쳐먹기 담장 재제작: 큰 기와 캡 + 세로 기와 담 + 동백나무
import numpy as np, shutil
from PIL import Image
JX,JY=org('jeon')
NV=dict(b=(46,52,94),m=(72,82,136),l=(108,122,180),d=(30,28,56),sn=(246,240,252),sn2=(228,220,242))
def hcap(arr):
    a=arr.copy();h,w=a.shape[:2]
    for x in range(w):
        t=x%10
        sh=2+(1 if noise(x//2,1,4)>.6 else 0)
        for y in range(0,13):
            if y<sh:c=NV['sn'] if (y<sh-1 or x%2) else NV['sn2']
            else:
                c=NV['m']
                if t<3:c=NV['l']
                elif t>=8:c=NV['b']
                if t==9:c=NV['d']
                if y==12:c=NV['d'] if t not in(0,1,2) else NV['b']
            a[y,x]=[*c,255]
        for y,(a0,a1) in zip((13,14,15),((1,9),(2,8),(3,7))):
            if a0<=t<a1:
                c=NV['b'] if y<15 else NV['d']
                if t==a0 or t==a1-1:c=NV['d']
                a[y,x]=[*c,255]
    return a
def outline_end(a,side,col_dark=(110,76,64)):
    h,w=a.shape[:2];xs=[w-1,w-2] if side=='r' else [0,1]
    for k,x in enumerate(xs):
        for y in range(h):
            if a[y,x,3]>0:
                a[y,x]=[*(NV['d'] if y<16 else col_dark),255] if k==0 else a[y,x]
    return a
def save(name,arr):
    Image.fromarray(arr).save(f'/home/claude/merge/ph/o_{name}.png')
def addobj(name,arr,x,y,sy):
    save(name,arr);PHO.append(dict(name=name,x=x,y=y,sy=sy,w=arr.shape[1],h=arr.shape[0],block=None,fix=1))
def load(n):return np.array(Image.open(f'/home/claude/jeon/o_{n}.png').convert('RGBA'))
t=outline_end(hcap(load('dmT')),'r');addobj('jw_T',t,JX,JY+44,JY+74)
def _vc(a):
    a[-2:,:]=[*NV['d'],255];return a
bl=outline_end(hcap(load('dmBL')),'r');addobj('jw_BL',bl,JX,JY+258,JY+288)
br=outline_end(hcap(load('dmBR')),'l');addobj('jw_BR',br,JX+268,JY+258,JY+288)
def vwall(h,top_cap=True):
    a=np.zeros((h,16,4),np.uint8)
    for y in range(h):
        k=y%7
        for x in range(16):
            if x in(0,15):c=NV['d']
            else:
                c=NV['m']
                if k==0:c=NV['l']
                elif k==5:c=NV['b']
                elif k==6:c=NV['d']
                if x in(1,2) and k<5:c=NV['l'] if k<3 else NV['m']
                if x in(13,14) and k<6:c=NV['b']
                if x in(7,8) and k in(1,2,3,4):c=(96,110,170)
            a[y,x]=[*c,255]
    for y in range(0,2):a[y,:]=[*NV['d'],255]
    return a
addobj('jw_L',vwall(196),JX,JY+74,JY+84)
def vclose(a):
    a[-2:,:]=[*NV['d'],255];return a
addobj('jw_R',vwall(114),JX+444,JY+148,JY+162)  # 앞뒤 기준선=발이 막히는 자리(WALLS y524): 담 위쪽에 서면 담이 캐릭터를 가림
addobj('jw_Rt',vclose(vwall(44)),JX+444,JY+44,JY+86)
PHBLW.append([JX+444,JY+44,JX+460,JY+88]);PHBLW.append([JX+444,JY+148,JX+460,JY+262])
# 동백나무 (원래 전 구역의 큰 동백)
shutil.copy('/home/claude/jeon/o_camTree.png','/home/claude/merge/ph/o_camT.png')
PHO.append(dict(name='camT',x=JX+312,y=JY+10,sy=JY+152,w=122,h=112,block=None,fix=1))
PHBLW.append([JX+365,JY+110,JX+382,JY+122])

# 왼쪽 끝 동그란 돌담 → 세로 기와로 덮기 (오른쪽과 동일)
addobj('jw_Lt',_vc(vwall(44)),JX,JY+44,JY+86)
# 작은 동백 (camA 75%)
im=Image.open('/home/claude/jeon/o_camA.png').convert('RGBA');im=im.resize((int(im.width*.75),int(im.height*.75)),Image.NEAREST)
_t=Image.open('/home/claude/jeon/o_camTree.png').convert('RGBA');_tw,_th=_t.size
_tr=_t.crop((_tw//2-9,_th-26,_tw//2+9,_th));_tr=_tr.resize((_tr.width*3//4+2,_tr.height*3//4),Image.NEAREST)
_n=Image.new('RGBA',(im.width,im.height+_tr.height-6),(0,0,0,0));_n.paste(_tr,((im.width-_tr.width)//2,im.height-6));_n.alpha_composite(im);im=_n
im.save('/home/claude/merge/ph/o_camS.png')
CSX,CSY=JX+322,JY+208
PHO.append(dict(name='camS',x=CSX,y=CSY,sy=CSY+im.height,w=im.width,h=im.height,block=None,fix=1))
PHBLW.append([CSX+8,CSY+im.height-12,CSX+im.width-8,CSY+im.height])
print('camS',im.size)
# 매화나무 뒤 장작더미
shutil.copy('/home/claude/jeon/o_logs.png','/home/claude/merge/ph/o_logs2.png')
_lg=Image.open('/home/claude/jeon/o_logs.png');print('logs',_lg.size)
pass

# 동백 뒤 화단 수풀
for nm,src,x,y in(('shA','sh2',322,98),('shE','sh3',326,112),('shF','sh2',346,114),('shD','sh3',340,102),('shB','sh3',394,96),('shC','sh2',410,102)):
    shutil.copy(f'/home/claude/jeon/o_{src}.png',f'/home/claude/merge/ph/o_{nm}.png')
    PHO.append(dict(name=nm,x=JX+x,y=JY+y,sy=JY+max(y+22,128),w=32,h=22,block=None,fix=1))
    PHBLW.append([JX+x+4,JY+y+14,JX+x+28,JY+y+22])
# 동백 아래 장독
for nm,src,x,y in(('jgA','jar3',326,72),('jgB','jar3b',380,70),('jgC','jar3c',398,74)):
    shutil.copy(f'/home/claude/tteok/o_{src}.png',f'/home/claude/merge/ph/o_{nm}.png')
    PHO.append(dict(name=nm,x=JX+x,y=JY+y,sy=JY+y+28,w=44,h=28,block=None,fix=1))
    PHBLW.append([JX+x+4,JY+y+16,JX+x+40,JY+y+28])

