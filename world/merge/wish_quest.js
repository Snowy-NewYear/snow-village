/* ===== 소원 할매 심부름 — 첫 번째 쪽지: 연 가게 강아지 사장님 =====
   흐름(sv_wg.st)
   0 아직 → (이야기 심부름 하나 끝낸 뒤) 유저가 선 자리로 까치가 날아옴 → 연못가 할매에게 안내
   1 할매 만나러 가는 중   2 쪽지 받음: 가오리연 사기   3 연날리기(연날리기 마을 광장)
   4 할매에게 가 보기   5 떡국 사다 주기(시장 호랑이네) → 강아지에게   6 할매에게 돌아가기
   7 보따리 전하기 → 편지 → 떡국 끓이는 장면   8 첫 쪽지 끝
   그림: 할매는 빌드 때 픽셀 지도로 넣음(data:image 안 늘림). 까치·연·부엌 장면은 코드로 그림 */
window.__WQ_VER=1;
(function(){
const GM_MAP="@WQ_GM@",GMH_MAP="@WQ_GMH@",WARM_SRC='@WQ_BGM@';
const GX=1300,GY=262;          // 할매: 소원나무 옆 연못가(눈에 덜 띄는 곳)
const KSX=380,KSY=240;         // 연 날릴 자리: 연날리기 마을 광장
const DOGN={x:185,y:214,n:'연 가게'},TIGN={x:988,y:600,n:'호랑이네 가게'},GMN={x:GX-24,y:GY+14,n:'소원나무 연못'};
const W=()=>Object.assign({st:0},LS('sv_wg')||{});
const setW=o=>LS('sv_wg',Object.assign(W(),o));
const W2=()=>Object.assign({st:0},LS('sv_wg2')||{});
const setW2=o=>LS('sv_wg2',Object.assign(W2(),o));
/* 첫 소원: 기니 훈장님 화보집(sv_wg3 st 1 줍기 · 2 용에게 · 3 할매에게 · 4 훈장님께 · 5 끝) */
const W3=()=>Object.assign({st:0},LS('sv_wg3')||{});
const setW3=o=>LS('sv_wg3',Object.assign(W3(),o));
const GPB=()=>window.__gpb||{got:()=>[],onMap:()=>0,MAPN:6,add:()=>{}};
const DRN={x:1194,y:900,n:'떡국집 용'},HUN={x:782,y:1030,n:'훈장님 댁'};
const q3On=()=>W().st===1&&W().iv&&W3().st>=1&&W3().st<5;
const TODAY=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
if(W().st>=8&&!W().dt)setW({dt:TODAY()});
const unlocked2=()=>W().st>=8&&(/[?&]wqtest/.test(location.search)||W().dt!==TODAY());
const has=id=>(inv[id]||0)>0;
const addItem=id=>{inv[id]=(inv[id]||0)+1;LS('sv_inv',inv)};
const lose=id=>{if(!inv[id])return;inv[id]--;if(inv[id]<=0)delete inv[id];LS('sv_inv',inv)};
const give=(o,lines)=>{if(o.c)setCoins(coins+o.c);if(o.f){flakes+=o.f;LS('sv_fl',flakes)}hudUp();try{chime()}catch(e){}if(window.__rwPop&&lines&&lines.length)window.__rwPop(lines)};
const tq=t=>{try{toast(t)}catch(e){}};
/* 길 안내: 화면 화살표 대신 지도에 '나 여기 있어!' 말풍선(지도를 열면 보임) */
const WHO={'말 사장님 가게':'🐴 말 사장님','소원나무 옆 언덕':'🐴 말 사장님','연 가게':'🐶 강아지 사장님','호랑이네 가게':'🐯 호랑이 사장님','소원나무 연못':'🐢 소원 할매','광장':'🪁 연 날리는 곳','떡국집 용':'🐲 떡국집 용','훈장님 댁':'🐹 기니 훈장님'};
const nav=n=>{window.__navT=null;window.__wqMapT=n?{x:n.x,y:n.y,w:WHO[n.n]||n.n}:null;pinUp()};
function pinUp(){}
/* 지도(폰 9칸 / 큰 화면 그림 지도)를 열면 목적지에 '나 여기 있어!' 말풍선 */
function mapPin(){const T=window.__wqMapT;if(!T)return;
 document.querySelectorAll('.wqmb').forEach(e=>e.remove());document.querySelectorAll('.wqtg').forEach(e=>e.classList.remove('wqtg'));
 const mob=document.querySelectorAll('.sh-mob .mt');let host,b=document.createElement('div');b.className='wqmb';b.innerHTML='<i>'+T.w+'</i><span>여기 있어!</span>';
 if(mob.length){const c=Math.min(2,Math.floor(T.x/460)),r=T.y<362?0:T.y<(c==2?634:706)?1:2,tl=mob[r*3+c];if(!tl)return;tl.classList.add('wqtg');
  /* 칸 안이 아니라 칸 위 가장자리에 붙여서 잘리지 않게 */host=tl.parentElement;if(getComputedStyle(host).position==='static')host.style.position='relative';host.style.overflow='visible';
  b.style.left=(tl.offsetLeft+tl.offsetWidth/2)+'px';b.style.top=(tl.offsetTop+tl.offsetHeight*.52)+'px'}   /* 말풍선이 목표 칸 그림 안에 들어가게(옆 칸과 헷갈리지 않게) */
 else{host=document.querySelector('.sh-mpw');if(!host)return;if(getComputedStyle(host).position==='static')host.style.position='relative';const py=Math.max(96,Math.min(1000,T.y));b.style.left=(T.x/WW*1260/1263*100)+'%';b.style.top=((py-96)/904*970/975*100-1.5)+'%'}
 host.appendChild(b);
 if(!document.getElementById('wqMbCss')){const st=document.createElement('style');st.id='wqMbCss';st.textContent='.wqmb{position:absolute;transform:translate(-50%,-100%);z-index:20;display:flex;flex-direction:column;align-items:center;gap:1px;background:#fff;border:2px solid #3b2422;border-radius:3px;padding:3px 7px 2px;font:700 11px/1.15 SnowText,"Noto Sans KR",sans-serif;color:#3b2422;white-space:nowrap;box-shadow:2px 2px 0 #3b2422;pointer-events:none;animation:wqmb 1s steps(2) infinite}.wqmb i{font-style:normal}.wqmb span{font-size:10px;color:#d8304a}.wqmb:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-5px;border:5px solid transparent;border-top-color:#3b2422;border-bottom:0}@keyframes wqmb{50%{margin-top:-3px}}.wqtg{outline:3px solid #ffcf3a;outline-offset:1px;animation:wqtg 1s steps(2) infinite}@keyframes wqtg{50%{outline-color:#ff7a3a}}';document.head.appendChild(st)}}
setTimeout(function w(){if(typeof toggleMap!=='function')return setTimeout(w,500);const o0=toggleMap;window.toggleMap=function(){const r=o0.apply(this,arguments);setTimeout(mapPin,30);return r};const mm=document.getElementById('mmM');if(mm)mm.onclick=()=>window.toggleMap()},1500);
const NOW=()=>performance.now();
const ease=u=>u<0?0:u>1?1:u*u*(3-2*u);
/* 열리는 때: 튜토리얼 끝 + 이야기 심부름 하나라도 끝냄 */
const MG_ALL=['jeon','kite','wish','pond','yut','lamp','tteok'];
const MG_NM={jeon:'전',kite:'연날리기',wish:'소원나무',pond:'연못',yut:'윷놀이',lamp:'풍등',tteok:'떡국'};
/* 해금 전 리마인드: 새 게임을 안 하고 3분쯤 돌아다니면 까치가 와서 하루 한 번, 모두 두 번까지(sv_wgr=횟수, sv_wgrd=마지막 날) */
let rmAcc=0,rmN=-1;const RM_MS=180000;
const unlocked=()=>{if(!LS('sv_tut'))return false;if(/[?&]wqtest/.test(location.search))return true;const a=LS('sv_mgp')||[];return MG_ALL.every(k=>a.includes(k))};

/* ---------- 그림 ---------- */
const mkSpr=m=>{const c=document.createElement('canvas');c.width=m.r[0].length;c.height=m.r.length;const x=c.getContext('2d');
 m.r.forEach((row,y)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;const k=ch>='a'?ch.charCodeAt(0)-97+26:ch.charCodeAt(0)-65;x.fillStyle=m.p[k];x.fillRect(i,y,1,1)}});return c};
const GMS=mkSpr(GM_MAP),GMHS=mkSpr(GMH_MAP);
const KF={up:["......kk..........","...b.kkkk.........","..bbkkwkkk........","..bbkkkkkky.......",".bbbkkkkkk........","bbb.kkwwwk........","....kwwwwkk.......","....kkwwkkkkk.....","......kk..kkkkkk..","......d.d....kkkk.","..............kk.."],
 dn:["......kk..........",".....kkkk.........","....kkwkkk........","....kkkkkky.......","....kkkkkk........","..bbkwwwwk........",".bbbkwwwwkk.......","bbbkkkwwkkkkk.....","bb....kk..kkkkkk..","......d.d....kkkk.","..............kk.."],
 sit:["......kk..........",".....kkkk.........","....kkwkkk........","....kkkkkky.......","....kkkkkk........","...bkwwwwk........","...bkwwwwkk.......","...bkkwwkkkkk.....","......kk..kkkkk...","......d.d....kkk..","..................."]};
const KC={k:'#2a2433',w:'#fbf8ff',b:'#4f7fd0',d:'#8a6a5a',y:'#f0b14a'};
function kkOn(c,x,y,f,flip,s){const m=KF[f];c.save();c.translate(Math.round(x),Math.round(y));if(flip)c.scale(-1,1);
 for(let r=0;r<m.length;r++)for(let q=0;q<m[r].length;q++){const ch=m[r][q];if(KC[ch]){c.fillStyle=KC[ch];c.fillRect((q-9)*s,(r-11)*s,s,s)}}c.restore()}
const flap=(t,ms)=>((t/ms)|0)%2?'up':'dn';
/* 까치 대화 초상화(48칸 상반신, 12지 동물 그림체에 맞춤) */
const KKP='/............................o/...................o........o/....................o......o/....................o......o/....................oooooooo/.................oooKKKKKKKKooo/...............ooKKKKKKKKKKKKKKoo/.............ooKKKKKKKKKKKKKKKKKKoo/............oKKhhhhKKKKKKKKKKKKKKKKo/...........ohhhhhhhhhhKKKKKKKKKKKKKKo/..........ohhsssshhhhhhKKKKKKKKKKKKKKo/.........oKhhsssshhhhhhKKKKKKKKKKKKKKKo/........oKKKhhhhhhhhhhKKKKKKKKKKKKKKKKKo/........oKKKKKKhhhhKKKKKKKKKKKKKKKKKKKKo/.......oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/......oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/......oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/......oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/.....oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/.....oKKKKKKKKKKKKKKKooooooKKKKKKKKKKKKKKKo/.....oKKKKKKKKEEKKKooBBBBBBooKKKKEEKKKKKKKo/.....oKKKKKKKEWEEKoBBbbbbbBBBoKKEWEEKKKKKKo/.....oKKKKKKKEEEEKoBBBBBBBBBBoKKEEEEKKKKKKo/.....oKKKKKKKEEEEKooBBBBBBBBooKKEEEEKKKKKKo/....oKKKKKKKKKEEKKKooooBBooooKKKKEEKKKKKKKKo/....oKKKKKKKKKKKKKKKKooooooKKKKKKKKKKKKKKKKo/....oKKKKppppKKKKKKKKKKKKKKKKKKKKKKppppKKKKo/....oKKKKppppKKKKKKKKKKKKKKKKKKKKKKppppKKKKo/....oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/....oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/....oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/....oKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKo/...ooKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKoo/..oKKKKKKKKoKKKKKKKKKKKKKKKKKKKKKKKKoKKKKKKKKo/.oKKKKKKKKKoKKKKKKKKKKKKKKKKKKKKKKKKoKKKKKKKKKo/oKKKWWWWKKKoKKKKKKKKWWWWWWWWKKKKKKKKoKKKWWWWKKKo/oKKWWWWWWKKoKKKKKKWWWWWWWWWWWWKKKKKKoKKWWWWWWKKo/KKKWWWWWWKKKoKKKWWWWWWWWWWWWWWWWKKKoKKKWWWWWWKKK/KKKKWWWWKKKKoKKWWWWWWWWWWWWWWWWWWKKoKKKKWWWWKKKK/KKKKKKKKKKKKoKWWWWWWWWWWWWWWWWWWWWKoKKKKKKKKKKKK/KKssKKKKKKKKoWWWWWWWWWWWWWWWWWWWWWWoKKKKKKKKssKK/KssssKKKKKKKKWWWWWWWWWWWWWWWWWWWWWWKKKKKKKKssssK/KssssKKKKKKKWWWWWWWWWWWWWWWWWWWWWWWWKKKKKKKssssK/ossssKKKKKKKWWWWWWWWWWWWWWWWWWWWWWWWKKKKKKKsssso/ossssKKKKKKKWWWWWwwwwwwwwwwwwwwWWWWWKKKKKKKsssso/.ossKKKKKKKKWWWWWwwwwwwwwwwwwwwWWWWWKKKKKKKKsso/..oKKKKKKKKKWWWWwwwwwwwwwwwwwwwwWWWWKKKKKKKKKo',KKPC={'o':'#232338','K':'#46508a','h':'#5865a3','s':'#86a6ec','W':'#fff','w':'#e4e7f5','E':'#14141f','p':'#ffadc0','B':'#7b829e','b':'#a9afc8'};
let KKI=null;const kkPort=q=>{if(!KKI){KKI=document.createElement('canvas');KKI.width=KKI.height=48;const k=KKI.getContext('2d');KKP.split('/').forEach((r,y)=>{for(let x=0;x<r.length;x++){const c=KKPC[r[x]];if(c){k.fillStyle=c;k.fillRect(x,y,1,1)}}})}q.imageSmoothingEnabled=false;q.drawImage(KKI,5,0,38,38,0,0,48,48)};
/* 대화창 초상화(48칸 기준으로 그림) */
window.__wqPort=(c,k)=>{const q=c.getContext('2d');q.imageSmoothingEnabled=false;
 if(k==='gm')q.drawImage(GMS,0,7,34,30,-3.36,.96,54.72,48);
 else if(k==='gmh')q.drawImage(GMHS,0,16,34,26,1.44,8.64,45.12,33.84);
 else if(k==='kk')kkPort(q)};
