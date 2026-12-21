# 나무 그림 판별(뒤로 지나가면 반투명용): 초록 잎·분홍 꽃·앙상한 갈색 가지
import numpy as np
def is_tree(im):
    a=np.asarray(im.convert('RGBA')).astype(int);h,w=a.shape[:2]
    if h<=40 or w<36:return False
    op=a[...,3]>128;n=op.sum()
    if n<200:return False
    r,g,b=a[...,0][op],a[...,1][op],a[...,2][op]
    green=((g>r+8)&(g>=b-6)&(g>50)).mean()
    pink=((r>190)&(b>140)&(g<r-25)&(g>110)).mean()
    fill=n/(h*w)
    dark=((r<90)&(g<90)&(b<90)).mean()
    if fill>.75:return False  # 밭·좌판 같은 꽉 찬 그림
    if green>.12 or pink>.22:return True
    if fill<.3 and h>=60 and dark>.6:return True  # 앙상한 겨울나무
    return False
