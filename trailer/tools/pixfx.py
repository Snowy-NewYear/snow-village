"""픽셀아트 디테일 패스 (스타일 테스트용)
 - scale2x(EPX): 원본 도트를 2배 격자로 늘리되 외곽 계단을 다듬어 '더 촘촘한 도트'로
 - 2배 격자 위에 디더링 조명, 김/불티/눈송이 파티클, 색보정
"""
import numpy as np
from PIL import Image
BAYER=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16.0
def scale2x(a):
    H,W,_=a.shape;p=np.pad(a,((1,1),(1,1),(0,0)),mode='edge')
    E=p[1:-1,1:-1];B=p[:-2,1:-1];D=p[1:-1,:-2];F=p[1:-1,2:];Hh=p[2:,1:-1]
    eq=lambda x,y:np.all(x==y,axis=2)
    c=~eq(B,Hh)&~eq(D,F)
    o=np.zeros((H*2,W*2,3),a.dtype)
    o[0::2,0::2]=np.where((c&eq(D,B))[...,None],D,E)
    o[0::2,1::2]=np.where((c&eq(B,F))[...,None],F,E)
    o[1::2,0::2]=np.where((c&eq(D,Hh))[...,None],D,E)
    o[1::2,1::2]=np.where((c&eq(Hh,F))[...,None],F,E)
    return o
def dither_light(img,cx,cy,r,col,strength):
    H,W,_=img.shape;yy,xx=np.mgrid[0:H,0:W]
    d=np.sqrt((xx-cx)**2+((yy-cy)*1.25)**2)/r
    k=np.clip(1-d,0,1)**1.6*strength
    # 4단계로 양자화 + 베이어 디더링 → 도트 느낌의 빛 번짐
    th=BAYER[yy%4,xx%4]
    q=np.floor(k*4+th)/4
    q=np.clip(q,0,1)[...,None]
    return img*(1-q*0.55)+np.array(col)*q*0.55
def grade(img,tint=(236,226,255),amt=0.10):
    return img*(1-amt)+np.array(tint)*amt