const TEAR=q=>{q.save();q.setTransform(1,0,0,1,0,0);q.fillStyle='#8fd0ff';[[34,77,3,3],[33,80,5,3],[32,83,7,4],[33,87,5,2]].forEach(r=>q.fillRect(...r));q.fillStyle='#fff';q.fillRect(34,83,2,2);q.restore()};
window.__wqTear=c=>{if(window.__wqTearOn)TEAR(c.getContext('2d'))};
const portNow=k=>{const c=document.querySelector('#npct canvas');if(!c)return;const q=c.getContext('2d');
 if(k==='tear'){TEAR(q);return}q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,100,100);q.setTransform(100/48,0,0,100/48,0,0);window.__wqPort(c,k);q.setTransform(1,0,0,1,0,0)};

/* ---------- 까치 상태 ---------- */
const K={mode:null,x:0,y:0,alt:0,flip:false,t0:0,sx:0,sy:0,sa:0,bub:null,bubT:0};
let gmHide=0,kiteS=null,busy=false,idleT=NOW(),lastMv=0;
const say=(t,ms)=>{K.bub=t;K.bubT=NOW()+(ms||2200)};
function bubbleAt(x,y,t){const g0=g;g0.save();g0.font='500 7px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';const ls=t.split('\n'),w=Math.max(...ls.map(l=>g0.measureText(l).width))+8,h=ls.length*9+5,bx=Math.round(x-w/2),by=Math.round(y-h);
 g0.fillStyle='#fffaf0';g0.strokeStyle='#6e4638';g0.lineWidth=1;g0.beginPath();g0.roundRect(bx+.5,by+.5,w,h,3);g0.fill();g0.stroke();g0.fillStyle='#fffaf0';g0.fillRect(Math.round(x)-1,by+h,3,2);
 g0.fillStyle='#3a2a3f';g0.textAlign='center';g0.textBaseline='top';ls.forEach((l,i)=>g0.fillText(l,x,by+3+i*9));g0.restore()}
function kiteDraw(x,y,s){const g0=g,now=NOW();g0.save();
 g0.strokeStyle='#e8607a';g0.lineWidth=1;g0.beginPath();g0.moveTo(x,y+10*s);const tp=[];for(let i=1;i<=7;i++){const px=Math.round(x+Math.sin(now/280+i*.8)*(1+i*.45)),py=Math.round(y+10*s+i*4);g0.lineTo(px,py);tp.push([px,py])}g0.stroke();
 tp.forEach(([px,py],i)=>{if(i%2)return;g0.fillStyle=i%4?'#6aa8f0':'#ffcf5a';g0.fillRect(px-3,py-1,2,2);g0.fillRect(px+1,py-1,2,2)});
 const P=(c,r,col)=>{g0.fillStyle=col;g0.fillRect(Math.round(x)+c*s,Math.round(y)+r*s,s,s)};
 for(let r=-10;r<=10;r++){const w=10-Math.abs(r);for(let c=-w;c<=w;c++){const edge=Math.abs(c)===w||Math.abs(r)===10;P(c,r,edge?'#6e4638':(r<0?(c<0?'#ffc6d4':'#ffd9e2'):(c<0?'#ffe39a':'#fff0bf')))}}
 P(-5,-6,'#fff');P(-4,-6,'#fff');P(-6,-5,'#fff');P(-3,-2,'#3a2a3f');P(3,-2,'#3a2a3f');P(-3,-1,'#3a2a3f');P(3,-1,'#3a2a3f');P(-6,1,'#ff8fa8');P(-5,1,'#ff8fa8');P(5,1,'#ff8fa8');P(6,1,'#ff8fa8');P(-1,1,'#6e4638');P(0,2,'#6e4638');P(1,1,'#6e4638');g0.restore()}

/* ---------- 월드에 그리기 + 매 프레임 갱신 ---------- */
window.__wqDraw=function(E,t,vis){const s=W().st,now=NOW();
 if(p.mv){lastMv=now}
 // 할매
 if(s>=1&&vis(GX-30,GY-60,GX+30,GY+10))E.push({sy:GY,d:()=>{const g0=g;g0.fillStyle='rgba(40,30,60,.22)';g0.beginPath();g0.ellipse(GX,GY,12,3.5,0,0,7);g0.fill();
  const hid=now<gmHide,bob=hid?0:(((now/620)|0)%2);g0.drawImage(hid?GMHS:GMS,GX-17,GY-41+bob);
  if(K.mode==='head'||(s===6&&!K.mode)||(s>=8&&W2().st===5&&!K.mode)){kkOn(g0,GX+2,GY-34+bob-(hid?-8:0),'sit',true,1)}}});
 // 연 날릴 자리 표시
 if(s===3&&!kiteS&&vis(KSX-20,KSY-20,KSX+20,KSY+20))E.push({sy:KSY-6,d:()=>{const g0=g,a=.35+.25*Math.sin(now/300);g0.globalAlpha=a;g0.strokeStyle='#ffd76a';g0.lineWidth=1.5;g0.beginPath();g0.ellipse(KSX,KSY,13,4.5,0,0,7);g0.stroke();g0.globalAlpha=1}});
 petTick(now,s);updK(now,s);updKite(now);
 if(K.mode&&K.mode!=='head'){const air=K.alt>2;E.push({sy:air?1e6-12:K.y,d:()=>{const g0=g;g0.fillStyle='rgba(40,30,60,'+(air?.16:.24)+')';g0.beginPath();g0.ellipse(K.x,K.y,air?5:6,1.6,0,0,7);g0.fill();
  kkOn(g0,K.x,K.y-K.alt,K.alt>1.5?(K.f||flap(now,170)):'sit',K.flip,1);if(K.bub&&now<K.bubT)bubbleAt(K.x,K.y-K.alt-12,K.bub)}})}
 if(kiteS)E.push({sy:1e6-13,d:()=>{const g0=g,k=kiteS;g0.strokeStyle='rgba(90,58,42,.75)';g0.lineWidth=.6;g0.beginPath();g0.moveTo(p.x+5,p.y-14);g0.quadraticCurveTo((p.x+k.x)/2-10,(p.y+k.y)/2+18,k.x,k.y+8);g0.stroke();kiteDraw(k.x,k.y,1)}});
};
function updK(now,s){if(!K.mode)return;const u=(now-K.t0)/1000;
 if(K.mode==='arrive'){const tx=p.x+16,ty=p.y+2,w=ease(u/2.6);K.x=K.sx+(tx-K.sx)*w;K.y=K.sy+(ty-K.sy)*w;K.alt=K.sa+(30-K.sa)*w+Math.sin(u*2.4)*3*(1-w);K.flip=tx<K.sx;K.f=null;if(u>=2.6){K.mode='hover';K.t0=now}}
 else if(K.mode==='hover'){K.x+=(p.x+16-K.x)*.1;K.y+=(p.y+2-K.y)*.1;K.alt=30+Math.sin(u*2.2)*3;K.f=flap(now,240);K.flip=true;if(u>=1.1){K.mode='land';K.t0=now}}
 else if(K.mode==='land'){const w=ease(u/.7);K.alt=30*(1-w);K.f=w<1?flap(now,200):null;if(u>=.7){K.alt=0;K.mode='talk';K.t0=now;kkTalk()}}
 else if(K.mode==='talk'){K.alt=0;K.flip=true}
 else if(K.mode==='pet'){}
 else if(K.mode==='guide'){const G=K.gt||{x:GX,y:GY};const d=Math.hypot(p.x-G.x,p.y-G.y);
  /* 까치가 길을 따라 먼저 날아감: 가까우면 앞장서고, 너무 멀어지면 멈춰서 기다림, 아주 멀면 되돌아옴 */
  const L=Math.hypot(K.x-p.x,K.y-p.y),kg=Math.hypot(K.x-G.x,K.y-G.y);
  if(!K.ga||now-K.gat>260){K.gat=now;const M={x:K.x,y:K.y};try{K.ga=window.__pf?window.__pf.dir(M,G,now):Math.atan2(G.y-M.y,G.x-M.x)}catch(e){K.ga=Math.atan2(G.y-M.y,G.x-M.x)}}
  const a=K.ga;let mv=false;
  if(L>230){const b=Math.atan2(p.y-K.y,p.x-K.x);K.x+=Math.cos(b)*2.6;K.y+=Math.sin(b)*2.6;K.flip=Math.cos(b)>=0;mv=true}
  else if(L<95&&kg>26){K.x+=Math.cos(a)*1.5;K.y+=Math.sin(a)*1.5;K.flip=Math.cos(a)>=0;mv=true}
  else if(L>=95&&!(K.bub&&now<K.bubT)&&now>(K.waitT||0)){K.waitT=now+6000;say('이쪽이야!\n따라와! 깍!',2200)}
  K.alt+=((24+Math.sin(u*2.3)*3)-K.alt)*.08;K.f=mv?null:flap(now,240);
  if(d<K.min)K.min=d;else if(d>K.min+110&&now>K.strayT){K.strayT=now+6000;K.min=d;say('까악! 거기 아니야~\n이쪽!',2400)}
  if(!K.c1&&u>6){K.c1=1;say(K.gt?'말 사장님은 바람 쐬는 걸\n좋아하신대.':'할머니 걸음이 느려서\n내가 대신 왔어.',2600)}
  if(!K.c2&&u>17){K.c2=1;say(K.gt?'거의 다 왔어!\n깍깍!':'소원나무에\n쪽지가 엄청 많대!',2600)}
  if(K.gt&&d<64){K.gt=null;say('저기 계셔! 깍깍!',2000);K.mode='away';K.t0=now;K.sx=K.x;K.sy=K.y;K.sa=K.alt;K.cb=null}
  else if(d<70&&!window.__talk){K.mode='toGm';K.t0=now;K.sx=K.x;K.sy=K.y;K.sa=K.alt;nav(null);window.__talk=true}}
 else if(K.mode==='toGm'){const w=ease(u/1);K.x=K.sx+(GX+2-K.sx)*w;K.y=K.sy+(GY+1-K.sy)*w;K.alt=K.sa+(35-K.sa)*w+Math.sin(Math.PI*w)*8;K.flip=true;K.f=null;if(u>=1&&K.perch){K.perch=false;K.mode='head';return}if(u>=1){K.mode='head';fadeThen(()=>{window.__talk=false;gmTalk()})}}
 else if(K.mode==='kiteIn'){if(!kiteS){K.mode=null;return}const tx=kiteS.x+26,ty=kiteS.y+40;const w=ease(u/1.6);K.x=K.sx+(tx-K.sx)*w;K.y=K.sy+(ty-K.sy)*w;K.alt=40;K.flip=true;K.f=null;if(u>=1.6){K.mode='kiteHold';K.t0=now;kiteTalk()}}
 else if(K.mode==='kiteHold'){if(kiteS){K.x+=(kiteS.x+26-K.x)*.1;K.y+=(kiteS.y+40-K.y)*.1}K.alt=40+Math.sin(u*2.4)*3;K.f=flap(now,230)}
 else if(K.mode==='away'){const w=ease(u/1.8);K.x=K.sx+w*230;K.y=K.sy-w*40;K.alt=K.sa+w*120;K.flip=true;K.f=flap(now,140);if(u>=1.8){K.mode=null;if(K.cb){const f=K.cb;K.cb=null;f()}}}
}
/* ---------- 펫 까치: 심부름 중엔 옆에서 같이 다님 · 엉뚱한 데 가면 "까악 아니야" · 가끔 웃긴 말 ---------- */
const FUN=['깍! 나 사실\n반짝이는 거 좋아해.','오늘 떡국 몇 그릇\n먹었어? 난 세 그릇!','설날엔 까치가\n제일 바빠. 깍!','날개 아파...\n좀 업어 줄래?','할머니는 300살인데\n아직 정정하셔!','방금 눈송이\n하나 먹었어. 깍.','네 머리 위가\n제일 편해 보여.','용 사장님 동전 게임,\n난 늘 앞면!','깍깍! 나 지금\n멋있게 날았지?','심심하면\n내 이름 불러 줘. 깍!'];
/* 할매 심부름을 시작해서(첫 만남) 강아지 쪽지가 끝날 때까지 줄곧 함께 */
/* 소원 사이 쉬는 날(내일 다음 쪽지)엔 까치도 쉼 */const restDay=()=>W().st===1&&W().iv&&((W3().st>=5&&W2().st===0&&W3().dt===TODAY())||(!W().k&&W2().st>=7&&W2().dt===TODAY()));
/* 까치가 이야기상 '먼 데 갔다 오는' 동안엔 따라다니지 않음(강아지 연 날린 뒤~보따리, 말 언덕~보따리) */
function kkAwayStory(){const s=W().st,h=W2().st;return (s>=3&&s<=6)||(s===1&&W().iv&&h>=4&&h<=5)}
function petWant(){if(window.__introOn||busy||animRun||restDay()||kkAwayStory())return false;const s=W().st;return s>=1&&s<8}
/* 말 사장님 심부름 동안엔 저잣거리 말 사장님 혼잣말 말풍선을 끔 */
window.__wqHush=()=>{const h=W2().st;return h>=1&&h<=6};
function petTick(now,s){const dG=Math.hypot(p.x-GX,p.y-GY);
 if((!K.mode||K.mode==='head')&&petWant()&&dG>95){const fromHead=K.mode==='head';K.mode='pet';K.t0=now;K.pmin=1e9;K.funT=now+14000+Math.random()*10000;K.wrongT=0;K.mvT=now;
  if(fromHead){K.x=GX+2;K.y=GY+1;K.alt=35}else{K.x=p.x-140;K.y=p.y-20;K.alt=80}return}
 if(K.mode!=='pet')return;
 if(!petWant()){K.mode='away';K.t0=now;K.sx=K.x;K.sy=K.y;K.sa=K.alt;K.cb=null;return}
 if(dG<75){K.mode='toGm';K.perch=true;K.t0=now;K.sx=K.x;K.sy=K.y;K.sa=K.alt;return}
 const u=(now-K.t0)/1000,mv=!!p.mv;if(mv)K.mvT=now;const idle=now-K.mvT>2500;
 const side=(p.dir===1?-1:p.dir===2?1:(K.x<p.x?-1:1)),tx=p.x+side*22,ty=p.y+4;
 K.x+=(tx-K.x)*.07;K.y+=(ty-K.y)*.07;const ta=idle?0:11+Math.sin(u*2.6)*2;K.alt+=(ta-K.alt)*.08;K.f=K.alt>1.5?null:null;K.flip=tx>K.x+1?true:tx<K.x-1?false:p.x>K.x;
 if(window.__talk)return;const T=window.__wqMapT;
 if(T&&mv){const d=Math.hypot(p.x-T.x,p.y-T.y);if(T!==K.pT){K.pT=T;K.pmin=d;K.here=0}
  if(d<K.pmin)K.pmin=d;else if(d>K.pmin+90&&now>K.wrongT){K.wrongT=now+9000;K.pmin=d;say(['까악! 아니야~\n그쪽 아니야!','깍! 거기 말고\n반대쪽이야!','까악? 길 잃었어?\n지도 열어 봐!'][Math.floor(Math.random()*3)],2600);K.funT=Math.max(K.funT,now+8000)}
  if(d<70&&!K.here){K.here=1;say('여기야! 깍깍!',2000)}}
 else if(!T&&W3().st===1&&mv&&window.__gpb){const g=__gpb.got();(__gpb.SPOT||[]).forEach((sp,i)=>{if(!sp||g.includes(i))return;const d=Math.hypot(p.x-sp[0],p.y-sp[1]);K.near=K.near||{};if(d<110&&!K.near[i]){K.near[i]=1;say('깍! 근처에\n반짝이는 게 있어!',2400)}})}
 /* 화보 찾는 중: 까치가 20초쯤마다 "모르겠으면 나 눌러!" 말풍선. 까치를 누르면 가장 가까운 조각 위치를 알려 줌 */
 const hunt=!T&&W3().st===1&&window.__gpb;
 if(hunt&&!(K.bub&&now<K.bubT)&&now>(K.hintT||(K.hintT=now+5000))&&pgLeft().length){K.hintT=now+20000;K.funT=Math.max(K.funT,now+12000);
  say(['깍! 화보 어디 있는지\n모르겠으면 나 눌러!','못 찾겠어?\n나 콕 눌러 봐! 깍!','깍깍! 힌트 필요하면\n나를 눌러 줘!'][(K.hintN=(K.hintN||0)+1)%3],3200)}
 if(mv&&now>K.funT&&!(K.bub&&now<K.bubT)){K.funT=now+28000+Math.random()*20000;say(FUN[Math.floor(Math.random()*FUN.length)],2800)}}
