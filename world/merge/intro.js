/* 눈꽃마을 시작 화면: 로그인(임베드) → 로고 화면 → 캐릭터 만들기(처음 한 번) → 로딩 → 마을
   - 월드 아틀라스가 풀리기 전에 바로 뜨도록 world.html 맨 앞에서 실행된다(intro_build.py).
   - 그림은 window.__INTRO_IMG(기존 에셋 묶음 한 장) + 코드로 그린 픽셀.
   - 온라인 설정은 online/config.js 의 window.SV_ONLINE (없으면 로컬 테스트 모드). */
/* 캔버스 글씨도 프리텐다드 Medium(SnowText)으로 통일: ctx.font 에 넣는 글꼴 앞에 SnowText를 끼움.
   SnowText는 Medium 파일 하나라 700/800/bold를 줘도 Medium으로 그려짐. 제목·편지 글꼴(SVTitle 등)은 그대로 */
(function(){try{const P=CanvasRenderingContext2D.prototype,D=Object.getOwnPropertyDescriptor(P,'font');if(!D||!D.set)return;const C=new Map();
 Object.defineProperty(P,'font',{configurable:true,get(){return D.get.call(this)},set(v){if(typeof v==='string'){let w=C.get(v);if(w===undefined){w=/SnowText|SVTitle|SVLetter|SVBody/.test(v)?v:v.replace(/(\d+(?:\.\d+)?px(?:\/\S+)?\s+)/,'$1"SVBody","SnowText",');if(C.size<500)C.set(v,w)}v=w}D.set.call(this,v)}})}catch(e){}})();
(function(){
'use strict';
const CFG=window.SV_ONLINE||{};
const ANIMALS=[['rabbit','토끼','🐰'],['tiger','호랑이','🐯'],['dragon','용','🐲'],['horse','말','🐴'],['sheep','양','🐑'],['monkey','원숭이','🐵'],['chicken','닭','🐔'],['dog','강아지','🐶'],['pig','돼지','🐷'],['mouse','쥐','🐭'],['cow','소','🐮'],['snake','뱀','🐍']];

window.SV_CHAR_DATA={ANIMALS};
const TIPS=['사실 호야네 어머니는 호야가 먹을 전을 미리 빼둔답니다.','토순이는 쥐돌이 보려고 모자를 93개나 구매했어요.','1월 1일에 소원나무에서 소원을 빌면 이뤄진다고 해요.',
 '원숭이는 상자 쓰고 놀다 머리가 꼈대요. 참기름 주세요!','기니 훈장님은 눈꽃당 마루 밑에 몰래 간식을 숨겨 두신대요.','아기 양은 엄마 연 공방이 잘되길 매일 빌고 있어요.',
 '용 사장님 가게에선 큰돈을 벌 수도… 다 잃을 수도 있어요.','눈사람은 마을에 숨은 눈송이를 찾고 있어요.','쥐 사장님은 구쮜 모자 하나에 자존심을 걸었대요.',
 '뱀은 물린 주식이 떡상하길 소원나무에 빌었대요.','소는 군고구마를 팔면서 몰래 하나씩 먹는대요.','호랑이는 연날리기만 하면 "야르렁~" 하고 신이 난대요.',
 '꿀팁: "지도" 버튼(PC는 M 키)으로 마을 전체를 봐요.','꿀팁: 말 사장님 교환소의 호적 변경권·동물 변신약으로 닉네임·동물을 바꿀 수 있어요.','꿀팁: 매일 바뀌는 "오늘의 심부름"을 하면 엽전을 받아요.',
 '꿀팁: 포탈 위에 서면 미니게임을 시작할 수 있어요.','꿀팁: 채팅을 치면 친구들 머리 위에 말풍선이 떠요.','꿀팁: "계정으로 시작하기"면 다른 기기에서도 이어 해요.'];
const LSg=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const SSg=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}};
const SSs=(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}};
const esc=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
window.__introOn=true;

/* ---------- DOM ---------- */
const root=document.createElement('div');root.id='svi';
root.innerHTML=`<canvas id="svi-scene"></canvas>
<div id="svi-logo"><div class="lg-in"></div></div><div id="svi-tap">화면을 눌러 시작하기</div>
<button id="svi-fb" type="button" aria-label="오류·건의 보내기" title="오류·건의 보내기"><span>📮</span>건의함</button>
<div class="svi-card" id="svi-login"></div>
<div class="svi-card" id="svi-char"></div>
<div id="svi-load"><canvas id="svi-mo" width="200" height="100"></canvas><canvas id="svi-sp" width="190" height="44"></canvas>
 <div id="svi-lt"></div><div id="svi-pct"><i></i></div><div id="svi-tip"></div></div>`;
(document.body||document.documentElement).appendChild(root);
const $=s=>root.querySelector(s);
{const t='송편 빚는 중...';$('#svi-lt').innerHTML=[...t].map((c,i)=>`<span style="animation-delay:${i*.08}s">${c===' '?'&nbsp;':c}</span>`).join('')}
// 로고: '눈꽃마을 로고' 디자인(아티팩트)의 픽셀 글자를 그대로 옮겨 캔버스에 그림. CFG.logo 에 이미지 경로를 주면 그걸 씀
const LOGO=(()=>{
 const GLYPHS=[[".####...............",".####...............",".####...............",".################...",".################...",".################...",".################...","....................","####################","####################","####################","####################","........####........","........####........","....................",".####...............",".####...............",".####...............",".##################.",".##################.",".##################.",".##################."],
 ["########....########","########....########","########....########","########....########","....####........####","....####........####","........####........","........####........","####################","####################","####################","####################","....................","........####........","..################..","..################..",".......######.......","......########......",".....####..####.....","...#####....#####...",".#####........#####.","####............####"],
 ["..............####..","..............####..","..............####..","############..####..","############..####..","############..####..","############..####..","####....####..####..","####....####..####..","####....####..######","####....####..######","####....####..######","####....####..######","####....####..####..","####....####..####..","############..####..","############..####..","############..####..","############..####..","..............####..","..............####..","..............####.."],
 ["......########......","....############....","...####......####...","...####......####...","....############....","......########......","....................","####################","####################","####################","####################","....................",".################...",".################...",".............####...",".################...",".################...",".################...",".####...............",".##################.",".##################.",".##################."]];
 const BIG=[".....#.....","...#.#.#...","....###....",".#...#...#.","..#..#..#..","###########","..#..#..#..",".#...#...#.","....###....","...#.#.#...",".....#....."],SMALL=["..#..",".###.","#####",".###.","..#.."];
 const BOUNCE=[1,-3,0,2],GAP=[0,0,3,3],DEPTH=[3,3,4,3],Z=[1,2,4,3];
 const toSet=rows=>{const s=new Set();rows.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='#')s.add(x+','+y)});return s};
 const xy=k=>k.split(',').map(Number);
 const dil=s=>{const o=new Set(s);s.forEach(k=>{const[x,y]=xy(k);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)o.add((x+dx)+','+(y+dy))});return o};
 const ext=(s,d)=>{const o=new Set(s);s.forEach(k=>{const[x,y]=xy(k);for(let i=1;i<=d;i++){o.add(x+','+(y+i));o.add((x+1)+','+(y+i))}});return o};
 const mix=(a,b,t)=>{const pa=parseInt(a.slice(1,7),16),pb=parseInt(b.slice(1,7),16);return '#'+[16,8,0].map(n=>Math.round(((pa>>n)&255)*(1-t)+((pb>>n)&255)*t).toString(16).padStart(2,'0')).join('')};
 const round=F=>{const o=new Set(F),h=(x,y)=>F.has(x+','+y);F.forEach(k=>{const[x,y]=xy(k);const u=!h(x,y-1),d=!h(x,y+1),l=!h(x-1,y),r=!h(x+1,y);if((u&&l)||(u&&r)||(d&&l)||(d&&r))o.delete(k)});return o};
 const fill='#FFF6E6',outline='#4A2C2A',accent='#7DB9E8',col={fill,outline,accent,accentDark:mix(accent,outline,.3),shade:mix(fill,'#E8B98A',.35),hi:mix(fill,'#FFFFFF',.7)};
 const W=104,H=44,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 // 원본은 box-shadow(앞쪽이 위) → 테두리, 두께, 면 순서로 칠함
 const draw=(rows,depth,ox,oy,soft)=>{const F=soft?round(toSet(rows)):toSet(rows),E=ext(F,depth),O=dil(E);const P=(x,y,cl)=>{c.fillStyle=cl;c.fillRect(ox+x+2,oy+y+2,1,1)};
  O.forEach(k=>{if(!E.has(k)){const[x,y]=xy(k);P(x,y,col.outline)}});
  E.forEach(k=>{if(!F.has(k)){const[x,y]=xy(k);P(x,y,F.has(x+','+(y-1))?col.accent:col.accentDark)}});
  F.forEach(k=>{const[x,y]=xy(k);P(x,y,!F.has(x+','+(y+1))?col.shade:(!F.has(x+','+(y-1))?col.hi:col.fill))})};
 [0,1,3,2].forEach(i=>draw(GLYPHS[i],DEPTH[i],i*18+GAP[i]-1+6,BOUNCE[i]+3-1+4,true));
 [[SMALL,-5,3,1],[SMALL,-3,26,1],[SMALL,85,29,1],[BIG,76,-6,2]].forEach(q=>draw(q[0],q[3],q[1]-1+6,q[2]-1+4,false));
 cv.className='pxlogo';cv.setAttribute('role','img');cv.setAttribute('aria-label','눈꽃마을');return cv})();
