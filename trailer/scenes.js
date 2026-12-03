// 눈꽃마을 설날 시즌 트레일러 — 컷 연출 스크립트
// 실제 게임 렌더러(trailer_page.html) 위에서 돌아간다.
//  - 카메라: window.__CAM={x,y,z} (월드 좌표, 배율)
//  - 월드 깊이 정렬에 끼우기: window.__EXTRA(E,vis,g)
//  - 화면 좌표 오버레이: window.__POST(g)
// 모든 시간 t는 초. 프레임마다 window.TR.frame(t) 호출.
(()=>{
const WR='../../world/';
const A={};const LD=(k,s)=>{const i=new Image();i.src=s;A[k]=i};
LD('dog',WR+'chars/characters/dog/dog_idle_sheet_128x32.png');
LD('pig',WR+'chars/characters/pig/pig_idle_sheet_128x32.png');
LD('monkey',WR+'chars/characters/monkey/monkey_idle_sheet_128x32.png');
LD('cow',WR+'chars/characters/cow/cow_idle_sheet_128x32.png');
LD('tigerW',WR+'chars/characters/tiger/tiger_walk_sheet_128x128.png');
LD('mom',WR+'jeon/v_mom.png');LD('momA',WR+'jeon/v_mom_a.png');
LD('tig',WR+'jeon/v_tiger.png');LD('tigS',WR+'jeon/v_tiger_s.png');
LD('jcow',WR+'merge/jumo_v_cow.png');LD('jdrg',WR+'merge/jumo_v_dragon.png');
LD('bigpine',WR+'merge/bigpine_src.png');
for(const n of [2,3,4,6,7,8])LD('pine'+n,WR+'market/o_pine'+n+'.png');
LD('logo','../assets/logo_sign.png');

// ---------- 유틸
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sm=(a,b,t)=>{const u=cl((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const sm5=(a,b,t)=>{const u=cl((t-a)/(b-a),0,1);return u*u*u*(u*(u*6-15)+10)};
const lerp=(a,b,u)=>a+(b-a)*u;
const lerpZ=(a,b,u)=>Math.exp(lerp(Math.log(a),Math.log(b),u));
const hash=(n)=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function hex(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(c1,c2,u){const a=hex(c1),b=hex(c2);return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')+')'}

// 게임 시간(슬로모션 반영) — 프레임 표 미리 계산
const SPD=t=>{if(t<25.7)return 1;if(t<26.2)return lerp(1,.3,sm(25.7,26.2,t));if(t<28.0)return .3;if(t<28.6)return lerp(.3,1,sm(28,28.6,t));return 1};
const GT=[0];for(let i=1;i<=31*120;i++){const t=i/120;GT.push(GT[i-1]+SPD(t)/120)}
const gt=t=>GT[Math.min(GT.length-1,Math.round(t*120))]; // 초

// 월드→화면
const W2S=(x,y)=>{const V=window.__VIEW,Z=window.__CAM.z;return [(x-V[0])*Z,(y-V[1])*Z]};

// ---------- 오프스크린 픽셀 텍스트 (Unifont = 16px 비트맵 한글)
const TXC={};
function pxText(s,fg,ol,sh){const k=s+fg+ol;if(TXC[k])return TXC[k];
 const c=document.createElement('canvas'),x=c.getContext('2d');x.font='16px Unifont';const w=Math.ceil(x.measureText(s).width)+6;c.width=w;c.height=24;
 x.font='16px Unifont';x.textBaseline='top';x.fillStyle='#fff';x.fillText(s,3,3);
 const d=x.getImageData(0,0,w,24),o=x.createImageData(w,24);const on=(i,j)=>i>=0&&j>=0&&i<w&&j<24&&d.data[(j*w+i)*4+3]>110;
 const F=hex(fg),O=hex(ol),SH=sh?hex(sh):null;
 for(let j=0;j<24;j++)for(let i=0;i<w;i++){const p=(j*w+i)*4;let col=null;
  if(on(i,j))col=(SH&&!on(i,j-1)&&false)?SH:F;
  else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)||on(i-1,j-1)||on(i+1,j+1)||on(i-1,j+1)||on(i+1,j-1))col=O;
  else if(SH&&(on(i-1,j-2)||on(i,j-2)))col=SH;
  if(col){o.data[p]=col[0];o.data[p+1]=col[1];o.data[p+2]=col[2];o.data[p+3]=255}}
 x.clearRect(0,0,w,24);x.putImageData(o,0,0);TXC[k]=c;return c}

// ---------- 하늘(월드 y<-130 영역을 연보라 픽셀 하늘로 확장)
const SKY_TOP='#7c87c7';
let skyCan=null;
function buildSky(){ // 1월드px 해상도, x:0..1380, y:-1000..-128
 const W=1380,H=872;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const stops=[[0,'#d9c7f2'],[.35,'#c3b2ec'],[.7,'#9e9ddc'],[1,SKY_TOP]];
 const col=u=>{for(let i=1;i<stops.length;i++)if(u<=stops[i][0]){const a=stops[i-1],b=stops[i];return [a[1],b[1],(u-a[0])/(b[0]-a[0])]}return [SKY_TOP,SKY_TOP,0]};
 const img=x.createImageData(W,H);
 for(let j=0;j<H;j++){const u=j/(H-1);const [c1,c2,k]=col(u);const A=hex(c1),B=hex(c2);
  for(let i=0;i<W;i++){const th=(BAY[(j%4)*4+(i%4)]+.5)/16;const q=Math.floor(k*4+th)/4;const p=(j*W+i)*4;for(let ch=0;ch<3;ch++)img.data[p+ch]=Math.round(A[ch]+(B[ch]-A[ch])*Math.min(1,q));img.data[p+3]=255}}
 x.putImageData(img,0,0);
 // 아주 작은 별빛 반짝이
 for(let n=0;n<160;n++){const i=Math.floor(hash(n)*W),j=Math.floor(hash(n+500)*H*.7);x.fillStyle='rgba(255,255,255,.75)';x.fillRect(i,j,1,1)}
 skyCan=c}
// 픽셀 구름 스프라이트(게임 하늘 구름처럼 외곽선 없는 흰/분홍 뭉게)
const CLOUDS=[];
function buildCloud(seed,w){const h=Math.round(w*.42);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
 const blobs=[];const n=4+Math.floor(hash(seed)*4);
 for(let i=0;i<n;i++){const u=(i+.5)/n;blobs.push([w*(.12+.76*u),h*(.62-.3*Math.sin(Math.PI*u)*(.7+.6*hash(seed+i))),h*(.28+.22*Math.sin(Math.PI*u))*(.8+.4*hash(seed*3+i))])}
 const inside=(i,j)=>{if(j>h*.82)return 0;for(const b of blobs){const dx=i-b[0],dy=(j-b[1])*1.15;if(dx*dx+dy*dy<b[2]*b[2])return b;}return 0};
 const img=x.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const b=inside(i,j);if(!b)continue;const p=(j*w+i)*4;
  const top=!inside(i,j-2),bot=j>h*.66||!inside(i,j+3);const th=BAY[(j%4)*4+(i%4)]/16;
  let col=[255,251,255];if(bot)col=th<.6?[240,220,244]:[248,236,250];if(j>h*.74)col=[232,206,236];if(top&&j<h*.5)col=[255,255,255];
  img.data[p]=col[0];img.data[p+1]=col[1];img.data[p+2]=col[2];img.data[p+3]=255}
 x.putImageData(img,0,0);return c}
function initClouds(){for(let k=0;k<26;k++){const w=110+Math.floor(hash(k*7)*230);CLOUDS.push({c:buildCloud(k+1,w),x:hash(k*11)*1500-60,y:-1000+hash(k*13)*820,pf:.35+hash(k*17)*.5,v:3+hash(k*19)*5})}}

// ---------- 고해상 픽셀 전(클로즈업 전용). 반지름 R(화면px), 도트 ps, 면 회전 rot, 기울기 tilt(0~1 납작)
function drawJeonHD(g,cx,cy,R,ps,rot,tilt,seed,glow){
 const N=Math.ceil(R/ps)+2,cr=Math.cos(rot),sr=Math.sin(rot);g.save();
 for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){
  // 화면 격자 → 전 로컬 좌표
  const sx=i*ps,sy=j*ps;const ly=sy/Math.max(.08,tilt);const u=(sx*cr+ly*sr)/R,v=(-sx*sr+ly*cr)/R;const r=Math.hypot(u,v);
  if(r>1.06)continue;let c;
  // 가장자리: 진한 테두리 + 바삭한 갈색 링
  const wob=.96+.04*Math.sin(Math.atan2(v,u)*7+seed);
  if(r>wob+.06)continue;
  if(r>wob)c='#733d2f';
  else if(r>wob-.09)c=(hash(i*3+j*7+seed)<.5)?'#c97a2c':'#d68a32';
  else{const n=hash(Math.floor(u*9)*31+Math.floor(v*9)*17+seed);
   c=n<.12?'#e9a943':(n<.2?'#c97a2c':'#f4c454');
   if(n>.93)c='#ffe896';
   // 파 줄기(사선)
   const d1=Math.abs((u*.8+v*.6)*3.2+.35-Math.round((u*.8+v*.6)*3.2+.35)),along=(-u*.6+v*.8);
   if(d1<.09&&Math.abs(along)<.62)c=d1<.045?'#5f9a45':'#96c86e';
   // 홍고추 조각
   const rx=u*5+seed,ry=v*5;if(hash(Math.floor(rx)*13+Math.floor(ry)*29)<.07&&((rx-Math.floor(rx))-.5)**2+((ry-Math.floor(ry))-.5)**2<.06)c='#e0403a';
   // 기름 광택(왼쪽 위)
   if((u+.35)**2+(v+.4)**2<.03&&hash(i+j*5)<.8)c='#fff3c4'}
  g.fillStyle=c;g.fillRect(Math.round(cx+sx-ps/2),Math.round(cy+sy-ps/2),ps,ps)}
 // 두께(옆면) — 아래쪽 반달
 if(tilt<.95){const th=Math.max(ps,Math.round(R*.09*(1-tilt)/ps)*ps);for(let i=-N;i<=N;i++){const sx=i*ps,uu=sx/R;if(Math.abs(uu)>.98)continue;const yb=Math.sqrt(1-uu*uu)*R*tilt;g.fillStyle='#b8692a';g.fillRect(Math.round(cx+sx-ps/2),Math.round(cy+yb),ps,th);g.fillStyle='#733d2f';g.fillRect(Math.round(cx+sx-ps/2),Math.round(cy+yb+th),ps,ps)}}
 g.restore()}

// ---------- 공용: 쿠션(게임 윷판 방석과 같은 모양)
const CUSH=[['#f7a8c0','#ffd3e2','#b8647f'],['#b9a6f0','#dcd0ff','#6e5aa8'],['#8fd9b6','#c8f1de','#4a9a78'],['#ffd36a','#ffeaa8','#b98a2a']];
function cushion(g,cx,cy,i){const cc=CUSH[i%4];cy-=2;for(let yy=-6;yy<=6;yy++){const hw=Math.round(13*Math.sqrt(Math.max(0,1-(yy/6)**2)));if(!hw)continue;g.fillStyle=cc[2];g.fillRect(cx-hw-1,cy+yy,hw*2+2,1)}
 for(let yy=-5;yy<=5;yy++){const hw=Math.round(12*Math.sqrt(Math.max(0,1-(yy/5.4)**2)));if(!hw)continue;g.fillStyle=yy<-1?cc[1]:cc[0];g.fillRect(cx-hw,cy+yy,hw*2,1)}g.fillStyle=cc[2];g.fillRect(cx-1,cy-1,2,2)}
// 캐릭터(32x32 idle 시트) col: 0앞 1뒤 2왼쪽 3오른쪽
function chr(g,k,x,y,col,lift,sh){const im=A[k];if(!im.complete)return;lift=lift||0;
 if(sh!==false){g.fillStyle='rgba(120,100,150,.35)';const s=1-lift/30;g.fillRect(Math.round(x-8*s),y-1,Math.round(16*s),2)}
 g.drawImage(im,col*32,0,32,32,Math.round(x-16),Math.round(y-30-lift),32,32)}
// 32x40 단일 스프라이트
function v40(g,k,x,y,lift,sh){const im=A[k];if(!im.complete)return;lift=lift||0;if(sh!==false){g.fillStyle='rgba(120,100,150,.3)';g.fillRect(x-8,y-1,16,2)}g.drawImage(im,Math.round(x-16),Math.round(y-38-lift))}
// 픽셀 사각
const P=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// 느낌표(게임 말풍선 톤의 노랑 느낌표, 월드px)
function bang(g,x,y,c){c=c||'#ffb02e';P(g,x-1,y-1,4,8,'#733d2f');P(g,x-1,y+7,4,4,'#733d2f');P(g,x,y,2,6,c);P(g,x,y+8,2,2,c)}
// 땀방울
function sweat(g,x,y){P(g,x,y+1,1,2,'#4f86c6');P(g,x+1,y,1,4,'#8fc8f0');P(g,x+2,y+1,1,3,'#4f86c6');P(g,x+1,y+4,1,1,'#4f86c6');P(g,x+1,y+1,1,1,'#ffffff')}
// 반짝이(십자)
function spark(g,x,y,s,c){c=c||'#fff6c8';P(g,x-s,y,s*2+1,1,c);P(g,x,y-s,1,s*2+1,c);P(g,x,y,1,1,'#ffffff')}

// ---------- 김(스팀): 결정적 파티클, 월드px
function steam(g,cx,cy,T,n,spread,height,seed){for(let i=0;i<n;i++){const ph=(T*.45+hash(i+seed))%1,x=cx+(hash(i*3+seed)-.5)*spread+Math.sin(T*1.7+i)*3*ph,y=cy-ph*height;const s=ph<.35?3:(ph<.7?2:1);
 g.globalAlpha=Math.min(1,(1-ph)*1.6)*.9;g.fillStyle=hash(i*5+seed)<.6?'#ffffff':'#ece4f6';g.fillRect(Math.round(x),Math.round(y),s+1,s);g.fillRect(Math.round(x)+1,Math.round(y)-1,s-1>0?s-1:1,1)}g.globalAlpha=1}

// =========================================================================
// 컷 정의
// =========================================================================
// 위치(월드)
const PLZ={gp:[688,686],mon:[628,708],cow:[628,762],pig:[752,708],dog:[752,762],mat:[690,732]};
const TTK={cow:[1108,859],drg:[1196,859],pot:[1151,801]};
const JEON={tab:[206,528],j:[[222,539],[236,539],[250,539],[264,539]],mom:[246,534],tig:[296,568]};

// 카메라 키
function camAt(t){
 // CUT01~04B : 하늘 → 전경 공개 → 마을 중앙 하강
 if(t<8.3){
  const yA=-720;
  let y,z,x=690;
  if(t<2){y=yA+8*t;z=2.0}
  else if(t<6.5){const u=sm5(2,6.5,t);y=lerp(yA+16,560,u);z=lerpZ(2.0,1.40,sm(3.6,6.5,t))}
  else{const u=(t-6.5)/1.8;y=lerp(560,640,sm(6.5,8.3,t)+0*u);z=lerpZ(1.40,3.0,Math.pow(cl((t-6.5)/1.8,0,1),1.25))}
  return {x,y,z}}
 // CUT04C~05 : 히든컷 후 윷놀이 광장
 if(t<12){const u=cl((t-8.3)/3.7,0,1);const push=1-Math.pow(1-u,2.4);return {x:690,y:lerp(650,684,push),z:lerpZ(3.1,3.5,push)}}
 // CUT06 강아지 얼굴 CU
 if(t<13.5)return {x:746,y:744,z:17};
 // CUT07~08 배 ECU → 오른쪽 패닝 + 풀아웃 → 떡국
 if(t<18){if(t<14.2)return {x:750,y:751,z:27};
  const u=sm(14.2,16.6,t);const uz=sm(14.2,16.9,t);
  return {x:lerp(750,1152,u),y:lerp(751,826,u),z:lerpZ(27,5.6,uz)}}
 // CUT09 전 ECU
 if(t<19.5)return {x:243+(t-18)*1.2,y:540,z:25+(t-18)*.8};
 // CUT10 OTS
 if(t<22)return {x:252,y:540,z:6.6};
 // CUT11-A 투샷
 if(t<22.7)return {x:270,y:543,z:9};
 // CUT11-B 돼지 엄마 정면 CU (흔들림)
 if(t<23.5){const sh=t>22.95?Math.round(Math.sin(t*90)*1.2*(1-sm(23.1,23.5,t))):0;return {x:246+sh*.15,y:517,z:27}}
 // CUT11-C 풀샷
 if(t<24.5)return {x:271,y:536,z:5.6};
 // CUT12-A~C 전 추적 틸트업 → 슬로모션 → 하늘 → 로고
 {const u1=sm5(24.5,26.3,t);let y=lerp(536,-560,u1);if(t>26.3)y=-560-(gt(t)-gt(26.3))*40;
  let z=lerpZ(5.6,2.0,sm(24.5,25.9,t));return {x:lerp(271,690,sm(24.5,26,t)),y:t>28.3?-560-(gt(28.3)-gt(26.3))*40-30*sm(28.3,29.2,t):y,z}}
}

// ---------- 컷별 월드 엔티티
function ents(t,E,g){
 const T=gt(t);
 // 하늘 (항상)
 E.push({sy:-1e5,d:()=>drawSkyWorld(g,t)});
 // CUT02 연
 if(t<7){[[520,-390,0,'#e0403a','#2f6fe0',4.2,0],[850,-330,1,'#f5c542','#e0403a',3.6,1.3],[690,-430,0,'#2f9a6e','#f2679c',2.6,2.6],[1010,-410,1,'#7a62d0','#ffd36a',2.4,3.4],[380,-420,1,'#4a8fe0','#fff3b8',2.0,4.4]].forEach(k=>{
  E.push({sy:-9e4,d:()=>{const sw=Math.sin(T*1.3+k[6])*.18,bob=Math.sin(T*.9+k[6])*4;const kx=k[0]+Math.sin(T*.6+k[6])*6,ky=k[1]+bob;g.save();g.translate(kx,ky);g.scale(k[5],k[5]);
   drawKite(0,0,sw,k[2],k[3],k[4],T*1000,(230-kx)/k[5],(240-ky)/k[5]);g.restore()}})})}
 // 윷놀이 (CUT04C~CUT07)
 if(t>=8.0&&t<16.8)yutEnts(t,T,E,g);
 // 떡국 (패닝 들어오면서)
 if(t>=14.2&&t<18)tteokEnts(t,T,E,g);
 // 전
 if(t>=18&&t<26.5)jeonEnts(t,T,E,g);
}
function drawSkyWorld(g,t){if(!skyCan)return;
 g.drawImage(skyCan,0,-1000);
 const V=window.__VIEW;if(V[1]>-130)return;
 g.save();g.beginPath();g.rect(-200,-1100,1800,972);g.clip();
 const T=gt(t);
 CLOUDS.forEach(c=>{const camx=V[0]+V[2]/2,camy=V[1]+V[3]/2;const x=c.x+T*c.v+(camx-690)*(1-c.pf),y=c.y+(camy+720)*(1-c.pf)*.55;g.drawImage(c.c,Math.round(((x+200)%1700+1700)%1700-200),Math.round(y))});
 g.restore()}

function yutEnts(t,T,E,g){
 const throwT=9.55,land=10.55;
 // 판정 기니피그 훈장님 (게임 ref_gp 3프레임: 0 기본 1 숨 2 손들기)
 E.push({sy:PLZ.gp[1],d:()=>{const im=CHI.ref_gp;if(!im||!im.complete)return;const f=(t>throwT-.45&&t<throwT+.15)?2:(t>land&&t<land+1.2&&Math.floor(t*6)%2?2:(Math.sin(T*6)>.5?1:0));
  g.fillStyle='rgba(120,100,150,.3)';g.fillRect(676,685,24,2);const hop=(t>land&&t<land+.5)?Math.round(4*Math.sin(Math.PI*(t-land)/.5)):0;g.drawImage(im,f*32,0,32,42,664,623-hop,48,63)}});
 // 네 동물: 원숭이·젖소(오른쪽 봄) / 돼지·강아지(왼쪽 봄)
 const who=[['monkey',PLZ.mon,3,0],['cow',PLZ.cow,3,3],['pig',PLZ.pig,2,2],['dog',PLZ.dog,2,1]];
 who.forEach(([k,p,col,ci],i)=>{
  E.push({sy:p[1]-3,d:()=>cushion(g,p[0],p[1],ci)});
  E.push({sy:p[1],d:()=>{let lift=0;
   // 윷이 떨어지면 폴짝폴짝
   if(t>land+.05&&t<land+1.5){const u=((t-land-.05-i*.06)%.5+.5)%.5;lift=Math.round(11*Math.sin(Math.PI*u/.5))}
   else if(t<throwT){lift=(Math.sin(T*5+i*1.7)>.85)?1:0}
   else if(t>=throwT&&t<land){lift=Math.round(1+Math.sin(T*14+i)*1)} // 두근두근
   if(k==='dog'&&t>=12)lift=0;
   if(k==='dog'&&t>=12){dogFace(g,p[0],p[1],t)}else chr(g,k,p[0],p[1],col,lift);
   // 신나는 느낌표 + 반짝이
   if(t>land+.05&&t<land+1.7&&!(k==='dog'&&t>=12)){const hx=p[0]+(col==3?-3:1),hy=p[1]-44-lift;bang(g,hx-4,hy,'#ff8a3c');bang(g,hx+2,hy-2,'#ffb02e');bang(g,hx+8,hy,'#ff8a3c');
    for(let s=0;s<3;s++){const a=T*4+s*2.1+i;spark(g,Math.round(p[0]+Math.cos(a)*15),Math.round(p[1]-20-lift+Math.sin(a)*9),1)}}
  }})});
 // 윷가락 4개: 훈장님 손에서 던져 판 위로
 const S0=[690,672],END=[[676,718,.5,1],[692,730,-.3,0],[706,720,.25,1],[684,736,-.7,0]];
 E.push({sy:PLZ.mat[1]-20,d:()=>{const st=window.__STICK;if(!st||t<throwT)return;for(let i=0;i<4;i++){const d0=i*.06,fl=.9,u=cl((t-throwT-d0)/fl,0,1);if(t<throwT+d0)continue;
   const [ex,ey,ea,ef]=END[i],x=lerp(S0[0],ex,u),y=lerp(S0[1],ey,u)-34*Math.sin(Math.PI*u),fly=u<1;const ang=fly?ea+u*Math.PI*5*(i%2?-1:1):ea,face=fly?(Math.floor(u*9)%2):ef;
   if(!fly){g.fillStyle='rgba(120,70,40,.22)';g.fillRect(Math.round(ex-11),Math.round(ey+6),22,2)}st(x,y,ang,face,1);
   // 착지 먼지
   const dt=t-throwT-d0-fl;if(dt>0&&dt<.35){const k=dt/.35;g.globalAlpha=1-k;g.fillStyle='#fbead5';for(let s=0;s<5;s++){const a=s/5*6.28+i;g.fillRect(Math.round(ex+Math.cos(a)*(8+k*10)),Math.round(ey+4+Math.sin(a)*(3+k*4)),2,1)}g.globalAlpha=1}}}});
 // 착지 순간 마당 꽃가루(색종이)
 if(t>land&&t<land+1.6)E.push({sy:1e6-50,d:()=>{const u=t-land;for(let i=0;i<26;i++){const a=hash(i)*6.28,v=40+hash(i+9)*50,x=PLZ.mat[0]+Math.cos(a)*v*u*.9,y=PLZ.mat[1]-20+Math.sin(a)*v*u*.4-60*u+70*u*u;g.globalAlpha=cl(1.6-u,0,1);g.fillStyle=['#ff8fa3','#ffd36a','#8fd9b6','#b9a6f0','#ffffff'][i%5];g.fillRect(Math.round(x),Math.round(y),2,(i%3)?1:2)}g.globalAlpha=1}});
 // 클로즈업 때 배경을 살짝 눌러 피사계 심도 느낌
 if(t>=12&&t<14.6)E.push({sy:PLZ.dog[1]-0.5,d:()=>{const V=window.__VIEW;g.fillStyle='rgba(58,47,91,.20)';g.fillRect(V[0]-2,V[1]-2,V[2]+4,V[3]+4)}});
}
// 강아지 표정 연기(왼쪽 보는 원본 32px 시트 col2 위에 같은 도트 밀도로 덧칠)
function dogFace(g,x,y,t){const ox=Math.round(x-16),oy=Math.round(y-30);let lift=0;
 const grr=12.45; // 꼬르륵 순간
 if(t>grr&&t<grr+.25)lift=Math.round(3*Math.sin(Math.PI*(t-grr)/.25));
 chr(g,'dog',x,y,2,lift);const Y=oy-lift;
 const fur='#f8d396',D='#35222a';
 if(t<grr){ // 신난 얼굴: 눈웃음(^)
  P(g,ox+9,Y+16,2,2,fur);P(g,ox+8,Y+17,1,1,D);P(g,ox+9,Y+16,2,1,D);P(g,ox+11,Y+17,1,1,D);
  P(g,ox+5,Y+21,1,1,D);P(g,ox+6,Y+22,2,1,'#e85a6e');
 }else{
  const down=t>grr+.55; // 배 내려다보기
  P(g,ox+9,Y+16,2,2,fur);
  // 동그래진 눈(흰자+작은 눈동자)
  const ey=down?Y+16:Y+15;P(g,ox+8,ey,3,3,D);P(g,ox+8,ey,1,1,'#ffffff');if(!down)P(g,ox+10,ey+2,1,1,'#ffffff');
  // 당황 눈썹
  P(g,ox+8,ey-2,1,1,D);P(g,ox+9,ey-2,1,1,D);P(g,ox+10,ey-3,2,1,D);
  // 입: 꾹 다문 물결
  P(g,ox+5,Y+22,1,1,D);P(g,ox+6,Y+21,1,1,D);P(g,ox+7,Y+22,1,1,D);
  // 땀
  sweat(g,ox+22,Y+8+Math.round((t*3)%1*2));if(t>grr+.3)sweat(g,ox+25,Y+13);
  // 놀람 느낌표
  if(t<grr+.9){const k=Math.min(1,(t-grr)/.12);bang(g,ox+2,Y-6-Math.round(3*k),'#ff8a3c');bang(g,ox+8,Y-9-Math.round(3*k),'#ffb02e')}
 }
 // 배 감싸는 앞발(CUT07)
 if(t>=13.4){const w=Math.round(Math.sin(t*22));P(g,ox+8,Y+24+w,4,4,'#6e4638');P(g,ox+9,Y+25+w,2,2,'#fff8ec');P(g,ox+17,Y+24-w,4,4,'#6e4638');P(g,ox+18,Y+25-w,2,2,'#fff8ec');
  // 꼬르륵 진동 물결(빨강 곡선)
  const ph=Math.floor(t*10)%3;for(let s=0;s<3;s++){const r=6+s*3+ph;const c=s==0?'#e0403a':(s==1?'#f06a5a':'#f5a090');
   for(let a=-3;a<=3;a++){P(g,ox+3-r+Math.round(Math.abs(a)*.6),Y+27+a*1,1,1,c);P(g,ox+28+r-Math.round(Math.abs(a)*.6),Y+27+a*1,1,1,c)}}}
}

function tteokEnts(t,T,E,g){
 // 소: 웃으며 '먹으러 오라' 손짓 (앞발 흔들기)
 E.push({sy:TTK.cow[1],d:()=>{const [x,y]=TTK.cow;const hop=(t>16.4&&Math.floor((t-16.4)/.9)%2==0)?Math.round(2*Math.abs(Math.sin((t-16.4)*Math.PI/.45))):0;v40(g,'jcow',x,y,hop);
  const wv=Math.sin(t*12),px=x+11,py=y-24-hop+Math.round(wv*3);P(g,px-1,py-1,6,6,'#462c28');P(g,px,py,4,4,'#fff6ee');P(g,px+1,py+3,2,1,'#f6b4bc');
  // 손짓 잔상
  g.globalAlpha=.5;P(g,px+6,py+1-Math.round(wv*2),1,3,'#ffffff');P(g,px+8,py+1-Math.round(wv*3),1,2,'#ffffff');g.globalAlpha=1;
  if(t>16.6){const k=Math.floor(t*4)%2;bang(g,x-10,y-52-k,'#ff8a3c');bang(g,x-4,y-55,'#ffb02e');bang(g,x+2,y-52+k,'#ff8a3c')}}});
 // 용: 국자로 휘휘
 E.push({sy:TTK.drg[1],d:()=>{const [x,y]=TTK.drg;const b=Math.sin(T*3)>0?-1:0;v40(g,'jdrg',x,y,-b);
  const a=T*4.2,bx=TTK.pot[0]+14+Math.cos(a)*11,by=TTK.pot[1]+2+Math.sin(a)*3.5,hx=x-9,hy=y-20+b;
  // 국자 자루(픽셀 선)
  const n=Math.ceil(Math.hypot(bx-hx,by-hy));for(let s=0;s<=n;s++){const u=s/n,xx=Math.round(lerp(hx,bx,u)),yy=Math.round(lerp(hy,by,u));P(g,xx-1,yy-1,3,3,'#733d2f')}
  for(let s=0;s<=n;s++){const u=s/n,xx=Math.round(lerp(hx,bx,u)),yy=Math.round(lerp(hy,by,u));P(g,xx,yy,1,1,'#c48c58')}
  P(g,Math.round(bx)-3,Math.round(by)-2,7,4,'#3a2f3c');P(g,Math.round(bx)-2,Math.round(by)-1,5,2,'#fff6e6');
  P(g,hx-2,hy-1,4,4,'#4f86c6');P(g,hx-1,hy,2,2,'#8fc8f0')}});
 // 솥 위 보글보글 + 모락모락 김
 E.push({sy:TTK.pot[1]+40,d:()=>{const [cx,cy]=TTK.pot;for(let i=0;i<7;i++){const ph=(T*1.4+hash(i))%1;if(ph>.75)continue;const x=Math.round(cx-24+hash(i*7)*48),y=Math.round(cy-3+hash(i*3)*8);const r=ph<.5?1:2;P(g,x-r,y-r,r*2+1,r*2+1,'#f2e6d0');P(g,x-r+1,y-r,r*2-1,1,'#ffffff');if(ph>.6){P(g,x-r-1,y,1,1,'#ffffff');P(g,x+r+1,y,1,1,'#ffffff')}}
  steam(g,cx,cy-6,T,46,46,70,3)}});
}

function jeonEnts(t,T,E,g){
 const [tx,ty]=JEON.tab;const stolen=t>=20.75;
 // 철판 위 전 4장: 클로즈업에선 고해상 픽셀로 다시 그림
 E.push({sy:569.5,d:()=>{
  if(stolen){const [jx,jy]=JEON.j[3];P(g,jx-6,jy-3,12,7,'#4c4258');P(g,jx-5,jy-3,10,1,'#322c3c')}
  if(t<19.5){ // CUT09 ECU — 철판 열기 + 고해상 전
   JEON.j.forEach(([jx,jy],i)=>{const [sx,sy]=W2S(jx,jy);});
  }}});
 // 돼지 엄마
 if(t<24.5)E.push({sy:571,d:()=>{const [x,y]=JEON.mom;
  if(t<22){const dn=Math.sin(T*9)>0?1:0;v40(g,'mom',x,y-1+dn,0,false)} // 고개 숙여 열심히 굽기
  else if(t<22.7){v40(g,'mom',x,y-1,0,false);if(t>22.12){bang(g,x-2,y-52,'#ff5a4a')}}
  else{v40(g,'momA',x,y-1,0,false);momShout(g,x,y-1,t)}}});
 // 호랑이(월드에 있는 모습: CUT11-A, 11-C)
 if(t>=22&&t<24.5)E.push({sy:575,d:()=>{const x=288,y=560;let lift=0;
  if(t>=23.55&&t<24.25)lift=Math.round(26*Math.sin(Math.PI*(t-23.55)/.7));
  v40(g,t<22.12?'tig':'tigS',x,y,lift);
  if(t>=22.12){const k=t<22.7?0:1;bang(g,x-1,y-50-lift-k*2,'#ff8a3c');if(t>23.5){bang(g,x-7,y-48-lift,'#ffb02e');bang(g,x+5,y-48-lift,'#ffb02e')}}
  // 손에 든 전
  if(t<23.62){P(g,x-12,y-20-lift,9,5,'#733d2f');P(g,x-11,y-19-lift,7,3,'#f4c454');P(g,x-9,y-19-lift,2,1,'#96c86e')}
  // 점프 효과
  if(t>=23.55&&t<23.9){const k=(t-23.55)/.35;g.globalAlpha=1-k;for(let s=0;s<6;s++){const a=s/6*6.28;P(g,Math.round(x+Math.cos(a)*(10+k*10)),Math.round(y+Math.sin(a)*(2+k*3)),2,1,'#ffffff')}g.globalAlpha=1}
 }});
 // CUT11-C: 날아오르는 전(월드px, 작게)
 if(t>=23.62&&t<24.5)E.push({sy:1e6-10,d:()=>{const u=(t-23.62)/.88;const x=276+u*4,y=540-u*120-u*u*10;const r=Math.floor(u*16)%4;
  P(g,Math.round(x)-5,Math.round(y)-3,11,7,'#733d2f');P(g,Math.round(x)-4,Math.round(y)-2,9,5,r<2?'#f4c454':'#d69634');P(g,Math.round(x)-2,Math.round(y)-2,2,1,'#96c86e');P(g,Math.round(x)+1,Math.round(y),2,1,'#96c86e');
  for(let s=0;s<4;s++)P(g,Math.round(x-6+s*4),Math.round(y+6+s%2*3),1,3,'rgba(255,255,255,.7)')}});
 // 클로즈업 배경 눌러주기
 if(t>=22.7&&t<23.5)E.push({sy:570.5,d:()=>{const V=window.__VIEW;g.fillStyle='rgba(58,47,91,.18)';g.fillRect(V[0]-2,V[1]-2,V[2]+4,V[3]+4)}});
}
// 화난 돼지 엄마: 입 크게 벌려 호통 + 분노 표시 + 콧김
function momShout(g,x,y,t){const ox=x-16,oy=y-38;const open=t>22.95;
 if(open){P(g,ox+12,oy+30,8,4,'#35222a');P(g,ox+11,oy+31,10,2,'#35222a');P(g,ox+13,oy+32,6,2,'#e85a6e');P(g,ox+14,oy+33,4,1,'#ff8fa3')}
 // 분노 마크(빨강 십자 꺾쇠)
 const ax=ox+25,ay=oy+5,k=Math.floor(t*12)%2;const R='#e0403a';P(g,ax,ay+k,2,1,R);P(g,ax+1,ay+1+k,1,1,R);P(g,ax+4,ay+k,2,1,R);P(g,ax+4,ay+1+k,1,1,R);P(g,ax,ay+4+k,2,1,R);P(g,ax+1,ay+3+k,1,1,R);P(g,ax+4,ay+4+k,2,1,R);P(g,ax+4,ay+3+k,1,1,R);
 // 콧김
 if(open){const u=((t-22.95)*3)%1;g.globalAlpha=1-u;P(g,Math.round(ox+6-u*6),oy+27,2,2,'#ffffff');P(g,Math.round(ox+24+u*6),oy+27,2,2,'#ffffff');g.globalAlpha=1}
}

// =========================================================================
// 화면 좌표 오버레이
// =========================================================================
function post(g,t){const W=1920,H=1080,T=gt(t);
 // CUT03 전후: 카메라 앞을 스쳐 지나가는 큰 구름(하강감)
 if(t>3.2&&t<6.2){[[-260,0,6,1.0],[1180,.2,7,1.1]].forEach((c,i)=>{const cc=CLOUDS[i*3+1];if(!cc)return;const u=(t-3.2-c[1]*2)/2.2;if(u<0||u>1)return;const y=lerp(H+60,-cc.c.height*c[2]-80,sm(0,1,u));g.imageSmoothingEnabled=false;g.globalAlpha=.95;g.drawImage(cc.c,c[0],y,cc.c.width*c[2],cc.c.height*c[2]);g.globalAlpha=1})}
 // CUT04-B/C: 전경 소나무 데마이 (카메라 하강에 따라 아래→위로 통과, 8.3초에 화면 완전히 가림)
 if(t>7.45&&t<9.15)pineWall(g,t);
 // CUT06 '꼬르륵~'
 if(t>12.45&&t<13.6){const c=pxText('꼬르륵~','#ff7a3c','#5a2a2a','#ffd9a0');const k=6,wob=Math.round(Math.sin(t*30)*4),pop=t<12.55?Math.round((t-12.45)/.1*k):k;g.imageSmoothingEnabled=false;const kk=t<12.55?pop:8;g.drawImage(c,170+wob,760-Math.round((t-12.45)*30),c.width*kk,c.height*kk)}
 // CUT07 '꾸르르륵'
 if(t>13.6&&t<14.4){const c=pxText('꾸르륵','#ff5a4a','#5a2a2a');g.drawImage(c,1280,180+Math.round(Math.sin(t*40)*5),c.width*7,c.height*7)}
 // CUT09: 지글지글 고해상 전 + 기름방울
 if(t>=18&&t<19.5)jeonECU(g,t);
 // CUT10: 전경 호랑이 뒷모습 + 손 뻗기
 if(t>=19.5&&t<22)tigerOTS(g,t);
 // CUT11-A '앗!'
 if(t>=22.12&&t<22.7){const c=pxText('앗!','#ffffff','#5a2a2a');g.drawImage(c,1290,190,c.width*6,c.height*6)}
 // CUT11-B 호통 집중선
 if(t>=22.95&&t<23.5)speedLines(g,t,960,520,'#ffffff');
 // CUT11-C 효과음 글자
 if(t>=23.5&&t<24.5){const c=pxText('폴짝!','#ffd36a','#5a2a2a');const u=sm(23.55,23.75,t);g.drawImage(c,1150,330-Math.round(u*40),c.width*6,c.height*6)}
 // CUT12 전 추적 → 슬로모션 → 프레임 아웃
 if(t>=24.5&&t<29.2)jeonFly(g,t);
 // CUT12-C 로고
 if(t>=28.55)logo(g,t);
 // 화면 눈(두 겹, 슬로모션 반영)
 snowLayer(g,t);
 // 비네팅(디더링)
 vignette(g);
}
function pineWall(g,t){
 // 전경 나무벽: 위 가장자리(소나무 잎) + 가운데 꽉 찬 잎 덩어리 + 아래 가장자리
 const u=sm(7.45,9.15,t),k=Math.pow(u,1.08);const total=1080+2700;const top=lerp(1080,-2700+0,k);
 g.save();g.imageSmoothingEnabled=false;
 const S=7;const bp=A.bigpine;
 // 꽉 찬 가운데(진녹 잎 패턴)
 const midTop=top+520,midH=1500;
 g.fillStyle='#2d5245';g.fillRect(0,Math.round(midTop),1920,midH);
 // 잎 질감: 소나무 덩어리들을 촘촘히
 const pads=['pine3','pine4','pine7','pine8','pine2','pine6'];
 for(let r=0;r<9;r++)for(let c=0;c<6;c++){const im=A[pads[(r*5+c)%6]];if(!im.complete)continue;const s=S-1+(r+c)%2;const x=c*360-140+(r%2)*180+Math.round(hash(r*9+c)*60);const y=Math.round(top+r*235-40);g.drawImage(im,x,y,im.width*s,im.height*s)}
 // 위·아래 가장자리 큰 소나무
 if(bp.complete){g.drawImage(bp,0,0,274,150,-20,Math.round(top-90),274*S,150*S);g.save();g.translate(1920,0);g.scale(-1,1);g.drawImage(bp,0,0,274,150,-60,Math.round(top+1900),274*S,150*S);g.restore()}
 // 앞쪽은 살짝 어둡게(카메라에 가까운 전경)
 g.globalAlpha=.18;g.fillStyle='#1f2a3a';g.fillRect(0,Math.max(0,Math.round(top-100)),1920,Math.max(0,Math.min(1080,Math.round(top+2700))-Math.max(0,Math.round(top-100))));g.globalAlpha=1;
 g.restore()}
function jeonECU(g,t){const T=gt(t);
 JEON.j.forEach(([jx,jy],i)=>{const [sx,sy]=W2S(jx,jy);const Z=window.__CAM.z;const brown=sm(18,19.5,t);
  drawJeonHD(g,sx,sy,Z*6.2,Math.round(Z/3),i*.9+.3,.62,i*3+1);
  // 노릇해지는 가장자리 하이라이트
  g.globalAlpha=.25*brown;g.fillStyle='#c97a2c';g.globalAlpha=1;
  // 기름방울 톡톡
  for(let k=0;k<7;k++){const ph=(T*2.2+hash(i*10+k))%1;if(ph>.5)continue;const a=hash(i*20+k)*6.28,rr=Z*(5+hash(k+i)*3),px=sx+Math.cos(a)*rr,py=sy+Math.sin(a)*rr*.6-ph*Z*6,s=Math.round(Z/3);P(g,Math.round(px),Math.round(py),s,s,'#fff3c4');if(ph<.15)P(g,Math.round(px)+s,Math.round(py)-s,s,s,'#ffffff')}
 });
 // 김
 for(let i=0;i<40;i++){const ph=(T*.5+hash(i))%1;const x=200+hash(i*3)*1520+Math.sin(T*2+i)*30*ph,y=900-ph*900;const s=Math.round(window.__CAM.z/3)*(ph<.4?3:2);g.globalAlpha=(1-ph)*.55;P(g,Math.round(x),Math.round(y),s*2,s,'#ffffff');P(g,Math.round(x)+s/2,Math.round(y)-s,s,s,'#ffffff');}g.globalAlpha=1;
 // 지글지글
 const c=pxText('지글지글','#ffe896','#733d2f');const k=5;g.drawImage(c,1380+Math.round(Math.sin(t*45)*3),120,c.width*k,c.height*k);
}
function tigerOTS(g,t){const Z=window.__CAM.z,T=gt(t);const im=A.tigerW;if(!im.complete)return;
 // 전경(카메라 가까이) — 월드 배율보다 2.3배 크게
 const s=Z*2.3,peek=(t>19.9&&t<20.5)?Math.round(Math.sin((t-19.9)*Math.PI/.6)*1):0;
 const bx=1480+peek*40,by=1080+s*7;
 g.imageSmoothingEnabled=false;
 // 손 뻗기(어깨 → 맨 오른쪽 전) 20.25~20.75 뻗고, 20.75~21.3 거두기, 21.3~ 입으로
 const [jx,jy]=JEON.j[3];const [tx,ty]=W2S(jx,jy);const sh=[bx-s*7,by-s*21];
 let u=0;if(t>20.25&&t<20.75)u=sm(20.25,20.75,t);else if(t>=20.75&&t<21.35)u=1-sm(20.75,21.35,t)*.85;else if(t>=21.35)u=.15;
 const hx=lerp(sh[0],tx,u),hy=lerp(sh[1],ty,u);
 const drawArm=()=>{if(u<=0.02)return;const n=Math.ceil(Math.hypot(hx-sh[0],hy-sh[1])/s*1.3);const ps=Math.round(s);
  for(let pass=0;pass<2;pass++)for(let i=0;i<=n;i++){const v=i/n,x=lerp(sh[0],hx,v),y=lerp(sh[1],hy,v);const r=pass?4:5;
   g.fillStyle=pass?(Math.floor(v*7)%3==1?'#8a4a20':'#f5a742'):'#5a3220';g.fillRect(Math.round(x-r*ps/2),Math.round(y-r*ps/2),r*ps,r*ps)}
  // 앞발
  P(g,Math.round(hx-2*ps),Math.round(hy-2*ps),4*ps,4*ps,'#5a3220');P(g,Math.round(hx-1.5*ps),Math.round(hy-1.5*ps),3*ps,3*ps,'#fff3dc');
  if(t>=20.75){P(g,Math.round(hx-3*ps),Math.round(hy-2.5*ps),6*ps,3*ps,'#733d2f');P(g,Math.round(hx-2.5*ps),Math.round(hy-2*ps),5*ps,2*ps,'#f4c454');P(g,Math.round(hx-1*ps),Math.round(hy-2*ps),ps,ps,'#96c86e')}};
 drawArm();
 // 뒷모습(시트 4번째 줄 = 뒤)
 const f=Math.floor(T*3)%2?0:2;g.drawImage(im,f*32,96,32,32,Math.round(bx-16*s),Math.round(by-30*s),32*s,32*s);
 // 먹기
 if(t>21.35){const k=Math.floor(t*8)%2;const c=pxText('냠','#ffffff','#5a2a2a');g.drawImage(c,bx-s*20,by-s*38-k*8,c.width*5,c.height*5)}
 // 살금살금 음표
 if(t<20.3){const c=pxText('살금','#fbead5','#5a2a2a');g.globalAlpha=.9;g.drawImage(c,bx-s*26,by-s*36+Math.round(Math.sin(t*8)*6),c.width*4,c.height*4);g.globalAlpha=1}
}
function speedLines(g,t,cx,cy,c){const k=Math.floor(t*24);for(let i=0;i<34;i++){const a=i/34*6.283+hash(i+k)*.15,r0=460+hash(i*3+k)*120,r1=r0+200+hash(i+k*2)*260;const n=10;for(let s=0;s<n;s++){const u=s/n,x=cx+Math.cos(a)*lerp(r0,r1,u),y=cy+Math.sin(a)*lerp(r0,r1,u)*.62;const w=Math.round(12*(1-u))+3;g.globalAlpha=.75;P(g,Math.round(x/6)*6,Math.round(y/6)*6,w,w,c)}}g.globalAlpha=1}
function jeonFly(g,t){
 // 12-A 정상속도로 튀어오르며 빠르게 커짐 → 12-B 슬로모션 회전 → 12-C 위로 빠짐
 const T2=gt(t)-gt(24.5);
 let x=960,y,R;
 const uA=sm(24.5,26.1,t);R=lerp(70,330,Math.pow(uA,1.4));
 y=lerp(620,520,uA);
 if(t>=28.25){const u=sm(28.25,28.95,t);y=lerp(520-(gt(28.25)-gt(26.1))*14,-460,u)}
 else if(t>26.1)y=520-(gt(t)-gt(26.1))*14;
 const rot=T2*2.6,tilt=.55+.4*Math.sin(T2*1.9);
 const ps=Math.max(6,Math.round(R/26/2)*2);
 // 잔상(빠른 구간)
 if(t<25.9){for(let k=3;k>0;k--){g.globalAlpha=.12*k;drawJeonHD(g,x,y+k*R*.35,R*.95,ps,rot-k*.25,tilt,7);}g.globalAlpha=1}
 drawJeonHD(g,Math.round(x),Math.round(y),R,ps,rot,tilt,7);
 // 반짝이 + 기름 광택 입자
 if(t>25.6){const T=gt(t);for(let i=0;i<14;i++){const a=hash(i)*6.28+T*.6,rr=R*(1.15+hash(i+3)*.5);const s=6*(1+Math.floor(hash(i+7)*2));const tw=(Math.sin(T*5+i*2)+1)/2;if(tw<.3)continue;
  const sx=Math.round((x+Math.cos(a)*rr)/6)*6,sy=Math.round((y+Math.sin(a)*rr*.8)/6)*6;g.fillStyle='#fff6c8';g.fillRect(sx-s*2,sy,s*4+6,6);g.fillRect(sx,sy-s*2,6,s*4+6);g.fillStyle='#ffffff';g.fillRect(sx,sy,6,6)}}
 // 휙 바람선(빠른 구간)
 if(t<26){for(let i=0;i<10;i++){const xx=Math.round((x-R*1.3+hash(i)*R*2.6)/6)*6,len=120+hash(i+2)*220;g.globalAlpha=.55;P(g,xx,Math.round(y+R*.9+hash(i+5)*120),6,Math.round(len/6)*6,'#ffffff')}g.globalAlpha=1}
}
function logo(g,t){const im=A.logo;if(!im.complete)return;const u=sm(28.55,28.85,t);
 // 픽셀 계단식으로 커지는 등장
 const steps=[5,9,13,17,15];const sIdx=Math.min(steps.length-1,Math.floor((t-28.55)/.07));const s=t>28.9?15:steps[sIdx];
 const w=im.width*s,h=im.height*s,x=Math.round(960-w/2),y=Math.round(430-h/2+(1-u)*20);
 g.imageSmoothingEnabled=false;
 // 받침 그림자
 g.fillStyle='rgba(58,47,91,.28)';g.fillRect(x+s,y+h,w-2*s,s*2);
 // 매화 장식(양쪽)
 const fl=(fx,fy,k)=>{const q=6;const pet='#ffd3e2',dk='#e88aa8';[[0,-2],[2,0],[0,2],[-2,0]].forEach(([a,b])=>{P(g,fx+a*q-q,fy+b*q-q,q*2,q*2,dk);P(g,fx+a*q-q+q/2,fy+b*q-q+q/2,q,q,pet)});P(g,fx-q/2,fy-q/2,q,q,'#ffd36a')};
 if(t>28.85){fl(x-36,y+18,1);fl(x-60,y+60,2);fl(x+w+36,y+18,1);fl(x+w+60,y+60,2)}
 g.drawImage(im,x,y,w,h);
 // 리본: 설날 시즌 업데이트
 if(t>29.0){const v=sm(29,29.25,t);const c=pxText('설날 시즌 업데이트','#fff6e6','#6e3a5a');const k=5;const rw=c.width*k+80,rh=c.height*k+8;const rx=Math.round(960-rw/2),ry=y+h+30-Math.round((1-v)*12);
  g.globalAlpha=v;P(g,rx,ry,rw,rh,'#6e3a5a');P(g,rx+6,ry+6,rw-12,rh-12,'#d9668f');P(g,rx+6,ry+6,rw-12,6,'#f29bb7');
  P(g,rx-30,ry+12,36,rh-12,'#b04c74');P(g,rx-42,ry+12,12,rh-24,'#b04c74');P(g,rx+rw-6,ry+12,36,rh-12,'#b04c74');P(g,rx+rw+30,ry+12,12,rh-24,'#b04c74');
  g.drawImage(c,rx+40,ry+4,c.width*k,c.height*k);g.globalAlpha=1}
 // 반짝임
 const T=gt(t);for(let i=0;i<10;i++){const tw=(Math.sin(T*4+i*1.9)+1)/2;if(tw<.4)continue;const sx=Math.round((x-60+hash(i)*(w+120))/6)*6,sy=Math.round((y-40+hash(i+4)*(h+80))/6)*6,s=6*(1+(i%2));g.fillStyle='#fff6c8';g.fillRect(sx-s*2,sy,s*4+6,6);g.fillRect(sx,sy-s*2,6,s*4+6);g.fillStyle='#fff';g.fillRect(sx,sy,6,6)}
}
function snowLayer(g,t){const T=gt(t);const W=1920,H=1080;
 const dense=(t>=12&&t<15)||(t>=18&&t<19.5)||(t>=22.7&&t<23.5)?.4:1;
 for(let i=0;i<Math.round(90*dense);i++){const big=i%4==0,s=big?6:(i%3?3:4)*1,sp=big?70:40+hash(i)*30;
  const x=Math.round(((hash(i)*W+Math.sin(T*.8+i)*30)%W+W)%W/3)*3,y=Math.round(((hash(i+99)*H+T*sp)%(H+40))-20);
  g.globalAlpha=big?.95:.8;g.fillStyle='#ffffff';if(big){P(g,x+s,y,s,s*3,'#ffffff');P(g,x,y+s,s*3,s,'#ffffff');P(g,x+s,y+s,s,s,'#e6dcf6')}else g.fillRect(x,y,s,s)}g.globalAlpha=1}
let vigC=null;
function vignette(g){const gr=g.createRadialGradient(960,540,520,960,540,1150);gr.addColorStop(0,'rgba(58,47,91,0)');gr.addColorStop(1,'rgba(58,47,91,.22)');g.fillStyle=gr;g.fillRect(0,0,1920,1080);return;if(!vigC){vigC=document.createElement('canvas');vigC.width=320;vigC.height=180;const x=vigC.getContext('2d'),d=x.createImageData(320,180);
  for(let j=0;j<180;j++)for(let i=0;i<320;i++){const u=(i-160)/160,v=(j-90)/90,r=Math.hypot(u*.9,v);const k=cl((r-.78)/.5,0,1)*.5;const th=(BAY[(j%4)*4+(i%4)]+.5)/16;const on=k*1.6>th?1:0;const p=(j*320+i)*4;if(on){d.data[p]=58;d.data[p+1]=47;d.data[p+2]=91;d.data[p+3]=Math.round(60+k*80)}}
  x.putImageData(d,0,0)}
 g.imageSmoothingEnabled=false;g.drawImage(vigC,0,0,1920,1080)}

// =========================================================================
// 프레임 진입점
// =========================================================================
const HIDE={plaza:[340,408],tteok:[225],jeon:[171,170,206]};
window.TR={ready:()=>Object.values(A).every(i=>i.complete)&&document.fonts.check('16px Unifont'),
 init(){buildSky();initClouds();window.__NOYUT=1;window.__NOSPEC=1;window.__NOGP=1;
  window.__ZF=(n,a)=>HIDE[n]?a.filter(e=>!HIDE[n].includes(Math.round(e.sy))):a},
 frame(t){window.__T=t;window.__CAM=camAt(t);
  window.__EXTRA=(E,vis,g)=>ents(t,E,g);window.__POST=g=>{g.save();g.setTransform(1,0,0,1,0,0);post(g,t);g.restore()};
  window.__step(10000+gt(t)*1000)}};
})();
