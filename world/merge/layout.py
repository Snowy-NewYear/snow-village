TOP=96;TW,TH=460,290;COLS,ROWS=3,3;EXTRA=76;GAP=30;WW=TW*COLS;BOT0=TOP+TH*ROWS+GAP;WH=BOT0+EXTRA
GRID={'kite':(0,0),'lantern':(1,0),'wish':(2,0),'jeon':(0,1),'plaza':(1,1),'market':(2,1),'pond':(0,2),'gate':(1,2),'tteok':(2,2)}
RS=24;RT=72
def org(n):c,r=GRID[n];return c*TW,TOP+r*TH+(GAP if r==ROWS-1 else 0)-(RS if r==1 else 0)-(RT if n=='tteok' else 0)
# 통로 (월드 좌표 사각형 x0,y0,x1,y1) : 이름, 구역A, 구역B, 가로/세로, 범위
def corridors():
    C=[]
    def V(a,b,x0,x1,ya,yb):  # a 위, b 아래. ya=a 로컬 y 시작, yb=b 로컬 y 끝
        ax,ay=org(a);bx,by=org(b);C.append(dict(a=a,b=b,r=(ax+x0,ay+ya,ax+x1,by+yb),k='V'))
    def H(a,b,y0,y1,xa=420,xb=40):
        ax,ay=org(a);bx,by=org(b);C.append(dict(a=a,b=b,r=(ax+xa,ay+y0,bx+xb,ay+y1),k='H'))
    # 왼쪽 세로길: 연날리기(언덕 위) -계단- 전먹기 - 연못
    V('jeon','pond',200,260,250,20)
    # 윗줄(언덕 위/끝) 가로길
    H('kite','lantern',20,204);H('lantern','wish',20,204)
    H('kite','lantern',266,288)
    # 가운데 가로길
    H('jeon','plaza',88,148);H('plaza','market',100,160)
    # 풍등/궁에서 아래로, 광장에서 대문으로
    V('lantern','plaza',200,260,266,20)
    V('plaza','gate',200,260,250,20)
    # 오른쪽 세로길
    V('wish','market',210,254,206,20)
    V('market','tteok',268,328,250,50)
    # 아래 가로길
    H('pond','gate',98,158);H('gate','tteok',62-RT,122)
    kx_,ky_=org('kite');jx_,jy_=org('jeon');C.append(dict(a='kite',b='jeon',r=(6,ky_+262,1374,jy_+44),k='B'))
    jx,jy=org('jeon');C.append(dict(a='jeon',b='pond',r=(0,jy+290,720,jy+290+GAP+RS),k='B'));C.append(dict(a='jeon',b='pond',r=(jx+200,jy+270,jx+264,jy+293),k='B'))
    return C
