# 당산나무 마당·클릭 대화·저잣거리 넓히기 등 (claude.ai 시험판에서 만든 변경을 빌드 결과에 덧입힘)
# build.sh 가 post.py 다음에 실행: python3 apply.py world.html
# 그림은 sheet.png(+sheet.json)·mapin.png, 런타임 코드는 inject.js. 그림을 고치려면 src/make_assets.py
import sys, re

SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else SRC
s = open(SRC, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:90])
    s = s.replace(old, new)

# ---------- 1. 다가가면 자동으로 열리던 것 → 클릭으로 ----------
a = s.index("let pCool='',pOpen=false;\nfunction portalTick(){")
b = s.index('const _cm0=closeModal;', a)
s = s[:a] + r"""let pCool='',pOpen=false,NEAR=null;
/* NPC·가게·게시판: 다가가면 노란 테두리(NEAR), 클릭해야 대화. 포탈만 예전처럼 밟으면 열림 */
function talkList(){const a=[{id:'qs',x:QS[0],y:QS[1],in:()=>Math.hypot(p.x-QS[0],(p.y-QS[1])*1.3)<42,go:()=>window.questUI()},
 {id:'mk',x:mkx(),y:178,in:()=>Math.hypot(p.x-mkx(),(p.y-178)*1.3)<52,go:()=>window.monkeyUI()},
 {id:'tg',x:__tg.x,y:__tg.y,in:()=>Math.hypot(p.x-__tg.x,(p.y-__tg.y)*1.3)<34,go:()=>window.tgUI()}];
 for(const n of (window.__npcs?window.__npcs():[]))a.push({id:n.id,x:n.x,y:n.y,in:()=>Math.hypot(p.x-n.x,(p.y-n.y)*1.3)<n.r,go:n.go});
 a.push({id:'tgr',x:296,y:570,in:()=>Math.hypot(p.x-296,(p.y-570)*1.3)<26,go:()=>window.tigerUI()});
 for(const s of SHOPS){const bd=s[2]==='심부름'||s[2]==='랭킹판'||s[2]==='펫게시판'||s[2]==='건의함';
  a.push({id:'shop'+s[2],kind:bd?'board':'shop',x:s[0],y:s[1],in:()=>Math.abs(p.x-s[0])<30&&p.y>s[1]+10&&p.y<s[1]+44,
   go:()=>{if(s[2]==='용')window.shopTalk('용');else if(s[2]==='연공방')window.kiteShopUI();else if(bd)(window.boardAsk||(()=>{}))(s[2],true);else if(s[2]==='쥐')window.mouseUI();else window.shopTalk(s[2])}})}
 return window.__tgGone&&window.__tgGone()?a.filter(n=>n.id!=='tg'):a}
window.__talkList=talkList;window.__nearT=()=>NEAR;window.__talkGo=n=>{NEAR=null;pOpen=true;n.go()};
function portalTick(){NEAR=null;if(window.__talk||window.__tour)return;if(pOpen&&!(window.SnowHelp&&SnowHelp.isOpen)&&!(window.SnowInventory&&SnowInventory.isOpen)&&!mapOpen)pOpen=false;if(pOpen||mapOpen)return;
 for(const q of PORTALS){const d=Math.hypot(p.x-q[0],(p.y-q[1])*1.5);if(d<15){if(pCool!==q[2]){pCool=q[2];pOpen=true;window.portalPopup(q)}return}}
 for(const n of talkList())if(n.in()){NEAR=n;break}
 if(PORTALS.every(q=>Math.hypot(p.x-q[0],(p.y-q[1])*1.5)>34))pCool=''}
""" + s[b:]

# 테두리를 그릴 수 있게 정렬 직후에 한 번 끼워 넣기
rep("E.sort((a,b)=>a.sy-b.sy).forEach(e=>e.d());",
    "E.sort((a,b)=>a.sy-b.sy);if(window.__hlPre)try{window.__hlPre(E)}catch(e){}E.forEach(e=>e.d());")

