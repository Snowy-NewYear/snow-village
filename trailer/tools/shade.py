"""원본 스프라이트 그림은 그대로 두고 '확대 + 음영'만 얹는다.
 1) Scale2x(EPX)로 확대: 색을 새로 만들지 않고 계단만 다듬는 도트 전용 확대
 2) 외곽선(어두운 색)·눈 같은 작은 덩어리는 손대지 않음
 3) 색 덩어리마다 왼쪽 위 광원 기준:
    - 오른쪽 아래 가장자리 띠 → 그림자색(보라 쪽으로 살짝 이동한 어두운 톤)
    - 위에 다른 부위가 겹쳐 있는 곳(머리 아래 몸통 등) → 드리운 그림자
    - 왼쪽 위 가장자리 얇은 띠 → 하이라이트
    경계는 체크 디더 1줄로만 부드럽게(게임 도트 톤 유지)
사용: python3 shade.py in.png out.png [배수 2|4] [프레임폭 프레임높이]
"""
import sys, numpy as np
from PIL import Image

def s2x(a):
    H,W,_=a.shape;p=np.pad(a,((1,1),(1,1),(0,0)),mode='edge')
    E=p[1:-1,1:-1];B=p[:-2,1:-1];D=p[1:-1,:-2];F=p[1:-1,2:];Hh=p[2:,1:-1]
    eq=lambda u,v:np.all(u==v,axis=2);c=~eq(B,Hh)&~eq(D,F)
    o=np.zeros((H*2,W*2,4),a.dtype)
    o[0::2,0::2]=np.where((c&eq(D,B))[...,None],D,E);o[0::2,1::2]=np.where((c&eq(B,F))[...,None],F,E)
    o[1::2,0::2]=np.where((c&eq(D,Hh))[...,None],D,E);o[1::2,1::2]=np.where((c&eq(Hh,F))[...,None],F,E)
    return o

def fill_holes(m):
    # 테두리에서 닿는 바깥만 밖으로 보고, 안쪽 구멍(눈·볼터치 자리)은 채움
    out=np.zeros_like(m);out[0,:]=~m[0,:];out[-1,:]=~m[-1,:];out[:,0]=~m[:,0];out[:,-1]=~m[:,-1]
    while True:
        p=np.pad(out,1);n=(out|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:])&~m
        if (n==out).all():return ~out
        out=n
def dilate(m,r):
    for _ in range(r):
        p=np.pad(m,1);m=m|p[:-2,1:-1]|p[2:,1:-1]|p[1:-1,:-2]|p[1:-1,2:]
    return m
def mix(c,t,u):return np.clip(c+(np.array(t,float)-c)*u,0,255)
SHADOW=(92,70,140)   # 그림자 쪽 색(보라)
LIGHT=(255,250,236)  # 하이라이트 쪽 색(따뜻한 흰색)

def shade(a,k):
    a=a.copy()
    for _ in range({1:0,2:1,4:2}[k]):a=s2x(a)
    H,W,_=a.shape
    rgb=a[...,:3].astype(float);op=a[...,3]>127
    key=(a[...,0].astype(np.int64)<<16)|(a[...,1].astype(np.int64)<<8)|a[...,2]
    lum=rgb@[.3,.59,.11]
    dark=op&(lum<95)                       # 외곽선/눈동자
    out=rgb.copy()
    yy,xx=np.mgrid[0:H,0:W];chk=((xx+yy)&1)==0
    band=max(1,k//2)                     # 그림자 띠 두께(확대 격자 기준)
    hb=max(1,k//2)
    def shifted(m,dx,dy):
        o=np.zeros_like(m);ys=slice(max(0,-dy),H-max(0,dy));yd=slice(max(0,dy),H-max(0,-dy))
        xs=slice(max(0,-dx),W-max(0,dx));xd=slice(max(0,dx),W-max(0,-dx));o[yd,xd]=m[ys,xs];return o
    regs=[]
    for kv in np.unique(key[op&~dark]):
        m=(key==kv)&op&~dark
        if m.sum()<8*k*k:continue          # 작은 덩어리(볼터치·눈 하이라이트·작은 무늬)는 그대로
        regs.append((m,fill_holes(m|dark&dilate(m,k))))
    big=np.zeros_like(op)
    for m,f in regs:big|=f
    for m,f in regs:
        c=rgb[m][0]
        sh=mix(c,SHADOW,.24)*.93;hi=mix(c,LIGHT,.35)
        # 오른쪽 아래 바깥 가장자리 띠(구멍 채운 모양 기준 → 눈 주변은 안 어두워짐)
        outR=np.zeros_like(m)
        for d in range(1,band+1):outR|=~shifted(f,-d,-d)
        outR2=~shifted(f,-(band+1),-(band+1))
        # 드리운 그림자: 바로 위(외곽선 너머)에 다른 큰 부위가 있음
        above=np.zeros_like(m)
        for d in range(1+(k>1),k+2):above|=shifted(big&~f,0,d)
        cast=m&above
        outL=~shifted(f,hb,hb)
        S=m&outR;S2=m&outR2&~S&chk
        HL=m&outL&~S&~cast&~shifted(big&~f,0,k+1)
        out[S|S2|cast]=sh;out[HL]=hi
    a[...,:3]=out.astype(np.uint8);return a

if __name__=='__main__':
    src,dst=sys.argv[1],sys.argv[2];k=int(sys.argv[3]) if len(sys.argv)>3 else 4
    im=np.array(Image.open(src).convert('RGBA'))
    if len(sys.argv)>5:  # 시트: 프레임별로 따로 처리
        fw,fh=int(sys.argv[4]),int(sys.argv[5]);H,W,_=im.shape;o=np.zeros((H*k,W*k,4),np.uint8)
        for y in range(0,H,fh):
            for x in range(0,W,fw):o[y*k:(y+fh)*k,x*k:(x+fw)*k]=shade(im[y:y+fh,x:x+fw],k)
    else:o=shade(im,k)
    Image.fromarray(o).save(dst)
