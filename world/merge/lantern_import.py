# 풍등 만들기(원본 아티팩트) 에셋을 중앙 광장으로 가져오기
import json as _j,shutil as _sh
LDX,LDY=390,350
_LO={o['name']:o for o in _j.load(open('/home/claude/lantern/objs.json'))}
for _n in ('tab','bkA','bkB','bkC','bkD','hanji','lA','lB','lC','lE','lS','lamp','stall','rack'):
    _o=_LO[_n];_sh.copy(f'/home/claude/lantern/o_{_n}.png',f'/home/claude/merge/ph/o_ln_{_n}.png')
    _b=_o.get('block');_d=dict(name=f'ln_{_n}',x=_o['x']+LDX,y=_o['y']+LDY,sy=_o['sy']+LDY,w=_o['w'],h=_o['h'],block=None,fix=1)
    PHO.append(_d)
    if _b:PHBLW.append([_b[0]+LDX,_b[1]+LDY,_b[2]+LDX,_b[3]+LDY])
for _n,_x,_y in (('horse',236,166),('mouse',186,240),('pig',320,210)):
    _sh.copy(f'/home/claude/lantern/v_{_n}.png',f'/home/claude/merge/ph/o_lv_{_n}.png')
    PHO.append(dict(name=f'lv_{_n}',x=_x-16+LDX,y=_y-38+LDY,sy=_y+LDY,w=32,h=40,block=None,fix=1))