# 게시판은 클릭했으면 "열어 볼까?"를 다시 묻지 않고 바로 연다
rep("window.boardAsk=function(nm){const a=ASK[nm];if(!a)return;if(!window.npcTalk){a[1]();return}",
    "window.boardAsk=function(nm,direct){const a=ASK[nm];if(!a)return;if(direct||!window.npcTalk){a[1]();return}")

# ---------- 2. 포탈: 소원나무 포탈 없애고, 풍등 포탈은 옛 소원나무 자리로 ----------
rep('[1061, 268, "wish", "\\uc18c\\uc6d0\\ub098\\ubb34", 352, 70], ', '')
rep('[744, 639, "lamp", "\\ud48d\\ub4f1 \\ub9cc\\ub4e4\\uae30", 272, 141]',
    '[1165, 226, "lamp", "\\ud48d\\ub4f1 \\ub9cc\\ub4e4\\uae30", 272, 110]')
# 모든 게임 해 보기(해금) 목록에서 소원나무 게임 빼기 — 포탈이 없어졌으니
rep("const MG_ALL=['jeon','kite','wish','pond','yut','lamp','tteok'];", "const MG_ALL=['jeon','kite','pond','yut','lamp','tteok'];")

# ---------- 3. 옛 소원나무 구역(오른쪽 위) 정리 ----------
rep('{"name": "wishtree", "x": 20, "y": -44, "sy": 144, "w": 240, "h": 196, "block": [114, 116, 166, 144]}, ', '')
rep('BL=[[114, 116, 166, 144], [106, 110, 128, 120], [78, 158,', 'BL=[[78, 158,')
rep("const VEN=[['rabbit',104,170,'로또 당첨되게 해주세요',0],['snake',178,172,'물린 주식 떡상하게 해주세요',3000]];", "const VEN=[];/* 소원 비는 토끼·뱀은 당산나무 앞으로 옮김 */")
rep("const ROAM=[];const LAN=[[80, -7]", "const ROAM=[];const LAN=[],LAN0=[[80, -7]")
rep("HOL=[[137, 114]]", "HOL=[]")
a = s.index(" {const gz=1+.09*Math.sin(t/1700),pu=.5+.5*Math.sin(t/900),N=40;")
b = s.index(" E.push({sy:-5,d:()=>dragonShadow(t)});", a)
s = s[:a] + s[b:]

# ---------- 4. 이름: 소원나무 → 당산나무 / 구역 이름 ----------
rep("wish:'소원나무',jeon:'전 훔쳐먹기',plaza:'풍등 만들기'", "wish:'풍등 만들기',jeon:'전 훔쳐먹기',plaza:'당산나무'")
rep('["소원나무",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["풍등",687,457,828,517]',
    '["풍등 만들기",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["당산나무",687,457,828,517]')
rep('["소원나무",1059,133,1295,193],["전",172,457,503,517],["풍등",687,457,828,517]',
    '["풍등",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["당산나무",687,457,828,517]')
rep('MTN=["연날리기","눈꽃당","소원나무","전 훔쳐먹기","풍등 만들기"', 'MTN=["연날리기","눈꽃당","풍등 만들기","전 훔쳐먹기","당산나무"')
rep("NAVT=[[160,274],[690,410],[1061,268],[246,608],[744,639]", "NAVT=[[160,274],[690,410],[1165,226],[246,608],[680,567]")
rep("wish:['소원','#d3e6f8']", "wish:['풍등','#d3e6f8']")
rep("'풍등 마을 게시판 사이'", "'눈꽃당 앞 게시판 사이'")

# ---------- 5. 소원 할매: 당산나무 뒤에 살짝 숨어 있게 ----------
rep("const GX=1300,GY=262;          // 할매: 소원나무 옆 연못가(눈에 덜 띄는 곳)",
    "const GX=658,GY=539;           // 할매: 당산나무 뒤에 살짝 숨어 있음(왼쪽 반은 줄기에 가림)")
