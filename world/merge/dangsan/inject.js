/* ===== 클릭해서 말 걸기 · 노란 테두리 · 당산나무 · 풍등 마당 =====
   - NPC·가게·게시판은 가까이 가면 노란 테두리가 뜨고, 클릭(탭)해야 말을 건다. (portalTick 이 window.__nearT 로 알려 줌)
   - 윷놀이 위: 왼쪽 당산나무 · 오른쪽 정자(할매는 나무 뒤에 살짝 숨음), 옛 소원나무 자리는 풍등 만들기 마당(풍등 소품·동물들을 옮겨 옴) */
(function(){
const cv=document.getElementById('c');
/* 그림 시트 한 장(당산나무·정자·보라 훈장·지도 칸 2개): 임베드 그림 수를 늘리지 않으려고 실행 중에 잘라 씀 */
const SR=%RECTS%,SHT=new Image(),_cv=r=>{const c=document.createElement('canvas');c.width=r[2];c.height=r[3];c.complete=false;return c};
const TREE=_cv(SR.tree);
const TB={x:630,y:549},TL={x:630-96,y:549-160,w:193,h:171};
const PAV=_cv(SR.pav);const PV={x:675,y:451,w:156,h:98,sy:549};
const HJ=_cv(SR.hj);/* 정자 위 보라색 옷 기니 훈장님 */
SHT.onload=()=>{[[TREE,SR.tree],[PAV,SR.pav],[HJ,SR.hj]].forEach(([c,r])=>{c.getContext('2d').drawImage(SHT,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);c.complete=true});
 /* 지도 칸: 오른쪽 위=풍등 만들기, 가운데=당산나무 */try{const mk=r=>{const c=_cv(r);c.getContext('2d').drawImage(SHT,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);return c.toDataURL()};MTI[2]=mk(SR.m2);MTI[4]=mk(SR.m4)}catch(e){}};
SHT.src='%SHEET%';
const ST={x:1040,y:236};
const HX=PV.x+78,HY=PV.y+70,HB=['에헴! 새해 복 많이 받게나','세배는 드렸는가? 허허','떡국은 몇 그릇 먹었는가?'];
/* 수풀(장승 뒤) 충돌 없애기 */
try{for(const L of [PHBL,PHBLW])for(let i=L.length-1;i>=0;i--)if(L[i][0]===555&&L[i][1]===792&&L[i][2]===583&&L[i][3]===800)L.splice(i,1);const b=PHO.find(o=>o.name==='bgsh2');if(b)b.block=null}catch(e){}
/* 건물 모양 이름표(한옥·현판·솟을대문·정자 등)는 구름 이름표만 하게 줄임 */
try{const S=['nt_hanok','nt_chogajip','nt_dambyeok','nt_snow_hanok','nt_hyeonpan','nt_soseul','nt_jeongja','nt_changho','nt_chorong','nt_byeongpung','nt_gojip'],f=.72;
 S.forEach(k=>{const n=NT_DATA[k];if(!n||n.__sc)return;n.__sc=1;n.size=n.size.map(v=>v*f);n.box=n.box.map(v=>v*f);n.anchor=n.anchor.map(v=>v*f)})}catch(e){}
/* 정자 위 보라 훈장님: 클릭하면 설 인사 */
function hjTalk(){const ok=window.npcTalk({name:'기니 훈장님',port:'gp',start:{say:['에헴! 새해 복 많이 받게나.','설날 아침엔 웃어른께\n세배부터 드리는 법이라네.'],
 ch:[{t:'새해 복 많이 받으세요! (넙죽 세배)',go:()=>({say:['허허, 절하는 모양새가 아주 반듯하구먼!','올 한 해 하는 일마다\n술술 풀리길 바라네.'],ch:[{t:'감사합니다!',go:()=>null}]})},
  {t:'떡국 드셨어요?',go:()=>({say:['암, 한 그릇 뚝딱 비웠지.','떡국 한 그릇에 나이도 한 살 먹었으니\n이제 철 좀 들어야겠구먼. 허허!'],ch:[{t:'저도 먹으러 갈래요!',go:()=>null}]})},
  {t:'설날엔 뭐 하고 놀아요?',go:()=>({say:['윷놀이, 연날리기, 썰매 타기...\n설날엔 놀거리가 한가득이지.','저 아래 윷놀이판에서\n한 판 던지고 오게나!'],ch:[{t:'다녀올게요!',go:()=>null}]})}]}});
 if(ok)try{const c=document.querySelector('#npct canvas'),q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);q.imageSmoothingEnabled=false;q.setTransform(c.width/48,0,0,c.height/48,0,0);q.drawImage(HJ,0,0,32,42,8,4,32,42);q.setTransform(1,0,0,1,0,0)}catch(e){}}
const hjN={id:'hj',x:HX,y:HY,r:46,go:hjTalk};
setInterval(()=>{const o=window.__npcs;if(typeof o!=='function'||o.__hj)return;const f=function(){return (o.apply(this,arguments)||[]).concat([hjN])};for(const k in o)f[k]=o[k];f.__hj=1;window.__npcs=f},500);
try{WSOL.push([608,527,652,551]);WSOL.push([686,523,826,543])}catch(e){}
{const i=PHO.findIndex(o=>o.name==='bigpine');if(i>=0)PHO.splice(i,1)}
/* 볏짚 더미 두 개는 없앰, 수레는 윷놀이판 옆으로 */
for(let i=PHO.length-1;i>=0;i--){const n=PHO[i].name;if(n==='phay0'||n==='phay1')PHO.splice(i,1);else if(n==='pcart1'){PHO[i].x+=46;PHO[i].y-=40;PHO[i].sy-=40}}
/* 윷놀이 위 풍등 소품(책상·멍석·풍등·빨래 건조대·항아리)을 풍등 마당으로 */
{const DX=296,DY=-326,MV=/^(rt\d_tabS|rr2?_rack|rl\d_l[A-Z]|pbigmat|pjd1)$/;PHO.forEach(o=>{if(MV.test(o.name)){o.x+=DX;o.y+=DY;o.sy+=DY}});
 /* 풍등 마당은 막힘 없이 지나갈 수 있게: 책상 충돌은 옮기지 않고 없앰 */try{for(let i=PHBLW.length-1;i>=0;i--){const b=PHBLW[i];if((b[0]>=650&&b[0]<=745&&b[1]>=530&&b[1]<=562)||(b[0]>=920&&b[2]<=1180&&b[1]>=140&&b[3]<=282))PHBLW.splice(i,1)}}catch(e){}}

/* ---------- 클릭 범위(월드 좌표) ---------- */
function boxOf(n){
 if(n.kind==='board'){const o=PHO.find(o=>/board$/.test(o.name)&&n.x>=o.x&&n.x<=o.x+o.w&&Math.abs(o.sy-n.y)<24);if(o)return {x0:o.x-1,y0:o.y-1,x1:o.x+o.w+1,y1:o.y+o.h+1,fy:o.sy};return {x0:n.x-24,y0:n.y-56,x1:n.x+24,y1:n.y+4,fy:n.y}}
 if(n.kind==='shop')return {x0:n.x-28,y0:n.y-46,x1:n.x+28,y1:n.y+8,fy:n.y};
 if(n.id==='mk')return {x0:n.x-18,y0:n.y-70,x1:n.x+18,y1:n.y-16,fy:n.y-24};
 if(n.id==='tg')return {x0:n.x-26,y0:n.y-66,x1:n.x+26,y1:n.y+8,fy:n.y+4};
 if(n.id==='hj')return {x0:n.x-28,y0:n.y-50,x1:n.x+28,y1:n.y+6,fy:PV.sy+.1};
 if(n.id==='qs'){const o=PHO.find(o=>o.name==='qsm');if(o)return {x0:o.x-2,y0:o.y-2,x1:o.x+o.w+2,y1:o.y+o.h+2,fy:o.sy}}
 return {x0:n.x-18,y0:n.y-46,x1:n.x+18,y1:n.y+6,fy:n.y}}
window.__talkBox=boxOf;
const inBox=(b,w,m)=>w.x>=b.x0-m&&w.x<=b.x1+m&&w.y>=b.y0-m&&w.y<=b.y1+m;
function toWorld(e){const c=window.__cam,r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(cv.width/r.width)/c.Z+c.cx,y:(e.clientY-r.top)*(cv.height/r.height)/c.Z+c.cy}}
const blocked=()=>!window.__cam||window.__talk||window.__introOn||window.__boardOn||window.__tour;
function pick(w){const N=window.__nearT&&window.__nearT();if(N&&inBox(boxOf(N),w,2))return N;
 for(const n of (window.__talkList?window.__talkList():[]))if(inBox(boxOf(n),w,-4))return n;return null}
