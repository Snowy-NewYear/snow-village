# 충돌 정리(담벼락·맵 경계만 막기) + 나무 반투명 + 구역별 손질
# build.sh 가 dangsan/apply.py 다음에 실행: python3 apply.py world.html
# 충돌 칸은 walls.js 의 WALLS(월드 좌표 [x0,y0,x1,y1]). 저잣거리(MKT)만 예전 충돌 그대로.
# 문자열 치환이라 기준 문장이 없어지면 빌드가 멈춤 → 그때 아래 rep 를 맞춰 줄 것
import sys, os
SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else SRC
HERE = os.path.dirname(os.path.abspath(__file__))
s = open(SRC, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)

# 1) 충돌: 예전 wHit 은 wHit0 으로 남기고(저잣거리용), 새 wHit 은 walls.js
rep("function wHit(x,y){if(!wHit.f)", open(os.path.join(HERE, 'walls.js'), encoding='utf-8').read() + "\nfunction wHit0(x,y){if(!wHit.f)")

# 2) 나무 반투명: 마을의 모든 나무(소나무·벚나무·동백·아래 담 앞 나무 등)
TREE = r"/^(tw(?!all)|bt(?!r)|tp|tm|kt|hk|hu|jt(?!ab)|tt|wt|ph\d|ep|gt[LR]|cam|pine|plum|tree|oak|bigpine|wpine|pn\d|pl[AB]|mnd_(tw|gt|pd_))/"
# 작은 나무(높이 30~40, 아래 벚나무 줄 등)도 캐릭터를 가리면 반투명. 울타리(hf)·바위/눈더미(er,btr)는 장식이라 제외
rep("if((/pine|plum|tree/i.test(o.name)||/^(ph|wt)\\d/.test(o.name))&&o.h>40)", "if(%s.test(o.name||'')&&o.h>=30)" % TREE)
rep("if(/^(tp|tm|pine|plum|camellia|tree)/.test(o.name||'')&&o.h>40&&q)", "if(%s.test(o.name||'')&&o.h>=30&&q)" % TREE)

# 3) 화면 아래 남색 빈 곳이 안 보이게: 월드가 화면보다 작으면 아래쪽에 맞춤(남는 건 위 하늘로)
rep("if(vy>WH)cy=Math.round((WH-vy)/2);", "if(vy>WH)cy=Math.round(vy<=WH+SKYX?WH-vy:-SKYX-(vy-WH-SKYX)/2);")
rep("if(window.__camOY)cy=Math.round(Math.max(cy+window.__camOY,-SKYX));", "if(window.__camOY)cy=Math.round(Math.max(Math.min(cy+window.__camOY,Math.max(-SKYX,WH-vy)),-SKYX));")

# 4) 연날리기: 게임 시작 버튼을 가리던 용 말풍선 빼기
rep("VEN.forEach(v=>{const c=(t+15000-v[4])%15000;if(c<4800)say(", "VEN.forEach(v=>{if(v[0]==='dragon')return;const c=(t+15000-v[4])%15000;if(c<4800)say(")

# 5) 떡국: 작은 초가집 뒤로 가면 집에 가려지게(그리는 기준 줄을 집 바닥으로)
rep('{"name": "house_l", "x": 222, "y": 256, "sy": 300,', '{"name": "house_l", "x": 222, "y": 256, "sy": 327,')

# 6) 노란 테두리: 게시판은 없음, 저잣거리는 돌아다니는 동물 대신 가게 테두리(고정)
rep("function hlOne(E,n,k,near){", """function hlOne(E,n,k,near){if(n.kind==='board')return;const _mk=n.x>=920&&n.y>=358&&n.y<620;if(_mk&&n.kind!=='shop')return;if(_mk){hlShop(E,n,near);return}""")
rep("function drawHl(E,used,SP,dx,dy,near,Zs){", """function hlShop(E,n,near){const x0=n.x-54,y0=n.y-60,x1=n.x+54,y1=n.y+10,al=near?.75+.25*Math.sin(performance.now()/220):.55;let i=E.findIndex(e=>e.sy>n.y+.5);if(i<0)i=E.length;
 E.splice(i,0,{sy:n.y+.5,hlO:1,noHl:1,d:()=>{g.save();g.globalAlpha=al;g.strokeStyle='#ffd640';g.lineWidth=near?2.5:1.5;g.beginPath();g.roundRect?g.roundRect(x0,y0,x1-x0,y1-y0,5):g.rect(x0,y0,x1-x0,y1-y0);g.stroke();g.restore()}})}
function drawHl(E,used,SP,dx,dy,near,Zs){""")