rep("GMN={x:GX-24,y:GY+14,n:'소원나무 연못'}", "GMN={x:GX+20,y:GY+16,n:'당산나무'}")
rep("'소원나무 연못':'🐢 소원 할매'", "'당산나무':'🐢 소원 할매'")
rep("'소원나무 옆 언덕'", "'눈꽃당 옆 언덕'", count=s.count("'소원나무 옆 언덕'"))
rep("소원나무 옆 언덕", "눈꽃당 옆 언덕", count=s.count("소원나무 옆 언덕"))
rep("'소원나무 옆 연못에서\\n기다리고 계셔. 따라와!'", "'당산나무 뒤에서\\n기다리고 계셔. 따라와!'")
rep("'소원나무 옆에 사시는\\n거북이 할머니!'", "'당산나무 뒤에 사시는\\n거북이 할머니!'")
rep("'연못가에서 기다리고 계셔.\\n따라와!'", "'나무 뒤에서 기다리고 계셔.\\n따라와!'")
rep("tq('🐦 까치를 따라 소원나무 연못으로!')", "tq('🐦 까치를 따라 당산나무로!')")
rep("{t:'왜 연못에서 기다리셨어요?',go:()=>({say:['소원나무 앞은\\n보는 눈이 많아서 말이야.'",
    "{t:'왜 나무 뒤에 숨어 계세요?',go:()=>({say:['나무 앞은\\n보는 눈이 많아서 말이야.'")
rep("onPage:i=>{if(i===2)pan(-200);else if(i===3)pan(0)},", "")  # 할매 바로 옆이 나무라 화면을 옮길 필요 없음
rep("s:'연못가로'}", "s:'당산나무로'}")
# 남은 '소원나무'(대사·팁)는 모두 '당산나무'로
rep("소원나무", "당산나무", count=s.count("소원나무"))

rep("a.push({id:'nWQ',x:GX,y:GY,r:28,go:gmTalk})","a.push({id:'nWQ',x:GX,y:GY,r:36,go:gmTalk})")

# ---------- 7. 풍등 마당으로 옮기기: 윷놀이 위 풍등 소품·동물들 ----------
RDX,RDY=296,-326
rep("if(vis(640,490,850,700)){const T=performance.now(),Ok=n=>CHI[n]&&CHI[n].complete;",
    "if(vis(640+%d,490+%d,850+%d,700+%d)){const _r0=E.length;const T=performance.now(),Ok=n=>CHI[n]&&CHI[n].complete;"%(RDX,RDY,RDX,RDY))
rep("Math.hypot(p.x-720,p.y-545)>150","Math.hypot(p.x-720-(%d),p.y-545-(%d))>150"%(RDX,RDY))
a=s.index("if(vis(640+%d,490+%d"%(RDX,RDY));b=s.index("\n\n}\nfor(let _i=_w0;_i<E.length;_i++)",a)
s=s[:b]+"\n/* 풍등 마당(오른쪽 위)으로 옮김. 책상에 앉은 동물은 조금 아래로 내리고 책상보다 먼저 그려 책상이 가리게 */for(let _i=_r0;_i<E.length;_i++){const _e=E[_i],_d=_e.d,_a=_e.sy===578||_e.sy===606,_s=_a||_e.sy===1e5||_e.sy===1e6?8:0;if(_a)_e.sy-=31;_e.sy+=%d;_e.d=()=>{g.save();g.translate(%d,%d+_s);_d();g.restore()}}"%(RDY,RDX,RDY)+s[b:]
GDX,GDY=244,-340
rep("if(vis(700,520,800,680)){const T=performance.now();E.push({sy:610,d:()=>{const im=CHI.ref_gpb;if(!im||!im.complete)return;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(734,609,24,2);g.drawImage(im,0,0,32,42,722,547+",
    "if(0&&vis(%d,%d,%d,%d)){const T=performance.now();E.push({sy:%d,d:()=>{const im=CHI.ref_gpb;if(!im||!im.complete)return;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(%d,%d,24,2);g.drawImage(im,0,0,32,42,%d,%d+"%(700+GDX,520+GDY,800+GDX,680+GDY,610+GDY,734+GDX,609+GDY,722+GDX,547+GDY))