function logoSize(){const s=Math.max(2,Math.floor(Math.min(innerWidth*.86,560,innerHeight*.26*104/44)/104));LOGO.style.width=104*s+'px';LOGO.style.height=44*s+'px'}
{const box=$('#svi-logo .lg-in');box.appendChild(LOGO);logoSize();addEventListener('resize',logoSize);
 if(CFG.logo){const li=new Image();li.onload=()=>{box.innerHTML='';box.appendChild(li)};li.src=CFG.logo}}

/* ---------- 에셋 ---------- */
const IMG=new Image();const MAP=window.__INTRO_MAP||{};let imgOk=false;
window.__svIntroImg=IMG;IMG.onload=()=>{imgOk=true;thumbs()};IMG.src=window.__INTRO_IMG||'';
const spr=(c,k,x,y,flip)=>{const m=MAP[k];if(!m||!imgOk)return;x=Math.round(x);y=Math.round(y);if(flip){c.save();c.translate(x+m[2],y);c.scale(-1,1);c.drawImage(IMG,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);c.restore()}else c.drawImage(IMG,m[0],m[1],m[2],m[3],x,y,m[2],m[3])};
const fr=(c,k,sx,sy,w,h,x,y)=>{const m=MAP[k];if(!m||!imgOk)return;c.drawImage(IMG,m[0]+sx,m[1]+sy,w,h,Math.round(x),Math.round(y),w,h)};
// 저잣거리 가마 (월드의 kamaDraw 그대로)
function kama(cx,Y,b){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)},O='#4a2418',RF='#2e7d6b',RD='#1f5a4c',GL='#e8b84a',GD='#b8862a',BD='#b83d2c',BL='#8f2c20',WP='#f6e8c8',PL='#6a3a24',top=Y-46+b,H=28;
 R(cx-40,Y-1,80,2,'rgba(120,100,150,.3)');
 R(cx-H+8,top,2*H-16,3,O);R(cx-H+3,top+1,2*H-6,8,O);R(cx-H+9,top+2,2*H-18,3,RF);R(cx-H+4,top+5,2*H-8,4,RF);R(cx-H+4,top+8,2*H-8,1,RD);
 R(cx-H-2,top+9,2*H+4,6,O);R(cx-H-1,top+9,2*H+2,4,RF);R(cx-H-1,top+13,2*H+2,1,RD);R(cx-H-1,top+9,2*H+2,1,GL);
 R(cx-5,top-4,10,4,O);R(cx-4,top-3,8,3,GL);R(cx-1,top-5,2,2,GD);
 for(let i=-H;i<H;i+=3)R(cx+i,top+15,1,3+(i%2?1:0),'#f0b040');
 R(cx-H,top+15,2*H,17,O);R(cx-H+1,top+15,2*H-2,16,BD);
 for(let i=0;i<9;i++)R(cx-H+1+i*6,top+15,1,16,BL);
 R(cx-H+1,top+28,2*H-2,3,GL);R(cx-H+1,top+30,2*H-2,1,GD);R(cx-H+1,top+19,2*H-2,1,GL);
 R(cx-23,top+21,19,9,GL);R(cx-22,top+22,8,7,WP);R(cx-13,top+22,8,7,WP);R(cx+4,top+21,19,9,GL);R(cx+5,top+22,8,7,WP);R(cx+14,top+22,8,7,WP);
 R(cx-22,top+25,8,1,GD);R(cx-13,top+25,8,1,GD);R(cx+5,top+25,8,1,GD);R(cx+14,top+25,8,1,GD);
 R(cx-72,Y-14+b,144,2,PL);R(cx-72,Y-12+b,144,1,'#3a1c12');R(cx-34,Y-12+b,2,7,'#d84a3a');R(cx-34,Y-5+b,2,2,'#2e5fa0');R(cx+32,Y-12+b,2,7,'#d84a3a');R(cx+32,Y-5+b,2,2,'#2e5fa0')}
const frm=(c,k,fx,fy,x,y,s=1)=>{const m=MAP[k];if(!m||!imgOk)return;c.drawImage(IMG,m[0]+fx*32,m[1]+fy*32,32,32,Math.round(x),Math.round(y),32*s,32*s)};
const sz=k=>MAP[k]||[0,0,0,0];