/* ---------- 터치(클릭) 이동: 조이스틱 대신 누른 곳으로 걸어감. NPC를 누르면 다가가서 말 걸기 ---------- */
let mvDown=false,mvLast=null,mvT0=0;
function setGoal(e,first){const w=toWorld(e);const n=first?pick(w):null;
 if(n&&n.in()){window.__mvT=null;mvDown=false;window.__talkGo(n);return}
 window.__tapFx={x:w.x,y:w.y,t:performance.now()};window.__mvT=n?{x:n.x,y:n.y+(n.kind?26:12),n,t:performance.now()}:{x:w.x,y:w.y,t:performance.now()};mvLast={x:p.x,y:p.y};mvT0=performance.now()}
cv.addEventListener('touchstart',e=>{if(!blocked())e.preventDefault()},{passive:false});
cv.addEventListener('pointerdown',e=>{if(blocked()||e.button>0)return;mvDown=true;setGoal(e,true)});
addEventListener('pointerup',()=>{mvDown=false});addEventListener('pointercancel',()=>{mvDown=false});
/* 조이스틱을 만지면 누른 곳으로 가던 걸음은 멈춤 */{const pd=document.getElementById('pad');if(pd)['touchstart','mousedown'].forEach(ev=>pd.addEventListener(ev,()=>{window.__mvT=null},{passive:true}))}
const anyKey=()=>{try{return Object.keys(keys).some(k=>keys[k])}catch(_){return false}};
(function mvLoop(){requestAnimationFrame(mvLoop);const T=window.__mvT;if(!T)return;
 if(blocked()||anyKey()){window.__mvT=null;pset(0,0);return}
 if(T.n&&T.n.in()){window.__mvT=null;pset(0,0);mvDown=false;window.__talkGo(T.n);return}
 const d=Math.hypot(T.x-p.x,T.y-p.y);if(d<(T.n?1.5:3)){window.__mvT=null;pset(0,0);return}
 const now=performance.now();if(now-mvT0>700){if(mvLast&&Math.hypot(p.x-mvLast.x,p.y-mvLast.y)<2&&!mvDown){window.__mvT=null;pset(0,0);return}mvLast={x:p.x,y:p.y};mvT0=now}
 const a=d>24&&window.__pf?window.__pf.dir(p,T,now):Math.atan2(T.y-p.y,T.x-p.x);const k=Math.min(1,d/10+.35);pset(Math.cos(a)*k,Math.sin(a)*k)})();
