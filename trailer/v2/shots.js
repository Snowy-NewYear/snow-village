// 눈꽃마을 설날 트레일러 v2 — 게임 원본 에셋(캐릭터는 Scale2x+음영, 소품은 원본 그대로)으로 새로 구성한 컷 연출
// 640x360 도트 격자에 그리고, 인코딩할 때 3배 nearest 확대 → 1920x1080
(()=>{
const W=640,H=360;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u;
const sm=(a,b,t)=>{const u=cl((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const eo=(a,b,t)=>{const u=cl((t-a)/(b-a),0,1);return 1-Math.pow(1-u,3)};
const ei=(a,b,t)=>{const u=cl((t-a)/(b-a),0,1);return u*u*u};
const hash=BG.hash,R=Math.round;
// 슬로모션 시간표(오디오와 같은 곡선)
const SPD=t=>{if(t<25.7)return 1;if(t<26.2)return lerp(1,.3,sm(25.7,26.2,t));if(t<28.0)return .3;if(t<28.6)return lerp(.3,1,sm(28,28.6,t));return 1};
const GT=[0];for(let i=1;i<=31*120;i++)GT.push(GT[i-1]+SPD(i/120)/120);
const gt=t=>GT[Math.min(GT.length-1,Math.round(t*120))];

// ---------- 에셋
const WR='/world/',SP='/trailer/v2/sp/';
const M={};
['dog','dog_L','dog_D','dog_O','mom','mom_O','mom_a','tiger','tiger_s','tiger_b','jcow','jdrg','monkey','pig','sheep','rabbit','cow','horse','chicken','gp'].forEach(k=>M[k]=SP+k+'.png');
// 파노라마용 원본 크기 마을 주민
[['o_rabbit','kite/v_rabbit'],['o_sheep','lantern/v_sheep'],['o_horse','lantern/v_horse'],['o_chicken','lantern/v_chicken'],['o_pig','lantern/v_pig'],['o_monkey','lantern/v_monkey'],['o_dog','jeon/v_dog'],['o_tiger','jeon/v_tiger']].forEach(([k,p])=>M[k]=WR+p+'.png');
M.skyfull=SP+'sky_full.png';
Object.assign(M,{hall:'merge/hall_ref',pineBig:'merge/bigpine_src',pine3:'pond/o_pine3',pine0:'pond/o_pine0',mpine0:'market/o_pine0',mpine2:'market/o_pine2',plum:'pond/o_plum',plumA:'market/o_plumA',
 hanok:'jeon/o_hanok',hut:'lantern/o_hut',houseL:'market/o_house_l',hanokB:'market/o_hanok_b',pav:'pond/o_pavilion',camel:'market/o_camellia',jangdok:'market/o_jangdok',
 kstall:'kite/o_kstall',lstall:'lantern/o_stall',ltab:'lantern/o_tab',lA:'lantern/o_lA',lB:'lantern/o_lB',flyA:'lantern/o_flyA',flyB:'lantern/o_flyB',lamp:'jeon/o_lamp',llamp:'lantern/o_lamp',
 kA:'kite/o_kA',kB:'kite/o_kB',kC:'kite/o_kC',mat:'market/o_mat0',
 house:'tteok/o_house',caul:'tteok/o_cauldron',chim:'tteok/o_chimney',jar3:'tteok/o_jar3',jang1:'tteok/o_jang1',fire:'tteok/o_firewood',fence:'tteok/o_fence',hangL:'tteok/o_hangL',well:'tteok/o_well',hay:'tteok/o_haystack',
 stove:'jeon/o_stove',jtab:'jeon/o_jtab',jrow:'jeon/o_jrow',jpile:'jeon/o_jpile',rtab:'jeon/o_rtab',stab:'jeon/o_stab'});
for(const k in M)if(!M[k].startsWith('/'))M[k]=WR+M[k]+'.png';
const S=(k,x,y,n,o)=>PX.spr(k,R(x),R(y),n,o);

// ---------- 공용 연출
function txt(s,size,fg,ol,x,y,o){o=o||{};const c=PX.text(s,R(size),fg,ol,o.sh===undefined?'#3a2a4a':o.sh);PX.blit(c,R(x-c.width/2),R(y-c.height/2))}
function shadow(x,y,w){PX.ell(x,y,w/2,Math.max(2,w/12),'#dcd4ec',null,0)}
function note(x,y,c){PX.ell(x,y,3,2.4,c,'#4a2c2a',1,-.3);PX.line(x+2.5,y-1,x+2.5,y-12,.6,'#4a2c2a',null,0);PX.line(x+2.5,y-12,x+6,y-9,.7,'#4a2c2a',null,0)}
function sweat(x,y,s){PX.ell(x,y+s*.6,s*1.0,s*1.4,'#8fd0ff','#3f6fb0',1);PX.ell(x-s*.3,y+s*.2,s*.3,s*.4,'#ffffff',null,0)}
function bang(x,y,s,c){c=c||'#ffd36a';PX.poly([[x-s*1.4,y-s*7],[x+s*1.4,y-s*7],[x+s*.7,y-s*1.8],[x-s*.7,y-s*1.8]],c,'#4a2c2a',2);PX.ell(x,y,s*1.1,s*1.1,c,'#4a2c2a',2)}
function vein(x,y,s,t){const k=(Math.floor(t*10)%2)*s*.3;const R2='#e0403a';[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{PX.line(x+a*.7*s,y+b*.7*s,x+a*2.2*s+k*a,y+b*.7*s,.55*s,R2,'#4a2c2a',1);PX.line(x+a*.7*s,y+b*.7*s,x+a*.7*s,y+b*2.2*s+k*b,.55*s,R2,'#4a2c2a',1)})}
function sparkle(x,y,s,c){c=c||'#fff6c8';PX.rect(x-s*2,y,s*4+1,1,c);PX.rect(x,y-s*2,1,s*4+1,c);PX.rect(x-1,y-1,3,3,'#ffffff')}
function steam(x,y,t,n,w,hgt,seed){for(let i=0;i<n;i++){const u=((t*.45+hash(i*3+seed))%1);const px=x+(hash(i+seed)-.5)*w+Math.sin(t*2+i)*6*u;const py=y-u*hgt;const r=3+u*9;const a=(1-u)*.55*Math.min(1,u*6);
 PX.part([px-r,py-r,px+r,py+r],PX.ellIn(px,py,r,r*.8),(a2,b2)=>PX.bay(a2,b2)<a?'#ffffff':null,null,0)}}
function hspeed(t,dens,col){for(let i=0;i<dens;i++){const y=R(hash(i*7.1+Math.floor(t*20)*.37)*H);const x=R(hash(i*3.3+Math.floor(t*20))*W);const l=40+hash(i)*120;PX.rect(x-l/2,y,l,1,col||'#ffffff')}}
function vspeed(t,dens,col,a){for(let i=0;i<dens;i++){const x=R(hash(i*7.1)*W);const y=R(((hash(i*3.3)*H*2+t*900)%(H+200))-100);const l=30+hash(i)*80;PX.drect(x,y,1,l,col||'#ffffff',a||.6)}}
function groundFill(y,c,c2){PX.rect(0,y,W,H-y,c);if(c2)for(let i=0;i<60;i++){const x=hash(i*5.3)*W,yy=y+4+hash(i*2.1)*(H-y);PX.rect(x,yy,6+hash(i)*10,1,c2)}}
// 연 꼬리
// 네모연(게임 drawKite의 type0 도안을 픽셀 그대로) → 스프라이트로 한 번 만들어 둠
function mkRectKite(name,c1,c2){if(PX.SPR[name])return;const w=16,h=24,d=new Uint32Array(w*h);const F=(x,y,ww,hh,c)=>{c=PX.col(c);for(let j=y;j<y+hh;j++)for(let i=x;i<x+ww;i++)d[(j+12)*w+(i+8)]=c};
 F(-8,-12,16,24,'#3a2640');F(-7,-11,14,22,'#fdf3d8');F(-7,-11,14,6,c1);F(-7,8,14,3,c2);F(-2,-4,4,8,c1);F(-4,-2,8,4,c1);F(-3,-3,6,6,c1);F(-2,-2,4,4,'#fdf3d8');F(-1,-1,2,2,c1);F(0,0,1,1,'#ffd04a');PX.SPR[name]={w,h,d}}
const KC={kb:['#4a8fe0','#bfe0ff'],kp:['#f2679c','#ffd0e2'],ky:['#f5c542','#e8962c'],kg:['#5fb08e','#bff0d6']};
// 연줄: 은은하게(점선 디더, 하늘보다 조금 진한 보라)
function kstring(ax,ay,bx,by,t,seed){const n=Math.ceil(Math.hypot(bx-ax,by-ay));const c=PX.col('#8c7cae');for(let i=0;i<=n;i++){const u=i/n;const sag=Math.sin(u*Math.PI)*(18+Math.sin(t*.8+seed)*4);const x=Math.round(ax+(bx-ax)*u+sag*.6),y=Math.round(ay+(by-ay)*u+sag*.25);if(PX.bay(x,y)<.55)PX.pset(x,y,c)}}
function kite(k,x,y,t,seed,anchor){const sw=Math.sin(t*1.7+seed)*.12;const n=2;x=R(x);y=R(y);
 if(anchor)kstring(x,y+(KC[k]?22:20),anchor[0],anchor[1],t,seed);
 if(KC[k]){mkRectKite(k,...KC[k]);S(k,x,y,n,{ay:.5,rot:sw});const tail=(ox,c)=>{for(let j=0;j<9;j++)PX.rect(R(x+ox*n+Math.sin(t*3+j*.7+seed+ox)*3*n/2-n),R(y+12*n+j*2.5*n),2*n,3*n,c)};tail(-3,KC[k][0]);tail(3,KC[k][1])}
 else{S(k,x,y,n,{ay:.5,rot:sw});const tl=[];for(let i=0;i<14;i++)tl.push([x+Math.sin(t*3.2+i*.6+seed)*(2+i*.9)-i*.6,y+28+i*5]);PX.pline(tl,1.2,seed%2?'#e85a6e':'#3f5fae',null,0);for(let i=2;i<14;i+=3)PX.ell(tl[i][0],tl[i][1],2.4,1.6,'#ffd36a','#4a2c2a',1)}}
// 전(고해상 도트): 그리드 1px 단위 절차적
function jeon(cx,cy,R0,rot,tilt,seed){const N=Math.ceil(R0)+2,cr=Math.cos(rot),sr=Math.sin(rot);tilt=Math.max(.08,tilt);
 // 두께
 const th=Math.max(1,R(R0*.12*(1-tilt)+1));
 for(let i=-N;i<=N;i++){const uu=i/R0;if(Math.abs(uu)>.99)continue;const yb=Math.sqrt(1-uu*uu)*R0*tilt;PX.rect(cx+i,cy+yb-1,1,th+1,'#b8692a');PX.pset(cx+i,cy+yb+th,PX.col('#733d2f'))}
 for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const ly=j/tilt;const u=(i*cr+ly*sr)/R0,v=(-i*sr+ly*cr)/R0;const r=Math.hypot(u,v);const wob=.96+.04*Math.sin(Math.atan2(v,u)*7+seed);if(r>wob+.07)continue;let c;
  if(r>wob)c='#733d2f';else if(r>wob-.1)c=hash(i*3+j*7+seed)<.5?'#c97a2c':'#d68a32';
  else{const n=hash(Math.floor(u*9)*31+Math.floor(v*9)*17+seed);c=n<.12?'#e9a943':(n<.2?'#c97a2c':'#f4c454');if(n>.93)c='#ffe896';
   const d1=Math.abs((u*.8+v*.6)*3.2+.35-Math.round((u*.8+v*.6)*3.2+.35)),al=(-u*.6+v*.8);if(d1<.09&&Math.abs(al)<.62)c=d1<.045?'#5f9a45':'#96c86e';
   const rx=u*5+seed,ry=v*5;if(hash(Math.floor(rx)*13+Math.floor(ry)*29)<.07&&((rx-Math.floor(rx))-.5)**2+((ry-Math.floor(ry))-.5)**2<.06)c='#e0403a';
   if((u+.35)**2+(v+.4)**2<.03&&hash(i+j*5)<.8)c='#fff3c4'}
  PX.pset(cx+i,cy+j,PX.col(c))}}
// 윷가락
function yut(x,y,a,flat){const L=22,w=5.6,c=Math.cos(a),s=Math.sin(a);const P=(u,v)=>[x+u*c-v*s,y+u*s+v*c];
 PX.poly([P(-L,-w),P(L,-w),P(L+1.5,0),P(L,w),P(-L,w),P(-L-1.5,0)],flat?'#f6e2b4':'#cf9a5c','#6e4638',1);
 if(flat){[-8,0,8].forEach(u=>{const a1=P(u-2,-1.6),b1=P(u+2,1.6),a2=P(u-2,1.6),b2=P(u+2,-1.6);PX.px1(a1[0],a1[1],b1[0],b1[1],'#8a5a3a');PX.px1(a2[0],a2[1],b2[0],b2[1],'#8a5a3a')})}
 else{const a1=P(-L+2,-1.4),b1=P(L-2,-1.4);PX.px1(a1[0],a1[1],b1[0],b1[1],'#e8b878')}}

// ================= CUT 01~04: 하늘 → 연 → 마을 전경 → 소나무 데마이
// 구름: [오프닝(L=620)일 때 화면 x, y, 폭, 높이, 시드, 흐르는 속도, 시차]
const CLOUDS=[[110,250,190,30,1,3,.42],[430,205,230,34,4,2.4,.45],[300,300,150,24,7,3.6,.4],[600,280,170,26,2,2.8,.43],
 [60,120,150,24,9,2,.36],[330,90,200,30,3,1.8,.34],[560,140,130,20,5,2.2,.37],[200,30,120,18,6,1.5,.3],[480,20,160,22,8,1.4,.31],
 [150,-120,170,26,11,1.6,.25],[470,-170,200,28,12,1.3,.24],[620,-60,120,18,13,2,.27]];
// 월드맵 하늘(sky_top.png 원본 그대로, 2배). 그림 위쪽은 맨 윗색으로 이어 칠함
function worldSky(L,cx,t){PX.clear('#7684c8');GSK.stars(t,-200+L*.3,40);S('skyfull',R(-900-cx*.3),R(424+L*.11),2,{ax:0});}
function skyLayer(hz,t,L){GSK.sky(hz,560);GSK.stars(t,L*.25);GSK.sun(505,R(205-620*.35+L*.35),26);
 CLOUDS.forEach(([x,y,w,h,sd,sp,p])=>{const yy=y-620*p+L*p;if(yy<-40||yy>H+40)return;GSK.cloud(((x+t*sp*6+80)%800)-80,yy,w,h,sd)})}
const HOP=(t,ph,f)=>Math.abs(Math.sin(t*(f||5)+ph));
function village(t){
 const L=t<2?lerp(640,600,t/2):(t<4?lerp(600,330,sm(2,4,t)):(t<6.5?lerp(330,0,sm(4,6.5,t)):lerp(0,-12,sm(6.5,8.6,t))));
 const cx=lerp(0,300,ei(6.3,8.6,t)*.6+sm(6.3,8.6,t)*.4);
 worldSky(L,cx,t);
 // 연: 2초부터 바람 타고 화면 안으로
 const kin=1-eo(1.4,3.4,t);
 // 높이 제각각: [종류, x, 지평선 위 높이, 시드]
 [['kb',95,-430,0],['kA',205,-250,1],['kp',330,-360,2],['ky',455,-205,3],['kC',540,-470,4],['kg',610,-300,5]].forEach(([k,x,y,s],i)=>{const kx=x+kin*(260+i*60)-cx*.7+Math.sin(t*.9+i)*8,ky=160+y+L*.86+Math.sin(t*1.3+i*2)*6;kite(k,kx,ky,t,s,[kx-40-i*12,R(400+L*.92)])});
 // 먼 산
 // 층1: 눈꽃당 + 소나무
 const l1=(x)=>x-cx*.6,y1=L*.6;
 groundFill(R(228+y1),'#e6e2f4');
 S('pine3',l1(105),236+y1,1);S('pine3',l1(545),236+y1,1,{flip:1});S('pine0',l1(760),236+y1,1);S('pav',l1(900),240+y1,1);
 S('hall',l1(320),236+y1,1);
 // 층2
 const l2=(x)=>x-cx*.78,y2=L*.75;
 groundFill(R(276+y2),'#eeeaf8','#dcd6ee');
 S('hanok',l2(60),286+y2,1);S('mpine0',l2(205),282+y2,1);S('plum',l2(258),284+y2,1);S('jangdok',l2(300),288+y2,1);S('plum',l2(455),284+y2,1,{flip:1});S('hut',l2(600),288+y2,1);
 S('houseL',l2(760),288+y2,1);S('plumA',l2(850),286+y2,1);S('mpine0',l2(930),284+y2,1);
 BG.lanterns(l2(-40),210+y2,l2(700),208+y2,26,9,1.4,t);
 // 층3: 노점 + 마을 주민
 const l3=(x)=>x-cx*.95,y3=L*.92;
 groundFill(R(318+y3),'#f4f0fa','#e2dcf0');
 S('kstall',l3(110),336+y3,1);S('lstall',l3(500),334+y3,1);S('camel',l3(320),338+y3,1);S('llamp',l3(230),336+y3,1);S('llamp',l3(420),336+y3,1);S('lstall',l3(840),334+y3,1,{flip:1});S('plumA',l3(700),336+y3,1);
 [['o_rabbit',190,0],['o_sheep',265,1],['o_chicken',385,2],['o_horse',455,3],['o_pig',600,4],['o_monkey',760,5]].forEach(([k,x,ph])=>{const wx=x+Math.sin(t*.7+ph)*14;shadow(l3(wx),350+y3,14);S(k,l3(wx),350+y3-HOP(t,ph,6)*3,1,{flip:Math.cos(t*.7+ph)<0})});
 BG.snowfall(t,80,.8);
}
// 앞 소나무(카메라가 지나가며 화면을 덮음) — 화면 공간, 왼쪽으로 빠르게
function pineWipe(t){if(t<7.5||t>9.3)return;const u=(t-7.5)/1.8;const x=lerp(900,-900,u);
 PX.part([0,0,W,H],(px,py)=>px>x-260&&px<x+760,(px,py)=>((px>>3)+(py>>3))%7?'#3f7a5a':'#2f6a50',null,0);
 S('pine3',x+300,330,5,{flip:1});S('pineBig',x+60,520,4);S('pine0',x+520,300,5);S('pine3',x-200,320,5);S('pine0',x-240,430,5);S('pine0',x-180,140,5,{flip:1});S('pine3',x+780,320,5,{flip:1});S('pineBig',x+820,560,4,{flip:1});S('pine0',x+760,120,5)}
// ================= CUT 05: 윷놀이
function yutScene(t){
 const pan=lerp(8,-8,sm(8.4,12,t));const P=(x)=>x+pan,Pb=(x)=>x+pan*.5;
 GSK.sky(180,300);GSK.stars(t,-60);[[120,40,170,26,1],[420,30,210,30,4],[620,70,130,20,7]].forEach(([x,y,w,h,sd])=>GSK.cloud(((x+t*5+80)%800)-80,y,w,h,sd));
 GSK.range3(186,-pan*2);
 groundFill(176,'#eeeaf8');
 S('hut',Pb(150),196,2);S('mpine0',Pb(350),178,2);S('houseL',Pb(530),196,2);S('pine0',Pb(660),190,2);
 groundFill(196,'#f4f0fa','#e2dcf0');
 BG.lanterns(Pb(-20),18,Pb(660),14,24,8,2,t);
 // 풍등 만드는 친구들(뒤)
 const bob=(ph)=>R(Math.abs(Math.sin(t*3+ph))*2);
 S('sheep',P(168),224-bob(0),1);S('rabbit',P(262),224-bob(1.4),1);
 S('ltab',P(215),252,2);S('lA',P(196),210,1);S('lB',P(236),212,1);
 // 날아오르는 풍등
 [[230,9.0,0],[120,8.4,1],[300,9.6,2],[420,8.6,3]].forEach(([x,t0,i])=>{const u=(t-t0)/4;if(u<0)return;S(i%2?'flyB':'flyA',P(x+Math.sin(t*1.6+i)*6),205-u*230,1,{ay:.5})});
 S('llamp',P(410),248,2);S('llamp',P(30),250,2);
 // 멍석 + 훈장님
 const judge=t>10.45&&t<11.4?R(HOP(t-10.45,0,9)*6):0;
 shadow(P(320),286,70);S('gp',P(320),286-judge,2);
 S('mat',P(320),318,2);
 // 줄 선 친구들
 const cheer=(ph)=>t>10.5&&t<11.9?R(HOP(t-10.5,ph,9)*12):R(Math.abs(Math.sin(t*2.4+ph))*2);
 const thr=t>9.25&&t<9.6?R(Math.sin((t-9.25)/.35*Math.PI)*14):0;
 shadow(P(66),352,90);S('monkey',P(66),352-cheer(0)-thr,2,{sy:t>9.2&&t<9.3?.92:1});
 shadow(P(186),362,90);S('cow',P(186),362-cheer(.8),2);
 shadow(P(454),362,90);S('pig',P(454),362-cheer(1.6),2);
 const dk=t>11.3?'dog_L':'dog';shadow(P(574),352,90);S(dk,P(574),352-(t>11.3?0:cheer(2.4)),2);
 // 윷가락
 for(let i=0;i<4;i++){const t0=9.45,t1=10.42+i*.04;const ex=P(278+i*28),ey=300+(i%2)*6;
  if(t<t0)continue;let x,y,a,flat=true;
  if(t<t1){const u=(t-t0)/(t1-t0);x=lerp(P(96+i*4),ex,u);y=lerp(262,ey,u)-Math.sin(u*Math.PI)*230;a=(t-t0)*(14+i*3)+i}
  else{const u=t-t1;x=ex;y=ey-Math.abs(Math.sin(u*14))*Math.exp(-u*9)*10;a=1.2+i*.5+Math.exp(-u*6)*.6}
  yut(x,y,a,flat)}
 if(t>10.5&&t<11.6){const k=eo(10.5,10.65,t);txt('윷이야!',R(30+12*k),'#ffd36a','#4a2c2a',P(320),112-R(k*6));for(let i=0;i<6;i++)sparkle(P(320+Math.cos(i+t*2)*110),112+Math.sin(i*1.7+t*3)*40,2+(i%2))}
 BG.snowfall(t,70,.7);
}
// ================= CUT 06: 강아지 CU (왼쪽 바라봄 → 꼬르륵)
function dogCU(t){
 // 흐린 배경(보케)
 GSK.sky(250,320);PX.hazeAll('#f4e6f4',.35);
 for(let i=0;i<9;i++){const x=hash(i*4.1)*W,y=40+hash(i*2.7)*170,r=14+hash(i)*20;const c=['#ffb0b6','#ffd36a','#8fc8f0','#ffffff'][i%4];PX.part([x-r,y-r,x+r,y+r],PX.ellIn(x,y,r,r),(a,b)=>PX.bay(a,b)<.35?c:null,null,0)}
 groundFill(250,'#f6f2fb');
 const g=12.45;let k='dog_L',dx=0,dy=0;
 if(t>g){k=t<12.95?'dog_O':'dog_D';dx=t<12.8?R(Math.sin(t*90)*2):0}
 const b=t<g?R(Math.abs(Math.sin(t*4))*3):0;
 S(k,330+dx,380-b,5);
 if(t>g){const u=eo(g,g+.12,t);txt('꼬르륵~',R(26+22*u),'#ff8a3c','#5a2a2a',150+R(Math.sin(t*25)*3),300-R((t-g)*24));
  for(let i=0;i<3;i++){const yy=300+i*14,xx=220-((t*60+i*9)%20);PX.pline([[xx,yy],[xx-6,yy-4],[xx-12,yy],[xx-18,yy-4]],1,'#ffffff',null,0)}}
 if(t>12.95)sweat(470,80+((t*1.5)%1)*20,8);
}
// ================= CUT 07~08: 배 ECU → 오른쪽 패닝 → 떡국 마당
function tteokWorld(ox,t){ // ox: 월드→화면 x 이동
 const X=(x)=>x+ox,Xb=(x)=>x*1+ox*.85;
 GSK.sky(170,280);GSK.cloud(((120+t*5)%800)-80,40,170,24,3);GSK.cloud(((520+t*4)%800)-80,24,150,22,6);GSK.range3(238,-ox*.3);
 groundFill(236,'#f4f0fa','#e2dcf0');
 S('house',Xb(360),252,2);S('chim',Xb(600),244,2);
 for(let i=-6;i<0;i++)S('fence',X(30+i*148),248,2);S('fence',X(700),248,2);S('fence',X(848),248,2);
 S('hay',X(-330),266,2);S('fire',X(-560),272,2);S('jang1',X(-140),264,2);S('well',X(-780),270,2);S('jar3',X(70),262,2);S('hangL',X(170),120,2,{ay:0});
 // 가마솥 + 불
 const cx=X(330),cy=330;
 shadow(cx,cy,140);S('caul',cx,cy,2);
 for(let i=0;i<8;i++){const f=hash(i+Math.floor(t*14)*7);const fx=cx-12+i*3.4,fy=cy-34;PX.rect(fx,fy-f*14,3,f*14+2,f>.6?'#ffd36a':'#ff7a3c')}
 steam(cx,cy-112,t,10,100,120,3);
 // 소(왼쪽): 손짓 / 용(오른쪽): 국자 젓기
 const cwx=X(150),dgx=X(512);
 const wave=Math.sin(t*9);
 shadow(cwx,352,90);S('jcow',cwx,352-R(Math.abs(Math.sin(t*4.5))*3),2);
 {const sx=cwx-40,sy=282,a=-1.3-wave*.55,hx=sx+Math.cos(a)*34,hy=sy+Math.sin(a)*34;PX.line(sx,sy,hx,hy,7,'#4a8fa0','#4a2c2a',2);PX.ell(hx,hy,10,10,'#fff8ee','#4a2c2a',2);PX.ell(hx,hy-2,4,3,'#ffb0b6',null,0)}
 const sa=t*5;const lx=cx+Math.cos(sa)*34,ly=cy-104+Math.sin(sa)*7;
 shadow(dgx,352,90);S('jdrg',dgx+R(Math.cos(sa)*3),352-R(Math.abs(Math.sin(sa))*3),2);
 const dh=dgx-56+R(Math.cos(sa)*3);PX.line(dh,276,lx,ly-26,3,'#c48c58','#4a2c2a',2);PX.ell(lx,ly-26,7,4,'#5a4a5a','#2a1a24',2);
 PX.ell(dh,276,9,9,'#a8d8f8','#4a2c2a',2);
 BG.snowfall(t,60,.6);
}
function bellyPan(t){
 const P=sm(14.35,15.45,t)*900;
 tteokWorld(900-P-lerp(0,16,sm(15.45,18,t)),t);
 if(P<760){const wob=t>13.6&&t<14.3?Math.sin(t*70)*.035:0;S('dog_D',320-P,300,10,{sx:1+wob,sy:1-wob});
  if(t>13.6&&t<14.4){txt('꾸르륵',44,'#ff6a4a','#5a2a2a',470-P+R(Math.sin(t*40)*3),110);for(let i=0;i<4;i++){const yy=170+i*22,xx=560-P+((t*50+i*7)%14);PX.pline([[xx,yy],[xx+8,yy-5],[xx+16,yy],[xx+24,yy-5]],1.4,'#ffffff','#5a2a2a',1);const x2=90-P-((t*50+i*7)%14);PX.pline([[x2,yy],[x2-8,yy-5],[x2-16,yy],[x2-24,yy-5]],1.4,'#ffffff','#5a2a2a',1)}}}
 if(P>60&&P<840)hspeed(t,40,'#ffffff');
 if(t>15.9&&t<17.7){const b=R(Math.sin(t*12)*3);txt('보글보글',30,'#ffffff','#4a2c2a',330,96+b)}
}
// ================= CUT 09: 전 ECU (지글지글)
function jeonECU(t){
 PX.clear('#2a2434');
 PX.part([0,0,W,H],PX.ellIn(320,210,420,250),(x,y)=>{const d=Math.hypot((x-320)/420,(y-210)/250);return d>.92?'#3a3248':(d>.6?(PX.bay(x,y)<(d-.6)*2?'#3a3248':'#4c4258'):'#4c4258')},null,0);
 PX.part([0,0,W,H],(x,y)=>{const d=Math.hypot((x-200)/260,(y-110)/120);return d>.8&&d<.86},'#6a6080',null,0);
 jeon(150,250,110,.3,.62,2);jeon(560,120,95,1.1,.62,5);
 const fl=sm(18.85,19.25,t);jeon(370,215-fl*60,105,2.1+fl*.8,.62-fl*.3,8);
 for(let i=0;i<46;i++){const ph=(t*2.2+hash(i*3.7))%1;const a=hash(i)*6.28,rr=[110,95,105][i%3]*(.95+hash(i*5)*.12);const c=[[150,250],[560,120],[370,215]][i%3];
  const x=c[0]+Math.cos(a)*rr,y=c[1]+Math.sin(a)*rr*.62;if(ph<.7)PX.ell(x,y,1.2+ph*2,1+ph*1.6,'#fff3c4','#c97a2c',1);else sparkle(R(x),R(y),2)}
 if(t>18.8){const u=sm(18.8,19.0,t);const x=lerp(700,470,u),y=lerp(300,250-fl*60,u);PX.poly([[x-60,y-8],[x+10,y-14],[x+14,y+10],[x-58,y+14]],'#d4d8e4','#3a3248',2);PX.line(x+12,y,x+150,y+40,6,'#c48c58','#4a2c2a',2)}
 steam(320,140,t*1.4,12,500,140,9);
 txt('지글지글',36,'#ffe896','#733d2f',500+R(Math.sin(t*45)*3),46);
}
// ================= CUT 10~11: 전 가게
function stallBG(t,ox,oy){ox=ox||0;oy=oy||0;GSK.sky(160,260);GSK.cloud(((90+t*5)%800)-80,30,170,24,2);GSK.cloud(((560+t*4)%800)-80,50,150,22,9);groundFill(230+oy,'#f4f0fa','#e2dcf0');S('hanok',300+ox*.5,250+oy,2);S('lamp',20+ox*.5,246+oy,2);S('lamp',600+ox*.5,246+oy,2);BG.snowfall(t,40,.5,false)}
function ots(t){
 stallBG(t,0,0);
 const hum=R(Math.abs(Math.sin(t*5))*3);
 S('mom',190,262-hum,2);S('jtab',200,404,4);
 for(let i=0;i<3;i++){const u=((t*.8+i*.33)%1);note(250+i*14+Math.sin(t*3+i)*6,170-u*70,['#e85a6e','#7a62d0','#3f5fae'][i])}
 // 접시
 S('rtab',420,390,4);
 const reach=sm(20.4,20.75,t)*(1-sm(21.0,21.35,t));
 const got=t>20.75;
 if(!got){jeon(430,312,16,.4,.55,4)}
 // 호랑이 뒷모습 + 팔
 const sx=490,sy=312;const hx=lerp(sx-6,432,reach),hy=lerp(sy+20,306,reach);
 const eat=t>21.3&&t<22?R(Math.abs(Math.sin(t*16))*4):0;
 S('tiger_b',570,420+eat,5);
 if(reach>.02){PX.line(sx,sy,hx,hy,9,'#ffc04a','#6e4638',2);for(let i=1;i<4;i++){const u=i/4;const px=lerp(sx,hx,u),py=lerp(sy,hy,u);PX.line(px,py-7,px+2,py+7,1.2,'#8a4a2a',null,0)}PX.ell(hx,hy,10,10,'#ffc04a','#6e4638',2);if(got)jeon(hx-4,hy-6,13,.4+t,.6,4)}
 if(t<20.6){txt('살금살금',28,'#fbead5','#5a2a2a',470,90+R(Math.sin(t*8)*4))}
 if(t>21.35){const k=Math.floor(t*8)%2;txt('냠',30,'#ffffff','#5a2a2a',420,110-k*4)}
}
function twoShot(t){
 stallBG(t,-20,10);
 S('mom_O',180,282,2);S('jtab',190,420,4);
 S('tiger_s',470,350+R(t<22.15?0:Math.abs(Math.sin((t-22.1)*20))*2),2);jeon(470,262,16,.3,.6,4);
 if(t>22.12){const u=eo(22.12,22.22,t);bang(180,120-u*10,3*u+.01);bang(470,140-u*10,3*u+.01);txt('앗!',R(30+16*u),'#ffffff','#5a2a2a',330,70)}
}
function momCU(t){
 PX.clear('#ff9a9a');PX.part([0,0,W,H],()=>true,(x,y)=>{const d=Math.hypot(x-320,y-180)/360;return PX.bay(x,y)<d?'#e85a6e':'#ff9a9a'},null,0);
 BG.speedLines(320,180,t,'#fff0f0',40);
 const sh=t<23.25?R((hash(Math.floor(t*30))-.5)*10):0,sv=t<23.25?R((hash(Math.floor(t*30)+5)-.5)*8):0;
 const zoom=t<22.93?0:1;
 S('mom_a',320+sh,400+sv+(zoom?0:6)+zoom*30,4+zoom);
 vein(450+sh,90+sv,6,t);
 if(t>22.93){const u=eo(22.93,23.05,t);txt('이 녀석~!!',R(30+22*u),'#ffffff','#7a1a2a',320+sh,40+sv)}
}
function jump(t){
 stallBG(t,0,0);
 const mb=R(Math.abs(Math.sin(t*10))*4);S('mom_a',170,282-mb,2);S('jtab',180,420,4);
 const u=cl((t-23.55)/.7,0,1);const lift=Math.sin(u*Math.PI)*120;const sq=t<23.6?.82:(u<.15?1.18:(u>.95?.85:1));
 shadow(470,352,60*(1-lift/200));S('tiger_s',470,352-lift,2,{sy:sq,sx:2-sq});
 // 손에서 튀어오르는 전
 const ju=cl((t-23.62)/.9,0,1);const jy=lerp(260,-80,eo(0,1,ju))-lift*(1-ju);jeon(470+ju*30,jy,18,t*9,.4+.4*Math.abs(Math.cos(t*7)),4);
 if(t>23.55){const k=eo(23.55,23.7,t);txt('폴짝!',R(26+14*k),'#ffd36a','#5a2a2a',360,120-R(k*14))}
}
// ================= CUT 12: 전 추적 틸트업 → 슬로모션 → 하늘 위 로고
function rise(t){
 const T=gt(t),T0=gt(24.5),T1=gt(28.4);const u=cl((T-T0)/(T1-T0),0,1);const V=lerp(0,1,1-Math.pow(1-u,1.6));
 const Lr=lerp(0,640,V);worldSky(Lr,0,T);
 // 지붕들이 아래로 빠져나감
 const yr=R(250+V*420),yn=R(330+V*700);
 groundFill(yr,'#eeeaf8');S('hanokB',90,yr+6,2);S('hanokB',560,yr+10,2);S('mpine0',330,yr+20,2);
 S('hanok',300,yn+40,3,{crop:[0,0,216,60]});
 if(T<gt(26.2))vspeed(T,30,'#ffffff',.5);
 const ex=ei(28.0,28.6,t);const jy=lerp(200,180,u)-ex*300;
 jeon(320+Math.sin(T*2)*10,R(jy),46,T*5,.25+.6*Math.abs(Math.cos(T*4)),4);
 if(T>gt(26.2)&&t<28.2){for(let i=0;i<6;i++){const a=i/6*6.28+T;sparkle(R(320+Math.cos(a)*60),R(jy+Math.sin(a)*40),2)}}
 BG.snowfall(T,70,.6);
 if(t>28.5)logo(t);
}
// ---------- 로고(아티팩트 '눈꽃마을 로고'의 글자 모양·색 규칙을 그대로 옮김)
const GLYPHS=[[".####...............",".####...............",".####...............",".################...",".################...",".################...",".################...","....................","####################","####################","####################","####################","........####........","........####........","....................",".####...............",".####...............",".####...............",".##################.",".##################.",".##################.",".##################."],
["########....########","########....########","########....########","########....########","....####........####","....####........####","........####........","........####........","####################","####################","####################","####################","....................","........####........","..################..","..################..",".......######.......","......########......",".....####..####.....","...#####....#####...",".#####........#####.","####............####"],
["..............####..","..............####..","..............####..","############..####..","############..####..","############..####..","############..####..","####....####..####..","####....####..####..","####....####..######","####....####..######","####....####..######","####....####..######","####....####..####..","####....####..####..","############..####..","############..####..","############..####..","############..####..","..............####..","..............####..","..............####.."],
["......########......","....############....","...####......####...","...####......####...","....############....","......########......","....................","####################","####################","####################","####################","....................",".################...",".################...",".############.####...".replace('.############.####...','.............####...'),".################...",".################...",".################...",".####...............",".##################.",".##################.",".##################."]];
const BIGF=[".....#.....","...#.#.#...","....###....",".#...#...#.","..#..#..#..","###########","..#..#..#..",".#...#...#.","....###....","...#.#.#...",".....#....."];
const SMALLF=["..#..",".###.","#####",".###.","..#.."];
const BOUNCE=[1,-3,0,2],GAP=[0,0,3,3],DEPTH=[3,3,4,3],Z=[1,2,4,3];
const LC=(()=>{const mix=(a,b,u)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B2=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return '#'+A.map((v,i)=>R(v+(B2[i]-v)*u).toString(16).padStart(2,'0')).join('')};
 const fill='#fff6e6',outline='#4a2c2a',accent='#7db9e8';return {fill,outline,accent,accentDark:mix(accent,outline,.3),shade:mix(fill,'#e8b98a',.35),hi:mix(fill,'#ffffff',.7)}})();
function buildGlyph(rows,depth,soft){const key=(x,y)=>x+','+y;let F=new Set();rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')F.add(key(x,y))}));
 const has=(s,x,y)=>s.has(key(x,y));
 if(soft){const F2=new Set();F.forEach(k=>{const [x,y]=k.split(',').map(Number);const u=!has(F,x,y-1),d=!has(F,x,y+1),l=!has(F,x-1,y),r=!has(F,x+1,y);if(!((u&&l)||(u&&r)||(d&&l)||(d&&r)))F2.add(k)});F=F2}
 const E=new Set(F);F.forEach(k=>{const [x,y]=k.split(',').map(Number);for(let i=1;i<=depth;i++){E.add(key(x,y+i));E.add(key(x+1,y+i))}});
 const O=new Set();E.forEach(k=>{const [x,y]=k.split(',').map(Number);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)O.add(key(x+i,y+j))});
 const px=[];O.forEach(k=>{const [x,y]=k.split(',').map(Number);let c;if(has(F,x,y))c=!has(F,x,y+1)?LC.shade:(!has(F,x,y-1)?LC.hi:LC.fill);else if(has(E,x,y))c=has(F,x,y-1)?LC.accent:LC.accentDark;else c=LC.outline;px.push([x,y,c])});return px}
const LG=GLYPHS.map((g,i)=>buildGlyph(g,DEPTH[i],true)),LS=buildGlyph(SMALLF,1,false),LB=buildGlyph(BIGF,2,false);
function drawCells(cells,ox,oy,p){cells.forEach(([x,y,c])=>PX.rect(ox+(x+2)*p,oy+(y+2)*p,p,p,c))}
function logo(t){
 const p=3,bw=112*p,bh=52*p;const X0=R(320-bw/2),Y0=R(150-bh/2);
 const order=[0,1,3,2];
 // 받침 그림자
 if(t>28.7)PX.drect(X0+8*p,Y0+bh-2*p,bw-16*p,3*p,'#5a5090',.35*sm(28.7,29,t));
 order.forEach(i=>{const t0=28.55+i*.08;if(t<t0)return;const u=cl((t-t0)/.42,0,1);
  const by=u<.6?lerp(-60,8,(u/.6)**2):(u<.8?lerp(8,-5,(u-.6)/.2):lerp(-5,0,(u-.8)/.2));
  const gx=X0+(i*18+GAP[i]-1)*p+6*p,gy=Y0+(BOUNCE[i]+3-1)*p+4*p+R(by);drawCells(LG[i],gx,gy,p)});
 const fl=(c,cx,cy,t0)=>{if(t<t0)return;const k=eo(t0,t0+.2,t);if(k<1&&Math.floor(t*30)%2)return;drawCells(c,X0+(cx-1)*p+6*p,Y0+(cy-1)*p+4*p,p)};
 fl(LS,-5,3,29.0);fl(LS,-3,26,29.08);fl(LS,85,29,29.12);fl(LB,76,-6,28.95);
 if(t>29.1){const v=sm(29.1,29.35,t);const c=PX.text('설날 시즌 업데이트',20,'#fff6e6','#6e3a5a',null);const rw=c.width+40,rh=c.height+2;const rx=R(320-rw/2),ry=Y0+bh+10-R((1-v)*8);
  PX.rect(rx,ry,rw,rh,'#6e3a5a');PX.rect(rx+2,ry+2,rw-4,rh-4,'#d9668f');PX.rect(rx+2,ry+2,rw-4,2,'#f29bb7');PX.rect(rx-10,ry+4,12,rh-4,'#b04c74');PX.rect(rx+rw-2,ry+4,12,rh-4,'#b04c74');PX.blit(c,rx+20,ry+1)}
 for(let i=0;i<10;i++){const tw=(Math.sin(t*4+i*1.9)+1)/2;if(tw<.45||t<28.9)continue;sparkle(R(X0-20+hash(i)*(bw+40)),R(Y0-10+hash(i+4)*(bh+30)),2+(i%2))}
}
// ---------- 타임라인
function frame(t){
 if(t<8.42){village(t)}
 else if(t<12)yutScene(t);
 else if(t<13.5)dogCU(t);
 else if(t<18)bellyPan(t);
 else if(t<19.5)jeonECU(t);
 else if(t<22)ots(t);
 else if(t<22.7)twoShot(t);
 else if(t<23.5)momCU(t);
 else if(t<24.5)jump(t);
 else rise(t);
 pineWipe(t);
 PX.flush()}
window.TR={M,frame};
})();