/* ---------- 타이틀 장면 (평화로운 눈꽃마을) ---------- */
const sc=$('#svi-scene'),g=sc.getContext('2d');let W=480,H=360,GY=314,FY=338,FRONT=[],LANE2=[],BG=null,STARS=[],SNOW=[],ITEMS=[],WALK=[],LAN=[],SMOKE=[],CLOUD=[];
function rnd(a){let s=a*9301+49297;return()=>((s=(s*9301+49297)%233280)/233280)}
function layout(){
 const a=innerWidth/Math.max(1,innerHeight);if(a>=1){H=360;W=Math.round(Math.min(900,Math.max(480,H*a)))}else{W=340;H=Math.round(Math.min(640,W/a))}
 sc.width=W;sc.height=H;const por=W<H,ground=por?Math.round(H*.3):46;GY=H-ground;FY=por?GY+22:H-22;const gy=GY,cx=W/2,R=rnd(7);
 BG=document.createElement('canvas');BG.width=W;BG.height=H;const b=BG.getContext('2d');
 const sk=b.createLinearGradient(0,0,0,gy);sk.addColorStop(0,'#5d5299');sk.addColorStop(.42,'#8e80c6');sk.addColorStop(.74,'#c6aad9');sk.addColorStop(1,'#f9cdbd');b.fillStyle=sk;b.fillRect(0,0,W,gy+4);
 // 먼 산 / 가까운 산 (눈 덮인 능선)
 const ridge=(base,amp,f1,f2,ph,col,cap)=>{for(let x=0;x<W;x++){const y=Math.round(base-amp*(.6*Math.sin(x/f1+ph)+.4*Math.sin(x/f2+ph*2.1)));b.fillStyle=col;b.fillRect(x,y,1,H-y);b.fillStyle=cap;b.fillRect(x,y,1,y<base-amp*.35?4:2)}};
 ridge(gy-62,30,57,23,1.3,'#9c92cf','#ece7fb');ridge(gy-30,16,41,17,4.2,'#b9b0e2','#f6f3fe');
 // 눈 덮인 땅 + 길
 for(let x=0;x<W;x++){const y=Math.round(gy-8-3*Math.sin(x/29)-2*Math.sin(x/11+1));b.fillStyle='#f4f1fb';b.fillRect(x,y,1,H-y);b.fillStyle='#ffffff';b.fillRect(x,y,1,1)}
 b.fillStyle='#e7e1f3';b.fillRect(0,FY-12,W,18);b.fillStyle='#dad2ea';b.fillRect(0,FY-12,W,1);b.fillRect(0,FY+5,W,1);
 for(let i=0;i<W/9;i++){b.fillStyle=R()<.5?'#d3cbe6':'#cdc4e2';b.fillRect(Math.floor(R()*W),FY-10+Math.floor(R()*14),2+Math.floor(R()*3),1)}
 if(W<H){const Y2=H-50;b.fillStyle='#e7e1f3';b.fillRect(0,Y2-14,W,20);b.fillStyle='#dad2ea';b.fillRect(0,Y2-14,W,1);b.fillRect(0,Y2+5,W,1);
  for(let i=0;i<W/8;i++){b.fillStyle=R()<.5?'#d3cbe6':'#cdc4e2';b.fillRect(Math.floor(R()*W),Y2-12+Math.floor(R()*16),2+Math.floor(R()*3),1)}}
 for(let i=0;i<W/14;i++){b.fillStyle='#e3ddf1';b.fillRect(Math.floor(R()*W),gy-2+Math.floor(R()*(H-gy)),3,1)}
 STARS=[];for(let i=0;i<Math.round(W*H/2600);i++)STARS.push([Math.floor(R()*W),Math.floor(R()*gy*.6),R()*6.28,R()<.15?2:1]);
 SNOW=[];for(let i=0;i<Math.round(W*H/1100);i++)SNOW.push({x:R()*W,y:R()*H,v:.12+R()*.32,s:R()<.18?2:1,p:R()*6.28});
 CLOUD=[];for(let i=0;i<4;i++)CLOUD.push({x:R()*W,y:gy*(.12+R()*.4),w:40+R()*60,v:.02+R()*.03});
 // 건물·나무 배치 (가운데 기준, 화면 폭에 따라 양옆이 보이거나 잘림)
 const it=(k,x,bot,o={})=>{const s=sz(k);ITEMS.push(Object.assign({k,x:Math.round(x-s[2]/2),y:Math.round(bot-s[3]),b:bot},o))};ITEMS=[];
 it('hall',cx,gy-32);it('pine2',cx-158,gy-20);it('pine2',cx+158,gy-20,{f:1});
 it('hut',cx-410,gy-4);it('hut',cx+410,gy-4,{f:1});it('hanok',cx-238,gy-2);it('house',cx+232,gy-2);
 it('plum',cx-122,gy+8);it('cam',cx+122,gy+8);it('pine',cx-330,gy+14);it('pine',cx+332,gy+14,{f:1});
 it('bigpine',cx-500,gy+12);it('wishtree',cx+505,gy+10);it('jar',cx-178,gy+6);it('hay',cx+178,gy+6);
 [-292,-176,-60,60,176,292].forEach(dx=>it('lamp',cx+dx,FY-11,{lamp:1}));
 ITEMS.sort((p,q)=>p.b-q.b);
 // 세로 화면: 앞마당(눈사람 대신 소나무·항아리·짚단, 쉬는 주민) 채우기
 // 세로 화면: 맨 아래 나무 울타리 + 그 바로 위를 지나가는 주민들 (나무가 앞이라 살짝 가려짐)
 FRONT=[];LANE2=[];if(por){const TALL=['pine2','cam','plum','pine3'],SHORT=['pine5','plumA','camS','pine'],R2=rnd(11);let x=-24,i=0;
  // 큰 나무 / 작은 나무를 번갈아, 사이사이 조금씩 틈 (덕지덕지 X)
  while(x<W+60){const tall=i%2===0,k=(tall?TALL:SHORT)[Math.floor(i/2)%4],s2=sz(k),top=tall?H-68-Math.floor(R2()*8):H-36-Math.floor(R2()*8);
   FRONT.push({k,x:Math.round(x-s2[2]/2),y:top,b:top+s2[3],f:Math.floor(i/2)%2});x+=s2[2]*.5+18+Math.floor(R2()*14);i++}
  FRONT.sort((p,q)=>(p.y<q.y?-1:1));
  // 나무 바로 위 길: 저잣거리 가마 행렬(오른쪽으로) + 나그네(왼쪽으로)
  LANE2=[{t:'kama',d:1,v:.28,x:60},{t:'nag',d:-1,v:.22,x:W*.8}]}
 SMOKE=[[cx+232+40,gy-2-112],[cx-410+44,gy-4-88],[cx+410-44,gy-4-88]].map(q=>({x:q[0],y:q[1],ps:[]}));
 WALK=[['dog',1,.32,0],['sheep',-1,.22,.3],['pig',1,.26,.62],['chicken',-1,.36,.85],['horse',1,.4,.15]].map(q=>({a:q[0],d:q[1],v:q[2],x:q[3]*(W+80)-40}));
 LAN=[];for(let i=0;i<6;i++)LAN.push({x:R()*W,y:gy*(.3+R()*.7),v:.06+R()*.06,p:R()*6.28});
}
function kite(c,k,hx,hy,kx,ky,T,ph){c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo((hx+kx)/2+12,(hy+ky)/2+30,kx+12,ky+26);c.stroke();
 for(let i=0;i<6;i++){c.fillStyle=i%2?'#ffd36a':'#e0403a';c.fillRect(Math.round(kx+12+Math.sin(T/260+i*.9+ph)*3),Math.round(ky+30+i*4),2,2)}spr(c,k,kx,ky)}
