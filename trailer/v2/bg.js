// 배경 소품: 모두 화면 좌표(x,y=바닥 중심) + 단위 s 로 그린다. 게임 톤(연보라 하늘, 눈, 따뜻한 갈색 외곽선)
const BG=(()=>{
const OL='#4a2c2a',OL2='#5a4a6a';
const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};
const ow=s=>Math.max(1,Math.round(s/3.2));
// ---- 하늘: 지평선에서의 거리 d(px)로 색 결정, 디더 밴드
const SKY=['#f8dce6','#f0d2e8','#dcc8ec','#c4bce8','#aeaee2','#9aa0da','#8890d0','#7c87c7','#7078bc'];
function sky(horizonY,span){span=span||520;const B=PX.B,W=PX.W,H=PX.H;const cs=SKY.map(PX.col);
 for(let y=0;y<H;y++){const d=(horizonY-y)/span*(cs.length-1);for(let x=0;x<W;x++){let v=d+(PX.bay(x,y)-.5)*.9;v=Math.max(0,Math.min(cs.length-1,Math.floor(v+.5)));B[y*W+x]=cs[v]}}}
function sun(x,y,r){for(let i=3;i>=1;i--){const rr=r*(1+i*.28);PX.part([x-rr,y-rr,x+rr,y+rr],PX.ellIn(x,y,rr,rr),(a,b)=>PX.bay(a,b)<.5-i*.12?'#fff3e6':null,null,0)}PX.ell(x,y,r,r,'#fff6ec',null,0);PX.ell(x-r*.3,y-r*.3,r*.45,r*.45,'#ffffff',null,0)}
// 구름: 둥근 덩어리 + 아래 그림자
function cloud(x,y,s,seed,a){const n=5;const parts=[];for(let i=0;i<n;i++){const u=i/(n-1)-.5;parts.push([x+u*s*16,y-Math.cos(u*2.6)*s*3.2-hash(seed+i)*s*1.6,s*(3.4+hash(seed+i*3)*2.4)])}
 const inside=(px,py)=>{if(py>y+s*1.2)return false;for(const p of parts){const dx=px-p[0],dy=py-p[1];if(dx*dx+dy*dy<=p[2]*p[2])return true}return Math.abs(px-x)<s*8.5&&py>y-s*1.5&&py<=y+s*1.2};
 PX.part([x-s*14,y-s*12,x+s*14,y+s*2],inside,(px,py)=>{const v=(py-(y-s*6))/(s*7.5)+(PX.bay(px,py)-.5)*.3;return v>.78?'#d6cdf0':(v>.45?'#f1ecfb':'#ffffff')},a===false?null:'#b8b0e0',1)}
// 산: 노이즈 실루엣
function mountains(baseY,amp,col,snow,seed,ox,scale){const W=PX.W;for(let x=0;x<W;x++){const u=(x+ox)/scale;const h=amp*(.55+.3*Math.sin(u*1.3+seed)+.18*Math.sin(u*3.1+seed*2)+.08*Math.sin(u*7.3+seed*3));const top=Math.round(baseY-h);
 for(let y=Math.max(0,top);y<PX.H&&y<baseY+200;y++){let c=col;if(snow&&y<top+amp*.16+Math.sin(x*.7)*1.5)c=snow;if(y===top)c=PX.mixC(c,'#ffffff',.4);PX.pset(x,y,PX.col(c))}}}
// ---- 기와집
function roofIn(x,yw,s,w,hgt){const L=x-w/2,R=x+w/2;return (px,py)=>{const u=(px-x)/(w/2+4*s);if(Math.abs(u)>1)return false;const lift=Math.pow(Math.abs(u),5)*2.2*s;const bot=yw+.6*s-lift;const top=yw-hgt*s+(Math.abs(px-x)>w/2-2.5*s?(Math.abs(px-x)-(w/2-2.5*s))*hgt/(6.5)*.95:0)-lift*.3;return py<=bot&&py>=top}}
function hanok(x,y,s,o){o=o||{};const w=(o.w||30)*s,wallH=(o.h||9)*s,hg=o.roofH||7;const O=ow(s);
 // 기단
 PX.rect(x-w/2-1.5*s,y-1.8*s,w+3*s,1.8*s,'#c9c2da');PX.rect(x-w/2-1.5*s,y-1.8*s,w+3*s,.5*s,'#e6e0f2');PX.rect(x-w/2-1.5*s,y-1,w+3*s,1,OL2);
 const yw=y-1.8*s-wallH;
 // 벽
 PX.part([x-w/2,yw,x+w/2,y-1.8*s],(px,py)=>px>=x-w/2&&px<=x+w/2&&py>=yw&&py<=y-1.8*s,(px,py)=>{const n=o.posts||Math.max(3,Math.round(w/(7*s)));const seg=w/n;const k=(px-(x-w/2))%seg;if(k<s*1.1)return o.red?'#c8463c':'#8a5a44';
  // 창호 격자
  const wy=py-yw;if(wy>wallH*.18&&wy<wallH*.78&&k>seg*.18&&k<seg*.82){const gx=Math.floor((k-seg*.18)/(s*1.6)),gy=Math.floor((wy-wallH*.18)/(s*1.6));if(((k-seg*.18)%(s*1.6))<Math.max(1,s*.35)||((wy-wallH*.18)%(s*1.6))<Math.max(1,s*.35))return '#c8a27a';return o.lit?'#ffe9a8':'#fbf1dc'}
  return wy<s*1.2?'#e2cfae':'#f6e6c8'},OL,O);
 // 지붕
 const tile=o.roof||'#5a5f8a',tileD=PX.mixC(tile,'#2a2440',.35),tileL=PX.mixC(tile,'#ffffff',.18);
 PX.part([x-w/2-5*s,yw-hg*s-1,x+w/2+5*s,yw+s],roofIn(x,yw,s,w,hg),(px,py)=>{const dy=yw-py;const band=Math.floor(dy/(s*1.25));if(dy%(s*1.25)<Math.max(1,s*.3))return tileD;
  // 눈 덮인 윗부분
  const snowLine=hg*s*.42+Math.sin(px*.45)*s*.5+hash(Math.floor(px/(s*2)))*s*.8;if(dy>snowLine)return (dy>hg*s*.8||PX.bay(px,py)>.3)?'#f8f6ff':'#dcd8f0';
  return band%2?tile:tileL},OL,O);
 // 용마루
 PX.line(x-w/2+2.5*s,yw-hg*s,x+w/2-2.5*s,yw-hg*s,.9*s,'#f8f6ff',OL,O);
 // 처마 아래 그림자
 PX.drect(x-w/2,yw+.6*s,w,1.2*s,'#5a4060',.5);
 // 처마 끝 고드름
 if(o.icicle!==false)for(let i=0;i<w/(3*s);i++){const ix=x-w/2+i*3*s+hash(i+x)*s;const L=s*(1+hash(i*7+x)*1.6);PX.line(ix,yw+1.2*s,ix,yw+1.2*s+L,Math.max(.6,.35*s),'#e6f4ff',null,0)}
 return yw-hg*s}
// 궁궐(눈꽃궁): 2층 지붕 + 붉은 기둥 + 높은 기단
function palace(x,y,s){const O=ow(s);
 // 계단식 기단
 PX.rect(x-30*s,y-5*s,60*s,5*s,'#d8d2e8');PX.rect(x-30*s,y-5*s,60*s,1*s,'#f0ecf8');PX.rect(x-8*s,y-5*s,16*s,5*s,'#c4bcd8');for(let i=0;i<4;i++)PX.rect(x-8*s,y-5*s+i*1.25*s,16*s,Math.max(1,.3*s),'#a8a0c0');
 const top=hanok(x,y-5*s,s,{w:46,h:11,roof:'#4c5488',red:1,posts:7,lit:1,roofH:8});
 hanok(x,top+6.2*s,s,{w:30,h:5,roof:'#4c5488',red:1,posts:5,roofH:7,icicle:false});
 // 현판
 PX.rect(x-4*s,top+3*s,8*s,3*s,'#2a3060');PX.rect(x-3.4*s,top+3.5*s,6.8*s,2*s,'#3a4280');PX.rect(x-2*s,top+4.2*s,4*s,Math.max(1,.5*s),'#ffd36a')}
// 초가집
function choga(x,y,s,o){o=o||{};const w=(o.w||28)*s,wallH=9*s;const O=ow(s);const yw=y-1.4*s-wallH;
 PX.rect(x-w/2-1*s,y-1.4*s,w+2*s,1.4*s,'#c9b9a0');
 PX.part([x-w/2,yw,x+w/2,y-1.4*s],(px,py)=>Math.abs(px-x)<=w/2&&py>=yw&&py<=y-1.4*s,(px,py)=>{const k=(px-(x-w/2))%(w/3);if(k<s*1.1)return '#8a5a44';
  const wy=py-yw;if(Math.abs(px-x)<w*.12&&wy>wallH*.2)return wy<wallH*.25?'#8a5a44':(((py|0)%Math.max(2,Math.round(s*1.5)))?'#fbf1dc':'#c8a27a');
  return PX.bay(px,py)<.12?'#d9bc90':'#ead2a8'},OL,O);
 // 둥근 볏짚 지붕
 const rx=w/2+4*s,ry=8.5*s,cy=yw+1.2*s;
 PX.part([x-rx,cy-ry,x+rx,cy+1.5*s],(px,py)=>{const u=(px-x)/rx,v=(py-cy)/ry;return py<=cy+1.2*s-Math.pow(Math.abs(u),4)*s&&u*u+v*v<=1&&py<=cy+1.5*s},(px,py)=>{const u=(px-x)/rx,v=(py-cy)/ry;const r=Math.sqrt(u*u+v*v);
  if(v<-.42+Math.sin(px*.5)*.06+hash(Math.floor(px/(s*2.2)))*.08)return v<-.8||PX.bay(px,py)>.25?'#f8f6ff':'#dcd8f0';
  if(Math.abs(((px-x)/(s*2.6)+v*3)%2)<.18)return '#b98a3c';return r>.86?'#c99a48':'#e0b25a'},OL,O);
 // 새끼줄
 for(let i=-2;i<=2;i++){const a=x+i*rx*.38;PX.px1(a,cy-ry*.55,a+i*s*1.3,cy+1*s,'#8a6a3a')}}
// 소나무
function pine(x,y,s,o){o=o||{};const O=ow(s);const h=o.h||30;const sd=o.seed||1;
 const tr=[[x,y],[x+s*1.2*Math.sin(sd),y-h*.35*s],[x-s*.8,y-h*.7*s],[x+s*.5,y-h*s]];PX.pline(tr,1.5*s,'#9a5a3a',OL,O);
 PX.pline([[x-s*.5,y],[x+s*.3*Math.sin(sd),y-h*.5*s]],.5*s,'#b8754f',null,0);
 const tiers=o.tiers||4;for(let i=0;i<tiers;i++){const u=i/(tiers-1);const ty=y-h*s*(.42+u*.58);const tw=s*(13-u*7)*(o.wide||1);const side=(i%2?1:-1)*s*2*(1-u);
  [[side-tw*.45,0,tw*.55],[side+tw*.45,s*.6,tw*.55],[side,-s*1.4,tw*.62]].forEach((c,k)=>{const cx=x+c[0],cy=ty+c[1],rx=c[2],ry=rx*.42;
   PX.part([cx-rx,cy-ry,cx+rx,cy+ry],PX.ellIn(cx,cy,rx,ry),(px,py)=>{const v=(py-cy)/ry,uu=(px-cx)/rx;const snowL=-.15+Math.sin(px*.7+sd)*.15;if(v<snowL)return v<-.55||PX.bay(px,py)>.3?'#f8f6ff':'#d4d8ee';
    if(v>.45+PX.bay(px,py)*.2)return '#24503e';return ((px*3+py*7)%5<1)?'#2f6a50':'#3f7a5a'},OL,O)})}}
// 매화나무
function plum(x,y,s,seed){const O=ow(s);seed=seed||1;const br=[[[0,0],[1,-8],[-1,-14]],[[1,-8],[6,-13],[9,-15]],[[-.5,-11],[-6,-15],[-8,-18]],[[-1,-14],[1,-19]],[[6,-13],[5,-18]]];
 br.forEach((b,i)=>PX.pline(b.map(p=>[x+p[0]*s,y+p[1]*s]),Math.max(.6,(1.2-i*.15))*s,'#6a4048',OL,O));
 for(let i=0;i<22;i++){const b=br[i%br.length];const p=b[b.length-1],q=b[Math.max(0,b.length-2)];const u=hash(i*3+seed);const bx=x+(q[0]+(p[0]-q[0])*u)*s+(hash(i+seed*9)-.5)*4*s,by=y+(q[1]+(p[1]-q[1])*u)*s+(hash(i*5+seed)-.5)*3*s;
  const c=hash(i*11+seed)<.7?'#ff9fbf':'#fff0f4';PX.ell(bx,by,s*.95,s*.95,c,'#b8506e',Math.max(1,Math.round(s/5)));if(s>2.5)PX.ell(bx,by,s*.3,s*.3,'#ffd36a',null,0)}
 // 가지 위 눈
 PX.line(x+1*s,y-14*s,x+6*s,y-13.6*s,.45*s,'#f8f6ff',null,0)}
// 청사초롱 줄
function lanterns(x1,y1,x2,y2,sag,n,s,t){t=t||0;const pt=u=>[x1+(x2-x1)*u,y1+(y2-y1)*u+Math.sin(u*Math.PI)*sag];const N=40;for(let i=0;i<N;i++){const a=pt(i/N),b=pt((i+1)/N);PX.px1(a[0],a[1],b[0],b[1],'#4a2c2a',Math.max(1,Math.round(s/3)))}
 for(let i=1;i<=n;i++){const u=i/(n+1);const p=pt(u);const sw=Math.sin(t*2+i)*.06;const c=i%3===1?['#e0403a','#ff7a6a']:(i%3===2?['#3f5fae','#6a8ae0']:['#e85a6e','#ff9aa8']);
  PX.line(p[0],p[1],p[0]+sw*s*10,p[1]+s*1.4,Math.max(.5,s*.2),'#4a2c2a',null,0);const cx=p[0]+sw*s*12,cy=p[1]+s*3.6;
  PX.part([cx-s*4,cy-s*4,cx+s*4,cy+s*4],(px,py)=>(px-cx)**2+(py-cy)**2<(s*4)**2,(px,py)=>PX.bay(px,py)<.18?'#fff3c4':null,null,0);
  PX.ell(cx,cy,s*1.9,s*2.3,PX.shadeFn(cx,cy,s*1.9,s*2.3,c[0],PX.mixC(c[0],'#2a1a2a',.3),c[1]),OL,Math.max(1,Math.round(s/4)));PX.rect(cx-s*1.2,cy-s*2.6,s*2.4,s*.8,'#ffd36a');PX.rect(cx-s*1.2,cy+s*1.9,s*2.4,s*.8,'#ffd36a');PX.line(cx,cy+s*2.6,cx,cy+s*4,Math.max(.5,s*.25),'#ffd36a',null,0)}}
// 돌담(기와 얹은 담)
function wall(x1,x2,y,s,h){h=(h||6)*s;const O=ow(s);
 PX.part([x1,y-h,x2,y],(px,py)=>px>=x1&&px<=x2&&py>=y-h&&py<=y,(px,py)=>{const row=Math.floor((y-py)/(s*1.8));const off=(row%2)*s*1.6;const k=((px-x1+off)%(s*3.2));if(k<Math.max(1,s*.35)||((y-py)%(s*1.8))<Math.max(1,s*.35))return '#9c94b4';return hash(Math.floor((px+off)/(s*3.2))*7+row*13)<.4?'#cdc6de':'#ddd7ea'},OL2,O);
 PX.part([x1-s,y-h-2.2*s,x2+s,y-h+.3*s],(px,py)=>px>=x1-s&&px<=x2+s&&py>=y-h-2.2*s&&py<=y-h+.3*s,(px,py)=>(py<y-h-1.2*s||PX.bay(px,py)>.4)?'#f8f6ff':'#5a5f8a',OL2,O)}
// 얼어붙은 개울 + 돌다리
function stream(y,s,ox){const B=PX.B,W=PX.W;for(let yy=Math.round(y-3*s);yy<y+3*s;yy++)for(let x=0;x<W;x++){const v=(yy-(y-3*s))/(6*s);let c=v<.1||v>.9?'#9fc4e6':'#c8e4f6';if(((x+ox*.5+yy*3)%37)<4&&v>.3&&v<.7)c='#ffffff';if(yy>=0&&yy<PX.H)B[yy*W+x]=PX.col(c)}}
function bridge(x,y,s){const O=ow(s);PX.part([x-12*s,y-6*s,x+12*s,y+1*s],(px,py)=>{const u=(px-x)/(12*s);if(Math.abs(u)>1)return false;const top=y-3.5*s-Math.cos(u*1.57)*2.4*s;const hole=(px-x)**2/(7*s)**2+(py-y-1*s)**2/(4.5*s)**2<1;return py>=top&&py<=y+1*s&&!hole},(px,py)=>{const k=((px+((py/(s*1.6))|0)*s)%(s*3));return k<Math.max(1,s*.3)?'#a8a0c0':(py<y-4*s-Math.cos((px-x)/(12*s)*1.57)*2.4*s+s?'#f8f6ff':'#d8d2e8')},OL2,O)}
// 연(방패연/가오리연)
function kite(x,y,s,type,t,seed){const O=Math.max(1,Math.round(s/2.5));const sw=Math.sin(t*2.2+seed)*.12;
 if(type===0){const r=s*5;const c=Math.cos(sw),sn=Math.sin(sw);const P=(a,b)=>[x+a*c-b*sn,y+a*sn+b*c];
  const q=[P(-r,-r*1.25),P(r,-r*1.25),P(r,r*1.25),P(-r,r*1.25)];PX.poly(q,(px,py)=>{const dx=px-x,dy=py-y;const lx=dx*c+dy*sn,ly=-dx*sn+dy*c;if(lx*lx+ly*ly<(r*.42)**2)return null;if(ly<-r*.85)return seed%2?'#3f5fae':'#e0403a';if(Math.abs(lx)<r*.08||Math.abs(ly)<r*.08)return '#e0b878';return '#fff6e6'},OL,O);
  PX.ell(...P(0,-r*.95),r*.32,r*.22,seed%2?'#ffd36a':'#3f5fae',null,0);
  const tl=[];for(let i=0;i<9;i++)tl.push([x+Math.sin(t*3+i*.7+seed)*s*1.5*i*.25+i*s*.3,y+r*1.25+i*s*1.6]);PX.pline(tl,s*.35,'#e85a6e',null,0)}
 else{const r=s*4.4;const q=[[x,y-r*1.1],[x+r,y],[x,y+r*.9],[x-r,y]];PX.poly(q,(px,py)=>py<y?(seed%2?'#ffd36a':'#8fd9b6'):'#f7a8c0',OL,O);PX.px1(x,y-r*1.1,x,y+r*.9,'#c48c58');
  const tl=[[x,y+r*.9]];for(let i=1;i<16;i++)tl.push([x+Math.sin(t*3.4+i*.55+seed)*s*1.8*Math.min(1,i/5),y+r*.9+i*s*1.5]);PX.pline(tl,s*.3,'#e0403a',null,0);
  [[-1,1],[1,1]].forEach(([a])=>{const t2=[[x+a*r*.7,y+r*.2]];for(let i=1;i<6;i++)t2.push([x+a*r*.7+a*i*s*.6+Math.sin(t*3+i)*s*.6,y+r*.2+i*s*1.3]);PX.pline(t2,s*.25,'#3f5fae',null,0)})}}
// 눈발(시드 고정, 화면 공간, 두 겹)
function snowfall(t,dens,speed,big){const W=PX.W,H=PX.H;const n=dens||90;for(let i=0;i<n;i++){const z=hash(i*1.7)<.3?2:1;const sp=(18+hash(i*3.1)*24)*z*(speed===undefined?1:speed);const x=((hash(i)*W*1.3+Math.sin(t*1.1+i)*8+t*sp*.35)%(W+20))-10;const y=((hash(i*2.3)*H+t*sp)%(H+10))-5;
 if(z===2&&big!==false){PX.rect(x-1,y,3,1,'#ffffff');PX.rect(x,y-1,1,3,'#ffffff')}else PX.pset(x,y,PX.col(hash(i*9)<.5?'#ffffff':'#e6e8ff'))}}
// 눈 바닥
function ground(y,s,ox){const B=PX.B,W=PX.W;for(let yy=Math.max(0,Math.round(y));yy<PX.H;yy++)for(let x=0;x<W;x++){let c='#f4f0fa';const n=hash(Math.floor((x+ox)/6)*13+Math.floor(yy/3)*7);if(n<.06)c='#e2dcf0';if(yy-y<1)c='#ffffff';B[yy*W+x]=PX.col(c)}}
// 집중선(화면 공간)
function speedLines(cx,cy,t,col,n){n=n||36;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+hash(i+Math.floor(t*12))*.12;const r0=150+hash(i*3+Math.floor(t*12))*70,r1=420;const w=hash(i*5)*2+1;
 PX.part([0,0,PX.W,PX.H],(px,py)=>{const dx=px-cx,dy=py-cy;const r=Math.hypot(dx,dy);if(r<r0||r>r1)return false;const aa=Math.atan2(dy,dx);let d=Math.abs(((aa-a+Math.PI*3)%(Math.PI*2))-Math.PI);return d*r<w*(r-r0)/(r1-r0)*2},col||'#ffffff',null,0)}}
