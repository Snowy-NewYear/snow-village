# 떡집 절구 옆 떡메 다시 그리기: 원래 그림의 잘린 메 머리·가는 자루를 지우고(절구 복원),
# 절구 오른쪽에 통나무 머리 떡메를 세워 둠(머리는 땅에, 자루는 절구 테두리에 기댐). 그림 폭만 오른쪽으로 늘림
from PIL import Image
A=(115,61,47,255);B=(177,112,67,255);C=(228,180,116,255);D=(218,154,89,255);K=(82,42,32,255)
def fix(im):
    im=im.convert('RGBA');W,H=im.size
    px=im.load()
    def ch(x,y):
        p=px[x,y];return {A:'a',B:'b',C:'c',D:'d'}.get(p,'?' if p[3] else '.')
    # 1) 메 머리·자루(테두리 위) 지우기
    for y in range(0,14):
        for x in range(W):px[x,y]=(0,0,0,0)
    # 2) 절구 안쪽을 지나는 자루('abdb' 줄무늬) 지우고 같은 줄의 가까운 칸 색으로 메우기
    for y in range(14,23):
        row=''.join(ch(x,y) for x in range(W))
        i=row.find('abdb')
        if i<0:continue
        xs=list(range(i,i+4))
        if i>0 and row[i-1]=='a' and y<14:xs=[i-1]+xs
        for x in xs:
            L=i-1;R=i+4
            src=px[L,y] if (x-L)<=(R-x) else px[R,y]
            px[x,y]=src
    # 3) 캔버스 오른쪽으로 넓혀 떡메 세우기
    NW=W+14;out=Image.new('RGBA',(NW,H),(0,0,0,0));out.paste(im,(0,0));q=out.load()
    def put(x,y,c):
        if 0<=x<NW and 0<=y<H:q[x,y]=c
    # 자루: 머리 가운데 위에서 절구 오른쪽 테두리 위로 기댐
    hx0,hy0=49,32;hx1,hy1=38,16
    n=hy0-hy1
    for k in range(n+1):
        y=hy0-k;x=round(hx0+(hx1-hx0)*k/n)
        put(x-1,y,A);put(x,y,C);put(x+1,y,D);put(x+2,y,A)
    for dx in range(-1,3):put(hx1+dx,hy1-1,A)
    # 머리: 둥근 통나무(가로 16×세로 13), 양 끝 띠, 왼쪽 끝면은 나이테
    x0,x1,y0,y1=41,56,33,45
    def inside(x,y):
        r=2
        cx=min(max(x,x0+r),x1-r);cy=min(max(y,y0+r),y1-r)
        return (x-cx)**2+(y-cy)**2<=r*r+1
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            if not inside(x,y):continue
            edge=not(inside(x-1,y) and inside(x+1,y) and inside(x,y-1) and inside(x,y+1))
            if edge:c=A
            elif x<=x0+2:c=C if y0+2<y<y1-1 else D   # 끝면
            elif x==x0+3 or x==x1-2:c=A                # 띠(테)
            elif y<=y0+2:c=C
            elif y>=y1-2:c=B
            else:c=D
            put(x,y,c)
    # 끝면 나이테 점, 몸통 결
    put(x0+1,(y0+y1)//2,B)
    for x,y in ((x0+6,y0+5),(x0+7,y0+6),(x0+10,y0+7),(x0+11,y0+8)):put(x,y,B)
    return out
if __name__=='__main__':
    import sys
    im=fix(Image.open(sys.argv[1]));im.save(sys.argv[2])