function scene(T){
 if(!BG)return;g.imageSmoothingEnabled=false;g.drawImage(BG,0,0);const gy=GY,cx=W/2;
 STARS.forEach(s=>{g.globalAlpha=.3+.5*Math.abs(Math.sin(T/900+s[2]));g.fillStyle='#fff8e8';g.fillRect(s[0],s[1],s[3],s[3])});g.globalAlpha=1;
 const mx=Math.round(W*.83),my=Math.round(gy*.2);g.fillStyle='rgba(255,236,190,.12)';g.beginPath();g.arc(mx,my,26,0,7);g.fill();g.fillStyle='rgba(255,236,190,.2)';g.beginPath();g.arc(mx,my,18,0,7);g.fill();g.fillStyle='#fff3d2';g.beginPath();g.arc(mx,my,12,0,7);g.fill();g.fillStyle='#f3e0b4';g.fillRect(mx-4,my-3,3,3);g.fillRect(mx+3,my+3,2,2);
 CLOUD.forEach(cl=>{cl.x+=cl.v;if(cl.x>W+cl.w)cl.x=-cl.w;g.fillStyle='rgba(255,240,250,.16)';const x=Math.round(cl.x),y=Math.round(cl.y);g.fillRect(x,y,cl.w,5);g.fillRect(x+8,y-4,cl.w*.55,4);g.fillRect(x+cl.w*.4,y-7,cl.w*.3,3)});
 // 하늘로 올라가는 풍등
 LAN.forEach(l=>{l.y-=l.v;if(l.y<-40){l.y=gy*.95;l.x=Math.random()*W}const x=l.x+Math.sin(T/1700+l.p)*6,a=Math.min(1,(l.y+40)/60);g.globalAlpha=a*.3;g.fillStyle='#ffcf7a';g.beginPath();g.arc(x+11,l.y+18,13,0,7);g.fill();g.globalAlpha=a;spr(g,'fly',x,l.y);g.globalAlpha=1});
 // 하늘의 연 (원숭이·토끼·호랑이가 날림)
 const kids=[['kmonkey',cx+64,'kA',cx+64+70,gy*.34,0],['i_rabbit',cx-70,'kB',cx-70-90,gy*.28,2.1],['i_tiger',cx-205,'kC',cx-205+40,gy*.46,4]];
 kids.forEach(q=>{const kx=q[3]+Math.sin(T/2300+q[5])*16,ky=q[4]+Math.sin(T/1900+q[5]*1.3)*10;kite(g,q[2],q[1]+9,FY-18,kx,ky,T,q[5])});
 ITEMS.forEach(o=>{spr(g,o.k,o.x,o.y,o.f);if(o.lamp){const a=.22+.08*Math.sin(T/500+o.x);g.globalAlpha=a;g.fillStyle='#ffd88a';g.beginPath();g.arc(o.x+7,o.y+8,14,0,7);g.fill();g.globalAlpha=1}});
 // 굴뚝 연기
 SMOKE.forEach(s=>{if(Math.random()<.03)s.ps.push({x:s.x,y:s.y,t:T});s.ps=s.ps.filter(p=>T-p.t<5000);s.ps.forEach(p=>{const u=(T-p.t)/5000;g.globalAlpha=(1-u)*.45;g.fillStyle='#f4eefc';const r=2+u*5;g.fillRect(Math.round(p.x+Math.sin(u*5)*4+u*10-r/2),Math.round(p.y-u*44),Math.round(r),Math.round(r))});g.globalAlpha=1});
 // 길 위의 주민들
 const fy=FY;
 kids.forEach((q,i)=>{const b=Math.sin(T/430+i)>.4?-1:0;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(q[1]-8,fy-1,16,2);frm(g,q[0],0,0,q[1]-16,fy-30+b)});
 WALK.forEach((w,i)=>{w.x+=w.v*w.d;if(w.d>0&&w.x>W+40)w.x=-40;if(w.d<0&&w.x<-40)w.x=W+40;const y=fy+2+(i%2)*4;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(Math.round(w.x)-8,y-1,16,2);frm(g,'w_'+w.a,Math.floor(T/150+i)%4,w.d>0?2:1,w.x-16,y-30)});
 LANE2.forEach(w=>{w.x+=w.v*w.d;const span=w.t==='kama'?200:40;if(w.d>0&&w.x>W+span)w.x=-span-60;if(w.d<0&&w.x<-span)w.x=W+span+80;const Y=H-50;
  if(w.t==='nag'){const f=Math.floor(T/210)%4;g.fillStyle='rgba(120,100,150,.3)';g.fillRect(Math.round(w.x)-9,Y-1,18,2);fr(g,'vd_dog',f*48,(w.d>0?1:0)*56,48,56,w.x-24,Y-42+(f%2?-1:0));return}
  const d=w.d,cx=w.x,f=Math.floor(T/190)%4,row=d>0?2:1,bob=f%2?-1:0,bear=(n,x,y)=>{g.fillStyle='rgba(120,100,150,.3)';g.fillRect(Math.round(x-8),y-1,16,2);fr(g,'bw_'+n,f*32,row*40,32,40,x-16,y-38+bob)};
  bear('monkey',cx+d*140,Y);bear('horse',cx+d*64,Y-2);bear('tiger',cx-d*64,Y-2);kama(cx,Y,bob);bear('cow',cx+d*46,Y+1);bear('dog',cx-d*46,Y+1)});
 FRONT.forEach(o=>spr(g,o.k,o.x,o.y,o.f));
 SNOW.forEach(s=>{s.y+=s.v;s.x+=Math.sin(T/1400+s.p)*.15;if(s.y>H){s.y=-2;s.x=Math.random()*W}g.fillStyle=s.s>1?'#ffffff':'rgba(255,255,255,.8)';g.fillRect(Math.round(s.x),Math.round(s.y),s.s,s.s)});
}

/* ---------- 로딩: 연 날리는 원숭이 + 송편 빚기 ---------- */
const mo=$('#svi-mo').getContext('2d'),sp=$('#svi-sp').getContext('2d');
const HEART=['.#.#.','#####','#####','.###.','..#..'];
function heart(c,x,y,col){HEART.forEach((r,j)=>{for(let i=0;i<5;i++)if(r[i]==='#'){c.fillStyle=col;c.fillRect(Math.round(x)+i,Math.round(y)+j,1,1)}})}
const PARADE=[['w_monkey',118,110],['w_rabbit',90,150],['w_pig',63,150],['w_chicken',37,130]];
function motion(T){const c=mo;c.imageSmoothingEnabled=false;const sk=c.createLinearGradient(0,0,0,100);sk.addColorStop(0,'#b9a8e6');sk.addColorStop(.6,'#e6dcfa');sk.addColorStop(1,'#fdeff5');c.fillStyle=sk;c.fillRect(0,0,200,100);
 const off=T*.03;c.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<3;i++){const x=Math.round(((i*90-off*.4)%270+270)%270-40),y=12+i*9;c.fillRect(x,y,26,5);c.fillRect(x+5,y-3,14,3)}
 for(let x=0;x<200;x++){const u=x+off*.6,y=Math.round(72-6*Math.sin(u/23)-3*Math.sin(u/9));c.fillStyle='#cfc4ef';c.fillRect(x,y,1,100-y);c.fillStyle='#f4f0ff';c.fillRect(x,y,1,2)}
 c.fillStyle='#fbf9ff';c.fillRect(0,84,200,16);for(let i=0;i<12;i++){c.fillStyle='#e4def4';c.fillRect(Math.round(((i*23-off*1.6)%220+220)%220-10),88+(i%3)*3,4,1)}
 const L=PARADE[0],lh=Math.abs(Math.sin(T/170))*3,hx=L[1]+9,hy=86-16-lh,kx=150+Math.sin(T/700)*10,ky=10+Math.sin(T/520)*6;
 c.strokeStyle='rgba(90,60,40,.7)';c.lineWidth=1;c.beginPath();c.moveTo(hx,hy);c.quadraticCurveTo((hx+kx)/2,(hy+ky)/2+22,kx+12,ky+26);c.stroke();
 for(let i=0;i<7;i++){c.fillStyle=i%2?'#ffd36a':'#e0403a';c.fillRect(Math.round(kx+12+Math.sin(T/200+i)*3-i*1.5),Math.round(ky+30+i*4),2,2)}spr(c,'kA',kx,ky);
 // 줄지어 통통 따라오는 친구들 (뒤에서부터 그림)
 for(let k=PARADE.length-1;k>=0;k--){const[q,x,sp]=PARADE[k],ph=k*.9,hop=Math.abs(Math.sin(T/170+ph))*(k?4:3),y=86;
  const sw=1-hop/12;c.fillStyle='rgba(110,90,150,.25)';c.fillRect(Math.round(x-8*sw),y-1,Math.round(16*sw),2);
  frm(c,q,Math.floor(T/sp+k)%4,2,x-16,y-31-hop);
  if(hop<.6&&Math.floor(T/100+k)%3===0){c.fillStyle='rgba(255,255,255,.9)';c.fillRect(x-14,y-3,2,2);c.fillRect(x-17,y-5,1,1)}}
 // 하트가 퐁퐁
 for(let i=0;i<5;i++){const u=((T/1600+i*.37)%1),x=40+i*20+Math.sin(T/400+i)*4,y=60-u*46;c.globalAlpha=Math.max(0,1-u*1.2);heart(c,x,y,i%2?'#ff8fb1':'#ff6f91');c.globalAlpha=1}
 if(Math.floor(T/600)%2){c.fillStyle='#7fc4ff';c.fillRect(L[1]-12,56,2,3);c.fillRect(L[1]-15,60,2,2)}
 for(let i=0;i<14;i++){c.fillStyle='#fff';c.fillRect(Math.round(((i*37-T*.02)%200+200)%200),Math.round(((i*53+T*.025)%100)),1,1)}}