# 오른쪽 위: 파란 X 친 돌탑 4개와 福 석등 2개 없애기
import re as _re
for nm in ['cairnL','cairnL2','cairnR','cairnR2','runeA','runeB']:
    m=_re.search(r'\{"name": "%s", "x": -?\d+, "y": -?\d+, "sy": -?\d+, "w": \d+, "h": \d+, "block": null\}, '%nm, s)
    assert m, nm
    s=s[:m.start()]+s[m.end():]
rep("STN=[[61, 154], [229, 154]]","STN=[]")


# ---------- 8. 원숭이도 풍등 마당으로 (빨래 건조대 옆, 원래 자리에서 +296,-326) ----------
a=s.index("if(window.__rdy&&!window.__mkf&&(!LS('sv_mka')")
b=s.index("\n",s.index("if(vis(800,500,890,600)){",a))
seg=s[a:b]
seg=seg.replace("vis(800,460,890,600)","vis(909,76,999,216)").replace("vis(800,500,890,600)","vis(909,116,999,216)")
seg=seg.replace("(near?480:508)","(near?96:124)").replace("843","952").replace("562","178")
s=s[:a]+seg+s[b:]
rep("const mkx=()=>843+","const mkx=()=>952+")
rep("if(L('sv_oil')&&!L('sv_mk'))return {x:mkx(),y:562};","if(L('sv_oil')&&!L('sv_mk'))return {x:mkx(),y:178};")
rep("p.x=925;p.y=514;p.dir=0;TG.x=900;TG.y=486;window.__mkdemo=true","p.x=908;p.y=184;p.dir=2;TG.x=868;TG.y=184;window.__mkdemo=true")

# 풍등 마당(노란 영역)은 막힘 없이: 남은 투명 충돌 · 지운 福 석등 밑동 충돌 제거
rep("BL=[[78, 158, 100, 168], ", "BL=[")
# (옛 WSOL 소품 밑동 충돌은 wHit을 바닥 기준 WALLS로 바꾸면서 없어짐)

# ---------- 9. 지도 그림: 오른쪽 위=풍등, 가운데=당산나무(+정자) ----------
import base64 as _b64, json as _json, os as _os
DD=_os.path.dirname(_os.path.abspath(__file__))
def _u(fn): return 'data:image/png;base64,'+_b64.b64encode(open(fn,'rb').read()).decode()
_i=s.index("const MAPIN='data:image/png;base64,");_j=s.index("'",_i+len("const MAPIN='"))
s=s[:_i]+"const MAPIN='"+_u(_os.path.join(DD,'mapin.png'))+s[_j:]


# ---------- 10. 윷놀이판을 당산나무·정자 바로 아래 가운데로 (dx=-8, dy=-63) ----------
YX,YY=-8,-63
rep("const PX=110,PY=290;","const PX=%d,PY=%d;"%(110+YX,290+YY))
rep("570&&x<570+240&&y>=652&&y<652+160","%d&&x<%d+240&&y>=%d&&y<%d+160"%(570+YX,570+YX,652+YY,652+YY),count=1)  # wHit은 WALLS로 바뀌어 tileOf 한 곳만
rep("x>=541&&x<864&&y>=612&&y<836","x>=%d&&x<%d&&y>=%d&&y<%d"%(541+YX,864+YX,612+YY,836+YY))
rep('[691, 786, "yut"','[%d, %d, "yut"'%(691+YX,786+YY))
rep("[1140,520],[258,788],[691,786]","[1140,520],[258,788],[%d,%d]"%(691+YX,786+YY))
def _shift(head,newhead):
    global s
    i=s.index(head);j=s.index("\n",i)
    seg=s[i:j]
    seg=newhead+seg[len(head):]
    # 블록 끝 '}' 앞에서 이번에 넣은 그림들을 옮김
    seg=seg[:-1]+";for(let _i=_y0;_i<E.length;_i++){const _e=E[_i],_d=_e.d;_e.sy+=%d;_e.d=()=>{g.save();g.translate(%d,%d);_d();g.restore()}}}"%(YY,YX,YY)
    s=s[:i]+seg+s[j:]
