
from PIL import Image as _I
import numpy as _n
_pi=_I.open('/home/claude/merge/bigpine_src.png').convert('RGBA')
BPS=BPSC if 'BPSC' in globals() else 1.0
if BPS!=1.0:_pi=_pi.resize((int(_pi.width*BPS),int(_pi.height*BPS)),_I.NEAREST)
_w,_h=_pi.size;_s=S(_w,_h);_s.a=_n.array(_pi)
_by=BPFEET;_bx=600-_w//2
reg('bigpine',_s,_bx,_by-_h,_by,None);_o=OBJ[-1];_o['sy']=_by;_o['fix']=1;PHO.append(_o)
# (꾸밈 나무: 충돌 제거)
# 널뛰기
# 윷놀이 지붕 (눈꽃당 윗지붕 그대로)
exec(open('/home/claude/merge/yroof2.py').read())