const SPC=['#fbf6ee','#f7b6c8','#a8d48a','#f6d77a','#c9a8e0','#fbf6ee','#f7b6c8','#a8d48a'];
const SPM=(()=>{const m=[];for(let y=0;y<10;y++){const r=[];for(let x=0;x<16;x++){const dx=(x-7.5)/7.6,dy=(y-9.4)/9.4;r.push(dx*dx+dy*dy<=1?1:0)}m.push(r)}return m})();
const shade=(h,k)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g2=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,r*k|0));g2=Math.max(0,Math.min(255,g2*k|0));b=Math.max(0,Math.min(255,b*k|0));return 'rgb('+r+','+g2+','+b+')'};
function songpyeon(c,x,y,col,sq){const P=(a,b,cl)=>{c.fillStyle=cl;c.fillRect(x+a,y+b,1,1)};const dk=shade(col,.62),md=shade(col,.86),hi='#ffffff';
 c.save();c.translate(x+8,y+10);c.scale(1+sq*.25,1-sq*.25);c.translate(-x-8,-y-10);
 for(let j=0;j<10;j++)for(let i=0;i<16;i++){if(!SPM[j][i])continue;const edge=!SPM[j-1]||!SPM[j-1][i]||!SPM[j][i-1]||!SPM[j][i+1]||j===9;P(i,j,edge?dk:(j>6?md:col))}
 for(let i=3;i<13;i+=2)P(i,(i<5||i>10)?3:1,dk);P(4,4,hi);P(5,3,hi);P(6,3,hi);c.restore()}
function songs(T){const c=sp;c.clearRect(0,0,190,44);c.imageSmoothingEnabled=false;
 c.fillStyle='#b77a45';c.fillRect(6,32,178,8);c.fillStyle='#d69a5c';c.fillRect(8,30,174,4);c.fillStyle='#8a5530';c.fillRect(6,39,178,2);c.fillStyle='#e9b77a';c.fillRect(10,30,170,1);
 // 솔잎
 c.fillStyle='#4f9e48';for(let i=0;i<40;i++)c.fillRect(12+i*4.2|0,28+(i%3),3,1);
 const CY=4400,u=T%CY,n=Math.min(8,Math.floor(u/420)+1);
 for(let i=0;i<8;i++){if(i>=n)break;const t0=i*420,e=u-t0;let dy=0,sq=0;if(e<260){const k=e/260;dy=-(1-k)*(1-k)*18;sq=k>.8?(1-k)*2:0}
  let hop=0;if(u>3600){hop=-Math.abs(Math.sin((u-3600)/120+i*.5))*3}const al=u>4100?1-(u-4100)/300:1;c.globalAlpha=Math.max(0,al);songpyeon(c,15+i*21,15+dy+hop,SPC[i],sq);c.globalAlpha=1}}
let tipI=Math.floor(Math.random()*TIPS.length),tipT=0;
function tip(){const s=TIPS[tipI%TIPS.length];tipI++;const isTip=s.startsWith('꿀팁:');$('#svi-tip').innerHTML='<b>'+(isTip?'🍯 꿀팁':'📜 마을 이야기')+'</b>'+esc(isTip?s.slice(3).trim():s)}

/* ---------- 상태 흐름 ---------- */
let state='',raf=0,loadT0=0,hold=false,ldP=0;/* ldP: 로딩 막대에 보이는 값(%) *//* hold: 로그인 확인이 끝날 때까지 로딩 화면에서 기다림 */
function loop(T){raf=requestAnimationFrame(loop);
 if(state==='load'){motion(T);songs(T);if(T-tipT>3600){tipT=T;const e=$('#svi-tip');e.classList.add('fade');setTimeout(()=>{tip();e.classList.remove('fade')},380)}
  const el=performance.now()-loadT0,ok=!!window.__rdy&&!hold;
  /* 처음에 확 가다 88%에서 서 있으면 멈춘 것처럼 보여서, 준비될 때까지는 천천히 계속 차오르게(14초≈64%, 30초≈86%, 끝까지 95% 아래). 준비되면 남은 만큼 부드럽게 채움 */
  ldP=ok?Math.min(100,ldP+Math.max(.6,(100-ldP)*.06)):Math.max(ldP,95*(1-Math.exp(-el/13000)));$('#svi-pct i').style.width=ldP.toFixed(1)+'%';if(!hold&&(ok&&ldP>=100&&el>(LSg('sv_tut')?2600:3900)||el>30000))finish()}
 else scene(T)}
function go(s){state=s;root.classList.toggle('dim',s==='login'||s==='char');root.classList.toggle('lg',s==='logo');if(s!=='logo')root.classList.remove('tap');root.classList.toggle('ld',s==='load');
 $('#svi-login').classList.toggle('on',s==='login');$('#svi-char').classList.toggle('on',s==='char');
 if(s==='logo'){setTimeout(()=>{if(state==='logo')root.classList.add('tap')},1300);}
 if(s==='char')charUI();if(s==='load'){/* 기록 불러오고 새로고침한 뒤엔 로딩 막대·송편을 처음부터가 아니라 이어서 */loadT0=performance.now()-Math.min(+(SSg('sv_ldel')||0),2500);ldP=0;SSs('sv_ldel',null);tipT=performance.now();tip()}}
function afterLogo(){go('login');loginUI()}
root.addEventListener('click',()=>{if(state==='logo'&&root.classList.contains('tap'))afterLogo()});
$('#svi-fb').addEventListener('click',e=>{e.stopPropagation();if(window.SVBoard)SVBoard.open('fb')});
function finish(){if(state==='done')return;state='done';root.classList.add('out');window.__introOn=false;try{window.__svApplyChar&&window.__svApplyChar()}catch(e){}
 try{dispatchEvent(new Event('sv-intro-done'))}catch(e){}setTimeout(()=>{cancelAnimationFrame(raf);root.remove()},800)}
window.__svIntro={go,finish};

