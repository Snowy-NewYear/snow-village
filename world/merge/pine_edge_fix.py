# 소나무 그림 가장자리 잘림 고치기
# 옛 소나무 생성기가 가지(층)를 그림 틀보다 넓게 그려서, 왼쪽·오른쪽 가지 끝이 세로로 뚝 잘려 보였음.
# 틀 가장자리에 닿은 가지마다 바깥쪽으로 둥근 끝을 이어 그려 줌(색은 가장자리 줄 그대로, 테두리는 그림의 가장 진한 색).
# fix(im) -> (새 그림, 왼쪽에 늘린 폭, 오른쪽에 늘린 폭)  / 고칠 게 없으면 (im,0,0)
import math
import numpy as np
from PIL import Image

def is_pine(im):
    a=np.array(im.convert('RGBA')).astype(int);op=a[:,:,3]>40
    if op.sum()<50:return False
    r,g,b=a[:,:,0][op],a[:,:,1][op],a[:,:,2][op]
    green=((g>r+12)&(g>=b-6)).mean()
    return green>.12 and op[-1].any()   # 초록이 있고 밑동(바닥 줄)이 있는 나무만

def _runs(col):
    out=[];y=0;n=len(col)
    while y<n:
        if col[y]:
            y0=y
            while y<n and col[y]:y+=1
            out.append((y0,y-1))
        else:y+=1
    return out

def _split(a,x,y0,y1,dark):
    """한 줄로 붙은 여러 층을 테두리(진한 색) 줄 기준으로 나눔"""
    segs=[];s=y0
    for y in range(y0+1,y1):
        if _isdark(a[y,x],dark) and _isdark(a[y-1,x],dark) is False and y-s>=4 and y1-y>=3 and not _isdark(a[y+1,x],dark):
            segs.append((s,y));s=y
    segs.append((s,y1));return segs

def _isdark(p,dark):
    return p[3]>40 and abs(int(p[0])-dark[0])+abs(int(p[1])-dark[1])+abs(int(p[2])-dark[2])<40

def fix(im):
    """잘린 가지 끝을 안쪽으로 둥글게 깎고 테두리를 다시 그림 (그림 크기는 그대로)"""
    im=im.convert('RGBA')
    if not is_pine(im):return im,0,0
    a=np.array(im);op=a[:,:,3]>40;H,W=op.shape
    lum=a[:,:,0].astype(int)+a[:,:,1]+a[:,:,2];lum[~op]=9999
    yy,xx=np.unravel_index(np.argmin(lum),lum.shape);D=np.array(tuple(int(v) for v in a[yy,xx,:3])+(255,),dtype=np.uint8)
    dark=tuple(int(v) for v in D[:3]);n=0
    for side,x in (('L',0),('R',W-1)):
        for (y0,y1) in _runs(op[:,x]):
            for (s0,s1) in _split(a,x,y0,y1,dark):
                h=s1-s0+1
                if h<4:continue
                cw=max(2,min(8,int(round(h*.4))));c=(s0+s1)/2;hh=(s1-s0)/2+.5;n+=1
                rows={}
                for y in range(s0,s1+1):
                    t=(y-c)/hh;cut=cw-int(round(cw*math.sqrt(max(0,1-t*t))))
                    for k in range(cut):
                        X=k if side=='L' else W-1-k
                        a[y,X]=0
                    rows[y]=cut
                for y in range(s0,s1+1):
                    X=rows[y] if side=='L' else W-1-rows[y]
                    if 0<=X<W and a[y,X,3]>40:a[y,X]=D
                for k in range(cw+1):
                    X=k if side=='L' else W-1-k
                    ys=[y for y in range(s0,s1+1) if a[y,X,3]>40]
                    if ys:a[ys[0],X]=D;a[ys[-1],X]=D
    if not n:return im,0,0
    return Image.fromarray(a),0,0