function pgLeft(){const g=__gpb.got();return __gpb.SPOT.map((v,i)=>v&&!g.includes(i)?i:-1).filter(i=>i>=0)}
function pgHint(){const left=pgLeft();if(!left.length)return '깍! 다 주웠어!\n할매한테 가자!';const i=left.map(i=>[Math.hypot(p.x-__gpb.SPOT[i][0],p.y-__gpb.SPOT[i][1]),i]).sort((a,b)=>a[0]-b[0])[0][1],S=__gpb.SPOT[i],dx=S[0]-p.x,dy=S[1]-p.y,z=PGZ[i];
 if(Math.hypot(dx,dy)<120)return '깍! 바로 여기야!\n발밑 잘 봐!';
 const dir=Math.abs(dx)>Math.abs(dy)*1.6?(dx>0?'오른쪽':'왼쪽'):Math.abs(dy)>Math.abs(dx)*1.6?(dy>0?'아래쪽':'위쪽'):(dy>0?'아래':'위')+(dx>0?' 오른쪽':' 왼쪽');
 return '깍! '+z+'에\n떨어져 있어! ('+dir+')'}
/* 까치 누르기: 화보 찾는 중이면 힌트 */
document.getElementById('c')&&document.getElementById('c').addEventListener('pointerdown',e=>{try{const c=window.__cam;if(!c||!K.mode||K.mode!=='pet'||W3().st!==1||!window.__gpb||window.__talk)return;const cv=e.currentTarget,r=cv.getBoundingClientRect();
 const wx=(e.clientX-r.left)*(cv.width/r.width)/c.Z+c.cx,wy=(e.clientY-r.top)*(cv.height/r.height)/c.Z+c.cy;
 if(Math.hypot(wx-K.x,wy-(K.y-K.alt-6))<26){K.hintT=NOW()+20000;say(pgHint(),3600)}}catch(err){}});
const PGZ=['눈꽃마을 정문 위','풍등 마을 게시판 사이','연 가게 앞','저잣거리 한가운데','연못 얼음 위','전 마을 담장 틈'];
function updKite(now){const k=kiteS;if(!k)return;const u=(now-k.t0)/1000;
 const hx=p.x+18,hy=p.y-30;let lift;
 if(k.down==null)lift=ease(Math.min(1,u/3));else lift=1-ease(Math.min(1,(now-k.down)/1600));
 k.x=hx+lift*22+Math.sin(u*1.3)*3*lift;k.y=hy-lift*78+Math.sin(u*1.7)*2*lift;
 if(!k.kk&&u>2.6){k.kk=1;K.mode='kiteIn';K.t0=now;K.sx=p.x-150;K.sy=p.y-20;K.alt=40;window.__kkOn=true}
 if(k.down!=null&&now-k.down>1650){kiteS=null;if(k.cb)k.cb()}}

/* ---------- 화면 전환(살짝 어두워졌다 밝아짐) ---------- */
function fadeThen(fn){let d=document.getElementById('wqFade');if(!d){d=document.createElement('div');d.id='wqFade';d.style.cssText='position:fixed;inset:0;background:#1e1634;opacity:0;pointer-events:none;transition:opacity .35s;z-index:9990';document.body.appendChild(d)}
 requestAnimationFrame(()=>{d.style.opacity='1';setTimeout(()=>{try{fn()}catch(e){console.error(e)}d.style.opacity='0'},380)})}

/* ---------- 까치 등장 ---------- */
function canStart(){return !busy&&(!K.mode||K.mode==='head'||K.mode==='pet')&&!window.__introOn&&!window.__talk&&!window.__tour&&!window.__boardOn&&!(window.SnowHelp&&SnowHelp.isOpen)&&!(window.SnowInventory&&SnowInventory.isOpen)&&!(typeof mapOpen!=='undefined'&&mapOpen)&&document.visibilityState==='visible'&&window.__rdy}
setInterval(()=>{try{const s=W().st;
  if(s===0&&!unlocked()&&LS('sv_tut')&&(LS('sv_wgr')||0)<2&&LS('sv_wgrd')!==TODAY()){const n=(LS('sv_mgp')||[]).length;if(n!==rmN){rmN=n;rmAcc=0}if(document.visibilityState==='visible'&&window.__rdy&&!window.__introOn&&!window.__tour)rmAcc+=400;
   if(rmAcc>=RM_MS&&canStart()&&NOW()-lastMv>1200){rmAcc=0;K.why='remind';arrive()}}
  if(s===0&&unlocked()&&canStart()&&NOW()-lastMv>1200)arrive();
  else if(s===1&&W().iv&&W3().st===1&&GPB().onMap()>=GPB().MAPN&&canStart()&&NOW()-lastMv>1500){K.why='dragon';arrive()}
  else if(s===1&&W().iv&&W3().st>=5&&W2().st===0&&W3().dt!==TODAY()&&canStart()&&NOW()-lastMv>1500){K.why='horse';arrive()}
  else if(s===1&&W().iv&&!W().k&&W2().st>=7&&W2().dt!==TODAY()&&canStart()&&NOW()-lastMv>1500)arrive();
  else if(s===3&&!kiteS&&!busy&&!window.__talk&&Math.hypot(p.x-KSX,(p.y-KSY)*1.3)<52)kiteScene()/* 16px는 핀을 보고 와도 못 맞출 만큼 좁았음 */;
 }catch(e){console.error(e)}},400);
/* 튜토리얼 끝(훈장님 선물 받음, 또는 건너뛰고 원숭이 구함) 직후 까치가 한 번 날아와 인사하고 날아감. 예전부터 하던 사람은 건너뜀(sv_tutkk) */
if(LS('sv_tgrw')&&!LS('sv_tutkk'))LS('sv_tutkk',1);
setInterval(()=>{try{if(!LS('sv_tgrw')||LS('sv_tutkk'))return;if(K.mode||!canStart())return;LS('sv_tutkk',1);K.why='tutEnd';arrive()}catch(e){}},700);
function arrive(){busy=true;window.__kkOn=true;window.__talk=true;const n=NOW(),pet=K.mode==='pet';K.mode='arrive';K.t0=n;if(pet){K.sx=K.x;K.sy=K.y;K.sa=K.alt}else{K.sx=p.x-150;K.sy=p.y-30;K.sa=120;K.x=K.sx;K.y=K.sy;K.alt=K.sa}K.bub=null}
function kkTalk(){window.__talk=false;
 if(K.why==='tutEnd'){K.why=null;const fly=()=>{busy=false;window.__kkOn=false;K.mode='away';K.t0=NOW();K.sx=K.x;K.sy=K.y;K.sa=K.alt;K.cb=null};
  const okT=npcTalk({name:'까치',port:'wq_kk',leave:fly,start:{say:['까악까악! 처음 오는 친구군!\n눈꽃마을에는 6가지 게임이 있어.','다른 친구들이랑 같이 할 수도 있으니 즐겨 봐!\n돈 좀 벌면 옷도 좀 사서 꾸미고!'],end:fly}});if(!okT)setTimeout(()=>{K.why='tutEnd';kkTalk()},800);return}
 if(K.why==='remind'){K.why=null;LS('sv_wgr',(LS('sv_wgr')||0)+1);LS('sv_wgrd',TODAY());const a=LS('sv_mgp')||[],left=MG_ALL.filter(k=>!a.includes(k)).map(k=>MG_NM[k]);
  const fly=()=>{busy=false;window.__kkOn=false;K.mode='away';K.t0=NOW();K.sx=K.x;K.sy=K.y;K.sa=K.alt;K.cb=null};
  const ok6=npcTalk({name:'까치',port:'wq_kk',leave:fly,start:{say:['깍깍! 여기에 있는 게임들\n다 해 봤어?','아직 안 해 본 게임이\n'+left.length+'개 남았어!',left.slice(0,4).join(' · ')+(left.length>4?' ...':''),'다 해 보면 좋은 일이\n생길지도? 깍!'],end:fly}});if(!ok6)setTimeout(()=>{K.why='remind';kkTalk()},800);return}
 if(K.why==='dragon'){const ok4=npcTalk({name:'까치',port:'wq_kk',start:{say:['깍깍! 화보 다 모았어?','한 장 모자라지?\n안 보이지? 안 보여!','깍깍 그거 떡국 만드는\n용이 가지고 있던데!'],end:()=>{K.why=null;setW3({st:2});busy=false;window.__kkOn=false;K.mode='pet';K.t0=NOW();K.pmin=1e9;K.funT=NOW()+15000;K.wrongT=0;K.mvT=NOW();nav(DRN);tq('🐲 심부름: 떡국집 용에게 마지막 장 받기')}}});if(!ok4)setTimeout(kkTalk,800);return}
 if(K.why==='horse'){K.why=null;setW2({st:1});const ok5=npcTalk({name:'까치',port:'wq_kk',start:{say:['까악! 또 왔어!','할머니가 불러!\n새 쪽지 왔대!','다 같이 모여서\n펼쳐 보재. 따라와!'],end:startGuide}});if(!ok5)setTimeout(kkTalk,800);return}
 if(K.why==='hill'){const ok3=npcTalk({name:'까치',port:'wq_kk',start:{say:['깍깍! 정리 다 했구나!','말 사장님은 지금\n소원나무 옆 언덕에 계셔.','내가 길 알려 줄게.\n따라와! 깍깍!'],end:()=>{K.why=null;guideTo(PDX,PDY+18)}}});if(!ok3)setTimeout(kkTalk,800);return}
 if(W().iv){setW({k:1});const ok2=npcTalk({name:'까치',port:'wq_kk',start:{say:['까악! 또 왔어!','할머니가 불러!\n새 쪽지 왔대!','다 같이 모여서\n펼쳐 보재. 따라와!'],end:startGuide}});if(!ok2)setTimeout(kkTalk,800);return}
 setW({st:1});
 const go=()=>({say:[],end:null});
 const tail=['소원나무 옆 연못에서\n기다리고 계셔. 따라와!'];
 const ok=npcTalk({name:'까치',port:'wq_kk',start:{say:['까치까치! 네가 요즘\n소문난 그 친구지?','소원나무 할머니가\n너를 찾으셔!','까치가 반가운 소식을 물어 오면\n설날이 오는 거래. 까까!'],
  ch:[{t:'무슨 일인데?',go:()=>({say:['그건 할머니가\n직접 말씀하신대.'].concat(tail),end:startGuide})},
      {t:'할머니? 어떤 할머니?',go:()=>({say:['소원나무 옆에 사시는\n거북이 할머니!','비밀을 꼭 지켜 주시는 분이라\n사람 많은 데는 안 나오셔.','연못가에서 기다리고 계셔.\n따라와!'],end:startGuide})}]}});
 if(!ok){setTimeout(kkTalk,800)}}
/* 까치가 앞장서서 다른 곳(말 사장님 언덕)으로 안내 */
function guideTo(x,y){busy=false;const n=NOW();K.gt={x,y};K.mode='guide';K.t0=n;K.min=1e9;K.strayT=0;K.c1=K.c2=0;K.ga=null;nav(PDN);tq('🐦 까치를 따라 소원나무 옆 언덕으로!')}
function startGuide(){busy=false;K.gt=null;const n=NOW();if(Math.hypot(p.x-GX,p.y-GY)<70){K.mode='toGm';K.t0=n;K.sx=K.x;K.sy=K.y;K.sa=K.alt;window.__talk=true;return}
 K.mode='guide';K.t0=n;K.min=1e9;K.strayT=0;K.c1=K.c2=0;K.ga=null;nav(GMN);tq('🐦 까치를 따라 소원나무 연못으로!')}

/* ---------- 카메라 패닝(소원나무 보여 주기) ---------- */
let panT=0,panRaf=0,venBak=null;const BLANK=document.createElement('canvas');BLANK.width=BLANK.height=1;
function hideWish(on){window.__wqHide=on;const Z=window.__ZL&&window.__ZL.wish;if(!Z)return;const L=Z.L;
 if(on&&!venBak){venBak={r:L.v_rabbit,s:L.v_snake};L.v_rabbit=BLANK;L.v_snake=BLANK}else if(!on&&venBak){L.v_rabbit=venBak.r;L.v_snake=venBak.s;venBak=null}}
function pan(to){panT=to;if(to)hideWish(true);if(panRaf)return;const st=()=>{const c=window.__camOX||0,d=panT-c;if(Math.abs(d)<.6){window.__camOX=panT||0;panRaf=0;if(!panT){window.__camOX=0;hideWish(false)}return}window.__camOX=c+d*.045;panRaf=requestAnimationFrame(st)};panRaf=requestAnimationFrame(st)}