/* ---------- 온라인(로그인) ---------- */
const ON=!!(CFG.url&&CFG.anonKey);let session=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
/* 구글 로그인: Supabase 주소를 거치지 않고 우리 주소로 바로 돌아온다 (구글 화면에 newsnowyear.me 가 보이게).
   구글이 준 로그인 표(id_token)를 Supabase 에 넘겨 확인받는다. online/config.js 에 googleClientId 가 없으면 예전 방식 그대로. */
const G_HERE=()=>location.origin+location.pathname.replace(/index\.html$/,'');
// 짐작할 수 없는 일회용 값
const gRnd=()=>[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');
async function googleGo(){const nonce=gRnd(),state=gRnd();SSs('sv_gl',JSON.stringify({nonce,state}));
 // 구글에는 일회용 값을 알아볼 수 없게 바꿔(SHA-256) 보내고, 원래 값은 돌아온 뒤 Supabase 가 맞춰 본다
 const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(nonce));
 const hashed=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
 location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CFG.googleClientId,redirect_uri:G_HERE(),response_type:'id_token',scope:'openid email profile',nonce:hashed,state}))}
// 구글에서 돌아왔으면 주소 뒤(#)의 로그인 표를 꺼내고 주소창에서 바로 지운다. 내가 시작한 로그인이 아니면 버린다
function googleBack(){let w;try{w=JSON.parse(SSg('sv_gl'))}catch(e){}if(!w)return null;const q=new URLSearchParams(location.hash.slice(1));
 if(!q.get('state')||!(q.get('id_token')||q.get('error')))return null;
 SSs('sv_gl',null);history.replaceState(null,'',location.pathname+location.search);
 return q.get('state')===w.state&&q.get('id_token')?{token:q.get('id_token'),nonce:w.nonce}:null}
const gBack=googleBack();
const sbReady=(async()=>{if(!ON)return null;try{if(!window.supabase)await loadScript(CFG.sdk||'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
 const c=window.__sb=window.supabase.createClient(CFG.url,CFG.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 if(gBack){const r=await c.auth.signInWithIdToken({provider:'google',token:gBack.token,nonce:gBack.nonce});if(r.error){console.warn('[눈꽃마을] 구글 로그인 실패',r.error);return c}}
 const {data}=await c.auth.getSession();session=data&&data.session||null;return c}catch(e){console.warn('[눈꽃마을] 로그인 서버 연결 실패',e);return null}})();
window.__svOnlineReady=sbReady;

/* ---------- 계정 닉네임 (윷놀이와 같은 Supabase profiles 표) ----------
   로그인한 사람의 닉네임은 profiles.nickname 이 진짜이고, 맵의 nick 은 그 사본이다.
   규칙: 앞뒤 공백을 뺀 1~8글자 (윷놀이 src/rules/nickname.js 와 같다). 길면 자르지 않고 거절. */
const NICK_MAX=8,TOO_LONG='8글자까지만 돼요, 다시 정해 주세요';
const NICK_OK=n=>{if(typeof n!=='string')return null;const t=n.trim(),l=[...t].length;return l>=1&&l<=NICK_MAX&&NICK_CLEAN(t)?t:null};
/* 닉네임 금지어: 소원 공방 풍등 쪽지와 같은 규칙 (욕설·패드립·음란·혐오·개인정보) */const NICK_CLEAN=t=>!window.SV_WORDS||window.SV_WORDS.checkText(t).ok,NICK_BAD='쓸 수 없는 말이 들어 있어요. 다른 닉네임을 정해 주세요';
// "계정으로 시작하기"로 로그인해 들어온 상태면 {c:Supabase 도구, uid}, 아니면 null
async function acct(){const c=await sbReady;if(!c)return null;const a=LSg('sv_auth');if(!a||a.mode!=='save')return null;
 const {data}=await c.auth.getSession();const s=data&&data.session;return s?{c,uid:s.user.id}:null}
// 계정 닉네임 읽기 → {nick, tooLong} (읽기 실패면 failed:true)
// (읽기에 성공하면 S.known 에 계정 닉네임을 적어 둔다. 계정에 없거나 너무 길면 null)
async function loadNick(){const A=await acct();if(!A)return{nick:null,tooLong:false};
 try{const {data,error}=await A.c.from('profiles').select('nickname').eq('id',A.uid).maybeSingle();if(error)throw error;
  const raw=data&&data.nickname;const ok=raw?NICK_OK(raw):null;S.known=ok;
  if(!raw)return{nick:null,tooLong:false};return ok?{nick:ok,tooLong:false}:{nick:null,tooLong:true,why:NICK_CLEAN(String(raw).trim())?TOO_LONG:NICK_BAD}}
 catch(e){console.warn('[눈꽃마을] 닉네임 불러오기 실패',e);return{nick:null,tooLong:false,failed:true}}}
// 계정 닉네임 저장 (로그인 상태일 때만). 성공하면 true
async function saveNick(n){const v=NICK_OK(n);if(!v)return false;const A=await acct();if(!A)return false;
 try{const {error}=await A.c.from('profiles').upsert({id:A.uid,nickname:v});if(error)throw error;S.known=v;if(S.pending===v)S.pending=null;return true}
 catch(e){console.warn('[눈꽃마을] 닉네임 저장 실패',e);return false}}
// 윷놀이가 같은 이름으로 열리게 윷놀이 저장 키에도 쓴다 (손님 이름. 로그인한 사람은 윷놀이가 계정 닉네임을 쓴다)
const shareName=n=>{const v=NICK_OK(n);if(v)try{localStorage.setItem('yut.name',v)}catch(e){}};
// 로그아웃: Supabase 로그인을 끊고 입구(로그인 화면)로. 맵 기록(sv_*)과 닉네임은 지우지 않는다
// 로그인 끊기는 "이 기기만" 한다 (아무 옵션 없이 부르면 그 계정의 모든 기기가 로그아웃된다)
const outLocal=c=>c.auth.signOut({scope:'local'});
/* 이 기기 기록 사본(계정별): sv_*(로그인 정보 빼고)+nick. 키가 sv_ 로 시작 안 해서 서버로 안 올라가고 계정 바꿀 때 안 지워짐 */
const svSnap=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if((k.startsWith('sv_')&&k!=='sv_auth'&&k!=='sv_cloud_t')||k==='nick')d[k]=localStorage.getItem(k)}return d};
const svWipe=()=>{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if((k.startsWith('sv_')&&k!=='sv_auth')||k==='nick')ks.push(k)}ks.forEach(k=>localStorage.removeItem(k));S.known=undefined};
async function signOut(){const c=await sbReady;const a=LSg('sv_auth');
 /* 로그아웃 전에: 이 계정 기록을 서버에 한 번 더 올리고, 이 기기에도 계정별 사본을 남김(다른 계정으로 갔다 와도 그대로 이어지게) */
 if(a&&a.mode==='save'){try{if(window.svCloudSave)await window.svCloudSave()}catch(e){}
  try{const u=a.uid||localStorage.getItem('svown');if(u){localStorage.setItem('svown',u);localStorage.setItem('svbak_'+u,JSON.stringify({t:Date.now(),d:svSnap()}))}}catch(e){}}
 try{if(c)await outLocal(c)}catch(e){}try{localStorage.removeItem('sv_auth')}catch(e){}location.reload()}