_shift("if(vis(620,600,740,720)){","if(vis(%d,%d,%d,%d)){const _y0=E.length;"%(620+YX,600+YY,740+YX,720+YY))
rep("if(Math.hypot(p.x-688,p.y-685)>80)return;","if(Math.hypot(p.x-688-(%d),p.y-685-(%d))>80)return;"%(YX,YY))
_shift("if(vis(560,630,830,830)){","if(vis(%d,%d,%d,%d)){const _y0=E.length;"%(560+YX,630+YY,830+YX,830+YY))


# ---------- 7. 저잣거리 넓히기 (윗줄 16 위, 아랫줄 16 아래, 용 가게 오른쪽 18, 통로 충돌 없앰) ----------
rep("function coinFx(t){", r"""/* 저잣거리: 가게 사이 길 넓히기 */
{const T=/^(b_pig|b_mouse|b_cow|crates|lamp|pole\d|rib\d|cart)/,B=/^(b_tiger|b_horse|b_dragon|hsign\d|planter|jarpair|flag)/;
 /* 길 정리 때 빠진 돼지네 왼쪽 기둥 다시 세움 */{const q=OBJ.find(o=>o.name==='pole0');if(q){L.cairn_pole0=L.pole0;q.name='cairn_pole0';q.x=2;q.y-=16;q.sy-=16;q.block=null}}
 /* 작은 초가집(house_l): 원본 그림이 지붕 꼭대기에서 잘려 있어 눈 덮인 꼭대기를 위로 3줄 이어 둥글게 마무리 */{const q=OBJ.find(o=>o.name==='house_l'),im=L.house_l;if(q&&im){const f=()=>{const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,c=document.createElement('canvas');c.width=w;c.height=h+3;const k=c.getContext('2d');k.drawImage(im,0,3);[[22,49],[18,53],[16,55]].forEach(([a,b],y)=>{k.fillStyle='#f6ecef';k.fillRect(a,y,b-a,1);k.fillStyle='#733d2f';if(!y)k.fillRect(a,0,b-a,1);else{const s=y===1?4:2;k.fillRect(a,y,s,1);k.fillRect(b-s,y,s,1)}});c.complete=true;L.house_l=c;q.y-=3;q.h+=3};im.complete&&(im.naturalWidth||im.width)?f():im.addEventListener('load',f,{once:true})}}
 for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if(o.name==='jarsT'||o.name==='crateL'||o.name==='crateR'){OBJ.splice(i,1);continue}
  if(T.test(o.name)){o.y-=16;o.sy-=16;o.block=null}else if(B.test(o.name)){o.y+=8;o.sy+=8;o.block=null;if(/^b_dragon/.test(o.name))o.x+=18;if(o.name==='flag')o.x=442}}
 BL.length=0;BL.push([6,0,426,94],[440,20,462,104],[14,176,94,226],[170,176,282,226],[348,176,438,226],[0,282,62,292],[302,264,400,292],[0,0,462,10]);
 VEN.forEach(v=>{if(v[2]<150)v[2]-=16;else{v[2]+=8;if(v[0]==='dragon')v[1]+=18}})}
function coinFx(t){""")
rep("x=335,y=214-hgt","x=353,y=222-hgt")
rep("Math.round(335+Math.cos(a)*(4+k*7)),Math.round(212+","Math.round(353+Math.cos(a)*(4+k*7)),Math.round(220+")
rep("E.push({sy:231,d:()=>{coinFx(t)}});","E.push({sy:239,d:()=>{coinFx(t)}});")
rep("E.push({sy:230,d:()=>{g.fillStyle='#733d2f';","E.push({sy:238,d:()=>{g.fillStyle='#733d2f';")
rep("g.fillText(q[0][0],q[1],182+q[2]+8);g.fillText(q[0][1],q[1],182+q[2]+16)","g.fillText(q[0][0],q[1],190+q[2]+8);g.fillText(q[0][1],q[1],190+q[2]+16)")
rep("a.push({x:1286,y:574-52})","a.push({x:1304,y:582-52})")
rep("a.push({x:1140,y:460-52})","a.push({x:1140,y:444-52})")
rep("const SHOPS=[[988,460,'돼지'],[1140,460,'쥐'],[1276,460,'소'],[988,574,'호랑이'],[1140,574,'말'],[1286,574,'용'],","const SHOPS=[[988,444,'돼지'],[1140,444,'쥐'],[1276,444,'소'],[988,582,'호랑이'],[1140,582,'말'],[1304,582,'용'],")