/* ---------- 쪽지·편지 종이 ---------- */
let fontOk=false;function fonts(){if(fontOk)return;fontOk=true;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap';document.head.appendChild(l)}
const CSS=`#wqPaper{position:fixed;inset:0;z-index:9995;display:none;align-items:center;justify-content:center;background:rgba(30,22,52,.6);padding:7vw}
#wqPaper.on{display:flex}#wqPaper .wqpw{position:relative;width:min(100%,420px)}#wqPaper .wqx{position:absolute;top:-14px;right:-10px;z-index:2;width:38px;height:38px;border:3px solid #3b2422;background:#fff2d6;color:#733d2f;font:900 18px/1 SnowText,'Noto Sans KR',sans-serif;box-shadow:inset -3px -3px 0 #e6c89a,3px 3px 0 rgba(0,0,0,.3);cursor:pointer;padding:0}
#wqPaper .wqpp{position:relative;width:100%;max-height:80vh;overflow:auto;background:#fffaf0;background-image:repeating-linear-gradient(transparent 0 1.85em,#eadfcb 1.85em calc(1.85em + 3px));border-radius:0;border:3px solid #3b2422;box-shadow:inset 0 0 0 3px #fff,inset -6px -6px 0 0 #efe2c8,6px 6px 0 rgba(0,0,0,.3);padding:1.1em 1.2em 1.8em;font:500 17px/1.85em SnowText,'Noto Sans KR',sans-serif;color:#3c2e3a;text-align:left;box-sizing:border-box;display:block;word-break:keep-all;cursor:pointer;-webkit-user-select:none;user-select:none}
#wqPaper .wqpp.wqletter{font-size:16px;line-height:1.7em;background-image:repeating-linear-gradient(transparent 0 1.7em,#eadfcb 1.7em calc(1.7em + 3px))}#wqPaper .wqpp.wqletter .wqln{min-height:1.7em}
#wqPaper .wqpp.wqnote{background-color:#fff6d8}#wqPaper .wqln{white-space:pre-wrap;min-height:1.85em}#wqPaper .wqln.wqb{font-weight:700;font-size:1.12em;color:#5a2418}#wqPaper .wqln.wqr{text-align:right}

#wqPaper .wqhint{display:block;position:sticky;bottom:-1.8em;text-align:right;margin-top:.3em;font:700 13px SnowText,sans-serif;color:#a0784e}
#wqAnim{position:fixed;inset:0;z-index:9994;background:#0c0814;display:none;align-items:center;justify-content:center;flex-direction:column}#wqAnim.on{display:flex}
#wqAnim canvas{width:min(100vw,calc(100vh*390/454));height:auto;aspect-ratio:390/454;image-rendering:pixelated;max-height:100vh}
#wqAnim .sk{position:absolute;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));font:700 13px "SnowText","Noto Sans KR",sans-serif;color:#8a3a1a;background:rgba(255,248,230,.95);border:2px solid #c88a4a;border-radius:999px;padding:8px 14px;box-shadow:0 3px 0 #8a5a30,0 2px 10px rgba(0,0,0,.35);cursor:pointer;touch-action:manipulation}#wqAnim .sk:active{transform:translateY(2px);box-shadow:0 1px 0 #8a5a30}
#wqAnim .cd{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(82vw,330px);background:#fffaf0;border:3px solid #733d2f;border-radius:14px;padding:18px 16px 14px;text-align:center;color:#4a3040;display:none;font-family:"Noto Sans KR",sans-serif;box-shadow:0 10px 30px #0008}
#wqAnim .ln{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:28px/1.3 Jua,"SnowText",sans-serif;color:#fbf3e4;letter-spacing:.02em;text-shadow:0 2px 8px rgba(0,0,0,.6);opacity:0;pointer-events:none}#wqAnim .cd.on{display:block}#wqAnim .cd p{margin:0 0 6px;font-size:13px;opacity:.75}#wqAnim .cd h2{margin:4px 0 14px;font:22px/1.35 Jua,sans-serif;color:#733d2f}
#wqAnim .cd button{font:700 15px "Noto Sans KR",sans-serif;background:#b2452e;color:#fff;border:0;border-radius:10px;padding:10px 22px}`;
let ui=null;function UI(){if(ui)return ui;fonts();const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 const pw=document.createElement('div');pw.id='wqPaper';pw.innerHTML='<div class="wqpw"><div class="wqpp"></div><button class="wqx" type="button" aria-label="닫기">✕</button></div>';document.body.appendChild(pw);
 const an=document.createElement('div');an.id='wqAnim';an.innerHTML='<canvas width="390" height="454"></canvas><button class="sk" type="button">건너뛰기 ▶▶</button><div class="ln"></div><div class="cd"></div>';document.body.appendChild(an);
 return ui={pw,px:pw.querySelector('.wqx'),pp:pw.querySelector('.wqpp'),an,cv:an.querySelector('canvas'),sk:an.querySelector('.sk'),cd:an.querySelector('.cd')}}
function paper(lines,cls,done,slow){const U=UI(),pages=Array.isArray(lines[0])?lines:[lines];let pg=0,i,busyP,skip,hint,shut=false;const pp=U.pp;const fin=()=>{shut=true;skip=true;U.pw.classList.remove('on');pp.onclick=null;U.px.onclick=null;window.__talk=false;done&&done()};U.px.onclick=e=>{e.stopPropagation();fin()};pp.className='wqpp wq'+(cls||'');U.pw.classList.add('on');window.__talk=true;
 const page=()=>{pp.innerHTML='';i=0;busyP=true;skip=false;hint=document.createElement('span');hint.className='wqhint';pp.appendChild(hint);put()};
 const put=()=>{if(shut)return;const L0=pages[pg];if(i>=L0.length){busyP=false;hint.textContent=pg<pages.length-1?'다음 장 ▶':'';return}
  const L=L0[i++];if(L&&L.pause){setTimeout(put,skip?0:800);return}const d=document.createElement('div');d.className='wqln'+(cls==='note'?' wqtilt':'')+(L==='올해의 소원'?' wqb':'')+(/올림$/.test(L)?' wqr':'');pp.insertBefore(d,hint);const sc=()=>{pp.scrollTop=pp.scrollHeight};sc();
  if(skip){d.textContent=L;setTimeout(put,0);return}
  let k=0;const h=setInterval(()=>{if(skip){clearInterval(h);d.textContent=L;put();return}k++;d.textContent=L.slice(0,k);sc();if(k>=L.length){clearInterval(h);setTimeout(put,slow?420:160)}},slow?70:40)};
 pp.onclick=()=>{if(busyP){skip=true;return}if(pg<pages.length-1){pg++;page();return}fin()};page()}
const NOTE=['올해의 소원','엄마 아빠가 아프지 않았으면 좋겠어요.','제가 멀리 있어도','걱정하지 않았으면 좋겠어요.','저는 여기서 잘 지내고 있으니까요!','','— 연 가게 강아지 올림'];
const LETTER=[['우리 강아지 보아라.','떡은 물에 좀 불려 놓고 끓여.','그래야 안 딱딱하다.','참기름은 많이 넣지 말고.','파는 마지막에 넣는 거 알지?'],
 ['너 좋아하는 떡 많이 썰어 넣었으니','끼니 거르지 말고 잘 챙겨라.','',{pause:1},'추운데 창문 열어 놓고 자지 말고','이불은 꼭 덮고.',{pause:1},'','새해 복 많이 받아, 우리 강아지.','엄마가 사랑한다.']];

/* ---------- 행낭 아이템 ---------- */
const icon=(e,bg)=>{const c=document.createElement('canvas');c.width=c.height=48;const q=c.getContext('2d');q.fillStyle=bg;q.beginPath();q.arc(24,24,22,0,7);q.fill();q.font='28px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(e,24,26);return c.toDataURL()};
try{const CAT=window.__CAT;if(CAT&&!CAT.some(c=>c.id==='wg_note')){
 CAT.push({id:'wg_note',nm:'소원 쪽지',d:'할매가 건네준 연 가게 강아지의 소원 쪽지. 자기 얘기는 하나도 없어요.',cat:'deco',icon:icon('📜','#fff1cf'),price:0,own:0});
 CAT.push({id:'wg_bundle',nm:'멀리서 온 보따리',d:'까치들이 먼 데서 물어 온 보따리. 열어 보면 안 된대요!',cat:'deco',icon:icon('🎁','#ffe2d6'),price:0,own:0});
 CAT.push({id:'wg_recipe',nm:'엄마의 떡국 비결',d:'물에 불리고, 참기름은 조금, 파는 마지막에.',cat:'deco',icon:icon('🍲','#fbe7c6'),price:0,own:0})}}catch(e){}

/* ---------- 할매 ---------- */
/* 첫 만남 대화 동안 화면을 할매 쪽으로 확대(배경보다 할매가 먼저 보이게) */
let gzRaf=0,gzOn=false;
function gmZoom(on){if(on===gzOn)return;gzOn=on;cancelAnimationFrame(gzRaf);
 /* 화면이 어두워진 사이에 바로 바꿈(확대 움직임 없이 처음부터 확대 장면) */
 const set=()=>{if(on){window.__camZ=1.75;window.__camF={x:GX,y:GY-6,w:.6}}else{window.__camZ=1;window.__camF=null}};
 if(on){set();const w=()=>{if(!gzOn)return;const busyUI=document.querySelector('#npct.on')||UI().pw.classList.contains('on');w.n=busyUI?0:(w.n||0)+1;if(w.n>=6)return gmZoom(false);setTimeout(w,250)};setTimeout(w,1200)}
 else fadeThen(set)}
function gmTalk(){const s=W().st,h=W2().st;if(s<1)return;if(q3On()||(s===1&&W().iv&&W3().st>=5&&h===0))return gm3Talk();if(s===1&&W().iv&&(h<7||!W().k))return gm2Talk();
 if(s===1){window.__kkOn=true;
  if(!W().iv)gmZoom(true);
  const secret=()=>({say:['사실 소원은 내가\n들어줬어. 300년 동안.','근데 요즘 다리가 느려서...\n배달이 밀렸구먼.','이 늙은이 좀\n도와주겠나?'],ch:[{t:'제가 도와드릴게요!',go:()=>({say:['호호, 고맙구먼.','그럼 쪽지를\n하나씩 보자꾸나.'],end:()=>setTimeout(()=>paper(NOTE3,'note',()=>npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['어이구, 훈장님 쪽지구먼.','바람에 화보집이\n날아가 버렸단다.','찢어진 장이 마을 길가에\n흩어졌을 게다.','모두 여섯 장이란다.\n하나씩 주워다 주렴. 호호.'],end:()=>{
     gmZoom(false);setW({st:1,iv:1});setW3({st:1});addItem('wg_note3');give({},['📜 훈장님의 쪽지']);window.__kkOn=false;nav(null);tq('📸 심부름: 찢어진 화보 찾기');kkAway()}}})),250)})}]});
  const dogNoteX=()=>setTimeout(()=>paper(NOTE,'note',()=>{
    npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['...이 녀석 쪽지는\n자기 얘기가 하나도 없구먼.','연 가게 강아지 녀석이란다.','엽전 줄 테니 강아지네\n연 가게에 가 보렴.','연을 하나 사서\n높이 날려 보고,','날리고 나면 다시\n이리 돌아오렴. 호호.','길이 헷갈리면\n지도를 열어 보렴.'],end:()=>{
     setW({st:2});addItem('wg_note');give({c:90},['🪙 엽전 90냥','📜 소원 쪽지']);window.__kkOn=false;nav(DOGN);tq('📜 심부름: 연 가게에서 가오리연 사기')}}})}),250);
  if(W().iv)return npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['어이구, 왔구먼. 호호.','새 쪽지가 왔단다.\n아직 안 펼쳐 봤어.','자, 다 같이 펼쳐 보자꾸나.'],end:dogNoteX}});
  npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['어이구, 왔구먼.\n까치야, 수고했다. 호호.','젊은이, 이 늙은이 좀\n도와주겠나?','소원나무에 소원이\n너무 많이 걸려서 말이야.','...나무가 다 못 들어줘.'],
   onPage:i=>{if(i===2)pan(-200);else if(i===3)pan(0)},
   ch:[{t:'나무가 소원을 들어주는 거 아니었어요?',go:()=>({say:['쉿! 목소리 낮추렴.','...누가 들으면 큰일 나.'],onPage:i=>{if(i===0){gmHide=NOW()+2600;portNow('gmh');setTimeout(()=>{if(document.querySelector('#npct.on'))portNow('gm')},2600)}},ch:[{t:'(조용히 고개를 끄덕인다)',go:secret}]})},
       {t:'왜 연못에서 기다리셨어요?',go:()=>({say:['소원나무 앞은\n보는 눈이 많아서 말이야.','비밀 얘기는 조용한 데서\n하는 거란다. 호호.'],ch:[{t:'비밀이요?',go:secret}]})}]}});
  return}
 const T=(say,end)=>npcTalk({name:'소원 할매',port:'wq_gm',start:{say,end}});
 if(s===2)return T(has('gaori')?['연이 있구먼!\n이제 높이 날려 보렴. 호호.']:['강아지네 연 가게에 가서\n가오리연을 사 보렴.','높이 날리고 나서\n다시 이리 오렴. 호호.'],()=>nav(has('gaori')?{x:KSX,y:KSY,n:'광장'}:DOGN));
 if(s===3)return T(['연날리기 마을 광장이\n바람이 좋단다. 호호.'],()=>nav({x:KSX,y:KSY,n:'광장'}));
 if(s===4)return T(['연 잘 날렸구먼. 호호.','까치는 먼 길 떠났단다.\n금방 올 게다.','그런데 그 녀석, 바쁘다고\n끼니를 자주 거른다더라.','따뜻한 떡국 한 그릇\n사다 주겠니?','시장 호랑이네 떡국이\n맛있단다. 엽전은 여기. 호호.'],()=>{setW({st:5});give({c:60},['🪙 엽전 60냥']);nav(TIGN);tq('🍲 심부름: 떡국 사서 강아지에게')});
 if(s===5)return T(has('soup')?['떡국 샀구먼.\n식기 전에 갖다주렴. 호호.']:['시장 호랑이네서\n떡국 한 그릇 사 오렴.'],()=>nav(has('soup')?DOGN:TIGN));
 if(s===6){window.__kkOn=true;return npcTalk({name:'까치',port:'wq_kk',start:{say:['까악! 다녀왔어!\n먼 데서 이거 물어 왔지!'],ch:[{t:'이게 뭐야?',go:()=>({say:['떡국까지 챙겨 줬구먼. 호호.','멀리서 온 보따리란다.\n까치들이 고생 좀 했지.','이건 그 녀석한테 전해 주렴.\n열어 보면 안 된다?'],onPage:i=>{if(i===0){document.querySelector('#npct .nn').textContent='소원 할매';portNow('gm')}},end:()=>{setW({st:7});addItem('wg_bundle');give({},['🎁 멀리서 온 보따리']);window.__kkOn=false;nav(DOGN);tq('🎁 심부름: 강아지 사장님께 보따리 전하기')}})}]}})}
 if(s===7)return T(['그 보따리는\n강아지 녀석한테 주렴.','열어 보면 안 된다? 호호.'],()=>nav(DOGN));
 return T(['강아지 녀석, 엄마 떡국 맛을\n찾았다더구먼. 호호.',restDay()?'다음 쪽지는\n내일 펼쳐 보자꾸나.':'오늘도 쪽지가 한가득이구먼.\n다음 쪽지는 또 보자꾸나.'])}