// 마을에서 이름이 바뀌었을 때 계정 닉네임과 맞춘다. 끝났으면 true, 나중에 다시 해야 하면 false
// - 계정 닉네임을 아직 못 읽었으면(S.known===undefined) 먼저 읽는다. 계정에 다른 이름이 있으면 그 이름을 따른다
//   (이 기기에 남은 옛 이름으로 계정을 덮어쓰지 않게). 단, 캐릭터 화면에서 막 고른 이름(S.pending)은 저장한다
// - 계정 닉네임과 다를 때만 저장한다
async function syncNick(v){const a=LSg('sv_auth');if(!a||a.mode!=='save')return true;
 if(S.known===undefined){const r=await S.loadNick();if(r.failed)return false;
  if(r.nick&&r.nick!==v&&S.pending!==v){NICK=r.nick;try{localStorage.setItem('nick',r.nick)}catch(e){}shareName(r.nick);return true}}
 if(v===S.known)return true;
 return await S.saveNick(v)}
// known: 계정에 저장돼 있다고 확인된 닉네임 (undefined = 아직 못 읽음), pending: 캐릭터 화면에서 골라 아직 저장 못 한 닉네임
const S={NICK_OK,loadNick,saveNick,shareName,signOut,syncNick,known:undefined,pending:null};
window.svAccount=S;
let nickMsg='';// 캐릭터 화면에 띄울 닉네임 안내 (계정 닉네임이 너무 길 때)
// 들어가기 직전: 어느 화면으로 갈지. 로그인한 사람은 계정 닉네임을 가져오고, 없거나 너무 길면 캐릭터 화면에서 정하게 한다
async function nextStep(){const a=LSg('sv_auth');
 if(a&&a.mode==='save'&&session){const r=await loadNick();
  if(r.nick){try{localStorage.setItem('nick',r.nick)}catch(e){}}
  /* 계정 닉네임이 없어도 이 계정 기록(캐릭터+닉네임)이 이 기기에 있으면 바로 입장(닉네임은 나중에 계정에 맞춰짐) */
  else if(!r.failed){if(r.tooLong){try{localStorage.removeItem('nick')}catch(e){}nickMsg=r.why||TOO_LONG;return 'char'}if(!(LSg('sv_char')&&localStorage.getItem('nick')))return 'char'}}
 /* 이 기기에 저장된 닉네임에 금지어가 있으면 다시 정하게 한다 (손님 포함) */try{const ln=localStorage.getItem('nick');if(ln&&!NICK_CLEAN(ln)){localStorage.removeItem('nick');nickMsg=NICK_BAD;return 'char'}}catch(e){}
 return LSg('sv_char')?'load':'char'}
const PROV={kakao:'카카오',google:'구글'};
function loginUI(msg){const a=LSg('sv_auth'),nk=localStorage.getItem('nick');
 const cont=(session&&a&&a.mode==='save')?`<button class="svi-b cont" id="svi-cont"><span class="ic">🏡</span><span>${esc(nk||'친구')}님, 이어서 하기<small>${PROV[a.provider]||'저장된'} 계정으로 이어서 해요</small></span></button>`:'';
 $('#svi-login').innerHTML=`<h2>❄ 눈꽃마을에 어서 와요!</h2><p class="sub">친구들과 함께 걷고, 놀고, 심부름도 해요.<br>어떻게 들어갈까요?</p>${cont}
 <button class="svi-b" id="svi-guest"><span class="ic">⛄</span><span>바로 시작하기<small>가입 없이 손님으로 시작해요.<br><em>손님으로 플레이하면 진행 상황 및 기록이 저장되지 않아요.</em></small></span></button>
 <button class="svi-b" id="svi-save"><span class="ic">💾</span><span>계정으로 시작하기<small>계정을 만들고 게임 진행 상황을 저장해요.<br>다른 기기에서도 이어서 플레이할 수 있어요.</small></span></button>
 <div id="svi-prov"><button class="svi-b kakao" data-p="kakao"><span class="ic">💬</span><span>카카오로 시작</span></button><button class="svi-b google" data-p="google"><span class="ic">🌐</span><span>구글로 시작</span></button></div>
 <p class="svi-note" id="svi-msg">${msg||(ON?'':'지금은 로컬 테스트 모드예요 (같은 브라우저 탭끼리만 함께 보여요)')}</p>`;
 const m=t=>{$('#svi-msg').innerHTML=t};
 $('#svi-guest').onclick=()=>enter('guest');
 $('#svi-save').onclick=()=>$('#svi-prov').classList.toggle('on');
 const ct=$('#svi-cont');if(ct)ct.onclick=()=>enter('save',a.provider);
 root.querySelectorAll('#svi-prov [data-p]').forEach(b=>b.onclick=async()=>{const p=b.dataset.p;const c=await sbReady;
  if(!c){m('<span class="svi-err">아직 로그인 서버가 연결되지 않았어요.</span><br>우선 "바로 시작하기"로 놀아 주세요!');return}
  m('로그인 화면으로 이동하는 중...');SSs('sv_oauth',p);LSs('sv_auth',{mode:'save',provider:p});
  if(p==='google'&&CFG.googleClientId){try{await googleGo()}catch(e){SSs('sv_oauth',null);m('<span class="svi-err">로그인을 시작하지 못했어요. 다시 시도해 주세요.</span>')}return}
  const {error}=await c.auth.signInWithOAuth({provider:p,options:{redirectTo:location.href.split('#')[0].split('?')[0]}});
  if(error){SSs('sv_oauth',null);m('<span class="svi-err">로그인을 시작하지 못했어요: '+esc(error.message)+'</span>')}})}
async function enter(mode,prov){
 const prev=LSg('sv_auth')||{};LSs('sv_auth',{mode,provider:prov||null,uid:mode==='save'&&session?session.user.id:null,t:Date.now()});
 // 손님을 고르면 예전 로그인이 남아 있어도 끊는다 (윷놀이가 남은 로그인을 집어 계정으로 들어가지 않게)
 if(mode==='guest'){const c=await sbReady;if(c&&session){try{await outLocal(c)}catch(e){}session=null}}
 /* 손님인데 이 기기 기록이 계정 것이면(로그아웃 뒤 손님으로 입장): 그 계정 사본만 남기고 비움 → 손님은 캐릭터 만들기부터 */
 if(mode==='guest'){const own=localStorage.getItem('svown');if(own||localStorage.getItem('sv_cloud_t')){try{if(own&&!localStorage.getItem('svbak_'+own))localStorage.setItem('svbak_'+own,JSON.stringify({t:Date.now(),d:svSnap()}))}catch(e){}svWipe();localStorage.removeItem('svown')}}
 if(mode==='save'&&session){if(state!=='load')$('#svi-msg')&&($('#svi-msg').textContent='저장된 기록을 불러오는 중...');await cloudPull(prev)}
 toNext(await nextStep())}
