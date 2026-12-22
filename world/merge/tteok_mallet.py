# 떡집 절구 새로 그리기(원래 그림은 버리고 같은 크기 58×48로 처음부터 그림):
# 위가 넓고 허리가 잘록하고 아래가 퍼지는 전통 절구통 + 허리 테 + 안에 봉긋한 떡 반죽,
# 오른쪽에 통나무 머리 떡메를 세워 둠(머리는 땅에, 자루는 절구 테두리에 기댐)
from PIL import Image
A=(115,61,47,255);B=(177,112,67,255);C=(228,180,116,255);D=(218,154,89,255);K=(82,42,32,255)
E=(150,90,55,255)                       # 몸통 그늘 쪽
W1=(246,241,230,255);W2=(226,216,198,255);W3=(255,255,250,255)   # 떡 반죽(밝은/그늘/반짝)
SH=(60,40,40,60)                        # 바닥 그림자
NW,H=58,48
def fix(im=None):
    out=Image.new('RGBA',(NW,H),(0,0,0,0));q=out.load()
    def put(x,y,c):
        if 0<=x<NW and 0<=y<H:q[x,y]=c
    cx=21
    # 바닥 그림자
    for x in range(cx-19,cx+20):put(x,47,SH)
    # 1) 몸통: 허리 잘록한 절구통 (y 16~46)
    def hw(y):
        return 12+7*((y-31)/13)**2 if y<=31 else 12+6*((y-31)/14)**2
    for y in range(16,47):
        h=min(19,round(hw(y)));L=cx-h;R=cx+h
        for x in range(L,R+1):
            u=(x-L)/max(1,R-L)
            if x in(L,R) or y==46:c=A
            elif u<.2:c=C
            elif u<.58:c=D
            elif u<.82:c=B
            else:c=E
            put(x,y,c)
    # 나뭇결(세로 짧은 줄)
    for x,y0,n in ((cx-6,19,4),(cx+2,21,3),(cx-3,36,4),(cx+5,38,3),(cx-9,40,3),(cx+1,26,2)):
        for k in range(n):
            if q[x,y0+k] in (D,C):put(x,y0+k,B)
    # 허리 테(쇠띠): 28~31
    for y in range(28,32):
        h=round(hw(y))+1
        for x in range(cx-h,cx+h+1):
            u=(x-(cx-h))/(2*h)
            if y in(28,31) or x in(cx-h,cx+h):c=K
            else:c=(140,130,140,255) if u<.35 else (105,95,110,255)
            put(x,y,c)
    for x in(cx-7,cx+6):put(x,29,(190,185,195,255))   # 테 못
    # 아래 받침 띠 (43~45)
    for x in range(cx-17,cx+18):
        if q[x,43][3]:put(x,43,A)
    # 2) 테두리(위가 넓은 입): 타원 중심(cx,14) rx20 ry6
    def ell(x,y,ox,oy,rx,ry):return ((x-ox)/rx)**2+((y-oy)/ry)**2<=1
    for y in range(6,23):
        for x in range(NW):
            if not ell(x,y,cx,14,20.5,6.5):continue
            edge=not(ell(x-1,y,cx,14,20.5,6.5) and ell(x+1,y,cx,14,20.5,6.5) and ell(x,y-1,cx,14,20.5,6.5) and ell(x,y+1,cx,14,20.5,6.5))
            if edge:c=A
            elif y<14:c=C
            elif y<18:c=D
            else:c=B
            put(x,y,c)
    # 안쪽 구멍
    for y in range(8,21):
        for x in range(NW):
            if ell(x,y,cx,14,16.5,4.3):put(x,y,K)
    # 3) 떡 반죽: 구멍 안을 채우고 가운데가 봉긋 솟음
    for y in range(4,21):
        for x in range(NW):
            inb=ell(x,y,cx,14.6,15,3.6) or (ell(x,y,cx,12.5,10.5,4.8) and y<=15)
            if not inb:continue
            top=not(ell(x,y-1,cx,14.6,15,3.6) or (ell(x,y-1,cx,12.5,10.5,4.8) and y-1<=15))
            if top:c=A if y<11 else W2
            elif x>cx+5 or y>=16:c=W2
            else:c=W1
            put(x,y,c)
    for x,y in ((cx-5,10),(cx-4,10),(cx-3,10),(cx-6,11),(cx-2,9)):put(x,y,W3)   # 반짝
    # 4) 떡메: 자루는 땅을 짚고 절구 오른쪽에 거의 곧게 세움, 위 끝에 굵은 통나무 머리가 자루와 십자로 끼워짐
    hx0,hy0=50,46;hx1,hy1=45,10            # 자루 아래(땅)·위(머리 속)
    n=hy0-hy1
    for k in range(n+1):
        y=hy0-k;x=round(hx0+(hx1-hx0)*k/n)
        put(x-1,y,A);put(x,y,C);put(x+1,y,D);put(x+2,y,A)
    for dx in range(-1,3):put(hx0+dx,hy0,A)
    # 손잡이 감은 끈(아래쪽)
    for y in (38,40):
        x=round(hx0+(hx1-hx0)*(hy0-y)/n)
        for dx in range(-1,3):put(x+dx,y,B if dx in(0,1) else A)
    # 머리: 가로로 누운 굵은 통나무(가로 17×세로 10), 왼쪽 끝면 나이테, 양 끝 쇠띠
    x0,x1,y0,y1=37,53,2,11
    def inside(x,y):
        r=3
        ccx=min(max(x,x0+r),x1-r);ccy=min(max(y,y0+r),y1-r)
        return (x-ccx)**2+(y-ccy)**2<=r*r+1
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            if not inside(x,y):continue
            edge=not(inside(x-1,y) and inside(x+1,y) and inside(x,y-1) and inside(x,y+1))
            if edge:c=A
            elif x<=x0+2:c=C if y0+2<y<y1-1 else D          # 끝면
            elif x in(x0+4,x1-3):c=(120,110,125,255)         # 쇠띠
            elif y<=y0+2:c=C
            elif y>=y1-2:c=B
            else:c=D
            put(x,y,c)
    put(x0+1,(y0+y1)//2,B);put(x0+2,(y0+y1)//2,A)
    for x,y in ((x0+7,y0+4),(x0+8,y0+5),(x0+10,y0+3),(x0+11,y0+4)):put(x,y,B)
    # 자루가 머리를 뚫고 나온 아래 자리 그늘
    for dx in range(-1,3):put(hx1+dx,y1+1,A)
    return out
if __name__=='__main__':
    import sys
    fix().save(sys.argv[1])