/* ---------- 연날리기 ---------- */
function kiteScene(){busy=true;window.__talk=true;window.__kkOn=true;nav(null);kiteS={t0:NOW(),x:p.x,y:p.y};p.dir=1}
function kiteTalk(){window.__talk=false;npcTalk({name:'까치',port:'wq_kk',start:{say:['까악! 연 높이 떴다!','나 먼 데 좀\n갔다 올게!','너는 할머니한테\n잠깐 가 봐! 까악!'],end:()=>{window.__talk=true;K.mode='away';K.t0=NOW();K.sx=K.x;K.sy=K.y;K.sa=K.alt;
  K.cb=()=>{if(!kiteS)return;kiteS.down=NOW();kiteS.cb=()=>{busy=false;window.__talk=false;window.__kkOn=false;setW({st:4});nav(GMN);tq('🐢 할매에게 가 보자')}}}}})}

/* ---------- 강아지 사장님(연 가게) 대화에 선택지 끼우기 ---------- */
window.__wqCh=a=>{if(a==='말')return horseCh();if(a==='호랑이')return tigerCh();if(a!=='연가게')return[];const s=W().st;
 if(s===2&&!has('gaori'))return [{t:'🪁 가오리연 주세요 (엽전 90)',go:()=>{if(coins<90)return {say:['엽전이 조금 모자라네~\n가오리연은 90냥이야. 멍!']};setCoins(coins-90);addItem('gaori');setW({st:3});
  return {say:['연날리기 좋은 날이지!','오늘 바람 딱 좋아.\n광장에서 높이 날려 봐! 멍!'],end:()=>{give({},['🪁 가오리연 1개']);busy=true;window.__talk=true;
   /* 사자마자 광장으로 옮겨 연 날리는 장면을 바로 보여 줌(까치가 돌며 까악) */setTimeout(()=>fadeThen(()=>{p.x=KSX;p.y=KSY;busy=false;kiteScene()}),1200)}}}}];
 if(s===2&&has('gaori'))return [{t:'🪁 연 날리러 갈게요',go:()=>{setW({st:3});return {say:['오늘 바람 딱 좋아.\n광장에서 높이 날려 봐! 멍!'],end:()=>nav({x:KSX,y:KSY,n:'광장'})}}}];
 if(s===5&&has('soup'))return [{t:'🍲 떡국 드리기',go:()=>({say:['어? 나 주는 거야?','...사실 오늘 아무것도\n못 먹었어. 헤헤.','잘 먹을게! 멍!','(후루룩)\n...음! 맛있다!','나 사실\n떡국 엄청 좋아하거든.','그중에서도 우리 엄마 떡국이\n진짜 최고였어.','근데 이상하게, 내가 끓이면\n그 맛이 안 나더라.','헤헤, 멍!'],
  onPage:i=>{if(i===0){lose('soup');setW({st:6});hudUp()}},end:()=>{tq('🍲 떡국을 전했어요. 할매에게 돌아가자');nav(GMN)}})}];
 if(s===7&&has('wg_bundle'))return [{t:'🎁 보따리 전하기',go:finale}];
 if(s>=8)return [{t:'🍲 떡국은 잘 끓였어?',go:()=>({say:['물에 불려 놨어.\n엄마가 그러라고 해서.','파는 마지막에. 헤헤, 멍!'],ch:[{t:'맛있겠다!',go:()=>null}]})}];
 return []};

/* ---------- 마지막: 보따리 → 편지 → 떡국 끓이는 장면 ---------- */
const WARM=new Audio(WARM_SRC);WARM.loop=true;WARM.volume=0;
function fadeA(a,to,ms,done){const fr=a.volume,t0=NOW();const f=()=>{const u=Math.min(1,(NOW()-t0)/ms);a.volume=Math.max(0,Math.min(1,fr+(to-fr)*(to<fr?1-(1-u)*(1-u):u*u)));if(u<1)setTimeout(f,40);else done&&done()};f()}
try{const _bg=bgmGo;bgmGo=function(){if(window.__wqMusic){if(BGMON&&WARM.paused)WARM.play().catch(()=>{});return}_bg()}}catch(e){}
document.addEventListener('visibilitychange',()=>{if(!window.__wqMusic)return;if(document.hidden)WARM.pause();else if(BGMON)WARM.play().catch(()=>{})});
setInterval(()=>{if(window.__wqMusic&&!BGMON&&!WARM.paused)WARM.pause();if(window.__wqMusic&&!BGM.paused)BGM.pause()},500);
function warmOn(){window.__wqMusic=1;fadeA(BGM,0,2400,()=>BGM.pause());setTimeout(()=>{if(!window.__wqMusic||!BGMON)return;WARM.currentTime=0;WARM.volume=0;WARM.play().catch(()=>{});fadeA(WARM,.35,3200)},1700)}
function warmOff(){window.__wqMusic=0;fadeA(WARM,0,2600,()=>WARM.pause());setTimeout(()=>{if(window.__wqMusic||!BGMON)return;BGM.volume=0;BGM.play().catch(()=>{});fadeA(BGM,.35,3200)},1800)}
function finale(){warmOn();
 return {say:['이게 뭐야? ...보따리?','어? 이거 우리 집에서\n쓰는 참기름 병인데?','이 떡도...\n엄마가 썰어 준 것 같아.','편지도 있네.'],end:()=>setTimeout(()=>paper(LETTER,'letter',()=>{
   window.__wqTearOn=1;npcTalk({name:'강아지 사장님',port:'dog',start:{say:['……'],end:()=>{window.__wqTearOn=0;fadeThen(()=>playAnim(done))}}})},true),200)};
 function done(){lose('wg_bundle');lose('wg_note');addItem('wg_recipe');setW({st:8,dt:TODAY()});give({c:200,f:3},['🪙 엽전 200냥','❄ 눈송이 3개','🍲 엄마의 떡국 비결']);warmOff();nav(null)}}

/* 떡국 끓이는 장면(대사 없이 짧게). 그림은 전부 정수 배율 픽셀: 늘리거나 돌리지 않음 */
let animRun=false;
function playAnim(cb){const U=UI();if(animRun)return;{const e=document.querySelector('#wqAnim .ln');if(e)e.style.opacity=0}animRun=true;window.__talk=true;const CV=U.cv;
 const vr=innerHeight/innerWidth,VHH=Math.max(454,Math.round(390*vr/3)*3),VY0=Math.round((VHH-454)*.5/3)*3,VEB=VHH-454-VY0;
 CV.height=VHH;if(VHH>454)CV.style.cssText='width:100vw;height:auto;aspect-ratio:390/'+VHH+';max-height:none';
 const g=CV.getContext('2d');g.imageSmoothingEnabled=false;
 const ZLk=window.__ZL&&window.__ZL.kite;
/*@ANIM@*/
 VD=ZLk&&ZLk.L&&ZLk.L.v_dog;let anim={t0:NOW(),fin:0,done:()=>end()};let stop=false;
 const fr=()=>{if(stop)return;try{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,390,VHH);g.setTransform(1,0,0,1,0,VY0);drawAnim(NOW())}catch(e){console.error(e);end();return}requestAnimationFrame(fr)};
 U.an.classList.add('on');U.cd.classList.remove('on');U.sk.style.display='';U.sk.onclick=()=>end();requestAnimationFrame(fr);
 function end(){if(stop)return;stop=true;U.sk.style.display='none';
  {const e=document.querySelector('#wqAnim .ln');if(e)e.style.opacity=0}U.cd.innerHTML='<p>📜 쪽지 3장 완료</p><h2>엄마의 떡국 비결</h2><p>소원 쪽지 모두 완료!</p><button type="button">확인</button>';U.cd.classList.add('on');
  U.cd.querySelector('button').onclick=()=>{U.an.classList.remove('on');U.cd.classList.remove('on');CV.height=454;CV.style.cssText='';animRun=false;window.__talk=false;cb&&cb()}}}

/* ===== 두 번째 쪽지: 장터 말 사장님 (sv_wg2.st) =====
   1 할매 만나기  2 말 사장님 찾아가기  3 가게 봐 주기(손님 3)  4 연못가로 데리러  5 할매에게(까치가 타임캡슐)  6 보따리 전하기 → 편지 → 언덕 장면  7 끝 */
const HSX=1140,HSY=574,HSN={x:1140,y:606,n:'말 사장님 가게'};
const PDX=845,PDY=150,PDN={x:PDX,y:PDY+18,n:'소원나무 옆 언덕'};// 눈꽃당 지붕 뒤 전망 자리
const NOTE3=['올해의 소원','사실 이건 비밀인데요,','제 보물 1호가 없어져서','찾고 있어요.','제 화보집을 다시 돌려주세요.','','— 기니 훈장 올림'];
function gm3Talk(){const t=W3().st,T=(say,end)=>npcTalk({name:'소원 할매',port:'wq_gm',start:{say,end}});
 if(t===1){const n=GPB().onMap(),m=GPB().MAPN;return T(n>=m?['다 모았구먼?','...어째 한 장이\n모자란 것 같구나.']:['찢어진 화보는\n마을 길가에 있을 게다.','반짝이는 종이를\n잘 찾아보렴. 호호.'])}
 if(t===2)return T(['떡국집 용이 갖고 있다고?','떡국 끓이는 데로\n가 보렴. 호호.'],()=>nav(DRN));
 if(t===3)return T(['어이구, 다 찾았구먼. 호호.','어디, 할미도\n같이 좀 보자꾸나.'],()=>setTimeout(()=>GPB().open(0,{cm:GCM,done:gm3After}),250));
 if(t===4)return T(['화보집이랑 보따리는\n훈장님께 갖다드리렴.'],()=>nav(HUN));
 return T(['훈장님이 아주\n기뻐하시더구먼. 호호.',W3().dt===TODAY()?'다음 쪽지는\n내일 펼쳐 보자꾸나.':'다음 쪽지는\n또 보자꾸나.'])}
/* 할매랑 같이 화보집 구경(쪽 순서: 표지·효능·까꿍·눈빛·뜨개·뒤표지·다음 호 예고) → 까치가 대신 배달 → 끝 카드 */
const GCM=['어이구, 훈장님 젊을 적\n표지 모델이었지. 호호.','기니의 효능이라...\n할미도 처음 보는구먼.','까꿍! 이때도\n장난꾸러기였구먼.','이 눈빛 좀 보렴.\n마을 처녀들이 줄을 섰지.','뜨개질도 잘했단다.\n할미 목도리도 떠 줬지.','먹는 건 그때나 지금이나\n똑같구먼. 호호.','다음 호 예고...?\n이 아가씨는 누굴까. 호호.'];
function gm3After(){if(W3().st!==3)return;npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['호호, 그 시절\n훈장님 참 고왔지.','이제 훈장님께\n돌려드려야 하는데...'],end:()=>setTimeout(()=>{window.__kkOn=true;
  npcTalk({name:'까치',port:'wq_kk',start:{say:['깍깍! 그건\n내가 갖다줄게!','훈장님 댁은\n내가 잘 알지! 깍!'],end:()=>{window.__kkOn=false;setW3({st:5,dt:TODAY(),paid:0});nav(null);
   K.mode='away';K.t0=NOW();K.sx=K.x||GX+2;K.sy=K.y||GY+1;K.sa=K.alt||35;K.cb=null;setTimeout(()=>endCard('📜 쪽지 1장 완료','훈장님의 리즈 시절','다음 쪽지는 내일, 할매에게!',gm3Pay),1600)}}})},250)}})}
/* 사례는 끝 카드 확인 때 줌. 카드 보다가 새로고침해도 다음 접속 때 받게(paid:0 → 1) */
function gm3Pay(){if(W3().paid!==0)return;setW3({paid:1});give({c:200},['🪙 엽전 200냥','💌 훈장님의 고맙다는 쪽지'])}
/* 다른 쪽지처럼 끝 카드만 띄움(장면 없이, 뒤가 살짝 비침) */
function endCard(a,h,b,cb){const U=UI();window.__talk=true;U.an.classList.add('on');U.an.style.background='rgba(12,8,20,.72)';U.cv.style.display='none';U.sk.style.display='none';
 U.cd.innerHTML='<p>'+a+'</p><h2>'+h+'</h2><p>'+b+'</p><button type="button">확인</button>';U.cd.classList.add('on');
 U.cd.querySelector('button').onclick=()=>{U.an.classList.remove('on');U.cd.classList.remove('on');U.an.style.background='';U.cv.style.display='';U.sk.style.display='';window.__talk=false;cb&&cb()}}
/* 호랑이네: 떡국 심부름 중이면 가게 화면을 안 거치고 바로 살 수 있게(가게 목록에서 찾기 어려움) */
function tigerCh(){if(W().st!==5||has('soup'))return[];return [{t:'🍲 떡국 한 그릇 주세요',go:()=>{if(coins<60)return {say:['어흥, 엽전이 모자라네!\n떡국은 60냥이야.']};setCoins(coins-60);addItem('soup');
  return {say:['어흥! 갓 끓인 떡국이야.\n식기 전에 갖다줘!'],end:()=>{give({},['🍲 떡국 (-60냥)']);nav(DOGN);tq('🍲 심부름: 강아지에게 떡국 주기')}}}}]}