return {hash,sky,sun,cloud,mountains,hanok,palace,choga,pine,plum,lanterns,wall,stream,bridge,kite,snowfall,ground,speedLines,ow}})();
// ===== 게임 하늘(world/merge/build_world.py의 sky_top 그리는 법을 옮김): 9단 디더 그라데이션·소용돌이 구름·큰 해·돔 산·분홍 안개·별
const GSK=(()=>{const hash=BG.hash;
const stops=[[0,[118,132,200]],[.3,[150,152,210]],[.55,[204,172,216]],[.8,[247,202,204]],[1,[255,208,168]]];
const skc=f=>{for(let i=0;i<stops.length-1;i++){const [a,ca]=stops[i],[b,cb]=stops[i+1];if(f<=b){const u=(f-a)/(b-a);return ca.map((v,k)=>Math.round(v+(cb[k]-v)*u))}}return stops[4][1]};
const NB=9,LV=[];for(let l=0;l<=NB;l++){const c=skc(l/NB);LV.push(((255<<24)|(c[2]<<16)|(c[1]<<8)|c[0])>>>0)}
const P=(r,g,b)=>'#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
// 하늘: hz=지평선 화면 y, span=꼭대기~지평선 거리
function sky(hz,span){const B=PX.B,W=PX.W,H=PX.H;for(let y=0;y<H;y++){const f=Math.min(1,Math.max(0,1-(hz-y)/span));for(let x=0;x<W;x++){const t=f*NB,lo=Math.floor(t),fr=t-lo;const l=Math.min(NB,lo+(fr>PX.bay(x,y)?1:0));B[y*W+x]=LV[l]}}}
function stars(t,oy,n){n=n||70;for(let i=0;i<n;i++){const x=Math.floor(hash(i*3.1)*PX.W),y=Math.floor(hash(i*7.7)*PX.H*1.6-PX.H*.3+(oy||0));if(y<0||y>=PX.H)continue;const tw=Math.sin(t*3+i*2.3);PX.pset(x,y,PX.col('#fff6d6'));if(i%4===0&&tw>.2)[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>PX.pset(x+a,y+b,PX.col('#d6c8ec')))}}
// 소용돌이 구름(크기 s배). 윗면은 둥근 봉우리 여러 개, 아래는 납작
function cloud(cx,cy,w,h,seed,sw){cx=Math.round(cx);cy=Math.round(cy);sw=sw===undefined?Math.max(1,Math.round(w/60)):sw;const c1=PX.col('#ffeeee'),c2=PX.col('#fce0e2'),c3=PX.col('#f2ccd8'),c4=PX.col('#fff8f6');
 const hw=Math.floor(w/2);for(let xx=-hw;xx<=hw;xx++){const u=(xx/(w/2))**2;const lump=h*(.55+.45*Math.abs(Math.sin(xx/(w/6)+seed)))*Math.pow(1-u,.6);const bot=Math.floor(h/4*Math.pow(1-u,.3));
  for(let yy=Math.floor(-lump);yy<=bot;yy++){let c=yy<-lump*.3?c1:(yy<h/8?c2:c3);if(yy<-lump+1.5&&yy<-lump*.5)c=c4;PX.pset(cx+xx,cy+yy,c)}}
 for(let k=0;k<sw;k++){const sx=cx-w/3+Math.floor(k*w*.55/Math.max(1,sw-1||1)),sy=cy-h/4;for(let t=0;t<90;t++){const a=t*.28,r=1+t*.14;if(r>h*.55)break;PX.pset(Math.round(sx+r*Math.cos(a)),Math.round(sy+r*Math.sin(a)*.9),PX.col('#ecb0c4'))}}}
// 큰 해(게임의 노란 원 + 사선 무늬 + 디더 후광)
function sun(mx,my,R){mx=Math.round(mx);my=Math.round(my);const a=PX.col('#ffdea0'),b=PX.col('#ffc882'),c=PX.col('#fab674'),rim=PX.col('#ffeec8'),hl=PX.col('#ffd6c4');
 for(let yy=-R-24;yy<=R+24;yy++)for(let xx=-R-24;xx<=R+24;xx++){const d=Math.hypot(xx,yy);let col=0;
  if(d<=R){col=((xx+yy)%7+7)%7?a:b;if(((xx*3+yy*5)%53+53)%53===0&&d<R-6)col=c}else if(d<=R+2)col=rim;else if(d<=R+20&&((xx+yy)%3+3)%3===0&&d<R+3+18*hash(Math.floor(xx/3)*7+Math.floor(yy/3)))col=hl;
  if(col)PX.pset(mx+xx,my+yy,col)}}
// 돔 산 한 겹: peaks=[[cx,hw,hh]], base=산 밑 화면 y
function mountains(peaks,base,ct,cb,cs,snow,seed,ox){ox=ox||0;const W=PX.W;const top=new Float32Array(W).fill(1e9);
 peaks.forEach(([cx,hw,hh])=>{cx-=ox;for(let x=Math.max(0,Math.floor(cx-hw));x<=Math.min(W-1,cx+hw);x++){const y=base-hh*Math.pow(Math.max(0,1-((x-cx)/hw)**2),.62)+1.4*Math.sin((x+ox)/6+seed);if(y<top[x])top[x]=y}});
 for(let x=0;x<W;x++){const t0=Math.floor(top[x]);if(t0>=1e8)continue;let pk=null,bd=1e9;peaks.forEach(p=>{const d=Math.abs(p[0]-ox-x);if(d<bd){bd=d;pk=p}});
  for(let y=Math.max(0,t0);y<Math.min(PX.H,base+60);y++){const f=Math.min(1,(y-t0)/90);let c=ct.map((v,i)=>v+(cb[i]-v)*f);const rel=(x-(pk[0]-ox))/pk[1];if(rel>.12+.25*((y-t0)/90))c=c.map((v,i)=>v*.88+cs[i]*.12);if((x+y)%2===0&&f<.7)c=c.map(v=>v*.985);PX.pset(x,y,PX.col(P(...c.map(Math.round))))}
  PX.pset(x,t0-1,PX.col('#766aaa'));
  if(snow){const cap=Math.floor(snow*Math.pow(1-Math.min(1,bd/pk[1]),1.3)+2*Math.sin((x+ox)/2.5+seed));for(let y=t0;y<t0+Math.max(0,cap);y++)PX.pset(x,y,PX.col((y<t0+cap-2||(x+y)%2)?'#fef6fa':'#eedef0'))}}}
function mist(y0,hh,col){y0=Math.round(y0);const c=PX.col(col);for(let y=Math.max(0,y0);y<Math.min(PX.H,y0+hh);y++){const f=(y-y0)/hh;for(let x=0;x<PX.W;x++)if(PX.bay(x,y)<Math.pow(f,.9)&&hash(Math.floor(x/11)*13+Math.floor(y/5)*7)>.18)PX.pset(x,y,c)}}
const pk=(seed,w0,w1,h0,h1,g0,g1,x0,X1)=>{const out=[];let x=x0,i=0;while(x<X1){out.push([x,w0+hash(seed+i*3)*(w1-w0),h0+hash(seed+i*5+1)*(h1-h0)]);x+=g0+hash(seed+i*7+2)*(g1-g0);i++}return out};
const L1=pk(1,90,140,110,160,140,210,-60,1400),L2=pk(5,75,115,70,110,110,170,-30,1400),L3=pk(9,65,100,40,70,100,150,-40,1400);
// 산 3겹 + 안개(게임 순서 그대로). ox: 가로 시차
function range3(base,ox){mountains(L1,base,[192,178,230],[242,204,218],[150,134,200],15,1,ox*.4);mist(base-70,40,'#fad2d8');
 mountains(L2,base,[146,168,212],[222,196,222],[110,122,184],11,5,ox*.6);mist(base-46,34,'#ffd4be');
 mountains(L3,base,[128,142,198],[204,170,202],[92,100,160],6,9,ox*.8);mist(base-22,26,'#ffdabe')}
return {sky,stars,cloud,sun,mountains,mist,range3}})();