cv.addEventListener('mousemove',e=>{if(blocked()){cv.style.cursor='';return}const n=pick(toWorld(e));cv.style.cursor=n&&n.in()?'pointer':''});

/* ---------- 노란 테두리: 그 NPC만 따로 그려서 실루엣을 뜸 ---------- */
const BG=document.createElement('canvas'),bx=BG.getContext('2d'),TM=document.createElement('canvas'),tx=TM.getContext('2d',{willReadFrequently:true}),POOL=[];
/* 평소에도 말 걸 수 있는 NPC·가게·게시판 모두 노란 테두리(가까이 가면 더 진하게 반짝) */
function hlOne(E,n,k,near){
 const b=boxOf(n),M=g.getTransform(),Zs=M.a;if(!Zs)return;
 const dx=Math.floor(M.a*b.x0+M.e),dy=Math.floor(M.d*b.y0+M.f),dw=Math.ceil((b.x1-b.x0)*Zs)+2,dh=Math.ceil((b.y1-b.y0)*Zs)+2;
 if(dx>cv.width||dy>cv.height||dx+dw<0||dy+dh<0)return;
 const C=E.filter(e=>!e.noHl&&!e.hlO&&Math.abs(e.sy-b.fy)<=3&&Math.abs(e.sy-p.y)>.01);if(!C.length)return;
 if(!POOL[k]){const c=document.createElement('canvas');POOL[k]={c,x:c.getContext('2d',{willReadFrequently:true})}}
 const P=POOL[k],SP=P.c,sx=P.x,key=n.id+'|'+b.x0+'|'+b.y0+'|'+b.y1+'|'+Zs+'|'+dw+'|'+dh+'|'+C.length,now=performance.now();
 /* 렉 방지: 테두리 모양은 저장해 두고 재사용(가까운 것만 0.15초, 나머지는 1초마다 / 한 프레임에 새로 뜨는 건 2개까지) */
 if(P.ui&&(P.key===key&&now-P.t<(near?150:1000)||HLB<=0)){if(!P.ui.length)return;const used=P.ui.map(i=>C[i]).filter(Boolean);if(!used.length)return;drawHl(E,used,SP,dx,dy,near,Zs);return}
 if(HLB--<=0)return;P.key=key;P.t=now;P.ui=[];
 if(BG.width!==dw||BG.height!==dh){BG.width=TM.width=dw;BG.height=TM.height=dh}
 if(SP.width!==dw||SP.height!==dh){SP.width=dw;SP.height=dh}
 bx.clearRect(0,0,dw,dh);bx.drawImage(cv,dx,dy,dw,dh,0,0,dw,dh);sx.clearRect(0,0,dw,dh);
 const A=dw*dh;let used=[];
 /* 하나씩 그려 보고, 칸을 거의 다 덮는 것(가게 건물 등)은 빼고 사람(동물)만 남김 */
 for(const e of C){g.save();g.beginPath();g.rect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);g.clip();g.clearRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);try{e.d()}catch(_){}g.restore();
  tx.clearRect(0,0,dw,dh);tx.drawImage(cv,dx,dy,dw,dh,0,0,dw,dh);tx.clearRect(0,0,dw,2);tx.clearRect(0,dh-3,dw,3);tx.clearRect(0,0,2,dh);tx.clearRect(dw-3,0,3,dh);const d=tx.getImageData(0,0,dw,dh).data;let q=0;for(let i=3;i<d.length;i+=16)if(d[i]>160)q++;q*=4;
  if(q>A*.012&&q<A*(n.kind==='board'?.99:.5)){sx.drawImage(TM,0,0);used.push(e);P.ui.push(C.indexOf(e))}}
 g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(dx,dy,dw,dh);g.drawImage(BG,dx,dy);g.restore();
 if(!used.length)return;
 const id=sx.getImageData(0,0,dw,dh),d=id.data;for(let i=0;i<d.length;i+=4){if(d[i+3]>160){d[i]=255;d[i+1]=214;d[i+2]=64;d[i+3]=255}else d[i+3]=0}sx.putImageData(id,0,0);
 /* 게시판: 안을 칠하지 않고 바깥 테두리 고리만(모양 = 한 칸 넓힌 것 − 원래 모양) */
 SP.__ring=n.kind==='board';if(SP.__ring){const u=Math.max(1,Math.round(Zs)),R=P.r||(P.r=document.createElement('canvas')),rx=R.getContext('2d');R.width=dw;R.height=dh;for(const q of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]])rx.drawImage(SP,q[0]*u,q[1]*u);rx.globalCompositeOperation='destination-out';rx.drawImage(SP,0,0);rx.globalCompositeOperation='source-over';sx.clearRect(0,0,dw,dh);sx.drawImage(R,0,0)}
 drawHl(E,used,SP,dx,dy,near,Zs)}