# ---------- 8. '내 심부름' 창: 실시간 랭킹처럼 줄 목록 (제목 굵게 / 세부 내용 / 오른쪽 n/N) ----------
rep("map(q=>({t:q.t,n:q.att?1:Math.min(q.need,d.c[q.key]||0),need:q.need,cl:false}))","map(q=>({t:q.t,d:q.d,n:q.att?1:Math.min(q.need,d.c[q.key]||0),need:q.need,cl:false}))")
rep("""const row=q=>{const dn=q.cl,rd=!dn&&q.n>=q.need,st=q.s||(dn?'완료':rd?'받기!':q.n+'/'+q.need);return `<div style="display:flex;justify-content:space-between;gap:.8em;padding:.7em .2em;border-top:1px dashed #e6d3b0;${dn?'color:#9a8a78;text-decoration:line-through':''}"><b style="font-weight:700;color:${rd?'#c0503c':'#4a2f20'}">${q.t}</b><span style="white-space:nowrap;color:${rd?'#c0503c':'#8a5a3a'};font-weight:700">${st}</span></div>`};""",
"""const row=(q,i)=>{const dn=q.cl,rd=!dn&&q.n>=q.need,ds=String(q.d||q.s||'').replace(/\\s*\\(?\\d+\\/\\d+\\)?\\s*$/,'');return `<div class="rk-r mq-r${rd?' me':''}${dn?' dn':''}" data-r="${i}"><div class="mq-l"><b class="mq-t">${q.t}</b>${ds?`<span class="mq-d">${ds}</span>`:''}</div><em class="mq-n">${rd?'<i>완료!</i>':(q.n+'/'+q.need)}</em><i class="mqc">›</i></div>`};""")
rep("""const h=`<div class="ppw"><div class="pp" style="width:100%;max-width:30em;text-align:left;font:700 15px/1.4 'SnowText','Noto Sans KR',sans-serif">${L.length?L.map(row).join('')""",
    """const h=`<style>.sh-back.sh-web:has(.myq) .sh-scroll{zoom:.6}.sh-back.sh-web:has(.myq) .sh-guide{zoom:1.55}.sh-back.sh-web:has(.myq) .sh-body{display:flex;align-items:center;justify-content:center}.myq{justify-content:center!important;margin:0 auto;gap:.6em!important}.myq .rk-list{max-height:22em;overflow-y:auto;padding:.1em}.sh-back.sh-web:has(.myq) .sh-body{padding:48px 22px 64px!important;box-sizing:border-box}.sh-back.sh-web:has(.myq) .myq .rk-list{max-height:17.5em}.sh-back.sh-web:has(.myq) .sh-x{right:104px;top:16px}.sh-back:has(.myq) #mqBoard{margin-bottom:.2em}.mq-r{padding:.55em .9em!important;align-items:center}.mq-l{flex:1;min-width:0;display:flex;flex-direction:column;gap:.15em;text-align:left}.mq-r .mq-t{width:auto;display:block;text-align:left;font-weight:800;color:#4a2f20!important;font-size:1em}.mq-r.me .mq-t{color:#a8442f!important}.mq-r .mq-n{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;min-width:0!important;line-height:1.2!important;font-size:1em!important}.mq-d{font-weight:500;font-size:.82em;color:#7a5a44;line-height:1.35}.mq-n{font-style:normal;font-weight:800;color:#8a5a3a;white-space:nowrap;display:flex;flex-direction:column;align-items:flex-end;gap:.1em}.mq-n i{font-style:normal;font-size:.72em;color:#c0503c}.mq-r.dn{opacity:.55}</style><div class="ppw"><div class="pp myq" style="width:100%;max-width:30em;text-align:left;font:700 15px/1.4 'SnowText','Noto Sans KR',sans-serif">${L.length?'<p class="mqhint">심부름을 누르면 어디로 가서 뭘 할지 알려 줘요.</p><div class="rk-list">'+L.map(row).join('')+'</div>'""")