function dragonTalk(){npcTalk({name:'떡국집 용',port:'tdragon',start:{say:['어이쿠, 손님!\n떡국 냄새 맡고 왔나?'],ch:[...dragonCh(),{t:'아니에요~',go:()=>null}]}})}
function dragonCh(){if(W3().st!==2)return[];return [{t:'📸 혹시 사진 한 장 못 봤어요?',go:()=>({say:['사진? 아, 이거?','떡국 끓이는데 바람에\n날아왔더라고.','냄비 받침으로\n딱이던데... 가져가!'],end:()=>{GPB().add(6);setW3({st:3});give({},['📸 화보집 마지막 장 (7/7)']);nav(GMN);tq('🐢 심부름: 할매에게 가져가기')}})}]}
function hunTalk(){const t=W3().st;if(t!==4||!has('wg_bundle3'))return false;
 npcTalk({name:'기니 훈장님',port:'gp',start:{say:['어머나, 그건...!','내 화보집!\n어디서 찾았는가?'],ch:[{t:'마을 곳곳에 흩어져 있었어요',go:()=>({say:['...설마 다 본 건\n아니겠지?','흠흠! 본 거\n다 알고 있다네.','...그래도 고맙네.\n내 보물 1호라네.','이 보따리는... 할매가?\n새 앨범이구먼. 호호.','이건 사례라네. 받게나.'],end:()=>{setW3({st:5});delete inv.wg_bundle3;LS('sv_inv',inv);give({c:200},['🪙 엽전 200냥','📸 훈장님 화보집 완성']);nav(null);tq('📜 쪽지 1장 완료!')}})}]}});return true}
(function w(){if(!window.tgUI)return setTimeout(w,500);if(window.tgUI.__wq)return;const t0=window.tgUI;window.tgUI=function(){if(hunTalk())return;return t0.apply(this,arguments)};window.tgUI.__wq=1})();
const NOTE2=['올해의 소원','딱 하루만, 아무도 저를 안 찾았으면.','전화도, 손님도, 장부도 없이.','...아니에요. 그냥 해 본 소리예요.','','— 장터 말 올림'];
const LETTER2=[['어른이 된 나에게.','안녕? 나는 열 살의 너야.','오늘 운동회에서 달리기 3등 했어.','1등은 못 했지만','바람 가르는 게 엄청 신났어.'],
 ['선생님이 그러는데','어른이 되면 엄청 바빠진대.','그래도 가끔은','학교 뒤 언덕까지 달려 줘.',{pause:1},'1등 안 해도 되고,','하루쯤 쉬어도 돼.',{pause:1},'','어른이 된 너도','나는 되게 좋아할 거야.','— 열 살의 내가']];
/* 시작 화면 묶음 그림(동물 걷기·서기)에서 바로 꺼내 씀: 새 이미지 없음 */
const IMAP=k=>window.__INTRO_MAP&&window.__INTRO_MAP[k];
function ispr(c,k,sx,sy,dx,dy,s){const m=IMAP(k),im=window.__svIntroImg;if(!m||!im||!im.complete)return;c.drawImage(im,m[0]+sx,m[1]+sy,32,32,Math.round(dx),Math.round(dy),32*s,32*s)}
{const p0=window.__wqPort;window.__wqPort=(c,k)=>{if(k==='ch'){const q=c.getContext('2d');q.imageSmoothingEnabled=false;ispr(q,'i_chicken',0,0,0,3,1.5)}else p0(c,k)}}
/* 말 사장님이 자리를 비우면 가게 그림에서 빼 둠(대화 초상화는 원래 그림으로) */
let HB0=null;const BL2=document.createElement('canvas');BL2.width=BL2.height=1;

function horseAway(on){const Z=window.__ZL&&window.__ZL.market;if(!Z)return;const L=Z.L;if(on&&!HB0){HB0=L.v_horse;L.v_horse=BL2}else if(!on&&HB0){L.v_horse=HB0;HB0=null}
 /* 연못에서 눈썰매 타던 말도 그동안은 빼 둠(말 사장님이 둘로 보이지 않게) */
 window.__wqNoSledH=!!on}
function talkH(o){const Z=window.__ZL&&window.__ZL.market,L=Z&&Z.L,cur=L&&L.v_horse;if(HB0&&L)L.v_horse=HB0;const r=npcTalk(o);if(L)L.v_horse=cur;return r}
function kkAway(){if(K.mode!=='head'||petWant())return;K.mode='away';K.t0=NOW();K.sx=GX+2;K.sy=GY+1;K.sa=35;K.cb=null}
try{const CAT=window.__CAT;if(CAT&&!CAT.some(c=>c.id==='wg_note2')){
 CAT.push({id:'wg_note2',nm:'말 사장님의 쪽지',d:'딱 하루만, 아무도 안 찾았으면.',cat:'deco',icon:icon('📜','#fff1cf'),price:0,own:0});
 CAT.push({id:'wg_note3',nm:'훈장님의 쪽지',d:'제 화보집을 다시 돌려주세요.',cat:'deco',icon:icon('📜','#fff1cf'),price:0,own:0});
 CAT.push({id:'wg_bundle3',nm:'훈장님 보따리',d:'할매가 챙겨 준 훈장님 보따리. 열어 보면 안 된대요!',cat:'deco',icon:icon('🎁','#ffe4ec'),price:0,own:0});
 CAT.push({id:'wg_capsule',nm:'양철 타임캡슐',d:'고향 학교 운동장에 묻혀 있던 양철통. 열어 보면 안 된대요!',cat:'deco',icon:icon('🥫','#e4e8f2'),price:0,own:0});
 CAT.push({id:'wg_medal',nm:'「오늘도 버틴 상」',d:'할매가 손수 만든 메달.',cat:'deco',icon:icon('🏅','#fff0c8'),price:0,own:0})}}catch(e){}

/* 눈꽃당 뒤 언덕에 혼자 앉은 말 사장님(뒷모습) */
{const d0=window.__wqDraw;window.__wqDraw=function(E,t,vis){d0(E,t,vis);if(W2().st===4&&vis(PDX-30,PDY-40,PDX+30,PDY+10))E.push({sy:PDY,d:()=>{const g0=g;g0.fillStyle='rgba(40,30,60,.22)';g0.beginPath();g0.ellipse(PDX,PDY,11,3.2,0,0,7);g0.fill();ispr(g0,'i_horse',32,0,PDX-16,PDY-31,1)}})}}

function gm2Talk(){const h=W2().st;const T=(say,end)=>npcTalk({name:'소원 할매',port:'wq_gm',start:{say,end}});
 if(h===1)return npcTalk({name:'소원 할매',port:'wq_gm',start:{say:['어이구, 왔구먼. 호호.','새 쪽지가 왔단다.\n아직 안 펼쳐 봤어.','자, 다 같이 펼쳐 보자꾸나.'],end:()=>setTimeout(()=>paper(NOTE2,'note',()=>
  T(['이 녀석은 쉬는 법을\n잊어버렸구먼.','장터 말 사장 말이다.','하루만 쉬게 해 주렴. 호호.'],()=>{setW2({st:2});addItem('wg_note2');give({},['📜 말 사장님의 쪽지']);window.__kkOn=false;nav(HSN);tq('🐴 심부름: 장터 말 사장님 찾아가기');kkAway()})),250)}});
 if(h>=2&&h<=4)return T(h===4?['말 사장 녀석,\n소원나무 옆 언덕에 있을 게다.']:['장터 말 사장한테\n가 보렴. 호호.'],()=>nav(h===4?PDN:HSN));
 if(h===5){window.__kkOn=true;return npcTalk({name:'까치',port:'wq_kk',start:{say:['까악! 다녀왔어!\n이번엔 땅 파느라 혼났어!'],ch:[{t:'이게 뭐야?',go:()=>({say:['고향 학교 운동장에\n묻혀 있던 거란다.','열어 보면 안 된다? 호호.','아, 이것도 같이 주렴.','내가 만든 메달이란다.\n「오늘도 버틴 상」.'],
  onPage:i=>{if(i===0){document.querySelector('#npct .nn').textContent='소원 할매';portNow('gm')}},end:()=>{setW2({st:6});addItem('wg_capsule');addItem('wg_medal');give({},['🥫 양철 타임캡슐','🏅 「오늘도 버틴 상」']);window.__kkOn=false;nav(HSN);tq('🎁 심부름: 말 사장님께 보따리 전하기')}})}]}})}
 if(h===6)return T(['말 사장한테\n전해 주렴. 호호.'],()=>nav(HSN));
 return T(['말 사장 녀석,\n수요일엔 쉰다더구먼. 호호.',restDay()?'다음 쪽지는\n내일 펼쳐 보자꾸나.':'오늘도 쪽지가 한가득이구먼.\n다음 쪽지는 또 보자꾸나.'])}

function horseCh(){const h=W2().st;
 if(h===2)return [{t:'🐢 할매가 보내서 왔어요',go:()=>({say:['어서 오렴... 아, 미안.\n숫자가 안 맞아서.','남들 상 주는 일만\n이십 년이야.','쉬라고? 내가 빠지면\n가게는 누가 보고.'],
  ch:[{t:'제가 가게 봐 드릴게요!',go:()=>({say:['...그럼 딱 한 시간만.','서류 정리 좀 부탁하마.\n서랍이 엉망이라.'],end:()=>{setW2({st:3});horseAway(true);nav(null);setTimeout(mindShop,700)}})},{t:'다음에 올게요',go:()=>null}]})}];
 if(h===6&&has('wg_capsule'))return [{t:'🎁 보따리 전하기',go:finale2}];
 if(h>=7)return [{t:'🏅 메달 잘 걸고 계세요?',go:()=>({say:['수요일엔 쉬기로 했다.','쉬니까 숫자가\n더 잘 맞더라. 허허.'],ch:[{t:'잘하셨어요!',go:()=>null}]})}];
 return []}
/* 가게 봐 주기 → 서류 정리(물 정렬 퍼즐처럼): 서랍마다 4칸, 맨 위 같은 색끼리만 옮길 수 있음. 서랍마다 한 색으로 꽉 차면 끝 */
const DOC=[['#d9533c','#a83a2a','영수증'],['#5b86c8','#3f62a0','계약서'],['#f0c040','#c09020','장부'],['#6aa84f','#477a34','메모']],CAP=4,ND=6;
let SG=null;
function mindShop(){if(W2().st!==3)return;const U=UI();window.__talk=true;
 if(!SG){const css=document.createElement('style');css.textContent=`#wqSort{position:fixed;inset:0;z-index:9993;background:rgba(30,22,52,.72);display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;font-family:"SnowText","Noto Sans KR",sans-serif}
#wqSort.on{display:flex}#wqSort .hd{color:#fff8e8;font:700 16px "SnowText","Noto Sans KR",sans-serif;text-align:center;line-height:1.4}#wqSort .hd small{display:block;font-weight:400;font-size:12px;opacity:.75}
#wqSort canvas{width:min(92vw,360px);height:auto;aspect-ratio:360/440;image-rendering:pixelated;touch-action:manipulation}
#wqSort .bt{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}#wqSort .t{display:none}#wqSort.tut .t{display:inline-block}#wqSort.tut .g{display:none}#wqSort .bt button{font:700 13px "SnowText","Noto Sans KR",sans-serif;background:#fffaf0;color:#733d2f;border:2px solid #733d2f;border-radius:10px;padding:7px 14px}`;document.head.appendChild(css);
  const d=document.createElement('div');d.id='wqSort';d.innerHTML='<div class="hd">서류 정리<small>같은 색 서류끼리 한 서랍에 모아 주세요</small></div><canvas width="360" height="440"></canvas><div class="bt"><button data-k="u" class="g">↩ 무르기</button><button data-k="r" class="g">🔀 다시 섞기</button><button data-k="h" class="g">❓ 설명 보기</button><button data-k="x" class="g">나중에</button><button data-k="s" class="t">▶ 시작하기</button></div>';document.body.appendChild(d);
  SG={d,cv:d.querySelector('canvas'),st:null,sel:-1,hist:[],lift:0};SG.cv.addEventListener('click',sgTap);d.querySelector('.bt').addEventListener('click',e=>{const k=e.target.dataset.k;if(k==='u'&&SG.hist.length){SG.st=SG.hist.pop();SG.sel=-1;sgDraw()}else if(k==='r')sgNew();else if(k==='h')sgTut();else if(k==='s'){sgTutEnd();sgNew()}else if(k==='x')sgClose(false)})}
 SG.d.classList.add('on');if(!SG.seen){SG.seen=1;sgTut()}else sgNew()}
// 튜토리얼: 서랍 3칸으로 세 번 자동 시범
const TUT=[[0,2,'맨 위 서류를 눌러 고른 뒤\n옮길 서랍을 눌러요'],[1,0,'같은 색 위나 빈 서랍에만\n놓을 수 있어요'],[2,1,'한 서랍에 같은 색 4장!\n모든 서랍을 이렇게 맞추면 끝']];
function sgTutEnd(){SG.tut=null;clearTimeout(SG.tt);SG.d.classList.remove('tut')}
function sgTut(){clearTimeout(SG.tt);SG.d.classList.add('tut');SG.done=0;SG.hist=[];SG.sel=-1;SG.st=[[0,0,0,1],[1,1,1,0],[]];
 SG.tut={n:0,hand:-1,msg:'서류 정리,\n이렇게 해요!'};sgDraw();
 const W=(ms,f)=>{SG.tt=setTimeout(()=>{if(SG.tut){f();sgDraw()}},ms)};
 const step=n=>{if(n>=TUT.length){SG.tut.hand=-1;SG.tut.msg='이제 직접 해 볼까요?\n▶ 시작하기를 눌러요';return}
  const [a,b,m]=TUT[n];SG.tut.n=n;SG.tut.msg=m;SG.tut.hand=a;
  W(1100,()=>{SG.sel=a;W(900,()=>{SG.tut.hand=b;W(800,()=>{const A=SG.st[a];SG.st[b].push(A.pop());SG.sel=-1;SG.tut.hand=-1;W(1500,()=>step(n+1))})})})};
 W(900,()=>step(0))}
function sgNew(){let a;do{a=[];DOC.forEach((_,i)=>{for(let k=0;k<CAP;k++)a.push(i)});for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}
  SG.st=[0,1,2,3].map(i=>a.slice(i*CAP,i*CAP+CAP)).concat([[],[]])}while(SG.st.some(c=>c.length===CAP&&c.every(x=>x===c[0])));SG.sel=-1;SG.hist=[];SG.done=0;sgDraw()}
