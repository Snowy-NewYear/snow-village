"""32px 원본 스프라이트 → 디테일 도트(4배 격자) 자동 보강
 1) scale2x 두 번(EPX)으로 128px 격자에 외곽을 다듬어 확대
 2) 같은 색 덩어리마다 '경계까지 거리'로 입체감(볼륨)을 추정
 3) 왼쪽 위 광원 기준 3~4단 톤으로 양자화 + 베이어 디더링 (그림자는 보라 쪽, 빛은 따뜻한 쪽으로 색상 이동)
 4) 외곽선 바로 안쪽 림라이트, 털결 짧은 획
"""
import numpy as np, colorsys
from PIL import Image
import sys,os
sys.path.insert(0,os.path.dirname(__file__))
from pixfx import scale2x, BAYER
def s2x_rgba(a):
    rgb=a[...,:3].astype(np.int16); al=a[...,3:4].astype(np.int16)
    x=np.concatenate([rgb,al],2)
    # scale2x는 채널 3개용 → 4채널 비교 위해 간단히 구현
    H,W,_=x.shape;p=np.pad(x,((1,1),(1,1),(0,0)),mode='edge')
    E=p[1:-1,1:-1];B=p[:-2,1:-1];D=p[1:-1,:-2];F=p[1:-1,2:];Hh=p[2:,1:-1]
    eq=lambda u,v:np.all(u==v,axis=2);c=~eq(B,Hh)&~eq(D,F)
    o=np.zeros((H*2,W*2,4),np.int16)
    o[0::2,0::2]=np.where((c&eq(D,B))[...,None],D,E);o[0::2,1::2]=np.where((c&eq(B,F))[...,None],F,E)
    o[1::2,0::2]=np.where((c&eq(D,Hh))[...,None],D,E);o[1::2,1::2]=np.where((c&eq(Hh,F))[...,None],F,E)
    return o.astype(np.uint8)
def dist_in(mask):
    """마스크 내부에서 경계까지 거리(체비셰프 근사, 반복 침식)"""
    d=np.zeros(mask.shape,np.float32);m=mask.copy();k=0
    while m.any() and k<64:
        k+=1;d[m]=k
        p=np.pad(m,1)
        m=m&p[:-2,1:-1]&p[2:,1:-1]&p[1:-1,:-2]&p[1:-1,2:]
    return d
def shift(rgb,dl,dh):
    r,g,b=[c/255 for c in rgb];h,l,s=colorsys.rgb_to_hls(r,g,b)
    l=min(1,max(0,l+dl));
    # 그림자: 보라(0.75)쪽, 빛: 노랑(0.12)쪽으로 색상 살짝 이동
    tgt=0.75 if dl<0 else 0.12
    dh_=((tgt-h+0.5)%1-0.5)*dh*0.18;h=(h+dh_)%1
    s=min(1,s*(1.08 if dl<0 else 0.95))
    return np.array([int(c*255) for c in colorsys.hls_to_rgb(h,l,s)])
def enhance(src, light=(-0.6,-0.8), seed=1):
    a=np.array(src.convert('RGBA'))
    a=s2x_rgba(s2x_rgba(a))          # 4배
    H,W,_=a.shape;rgb=a[...,:3].astype(np.int32);al=a[...,3]>0
    key=(rgb[...,0]<<16)|(rgb[...,1]<<8)|rgb[...,2]
    lum=rgb.mean(2)
    out=rgb.copy().astype(np.float32)
    yy,xx=np.mgrid[0:H,0:W]
    th=BAYER[yy%4,xx%4]
    # 실루엣 전체 거리(큰 볼륨) + 색 덩어리 거리(작은 볼륨)
    dS=dist_in(al)
    gy,gx=np.gradient(dS)
    for kv in np.unique(key[al]):
        m=(key==kv)&al
        c=rgb[m][0]
        if c.mean()<70 or m.sum()<12: continue   # 외곽선/눈 등 어두운 색은 그대로
        dR=dist_in(m)
        ry,rx=np.gradient(dR)
        # 광원 방향과 경사의 내적 → 밝기
        sh=(gx*light[0]+gy*light[1])*0.6+(rx*light[0]+ry*light[1])*0.5
        sh=np.clip(sh,-1,1)
        # 덩어리 가장자리일수록 어둡게(오클루전)
        ao=np.clip(1-dR/3,0,1)*0.35
        v=sh-ao
        lv=np.floor((v+0.1)*1.6+(th-0.5)*0.6+0.5)   # -2..+1 정도 단계
        lv=np.clip(lv,-2,1)
        pal={-2:shift(c,-0.13,1),-1:shift(c,-0.065,1),0:np.array(c),1:shift(c,0.06,1)}
        for L,col in pal.items():
            mm=m&(lv==L)
            out[mm]=col
    # 털결: 밝은 덩어리 안쪽에 짧은 사선 획
    rng=np.random.default_rng(seed)
    for _ in range(int(H*W*0.0015)):
        y=rng.integers(2,H-3);x=rng.integers(2,W-3)
        if not al[y,x] or lum[y,x]<120 or dS[y,x]<4: continue
        c=out[y,x];d=shift(c.astype(int),-0.07,0.25)
        for k in range(3): out[y+k,x-k//2]=d
    o=np.dstack([out.clip(0,255).astype(np.uint8),a[...,3]])
    return Image.fromarray(o)
if __name__=='__main__':
    im=Image.open(sys.argv[1]);box=[int(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 else None
    if box: im=im.crop(box)
    enhance(im).save(sys.argv[2])