function drawHl(E,used,SP,dx,dy,near,Zs){
 const al=near?.7+.3*Math.sin(performance.now()/220):.6,u=Math.max(1,Math.round(Zs));
 E.splice(Math.min(...used.map(e=>E.indexOf(e))),0,{sy:used[0].sy,hlO:1,noHl:1,d:()=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=al;if(SP.__ring){g.drawImage(SP,dx,dy);g.restore();return}for(const q of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]])g.drawImage(SP,dx+q[0]*u,dy+q[1]*u);if(near){g.globalAlpha=al*.35;for(const q of [[-2,0],[2,0],[0,-2],[0,2]])g.drawImage(SP,dx+q[0]*u,dy+q[1]*u)}g.restore()}})}
let HLB=2;window.__hlPre=function(E){if(window.__talk)return;HLB=2;const N=window.__nearT&&window.__nearT();let k=0;
 for(const n of (window.__talkList?window.__talkList():[])){try{hlOne(E,n,k++,N&&(N===n||N.id===n.id&&N.x===n.x&&N.y===n.y))}catch(_){}}
 if(N&&!(window.__talkList?window.__talkList():[]).some(n=>n===N||n.id===N.id&&n.x===N.x&&n.y===N.y)){try{hlOne(E,N,k++,true)}catch(_){}}};