const DX=i=>18+(i%3)*112,DY=i=>14+((i/3)|0)*212;
function sgTap(e){if(SG.done||SG.tut)return;const r=SG.cv.getBoundingClientRect(),x=(e.clientX-r.left)*360/r.width,y=(e.clientY-r.top)*440/r.height;
 let hit=-1;for(let i=0;i<ND;i++)if(x>=DX(i)&&x<DX(i)+100&&y>=DY(i)&&y<DY(i)+200)hit=i;if(hit<0){SG.sel=-1;sgDraw();return}
 const S=SG.st;if(SG.sel<0){if(S[hit].length){SG.sel=hit}sgDraw();return}
 if(hit===SG.sel){SG.sel=-1;sgDraw();return}
 const A=S[SG.sel],B=S[hit],top=A[A.length-1];
 if(B.length<CAP&&(!B.length||B[B.length-1]===top)){SG.hist.push(S.map(c=>c.slice()));B.push(A.pop());SG.sel=-1;sgDraw();
  if(S.every(c=>!c.length||(c.length===CAP&&c.every(v=>v===c[0])))){SG.done=1;sgDraw();try{chime()}catch(_){}setTimeout(()=>sgClose(true),900)}}
 else{SG.sel=S[hit].length?hit:-1;sgDraw()}}
function sgDraw(){const c=SG.cv.getContext('2d');{const w=SG.cv.getBoundingClientRect().width||360,k=Math.max(1,Math.ceil(w*(devicePixelRatio||1)/360));if(SG.cv.width!==360*k){SG.cv.width=360*k;SG.cv.height=440*k}c.setTransform(k,0,0,k,0,0)}c.imageSmoothingEnabled=false;const P=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};const OL='#3b2422';
 c.clearRect(0,0,360,440);
 SG.st.forEach((col,i)=>{const x=DX(i),y=DY(i),sel=SG.sel===i,full=col.length===CAP&&col.every(v=>v===col[0]);
  // 서랍장(나무)
  P(x,y,100,200,OL);P(x+3,y+3,94,194,full?'#c98a52':'#a8643c');P(x+3,y+3,94,3,'#e2ad6c');P(x+3,y+191,94,3,'#7a4630');
  P(x+8,y+12,84,170,OL);P(x+11,y+15,78,164,'#5e3626');P(x+11,y+15,78,4,'#4a2a1e');
  P(x+42,y+184,16,6,OL);P(x+44,y+185,12,3,'#e2b24a');// 손잡이
  if(sel){P(x-3,y-3,106,3,'#ffe48a');P(x-3,y+200,106,3,'#ffe48a');P(x-3,y,3,200,'#ffe48a');P(x+100,y,3,200,'#ffe48a')}
  // 서류(아래부터 쌓임)
  col.forEach((v,k)=>{const d=DOC[v],fy=y+142-k*38-(sel&&k===col.length-1?14:0);
   P(x+14,fy-6,24,8,OL);P(x+16,fy-4,20,6,d[0]);// 탭
   P(x+14,fy,72,34,OL);P(x+16,fy+2,68,30,d[0]);P(x+16,fy+2,68,3,'rgba(255,255,255,.35)');P(x+16,fy+28,68,4,d[1]);
   P(x+24,fy+11,44,8,'#fffaf0');P(x+26,fy+14,28,2,'#8a7a6a')});
  if(full){P(x+30,y+20,40,14,OL);P(x+32,y+22,36,10,'#fff6d8');c.fillStyle='#733d2f';c.font='700 9px "SnowText","Noto Sans KR",sans-serif';c.textAlign='center';c.fillText(DOC[col[0]][2],x+50,y+30)}});
 const T=SG.tut;if(T){if(T.hand>=0){const hx=DX(T.hand)+50,hy=DY(T.hand)+206;// 서랍 아래에서 위를 가리키는 화살표
   for(let r=0;r<12;r++){P(hx-r-1,hy+r,2*r+2,1,'#ffe48a')}P(hx-5,hy+12,10,16,'#ffe48a')}
  P(14,262,332,96,OL);P(17,265,326,90,'#fffaf0');c.fillStyle='#733d2f';c.textAlign='center';c.font='700 15px "SnowText","Noto Sans KR",sans-serif';
  T.msg.split('\n').forEach((l,i,a)=>c.fillText(l,180,316-(a.length-1)*12+i*24))}
 if(SG.done){c.fillStyle='rgba(30,22,52,.55)';c.fillRect(0,0,360,440);c.fillStyle='#fffaf0';c.font='700 26px "SnowText","Noto Sans KR",sans-serif';c.textAlign='center';c.fillText('정리 끝!',180,228)}}
function sgClose(ok){SG.d.classList.remove('on');window.__talk=false;
 if(ok){setW2({st:4});give({},['🗂 서류 정리 끝!']);nav(null);K.why='hill';K.mode=null;setTimeout(()=>{if(W2().st===4)arrive()},1400)}else tq('🗂 말 사장님 가게에서 다시 할 수 있어요')}
/* 언덕 도착: 하늘에서 아래로 카메라가 내려오며 말 사장님이 보임 */
Object.defineProperty(window,'__wqHideCow',{configurable:true,get:()=>W2().st===4});// 대사 끝날 때까지 옆 젖소 치움
/* 연출 동안 화면 위 버튼·지도·심부름 칸 등을 모두 숨김 */
function cine(on){if(!document.getElementById('wqCineCss')){const st=document.createElement('style');st.id='wqCineCss';st.textContent='body>*{transition:opacity .6s}body.wqcine>*:not(#c):not(#npct):not(#wqFade):not(#tgfade):not(script):not(style){opacity:0!important;pointer-events:none!important}';document.head.appendChild(st)}document.body.classList.toggle('wqcine',on)}
function pondArrive(){if(busy)return;busy=true;window.__talk=true;p.mv=false;cine(true);
 fadeThen(()=>{/* 하늘 꼭대기에서 시작해 천천히 내려와 말 사장님에게 멈춤 */const S=-(window.__SKYX||80)-(window.__camBase||0),E=Math.min(0,PDY+12-p.y),D=5200;window.__camOY=S;
  const ease=(a,b,ms,done)=>{const t0=NOW(),f=()=>{const u=Math.min(1,(NOW()-t0)/ms),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;window.__camOY=a+(b-a)*e;if(u<1)requestAnimationFrame(f);else done&&done()};requestAnimationFrame(f)};
  setTimeout(()=>ease(S,E,D,()=>{busy=false;cine(false);/* 대화 동안 말 사장님 쪽으로 확대(할매 첫 만남처럼) */fadeThen(()=>{window.__camOY=0;window.__camZ=1.75;window.__camF={x:PDX,y:PDY-6,w:.6}});setTimeout(()=>{pondTalk();const w=()=>{w.n=document.querySelector('#npct.on')?0:(w.n||0)+1;if(w.n<5)return setTimeout(w,250);fadeThen(()=>{window.__camZ=1;window.__camF=null;window.__camOY=0})};setTimeout(w,600)},700)}),500)})}
function pondTalk(){talkH({name:'말 사장님',port:'horse',start:{say:['...왔니. 서랍 엉망이었지?','어릴 땐 저 언덕을\n하루에 백 번도 뛰었어.','달리기 하나는\n자신 있었거든.','...언제부터 안 뛰었더라.'],
 ch:[{t:'같이 돌아가요',go:()=>({say:['그래. 가게 봐 줘서 고맙다.','...한 시간이 금방이네.'],end:()=>{setW2({st:5});horseAway(false);nav(GMN);tq('🐢 할매에게 가 보자')}})}]}})}

function finale2(){warmOn();
 return {say:['이게 뭐냐? ...양철통?','이거... 우리 학교\n운동장에 묻었던 건데.','편지가 들어 있네.'],end:()=>setTimeout(()=>paper(LETTER2,'letter',()=>{
  talkH({name:'말 사장님',port:'horse',start:{say:['……'],ch:[{t:'🏅 이것도 받으세요',go:()=>({say:['「오늘도 버틴 상」...\n이런 상도 있나.','이십 년 동안 남한테만\n메달을 줬는데.','...이게 제일\n받고 싶던 상이었나 봐.'],end:()=>fadeThen(()=>playAnim2(done2))})}]}})},true),200)};
 function done2(){lose('wg_capsule');lose('wg_medal');lose('wg_note2');setW2({st:7,dt:TODAY()});give({c:200,f:3},['🪙 엽전 200냥','❄ 눈송이 3개']);warmOff();nav(null)}}

/* 해 질 녘 눈 언덕: 걷다가 → 달리다가 → 숨차서 멈추고 → 돌아서서 하늘을 봄 → 그대로 천천히 어두워짐(글씨 없음)
   말 그림은 원본 걷기·서기 프레임을 정수 4배로만 씀 */
function playAnim2(cb){const U=UI();if(animRun)return;{const e=document.querySelector('#wqAnim .ln');if(e)e.style.opacity=0}animRun=true;window.__talk=true;
 // 화면 비율에 맞춰 캔버스를 세로로 늘림(위는 하늘, 아래는 눈밭) — 검은 여백 없이
 const vr=innerHeight/innerWidth,HH=Math.max(454,Math.round(390*vr/3)*3),OY=Math.round((HH-454)*.5/3)*3;
 U.cv.height=HH;if(HH>454)U.cv.style.cssText='width:100vw;height:auto;aspect-ratio:390/'+HH+';max-height:none';
 const c=U.cv.getContext('2d');c.imageSmoothingEnabled=false;
 const t0=NOW();let last=t0,scr=0,stop=false;const S=4,GY0=372,BOT=HH-OY;
 const P=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const SKY=[[0,'#1c1638'],[.18,'#2e2550'],[.34,'#463063'],[.48,'#673d70'],[.6,'#8f4c72'],[.72,'#bb5f6e'],[.83,'#df8068'],[.93,'#f2a46c'],[1,'#f8c47e']];
 const hx2=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const SK=SKY.map(q=>[q[0],hx2(q[1])]);
 const skyCol=t=>{let i=1;while(i<SK.length-1&&SK[i][0]<t)i++;const a=SK[i-1],b=SK[i],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));return a[1].map((v,k)=>v+(b[1][k]-v)*u)};
 const SKYROWS=[];{const top=-OY,bot=272;for(let y=top;y<bot;y+=3)SKYROWS.push([y,skyCol((y-top)/(bot-top))])}
 const wind=[],dust=[];
 const hill=(x,a,b,f)=>Math.round((a+Math.sin(x*f)*b+Math.sin(x*f*2.3+1)*b*.4)/3)*3;
 const puffs=[];const flakes=[...Array(40+(OY/8|0))].map((_,i)=>[(i*97)%390,(i*53)%HH-OY,1+(i%3)]);
 function scene(v,dt){
  // 하늘: 3px 줄마다 색을 조금씩 섞어 부드럽게(+ 옅은 체크 디더)
  for(let j=0;j<SKYROWS.length;j++){const [y,col]=SKYROWS[j];P(0,y,390,3,'rgb('+col.map(Math.round)+')');
   if(j+1<SKYROWS.length){const n2=SKYROWS[j+1][1];c.fillStyle='rgb('+col.map((v,k)=>Math.round((v+n2[k])/2))+')';for(let x=(j%2)*3;x<390;x+=6)c.fillRect(x,y,3,3)}}
  // 지는 해
  for(let r=0;r<12;r++){const w=Math.round(Math.sqrt(144-r*r)*3)*2;P(306-w/2,258-r*3,w,3,r<4?'#fff0b0':'#ffd884')}
  // 먼 산(천천히)
  for(let x=0;x<390;x+=3){const h=hill(x+scr*.15,214,26,.013);P(x,h,3,BOT-h,'#6b4f7c')}
  for(let x=0;x<390;x+=3){const h=hill(x+scr*.15,214,26,.013);if((x/3)%3==0)P(x,h,3,3,'#8a6a92')}
  // 가까운 언덕(눈)
  for(let x=0;x<390;x+=3){const h=hill(x+scr*.45,290,12,.02);P(x,h,3,BOT-h,'#cfc6e2');P(x,h,3,3,'#efe8fa')}
  // 소나무(언덕 위)
  for(let k=0;k<6;k++){const bx=((k*131-scr*.45)%520+520)%520-60,by=hill(bx+scr*.45,290,12,.02);for(let r=0;r<7;r++){const w=(r+1)*6;P(bx-w/2,by-36+r*5,w,5,r%2?'#3e5a54':'#4c6c62')}P(bx-3,by-3,6,6,'#5a3e34');P(bx-6,by-36,12,3,'#f4f0fa')}
  // 앞 눈밭
  P(0,GY0-6,390,BOT-GY0+6,'#f4f0fa');for(let x=0;x<390;x+=3)P(x,GY0-6,3,3,'#ffffff');
  for(let k=0;k<20+(OY/6|0);k++){const x=((k*67-scr)%400+400)%400-5,y=GY0+8+(k*29)%(BOT-GY0-10);P(x,y,6,3,'#dcd4ee')}
 }
 const fr=()=>{if(stop)return;const n=NOW(),v=(n-t0)/1000,dt=Math.min(.05,(n-last)/1000);last=n;
  try{let mode,spd=0;
   if(v<1.6)mode='idle';else if(v<3.4){mode='walk';spd=40}else if(v<7.2){mode='run';spd=150+Math.min(1,(v-3.4)/.8)*110}else if(v<8.2){mode='walk';spd=Math.max(0,120*(8.2-v))}else if(v<9)mode='idle';else mode='back';
   const hx=v<3.4?70+Math.max(0,v-1.6)*40:v<7.2?142+Math.min(1,(v-3.4)/1.2)*40:182;
   scr+=spd*dt*(v>=3.4?1:0);c.setTransform(1,0,0,1,0,OY);scene(v,dt);
   const hy=GY0-30*S+4;
   c.fillStyle='rgba(60,40,80,.25)';c.fillRect(Math.round(hx+16),GY0-4,72,6);
   if(mode==='idle')ispr(c,'i_horse',96,0,hx,hy,S);
   else if(mode==='back')ispr(c,'i_horse',32,0,hx,hy,S);
   else{const ms=mode==='run'?85:150,f=((n/ms)|0)%4;ispr(c,'w_horse',f*32,64,hx,hy+(mode==='run'&&f%2?-4:0),S);
    if(mode==='run'&&Math.random()<.5)puffs.push([hx+24+Math.random()*20,GY0-4,0,'#ffffff',-1.5]);
    // 발굽에 차인 눈가루: 노을빛을 받아 반짝이며 뒤로 흩어짐
    if(mode==='run')for(let q=0;q<2;q++)dust.push([hx+30+Math.random()*30,GY0-6,-(60+Math.random()*90),-(40+Math.random()*70),0,Math.random()<.4?'#ffd9b8':'#fff6ee'])}
   // 바람결: 말 등 뒤로 길게 흘러가는 옅은 줄
   if((mode==='run'&&Math.random()<.35)||(mode==='walk'&&v>7.2&&Math.random()<.08))wind.push([hx+20+Math.random()*30,hy+20+Math.random()*90,18+Math.random()*42,0,(Math.random()-.5)*6]);
   if(v>3&&Math.random()<.05)wind.push([390+Math.random()*30,60+Math.random()*250,24+Math.random()*50,0,(Math.random()-.5)*4]);
   for(let i=wind.length-1;i>=0;i--){const w=wind[i];w[3]+=dt;w[0]-=dt*(spd*.9+90);w[1]+=w[4]*dt+Math.sin((w[3]+i)*3)*.3;const a=Math.sin(Math.min(1,w[3]/1.4)*Math.PI)*.45;c.globalAlpha=a;
    P(Math.round(w[0]/3)*3,Math.round(w[1]/3)*3,Math.round(w[2]/3)*3,3,'#fff4ec');c.globalAlpha=a*.6;P(Math.round((w[0]+w[2])/3)*3,Math.round(w[1]/3)*3-3,9,3,'#fff4ec');c.globalAlpha=1;if(w[3]>1.4||w[0]<-80)wind.splice(i,1)}
   for(let i=dust.length-1;i>=0;i--){const d=dust[i];d[4]+=dt;d[0]+=d[2]*dt;d[1]+=d[3]*dt;d[3]+=160*dt;c.globalAlpha=Math.max(0,1-d[4]/.8);P(Math.round(d[0]/3)*3,Math.round(d[1]/3)*3,3,3,d[5]);c.globalAlpha=1;if(d[4]>.8)dust.splice(i,1)}
   // 숨(멈춘 뒤 하얀 입김)
   if(v>8&&v<11.5&&((n/((v<9)?260:700))|0)%2&&Math.random()<.2)puffs.push([v<9?hx+104:hx+64,hy+44,0,'#f8f4ff',0]);
   for(let i=puffs.length-1;i>=0;i--){const q=puffs[i];q[2]+=dt;q[1]-=dt*(q[4]?8:16);q[0]+=q[4]*dt*30;const z=q[2]<.3?6:q[2]<.6?9:6;c.globalAlpha=Math.max(0,1-q[2]/.9);P(Math.round(q[0]/3)*3,Math.round(q[1]/3)*3,z,z,q[3]);c.globalAlpha=1;if(q[2]>.9)puffs.splice(i,1)}
   for(const f of flakes){f[1]+=f[2]*.6;f[0]-=(spd*.02+.2);if(f[1]>BOT)f[1]=-OY-4;if(f[0]<-4)f[0]=392;P(Math.round(f[0]/3)*3,Math.round(f[1]/3)*3,3,3,'#ffffffcc')}
   const k=Math.max(0,Math.min(1,(v-10.2)/1.8));c.setTransform(1,0,0,1,0,0);if(k>0){c.fillStyle='rgba(12,8,20,'+k+')';c.fillRect(0,0,390,HH)}
   if(v<.4){c.fillStyle='rgba(12,8,20,'+(1-v/.4)+')';c.fillRect(0,0,390,HH)}
   if(v>12.2){end();return}
  }catch(e){console.error(e);end();return}requestAnimationFrame(fr)};
 U.an.classList.add('on');U.cd.classList.remove('on');U.sk.style.display='';U.sk.onclick=()=>end();requestAnimationFrame(fr);
 function end(){if(stop)return;stop=true;U.sk.style.display='none';c.setTransform(1,0,0,1,0,0);c.fillStyle='#0c0814';c.fillRect(0,0,390,HH);
  U.cd.innerHTML='<p>📜 쪽지 2장 완료</p><h2>열심히 일한 자,<br>쉬어라!</h2><p>다음 쪽지는 내일, 할매에게!</p><button type="button">확인</button>';U.cd.classList.add('on');
  U.cd.querySelector('button').onclick=()=>{U.an.classList.remove('on');U.cd.classList.remove('on');animRun=false;window.__talk=false;U.cv.height=454;U.cv.style.cssText='';cb&&cb()}}}