# 7) 물체 손질: 당산나무 위 수풀 지우기, 정문 옆 떠 보이던 소나무 내리기
#    (fix 물체는 처음에 바닥 그림에 구워지므로 PHO 정의 바로 뒤에서 고침)
import re
m = re.search(r"const ORG=[^\n]*?DOCKS=[^\n]*?;", s)
assert m, 'PHO 정의 줄 없음'
s = s[:m.end()] + "for(let i=PHO.length-1;i>=0;i--)if(PHO[i].name==='bgsh0')PHO.splice(i,1);for(const o of PHO)if(o.name==='bigpine2'||o.name==='pjd2'){o.y+=18;o.sy+=18;if(o.block){o.block[1]+=18;o.block[3]+=18}}" + s[m.end():]
# 말 못 거는 토끼 NPC가 내 캐릭터 그림·부딪힘 들썩임을 따라 하던 것: 구역 spr의 'rabbit'은 이제 NPC뿐(나는 '__me')
rep("if((k==='rabbit'||k==='__me')&&window.BLIFT){a=a.slice();a[5]=(a[5]||0)+window.BLIFT}return _s0(k,...a)};",
    "if(k==='__me'&&window.BLIFT){a=a.slice();a[5]=(a[5]||0)+window.BLIFT}if(k==='rabbit'){const R=window.__aniRef&&window.__aniRef('rabbit');if(R){const c0=CH._npcRab;CH._npcRab=R;_s0('_npcRab',...a);if(c0)CH._npcRab=c0;return}}return _s0(k,...a)};", 7)
rep("if((k==='rabbit'||k==='__me')&&!ME)return;", "if(k==='__me'&&!ME)return;", 7)

# 작은 문 도우미 호출(매 프레임 이동 뒤)
rep("stepFx(t);if(window.__rdy)flakeTick(t);", "if(typeof gateAssist==='function')gateAssist();stepFx(t);if(window.__rdy)flakeTick(t);")

# 정자(당산나무 옆)는 구조물: 뒤로 가도 반투명 없이 자연스럽게 가림(나무만 반투명)
rep("fp+=((bp?.5:1)-fp)*.18;", "fp=1;")
# 길찾기: 40px 앞 경로점을 노릴 때 직선이 막히면 그 앞 점을 노림(울타리 끝·담 모서리에서 걸려 멈춤 방지)
rep("for(let i=last.i;i<pts.length;i++){wi=i;if(Math.hypot(pts[i][0]-p.x,pts[i][1]-p.y)>=40)break}", "for(let i=last.i;i<pts.length;i++){if(i>last.i&&window.__losBlk&&window.__losBlk(p.x,p.y,pts[i][0],pts[i][1]))break;wi=i;if(Math.hypot(pts[i][0]-p.x,pts[i][1]-p.y)>=40)break}")
# 나무 반투명 판정: 사각형 대신 실제 나무 그림 픽셀과 몸이 겹칠 때만(walls.js 의 __treeBehind)
rep("const beh=q=>q&&q.x>o.x+4&&q.x<o.x+o.w-4&&q.y>o.y+o.h*.1&&q.y<o.sy;", "const beh=q=>window.__treeBehind?window.__treeBehind(PHL[o.name],o,q):(q&&q.x>o.x+4&&q.x<o.x+o.w-4&&q.y>o.y+o.h*.1&&q.y<o.sy);")
rep("const b=q.x>o.x+4&&q.x<o.x+o.w-4&&q.y>o.y+o.h*.1&&q.y<o.sy", "const b=window.__treeBehind?window.__treeBehind(im,o,q):(q.x>o.x+4&&q.x<o.x+o.w-4&&q.y>o.y+o.h*.1&&q.y<o.sy)")

# 길찾기 격자 여유 5→4px: 연못 다리 위 좁은 길도 길찾기가 지나가게(실제 걸을 수 있는 곳과 맞춤)
rep("blk[j*W8+i]=(wHit(x,y)||wHit(x-5,y)||wHit(x+5,y)||wHit(x,y-5)||wHit(x,y+5))?1:0", "blk[j*W8+i]=(wHit(x,y)||wHit(x-4,y)||wHit(x+4,y)||wHit(x,y-4)||wHit(x,y+4))?1:0")

# 못 가는 곳을 누르면 내 쪽 가장 가까운 빈 땅을 목표로(__tapFree)
rep("{x:w.x,y:w.y,t:performance.now()};mvLast={x:p.x,y:p.y};mvT0=performance.now()}", "Object.assign(window.__tapFree?window.__tapFree(w.x,w.y):{x:w.x,y:w.y},{t:performance.now()});mvLast={x:p.x,y:p.y};mvT0=performance.now()}")

open(OUT, 'w', encoding='utf-8').write(s)
print('walls OK')