# ---------- 11. 지도 이름·이름표 크기·도착 자리 (2026-12-26): 위 가운데=눈 쌓인 언덕(눈사람), 가운데=눈꽃당·당산나무 ----------
MAPREP=[
 # 마을에서 구역에 들어갈 때 뜨는 이름
 ("lantern:'눈꽃당',wish:'풍등 만들기',jeon:'전 훔쳐먹기',plaza:'당산나무'", "lantern:'눈 쌓인 언덕',wish:'풍등 만들기',jeon:'전 훔쳐먹기',plaza:'눈꽃당·당산나무'"),
 # 지도 칸 이름, 누르면 도착하는 자리: 언덕=눈사람(540,152) 바로 옆 / 눈꽃당·당산나무=눈꽃당 계단 앞, 당산나무 오른쪽
 ('MTN=["연날리기","눈꽃당","풍등 만들기","전 훔쳐먹기","당산나무"', 'MTN=["연날리기","눈 쌓인 언덕","풍등 만들기","전 훔쳐먹기","눈꽃당·당산나무"'),
 ("NAVT=[[160,274],[690,410],[1165,226],[246,608],[680,567]", "NAVT=[[160,274],[590,156],[1165,226],[246,608],[735,422]"),
 # PC 지도 이름표: 가로 크기 통일(그림 바탕은 src/mapart2.py labels)
 ('const L=[["연날리기",207,133,467,193],["눈꽃당",664,133,851,193],["풍등 만들기",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["당산나무",687,457,828,517],["저잣거리",1107,457,1248,517],["연못",267,781,407,841],["정문·윷놀이",664,781,851,841],["떡국 만들기",1023,781,1332,841]];',
  'const L=["연날리기","눈 쌓인 언덕","풍등 만들기","전 훔쳐먹기","눈꽃당·당산나무","저잣거리","연못","정문·윷놀이","떡국 만들기"].map((n,i)=>{const x=339+i%3*420,y=133+(i/3|0)*324;return[n,x-124,y,x+120,y+60]});'),
 # 오른쪽 위 작은 지도: 칸이 좁아 짧은 이름, 이름표 크기는 모두 같게
 ('const MML=[["연날리기",207,133,467,193],["눈꽃당",664,133,851,193],["풍등",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["당산나무",687,457,828,517],["저잣거리",1107,457,1248,517],',
  'const MML=[["연날리기",207,133,467,193],["눈 쌓인 언덕",664,133,851,193],["풍등",1059,133,1295,193],["전 훔쳐먹기",172,457,503,517],["눈꽃당",687,457,828,517],["저잣거리",1107,457,1248,517],'),
 ("tw=mg.measureText(l[0]).width,bw=Math.max((l[3]-l[1])*k+4,tw+14),bh=33;", "bw=W*.3,bh=33;"),
 ("mg.fillText(l[0],cx,cy+1)}", "mg.fillText(l[0],cx,cy+1,bw-10)}"),
]
for _a,_b in MAPREP: rep(_a,_b)

# ---------- 6. 새 그림·클릭 코드 붙이기 (x-boot 맨 끝에서 실행) ----------
js = open(_os.path.join(DD,'inject.js'),encoding='utf-8').read().replace('%RECTS%', open(_os.path.join(DD,'sheet.json')).read().strip()).replace('%SHEET%', _u(_os.path.join(DD,'sheet.png')))
k = '<script>(function(){var run=function(){var ss='
rep(k, '<script type="text/x-boot">' + js + '</script>' + k)

open(OUT, 'w', encoding='utf-8').write(s)
print('ok', len(s.encode()))