/* ---------- 심부름 칸 · 느낌표 · 말 걸기 ---------- */
window.__wqQ=()=>{const s=W().st;if(s>=8)return[];if(restDay())return [{t:'🐢 소원 할매',n:0,need:1,s:'다음 쪽지는 내일!'}];if(q3On()){const t=W3().st,T3='훈장님의 리즈 시절';const n=GPB().got().length,N=GPB().NP||7;return [t===1?{t:T3,n,need:N,s:'화보 찾기 ('+n+'/'+N+')'}:t===2?{t:T3,n,need:N,s:'떡국집 용에게 ('+n+'/'+N+')'}:{t:T3,n:0,need:1,s:['','','','할매에게 가져가기','훈장님께 돌려드리기'][t]}]}if(s===1&&W().iv&&!(W2().st>=7&&W().k)){const h=W2().st,T2='말 사장님의 소원 쪽지';if(h<1||h>=7)return[];return [{t:h===1?'소원 할매 만나기':T2,n:0,need:1,s:['','연못가로','말 사장님 찾아가기','서류 정리하기','소원나무 옆 언덕으로','할매에게 돌아가기','보따리 전하기'][h]}]}if(s<1)return[];const T='강아지의 소원 쪽지';
 return [s===1?{t:'소원 할매 만나기',n:0,need:1,s:'연못가로'}:s===2?{t:T,n:0,need:1,s:'가오리연 사기'}:s===3?{t:T,n:0,need:1,s:'광장에서 연날리기'}:s===4?{t:T,n:0,need:1,s:'할매에게 가 보기'}:s===5?{t:T,n:0,need:1,s:has('soup')?'강아지에게 떡국':'떡국 사기(호랑이네)'}:s===6?{t:T,n:0,need:1,s:'할매에게 돌아가기'}:{t:T,n:0,need:1,s:'보따리 전하기'}]};
function hook(){const n0=window.__npcs,q0=window.__qmk;if(!n0||!q0||n0.__wq)return false;
 window.__npcs=function(){const a=n0();if(W().st>=1&&K.mode!=='guide'&&K.mode!=='toGm')a.push({id:'nWQ',x:GX,y:GY,r:28,go:gmTalk});if(q3On()&&W3().st===2)a.push({id:'nWQD',x:1194,y:874,r:30,go:dragonTalk});if(W2().st===4)a.push({id:'nWQH',x:PDX,y:PDY,r:26,go:pondArrive});return a};
 const st0=window.shopTalk;window.shopTalk=function(a){if(a==='말'){const h=W2().st;if(h===3)return mindShop();if(h===4)return npcTalk({name:'팻말',port:'',start:{say:['「잠깐 바람 쐬러 감.\n— 말」']}})}return st0.apply(this,arguments)};window.__npcs.__wq=1;
 window.__qmk=function(){const a=q0(),s=W().st;if(q3On()){const t=W3().st;if(t===2)a.push({x:1286,y:574-52});if(t===3)a.push({x:GX,y:GY-48});if(t===4)a.push({x:782,y:1012-40});return a}if(s>=8){const h=W2().st;if(h===1&&K.mode!=='guide'||h===5)a.push({x:GX,y:GY-48});if(h===2||h===3||(h===6&&has('wg_capsule')))a.push({x:HSX,y:HSY-52});if(h===4)a.push({x:PDX,y:PDY-40});return a}if(s===1&&K.mode!=='guide'||s===4||s===6)a.push({x:GX,y:GY-48});
  if(s===2||(s===5&&has('soup'))||(s===7&&has('wg_bundle')))a.push({x:185,y:182-52});if(s===3)a.push({x:KSX,y:KSY-26});return a};return true}
(function wait(n){if(hook())return;if(n<200)setTimeout(()=>wait(n+1),300)})(0);
/* 다시 접속했을 때: 까치는 할매 머리 위 */
(function(){const s=W().st,h=W2().st,iv=W().iv;if((s===1&&(!iv||W().k||h>=6||(W3().st>=1&&W3().st<5)))||s===2||s===3){K.mode='head'}if(W2().st>=3&&W2().st<=4)setTimeout(()=>horseAway(true),1500)})();
/* 시험용(개발자): window.__wqDev.set(n) */
/* 시험판 목차용 바로가기: __wqDev.go2(i) — 쪽지 2장의 i번째 단계부터 */
const GO3=[[0,'까치가 날아와요(첫 만남)'],[1,'할매랑 쪽지 펼치기'],[2,'찢어진 화보 줍기'],[3,'까치: 마지막 장은 용이!'],[4,'떡국집 용에게 받기'],[5,'할매랑 화보집 보기 · 까치 배달']];
const GO2=[[0,'까치가 부르러 와요'],[1,'할매랑 쪽지 펼치기'],[2,'말 사장님 찾아가기'],[3,'서류 정리'],[4,'눈꽃당 뒤 언덕'],[5,'할매에게 돌아가기'],[6,'보따리 전하기 · 편지'],[7,'🎬 언덕 장면']];
const GO1=[[0,'까치가 부르러 와요'],[1,'할매랑 쪽지 펼치기'],[2,'연 가게에서 가오리연 사기'],[3,'광장에서 연날리기'],[4,'할매에게 가 보기'],[5,'강아지에게 떡국 주기'],[6,'할매에게 돌아가기'],[7,'보따리 전하기 · 편지'],[8,'🎬 떡국 장면']];
const tp=(x,y)=>{p.x=x;p.y=y},it=(id,n)=>{if(n)inv[id]=1;else delete inv[id]};
function goReset(){try{window.npcTalkClose&&npcTalkClose()}catch(_){}['wqPaper','wqSort'].forEach(id=>{const e=document.getElementById(id);e&&e.classList.remove('on')});if(SG)sgTutEnd();
 if(window.__wqMusic)warmOff();busy=false;kiteS=null;window.__talk=false;window.__kkOn=false;K.mode=null;K.cb=null;nav(null);pan(0);window.__camOY=0;cine(false);K.gt=null;K.why=null;gzOn=false;cancelAnimationFrame(gzRaf);window.__camZ=1;window.__camF=null}
function go1(i){if(animRun)return;goReset();setW3({st:5});const st=Math.max(1,Math.min(i,7));setW({st,iv:1,k:i===0?0:1});setW2({st:7});horseAway(false);
 it('wg_note',st>=2);it('gaori',st===3);it('soup',st===5);it('wg_bundle',st===7);['wg_note2','wg_capsule','wg_medal'].forEach(k=>it(k,0));LS('sv_inv',inv);if(st===2&&coins<90)setCoins(90);hudUp&&hudUp();
 if(st>=1&&st<=3)K.mode='head';
 setTimeout(()=>{if(i===0)arrive();
  else if(i===1||i===4||i===6){tp(GX-20,GY+44);gmTalk()}
  else if(i===2||i===5||i===7){tp(185,250);window.shopTalk('연가게')}
  else if(i===3){tp(KSX,KSY);kiteScene()}
  else if(i===8){tp(185,250);playAnim(()=>{})}},150)}
function go2(i){if(animRun)return;goReset();setW3({st:5});
 setW({st:1,iv:1,k:0});const st=i===0?0:Math.min(i,6);setW2({st});it('wg_note2',st>=2);it('wg_capsule',st>=6);it('wg_medal',st>=6);LS('sv_inv',inv);
 horseAway(st===3||st===4);if(st===1||st===5||st===6)K.mode='head';
 setTimeout(()=>{if(i===0){K.mode=null;K.why='horse';arrive()}
  else if(i===1||i===5){tp(GX-20,GY+44);gmTalk()}
  else if(i===2||i===3||i===6){tp(HSX,HSY+56);i===3?mindShop():window.shopTalk('말')}
  else if(i===4){tp(PDX,PDY+44);pondArrive()}
  else if(i===7){tp(HSX,HSY+56);playAnim2(()=>{})}},150)}
function go3(i){if(animRun)return;goReset();setW2({st:0});horseAway(false);['wg_note2','wg_capsule','wg_medal','wg_bundle3'].forEach(k=>it(k,0));const G=window.__gpDev;
 if(i<=1){setW({st:i,iv:0,k:0});setW3({st:0})}else{setW({st:1,iv:1,k:0});setW3({st:[0,0,1,1,2,3,4][i]||4});K.mode='head'}
 if(G){if(i<=2)G.reset();else if(i<=4)G.map();else G.all()}if(i===6)it('wg_bundle3',1);it('wg_note3',i>=2);LS('sv_inv',inv);hudUp&&hudUp();
 setTimeout(()=>{if(i===0){K.mode=null;arrive()}else if(i===1||i===5){tp(GX-20,GY+44);gmTalk()}else if(i===2){const S=window.__gpb.SPOT[2];tp(S[0]-40,S[1])}
  else if(i===3){setW3({st:1});K.mode=null;K.why='dragon';arrive()}else if(i===4){tp(1194,906);dragonTalk()}else if(i===6){tp(782,1040);window.tgUI()}},150)}
/* 새로고침해도 지도 핀이 다시 뜨게: 지금 단계의 목적지를 저장값으로 다시 계산 */
function navNow(){const s=W().st,h=W2().st,t=W3().st;
 if(q3On())return [null,null,DRN,GMN,HUN][t]||null;
 if(s===1&&(!W().iv||h===1||(h>=7&&W().k)))return GMN;
 if(s===1&&W().iv&&h>=2&&h<=6)return {2:HSN,3:HSN,4:PDN,5:GMN,6:HSN}[h];
 if(s>=2&&s<=7)return {2:DOGN,3:{x:KSX,y:KSY,n:'광장'},4:GMN,5:has('soup')?DOGN:TIGN,6:GMN,7:DOGN}[s];return null}
/* 심부름 안내 창(ui_extra.js __qGuide)이 지금 목적지를 물어봄 */window.__wqWhere=()=>{try{const n=navNow();return n?{x:n.x,y:n.y,w:WHO[n.n]||n.n}:null}catch(e){return null}};
(function rs(){if(!window.__rdy||window.__introOn)return setTimeout(rs,800);if(!window.__wqMapT&&!busy&&K.mode!=='guide'){const n=navNow();if(n)nav(n)}if(W3().paid===0)setTimeout(gm3Pay,1500)})();
window.__wqDev={skipDay:()=>{setW3({dt:'-'});setW2({dt:'-'});LS('sv_wgrd','-')},remind:()=>{K.why='remind';arrive()},go1,GO1,go2,GO2,go3,GO3,st3:()=>W3().st,st:()=>W().st,set:n=>setW({st:n}),st2:()=>W2().st,set2:n=>setW2({st:n}),anim:()=>playAnim(()=>{}),anim2:()=>playAnim2(()=>{}),sg:()=>SG&&SG.st,sgWin:()=>{SG&&SG.d.classList.add('on');sgClose(true)},K};
})();