/* ---------- 당산나무 · 소원 비는 토끼와 뱀 · 풍등 마당 ---------- */
const VEN=[['rabbit',604,568,'그러게 말이야',3000],['snake',580,562,'이번 설도 시끌벅적하네',0]];
let fa=1,fp=1;
function lanternPx(x,y,a){g.globalAlpha=a*.35;g.fillStyle='#ffc46a';g.fillRect(x-4,y-3,9,11);g.globalAlpha=a;
 g.fillStyle='#4a3040';g.fillRect(x-2,y-1,5,1);g.fillRect(x-3,y,7,6);g.fillStyle='#ffe2a0';g.fillRect(x-2,y,5,5);g.fillStyle='#fff6d8';g.fillRect(x-1,y+1,2,3);g.fillStyle='#ff9a3c';g.fillRect(x,y+5,1,2);g.globalAlpha=1}
function draw(E,t,vis){
 {/* 누른 자리 표시(픽셀): 노란 화살표가 떨어지며 사라짐 + 걷는 동안 목표 위에 노란 화살표가 통통 */
  const arrow=(x,y)=>{const O='#8a4f10',Y='#ffd84a';for(let i=0;i<4;i++){g.fillStyle=O;g.fillRect(x-4+i,y+i-1,9-2*i,1)}g.fillStyle=O;g.fillRect(x-1,y+3,3,1);for(let i=0;i<3;i++){g.fillStyle=Y;g.fillRect(x-3+i,y+i,7-2*i,1)}g.fillStyle='#fff6c0';g.fillRect(x-3,y,2,1)};
  const F=window.__tapFx;if(F){const age=t-F.t;if(age>700)window.__tapFx=null;else E.push({keep:1,sy:1e6+5,noHl:1,d:()=>{const u=Math.min(1,age/320),x=Math.round(F.x),y=Math.round(F.y),dd=Math.round(9-u*5),L=3;g.save();g.globalAlpha=age<450?1:Math.max(0,1-(age-450)/250);
   /* 네모 테두리 없이: 화살표가 위에서 톡 떨어지며 사라짐(걷는 중엔 통통 화살표만) */if(!(window.__mvT&&!window.__mvT.n))arrow(x,y-8-Math.round((1-u)*6));g.restore()}})}
  const T=window.__mvT;if(T&&!T.n)E.push({keep:1,sy:1e6+4,noHl:1,d:()=>{const x=Math.round(T.x),y=Math.round(T.y),b=Math.round(Math.abs(Math.sin(t/180))*3);g.save();g.fillStyle='rgba(60,40,80,.28)';g.fillRect(x-2,y,5,1);g.fillRect(x-1,y-1,3,1);arrow(x,y-8-b);g.restore()}})}
 if(vis(TL.x,TL.y,PV.x+PV.w,TB.y+30)){
  E.push({sy:-9000,noHl:1,d:()=>{g.fillStyle='rgba(40,40,80,.16)';g.beginPath();g.ellipse(TB.x,TB.y-2,70,14,0,0,7);g.fill()}});
  const beh=p.x>TL.x+10&&p.x<TL.x+TL.w-10&&p.y>TL.y+14&&p.y<TB.y-18;fa+=((beh?.45:1)-fa)*.18;
  E.push({sy:TB.y,noHl:1,d:()=>{if(!TREE.complete)return;g.globalAlpha=fa;g.drawImage(TREE,TL.x,TL.y);g.globalAlpha=1}});
  const bp=p.x>PV.x+20&&p.x<PV.x+PV.w-6&&p.y>PV.y+4&&p.y<PV.sy-20;fp+=((bp?.5:1)-fp)*.18;
  E.push({sy:-8999,noHl:1,d:()=>{g.fillStyle='rgba(40,40,80,.14)';g.fillRect(PV.x+10,PV.sy-12,PV.w-20,6)}});
  E.push({sy:PV.sy,noHl:1,d:()=>{if(!PAV.complete)return;g.globalAlpha=fp;g.drawImage(PAV,PV.x,PV.y);g.globalAlpha=1}});
  E.push({sy:PV.sy+.1,d:()=>{if(!HJ.complete)return;const c=t%4200,f=c<700?2:(Math.sin(t/520)>.45?1:0);g.globalAlpha=fp;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(PV.x+70,PV.y+69,16,2);g.drawImage(HJ,f*32,0,32,42,PV.x+62,PV.y+70-41+(Math.sin(t/520)>.45?-1:0),32,42);g.globalAlpha=1}});
  {const ph=(t+7000)%12000;if(ph<4600&&Math.hypot(p.x-HX,p.y-HY)<125&&!window.__wqHide&&!window.__talk)E.push({sy:1e6,noHl:1,d:()=>wbub(HX,HY-44,HB[Math.floor((t+7000)/12000)%HB.length])})}
  const ZL=window.__ZL&&window.__ZL.wish&&window.__ZL.wish.L;
  if(ZL)VEN.forEach(v=>{const im=ZL['v_'+v[0]];E.push({sy:v[2],noHl:1,d:()=>{if(!im||!im.complete)return;const c=(t+15000-v[4])%15000,k=c%3200,hop=(c<9500&&k<640)?Math.round(3*Math.abs(Math.sin(Math.PI*k/320))):0,bb=Math.sin(t/430+v[1])>.4?-1:0;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(v[1]-8,v[2]-1,16,2);g.drawImage(im,v[1]-16,v[2]-38+bb-hop)}});
   const ph=t%10000,sl=v[4]>0?1:0;if(ph>=sl*5000&&ph<sl*5000+4600&&Math.hypot(p.x-v[1],p.y-v[2])<125&&!window.__wqHide)E.push({sy:1e6,noHl:1,d:()=>wbub(v[1],v[2]-37,v[3])})})}
 if(vis(ST.x-80,ST.y-220,ST.x+80,ST.y+20))E.push({sy:1e6-30,noHl:1,d:()=>{for(let i=0;i<6;i++){const P=11000,u=((t+i*P/6)%P)/P,x=Math.round(ST.x-44+i*17+Math.sin(u*6+i)*8),y=Math.round(ST.y-40-u*190),a=Math.min(1,u*6,(1-u)*3);if(a>0)lanternPx(x,y,a)}}})}
const o=window.__wqDraw;window.__wqDraw=function(E,t,vis){if(o)o(E,t,vis);draw(E,t,vis)};
})();