// 로딩 화면에서 기다리던 중이면 그대로 이어서 로딩(또는 캐릭터 만들기)
function toNext(s){hold=false;if(s==='load'&&state==='load')return;go(s)}
// 클라우드 기록 내려받기: 계정 기록이 더 새것이면 localStorage 에 덮어쓰고 한 번 새로고침
const SKIP=k=>k==='sv_auth'||k==='sv_cloud_t';
async function cloudPull(prev){const c=await sbReady;if(!c||!session)return;try{
 const uid=session.user.id;const {data,error}=await c.from(CFG.table||'sv_saves').select('data').eq('user_id',uid).maybeSingle();if(error)throw error;
 const d=data&&data.data;
 /* 계정마다 기록이 따로: 이 기기 기록의 주인(svown)이 이 계정이면 지금처럼 서버 기록이 더 새것일 때만 덮어씀.
    다른 계정·손님 기록이면 비우고 이 계정 기록(서버 / 이 기기 사본 중 새것)을 불러옴. 둘 다 없으면 새로 시작(캐릭터 만들기) */
 const own=localStorage.getItem('svown');
 /* 탈퇴한 계정: 탈퇴 전 기록이면 불러오지 않고 서버 기록도 비움 */const LT=+(localStorage.getItem('svleft_'+uid)||0);
 const left=d&&LT&&(+d.__t||0)<=LT;if(left){try{await c.from(CFG.table||'sv_saves').upsert({user_id:uid,data:{__t:Date.now()},updated_at:new Date().toISOString()})}catch(e){}}
 const reload=()=>{SSs('sv_after_cloud','1');if(state==='load')SSs('sv_ldel',String(performance.now()-loadT0));location.reload();return new Promise(()=>{})};
 const put=o=>{Object.keys(o).forEach(k=>{if(k!=='__t')localStorage.setItem(k,o[k])})};
 if(own!==uid){
  if(own){try{if(!localStorage.getItem('svbak_'+own))localStorage.setItem('svbak_'+own,JSON.stringify({t:Date.now(),d:svSnap()}))}catch(e){}}
  let bk=null;try{bk=JSON.parse(localStorage.getItem('svbak_'+uid)||'null')}catch(e){}
  svWipe();localStorage.setItem('svown',uid);
  const cd=(d&&!left)?d:null,ct=cd?(+cd.__t||0):0;
  if(bk&&bk.d&&!(LT&&bk.t<=LT)&&bk.t>ct){put(bk.d);localStorage.setItem('sv_cloud_t','0')}/* 사본이 더 새것: 다음 저장 때 서버로 올라감 */
  else if(cd&&Object.keys(cd).length>1){put(cd);localStorage.setItem('sv_cloud_t',String(ct))}
  else return;/* 이 계정 기록 없음 → 캐릭터 만들기 */
  localStorage.removeItem('svbak_'+uid);await reload()}
 if(!d||left)return;const ct=+d.__t||0,lt=+(localStorage.getItem('sv_cloud_t')||0);
 if(ct>lt){const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if((k.startsWith('sv_')&&!SKIP(k))||k==='nick')ks.push(k)}ks.forEach(k=>localStorage.removeItem(k));
  put(d);localStorage.setItem('sv_cloud_t',String(ct));await reload()}}
 catch(e){console.warn('[눈꽃마을] 기록 불러오기 실패',e)}}

/* ---------- 직업 픽셀 아이콘 (12x12) ---------- */
const JPAL={k:'#4A2C2A',w:'#FFF6E6',p:'#f7a8c0',g:'#7cc46a',G:'#3f8a4a',y:'#f6d36a',r:'#e0503a',b:'#7DB9E8',B:'#3f6fb0',n:'#c08a50',N:'#7a4f2a',s:'#c9c6dc',o:'#f39a3c',t:'#9fd4a0'};



/* ---------- 캐릭터 만들기 ---------- */
const ADJ=['포근한','말랑한','반짝','졸린','신난','배고픈','수줍은','용감한','달콤한','느긋한'],NOUN=['송편','꿀떡','눈송이','군밤','곶감','약과','호떡','만두','유과','강정'];
const rname=()=>ADJ[Math.random()*ADJ.length|0]+NOUN[Math.random()*NOUN.length|0];
let CH={animal:'rabbit',nick:''};let pvT=0;
function thumbs(){root.querySelectorAll('.svi-grid canvas').forEach(cv=>{const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,32,32);frm(c,'i_'+cv.dataset.a,0,0,0,0)})}
function charUI(){const old=LSg('sv_char')||{};CH.animal=old.animal||CH.animal;/* 새로 만드는 캐릭터(sv_char 없음)는 예전 닉네임 대신 랜덤 닉네임 */CH.nick=(old.animal&&localStorage.getItem('nick'))||rname();
 $('#svi-char').innerHTML=`<h2>캐릭터 만들기</h2><span class="svi-later">✔ 나중에 교환소에서 바꿀 수 있어요</span>
 <div class="svi-pv"><canvas id="svi-pvc" width="32" height="32"></canvas><div class="nm"><label class="svi-lb">① 닉네임</label><div class="svi-row"><input id="svi-nick" maxlength="8" value="${esc(CH.nick)}" placeholder="최대 8글자"><button id="svi-dice" title="아무 이름">🎲</button></div><div class="meta" id="svi-meta"></div></div></div>
 <label class="svi-lb">② 동물</label><div class="svi-grid">${ANIMALS.map(a=>`<button data-a="${a[0]}"><canvas width="32" height="32" data-a="${a[0]}"></canvas>${a[1]}</button>`).join('')}</div>
 <button class="svi-b main" id="svi-go">마을로 출발! ❄</button><p class="svi-note" id="svi-cmsg">${nickMsg?`<span class="svi-err">${esc(nickMsg)}</span><br>`:''}<a href="#" id="svi-back" style="color:#a0836a">← 들어가는 방법 다시 고르기</a></p>`;
 const upd=()=>{root.querySelectorAll('.svi-grid button').forEach(b=>b.classList.toggle('on',b.dataset.a===CH.animal));
  const a=ANIMALS.find(x=>x[0]===CH.animal);$('#svi-meta').textContent=a[1]};
 root.querySelectorAll('.svi-grid button').forEach(b=>b.onclick=()=>{CH.animal=b.dataset.a;upd()});
 
 $('#svi-dice').onclick=()=>{$('#svi-nick').value=rname()};$('#svi-back').onclick=e=>{e.preventDefault();go('login');loginUI()};
 $('#svi-nick').addEventListener('keydown',e=>e.stopPropagation());
 $('#svi-go').onclick=()=>{const raw=$('#svi-nick').value,n=NICK_OK(raw);if(!n){$('#svi-cmsg').innerHTML='<span class="svi-err">'+(!raw.trim()?'닉네임을 적어 주세요!':!NICK_CLEAN(raw.trim())?NICK_BAD:TOO_LONG)+'</span>';return}
  try{localStorage.setItem('nick',n)}catch(e){}shareName(n);S.pending=n;S.saveNick(n);nickMsg='';// 계정 저장은 기다리지 않는다 (실패하면 마을에서 다시 시도)
  LSs('sv_char',{animal:CH.animal,t:Date.now()});go('load')};
 upd();thumbs();
 const pv=()=>{if(state!=='char')return;const c=$('#svi-pvc').getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,32,32);frm(c,'w_'+CH.animal,Math.floor(performance.now()/150)%4,0,0,0);requestAnimationFrame(pv)};pv()}

/* ---------- 시작 ---------- */
layout();addEventListener('resize',()=>{if(state!=='done')layout()});
raf=requestAnimationFrame(loop);
/* 카카오·구글 로그인에서 돌아오면 가운데 팝업 없이 바로 '송편 빚는 중' 로딩 화면에서 확인·불러오기 */
if(SSg('sv_after_cloud')){SSs('sv_after_cloud',null);hold=true;go('load');sbReady.then(async()=>toNext(await nextStep()))}
else if(SSg('sv_oauth')){hold=true;go('load');sbReady.then(()=>{const p=SSg('sv_oauth');SSs('sv_oauth',null);if(session)enter('save',p);else{hold=false;go('login');loginUI('<span class="svi-err">로그인이 완료되지 않았어요. 다시 시도해 주세요.</span>')}})}
else{go('logo');sbReady.then(()=>{if(state==='login'&&session)loginUI()})}
})();
