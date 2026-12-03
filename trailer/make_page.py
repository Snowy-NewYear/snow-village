#!/usr/bin/env python3
"""index.html → trailer/build/trailer_page.html
게임 렌더러를 그대로 쓰되, 트레일러용 훅만 끼워 넣는다(원본 소스는 건드리지 않음).
 - window.__CAM={x,y,z} : 카메라 중심(월드 좌표)과 배율(소수 가능)
 - window.__EXTRA(E,vis,g) : 트레일러 캐릭터를 월드 깊이 정렬(E)에 끼워 넣기
 - window.__POST(g) : 화면 좌표 오버레이(눈 내리기 직전)
"""
import os,sys
R=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(R,'..','index.html'),encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: sys.exit(f'패턴 {n}개: {a[:60]}')
    s=s.replace(a,b)
rep("const vx=vw/Z,vy=vh/Z;let cx=","if(window.__CAM)Z=window.__CAM.z;const vx=vw/Z,vy=vh/Z;let cx=")
rep("if(vx>WW)cx=Math.round((WW-vx)/2);if(vy>WH)cy=Math.round((WH-vy)/2);",
    "if(vx>WW)cx=Math.round((WW-vx)/2);if(vy>WH)cy=Math.round((WH-vy)/2);if(window.__CAM){cx=Math.round((window.__CAM.x-vx/2)*Z)/Z;cy=Math.round((window.__CAM.y-vy/2)*Z)/Z;window.__VIEW=[cx,cy,vx,vy]}")
rep("E.sort((a,b)=>a.sy-b.sy).forEach(e=>e.d());","if(window.__EXTRA)window.__EXTRA(E,vis,g);E.sort((a,b)=>a.sy-b.sy).forEach(e=>e.d());")
rep(" drawMini();requestAnimationFrame(tick)}"," if(window.__POST)window.__POST(g);drawMini();requestAnimationFrame(tick)}")
# 화면 눈송이는 트레일러 쪽에서 직접 그림(카메라 배율과 무관하게 고정)
rep("const FL=window.FL||(window.FL=","const FL=window.__NOFL?[]:window.FL||(window.FL=")
rep("z.ents(t).forEach(e=>E.push(","(window.__ZF?window.__ZF(q.name,z.ents(t)):z.ents(t)).forEach(e=>E.push(")
rep("yutFx(t);g.restore()","if(!window.__NOYUT)yutFx(t);g.restore()")
rep("].forEach((q,i)=>{const im=CHI[q[0]==='monkey'?'k_monkey':'sp_'+q[0]]","].filter(q=>!window.__NOSPEC).forEach((q,i)=>{const im=CHI[q[0]==='monkey'?'k_monkey':'sp_'+q[0]]")
rep("E.push({sy:685,d:()=>{const im=CHI.ref_gp","if(!window.__NOGP)E.push({sy:685,d:()=>{const im=CHI.ref_gp")
rep("function ents(t){yutSay(t);","function ents(t){window.__STICK=stick;yutSay(t);")
os.makedirs(os.path.join(R,'build'),exist_ok=True)
open(os.path.join(R,'build','trailer_page.html'),'w',encoding='utf-8').write(s)
print('ok')
