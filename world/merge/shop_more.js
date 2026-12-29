/* ===== 상점 확장 (2026 겨울) =====
   - shop2.png 한 장: 치마·무사/해적/잠옷/인형탈 옷·십이지 모자·동물 머리띠·모자·헤어·복주머니 (gen_shop2.py로 다시 그림)
   - 날개 6종·효과(아우라) 12종·신발 이펙트·얼레·연 아이콘은 실행 중에 픽셀로 그림(임베드 이미지 수 그대로)
   - 캐릭터 그리기 훅: sprR 안 window.__sprPre(스프라이트 뒤)·__sprPost(옷 위)
*/
(function(){
const CAT=window.__CAT,SHOPD=window.__SHOPD;if(!CAT||!SHOPD)return;
const cat=id=>CAT.find(c=>c.id===id);
/* 무늬 누비 3종 등록(돼지 옷가게) — 그림은 분홍 누비 시트를 빌리고 색·무늬는 입힐 때 그림 */
const NUV=[['top_nubi_dot_red','땡땡이 누비 저고리','빨강 바탕에 크림색 땡땡이가 콕콕 박힌 누비 저고리.','동글동글 땡땡이 누비\n빨강 바탕에 크림 물방울'],['top_nubi_heart_pink','하트 누비 저고리','가슴 한가운데 빨간 하트가 들어간 분홍 누비 저고리.','두근두근 하트 누비\n가슴 가운데 빨간 하트'],['top_nubi_flower_lavender','꽃무늬 누비 저고리','연보라 바탕에 작은 꽃이 송송 핀 누비 저고리.','송송 꽃무늬 누비\n연보라 바탕에 작은 꽃']];
NUV.forEach(([id,nm,d,sd])=>{if(!WL[id]&&WL.top_nubi_pink_beige)WL[id]=WL.top_nubi_pink_beige;if(!cat('ow_'+id))CAT.push({id:'ow_'+id,nm,d,cat:'deco',icon:'',price:240,own:1,eq:'top',wid:id});const it=SHOPD['돼지']&&SHOPD['돼지'].items;if(it&&!it.includes('ow_'+id)){const k=it.lastIndexOf('ow_top_nubi_pink_beige');it.splice(k<0?it.length:k+1+NUV.findIndex(n=>n[0]===id),0,'ow_'+id)}if(window.__SD)window.__SD['ow_'+id]=sd.replace('\\n','\n')});
/* 인형탈 5종 추가(병아리·고양이·밤·송편·원숭이) — 그림은 곰탈 시트를 빌리고 색·모양은 입힐 때 그림 */
const SUITS=[['top_chicksuit','오리 인형탈 옷','노란 오리가 되는 옷. 머리에 깃털, 이마에 부리.','꽥꽥 오리 탈\n머리엔 깃털, 이마엔 부리'],['top_chestnutsuit','밤 얼굴탈 옷','뾰족 꼭지 달린 알밤이 되는 옷.','토실토실 알밤 탈\n뾰족 꼭지가 포인트'],['top_melonsuit','메론 인형탈 옷','그물 무늬에 꼭지 달린 메론이 되는 옷.','달콤달콤 메론 탈\n그물 무늬에 꼭지 쏙']];
SUITS.forEach(([id,nm,d,sd])=>{if(!WL[id]&&WL.top_bearsuit)WL[id]=WL.top_bearsuit;if(!cat('ow_'+id))CAT.push({id:'ow_'+id,nm,d,cat:'deco',icon:'',price:360,own:1,eq:'top',wid:id});if(window.__SD)window.__SD['ow_'+id]=sd});
/* 아이콘: 토끼에게 입힌 앞모습을 잘라 24칸에 */
function nuvIcon(){const R=window.__aniRef&&window.__aniRef('rabbit');if(!R||!window.__topFor||window.__introOn){setTimeout(nuvIcon,400);return}let ok=true;const T0=performance.now();NUV.forEach(([id])=>{const c=cat('ow_'+id);if(!c||c.icon)return;if(performance.now()-T0>8){ok=false;return}const li=window.__topFor(id,'rabbit',R);if(!li||!li.__wd){ok=false;return}
  const t=document.createElement('canvas');t.width=32;t.height=44;const g=t.getContext('2d');g.drawImage(li,0,0,32,44,0,0,32,44);const D=g.getImageData(0,0,32,44).data;let x0=99,y0=99,x1=-1,y1=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<0){ok=false;return}
  const w=x1-x0+1,h=y1-y0+1,sc=Math.max(1,Math.floor(22/Math.max(w,h))),ic=document.createElement('canvas');ic.width=ic.height=24;const q=ic.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(t,x0,y0,w,h,Math.round((24-w*sc)/2),Math.round((24-h*sc)/2),w*sc,h*sc);c.icon=ic.toDataURL()});if(!ok)setTimeout(nuvIcon,60);else if(window.__spRedraw)window.__spRedraw()}
/* 인형탈 모자(머리만): 곰·토끼는 기존 칸, 오리·메론·밤은 새로 */
const HOODS=[['head_chickhood','오리 인형탈 모자','이마에 부리 달린 노란 오리 모자예요.','꽥꽥 오리 모자\n이마엔 부리, 머리엔 깃털'],['head_melonhood','메론 인형탈 모자','그물 무늬에 꼭지 달린 메론 모자예요.','달콤달콤 메론 모자\n꼭지가 쏙'],['head_chestnuthood','알밤 인형탈 모자','뾰족 꼭지 달린 알밤 모자예요.','토실토실 알밤 모자\n뾰족 꼭지가 포인트']];
{/* 목 전통 매듭은 뺌 */for(const s2 in SHOPD){const it=SHOPD[s2]&&SHOPD[s2].items;if(Array.isArray(it)&&it.includes('ow_neck_knot'))it.splice(it.indexOf('ow_neck_knot'),1)}try{if(typeof WEAR!=='undefined'&&WEAR.neck==='neck_knot'){delete WEAR.neck;localStorage.setItem('sv_wear2',JSON.stringify(WEAR))}}catch(e){}}
HOODS.forEach(([id,nm,d,sd])=>{if(!WL[id]){const c=document.createElement('canvas');c.width=160;c.height=176;c.complete=false;c.naturalWidth=0;WL[id]=c}if(!cat('hh_'+id))CAT.push({id:'hh_'+id,nm,d,cat:'deco',icon:'',price:320,own:1,eq:'head',wid:id});if(window.__SD)window.__SD['hh_'+id]=sd});
function hoodIcon(){const R=window.__aniRef&&window.__aniRef('rabbit');if(!R||!window.__headFor||window.__introOn){setTimeout(hoodIcon,500);return}let ok=true;const T0=performance.now();
 [['hh_head_chickhood','head_chickhood'],['hh_head_melonhood','head_melonhood'],['hh_head_chestnuthood','head_chestnuthood'],['s2_head_bearhood','head_bearhood'],['s2_head_bunnyhood','head_bunnyhood'],...['mouse','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'].map(k=>['s2_hood_'+k,'hood_'+k])].forEach(([cid,id])=>{const c=cat(cid);if(!c||c.__hi)return;if(performance.now()-T0>8){ok=false;return}const li=window.__headFor(id,'rabbit',R);if(!li||!(li.__src||li.__bk)){ok=false;return}/* __bk: 미리 구운 그림(__src 없음) */
  const t=document.createElement('canvas');t.width=32;t.height=44;const g=t.getContext('2d');g.drawImage(R.i,0,0,32,32,0,12,32,32);g.drawImage(li,0,0,32,44,0,0,32,44);const D=g.getImageData(0,0,32,44).data;let x0=99,y0=99,x1=-1,y1=-1;for(let y=0;y<34;y++)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<0){ok=false;return}
  const w=x1-x0+1,h=y1-y0+1,sc=Math.max(1,Math.floor(22/Math.max(w,h))),ic=document.createElement('canvas');ic.width=ic.height=24;const q=ic.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(t,x0,y0,w,h,Math.round((24-w*sc)/2),Math.round((24-h*sc)/2),w*sc,h*sc);c.icon=ic.toDataURL();c.__hi=1});if(!ok)setTimeout(hoodIcon,60);else if(window.__spRedraw)window.__spRedraw()}
/* 인형탈 옷 아이콘: 탈 아이콘처럼 토끼 얼굴에 씌운 머리 부분(초상화)만 잘라 24칸에 — 옷 전체를 줄이면 작고 잘려 보여서 */
function suitIcon(){const R=window.__aniRef&&window.__aniRef('rabbit');if(!R||!window.__topFor||window.__introOn){setTimeout(suitIcon,500);return}let ok=true;const T0=performance.now();
 [['s2_top_bunnysuit','top_bunnysuit'],['s2_top_bearsuit','top_bearsuit'],...SUITS.map(x=>['ow_'+x[0],x[0]])].forEach(([cid,id])=>{const c=cat(cid);if(!c||c.__si||!WL[id])return;if(performance.now()-T0>8){ok=false;return}const li=window.__topFor(id,'rabbit',R);if(!li||!li.__wd){ok=false;return}
  const t=document.createElement('canvas');t.width=32;t.height=44;const g=t.getContext('2d');g.drawImage(R.i,0,0,32,32,0,12,32,32);g.drawImage(li,0,0,32,44,0,0,32,44);const D=g.getImageData(0,0,32,44).data;let x0=99,y0=99,x1=-1,y1=-1;for(let y=0;y<34;y++)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<0){ok=false;return}
  const w=x1-x0+1,h=y1-y0+1,sc=Math.max(1,Math.floor(22/Math.max(w,h))),ic=document.createElement('canvas');ic.width=ic.height=24;const q=ic.getContext('2d');q.imageSmoothingEnabled=false;q.drawImage(t,x0,y0,w,h,Math.round((24-w*sc)/2),Math.round((24-h*sc)/2),w*sc,h*sc);c.icon=ic.toDataURL();c.__si=1});if(!ok)setTimeout(suitIcon,60);else if(window.__spRedraw)window.__spRedraw()}
/* 탈·누비 아이콘은 처음 가게를 열 때 그림(시작할 땐 안 그림) *//* 탈·누비 아이콘(23개): 마을에선 안 그림(걷는 중 끊김 원인) — 처음 가게를 열 때 한 번에 8ms씩 그리고, 다 되면 목록 다시 그림 */{let icOn=false;const icGo=()=>{if(icOn)return;icOn=true;try{nuvIcon();hoodIcon();suitIcon()}catch(e){}};const _sui=window.shopUI;if(_sui)window.shopUI=function(nm){icGo();const r=_sui.apply(this,arguments);try{shopPre(nm)}catch(e){}return r}}
/* 가게 문을 열면 그 가게에서 파는 옷만 내 동물 몸에 미리 맞춰 둠(한 번에 6ms씩) — 고를 땐 이미 준비돼 있음 */function shopPre(nm){const D=SHOPD[nm];if(!D||!Array.isArray(D.items)||!window.__wlNeed)return;const Q=[];D.items.forEach(cid=>{const c=cat(cid);if(c&&c.wid&&c.eq&&WL[c.wid])Q.push(c.wid)});const step=()=>{const t0=performance.now();while(Q.length&&performance.now()-t0<6)window.__wlNeed(Q.shift());if(Q.length)setTimeout(step,30)};setTimeout(step,60)}
const META=@SHOP2META@;
if(!WORDER.includes('hair'))WORDER.splice(WORDER.indexOf('head'),0,'hair');if(!WORDER.includes('face'))WORDER.splice(WORDER.indexOf('hair'),0,'face');
/* 얼굴 장신구는 토끼 눈 높이(16줄)로 그려 둠 → 지금 동물의 앞모습에서 눈을 찾아 위아래로 옮김 */
{const eyeY=()=>{const I=RAB.i;if(!I||!I.complete||!(I.naturalWidth||I.width))return;try{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.drawImage(I,0,0,32,32,0,0,32,32);const D=g.getImageData(0,0,32,32).data,A=(x,y)=>D[(y*32+x)*4+3]>40,L=(x,y)=>{const i=(y*32+x)*4;return D[i]+D[i+1]+D[i+2]};for(let y=6;y<26;y++)for(let x=6;x<14;x++)if(A(x,y)&&L(x,y)<200&&A(x,y-1)&&L(x,y-1)>=200&&A(x-1,y)&&A(x+1,y)&&A(x,y+1)){window.__faceDY=y-16;return}window.__faceDY=0}catch(_){window.__faceDY=0}};eyeY();setInterval(eyeY,700)}
const LSg=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(_){return null}};
const pxc=(rows,pal,s)=>{s=s||1;const w=Math.max(...rows.map(r=>r.length)),c=document.createElement('canvas');c.width=w*s;c.height=rows.length*s;const g=c.getContext('2d');
 rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const v=pal[ch];if(v){g.fillStyle=v;g.fillRect(x*s,y*s,s,s)}}));return c};
const icon24=f=>{const c=document.createElement('canvas');c.width=c.height=24;const g=c.getContext('2d');g.imageSmoothingEnabled=false;f(g);return c.toDataURL()};

/* ---------- 1. shop2.png 레이어 ---------- */
const SH=new Image();
META.forEach(m=>{const cv=document.createElement('canvas');cv.width=160;cv.height=176;cv.complete=false;cv.naturalWidth=0;WL[m.id]=cv;
 CAT.push({id:'s2_'+m.id,nm:m.nm,d:m.d,cat:'deco',icon:'',price:m.price,own:1,eq:m.slot,wid:m.id})});
SH.onload=()=>{META.forEach(m=>{const cv=WL[m.id];cv.getContext('2d').drawImage(SH,m.lx,m.ly,160,176,0,0,160,176);cv.complete=true;cv.naturalWidth=160;cv.naturalHeight=176;
 const ic=document.createElement('canvas');ic.width=ic.height=24;ic.getContext('2d').drawImage(SH,m.ix,m.iy,24,24,0,0,24,24);const c=cat('s2_'+m.id);if(c)c.icon=ic.toDataURL()})};
SH.src='@SHOP2PNG@';
const S2=id=>'s2_'+id,has2=id=>META.some(m=>m.id===id);
const ids=f=>META.filter(f).map(m=>S2(m.id));

/* ---------- 2. 날개 6종 ---------- */
const WSH={/* 날개 도안(덜 뾰족·더 크게): x=0이 몸 쪽, 위로 솟아 바깥으로 둥글게 / 아랫단은 동글동글한 깃털 */
 F:["...........oooo..", ".........ooHHHHo.", ".......ooHHHHHHHo", "......oHHHHMMMHHo", ".....oHHHMMMMMMHo", "....oHHMMMMMMMMMo", "...oHHMMMMMMMMMMo", "..oHHMMMMMMMMMMo.", ".oHMMMMMMMMMMMMo.", "oHMMMMMDDDDDDDo..", "oMMMMDDDDDDDDDo..", "oMMDDDDDoDDDDo...", "oMDDDDDoDDDDDo...", "oDDDDoooDDDoo....", "oDDDDo..oooo.....", ".oDDo............", "..oo............."],
 B:["..............oo.", "............ooMo.", "..........ooMMMo.", "........ooMMMMMMo", "......ooMMMHMMMMo", "....ooMMMMHMMMMMo", "...oMMMMMHMMMMHMo", "..oMMMMMHMMMMHMMo", ".oMMMMMHMMMMHMMMo", "oMMMMDHMMMDHMMMDo", "oMMDDDMMDDDMMDDDo", "oDDDDoDDDDoDDDDo.", ".oDDo.oDDo.oDDo..", "..oo...oo...oo..."],
 I:["...........ooo..", ".........ooHHHo.", ".......ooHHMMHo.", "......oHHMMMMHo.", ".....oHMMMMMMMo.", "....oHMMMHMMMo..", "...oHMMMHMMMo...", "..oHMMMHMMoo....", ".oHMMMHMoo......", "oHMMMooo........", "oMMDDo..........", "oDDHDDo.........", "oDDDHDDo........", ".oDDDHDDo.......", ".oDDDDHDo.......", "..oDDDDo........", "...oooo........."],
 P:["..............o..", ".............oHo.", "..........o.oHHo.", ".........oHooHMo.", "........oHHoHMMo.", ".......oHHMHMMDo.", "......oHHMMMMMDo.", ".....oHHMMMMMDo..", "....oHMMMMMMDDo..", "...oHMMMMMDDDo...", "..oHMMMMDDDDo....", ".oHMMMDDDDDo.....", "oHMMDDDDDDDDo....", "oMMDDDoDDDDDDo...", "oMDDDo.oDDDDDDo..", "oDDo....ooDDDDDo.", ".oo.......oooooo."],
 X:["....ooo..........", "...oMMMoo........", "..oMMMMMMoo......", ".oMMMHMMMMMoo....", "oMMMMHMMMMMMMoo..", "oMMMMMHMMMMMMMMo.", "oMMDMMMHMMMMDMMMo", "oMDDDMMMHMMDDDMMo", "oDDDDDMMMDDDDDDo.", "oDDoDDDDDDDoDDDo.", ".oDooDDDDoo.oDo..", ".oo..oDDo....o...", "......oDo........", ".......o........."],
 Z:["........oooo.....", "......ooHHHHoo...", ".....oHHMMMMHHo..", "....oHMMMooMMMHo.", "...oHMMMoHHoMMMo.", "..oHMMMMoHHoMMMo.", ".oHMMMMMMooMMMo..", "oHMMMMMMMMMMMo...", "oMMMMMMMMMMoo....", "oMMMooooooo......", "oDDDDDDoo........", "oDDDDDDDDo.......", ".oDDHHDDDDo......", "..oDDHHDDDo......", "...oDDDDDo.......", "....ooooo........"]};
const WA={F:11,B:10,I:10,P:12,X:3,Z:8};
const WINGS=[
 ['wing_jujak','주작 날개','남쪽 하늘을 지키는 붉은 새 주작의 날개예요. 불꽃처럼 타오르며 펄럭여요.',520,'P',{o:'#b8361a',H:'#ffe680',M:'#ff9a3a',D:'#e8482a'},'#ffb03a'],
 ['wing_angel','천사 날개','구름 위에서 떨어진 깃털을 모아 지었대요. 새하얀 날개가 포근해요.',480,'F',{o:'#a8b6d4',H:'#ffffff',M:'#f4f7ff',D:'#d4ddf2'},'#ffffff'],
 ['wing_devil','악마 날개','장난꾸러기 꼬마 악마가 두고 간 날개예요. 박쥐처럼 뾰족해요.',480,'B',{o:'#3a0e1c',H:'#c8486a',M:'#8a2238',D:'#5a1428'},null],
 ['wing_fairy','요정 날개','달빛 연못에 사는 요정의 날개예요. 투명하게 반짝여요.',500,'I',{o:'#86c4e8',H:'#ffffff',M:'#d4f0ff',D:'#ffd4f0'},'#bfe8ff'],
 ['wing_fallen','타락 날개','어둠에 물든 깃털이 보랏빛으로 일렁여요. 아는 사람만 아는 전설이에요.',540,'X',{o:'#2a1a3c',H:'#a87af0',M:'#4a3466',D:'#2e2042'},'#8a4ae0'],
 ['wing_fantasy','환상 날개','꿈속에서만 볼 수 있다는 무지갯빛 날개예요. 분홍빛으로 은은히 빛나요.',560,'Z',{o:'#b08ad8',H:'#ffffff',M:'#ffcaf0',D:'#a8deff'},'#ff9ae0']];
const WC={};WINGS.forEach(([id,nm,d,pr,sh,pal,glow])=>{WC[id]={cv:pxc(WSH[sh],pal),a:WA[sh],glow,sh};
 CAT.push({id,nm,d,cat:'deco',price:pr,own:1,eq:'wing',wid:id,icon:icon24(g=>{const c=WC[id].cv;g.save();g.translate(12,15);g.drawImage(c,0,-WA[sh],c.width*.72,c.height*.72);g.scale(-1,1);g.drawImage(c,0,-WA[sh],c.width*.72,c.height*.72);g.restore()})})});
window.__drawWings=(...a)=>drawWings(...a);let flap0=-1e9;window.__wingFlap=()=>{flap0=performance.now()};
const flapAng=n=>{/* 30초마다 펄럭(1.4초), 그 사이엔 살랑 */const u=((n-flap0)<1400)?(n-flap0)/1400:((n%30000)<1400?(n%30000)/1400:-1);return u>=0?Math.sin(u*Math.PI*4)*.55*(1-u*.4):0};
/* 날개 붙는 자리: 지금 동물 몸의 옆 끝(가운데에서 몇 칸)을 재서 몸 폭에 맞춰 붙임 — 앞은 양 옆 끝 안쪽, 옆은 등 끝 안쪽 */
const WE=new WeakMap();function wEdge(dir){const C=window.__ME_CH||RAB,I=C&&C.i;if(!I||!(I.naturalWidth||I.width))return null;let m=WE.get(I);if(!m){m={};WE.set(I,m)}if(m[dir])return m[dir];
 try{const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d');q.drawImage(I,[0,2,3,1][dir]*32,0,32,32,0,0,32,32);const D=q.getImageData(0,0,32,32).data;let l=99,r=-1;for(let y=16;y<=24;y++)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>40){l=Math.min(l,x);r=Math.max(r,x)}
 if(r<0)return null;return m[dir]={l:16-l,r:r-15}}catch(_){return null}}
function drawWings(g,cx,cy,dir,id,t,still){const w=WC[id];if(!w)return;const n=performance.now();
 const ang=-.12+(still?0:Math.sin(t/650)*.05+flapAng(n));
 const sides=dir===0||dir===3?[-1,1]:[dir===1?1:-1];
 g.save();g.imageSmoothingEnabled=false;if(w.glow){g.shadowColor=w.glow;g.shadowBlur=4}
 const E=wEdge(dir);for(const s of sides){const off=dir===3?3:E?Math.max(dir===0?3:2,(s<0?E.l:E.r)-(dir===0?5:6)):(dir===0?3:2);g.save();g.translate(cx+s*off,cy-1);g.scale(s,1);g.rotate(ang);g.drawImage(w.cv,0,-w.a);g.restore()}
 g.restore()}

/* ---------- 3. 효과(아우라) 12종 + 간식 잠깐 효과 ---------- */
const AI={
 flower:["..a.a..",".ahaha.","aahyhaa",".ahaha.","..a.a.."],
 note:["...dd.","...daa","...d.a","...d..",".ddd..","dhdd..",".dd..."],
 gyul:["...g...","..gg...",".aaaaa.","ahaaaaa","ahaaaaa","aaaaaad",".aaddd."],
 star:["...a...","..aha..","aaahaaa",".aaaaa.","..aaa..",".aa.aa.","a.....a"],
 heart:[".aa.aa.","ahaaaaa","ahaaaaa",".aaaaa.","..aaa..","...a..."],
 snow:["...a...",".a.a.a.","..aaa..","aaahaaa","..aaa..",".a.a.a.","...a..."],
 fly:["aa...aa","aha.aha","aaadaaa",".aadaa.","aa.d.aa","a.....a"],
 maple:["...a...",".a.a.a.","aaahaaa",".aaaaa.","aaaaaaa","...d...","...d..."],
 bubble:[".aaa.","ah..a","a...a","a...a",".aaa."],
 coin:[".aaaaa.","ahhhhaa","ah...da","ah...da","ah...da","aadddda",".aaaaa."],
 firefly:[".h.","hah",".h."],
 steam:[".a.","a..",".a.","..a",".a."],
 cheese:["......a","....aaa","..aahaa","aaaaada","adaaaaa","aaaaaaa"]};
const AU=[
 ['aura_sakura','벚꽃 효과','봄날 꽃비를 몰래 담아 왔어요. 내 곁에 분홍 꽃잎이 맴돌아요.',1300,'flower',[{a:'#ffb3c8',h:'#ffe6ee',y:'#ffd34a'},{a:'#ff9ab8',h:'#fff',y:'#ffe066'}]],
 ['aura_note','음표 효과','흥얼흥얼 콧노래가 눈에 보여요. 알록달록 음표가 둥실둥실.',1300,'note',[{a:'#5a8ae8',d:'#2a4ab0',h:'#bfe0ff'},{a:'#ff7aa8',d:'#c03a6a',h:'#ffd0e0'},{a:'#6ac88a',d:'#2a8a4a',h:'#c8f0d0'}]],
 ['aura_gyul','귤 효과','제주에서 온 귤 할망의 선물이래요. 새콤달콤 귤이 동동 떠다녀요.',1350,'gyul',[{a:'#ff9a20',h:'#ffd070',d:'#d86a10',g:'#4a9a40'}]],
 ['aura_star','별 효과','은하수에서 길 잃은 별들이 나를 따라왔어요. 밤에 더 반짝여요.',1400,'star',[{a:'#ffd84a',h:'#fff6c0'},{a:'#ffe98a',h:'#ffffff'}]],
 ['aura_heart','하트 효과','좋아하는 마음이 넘쳐흘렀대요. 두근두근 하트가 퐁퐁 솟아요.',1400,'heart',[{a:'#ff6a8a',h:'#ffc8d4'},{a:'#ff9ab8',h:'#ffe0ea'}]],
 ['aura_snow','눈꽃 효과','눈꽃마을 첫눈의 정령이 깃들었어요. 반짝이는 눈꽃이 나를 감싸요.',1450,'snow',[{a:'#bfe6ff',h:'#ffffff'},{a:'#8ac8f0',h:'#e8f6ff'}]],
 ['aura_butterfly','나비 효과','꽃밭에서 놀던 나비들이 친구가 되었어요. 팔랑팔랑 따라다녀요.',1450,'fly',[{a:'#ffb84a',h:'#fff0b0',d:'#5a3a20'},{a:'#9ab8ff',h:'#e0ecff',d:'#3a3a6a'},{a:'#ff9ad8',h:'#ffe0f4',d:'#5a2a4a'}]],
 ['aura_maple','단풍 효과','가을 산 단풍잎이 겨울까지 놀러 왔어요. 빙글빙글 춤을 춰요.',1350,'maple',[{a:'#e8502a',h:'#ffb070',d:'#8a3a1a'},{a:'#ff9a2a',h:'#ffd88a',d:'#8a4a1a'}]],
 ['aura_bubble','비눗방울 효과','개울가 수달이 불어 준 방울이에요. 무지갯빛으로 동글동글.',1300,'bubble',[{a:'#8ad8ff',h:'#ffffff'},{a:'#c8a8ff',h:'#ffffff'},{a:'#ffb8e0',h:'#ffffff'}]],
 ['aura_coin','복엽전 효과','복을 부르는 엽전이 데구르르 굴러와요. 부자 될 기운 가득!',1600,'coin',[{a:'#f2c14e',h:'#ffe58a',d:'#a8741a'}]],
 ['aura_firefly','반딧불 효과','여름밤 반딧불이를 유리병에 담아 두었대요. 은은한 빛이 깜빡여요.',1500,'firefly',[{a:'#d8ff6a',h:'#ffffc0'},{a:'#a8f05a',h:'#f0ffc0'}]],
 ['aura_plum','매화 효과','눈 속에 피는 매화의 향기를 모았어요. 하얀 꽃잎이 살랑살랑.',1450,'flower',[{a:'#ffffff',h:'#ffe6ee',y:'#e2485a'},{a:'#ffe0e8',h:'#ffffff',y:'#ffd34a'}]]];
const AC={};const auraCv=(k,pals)=>pals.map(p=>pxc(AI[k],p));
AU.forEach(([id,nm,d,pr,k,pals])=>{AC[id]={k,cv:auraCv(k,pals)};
 CAT.push({id,nm,d,cat:'deco',price:pr,own:1,eq:'aura',wid:id,icon:icon24(g=>{const C=AC[id].cv;[[2,10],[13,3],[12,14]].forEach(([x,y],i)=>{const c=C[i%C.length];g.drawImage(c,x,y,c.width*1.4|0,c.height*1.4|0)})})})});
/* ---------- 눈송이 교환소 전용: 눈사람 인형·탈·옷·신발·눈꽃의 축복 ---------- */
AC.aura_bless={k:'bless',cv:AC.aura_snow.cv.concat(AC.aura_star.cv)};
function drawBless(g,cx,cy,C,t,front){const n=performance.now(),pu=.6+.3*Math.sin(n/380);g.save();
 if(!front){const gr=g.createRadialGradient(cx,cy+12,2,cx,cy+12,28);gr.addColorStop(0,'rgba(225,246,255,'+(.7*pu)+')');gr.addColorStop(.55,'rgba(150,210,255,'+(.32*pu)+')');gr.addColorStop(1,'rgba(150,210,255,0)');g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy+12,28,10,0,0,7);g.fill();
  const lg=g.createLinearGradient(0,cy-40,0,cy+12);lg.addColorStop(0,'rgba(200,236,255,0)');lg.addColorStop(1,'rgba(200,236,255,'+(.3*pu)+')');g.fillStyle=lg;g.fillRect(cx-15,cy-40,30,52);
  /* 발밑 빙글 도는 빛 점 고리 */for(let i=0;i<12;i++){const an=n/900+i*Math.PI/6;g.globalAlpha=.5+.5*Math.sin(n/150+i);g.fillStyle=i%3?'#ffffff':'#bfe8ff';g.fillRect(Math.round(cx+Math.cos(an)*22),Math.round(cy+12+Math.sin(an)*7),2,1)}g.globalAlpha=1}
 for(let r=0;r<2;r++){const NN=r?5:7,rx=r?15:24,ry=r?5:9,sp=r?-1400:2400,yo=r?-16:3;for(let i=0;i<NN;i++){const an=n/sp+i*Math.PI*2/NN,s=Math.sin(an);if((s>0)!==front)continue;const x=cx+Math.cos(an)*rx,y=cy+yo+s*ry+Math.sin(n/300+i)*1.5,c=C[(i+r)%C.length];g.globalAlpha=.8+.2*Math.sin(n/200+i);g.shadowColor='#bfe8ff';g.shadowBlur=6;g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2))}}
 if(front){g.shadowBlur=0;for(let i=0;i<8;i++){const sl=Math.floor(n/330)+i*7,h1=Math.sin(sl*12.9898)*43758.5453,h2=Math.sin(sl*78.233)*12345.678,f1=h1-Math.floor(h1),f2=h2-Math.floor(h2),a=Math.sin((n%330)/330*Math.PI),x=Math.round(cx-24+f1*48),y=Math.round(cy-38+f2*50);g.globalAlpha=a;g.fillStyle=i%2?'#ffffff':'#fff3a0';g.fillRect(x,y-2,1,5);g.fillRect(x-2,y,5,1);g.fillStyle='#ffffff';g.fillRect(x,y,1,1)}
  for(let i=0;i<7;i++){const u=((n/2300)+i/7)%1,x=Math.round(cx-20+((i*37)%40)+Math.sin(u*6+i)*3),y=Math.round(cy-40+u*52);g.globalAlpha=Math.min(1,(1-u)*2)*.9;g.fillStyle='#ffffff';g.fillRect(x,y,2,2)}}
 g.restore()}
{const pxIcon=(rows,pal)=>icon24(g=>{const h=rows.length,w=rows[0].length,sc=Math.max(1,Math.floor(22/Math.max(w,h))),ox=Math.round((24-w*sc)/2),oy=Math.round((24-h*sc)/2);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const ch=rows[y][x];if(ch===' ')continue;g.fillStyle=pal[ch];g.fillRect(ox+x*sc,oy+y*sc,sc,sc)}});
 const SP={o:'#4a5a78',w:'#ffffff',s:'#cfdcee',k:'#2a2a36',n:'#f08a30',r:'#d84a4a',d:'#a8303a'};
 const MAN=['  okkko  ','  okkko  ',' ooooooo ','  owwwo  ',' owkwkso ',' owwnnso ',' orrrrro ','  owwrso ','owwwkwwso','owwwwwwso','owwwkwwso',' owwwwso ','  ooooo  '];
 WL.head_snowhood=WL.head_snowhood||Object.assign(document.createElement('canvas'),{width:160,height:176,complete:false,naturalWidth:0});if(!WL.top_snowsuit&&WL.top_bearsuit)WL.top_snowsuit=WL.top_bearsuit;
 [['sx_head_snowhood','눈사람 탈','머리에 쏙 쓰는 눈사람 인형탈. 양동이 모자에 당근 코!','head','head_snowhood',MAN.slice(0,8)],
  ['sx_top_snowsuit','눈사람 옷','통째로 눈사람이 되는 인형탈 옷. 빨간 목도리는 덤.','top','top_snowsuit',MAN]].forEach(([id,nm,d,eq,wid,rows])=>{if(!cat(id))CAT.push({id,nm,d,cat:'deco',price:0,own:1,eq,wid,icon:pxIcon(rows,SP)})});
 if(!cat('sx_hand_snowdoll')&&typeof OW_LAYER!=='undefined'&&OW_LAYER.hand_snowdoll){if(!WL.hand_snowdoll){const i=new Image();i.src=OW_LAYER.hand_snowdoll;WL.hand_snowdoll=i}CAT.push({id:'sx_hand_snowdoll',nm:'눈사람 인형',d:'품에 쏙 안기는 꼬마 눈사람 인형. 녹지 않아요!',cat:'deco',price:0,own:1,eq:'hand',wid:'hand_snowdoll',icon:OW_ICON.hand_snowdoll})}
 if(!cat('aura_bless'))CAT.push({id:'aura_bless',nm:'눈꽃의 축복',d:'눈꽃마을의 첫눈이 내린 축복. 빛 고리와 눈꽃이 온몸을 감싸요.',cat:'deco',price:0,own:1,eq:'aura',wid:'aura_bless',icon:icon24(g=>{g.fillStyle='rgba(190,232,255,.55)';g.beginPath();g.ellipse(12,18,11,4,0,0,7);g.fill();const C=AC.aura_bless.cv;[[2,9],[12,2],[13,13],[6,4]].forEach(([x,y],i)=>{const c=C[i%C.length];g.drawImage(c,x,y,c.width*1.4|0,c.height*1.4|0)});g.fillStyle='#fff3a0';g.fillRect(19,5,1,5);g.fillRect(17,7,5,1)})});
}
/* 간식 먹으면 잠깐 뜨는 효과(30초) */
const TA={steam:auraCv('steam',[{a:'#ffffff'},{a:'#f0f0f6'}]),heart:AC.aura_heart.cv,coin:AC.aura_coin.cv,bubble:AC.aura_bubble.cv,note:AC.aura_note.cv,gyul:AC.aura_gyul.cv,star:AC.aura_star.cv,cheese:auraCv('cheese',[{a:'#f5c842',h:'#fff0a0',d:'#d9a21c'}])};
function drawAura(g,cx,cy,C,k,t,front){if(k==='bless')return drawBless(g,cx,cy,C,t,front);const N=C===TA.steam?4:6,n=performance.now();
 for(let i=0;i<N;i++){let x,y,a=1;
  if(k==='steam'){const u=((t/1600)+i/N)%1;x=cx+(i-1.5)*5+Math.sin(u*6+i)*2;y=cy-10-u*14;a=1-u;if(!front)continue}
  else if(k==='bubble'||k==='firefly'){const u=((t/2600)+i/N)%1,ph=i*1.3;x=cx+Math.sin(ph+t/700)*19;y=cy+14-u*30;if((Math.sin(ph+t/700+Math.PI/2)>0)!==front)continue;a=k==='firefly'?.5+.5*Math.sin(t/180+i*2):Math.min(1,(1-u)*3)}
  else{const an=t/2200+i*Math.PI*2/N,s=Math.sin(an);if((s>0)!==front)continue;x=cx+Math.cos(an)*20;y=cy+2+s*16+Math.sin(t/320+i)*1}
  const c=C[i%C.length];g.save();g.globalAlpha=Math.max(0,a);if(k==='firefly'){g.shadowColor='#e8ff8a';g.shadowBlur=4}g.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2));g.restore()}}

/* ---------- 4. 신발 이펙트 ---------- */
const KIND={feet_shoes:'plum',feet_sh_pink:'camellia',feet_sh_fur:'feather',feet_sh_wood:'leaf',feet_sh_silk:'silk',feet_jipsin:'straw',feet_sh_snow:'snow',feet_sh_fire:'fire',feet_sh_cloud:'cloud',feet_sh_snowman:'snowman'};
const px=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w||1,h||1)};
const FXD={
 plum:(g,x,y,u,r)=>{const fy=y-Math.round(u*6);px(g,'#e2383a',x-1,fy-2,2);px(g,'#e2383a',x-1,fy+1,2);px(g,'#e2383a',x-2,fy-1,1,2);px(g,'#e2383a',x+1,fy-1,1,2);px(g,'#ff8a7a',x-1,fy-1);px(g,'#ffe066',x,fy)},
 camellia:(g,x,y,u,r)=>{const fy=y-Math.round(u*7);px(g,'#c81e3a',x-2,fy-2,4,4);px(g,'#c81e3a',x-1,fy-3,2,6);px(g,'#c81e3a',x-3,fy-1,6,2);px(g,'#ff5a6a',x-1,fy-2,1,1);px(g,'#ffe066',x-1,fy-1,2,2)},
 feather:(g,x,y,u,r)=>{const fx=x+Math.round(Math.sin(u*6+r*6)*3),fy=y-6+Math.round(u*5);px(g,'#ffffff',fx,fy,1,3);px(g,'#dfe8ff',fx+1,fy+1,1,2);px(g,'#9ab0d8',fx,fy+3)},
 leaf:(g,x,y,u,r)=>{const fx=x+Math.round(Math.sin(u*5+r*6)*4),fy=y-8+Math.round(u*8),c=r<.5?'#5aa040':'#8ac850';px(g,c,fx,fy,2,2);px(g,c,fx+1,fy-1);px(g,'#3a7a2a',fx,fy+2)},
 silk:(g,x,y,u,r)=>{const fy=y-3-Math.round(u*8),s=u<.5?1:0;px(g,'#c89af0',fx0(x,r),fy,1,1);px(g,'#b07ae0',fx0(x,r)-1-s,fy,1);px(g,'#b07ae0',fx0(x,r)+1+s,fy,1);px(g,'#b07ae0',fx0(x,r),fy-1-s,1);px(g,'#b07ae0',fx0(x,r),fy+1+s,1);px(g,'#f6e6ff',fx0(x,r),fy)},
 straw:(g,x,y,u,r)=>{const fy=y-1-Math.round(u*5),fx=x+Math.round((r-.5)*8*u);px(g,'#e8c86a',fx,fy,3,1);px(g,'#c8a040',fx+1,fy-1,2,1);if(r>.5)px(g,'#d8c8a0',fx-2,fy+1)},
 snow:(g,x,y,u,r)=>{const fy=y-2-Math.round(u*9),fx=x+Math.round(Math.sin(u*4+r*5)*3);px(g,'#ffffff',fx-1,fy,3,1);px(g,'#ffffff',fx,fy-1,1,3);px(g,'#9ad8ff',fx,fy)},
 fire:(g,x,y,u,r)=>{const fy=y-1-Math.round(u*9),s=u<.5?1:0;px(g,'#e2382a',x-1-s,fy,2+s*2,2);px(g,'#ff9a2a',x-1,fy-1,2,2);px(g,'#ffe066',x,fy-2,1,2)},
 snowman:(g,x,y,u,r)=>{/* 눈사람 신발: 발자국마다 눈 뭉치 퐁 + 꼬마 눈사람·눈꽃이 솟아오름 */const rr=1+Math.round(u*3),fy=y-Math.round(u*3);px(g,'#ffffff',x-rr,fy-1,rr*2+1,2);px(g,'#e6f2ff',x-rr+1,fy-2,rr*2-1,1);if(r<.45){const sx=x+Math.round((r-.22)*18),sy=y-4-Math.round(u*9);px(g,'#4a5a78',sx-2,sy-1,5,4);px(g,'#ffffff',sx-1,sy,3,2);px(g,'#4a5a78',sx-1,sy-4,3,3);px(g,'#ffffff',sx,sy-3);px(g,'#d84a4a',sx-1,sy-1,3,1);px(g,'#f08a30',sx+1,sy-3)}else{const sx=x+Math.round((r-.72)*18),sy=y-3-Math.round(u*11);px(g,'#ffffff',sx-1,sy,3,1);px(g,'#ffffff',sx,sy-1,1,3);px(g,'#9ad8ff',sx,sy)}},
 cloud:(g,x,y,u,r)=>{const rr=1.5+u*3;g.fillStyle='#ffffff';g.beginPath();g.arc(x+(r-.5)*6,y-2-u*3,rr,0,7);g.fill();g.fillStyle='#dfe6f5';g.beginPath();g.arc(x+(r-.5)*6+1,y-1-u*3,rr*.6,0,7);g.fill()}};
function fx0(x,r){return x+Math.round((r-.5)*8)}
const LIFE={snowman:950,plum:800,camellia:850,feather:1000,leaf:1000,silk:650,straw:600,snow:1000,fire:600,cloud:700};
const WP=[];let wlast=0;
window.__shoeFx=function(g,x,y,dir,walk,t){const k=KIND[WEAR.feet];const n=performance.now();
 const gp=window.__pPos?window.__pPos():{x,y},ox=gp.x-x,oy=gp.y-y;
 if(k&&walk&&n-wlast>(k==='silk'||k==='fire'?80:110)){wlast=n;const bx=dir===1?6:dir===2?-6:0,by=dir===3?3:dir===0?-2:0;WP.push({x:gp.x+bx+(Math.random()*6-3),y:gp.y+by-1+(Math.random()*3-1),t0:n,k,r:Math.random()})}
 for(let i=WP.length-1;i>=0;i--){const q=WP[i],u=(n-q.t0)/LIFE[q.k];if(u>=1){WP.splice(i,1);continue}g.save();g.globalAlpha=1-u;FXD[q.k](g,Math.round(q.x-ox),Math.round(q.y-oy),u,q.r);g.restore()}};

/* ---------- 5. 캐릭터 훅: 날개(뒤)·효과·날개신 ---------- */
window.__drawTmpAura=(g,x,by,k,t,front)=>{if(TA[k])drawAura(g,x,by+18,TA[k],k,t,front)};
const tmpAura=()=>{const F=window.__fx||{};return F.au&&F.au.t>performance.now()?F.au:null};
window.__sprPre=function(g,x,by,dir,walk,t){
 if(WEAR.aura&&AC[WEAR.aura])drawAura(g,x,by+18,AC[WEAR.aura].cv,AC[WEAR.aura].k,t,false);
 const ta=tmpAura();if(ta)drawAura(g,x,by+18,TA[ta.k],ta.k,t,false);
 if(WEAR.wing&&dir!==3)drawWings(g,x,by+23,dir,WEAR.wing,t)};
window.__sprPost=function(g,x,by,dir,walk,t){
 if(WEAR.wing&&dir===3)drawWings(g,x,by+23,dir,WEAR.wing,t);
 if(WEAR.aura&&AC[WEAR.aura])drawAura(g,x,by+18,AC[WEAR.aura].cv,AC[WEAR.aura].k,t,true);
 const ta=tmpAura();if(ta)drawAura(g,x,by+18,TA[ta.k],ta.k,t,true)};
window.__shoeLift=t=>WEAR.feet==='feet_sh_fur'?3+Math.round(Math.sin(t/300)*1.5):0;
/* 다른 사람(온라인)도 효과·날개·신발 이펙트가 보이게: online.js drawOther가 부름(o.w=그 사람 WEAR, 좌표는 월드 그대로) */
window.__fxOther=function(g,o,x,by,walk,t,front){const w=o.w;if(!w)return;const d=o.d|0;
 if(!front){if(w.aura&&AC[w.aura])drawAura(g,x,by+18,AC[w.aura].cv,AC[w.aura].k,t,false);if(w.wing&&d!==3)drawWings(g,x,by+23,d,w.wing,t);
  const k=KIND[w.feet],n=performance.now(),P=o.__fp||(o.__fp=[]);if(k&&walk&&n-(o.__fl||0)>(k==='silk'||k==='fire'?80:110)){o.__fl=n;const bx=d===1?6:d===2?-6:0,bY=d===3?3:d===0?-2:0;P.push({x:o.x+bx+(Math.random()*6-3),y:o.y+bY-1+(Math.random()*3-1),t0:n,k,r:Math.random()})}
  for(let i=P.length-1;i>=0;i--){const q=P[i],u=(n-q.t0)/LIFE[q.k];if(u>=1){P.splice(i,1);continue}g.save();g.globalAlpha=1-u;FXD[q.k](g,Math.round(q.x),Math.round(q.y),u,q.r);g.restore()}}
 else{if(w.wing&&d===3)drawWings(g,x,by+23,d,w.wing,t);if(w.aura&&AC[w.aura])drawAura(g,x,by+18,AC[w.aura].cv,AC[w.aura].k,t,true)}};
/* 호패·순위 얼굴에도 날개 */
window.svDrawAv=e=>{if(!e)return;const c=e.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,32,44);if(WEAR.wing)drawWings(c,16,35,0,WEAR.wing,0,true);if(RAB.i.complete)c.drawImage(RAB.i,0,0,32,32,0,12,32,32);for(const sl of WORDER){const id=WEAR[sl];if(!id||window.__hideSl&&window.__hideSl(sl,null,WEAR))continue;const li=WL[id];if(li&&li.complete&&li.naturalWidth)c.drawImage(li,0,0,32,44,0,sl==='face'&&!li.__fdy?(window.__faceDY||0):0,32,44)}};

/* ---------- 6. 상점 미리보기: 움직이는 그림(신발 이펙트·날개 펄럭·효과) ---------- */
const REELS=[['reel_red','다홍 얼레','#d8402a','#f07a5a','#8a2a1a'],['reel_blue','쪽빛 얼레','#3a6ac8','#6a9ae8','#1e3a7a'],['reel_green','풀빛 얼레','#4aa060','#7acc88','#1e5a30'],['reel_pink','분홍 얼레','#f08aa8','#ffc0d0','#a84a6a'],['reel_purple','보라 얼레','#8a5ab8','#b88ae0','#4a2a6a'],['reel_gold','황금 얼레','#e8b030','#ffe070','#8a6010']];
const reelCv=(c,h,d)=>pxc(["................","..kk........kk..",".kcck......kcck.",".khck......khck.",".khckkkkkkkkhck.",".khckwwwwwwkhck.",".khckwsssswkhckkkk",".khckwwwwwwkhckaak",".khckwsssswkhckaak",".khckwwwwwwkhckkkk",".khckkkkkkkkhck.",".khck......khck.",".kcdk......kcdk.","..kk........kk.."],{k:'#462c24',c,h,d,w:'#f0ece0',s:'#c8c4b8',a:'#be8250'});
REELS.forEach(([id,nm,c,h,d])=>{const cv=reelCv(c,h,d);CAT.push({id,nm,d:'얼레 판을 '+nm.split(' ')[0]+'으로 칠했어요. 끼우면 연날리기 얼레 색이 바뀌어요.',cat:'play',price:70,own:1,eq:'reel',wid:id,part:'arm',icon:icon24(g=>g.drawImage(cv,3,5))});});
const RC={};REELS.forEach(r=>RC[r[0]]=reelCv(r[2],r[3],r[4]));RC.spool=reelCv('#be8250','#d9a170','#9c6638');{const sp=cat('spool');if(sp){sp.eq='reel';sp.wid='spool';sp.part='arm';sp.nm='나무 얼레';sp.d='손때 묻은 기본 나무 얼레예요. 끼우면 연날리기 얼레가 나무색이 돼요.'}}
const oldTry=window.tryOn;
window.tryOn=function(cv,c){if(!cv||!c||!c.eq)return;if(c.eq==='nametag')return oldTry(cv,c);const q=cv.getContext('2d');q.imageSmoothingEnabled=false;
 const tok={};cv.__tok=tok;const W2=Object.assign({},WEAR,window.__tryW||{});W2[c.eq]=c.wid;{const HG=['head','band','ear','hair'];if(c.wid&&HG.includes(c.eq))HG.forEach(k=>{if(k!==c.eq)W2[k]=null})}
 if(c.eq==='wing'&&c.wid&&c.wid!==WEAR.wing)window.__wingFlap();
 const P=[];let pl=0;const walk=c.eq==='feet'&&!!W2.feet;/* 신발은 효과가 없어도 미리보기에서 걸어 보임 */
 /* 캐릭터(+입은 것·날개·효과)를 먼저 1배로 그려 둘레를 재고, 미리보기 칸을 꽉 채우게 확대 */
 const body=(q,t,n,fx)=>{const lift=W2.feet==='feet_sh_fur'?3+Math.round(Math.sin(t/300)*1.5):0,wc=walk?1+Math.floor(t/110)%4:0,by=12-lift;
  if(W2.aura&&AC[W2.aura])drawAura(q,16,by+18,AC[W2.aura].cv,AC[W2.aura].k,t,false);
  if(W2.wing)drawWings(q,16,by+23,0,W2.wing,t);
  const I=walk?RAB.w:RAB.i;if(I&&I.complete)q.drawImage(I,walk?(wc-1)*32:0,0,32,32,0,by,32,32);
  for(const sl of WORDER){const id=W2[sl];if(!id||window.__hideSl&&window.__hideSl(sl,null,W2))continue;const li=(window.__wlNeed?window.__wlNeed(id):WL[id]);const _tl=sl==='bottom'&&W2.top&&WL[W2.top],_bm=_tl&&window.__botMask?window.__botMask(li,_tl,wc,0,_tl.__nw||!walk||typeof WOF!=='function'?0:WOF(0,wc)):null;if(_bm){q.drawImage(_bm,0,by-12);continue}if(li&&li.complete&&li.naturalWidth)q.drawImage(li,wc*32,0,32,44,0,by-12+(sl==='feet'||sl==='bottom'||li.__nw||!walk||typeof WOF!=='function'?0:WOF(0,wc))+(sl==='face'&&!li.__fdy?(window.__faceDY||0):0),32,44)}
  if(W2.aura&&AC[W2.aura])drawAura(q,16,by+18,AC[W2.aura].cv,AC[W2.aura].k,t,true);
  if(!fx)return;const k=KIND[W2.feet];if(k&&walk&&n-pl>120){pl=n;P.push({x:16+(Math.random()*10-5),y:43-lift+(Math.random()*2-1),t0:n,k,r:Math.random()})}
  for(let i=P.length-1;i>=0;i--){const p=P[i],u=(n-p.t0)/LIFE[p.k];if(u>=1){P.splice(i,1);continue}q.save();q.globalAlpha=1-u;FXD[p.k](q,Math.round(p.x),Math.round(p.y),u,p.r);q.restore()}};
 let fit=null;const measure=()=>{const m=document.createElement('canvas');m.width=m.height=112;const g=m.getContext('2d');let x0=112,y0=112,x1=-1,y1=-1;
  for(const tt of [0,700,1400,2100]){g.clearRect(0,0,112,112);g.save();g.translate(40,34);body(g,tt,0,false);g.restore();const d=g.getImageData(0,0,112,112).data;
   for(let y=0;y<112;y++)for(let x=0;x<112;x++)if(d[(y*112+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(x1<0)return null;x0-=40;x1-=40;y0-=34;y1-=34;const bw=x1-x0+3,bh=y1-y0+5,sc=Math.min(120/bw,118/bh);return {sc,ox:64-(x0+x1+1)/2*sc,oy:124-(y1+2)*sc,fy:y1}};
 const frame=()=>{if(cv.__tok!==tok||!document.body.contains(cv))return;const n=performance.now(),t=n;q.clearRect(0,0,cv.width,cv.height);
  if(c.eq==='reel'){const r=RC[W2.reel];if(r)q.drawImage(r,64-r.width*3.5,64-r.height*3.5,r.width*7,r.height*7);return}
  const I=walk?RAB.w:RAB.i;if(!fit&&I&&I.complete)fit=measure();const F=fit||{sc:3,ox:16,oy:-6,fy:44},sc=F.sc;
  q.fillStyle='rgba(120,100,150,.22)';q.beginPath();q.ellipse(64,F.oy+(F.fy+.5)*sc,30,4.5,0,0,7);q.fill();
  q.save();q.translate(F.ox,F.oy);q.scale(sc,sc);body(q,t,n,true);q.restore();requestAnimationFrame(frame)};
 frame();if(!RAB.i.complete)setTimeout(()=>{if(cv.__tok===tok)frame()},400)};

/* ---------- 7. 간식 12종 + 먹은 효과 ---------- */
const M=window.__PXM,K='#3a2418';
[['f_potato','구운 감자','포슬포슬 김이 나요. 먹으면 30초 동안 든든하게 몸이 커져요.',30,'round',{c:'#c8945a',h:'#e8c088',d:'#8a5a2a',g:'#c8945a'}],
 ['f_mandu','만두','속이 꽉 찬 찐만두예요. 먹으면 30초 동안 콧노래 음표가 흘러나와요.',35,'round',{c:'#f8f2e2',h:'#ffffff',d:'#d8c8a8',g:'#f8f2e2'}]].forEach(([id,nm,d,pr,m,pal])=>{if(!cat(id))CAT.push({id,nm,d,cat:'food',price:pr,icon:__pxi(M[m],Object.assign({k:K},pal))})});
{const ch=cat('gift_cheese');if(ch){ch.cat='food';ch.nm='치즈';ch.d='쥐가 아주 좋아하는 고소한 치즈예요. 먹으면 10초 동안 치즈가 둥실둥실 따라와요.'}}
if(!cat('f_mint'))CAT.push({id:'f_mint',nm:'박하사탕',d:'화한 박하 맛 사탕이에요. 먹으면 10초 동안 몸이 콩알만 해져요.',cat:'food',price:10,icon:__pxi(M.round,{k:K,c:'#f4fbf6',h:'#ffffff',d:'#4aa880',g:'#bfead6'})});
const SND={gogu:'호호 불어 먹는 달콤한 군고구마예요. 먹으면 10초 동안 힘이 나서 빨라져요.',hotteok:'꿀이 주르륵 흐르는 호떡이에요. 먹으면 10초 동안 하트가 퐁퐁 솟아요.',gotgam:'호랑이도 무서워한 곶감이에요. 먹으면 10초 동안 기운이 펄펄 통통 뛰어요.',gunbam:'톡톡 터지는 군밤이에요. 먹으면 10초 동안 복엽전이 데구르르 따라와요.',
 f_bungeo:'팥이 꽉 찬 붕어빵이에요. 먹으면 10초 동안 보글보글 물방울이 올라와요.',f_hoppang:'호호 불어 먹는 찐빵이에요. 먹으면 10초 동안 머리 위로 김이 모락모락.',f_gyul:'새콤달콤 겨울 귤이에요. 먹으면 10초 동안 빨라지고 귤이 둥실 떠요.',f_yeot:'쫀득쫀득 착 붙는 엿이에요. 먹으면 10초 동안 행운의 별이 반짝여요.',f_gangjeong:'깨가 고소한 쌀강정이에요. 먹으면 10초 동안 바삭바삭 통통 뛰어요.'};
for(const k in SND){const c=cat(k);if(c)c.d=SND[k]}
const SHD={shoes:'붉은 매화를 수놓았어요. 걸으면 매화 꽃잎이 날려요.',sh_pink:'겨울에 피는 동백을 수놓았어요. 걸으면 동백꽃이 피어나요.',sh_fur:'발목에 작은 날개가 달렸어요. 신으면 살짝 떠서 걸어요.',sh_wood:'숲속 나무로 깎은 신이에요. 걸으면 나뭇잎이 흩날려요.',sh_silk:'보랏빛 비단으로 지었어요. 걸을 때마다 보랏빛이 반짝여요.',jipsin:'볏짚을 꼬아 만든 신이에요. 걸으면 지푸라기가 폴폴 날려요.',sh_snow:'첫눈을 모아 지은 신이에요. 걸으면 눈꽃이 흩날려요.',sh_fire:'도깨비불을 담았대요. 걸으면 발밑에 불꽃이 일어요.',sh_cloud:'구름 위를 걷듯 폭신해요. 걸으면 구름이 몽글몽글.'};
for(const k in SHD){const c=cat(k);if(c)c.d=SHD[k]}{const c=cat('shoes');if(c)c.nm='매화신';const f=cat('sh_fur');if(f)f.nm='날개신';const pk=cat('sh_pink');if(pk)pk.nm='동백신'}
SHOPD['간식'].items=['gogu','f_potato','hotteok','gotgam','gunbam','f_bungeo','f_hoppang','f_mandu','f_gyul','f_yeot','f_gangjeong','gift_cheese','f_mint'].filter(cat);
/* 간식은 10초짜리라 싸게, 주막(호랑이) 음식은 30초라 비싸게 */
{const w=cat('sh_white');if(w)w.price=900}
{const SP={gogu:12,f_potato:15,hotteok:15,gotgam:12,gunbam:12,f_bungeo:12,f_hoppang:15,f_mandu:15,f_gyul:8,f_yeot:10,f_gangjeong:15,gift_cheese:12,f_mint:10};for(const k in SP){const c=cat(k);if(c)c.price=SP[k]}
 const SN=new Set(SHOPD['간식'].items);for(const k of SHOPD['호랑이'].items){const c=cat(k);if(c&&!SN.has(k)&&c.price)c.price=Math.round(c.price*1.8/10)*10}}
{const o=window.__eatFx,D=10000;window.__eatFx=function(id,n){const F=window.__fx=window.__fx||{},au=(k,m)=>{F.au={k,t:n+D};return m};
 switch(id){
  case 'gogu':window.__boost=n+D;return au('steam','군고구마 먹고 힘이 불끈! 10초 동안 빨라져요 🍠');
  case 'f_potato':if(!(F.big>n))F.bigN=1;F.big=n+D;F.small=0;return au('steam','포슬포슬 든든해서 10초 동안 몸이 커져요 🥔');
  case 'hotteok':return au('heart','달콤해서 10초 동안 하트가 퐁퐁 솟아요 💕');
  case 'gotgam':F.hop=n+D;return '곶감 먹고 기운 펄펄! 10초 동안 통통 뛰어요';
  case 'gunbam':return au('coin','톡톡! 10초 동안 복엽전이 따라와요 🌰');
  case 'f_bungeo':return au('bubble','보글보글~ 10초 동안 물방울이 올라와요 🐟');
  case 'f_hoppang':return au('steam','호호~ 10초 동안 김이 모락모락 나요');
  case 'f_mandu':return au('note','배불러서 10초 동안 콧노래가 절로 ♪');
  case 'f_gyul':window.__boost=n+D;return au('gyul','새콤달콤! 10초 동안 빨라지고 귤이 둥실 🍊');
  case 'f_yeot':return au('star','착 붙는 행운! 10초 동안 별이 반짝여요 ✨');
  case 'f_gangjeong':F.hop=n+D;return '바삭바삭! 10초 동안 통통 뛰어요';
  case 'gift_cheese':return au('cheese','고소해라~ 10초 동안 치즈가 둥실둥실 🧀');
  case 'f_mint':F.small=n+D;F.big=0;return au('star','화~하다! 10초 동안 몸이 콩알만 해져요 🍬');
  default:return o?o(id,n):null}}}

/* ---------- 8. 교환소 이름표 이야기 + 효과 ---------- */
const NTS={snow:'첫눈 오던 밤 마을 이름이 생겼대요. 그날의 눈꽃을 본떠 만들었어요.',plum:'추위 속에 가장 먼저 피는 매화예요. 올해도 꿋꿋하라는 응원이 담겼어요.',bamboo:'대쪽 같은 마음을 지키라는 뜻이에요. 뒷산 대숲 바람 소리가 들려요.',pine:'사철 푸른 소나무처럼 변치 말자는 약속이에요. 마을 어귀 소나무 아래서 지었대요.',maple:'가을 산을 물들인 단풍잎이에요. 지난가을 추억을 오래 간직해요.',lotus:'진흙 속에서도 맑게 피는 연꽃이에요. 마음씨 고운 친구에게 어울려요.',cloud:'산마루에 걸린 뭉게구름이에요. 어디든 둥실 떠나고 싶은 날 달아요.',moon:'보름달에 소원을 빌던 밤을 담았어요. 달님이 내 이름을 기억해 줄 거예요.',wave:'바다 건너온 이야기꾼이 남긴 물결무늬예요. 넓은 세상을 꿈꾸는 친구 거예요.',vine:'끝없이 이어지는 덩굴무늬예요. 오래오래 이어질 인연을 빌어요.',knot:'한 올 한 올 엮은 매듭처럼 맺은 우정이에요. 풀리지 않게 꼭 묶었어요.',flame:'밤길을 밝혀 준 도깨비불 이야기예요. 장난꾸러기 도깨비가 몰래 붙여 줬대요.'};
for(const k in NTS){const c=cat('nt_d_'+k);if(c)c.d=NTS[k]}
SHOPD['말'].items=SHOPD['말'].items.concat(AU.map(a=>a[0]));

/* ---------- 9. 가게 진열 ---------- */
const owHand=CAT.filter(c=>/^ow_/.test(c.id)&&c.eq==='hand').map(c=>c.id);
SHOPD['돼지'].items=SHOPD['돼지'].items.concat(
 ids(m=>/^skirt_/.test(m.id)),
 ['top_musa','bottom_musa','top_pirate','bottom_pirate','top_pajama','bottom_pajama','top_bearsuit','top_bunnysuit'].filter(has2).map(S2),
 owHand,ids(m=>/^hand_pouch_/.test(m.id)));
{const it=SHOPD['돼지'].items,k=it.indexOf('s2_top_bunnysuit');it.splice(k<0?it.length:k+1,0,...SUITS.map(x=>'ow_'+x[0]).filter(i=>!it.includes(i)))}
SHOPD['쥐'].items=SHOPD['쥐'].items.filter(i=>!owHand.includes(i)).concat(
 ids(m=>/^head_(ribbon|hwangjini|crown|halo|devil|satgat|pirate|nightcap|bearhood|bunnyhood)$/.test(m.id)),ids(m=>m.slot==='face'),ids(m=>/^hand_(sword|cutlass)$/.test(m.id)),ids(m=>m.slot==='hair'),ids(m=>/^band_/.test(m.id)),ids(m=>/^hood_/.test(m.id)),WINGS.map(w=>w[0]));
/* 토끼 러브라인 두 번째 선물(매화 머리핀)은 받는 쥐 본인 가게가 아니라 바로 오른쪽 신발 가게(소 사장님)에서 팖 */SHOPD['쥐'].items=SHOPD['쥐'].items.filter(i=>i!=='gift_marble');if(!SHOPD['소'].items.includes('gift_marble'))SHOPD['소'].items.push('gift_marble');
{const it=SHOPD['쥐'].items,k=it.indexOf('s2_head_bunnyhood');it.splice(k<0?it.length:k+1,0,...HOODS.map(x=>'hh_'+x[0]).filter(i=>!it.includes(i)))}
/* 연 가게는 연만 판다: 얼레(나무·색깔별)는 팔지 않는다 (2026-12-19 결정). 예전에 산 얼레는 행낭에 그대로 남는다 */
SHOPD['연가게'].items=SHOPD['연가게'].items.filter(i=>!/^t_/.test(i)&&i!=='gift_marble'&&i!=='spool'&&!/^reel_/.test(i));
SHOPD['연가게'].line='튼튼한 연 사세요~ 산 연은 연날리기에서 바로 날릴 수 있어요!';
/* 연 아이콘: 연날리기 게임 그림과 같은 도안 */
const KP={k:'#5e4a3a',w:'#f4efe4',r:'#d9453f',b:'#3b6fc4',y:'#f2c14e',g:'#5aa060',p:'#f08aa8',o:'#ef8a3c',n:'#2a3a6a',s:'#fff6d8'};
const KD=window.__KITE_ART={
 kite:['kkkkkkkkkkkkk','kwwwwwkwwwwwk','kkwrrwkwrrwkk','kwkrrwkwrrkwk','kwwkwwkwwkwwk','kwwwkwkwkwwwk','kbbbb...bbbbk','kkkkk...kkkkk','kbbbb...bbbbk','kwwwkwkwkwwwk','kwwkwwkwwkwwk','kykwwwkwwwkyk','kyykwwkwwkyyk','kyyykwkwkyyyk','kkkkkkkkkkkkk'],
 taegeuk:['kkkkkkkkkkkkk','kwwwwwwwwwwwk','kwnwwwwwwwnwk','kwwwrrrrrwwwk','kwwrrrrrrrwwk','kwrrrrrrrbbwk','kwrrr...bbbwk','kwrrb...bbbwk','kwrbb...bbbwk','kwrbbbbbbbbwk','kwwbbbbbbbwwk','kwwwbbbbbwwwk','kwnwwwwwwwnwk','kwwwwwwwwwwwk','kkkkkkkkkkkkk'],
 bandal:['kkkkkkkkkkkkk','kssyyyyyyyssk','kssyyyyyyyssk','kwsswyyywsswk','kwwwwsssswwwk','kwwwwwwwwwwwk','kwwww...wwwwk','kkkkk...kkkkk','kwwww...wwwwk','kwwkwwwwwkwwk','kgwwkwwwkwwpk','kggwwkwkwwppk','kgggwwkwwpppk','kggggwkwppppk','kkkkkkkkkkkkk'],
 gaori:['......k......','.....kpk.....','....kpppk....','...kppwppk...','..kppwwwppk..','.kppwwrwwppk.','kbppwrrrwppok','kbbpwwrwwpook','.kbbpwwwpook.','..kbbpwpook..','...kbbpook...','....kbbok....','.....kkk.....','......k......','......k......']};
['kite','taegeuk','bandal','gaori'].forEach(id=>{const c=cat(id);if(c&&window.__pxi)c.icon=__pxi(KD[id],KP)});
{const c=cat('kite');if(c)c.d='하늘빛 꼬리를 단 우리 마을 방패연이에요. 사면 연날리기에서 날릴 수 있어요.';const t=cat('taegeuk');if(t)t.d='빨강·파랑 태극을 품은 방패연이에요. 사면 연날리기에서 날릴 수 있어요.';const b=cat('bandal');if(b)b.d='꼭지에 노란 반달이 뜬 연이에요. 사면 연날리기에서 날릴 수 있어요.';const g=cat('gaori');if(g)g.d='분홍 가오리처럼 꼬리를 흔들어요. 사면 연날리기에서 날릴 수 있어요.'}
})();

/* ---------- 상점 칸 아이콘 크기 맞춤: 투명 여백을 잘라 모든 아이콘이 같은 칸을 채우게 ---------- */
(function(){const TC={};
 const trim=im=>{const k=im.src;if(TC[k]){im.src=TC[k];return}
  const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(im,0,0);
  let d;try{d=g.getImageData(0,0,w,h).data}catch(e){return}let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return;const bw=x1-x0+1,bh=y1-y0+1,S=Math.max(bw,bh)+2,o=document.createElement('canvas');o.width=o.height=S;
  o.getContext('2d').drawImage(c,x0,y0,bw,bh,(S-bw)>>1,(S-bh)>>1,bw,bh);TC[k]=o.toDataURL();TC[TC[k]]=TC[k];im.src=TC[k]};
 const run=()=>document.querySelectorAll('.sp-it img:not([data-tr])').forEach(im=>{im.dataset.tr=1;if(im.complete)trim(im);else im.addEventListener('load',()=>trim(im),{once:true})});
 new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true})})();

/* ---------- 연 구경하기 저장소: 서버(sv_kite 테이블, 실시간) / 없으면 이 기기 + 같은 기기 다른 창 ----------
   테이블 만드는 법은 docs/온라인_설정.md '연 구경하기' */
if(!window.SV_KITE_API)(function(){
 const KT=()=>(window.SV_ONLINE&&SV_ONLINE.kiteTable)||'sv_kite';
 const Lg=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},Ls=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const ok=p=>Array.isArray(p)&&p.length===320&&p.every(v=>Number.isInteger(v)&&v>=-1&&v<16);
 const enc=p=>p.map(v=>v<0?'.':v.toString(16)).join(''),dec=s=>typeof s==='string'&&s.length===320?[...s].map(c=>c==='.'?-1:parseInt(c,16)):null;
 const bc=typeof BroadcastChannel!=='undefined'?new BroadcastChannel('sv_kite'):null;const subs=new Set();let rt=null;
 const emit=k=>subs.forEach(f=>{try{f(k)}catch(e){}});
 if(bc)bc.onmessage=e=>e.data&&emit(Object.assign({},e.data,{mine:0}));
 const sb=()=>window.__sb||null;
 window.SV_KITE_API={
  live:()=>!!sb(),
  mine:()=>(Lg('sv_kpub')||[]).filter(k=>k&&ok(k.px)).slice(0,1),/* 내 연은 1개만 저장 */
  list:async()=>{const c=sb();if(!c)return [];const {data,error}=await c.from(KT()).select('id,nick,px,created_at').order('created_at',{ascending:false}).limit(60);if(error)throw error;
   return (data||[]).map(r=>({id:'r'+r.id,name:r.nick,px:dec(r.px)})).filter(k=>ok(k.px))},
  add:async({name,px})=>{if(!ok(px))return;const k={id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:String(name||'익명').slice(0,10),px:px.slice()};
   const c=sb();if(c){try{const {data,error}=await c.from(KT()).insert({nick:k.name,px:enc(px)}).select('id');if(!error&&data&&data[0])k.id='r'+data[0].id}catch(e){}}
   Ls('sv_kpub',[k]);/* 내 연은 최대 1개: 새로 저장하면 바꿔 씀 */
   if(bc)bc.postMessage(k);emit(Object.assign({},k,{mine:1}))},
  subscribe:f=>{subs.add(f);const c=sb();
   if(c&&!rt&&c.channel){try{rt=c.channel('sv_kite_rt').on('postgres_changes',{event:'INSERT',schema:'public',table:KT()},p=>{const r=p&&p.new;if(!r)return;const M=Lg('sv_kpub')||[];const id='r'+r.id;if(M.some(k=>k.id===id))return;emit({id,name:r.nick,px:dec(r.px)})}).subscribe()}catch(e){rt=null}}
   return ()=>{subs.delete(f);if(!subs.size&&rt){try{c.removeChannel(rt)}catch(e){}rt=null}}}
 }})();

/* ---------- 간식 가게 아이콘: 같은 화풍으로 다시 그린 16x16 (gen_snack_icons.py) ---------- */
if(window.__SNK_ICO&&window.__pxi)Object.entries(window.__SNK_ICO).forEach(([id,[rows,pal]])=>{const c=(window.__CAT||[]).find(x=>x.id===id);if(c)c.icon=__pxi(rows,pal)});
/* 상품 이름 뒤 색 이름(금빛·청록 등) 빼기 */(window.__CAT||[]).forEach(c=>{if(c&&typeof c.nm==='string'&&/\s\([^)]*\)$/.test(c.nm))c.nm=c.nm.replace(/\s+\([^)]*\)$/,'')});

/* 모자는 모든 동물 머리에 붙게 아래로(후드·고리는 그대로).
   신발은 동물마다 따로: 그 동물의 두 발바닥 자리(맨 아래 두 줄, 가운데 쪽 발)만 칠함. 꼬리·배·다리는 안 칠함.
   다른 사람(동물이 다름)도 __shoeFor(id, 그 동물 그림)으로 자기 발에 맞는 신발을 받음 */
(function(){const HD=4,SRC={},OUT={},BYC=new WeakMap();
 const cell=(src,sx,sy)=>{const o=document.createElement('canvas');o.width=32;o.height=32;const q=o.getContext('2d');q.drawImage(src,sx,sy,32,32,0,0,32,32);return q.getImageData(0,0,32,32).data};
 const ok=C=>C&&C.i&&C.w&&C.i.complete&&C.w.complete&&C.i.naturalWidth&&C.w.naturalWidth;
 function feet(C){let r=BYC.get(C.i);if(r&&r.F)return r.F;if(!r){r={S:{}};BYC.set(C.i,r)}
  const F=[];for(let d=0;d<4;d++)for(let col=0;col<5;col++){const D=col?cell(C.w,(col-1)*32,d*32):cell(C.i,[0,2,3,1][d]*32,0),A=(x,y)=>D[(y*32+x)*4+3]>40,P=[];
   let yb=-1;for(let y=31;y>=0&&yb<0;y--)for(let x=0;x<32;x++)if(A(x,y)){yb=y;break}
   if(yb>=0){const cols=[];let st=-1;for(let x=0;x<=32;x++){const on=x<32&&A(x,yb);if(on&&st<0)st=x;if(!on&&st>=0){const L=x-st,c=(st+x-1)/2;if(Math.abs(c-15.5)<=6){if(L>7){for(let i=0;i<4;i++)cols.push(st+i,x-1-i)}else for(let i=st;i<x;i++)cols.push(i)}else if(L>7&&st>=9&&st<=22){/* 발이 꼬리와 한 줄로 붙음: 몸 쪽 끝 4칸만 발 */for(let i=0;i<4;i++)cols.push(st+i)}st=-1}}
    /* 앞·뒤 모습: 한쪽 발이 꼬리와 붙어 못 찾으면, 찾은 발을 머리 가운데 기준으로 좌우 반전해 반대 발로 씀(꼬리는 안 칠함) */
    if((d===0||d===3)&&cols.length){let hx0=99,hx1=-1;for(let y=2;y<14;y++)for(let x=0;x<32;x++)if(A(x,y)){if(x<hx0)hx0=x;if(x>hx1)hx1=x}const bc=(hx0+hx1)/2;
     const lf=cols.some(x=>x<bc),rt=cols.some(x=>x>bc);if(lf!==rt){for(const x of [...cols]){const m=Math.round(2*bc-x);if(m>=0&&m<32)cols.push(m)}}}
    for(const x of new Set(cols))for(let y=yb-1;y<=yb;y++)if(A(x,y)){const i=(y*32+x)*4;P.push([x,y,y===yb||D[i]*.3+D[i+1]*.59+D[i+2]*.11<95])}}
   let yt=-1;for(let y=0;y<32&&yt<0;y++)for(let x=11;x<21;x++)if(A(x,y)){yt=y;break}P.yt=yt;
   F[d*5+col]=P}
  r.F=F;return F}
 function pal(src){const c=document.createElement('canvas');c.width=src.naturalWidth||src.width;c.height=src.naturalHeight||src.height;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(src,0,0);
  const d=q.getImageData(0,0,c.width,c.height).data,N={};for(let i=0;i<d.length;i+=4)if(d[i+3]>40){const k=d[i]<<16|d[i+1]<<8|d[i+2];N[k]=(N[k]||0)+1}
  const L=k=>((k>>16)&255)*.3+((k>>8)&255)*.59+(k&255)*.11,ks=Object.keys(N).map(Number);if(!ks.length)return null;
  ks.sort((a,b)=>N[b]-N[a]);const main=ks[0],dk=ks.filter(k=>N[k]>=3).sort((a,b)=>L(a)-L(b))[0];
  const hx=k=>'#'+k.toString(16).padStart(6,'0');return {c:hx(main),d:hx(L(dk)<L(main)-30?dk:main),W:c.width,H:c.height,data:d}}
 function shoeFor(id,C,an){{const _b=window.__BK&&window.__BK.get(an,'F|'+id,C);if(_b)return _b}const src=SRC[id];if(!src||!ok(C))return null;const r=BYC.get(C.i)||(BYC.set(C.i,{S:{}}),BYC.get(C.i));const ck=id+(an==='snake'?'@s':'');if(r.S[ck]&&r.S[ck].src===src)return r.S[ck];
  const P=src.__pal||(src.__pal=pal(src));if(!P)return null;const F=feet(C),cv=document.createElement('canvas');cv.width=P.W;cv.height=P.H;const q=cv.getContext('2d');
  if(an==='snake'){/* 뱀은 발이 없어서 머리 위에 신 한 짝(옆모습 운동화, 흰 밑창)을 얹음 */const SH=['.ddddd......','.dcccd......','.dcccddddd..','.dcccwcwcdd.','dccccccccccd','dwwwwwwwwwwd','.dddddddddd.'];
   for(let cy=0;cy*44<P.H;cy++)for(let cx=0;cx*32<P.W;cx++){const L=F[(cy%4)*5+(cx%5)];if(!L||L.yt<0)continue;const by=cy*44+12+L.yt-5;
    for(const sx of [10])SH.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='.')return;q.fillStyle=ch==='d'?P.d:ch==='w'?'#f6f1e7':P.c;/* 왼쪽 보는 옆모습(d=1)은 신발도 왼쪽으로 */q.fillRect(cx*32+sx+((cy%4)===1?row.length-1-i:i),by+j,1,1)}))}}
  else for(let cy=0;cy*44<P.H;cy++)for(let cx=0;cx*32<P.W;cx++){const L=F[(cy%4)*5+(cx%5)];if(!L)continue;for(const [x,y,edge] of L){const X=cx*32+x,Y=cy*44+y+12,i=(Y*P.W+X)*4;
    if(!edge&&P.data[i+3]>40){q.fillStyle='rgb('+P.data[i]+','+P.data[i+1]+','+P.data[i+2]+')'}else q.fillStyle=edge?P.d:P.c;q.fillRect(X,Y,1,1)}}
  cv.complete=true;cv.naturalWidth=cv.width;cv.naturalHeight=cv.height;cv.__out=1;cv.src=src;r.S[ck]=cv;return cv}
 window.__shoeFor=(id,C,an)=>{if(!SRC[id]&&WL[id]&&!WL[id].__out&&WL[id].complete&&WL[id].naturalWidth)SRC[id]=WL[id];return shoeFor(id,C,an)};
 /* 하의(바지·치마): 토끼 몸에 맞춰 그린 옷을 그 동물 몸 모양에 맞춤 — 줄마다 몸 폭을 재서 그 폭만큼 옷 줄을 늘이거나 줄이고, 몸 아래 끝에 맞춰 붙임 */
 const BSRC={};
 const runAt=(D,y,cx)=>{if(y<0||y>31)return null;const A=x=>x>=0&&x<32&&D[(y*32+x)*4+3]>40;let s=-1;for(let k=0;k<=5;k++){if(A(cx-k)){s=cx-k;break}if(A(cx+k)){s=cx+k;break}}if(s<0)return null;let l=s,r=s;while(A(l-1))l--;while(A(r+1))r++;return [l,r]};
 const bodyBot=(D,cx)=>{for(let y=31;y>=0;y--){const q=runAt(D,y,cx);if(q&&q[1]-q[0]+1>=10)return y}return 31};
 const frm=(C,d,col)=>col?cell(C.w,(col-1)*32,d*32):cell(C.i,[0,2,3,1][d]*32,0);
 const isDk=(D,x,y)=>{if(x<0||x>31||y<0||y>31)return false;const i=(y*32+x)*4;return D[i+3]>40&&D[i]*.3+D[i+1]*.59+D[i+2]*.11<110};
 const isOp=(D,x,y)=>x>=0&&x<32&&y>=0&&y<32&&D[(y*32+x)*4+3]>40;
 /* 팔: 가운데에서 바깥으로 가다 만나는 첫 테두리 다음에 2~5칸 안에 또 테두리가 있으면 그 사이를 팔로 봄 */
 const armCols=(D,y,gc,mx=5)=>{const out=[];if(isDk(D,gc,y)||!isOp(D,gc,y))return out;for(const st of [-1,1]){let a=gc;while(a>=0&&a<32&&isOp(D,a,y)&&!isDk(D,a,y))a+=st;if(!isDk(D,a,y))continue;
   let b=a+st,fill=0;while(Math.abs(b-a)<=mx&&isOp(D,b,y)&&!isDk(D,b,y)){fill++;b+=st}if(fill>=1&&isDk(D,b,y)&&Math.abs(b-a)<=mx)for(let x=Math.min(a,b);x<=Math.max(a,b);x++)out.push(x)}return out};
 const SRCK={};
 /* 한복 색: 원래 그림에서 가장 많은 색=바탕, 바탕과 많이 다른 색=포인트. 테두리는 바탕을 어둡게 */
 const HBP={},HBT={};let TOPD=false;
 /* 무늬 누비 3종: 그림 없이 기존 누비 시트를 빌려 쓰고, 색·무늬는 여기서 정함 */
 const NUP={top_chicksuit:{v:'suit',b:[250,210,74],ac:[245,150,50]},top_catsuit:{v:'suit',b:[238,160,84],ac:[250,226,190]},top_chestnutsuit:{v:'suit',b:[146,86,52],ac:[216,172,112]},top_melonsuit:{v:'suit',b:[170,210,118],ac:[226,242,198]},top_monkeysuit:{v:'suit',b:[156,100,62],ac:[238,204,164]},top_nubi_dot_red:{v:'dot',b:[205,70,78],ac:[236,186,72],x1:[255,242,218]},top_nubi_heart_pink:{v:'heart',b:[242,168,192],ac:[214,52,74],x1:[214,52,74]},top_nubi_flower_lavender:{v:'flower',b:[186,166,224],ac:[110,196,168],x1:[255,218,232],x2:[250,212,90]}};
 /* 12지 탈(둥근 인형탈 모양) — 모자로만 씀 */const ZHA=['mouse','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'],ZHP=[[[201,201,220],[255,192,208]],[[251,248,240],[255,196,206]],[[248,168,72],[255,240,220]],[[255,255,255],[255,182,200]],[[130,220,188],[255,242,176]],[[168,224,122],[255,240,160]],[[216,160,112],[255,224,192]],[[255,246,230],[255,216,200]],[[200,138,90],[248,216,184]],[[255,255,255],[255,216,96]],[[248,226,192],[192,138,80]],[[255,198,212],[255,138,168]]];ZHA.forEach((k,i)=>{NUP['top_z'+k+'suit']={v:'suit',b:ZHP[i][0],ac:ZHP[i][1]}});/* 눈사람 탈(눈송이 교환소): 흰 몸 + 빨간 목도리 */NUP.top_snowsuit={v:'suit',b:[250,252,255],ac:[214,64,64]};
 const mkP=(b,ac)=>{const mix=(u,v,t)=>u.map((x,i)=>Math.round(x+(v[i]-x)*t));const lu=u=>u[0]*.3+u[1]*.59+u[2]*.11;return {b,hi:mix(b,[255,255,255],lu(b)>200?.5:.22),sh:mix(b,[0,0,0],lu(b)>200?.14:.22),ol:lu(b)>200?mix(b,[60,30,20],.62):mix(b,[0,0,0],.55),ac,acd:mix(ac,[0,0,0],.25),wh:[250,248,240]}};
 const hbPal=SD=>{if(HBP[SD.length+':'+SD[0]]&&0)return;const m=new Map();for(let i=0;i<SD.length;i+=4)if(SD[i+3]>200){const k=SD[i]<<16|SD[i+1]<<8|SD[i+2];m.set(k,(m.get(k)||0)+1)}
   const L=[...m].sort((a,b)=>b[1]-a[1]).map(e=>[e[0]>>16&255,e[0]>>8&255,e[0]&255]);const b=L[0]||[200,180,150],dist=(u,v)=>Math.abs(u[0]-v[0])+Math.abs(u[1]-v[1])+Math.abs(u[2]-v[2]),sat=u=>Math.max(...u)-Math.min(...u);
   const ac=L.find(c=>dist(c,b)>120&&sat(c)>60)||L.find(c=>dist(c,b)>90)||[200,60,60];const mix=(u,v,t)=>u.map((x,i)=>Math.round(x+(v[i]-x)*t));const lu=u=>u[0]*.3+u[1]*.59+u[2]*.11;
   return mkP(b,ac)};
 /* 칸 맞춤: 그림이 칸 양옆(또는 위) 끝에 닿아 잘리면, 1칸 여유가 생기게 가로(세로)로만 살짝 줄임 — 가운데·아래 기준 */
 const fitCell=(q,X,Y,fy,m=1)=>{const D=q.getImageData(X,Y,32,44),d=D.data;let l=99,r=-1,t=99,b=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(d[(y*32+x)*4+3]>20){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}if(r<0)return;
  const nl=Math.max(l,m),nr=Math.min(r,31-m),nt=fy?Math.max(t,fy===true?1:fy):t;if(nl===l&&nr===r&&nt===t)return;const cx=(l+r)/2;let L=nl,R=nr;if(l<m||r>31-m){const hw=Math.min(cx-m,31-m-cx);L=Math.ceil(cx-hw);R=Math.floor(cx+hw)}
  const ow=r-l+1,oh=b-t+1,nw=R-L+1,nh=b-nt+1,O=q.createImageData(32,44),od=O.data;for(let y=nt;y<=b;y++)for(let x=L;x<=R;x++){const sx=l+Math.min(ow-1,Math.floor((x-L+.5)*ow/nw)),sy=t+Math.min(oh-1,Math.floor((y-nt+.5)*oh/nh)),si=(sy*32+sx)*4,oi=(y*32+x)*4;for(let k=0;k<4;k++)od[oi+k]=d[si+k]}q.putImageData(O,X,Y)};
 function conform(id,an,C,kind){{const _a=an||(window.svChar&&window.svChar().animal)||'rabbit',_b=window.__BK&&window.__BK.get(_a,(kind==='t'?'T|':'B|')+id,C||window.__ME_CH||RAB);if(_b)return _b}if(!SRCK[id]&&/^top_(chick|cat|chestnut|melon|monkey|snow|z[a-z]+)suit$/.test(id)){const bs=SRCK.top_bearsuit||(WL.top_bearsuit&&!WL.top_bearsuit.__wd&&WL.top_bearsuit.complete&&WL.top_bearsuit.naturalWidth?WL.top_bearsuit:null);if(bs)SRCK[id]=bs;else return null}const src=SRCK[id]||(WL[id]&&!WL[id].__wd&&WL[id].complete&&WL[id].naturalWidth?(SRCK[id]=WL[id]):null);if(!src)return WL[id];
  C=C||window.__ME_CH||RAB;if(C&&C.__raw)C=C.__raw;an=an||(window.svChar&&window.svChar().animal)||'rabbit';const REF=window.__aniRef&&window.__aniRef('rabbit');const ok2=c=>c&&c.i&&c.w&&(c.i.naturalWidth||c.i.width)&&(c.w.naturalWidth||c.w.width)&&c.i.complete!==false&&c.w.complete!==false;
  const SPC={top_musa:5,top_pirate:6,top_pajama:7,top_bearsuit:8,top_bunnysuit:9,top_chicksuit:10,top_catsuit:11,top_chestnutsuit:12,top_melonsuit:13,top_monkeysuit:14};ZHA.forEach((k,i)=>{SPC['top_z'+k+'suit']=15+i});SPC.top_snowsuit=27;const HB=kind!=='t'?0:SPC[id]||(/^top_(jeogori|durumagi|nubi|baeja)_/.test(id)?(/durumagi/.test(id)?2:/nubi/.test(id)?3:/baeja/.test(id)?4:1):0);/* 5무사 6해적 7잠옷 8곰탈 9토끼탈 — 특별 의상도 몸에 맞춰 새로 그림 */const FULL=HB===2||HB>=7;/* 1저고리 2두루마기 3누비 4배자 */if(!REF||kind==='t'&&an!=='snake'&&!HB)return src;if(an==='rabbit')C=REF;if(!ok2(C))return src;
  const r=BYC.get(C.i)||(BYC.set(C.i,{S:{}}),BYC.get(C.i));const ck=kind+':'+id+':'+an;if(r.S[ck]&&r.S[ck].src===src)return r.S[ck];
  const W=src.naturalWidth||src.width,H=src.naturalHeight||src.height,cv=document.createElement('canvas');cv.width=W;cv.height=H;const q=cv.getContext('2d',{willReadFrequently:true});q.drawImage(src,0,0);
  const SD=q.getImageData(0,0,W,H).data,O=q.createImageData(W,H),OD=O.data;
  const HOFF={},ER={},HBY={};const put=(sx,sy,x,y,X,Y)=>{if(sx<0||sx>31||y<0||y>43||x<0||x>31)return;const si=((Y+sy)*W+X+sx)*4,oi=((Y+y)*W+X+x)*4;if(SD[si+3]>20){OD[oi]=SD[si];OD[oi+1]=SD[si+1];OD[oi+2]=SD[si+2];OD[oi+3]=SD[si+3]}};
  for(let cy=0;cy*44<H;cy++)for(let cx=0;cx*32<W;cx++){const d=cy%4,col=cx%5,X=cx*32,Y=cy*44;
   const R=frm(REF,d,col),A=frm(C,d,col);let x0=99,x1=-1,y0=99,y1=-1;
   /* 팔·손 보호: 테두리로 둘러싸인 작은 칸(30칸 이하) 중 옷 윗선 위에서 내려오고 몸 맨 아래까지는 안 닿는 것 = 팔/손 → 옷이 그 칸과 테두리를 덮지 않음 */
   const CS=[];{const L=new Int8Array(1024);for(let i=0;i<1024;i++){const x=i&31,y=i>>5;if(L[i]||!isOp(A,x,y)||isDk(A,x,y))continue;const st=[i],p=[];L[i]=1;let ya=y,yb=y;while(st.length){const k=st.pop(),kx=k&31,ky=k>>5;p.push(k);if(ky<ya)ya=ky;if(ky>yb)yb=ky;for(const [ex,ey] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=kx+ex,ny=ky+ey,n=ny*32+nx;if(nx<0||nx>31||ny<0||ny>31||L[n]||!isOp(A,nx,ny)||isDk(A,nx,ny))continue;L[n]=1;st.push(n)}}CS.push({p,ya,yb})}}
   const BBm=bodyBot(A,15);const amk=yt=>{const m=new Set();for(const c of CS)if(c.p.length<=30&&(c.ya<yt||(an==='chicken'||an==='sheep')&&(d===1||d===2))&&c.yb>=yt&&c.yb<=BBm-2)for(const k of c.p){m.add(k);const kx=k&31,ky=k>>5;for(let ey=-1;ey<=1;ey++)for(let ex=-1;ex<=1;ex++){const nx=kx+ex,ny=ky+ey;if(isDk(A,nx,ny))m.add(ny*32+nx)}}return m};let AMK=new Set();
   for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(SD[((Y+y)*W+X+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   /* 특별 의상(5~9): 원래 그림 높이가 제각각 → 둥근 몸(양·닭·용)은 저고리·배자와 같은 높이 기준(저고리 그림 윗줄 37) */if(HB>=5&&({sheep:1,chicken:1,dragon:1})[an]&&x1>=0)y0=37;
   if(x1<0)continue;const gc=Math.round((x0+x1+1)/2);
   const sym=(D,y)=>{const qq=runAt(D,y,gc);if(!qq)return null;const h=Math.min(gc-qq[0],qq[1]+1-gc);return {w:2*h,l:gc-h,r:gc+h-1}};
   /* 몸통 윤곽선 안쪽을 옷으로 채움: 줄마다 몸 실루엣(꼬리는 잘라냄) 안쪽, 양 끝 테두리는 남김, 맨 아랫줄(t1)은 테두리까지 덮음 */
   const fillReg=(t0,t1,arms)=>{AMK=arms?amk(t0):new Set();for(let fy=t0;fy<=t1;fy++){const q0=runAt(A,fy,gc);if(!q0)continue;let l=q0[0],r=q0[1];if(r-gc>gc-l+4)r=gc+(gc-l)-1;if(gc-l>r-gc+4)l=gc-(r-gc)+1;
     if(fy<t1){while(l<r&&isDk(A,l,fy))l++;while(r>l&&isDk(A,r,fy))r--}if(r<l)continue;
     const sy=y0+Math.round((fy-t0)*(y1-y0)/Math.max(1,t1-t0));let sl=99,sr=-1;for(let x=0;x<32;x++)if(SD[((Y+sy)*W+X+x)*4+3]>20){if(x<sl)sl=x;if(x>sr)sr=x}if(sr<0)continue;
     const n=sr-sl+1,mw=r-l+1,op=x=>SD[((Y+sy)*W+X+x)*4+3]>20,arm=arms&&d===0?armCols(A,fy,gc):[];
     for(let x=l;x<=r;x++){if(arm.includes(x)||AMK.has(fy*32+x))continue;let sx=sl+(mw>1?Math.round((x-l)*(n-1)/(mw-1)):0);if(!op(sx))for(let k=1;k<32;k++){if(sx-k>=sl&&op(sx-k)){sx-=k;break}if(sx+k<=sr&&op(sx+k)){sx+=k;break}}put(sx,sy,x,fy+12,X,Y)}}};
   /* 둥근 몸 치마: 허리(위)는 몸 안쪽 폭, 아래로 갈수록 퍼져서 몸 윤곽선에서 가로로 가장 긴 폭까지(꼬리는 잘라냄) — 치마 모양 유지 */
   /* 둥근 몸 치마: 허리(위)는 몸 안쪽 폭, 줄마다 몸 폭을 따라가되 허리보다 좁아지지 않고 밑단에서만 양옆 1칸씩 살짝 퍼짐(꼬리는 잘라냄) */
   const fillSk=(t0,t1,arms,fl=1,tp=0)=>{AMK=arms?amk(t0):new Set();/* 꼬리는 치마 밖으로(다른 동물처럼) */const ct=true;const cs=an==='chicken'&&(d===1||d===2);let BK=null;
     /* 닭 옆모습: 꼬리가 몸에 붙어 있어 치마 줄들의 등쪽 끝 중간값에서 끊음 → 꼬리는 치마 밖으로 */
     if(cs){const v=[];for(let fy=t0;fy<=t1;fy++){const q=runAt(A,fy,gc);if(q)v.push(d===1?q[1]:q[0])}v.sort((a,b)=>a-b);BK=v.length?v[v.length>>1]:null}
     const inner=fy=>{const q0=runAt(A,fy,gc);if(!q0)return null;let l=q0[0],r=q0[1];if(ct&&r-gc>gc-l+4)r=gc+(gc-l)-1;if(ct&&gc-l>r-gc+4)l=gc-(r-gc)+1;if(BK!==null){if(d===1)r=Math.min(r,BK);else l=Math.max(l,BK)}while(l<r&&isDk(A,l,fy))l++;while(r>l&&isDk(A,r,fy))r--;return [l,r]};
     const q0=inner(t0)||[gc-8,gc+7];const wt=q0[1]-q0[0]+1,cm=(q0[0]+q0[1])/2;let WB=0;for(let fy=t0;fy<=t1;fy++){const q=inner(fy);if(q)WB=Math.max(WB,q[1]-q[0]+1)}WB+=2*fl;/* tp: 허리 폭 비율(양은 허리=몸 폭, 닭은 90%, 어느 줄도 몸 폭보다 좁지 않게(살 안 삐져나오게), 밑단은 양옆 1칸 퍼짐 — 살짝만 사다리꼴) */
     const SP=fy=>{const f=(fy-t0)/Math.max(1,t1-t0),q=inner(fy),bw=q?q[1]-q[0]+1:wt,w=tp?Math.max(bw,Math.round(wt*tp+(WB-wt*tp)*f)):Math.max(bw,wt)+2*Math.round(f*fl);const l=Math.max(0,Math.round(cm-(w-1)/2));return [l,Math.min(31,l+w-1),f]};const S0=SP(t0),S1=SP(t1);
     for(let fy=t0;fy<=t1;fy++){let [l,r,f]=SP(fy);/* 닭 옆모습: 꼬리 쪽(등쪽)은 봉긋하지 않게 위·아래를 곧게 이음 */if(!ct){if(d===1)r=Math.round(S0[1]-1+(S1[1]-2-S0[1]+1)*f);else l=Math.round(S0[0]+1+(S1[0]+2-S0[0]-1)*f)}
      const sy=y0+Math.round((fy-t0)*(y1-y0)/Math.max(1,t1-t0));let sl=99,sr=-1;for(let x=0;x<32;x++)if(SD[((Y+sy)*W+X+x)*4+3]>20){if(x<sl)sl=x;if(x>sr)sr=x}if(sr<0)continue;
      const n=sr-sl+1,mw=r-l+1,op=x=>SD[((Y+sy)*W+X+x)*4+3]>20,arm=arms&&d===0?armCols(A,fy,gc):[];
      /* 주름 살리기: 양 끝은 치마 끝, 안쪽은 늘이지 않고 가운데 기준 1:1로, 넘치면 원래 주름 간격대로 되풀이(줄마다 주름이 세로로 맞음) */for(let x=l;x<=r;x++){if(arm.includes(x)||AMK.has(fy*32+x))continue;let sx=sl;if(x===r)sx=sr;else if(x!==l&&n>2){const P=n-2;let v=Math.round((sl+sr)/2+(x-cm))-(sl+1);v=((v%P)+P)%P;sx=sl+1+v}if(!op(sx))for(let k=1;k<32;k++){if(sx-k>=sl&&op(sx-k)){sx-=k;break}if(sx+k<=sr&&op(sx+k)){sx+=k;break}}put(sx,sy,x,fy+12,X,Y)}}};
   /* 한복 상의(저고리·두루마기)를 몸에 맞춰 새로 그림: 진한 테두리·밝은/그늘 한 칸·흰 동정·고름. 두루마기는 발 위까지 A자로 길게(망토처럼) */
   const hbDraw=(t0,t1,tb=t1,Cn=null)=>{const NV=NUP[id]&&NUP[id].v;const P=NUP[id]?Object.assign(mkP(NUP[id].b,NUP[id].ac),{x1:NUP[id].x1,x2:NUP[id].x2}):hbPal(SD);AMK=amk(t0);const jl=!FULL;if(HB===7)P.x1=[250,222,120];const T7=({rabbit:1,tiger:1,monkey:1,dog:1,pig:1,mouse:1,cow:1})[an];const fl=jl?0:d===3?2:1;/* 두루마기: 원피스처럼 퍼지지 않게 거의 곧게 */
     const inner=fy=>{const q0=runAt(A,fy,gc);if(!q0)return null;let l=q0[0],r=q0[1];if(r-gc>gc-l+4)r=gc+(gc-l)-1;if(gc-l>r-gc+4)l=gc-(r-gc)+1;while(l<r&&isDk(A,l,fy))l++;while(r>l&&isDk(A,r,fy))r--;return [l,r]};
     /* 윗단이 머리 아래 테두리에 걸리면(폭이 좁으면) 몸통이 시작되는 줄까지 내림 */if(Cn===null){const qb=inner(tb);const wb=qb?qb[1]-qb[0]+1:10;while(t0<t1-2){const q=inner(t0);if(q&&q[1]-q[0]+1>=wb*.5)break;t0++}}
     const q0=inner(t0)||[gc-5,gc+4];const wt=q0[1]-q0[0]+1;let cm=(q0[0]+q0[1])/2;
     /* 폭: 팔·날개까지 붙은 줄 폭 말고 몸 아래쪽(몸통) 폭 기준 → 위는 좁게, 아래로 A자. 두루마기는 밑단이 양옆 fl칸 더 퍼짐 */
     const lw=[];for(let fy=Math.max(t0,tb-3);fy<=tb;fy++){const q=inner(fy);if(q)lw.push([q[1]-q[0]+1,(q[0]+q[1])/2])}lw.sort((a,b)=>a[0]-b[0]);const Wb=lw.length?Math.min(lw[lw.length>>1][0],({snake:1,sheep:1,chicken:1,dragon:1})[an]?99:wt+5):wt,Cb=lw.length?lw[lw.length>>1][1]:cm;
     const Wt=Math.min(wt,Wb),Ct=d===0||d===3?(Cb+cm)/2:cm;cm=Ct;const Cb2=d===0||d===3?Ct:Ct+Math.max(-1,Math.min(1,Cb-Ct));
     const sp=fy=>{const f=(fy-t0)/Math.max(1,t1-t0),q=inner(fy),bw=q?q[1]-q[0]+1:Wt;/* 뱀·닭 두루마기: 삼각형 말고 몸 윤곽을 따라감, 밑단 두 줄만 한 칸씩 퍼짐 */if(!jl&&(an==='snake'||an==='chicken')&&q){const e=an==='chicken'?Math.round(f*2):fy>=t1-1?1:0;return [q[0]-e,q[1]+e,f]}let w=Math.round(Wt+(Wb-Wt)*f)+2*Math.round(f*fl);if(jl)w=Math.min(w,bw);const c=Ct+(Cb2-Ct)*f;let l=Math.round(c-(w-1)/2),r=l+w-1;if(!jl&&(d===1||d===2)&&f>.4){if(d===1)r++;else l--}return [l,r,f]};
     const set=(x,fy,c)=>{if(x<0||x>31||fy<0||fy>31||AMK.has(fy*32+x)||!isOp(A,x,fy))return;/* 잠옷: 노란 별 땡땡이 */if(HB===7&&c===P.b){const ry=fy-t0,m4=v=>((v%4)+4)%4;if(ry%2===1&&m4(x-Math.round(cm||15)+((ry>>1)&1)*2)===0)c=P.x1}
     /* 누비: 바탕 칸에 무늬 — 기본·하트는 세로 누빔선, 땡땡이는 엇갈린 물방울, 꽃은 십자 꽃(노란 꽃술) */if(HB===3&&c===P.b){const ox=Math.round(cm||15),ry=fy-t0,m4=v=>((v%4)+4)%4;
       if(NV==='dot'){if(ry%2===1&&m4(x-ox+((ry>>1)&1)*2)===0)c=P.x1}
       else if(NV==='flower'){const isC=(xx,yy)=>{const r=yy-t0;return r>=0&&r%3===2&&m4(xx-ox+(Math.floor(r/3)&1)*2)===0};if(isC(x,fy))c=P.x2;else if(isC(x-1,fy)||isC(x+1,fy)||isC(x,fy-1)||isC(x,fy+1))c=P.x1}
       else if(((x-ox)%3+3)%3===1)c=P.sh}/* 몸 그림이 있는 칸에만 칠함(몸 밖으로 안 나감) */const oi=((Y+fy+12)*W+X+x)*4;OD[oi]=c[0];OD[oi+1]=c[1];OD[oi+2]=c[2];OD[oi+3]=255};
     const fx=d===1?-1:1;/* 옆모습 앞쪽 방향 */
     /* 뱀: 몸 그림을 그대로 색칠 — 테두리는 옷 테두리색, 밝은 칸/중간/어두운 칸은 옷 밝은색/바탕/그늘 */
     /* 몸통 동물: 줄마다 몸 그림 그대로(꼬리 쪽은 잘라냄) 칠함 — 몸 밖으로도, 몸보다 위·아래로도 안 나감 */
     /* 줄마다 몸통 가장자리 추적: 윗줄 가장자리에서 2칸 안의 테두리(또는 몸 끝)까지만 → 붙어 있는 꼬리는 잘림 */
     let PL=null,PR=null;const TR=fy=>{const c=Math.round(Cn),q=runAt(A,fy,c);if(!q)return null;let l=q[0],r=q[1];if(PL===null){PL=l;PR=r;return [l,r]}
       const edge=(st,P,E)=>{let best=E,bd=Math.abs(E-P);if(st>0?E>P+2:E<P-2){best=null;bd=99}for(let x=c;st>0?x<=E:x>=E;x+=st)if(isDk(A,x,fy)&&Math.abs(x-P)<=2&&Math.abs(x-P)<bd){best=x;bd=Math.abs(x-P)}return best===null?P:best};
       r=edge(1,PR,r);l=edge(-1,PL,l);PL=l;PR=r;return [l,r]};
     let SXL=99,SXR=-1;if(Cn!==null){for(let fy=t0;fy<=t1;fy++){const q=TR(fy);if(!q)continue;const [l,r]=q;SXL=Math.min(SXL,l);SXR=Math.max(SXR,r);const arm=d===0?armCols(A,fy,gc):[];
       for(let x=l;x<=r;x++){if(arm.includes(x)||!isOp(A,x,fy))continue;set(x,fy,fy===t1||fy===t0&&TOPD||x===l||x===r||isDk(A,x,fy)?P.ol:x===l+1?P.hi:x===r-1||fy===t1-1?P.sh:P.b)}}}
     else if(an==='snake'){const lum=(x,y)=>{const i=(y*32+x)*4;return A[i]*.3+A[i+1]*.59+A[i+2]*.11};const L=[];const rg=fy=>{const q=runAt(A,fy,gc);if(!q)return null;let l=q[0],r=q[1];if(r-gc>gc-l+4)r=gc+(gc-l)-1;if(gc-l>r-gc+4)l=gc-(r-gc)+1;return [l,r]};
       for(let fy=t0;fy<=t1;fy++){const q=rg(fy);if(q)for(let x=q[0];x<=q[1];x++)if(isOp(A,x,fy)&&!isDk(A,x,fy))L.push(lum(x,fy))}L.sort((a,b)=>a-b);const lo=L[Math.floor(L.length*.25)]||0,hi=L[Math.floor(L.length*.8)]||255;
       for(let fy=t0;fy<=t1;fy++){const q=rg(fy);if(!q)continue;for(let x=q[0];x<=q[1];x++){if(!isOp(A,x,fy))continue;const v=lum(x,fy);set(x,fy,isDk(A,x,fy)||fy===t1&&(x===q[0]||x===q[1])?P.ol:v>hi?P.hi:v<lo?P.sh:P.b)}}}
     else for(let fy=t0;fy<=t1;fy++){const [l,r]=sp(fy);const arm=d===0?armCols(A,fy,gc,an==='chicken'?7:5):[];const bq=inner(fy);/* 저고리는 몸 밖으로 안 나감 */const xa=jl&&bq?Math.max(l-1,bq[0]-1):l-1,xb=jl&&bq?Math.min(r+1,bq[1]+1):r+1;
      for(let x=xa;x<=xb;x++){if(arm.includes(x))continue;let c=x<l||x>r||x===xa||x===xb||fy===t1?P.ol:x===l?P.hi:x===r||fy===t1-1?P.sh:P.b;if(fy===t0&&(x<l||x>r))continue;set(x,fy,c)}}
     const RBS=an==='monkey'||an==='snake';/* 원숭이·뱀: 리본·깃 위치를 머리 가운데 기준으로 고정(걸을 때 안 흔들리게) */const c0=RBS?(()=>{let bw=-1,bc=Math.round(cm);for(let fy=Math.max(0,t0-8);fy<t0;fy++){const q=runAt(A,fy,gc);if(q&&q[1]-q[0]>bw){bw=q[1]-q[0];bc=Math.round((q[0]+q[1]+1)/2)}}return bc})():Math.round(cm);
     const clr=(x,fy)=>{if(x<0||x>31||fy<0||fy>31)return;const oi=((Y+fy+12)*W+X+x)*4;OD[oi+3]=0};
     if(HB===4){/* 배자: 소매 없는 조끼 — 앞은 V로 트여 몸이 보이고, 트임·밑단은 포인트색 단(털 장식) */const hem=fy=>{const q=runAt(A,fy,c0);if(q)for(let x=q[0];x<=q[1];x++){const oi=((Y+fy+12)*W+X+x)*4;if(OD[oi+3]>0&&!isDk(A,x,fy))set(x,fy,P.ac)}};hem(t1-1);
       if(d===0){const V=[[c0-2,c0+1],[c0-1,c0],[c0-1,c0]];V.forEach(([a,b],k)=>{for(let x=a;x<=b;x++)clr(x,t0+k);set(a-1,t0+k,P.ac);set(b+1,t0+k,P.ac)});for(let fy=t0+3;fy<t1-1;fy++)set(c0,fy,P.ac);set(c0-1,t0+3,P.acd)}
       else if(d===3){set(c0-1,t0,P.ac);set(c0,t0,P.ac)}
       else{const q=runAt(A,t0+1,c0);if(q){const fe=d===1?q[0]+1:q[1]-1;for(let fy=t0;fy<t1;fy++)set(fe,fy,P.ac)}}}
     else if(HB>=5){const mid=Math.round((t0+t1)/2),row=(fy,c)=>{const q=runAt(A,fy,c0);if(q)for(let x=q[0];x<=q[1];x++){const oi=((Y+fy+12)*W+X+x)*4;if(OD[oi+3]>0&&!isDk(A,x,fy))set(x,fy,c)}};const GD=[240,198,80];
       const q1=runAt(A,t0+1,c0),fe=q1?(d===1?q1[0]+1:q1[1]-1):c0;
       if(HB===5){/* 무사: 흰 깃 엇갈림 + 허리띠(포인트색)·매듭 */row(mid,P.ac);if(d===0){set(c0-2,t0,P.wh);set(c0-1,t0,P.wh);set(c0,t0,P.wh);set(c0+1,t0,P.wh);set(c0-1,t0+1,P.wh);set(c0,t0+1,P.wh);set(c0,t0+2,P.wh);set(c0+1,mid+1,P.ac);set(c0+2,mid+1,P.acd);set(c0+1,mid+2,P.acd)}else if(d!==3){set(fe,t0,P.wh);set(fe,t0+1,P.wh)}}
       else if(HB===6){/* 해적: 앞트임 + 금단추 + 검은 허리띠·금버클 */row(t1-1,P.ol);if(d===0){for(let fy=t0+1;fy<t1-1;fy++)set(c0,fy,P.ol);for(let fy=t0+1;fy<t1-1;fy+=2)set(c0+1,fy,GD);set(c0,t1-1,GD);set(c0-1,t0,P.wh);set(c0,t0,P.wh);set(c0+1,t0,P.wh)}else if(d!==3){for(let fy=t0+1;fy<t1-1;fy+=2)set(fe,fy,GD);set(fe,t1-1,GD)}}
       else if(HB===7){/* 잠옷: 흰 칼라 + 흰 단추 */if(d===0){set(c0-2,t0,P.wh);set(c0-1,t0,P.wh);set(c0,t0,P.wh);set(c0+1,t0,P.wh);for(let fy=t0+2;fy<t1;fy+=2)set(c0,fy,P.wh)}else if(d!==3)set(fe,t0,P.wh)}
       else if(HB===27){/* 눈사람: 목에 빨간 목도리 + 숯 단추 */const SC=[40,40,52];if(d===0){for(let x=c0-3;x<=c0+2;x++)set(x,t0,P.ac);set(c0+1,t0+1,P.ac);set(c0+1,t0+2,P.acd);for(let fy=t0+3;fy<t1;fy+=2)set(c0-1,fy,SC)}else if(d===3){for(let x=c0-3;x<=c0+2;x++)set(x,t0,P.ac)}else{set(fe,t0,P.ac);set(fe,t0+1,P.ac);set(fe,t0+2,P.acd)}}
       else{/* 인형탈: 앞은 밝은 배 무늬(타원), 뒤는 동그란 꼬리 */const lt=HB===9||HB===13?P.ac:HB===10?[255,242,190]:P.hi;if(d===0){for(let fy=t0+1;fy<t1;fy++){const f=(fy-t0)/(t1-t0),hw=Math.max(1,Math.round(3*Math.sin(Math.PI*Math.min(1,f*1.1))));for(let x=c0-hw;x<c0+hw;x++)set(x,fy,lt)}}
         else if(d===3){if(HB!==12&&HB!==13){const ty=Math.max(t0+1,t1-3);for(const [dx,dy] of [[-1,0],[0,0],[-1,1],[0,1]])set(c0+dx,ty+dy,HB===9?P.wh:HB===11||HB===14?P.ol:P.sh)}}else{for(let fy=t0+1;fy<t1;fy++)set(fe,fy,lt)}}}
     else if(NV==='heart'&&(d===0||d===3)){/* 하트 누비: 가슴(뒤는 등) 가운데 하트 */for(let x=c0-2;x<=c0+1;x++)set(x,t0,d===0?P.wh:P.b);const H=[[-1,1],[-1,0,1],[0]];H.forEach((xs,k)=>xs.forEach(dx=>set(c0+dx,t0+1+k,P.x1)));if(d===0){set(c0-1,t0+1,P.x1);set(c0+1,t0+1,P.x1)}}
     else if(d===0&&RBS){/* 원숭이·뱀 앞: 몸통이 짧아 단순하게 — 흰 동정 + 작은 V깃 + 고름 매듭 한 개(걸을 때 안 엉키게) */set(c0-2,t0,P.wh);set(c0-1,t0,P.wh);set(c0,t0,P.wh);set(c0+1,t0,P.wh);set(c0-1,t0+1,P.ac);set(c0,t0+1,P.ac);set(c0+1,t0+1,P.ac);set(c0+2,t0+1,P.acd);set(c0+1,t0+2,P.acd);
       if(!jl){for(let fy=t0+3;fy<t1;fy++)set(c0,fy,P.ol)}}
     else if(d===0){/* 앞: 흰 동정 + 포인트색 깃(V로 여밈), 오른쪽 고름 */set(c0-2,t0,P.wh);set(c0-1,t0,P.wh);set(c0,t0,P.wh);set(c0+1,t0,P.wh);set(c0-2,t0+1,P.ac);set(c0-1,t0+1,P.ac);set(c0,t0+1,P.ol);set(c0+1,t0+1,P.ac);set(c0-1,t0+2,P.ac);set(c0,t0+2,P.ac);
       set(c0+1,t0+2,P.ac);set(c0+2,t0+2,P.ac);const gl=jl?Math.min(4,t1-t0-1):Math.min(t1-t0-1,Math.max(5,Math.round((t1-t0)*.7)));for(let k=3;k<=gl;k++){if(t0+k<t1){set(c0+1,t0+k,P.ac);if(k<gl-1)set(c0+2,t0+k,P.acd)}}
       /* 두루마기 앞: 오른쪽 섶이 겹쳐 내려가는 여밈선(아래로 갈수록 살짝 오른쪽) + 겹친 섶 가장자리 밝게, 밑단 양옆 트임 */if(!jl){for(let fy=t0+3;fy<t1;fy++){const x=c0+Math.round((fy-t0-3)*1.5/Math.max(1,t1-t0-3));set(x,fy,P.ol);set(x-1,fy,P.hi)}const [hl,hr]=sp(t1-1);set(hl+1,t1-1,P.ol);set(hr-1,t1-1,P.ol)}}
     else if(d===3){/* 뒤: 깃 뒷부분, 두루마기는 등솔기 */set(c0-1,t0,P.wh);set(c0,t0,P.wh);if(!jl){for(let fy=t0+3;fy<t1;fy++)set(c0-1,fy,P.ol);/* 뒤트임 */set(c0-1,t1-1,P.sh);set(c0,t1-1,P.ol)}}
     else{let [l,r]=sp(t0+1);if(RBS){const q=runAt(A,t0+1,gc);if(q){l=q[0];r=q[1]}}const fe=d===1?l:r;/* 옆: 앞쪽에 동정·고름 */set(fe,t0,P.wh);set(fe-fx,t0,P.wh);set(fe-fx,t0+1,P.wh);set(fe-2*fx,t0+2,P.ac);set(fe-fx,t0+2,P.ac);set(fe-fx,t0+3,P.ac);if(!jl)set(fe-fx,t0+4,P.acd)}
     /* 소매: 팔·손 칸의 위쪽 절반을 옷으로 덮음(끝동은 저고리=포인트색, 두루마기=그늘색), 테두리는 옷 테두리색 */
     const setF=(x,fy,c)=>{if(x<0||x>31||fy<0||fy>31)return;const oi=((Y+fy+12)*W+X+x)*4;OD[oi]=c[0];OD[oi+1]=c[1];OD[oi+2]=c[2];OD[oi+3]=255};
     if(HB!==4){/* 앞모습 몸통에 붙은 팔(테두리 사이 칸): 팔 줄의 위쪽 절반을 소매로(팔 윗끝은 옷 윗단보다 위일 수 있어 위로 이어진 줄까지 찾음) / 양은 팔이 보이게 소매 없음 */if(d===0&&an!=='sheep'&&an!=='snake')for(const sd of [-1,1]){const rows=[];const AC=fy=>armCols(A,fy,gc,an==='chicken'?7:5).filter(x=>sd<0?x<gc:x>=gc);let ys=t0;while(ys>t0-8&&ys>0&&AC(ys-1).length)ys--;for(let fy=ys;fy<=BBm;fy++){const ac2=AC(fy);if(ac2.length)rows.push([fy,ac2]);else if(rows.length&&fy>t0)break}if(!rows.length)continue;const ym=Math.floor((rows[0][0]+rows[rows.length-1][0])/2);
       for(const [fy,xs] of rows)if(fy<=ym)for(const x of xs)setF(x,fy,isDk(A,x,fy)?P.ol:fy===ym?(jl?P.ac:P.sh):P.b)}
     if(an!=='sheep'&&an!=='snake')/* 뱀은 꼬리 끝에 소매 안 칠함 */for(const c of CS)if(c.p.length<=30&&(SXR<0||c.p.every(k=>(k&31)>=SXL-2&&(k&31)<=SXR+2))&&/* 몸통 옆에 붙은 것만(용 꼬리 끝 등 제외) */(c.ya<t0||(an==='chicken'||an==='sheep')&&(d===1||d===2))&&c.yb>=t0&&c.yb<=BBm-2){const ym=Math.floor((c.ya+c.yb)/2);
       for(const k of c.p){const kx=k&31,ky=k>>5;if(ky>ym)continue;setF(kx,ky,ky===ym?(jl?P.ac:P.sh):P.b);for(let ey=-1;ey<=1;ey++)for(let ex=-1;ex<=1;ex++){const nx=kx+ex,ny=ky+ey;if(ny<=ym+(ey>0?1:0)&&isDk(A,nx,ny))setF(nx,ny,P.ol)}}}}
     if(HB>=8){/* 인형탈 모자: 동물 머리 모양과 상관없이 동글동글한 탈(귀·뿔도 덮음) + 얼굴만 뚫림 + 곰 귀/토끼 귀 */const hb=t0-1;const pH=(x,fy,c)=>{if(x<0||x>31||fy<-12||fy>31)return;const oi=((Y+fy+12)*W+X+x)*4;OD[oi]=c[0];OD[oi+1]=c[1];OD[oi+2]=c[2];OD[oi+3]=255};
       /* 머리 덩어리: 머리 가운데에서 이어진 칸(옷 윗선 위) */let sx=gc,sy=hb-2;if(!isOp(A,sx,sy))for(let x=0;x<32;x++)if(isOp(A,x,sy)){sx=x;break}const CM=new Set([sy*32+sx]),st=[sy*32+sx];while(st.length){const k=st.pop(),kx=k&31,ky=k>>5;for(const [ex,ey2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=kx+ex,ny=ky+ey2,n=ny*32+nx;if(nx<0||nx>31||ny<0||ny>hb||CM.has(n)||!isOp(A,nx,ny))continue;CM.add(n);st.push(n)}}
       let L=99,R=-1,T=99;for(const k of CM){const x=k&31,y=k>>5;L=Math.min(L,x);R=Math.max(R,x);T=Math.min(T,y)}const B=hb;
       /* 동글동글: 머리 전체(귀·뿔 포함)를 덮는 둥근 모양 — 위는 둥글게, 아래(목)는 넓게 */const hcx=(L+R)/2;let ha=(R-L)/2+1,hbv=(B-T)/2+1;let hcy=(T+B)/2+.5;
       const inE=(x,y,a,b)=>{const dx=Math.abs(x-hcx)/a,dy=(y-hcy)/b;return Math.pow(dx,2.4)+Math.pow(Math.abs(dy),dy>0?4:HB===12?1.45:2.2)<=1};for(let it=0;it<8;it++){let ok=true;for(const k of CM)if(!inE(k&31,k>>5,ha,hbv)){ok=false;break}if(ok)break;ha+=.5;hbv+=.5}
       /* 모양·크기 고정: 토끼 앞모습 탈 크기(가로 반폭 15·옆 14, 세로 반높이 13)로 모든 동물 같게, 아래끝은 목선 *//* 모든 동물 같은 크기·모양(가로 반폭 15·옆 14, 세로 반높이 13) — 양·뱀·닭·용도 다른 동물과 똑같이 */ha=(d===1||d===2)?14:15;hbv=13;hcy=B-11;L=Math.floor(hcx-ha)-1;R=Math.ceil(hcx+ha)+1;T=Math.floor(hcy-hbv)-1;const inB=(x,y)=>y<=B&&x>=0&&x<32&&inE(x,y,ha,hbv);
       let HP=null;const H=new Set();if(d!==3){let ey=99,el=99,er=-1;/* 눈: 머리 안쪽의 작은 어두운 덩어리(2~8칸, 세로 2칸 이상) */const seen=new Set(),BL=[];for(let y=0;y<hb;y++)for(let x=0;x<32;x++){const k0=y*32+x;if(seen.has(k0)||!CM.has(k0)||!isDk(A,x,y))continue;const q=[k0],p=[];seen.add(k0);let ok=true;while(q.length){const k=q.pop(),kx=k&31,ky=k>>5;p.push(k);for(const [ex,ey2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=kx+ex,ny=ky+ey2,n=ny*32+nx;if(!CM.has(n)||ny>=hb){ok=false;continue}if(isDk(A,nx,ny)&&!seen.has(n)){seen.add(n);q.push(n)}}}
         if(!ok||p.length<2||p.length>8)continue;const ys=p.map(k=>k>>5),xs=p.map(k=>k&31),h=Math.max(...ys)-Math.min(...ys)+1,w=Math.max(...xs)-Math.min(...xs)+1;if(h>=2&&h>=w&&Math.min(...ys)>T+(B-T)*.3)BL.push({ya:Math.min(...ys),xl:Math.min(...xs),xr:Math.max(...xs)})}
         for(const b of BL)ey=Math.min(ey,b.ya);for(const b of BL)if(b.ya<=ey+1){el=Math.min(el,b.xl);er=Math.max(er,b.xr)}
         {/* 얼굴 구멍도 크기 고정(토끼 앞모습 기준) — 옆은 바라보는 쪽 */const yA=B-11,yB=B-2,cy=(yA+yB)/2,ry=(yB-yA)/2+.6;let cx,rx;if(d===0){cx=hcx;rx=9.6}else{const fs=d===1?-1:1;cx=hcx+fs*(ha-5);rx=5.6}HP={cx,cy,rx,ry};
           for(let y=T;y<=B;y++)for(let x=L;x<=R;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1&&isOp(A,x,y))H.add(y*32+x)/* 구멍은 얼굴(몸 그림) 있는 칸만 — 옆모습에서 탈 앞쪽이 비어 뜨지 않게 */}}
       const lt=HB===9?P.wh:P.hi;for(let y=T;y<=B;y++)for(let x=L;x<=R;x++){if(!inB(x,y)||H.has(y*32+x))continue;let edge=y===B,rim=false;for(const [ex,ey2] of [[1,0],[-1,0],[0,1],[0,-1]]){if(!inB(x+ex,y+ey2))edge=true;if(H.has((y+ey2)*32+x+ex))rim=true}
         pH(x,y,edge||rim?P.ol:(HB===14||HB===23)&&HP&&((x-HP.cx)/(HP.rx+2.2))**2+((y-HP.cy)/(HP.ry+1.6))**2<=1?P.ac:HB===12&&y>=B-6+Math.round(Math.abs(x-hcx)/ha*2.5)?P.ac:y<=T+2&&x>L+1&&x<R-1?lt:!inB(x+2,y)?P.sh:P.b)}
       HBY[d+','+col]=B;/* 탈 밖으로 삐져나온 원래 귀·뿔·수염 등: 몸 그림에서 지울 칸 기록(인형탈 입으면 몸 그림에서 지움) */{const e=[];for(let y=0;y<B;y++)for(let x=0;x<32;x++)if(isOp(A,x,y)&&!inB(x,y))e.push(y*32+x);/* 몸에서 떨어진 수염 등(목 근처)도 지움 */const bb=bodyBot(A,gc),s0=(bb-2)*32+gc,BC=new Set();if(isOp(A,gc,bb-2)){BC.add(s0);const q=[s0];while(q.length){const k=q.pop(),kx=k&31,ky=k>>5;for(const [ex,ey2] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=kx+ex,ny=ky+ey2,n=ny*32+nx;if(nx<0||nx>31||ny<0||ny>31||BC.has(n)||!isOp(A,nx,ny)||(ny<B&&!inB(nx,ny)))continue;BC.add(n);q.push(n)}}for(let y=Math.max(0,B-4);y<=Math.min(31,B+4);y++)for(let x=0;x<32;x++){const k=y*32+x;if(isOp(A,x,y)&&!BC.has(k)&&!inB(x,y))e.push(k)}}if(an==='mouse')for(let y=Math.max(0,B-4);y<=Math.min(31,B+4);y++)for(let x=0;x<32;x++)if(Math.abs(x-hcx)>9.5&&isOp(A,x,y)&&isDk(A,x,y))e.push(y*32+x);/* 쥐 수염 */ER[d+','+col]=e}
       const IN=HB===9||HB===11?[246,170,190]:HB===14||HB>=15?P.ac:[226,180,140];const sd=d===1||d===2,cx0=Math.round(hcx);const topY=x=>{for(let y=-12;y<=B;y++)if(inB(x,y))return y;return B};
       /* 위에 붙는 것: 곰 동그란 귀 / 토끼 통통한 귀(가운데 붙음) / 고양이 세모 귀 / 병아리 깃털 / 밤 뾰족 꼭지 / 송편 솔잎 */
       const TOPS={8:[[' ooooo ','obbbbbo','obiiibo','obiiibo','obbbbbo'],sd?[cx0-3]:[Math.round(hcx-ha*.6)-4,Math.round(hcx+ha*.6)-2]],9:[['  ooo  ',' obbbo ','obbbbbo','obiiibo','obiiibo','obiiibo','obiiibo','obiiibo','obiiibo'],sd?[cx0-3]:[cx0-7,cx0]],
         11:[['   o   ','  obo  ',' obibo ','obiiibo','obiiibo'],sd?[cx0-3]:[Math.round(hcx-ha*.45)-3,Math.round(hcx+ha*.45)-3]],10:[[' o   o ',' ob ob ','  obo  ','  obo  ','  obo  '],[cx0-3]],12:[['   o   ','  obo  ',' obbbo ','obbbbbo'],[cx0-3]],13:[[' ggggg ','   g   ','   g   '],[cx0-3]],27:[[' ooooo ',' okkko ',' okkko ',' orrro ','okkkkko','ooooooo'],[cx0-3]]}[HB];
       if(TOPS){const [ear,xs]=TOPS,ew=7;for(const ex0 of xs){const base=HB<=9?Math.max(topY(ex0+1),topY(ex0+5))+2:topY(ex0+3)+1;for(let i=0;i<ear.length;i++){const y=base-ear.length+i;for(let j=0;j<ew;j++){const ch=ear[i][j];if(ch===' ')continue;const x=ex0+j;if(inB(x,y))continue;pH(x,y,ch==='o'?P.ol:ch==='k'?[58,58,72]:ch==='r'?[214,64,64]:ch==='g'?[96,150,76]:ch==='i'&&d!==3?IN:j===ew-2?P.sh:P.b)}}}}
       const inH=(x,y)=>inB(x,y)&&!H.has(y*32+x);
       if(HB===14){/* 원숭이: 머리 옆에 동그란 귀(옆모습은 뒤쪽 하나) */const ye=B-8;let lx=99,rx2=-1;for(let x=0;x<32;x++)if(inB(x,ye)){lx=Math.min(lx,x);rx2=Math.max(rx2,x)}const EP=[' ooo','obii','obii',' ooo'];for(const s2 of d===0||d===3?[-1,1]:[d===1?1:-1]){for(let i=0;i<4;i++)for(let j=0;j<4;j++){const ch=EP[i][j];if(ch===' ')continue;const x=s2<0?Math.max(0,lx-1)+j:Math.min(31,rx2+1)-j,y=ye-1+i;pH(x,y,ch==='o'?P.ol:ch==='i'&&d!==3?IN:P.b)}}}
       if(HB===11&&!sd){/* 고양이: 이마 줄무늬 */for(const dx of [-3,0,3])for(let y=T+2;y<=T+4;y++)if(inH(cx0+dx,y)&&!(dx&&y===T+4))pH(cx0+dx,y,P.sh)}
       if(HB===10&&HP){/* 병아리: 이마에 오리 얼굴(동그란 눈 + 넓적한 주황 부리) */const ht=Math.floor(HP.cy-HP.ry),OR=[245,140,48],OD=[214,100,34],EY=[58,40,32];const P2=(x,y,c)=>{if(inH(x,y))pH(x,y,c)};
         if(d===0){const ey=ht-9;for(const ex of [cx0-8,cx0+7]){P2(ex,ey,EY);P2(ex,ey+1,EY)}const by=ht-5;for(let dx=-5;dx<=4;dx++){const w=Math.abs(dx+.5);P2(cx0+dx,by-1,w<4.5?P.ol:P.b);P2(cx0+dx,by,w<5?OR:P.b);P2(cx0+dx,by+1,w<4?OD:w<5?P.ol:P.b);if(w<4)P2(cx0+dx,by+2,P.ol)}P2(cx0-5,by,P.ol);P2(cx0+4,by,P.ol)}
         else if(d!==3){const fs=d===1?-1:1,ey=ht-9;let fx=fs<0?99:-1;for(let x=0;x<32;x++)if(inB(x,ey+3))fx=fs<0?Math.min(fx,x):Math.max(fx,x);const ex=fx-fs*4;P2(ex,ey,EY);P2(ex,ey+1,EY);const by=ey+3;for(let k=0;k<5;k++){const x=fx-fs*2+fs*k;pH(x,by-1,P.ol);pH(x,by,OR);pH(x,by+1,OD);pH(x,by+2,P.ol)}pH(fx-fs*2+fs*5,by,P.ol);pH(fx-fs*2+fs*5,by+1,P.ol)}}
       if(HB===27&&HP){/* 눈사람: 숯 눈·당근 코·숯 입 */const ht=Math.floor(HP.cy-HP.ry),EY=[40,40,52],OR=[245,140,48],OD=[214,100,34];const P2=(x,y,c)=>{if(inH(x,y))pH(x,y,c)};if(d===0){const ey=ht-7;for(const ex of [cx0-6,cx0+4])for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])P2(ex+a,ey+b,EY);P2(cx0-1,ey+2,OR);P2(cx0,ey+2,OR);P2(cx0,ey+3,OD);P2(cx0+1,ey+3,OR);P2(cx0+2,ey+3,OD);for(const dx of [-4,-2,0,2])P2(cx0+dx,ey+5,EY)}else if(d!==3){const fs=d===1?-1:1,ey=ht-7;let fx=fs<0?99:-1;for(let x=0;x<32;x++)if(inB(x,ey+3))fx=fs<0?Math.min(fx,x):Math.max(fx,x);const ex=fx-fs*4;for(const [a,b] of [[0,0],[-fs,0],[0,1],[-fs,1]])P2(ex+a,ey+b,EY);pH(fx,ey+3,OR);pH(fx+fs,ey+3,OR);pH(fx+fs*2,ey+3,OD);pH(fx+fs,ey+2,P.ol);pH(fx+fs*2,ey+2,P.ol);pH(fx+fs,ey+4,P.ol);pH(fx+fs*2,ey+4,P.ol);pH(fx+fs*3,ey+3,P.ol);P2(fx-fs*2,ey+6,EY);P2(fx-fs*4,ey+6,EY)}}
       if((HB===8||HB===9)&&HP){/* 곰·토끼: 이마에 귀여운 얼굴(반짝 눈·볼터치·작은 코·ㅅ입) */const ht=Math.floor(HP.cy-HP.ry),EY=[58,40,32],WH=[255,255,255],NS=HB===9?[236,120,150]:EY,BL=HB===9?[246,150,170]:[236,140,140],MZ=[250,232,204];const P2=(x,y,c)=>{if(inH(x,y))pH(x,y,c)};
         if(d===0){const ey=ht-7;if(HB===8){for(let y=ht-5;y<=ht-1;y++)for(let x=cx0-5;x<=cx0+4;x++){if(((x-cx0+.5)/3.9)**2+((y-(ht-3))/2)**2<=1)P2(x,y,MZ)}}
           for(const ex of [cx0-6,cx0+4]){for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])P2(ex+a,ey+b,EY);}
           for(const bx of [cx0-9,cx0-8,cx0+7,cx0+8])P2(bx,ey+2,BL);
           const ny=ht-4;P2(cx0-1,ny,NS);P2(cx0,ny,NS);P2(cx0-2,ny+1,EY);P2(cx0+1,ny+1,EY)}
         else if(d!==3){const fs=d===1?-1:1,ey=ht-7;let fx=fs<0?99:-1;for(let x=0;x<32;x++)if(inB(x,ey+3))fx=fs<0?Math.min(fx,x):Math.max(fx,x);const ex=fx-fs*4;for(const [a,b] of [[0,0],[-fs,0],[0,1],[-fs,1]])P2(ex+a,ey+b,EY);P2(ex-fs*2,ey+2,BL);P2(ex-fs*3,ey+2,BL);
           if(HB===8){for(let y=ey+2;y<=ey+4;y++)for(let k=0;k<3;k++)P2(fx-fs*k,y,MZ)}P2(fx,ey+3,NS);P2(fx-fs,ey+3,NS);P2(fx-fs,ey+4,EY)}}
       if(HB>=15&&HB<27){/* 12지 탈: 곰·토끼 탈과 같은 둥근 탈 + 동물별 귀·뿔·무늬·얼굴 */const zk=ZHA[HB-15],fs=d===1?-1:d===2?1:0,EY=[58,40,32],RD=[236,72,64],OR=[245,150,48];
         const ZC={o:P.ol,b:P.b,s:P.sh,i:d===3?P.b:P.ac,a:P.ac,h:({ox:[242,210,122],dragon:[255,216,96],sheep:[216,168,106]})[zk]||P.ac,r:RD,m:({horse:[122,74,42],dog:[192,138,80]})[zk]||P.sh,w:[255,255,255],y:[250,214,72],l:[255,240,150],n:[170,118,34],k:({ox:[70,62,76],tiger:[74,42,30],dragon:[82,176,144],snake:[236,214,98],monkey:[96,64,30]})[zk]||P.ol};
         const DT=(pt,x0,y0,fl,over)=>{const w=pt[0].length;for(let i=0;i<pt.length;i++)for(let j=0;j<w;j++){const ch=pt[i][fl?w-1-j:j];if(ch===' ')continue;const x=x0+j,y=y0+i;if(!over&&inB(x,y))continue;pH(x,y,ZC[ch])}};
         const TOP=(pt,x0,emb,fl)=>{const w=pt[0].length,base=emb?Math.round((topY(x0+1)+topY(x0+w-2))/2)+2:topY(x0+(w>>1))+1;DT(pt,x0,base-pt.length,fl)};
         const PAIR=(pt,f,emb,mir)=>{const w=pt[0].length,h=w>>1;if(sd)TOP(pt,cx0-h-fs*2,emb,mir&&d===2);else{TOP(pt,Math.round(hcx-ha*f)-h,emb,false);TOP(pt,Math.round(hcx+ha*f)-h,emb,!!mir)}};
         const inn=(x,y)=>inH(x,y)&&inH(x-1,y)&&inH(x+1,y)&&inH(x,y-1)&&inH(x,y+1);
         const SIDES=(pt,y0,mir,ox=0)=>{const ye=y0;let lx=99,rx2=-1;for(let x=0;x<32;x++)if(inB(x,ye)){lx=Math.min(lx,x);rx2=Math.max(rx2,x)}const w=pt[0].length;for(const s2 of d===0||d===3?[-1,1]:[d===1?1:-1])DT(pt,s2<0?lx-2-ox:rx2+3-w+ox,ye,mir&&s2>0,true)};
         /* 위·옆에 붙는 것 */
         if(zk==='mouse')PAIR(['  oooo  ',' obbbbo ','obbiibbo','obiiiibo','obiiiibo','obiiiibo','obbiibbo',' obbbbo '],.6,true);
         if(zk==='ox')PAIR(['oo     ','oho    ',' oho   ',' ohhoo ','  ohhho','   ohho'],.6,true,true);
         if(zk==='tiger')PAIR(['  o    ',' obo   ',' obioo ','obiiibo','obiiibo','obiiibo'],.52,true,true);
         if(zk==='rabbit'){const ear=['  ooo  ',' obbbo ','obbbbbo','obiiibo','obiiibo','obiiibo','obiiibo','obiiibo','obiiibo'];if(sd)TOP(ear,cx0-3-fs*2,true);else{TOP(ear,cx0-7,true);TOP(ear,cx0,true)}}
         if(zk==='dragon'){PAIR(['  o  ',' oho ',' oho ',' oho ','ohhho','ohhho'],.46,true);const sp=[' o ','oko','oko'];if(sd){TOP(sp,cx0-1-fs*3,false);TOP(sp,cx0-1-fs*8,false)}else TOP(sp,cx0-1,false)}
         if(zk==='horse'){PAIR(['  o  ',' obo ',' obo ','obibo','obibo','obibo'],.46,true);TOP([' o o ','omomo','ommmo'],sd?cx0-2-fs*2:cx0-2,false)}
         if(zk==='sheep'){TOP(['  o o  ',' owowo ','owwowwo','owwwwwo'],sd?cx0-3-fs*2:cx0-3,false);SIDES([' oooo ','ohhhho','ohoooh','ohohhh','ohooo ',' ohhho','  ooo '],B-13,true)}
         if(zk==='monkey'){PAIR(['  oooo  ',' obbbbo ','obbiibbo','obiiiibo','obiiiibo','obiiiibo','obbiibbo',' obbbbo '],.6,true);/* 머리 위 바나나 */{/* 바나나: 탈 위에 살짝 걸쳐서 맨 앞에 그림 */const bn=['         kk ','        nkkn','        nyyn','       nyyln','      nyyln ','n    nyyyln ','knnnnyyyyln ','nyyyyyyyln  ',' nyyyyyln   ','  nnnnnn    '],bx=sd?cx0-6+fs*2:cx0-6;DT(bn,bx,topY(bx+6)+4-bn.length,d===2,true)}}
         if(zk==='rooster')TOP([' o o o ','orororo','orrrrro',' orrro '],sd?cx0-3-fs*2:cx0-3,false);
         if(zk==='pig')PAIR(['oo    ','obo   ','obioo ','obiibo','obiibo','obbbbo'],.52,true,true);
         if(zk==='dog')SIDES(['oooo','ommo','ommo','ommo','ommo','ommo',' oo '],T+5,false);
         /* 무늬 */
         if(zk==='ox'){const SP=d===3?[[hcx+ha*.3,T+7,3.5,2.5],[hcx-ha*.5,B-5,2.5,2]]:sd?[[hcx-fs*ha*.5,T+6,2.5,2],[hcx-fs*ha*.55,B-5,2,1.6]]:[[hcx-ha*.58,T+6,3,2.2],[hcx+ha*.62,B-6,2.2,2]];for(const [ex,ey,rx,ry] of SP)for(let y=T;y<=B;y++)for(let x=L;x<=R;x++)if(inn(x,y)&&((x-ex)/rx)**2+((y-ey)/ry)**2<=1)pH(x,y,ZC.k)}
         if(zk==='tiger'){if(d===0)for(const dx of [-3,0,3])for(let y=T+2;y<=T+4;y++){if(inn(cx0+dx,y)&&!(dx&&y===T+4))pH(cx0+dx,y,ZC.k)}
           if(d===3)for(const dx of [-6,-2,2,6])for(let y=T+2+Math.abs(dx)/2;y<=T+5+Math.abs(dx)/2;y++)if(inn(cx0+dx,y))pH(cx0+dx,y,ZC.k);
           for(const y of [B-10,B-7,B-4]){let lx=99,rx2=-1;for(let x=0;x<32;x++)if(inH(x,y)){lx=Math.min(lx,x);rx2=Math.max(rx2,x)}for(const s2 of sd?[-fs]:[-1,1])for(let k=1;k<=3;k++){const x=s2<0?lx+k:rx2-k;if(inn(x,y))pH(x,y,ZC.k)}}}
         if(zk==='snake'||zk==='dragon'||zk==='sheep'){/* 비늘·곱슬털: 작은 ᴗ 무늬를 듬성듬성 */const gx=zk==='sheep'?5:zk==='snake'?5:6,gy=4,cc=zk==='sheep'?P.sh:ZC.k;for(let y=T+3;y<B-1;y+=gy)for(let x=L;x<=R;x++){const r=Math.floor((y-T)/gy);if(((x+(r&1?gx>>1:0))%gx+gx)%gx)continue;if(!inn(x-1,y)||!inn(x+1,y)||!inn(x,y+1))continue;pH(x-1,y,cc);pH(x,y+1,cc);pH(x+1,y,cc)}}
         if(zk==='horse'&&d===3)for(let y=T+1;y<B-1;y++)for(let x=cx0-1;x<=cx0+1;x++)if(inH(x,y))pH(x,y,ZC.m);
         /* 이마 얼굴: 눈·볼터치·코(동물마다) */
         if(HP&&d!==3){const ht=Math.floor(HP.cy-HP.ry),P2=(x,y,c)=>{if(inH(x,y))pH(x,y,c)},BL=[246,150,170],NS=({mouse:[236,120,150],ox:[200,110,120],tiger:[200,96,80],rabbit:[236,120,150],sheep:[236,140,150],pig:[220,96,130],monkey:[120,72,48]})[zk]||EY;
           if(d===0){const ey=ht-7;for(const ex of [cx0-6,cx0+4])for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])P2(ex+a,ey+b,EY);for(const bx of [cx0-9,cx0-8,cx0+7,cx0+8])P2(bx,ey+2,BL);const ny=ht-4;
             if(zk==='ox'||zk==='horse'){const MZ=zk==='ox'?[255,206,214]:[244,214,180];for(let y=ny-1;y<=ny+2;y++)for(let x=cx0-4;x<=cx0+3;x++)if(((x-cx0+.5)/4.2)**2+((y-ny-.5)/2.1)**2<=1)P2(x,y,MZ);P2(cx0-2,ny,EY);P2(cx0+1,ny,EY)}
             else if(zk==='pig'){for(let y=ny-1;y<=ny+1;y++)for(let x=cx0-3;x<=cx0+2;x++){const e=y===ny-1||y===ny+1||x===cx0-3||x===cx0+2;if(e&&(x===cx0-3||x===cx0+2)&&y!==ny)continue;P2(x,y,e?P.ol:P.ac)}P2(cx0-1,ny,NS);P2(cx0,ny,NS)}
             else if(zk==='rooster'){for(let x=cx0-2;x<=cx0+1;x++)P2(x,ny-1,OR);P2(cx0-1,ny,OR);P2(cx0,ny,OR);P2(cx0-1,ny+1,RD);P2(cx0,ny+1,RD)}
             else if(zk==='dragon'){P2(cx0-2,ny,EY);P2(cx0+1,ny,EY);P2(cx0-1,ny+2,EY);P2(cx0,ny+2,EY)}
             else if(zk==='snake'){P2(cx0-2,ny+1,EY);P2(cx0+1,ny+1,EY);P2(cx0-1,ny+2,EY);P2(cx0,ny+2,EY);P2(cx0,ny+3,RD)}
             else{P2(cx0-1,ny,NS);P2(cx0,ny,NS);P2(cx0-2,ny+1,EY);P2(cx0+1,ny+1,EY)}}
           else{const ey=ht-7;let fx=fs<0?99:-1;for(let x=0;x<32;x++)if(inB(x,ey+3))fx=fs<0?Math.min(fx,x):Math.max(fx,x);const ex=fx-fs*4;for(const [a,b] of [[0,0],[-fs,0],[0,1],[-fs,1]])P2(ex+a,ey+b,EY);P2(ex-fs*2,ey+2,BL);P2(ex-fs*3,ey+2,BL);
             if(zk==='rooster'){pH(fx,ey+3,OR);pH(fx+fs,ey+3,OR);pH(fx+fs*2,ey+3,P.ol);pH(fx,ey+4,OR);pH(fx+fs,ey+4,P.ol);P2(fx-fs,ey+5,RD)}
             else if(zk==='pig'){for(const y of [ey+2,ey+3,ey+4])pH(fx+fs,y,P.ol);P2(fx,ey+2,P.ac);P2(fx,ey+3,NS);P2(fx,ey+4,P.ac)}
             else if(zk==='ox'||zk==='horse'){const MZ=zk==='ox'?[255,206,214]:[244,214,180];for(let y=ey+2;y<=ey+4;y++)for(let k=0;k<3;k++)P2(fx-fs*k,y,MZ);P2(fx,ey+3,EY)}
             else if(zk==='snake'){P2(fx,ey+3,EY);pH(fx+fs,ey+4,RD)}
             else{P2(fx,ey+3,NS);P2(fx-fs,ey+3,NS);P2(fx-fs,ey+4,EY)}}}}
       if(HB===12){/* 밤: 아래 연한 갈색에 점무늬 */const DT=[190,140,90];for(let y=B-6;y<B;y++)for(let x=L;x<=R;x++){if(!inH(x,y)||!inH(x-1,y)||!inH(x+1,y)||!inH(x,y+1)||y<B-6+Math.round(Math.abs(x-hcx)/ha*2.5)+1)continue;if(((x*3+y*5)%7+7)%7===0)pH(x,y,DT)}}
       if(HB===12){/* 밤: 반짝 하이라이트 */for(let k=0;k<3;k++)if(inH(Math.round(hcx-ha*.45)+k,T+4+k))pH(Math.round(hcx-ha*.45)+k,T+4+k,P.wh)}
       if(HB===13){/* 메론: 그물 무늬(대각선 두 방향) */for(let y=T+1;y<B;y++)for(let x=L;x<=R;x++){if(!inH(x,y)||!inH(x-1,y)||!inH(x+1,y)||!inH(x,y-1)||!inH(x,y+1))continue;const u=((x+y)%6+6)%6,v=((x-y)%6+6)%6;if(u===0||v===0)pH(x,y,P.ac)}}}};
   if(HB){let t0,t1,Cn=null;TOPD=false;if(an==='snake'){const bb=bodyBot(A,gc);let ya=-1,yt=-1;for(let y=bb-1;y>8;y--)if(isDk(A,gc,y)&&isOp(A,gc,y)){ya=y;break}if(ya>0)for(let y=ya-2;y>4;y--)if(isDk(A,gc,y)){yt=y;break}if(yt<0)continue;t0=yt;t1=FULL?bb:ya}
     else{const bR=bodyBot(R,gc),bA=bodyBot(A,gc),dy=bA-bR;t0=Math.max(0,y0+dy-12+(an in HBT?HBT[an]:-1)+(HB!==2?({horse:-2,sheep:-2,chicken:-2,dragon:-2})[an]||0:0)+(HB===2&&({rabbit:1,tiger:1,monkey:1,dog:1,pig:1,mouse:1,cow:1})[an]?2:0));/* 두루마기: 몸통 있는 동물은 목 끝까지 안 올라오게 2줄 아래부터 */t1=FULL?bA-1:Math.min(bA-1,t0+Math.max(3,Math.round((bA-t0)*(({4:.75,5:.85,6:.8})[HB]||.6))))}
     /* 목선: 몸 아래에서 위로 올라가다 폭이 몸통보다 크게 넓어지는 줄(머리 아래 테두리) 바로 아래 */const neck=(()=>{const bA=bodyBot(A,gc),ws=[];let y=bA-1;for(;y>4;y--){const q=runAt(A,y,gc);if(!q)break;const w=q[1]-q[0]+1;if(ws.length>=3){const m=[...ws].sort((a,b)=>a-b)[ws.length>>1];if(w>m*1.35+1)break}ws.push(w)}return y+1})();
     /* 몸통 동물: 머리 아래 테두리(가운데에서 전부 어두운 줄) 바로 아래 = 몸통 첫 줄부터 입힘 */if(an!=='snake'&&!({sheep:1,chicken:1,dragon:1})[an]){const bA=bodyBot(A,gc);for(let y=bA-2;y>8;y--){const q=runAt(A,y,gc);if(!q)break;let dk=true;for(let x=q[0];x<=q[1];x++)if(!isDk(A,x,y)){dk=false;break}if(dk&&q[1]-q[0]>=5){Cn=(q[0]+q[1])/2;/* 머리 밑 어두운 줄이 두 줄 이상(원숭이 등)이면 아랫줄부터 옷 윗선으로 덮음 */const q2=runAt(A,y-1,gc);let dk2=!!q2;if(q2)for(let x=Math.max(q2[0],q[0]);x<=Math.min(q2[1],q[1]);x++)if(!isDk(A,x,y-1)){dk2=false;break}TOPD=dk2;t0=dk2?y:y+1;t1=FULL?bA-1:Math.min(bA-1,t0+Math.max(3,Math.round((bA-t0)*(({4:.75,5:.85,6:.8})[HB]||.6))));break}}}
     /* 둥근 몸(양·닭·용): 걷기 칸도 서 있을 때와 같은 높이(몸 아래에서 같은 거리)로, 가운데는 머리 가운데(앞·뒤) 기준 → 꼬리 쪽으로 안 밀리고 몸 폭 전체를 덮음 */
     if(({sheep:1,chicken:1,dragon:1})[an]){const bA=bodyBot(A,gc);const k=d+':'+HB;if(col===0)HOFF[k]=[bA-t0,t1-t0];else if(HOFF[k]){t0=bA-HOFF[k][0];t1=Math.min(bA-1,t0+HOFF[k][1])}
       if(d===0||d===3){const cs=[];for(let y=6;y<=12;y++){const q=runAt(A,y,15);if(q)cs.push((q[0]+q[1])/2)}cs.sort((a,b)=>a-b);Cn=cs.length?cs[cs.length>>1]:15.5}else{const q=runAt(A,t0,gc);Cn=q?(q[0]+q[1])/2:gc}}
     if(t1>t0)hbDraw(t0,t1,an==='snake'?t1:bodyBot(A,gc)-1,Cn);continue}
   if(an==='snake'&&!(kind==='b'&&/^bottom_/.test(id))){
    /* 뱀: 똬리 맨 아래 칸 = 하의, 그 위 칸 = 상의. 가운데 세로줄에서 테두리(어두운 줄)로 칸을 나눔 */
    const bb=bodyBot(A,gc);let ya=-1,yt=-1;for(let y=bb-1;y>8;y--)if(isDk(A,gc,y)&&isOp(A,gc,y)){ya=y;break}
    if(ya>0)for(let y=ya-2;y>4;y--)if(isDk(A,gc,y)){yt=y;break}
    const t0=kind==='b'?ya+1:yt,t1=kind==='b'?bb:ya;if(t0<0||t1<=t0)continue;
    if(/^skirt_/.test(id))fillSk(t0,t1,false);else fillReg(t0,t1,false);
    continue}
   const bR=bodyBot(R,gc),bA=bodyBot(A,gc),dy=bA-bR;
   const ws=(D,off)=>{const a=[];for(let y=y0;y<=Math.min(y0+2,y1);y++){const m=sym(D,y-12+off);if(m)a.push(m)}a.sort((u,v)=>u.w-v.w);return a.length?a[a.length>>1]:null};
   const mR=ws(R,0),mA=ws(A,dy);let e=0;if(mR&&mA){e=Math.max(-4,Math.min(12,mA.w-mR.w));e-=e&1}const h=e>>1;
   /* 양·용: 바지를 위로 더 길게(허리띠 줄은 위로 올리고, 그 아래 줄을 되풀이) */
   const ext=kind==='b'&&/^bottom_/.test(id)&&y1-y0>=2?({sheep:3,dragon:3,chicken:2})[an]||0:0;
   /* 몸통이 둥근 동물(양·용·닭)은 바지를 사각형 대신 몸 윤곽선 안쪽에 입힘: 허리줄부터 몸 아래 테두리까지 */
   if(kind==='b'&&/^skirt_/.test(id)&&({sheep:1,dragon:1,chicken:1})[an]){let t0=Math.max(0,y0+dy-ext-12);const t1=bA;
    /* 양·닭: 손(날개)이 가려지지 않게 — 위쪽 절반에서 몸 안쪽 테두리(손 윤곽)가 있는 가장 낮은 줄 아래부터 입힘 */
    if(an!=='dragon'){const mid=t0+((t1-t0)>>1);let lo=-1;for(let fy=t0;fy<=mid;fy++){const q0=runAt(A,fy,gc);if(!q0)continue;let l=q0[0],r=q0[1];while(l<r&&isDk(A,l,fy))l++;while(r>l&&isDk(A,r,fy))r--;for(let x=l;x<=r;x++)if(isDk(A,x,fy)){lo=fy;break}}if(lo>=0)t0=lo+1}
    /* 치마 높이·퍼짐(동물별): 양·닭은 위로(닭 옆·뒷모습은 6줄, 양 옆모습은 4줄 위로), 용은 아래로 / 닭·용은 밑단이 더 퍼지게 */
    if(/^skirt_/.test(id))t0=Math.max(0,Math.min(t1-2,t0+(an==='chicken'&&d!==0?-6:an==='sheep'&&(d===1||d===2)?-4:({sheep:-2,chicken:-2,dragon:2})[an]||0)));
    if(t1>t0){if(/^skirt_/.test(id))fillSk(t0,t1,true,an==='chicken'&&(d===1||d===2)?1:an==='sheep'?(d===1||d===2?1:0):({dragon:3})[an]||1,an==='chicken'&&(d===1||d===2)?1:({sheep:1,chicken:.9})[an]||0);else fillReg(t0,t1,true);continue}}
   /* 몸통 동물 바지: 줄마다 몸 실루엣 전체 폭(양 끝 테두리 안쪽, 맨 아랫줄은 테두리까지)을 덮음 → 걸을 때도 바지 모양 유지, 옆으로 몸이 삐져나오지 않음 */
   if(kind==='b'&&/^bottom_/.test(id)){/* 바지(12종 공통 새 방식): 몸 테두리선을 머리 밑부터 줄마다 따라 내려가 그 안을 꽉 채움(꼬리는 테두리로 갈라져 빠짐). 높이: 옆 2줄(원숭이 기준)·앞뒤 3줄, 맨 아래 발 테두리 줄은 그대로 */
    const XS=X-col*32;let ys0=99,ys1=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(SD[((Y+y)*W+XS+x)*4+3]>20){ys0=Math.min(ys0,y);ys1=Math.max(ys1,y)}if(ys1<0)continue;
    const src=(fy,t0,t1)=>{const sy=ys0+Math.round((fy-t0)*(ys1-ys0)/Math.max(1,t1-t0));const op=x=>SD[((Y+sy)*W+XS+x)*4+3]>20,lum=x=>{const i=((Y+sy)*W+XS+x)*4;return SD[i]*.3+SD[i+1]*.59+SD[i+2]*.11};let mn=999;for(let x=0;x<32;x++)if(op(x))mn=Math.min(mn,lum(x));const sdk=x=>lum(x)<=mn+6&&mn<110;let sl=99,sr=-1;for(let x=0;x<32;x++)if(op(x)&&!sdk(x)){if(x<sl)sl=x;if(x>sr)sr=x}if(sr<0)for(let x=0;x<32;x++)if(op(x)){if(x<sl)sl=x;if(x>sr)sr=x}
      return {sy,sl,sr,ok:x=>op(x)&&!sdk(x)}};
    const paint=(fy,x,L,R,S)=>{if(!S||S.sr<0)return;const n=S.sr-S.sl+1;let sx=S.sl+(R>L?Math.round((x-L)*(n-1)/(R-L)):0);if(!S.ok(sx))for(let k=1;k<32;k++){if(sx-k>=S.sl&&S.ok(sx-k)){sx-=k;break}if(sx+k<=S.sr&&S.ok(sx+k)){sx+=k;break}}const si=((Y+S.sy)*W+XS+sx)*4,o=((Y+fy+12)*W+X+x)*4;for(let k=0;k<4;k++)OD[o+k]=SD[si+k]};
    if(an==='snake'){/* 뱀: 아래 똬리(가운데 줄 아래 동그라미) 전체 — 양옆으로 올라온 부분까지, 테두리 안 살 칸을 이어서 채움 */const bb=bodyBot(A,gc);let ya=-1;for(let y=bb-1;y>8;y--)if(isDk(A,gc,y)&&isOp(A,gc,y)){ya=y;break}if(ya<0)continue;
      const RG=new Set(),st=[];for(let y=ya+1;y<=bb;y++)for(let x=gc-3;x<=gc+3;x++)if(isOp(A,x,y)&&!isDk(A,x,y)){const k=y*32+x;if(!RG.has(k)){RG.add(k);st.push(k)}}
      while(st.length){const k=st.pop(),kx=k&31,ky=k>>5;for(const [ex,ey] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=kx+ex,ny=ky+ey,n=ny*32+nx;if(nx<0||nx>31||ny<ya-2||ny>31||RG.has(n)||!isOp(A,nx,ny)||isDk(A,nx,ny))continue;RG.add(n);st.push(n)}}
      let L=99,R=-1,T=99,Bt=-1;for(const k of RG){L=Math.min(L,k&31);R=Math.max(R,k&31);T=Math.min(T,k>>5);Bt=Math.max(Bt,k>>5)}for(let fy=T;fy<=Bt;fy++){const S=src(fy,T,Bt);for(let x=L;x<=R;x++)if(RG.has(fy*32+x))paint(fy,x,L,R,S)}continue}
    const side=d===1||d===2,bA=bodyBot(A,gc);let t1=bA,t0=bA-(side?1:2);
    /* 머리 밑 테두리(가운데에서 다 어두운 줄) 찾기 → 그 아래 몸통 첫 줄부터 테두리 추적 */let hb=-1;for(let y=t0-1;y>4;y--){const q=runAt(A,y,gc);if(!q)continue;let dk=true;for(let x=q[0];x<=q[1];x++)if(!isDk(A,x,y)){dk=false;break}if(dk&&q[1]-q[0]>=4){hb=y;break}}
    let s0=hb>=0&&hb>=t0-8?hb+1:Math.max(0,t0-4);if(s0>=t0)s0=t0-1;let q0=runAt(A,s0,gc);if(!q0){for(let y=s0;y<t0&&!q0;y++){q0=runAt(A,y,gc);if(q0)s0=y}}if(!q0)continue;let PL=q0[0],PR=q0[1];
    const win=(fy,a,b)=>{let l=99,r=-1;for(let x=Math.max(0,a);x<=Math.min(31,b);x++)if(isOp(A,x,fy)){if(x<l)l=x;if(x>r)r=x}return r<0?null:[l,r]};
    const pick=(fy,P,dir,lo,hi)=>{let best=null,bd=9;for(let x=P-2;x<=P+2;x++){if(x<lo||x>hi||!isOp(A,x,fy)||!isDk(A,x,fy))continue;const dd=Math.abs(x-P);if(dd<bd||dd===bd&&(dir<0?x>best:x<best)){bd=dd;best=x}}if(best===null)best=dir<0?Math.max(lo,P-2):Math.min(hi,P+2);return best};
    const ROW={};for(let fy=s0+1;fy<=t1;fy++){const c=Math.round((PL+PR)/2);let q=runAt(A,fy,c);if(!q)q=win(fy,PL-2,PR+2);if(!q)continue;const L=pick(fy,PL,-1,q[0],q[1]),R=pick(fy,PR,1,q[0],q[1]);if(R-L<2)continue;PL=L;PR=R;ROW[fy]=[L,R]}
    /* 맨 아래 테두리 줄(발 밑선)은 빼고, 살 칸이 있는 가장 아래 줄 = 바지 밑단 */{const nd=fy=>{const e=ROW[fy];if(!e)return 0;let n=0;for(let x=e[0];x<=e[1];x++)if(isOp(A,x,fy)&&!isDk(A,x,fy))n++;return n};while(t1>t0&&nd(t1)<3)t1--;t0=t1-(side?1:2)}AMK=amk(t0);
    for(let fy=t0;fy<=t1;fy++){const e=ROW[fy];if(!e)continue;const [L,R]=e,S=src(fy,t0,t1),arm=d===0&&fy<t1?armCols(A,fy,gc):[];
     for(let x=L;x<=R;x++){if(!isOp(A,x,fy)||isDk(A,x,fy)||arm.includes(x)||AMK.has(fy*32+x))continue;paint(fy,x,L,R,S)}}
    continue}
   let fr=y0+1,fb=-1;if(ext)for(let y=y0+1;y<=y1;y++){let n=0;for(let x=0;x<32;x++)if(SD[((Y+y)*W+X+x)*4+3]>20)n++;if(n>fb){fb=n;fr=y}}
   AMK=amk(y0+dy-ext+(kind==='b'&&/^skirt_/.test(id)&&y1-y0>5?2:0)-12);/* 치마(몸통 있는 동물): 윗단을 2줄 아래로 — 치마 줄들을 아래쪽으로 눌러 담음(허리띠는 유지) */const sk=kind==='b'&&/^skirt_/.test(id)&&y1-y0>5?2:0,sh=sk?1:0;/* 밑단도 1줄 짧게 */
   for(let ty=y0+dy-ext+sk;ty<=y1+dy-sh;ty++){if(ty<0||ty>43)continue;const y=sk?y0+Math.round((ty-dy-y0-sk)*(y1-y0)/(y1-y0-sk-sh)):ty-dy<y0?(ty===y0+dy-ext?y0:fr):ty-dy===y0&&ext?fr:ty-dy;const arm=d===0?armCols(A,ty-12,gc):[];
    const gf=ext&&ty<y0+dy+1||d===3&&kind==='b'&&/^bottom_/.test(id);/* 뒷모습 바지는 갈라진 틈을 메움 */let rl=99,rr=-1;if(gf)for(let x=0;x<32;x++)if(SD[((Y+y)*W+X+x)*4+3]>20){if(x<rl)rl=x;if(x>rr)rr=x}
    for(let x=0;x<32;x++){if(arm.includes(x)||AMK.has((ty-12)*32+x))continue;let sx=x<gc-h?x+h:x>=gc+h?x-h:x;if(gf&&sx>=rl&&sx<=rr&&!(SD[((Y+y)*W+X+sx)*4+3]>20))for(let k=1;k<32;k++){if(sx-k>=rl&&SD[((Y+y)*W+X+sx-k)*4+3]>20){sx-=k;break}if(sx+k<=rr&&SD[((Y+y)*W+X+sx+k)*4+3]>20){sx+=k;break}}put(sx,y,x,ty,X,Y)}
    if(gf){const oa=x=>OD[((Y+ty)*W+X+x)*4+3]>20;let l=-1,r=-1;for(let x=0;x<32;x++)if(oa(x)){if(l<0)l=x;r=x}for(let x=l+1;x<r;x++)if(!oa(x)){const a=((Y+ty)*W+X+x-1)*4,o=((Y+ty)*W+X+x)*4;for(let k=0;k<4;k++)OD[o+k]=OD[a+k]}}}}
  /* 옆모습 바지(12종 공통): 서 있는 칸 바지를 기준으로 폭을 고정 → 걷는 칸은 몸통(바지 바로 위)이 움직인 만큼만 옮겨 씀. 폭은 모든 칸에서 배·등이 안 삐져나오게 몸 폭을 다 덮는 만큼(양옆 최대 3칸) */
  if(false&&kind==='b'&&/^bottom_/.test(id)&&(an==='snake'||an==='dragon')&&C&&ok2(C)&&W>=160&&H>=176)for(const d of [0,1,2,3]){const Y=d*44,I0=frm(C,d,0),px=(x,y)=>((Y+y)*W+x)*4;
   let py0=99,py1=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(OD[px(x,y)+3]>20){py0=Math.min(py0,y);py1=Math.max(py1,y)}if(py1<0)continue;
   const SH=[[0,0]],WF=[I0];for(let col=1;col<5;col++){const Wd=frm(C,d,col);WF.push(Wd);let best=[0,0],bs=-1e9;const ya=Math.max(0,py0-12-8),yb=Math.max(0,py0-12);
    for(let dy=-3;dy<=3;dy++)for(let dx=-2;dx<=2;dx++){let sc=0;for(let y=ya;y<=yb;y++)for(let x=0;x<32;x++){const a1=isOp(I0,x,y),b1=isOp(Wd,x+dx,y+dy);if(a1===b1)sc++}sc-=Math.abs(dx)*3+Math.abs(dy);if(sc>bs){bs=sc;best=[dx,dy]}}SH.push(best)}
   /* 기준 바지: 줄마다 모든 칸(몸 움직임만큼 되돌린 위치)의 몸 앞끝~뒤끝(꼬리 빼고)을 다 덮는 폭으로 새로 그림. 서 있는 칸보다 양옆 2칸까지만 넓힘 */
   const P=new Uint8ClampedArray(32*44*4);const TWc=WF.map((F,c)=>{let w=31;const dy=SH[c][1];for(let fy=py0-12-4+dy;fy<py0-12+dy;fy++){if(fy<0)continue;let a2=99,b2=-1;for(let x=0;x<32;x++)if(isOp(F,x,fy)){if(x<a2)a2=x;if(x>b2)b2=x}if(b2-a2>=5)w=Math.min(w,b2-a2+1)}return w});
   const span=(c,y)=>{const [dx,dy]=SH[c],F=WF[c],fy=y-12+dy;let a2=99,b2=-1;for(let x=0;x<32;x++)if(isOp(F,x,fy)){if(x<a2)a2=x;if(x>b2)b2=x}if(b2<0)return null;if(d===1)b2=Math.min(b2,a2+TWc[c]);else if(d===2)a2=Math.max(a2,b2-TWc[c]);return [a2-dx,b2-dx]};
   /* 바지 전체 폭(줄마다 다르면 옆선이 들쭉날쭉) → 줄 전체에서 한 번 정하고, 줄마다 원래 바지 모양(허리·밑단 차이)만 살림 */
   const RW=[];let LG=99,RG=-1,MA=99,MB=-1;for(let y=py0;y<=py1;y++){let a1=99,b1=-1;for(let x=0;x<32;x++)if(OD[px(x,y)+3]>20){if(x<a1)a1=x;if(x>b1)b1=x}if(b1<0){RW.push(null);continue}
    const s0=span(0,y)||[a1,b1];let L=s0[0],R=s0[1];for(let c=1;c<5;c++){const q=span(c,y);if(q){L=Math.min(L,q[0]);R=Math.max(R,q[1])}}L=Math.max(L,s0[0]-2,0);R=Math.min(R,s0[1]+2,31);/* 뱀·용: 서 있는 칸 바지 폭에서 1칸까지만 */if(an==='snake'||an==='dragon'){L=Math.max(L,a1-1);R=Math.min(R,b1+1)}RW.push([a1,b1]);LG=Math.min(LG,L);RG=Math.max(RG,R);MA=Math.min(MA,a1);MB=Math.max(MB,b1)}
   for(let y=py0;y<=py1;y++){const rw=RW[y-py0];if(!rw)continue;const [a1,b1]=rw;const L=Math.min(31,LG+(a1-MA)),R=Math.max(0,RG-(MB-b1));if(R-L<2)continue;
    const n=b1-a1;for(let x=L;x<=R;x++){let sx=a1+Math.round((x-L)*n/(R-L));if(OD[px(sx,y)+3]<=20)for(let k=1;k<32;k++){if(sx-k>=a1&&OD[px(sx-k,y)+3]>20){sx-=k;break}if(sx+k<=b1&&OD[px(sx+k,y)+3]>20){sx+=k;break}}for(let k=0;k<4;k++)P[(y*32+x)*4+k]=OD[px(sx,y)+k]}}
   for(let c=0;c<5;c++){const X=c*32,[dx,dy]=SH[c];for(let y=0;y<44;y++)for(let x=0;x<32;x++){const o=((Y+y)*W+X+x)*4;OD[o]=OD[o+1]=OD[o+2]=OD[o+3]=0}
    for(let y=0;y<44;y++)for(let x=0;x<32;x++){const s0=(y*32+x)*4;if(P[s0+3]<=20)continue;const tx=x+dx,ty=y+dy;if(tx<0||tx>31||ty<0||ty>43)continue;const o=((Y+ty)*W+X+tx)*4;for(let k=0;k<4;k++)OD[o+k]=P[s0+k]}}}
  /* 치마 옆모습(몸통 동물): 치마 줄보다 몸이 넓어 살이 삐져나오면, 몸 테두리 바로 안쪽까지 치마를 넓혀 가림(꼬리는 테두리 밖이라 그대로) */
  if(kind==='b'&&/^skirt_/.test(id)&&C&&!({sheep:1,chicken:1,dragon:1,snake:1})[an])for(const d of [1,2])for(let col=0;col<5;col++){const gc0=16,D=col?cell(C.w,(col-1)*32,d*32):cell(C.i,[0,2,3,1][d]*32,0),X=col*32,Y=d*44;
   /* 꼬리 안 먹게: 치마 바로 위 몸통 줄(3줄)의 몸 폭 +2칸까지만 넓힘 */let yt=-1;for(let y=12;y<44&&yt<0;y++)for(let x=0;x<32;x++)if(OD[((Y+y)*W+X+x)*4+3]>20){yt=y;break}if(yt<0)continue;let cl=99,cr=-1;
   for(let fy=yt-15;fy<yt-12;fy++){if(fy<0)continue;let s0=-1;for(let k=0;k<6&&s0<0;k++){if(isOp(D,gc0-k,fy)&&!isDk(D,gc0-k,fy))s0=gc0-k;else if(isOp(D,gc0+k,fy)&&!isDk(D,gc0+k,fy))s0=gc0+k}if(s0<0)continue;let l=s0,r=s0;while(l>0&&isOp(D,l-1,fy)&&!isDk(D,l-1,fy))l--;while(r<31&&isOp(D,r+1,fy)&&!isDk(D,r+1,fy))r++;cl=Math.min(cl,l);cr=Math.max(cr,r)}if(cr<0){cl=0;cr=31}
   for(let y=12;y<44;y++){const fy=y-12,oa=x=>OD[((Y+y)*W+X+x)*4+3]>20;let sl=-1,sr=-1;for(let x=0;x<32;x++)if(oa(x)){if(sl<0)sl=x;sr=x}if(sl<0||sr-sl<4)continue;
    const c0=(sl+sr)>>1;if(!isOp(D,c0,fy))continue;/* 몸 안쪽 가는 선(팔·다리 금)은 넘고, 테두리(바깥이 비었거나 꼬리 테두리와 겹친 곳)에서 멈춤 */const walk=st=>{let x=c0,last=c0;for(;;){const n=x+st;if(n<0||n>31||!isOp(D,n,fy))break;if(isDk(D,n,fy)){const m=n+st;if(m<0||m>31||!isOp(D,m,fy)||isDk(D,m,fy))break}else last=n;x=n}return last};const bl=Math.max(walk(-1),cl-2),br=Math.min(walk(1),cr+2);
    const cp=(fx,tx)=>{const a=((Y+y)*W+X+fx)*4,o=((Y+y)*W+X+tx)*4;for(let k=0;k<4;k++)OD[o+k]=OD[a+k]};
    const ok=x=>isOp(D,x,fy);for(let x=sl-1;x>=Math.min(bl,cl-1)&&x>=0;x--){if(x<bl&&(!ok(x)||isDk(D,x,fy)&&!isOp(D,x-1,fy)))break;cp(x+1,x);cp(sl+1,x+1)}for(let x=sr+1;x<=Math.max(br,cr+1)&&x<32;x++){if(x>br&&(!ok(x)||isDk(D,x,fy)&&!isOp(D,x+1,fy)))break;cp(x-1,x);cp(sr-1,x-1)}}}
  q.putImageData(O,0,0);if(HB>=8)for(let cy=0;cy*44<H;cy++)for(let cx=0;cx*32<W;cx++)fitCell(q,cx*32,cy*44,false,0);/* 탈: 가로로 눌러 줄이지 않음(양·뱀·닭·용 탈이 좁아지던 원인) */cv.complete=true;cv.naturalWidth=W;cv.naturalHeight=H;cv.__wd=1;cv.__fx=1;cv.__nw=1;cv.src=src;if(HB>=8){cv.__er=ER;cv.__hby=HBY}r.S[ck]=cv;return cv}
 const botFor=(id,an,C)=>conform(id,an,C,'b'),topFor=(id,an,C)=>conform(id,an,C,'t');
 let TOPK=null;const isTop=k=>{if(!TOPK&&window.__CAT){TOPK=new Set(window.__CAT.filter(c=>c.eq==='top').map(c=>c.wid))}return TOPK&&TOPK.has(k)};
 window.__botFor=botFor;window.__topFor=topFor;
 /* 상의를 입으면 하의는 상의 밑으로: 칸마다 상의 아랫단(열마다 가장 아래 줄)보다 위에 있는 하의 픽셀은 지움(옆쪽은 가까운 상의 열 기준) */
 const BM=new WeakMap();
 window.__botMask=(b,t,col,row,off)=>{if(!b||!t||!(t.naturalWidth||t.width)||t.complete===false)return null;let m1=BM.get(b);if(!m1){m1=new WeakMap();BM.set(b,m1)}let m2=m1.get(t);if(!m2){m2={};m1.set(t,m2)}const k=col+','+row+','+(off|0);if(m2[k])return m2[k];
  const c=document.createElement('canvas');c.width=32;c.height=44;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(t,col*32,row*44,32,44,0,off|0,32,44);const T=q.getImageData(0,0,32,44).data;
  const cm=[];for(let x=0;x<32;x++){cm[x]=-1;for(let y=43;y>=0;y--)if(T[(y*32+x)*4+3]>40){cm[x]=y;break}}if(cm.every(v=>v<0)){q.clearRect(0,0,32,44);q.drawImage(b,col*32,row*44,32,44,0,0,32,44);return m2[k]=c}
  for(let x=0;x<32;x++)if(cm[x]<0){let best=-1,bd=99;for(let z=0;z<32;z++)if(cm[z]>=0&&Math.abs(z-x)<bd){bd=Math.abs(z-x);best=cm[z]}cm[x]=best}
  q.clearRect(0,0,32,44);q.drawImage(b,col*32,row*44,32,44,0,0,32,44);for(let x=0;x<32;x++)if(cm[x]>=0)q.clearRect(x,0,1,cm[x]+1);{const B=q.getImageData(0,0,32,44),D=B.data;for(let x=0;x<32;x++){let n=0;for(let y=0;y<44;y++)if(D[(y*32+x)*4+3]>20)n++;if(n<=1)for(let y=0;y<44;y++)D[(y*32+x)*4+3]=0}q.putImageData(B,0,0)}return m2[k]=c};
 /* 인형탈: 탈 밖으로 나오는 몸 그림(원래 귀 등)을 지운 몸 그림 */window.__bodyFor=(C,topId,an)=>{if(!C||!topId||!/^top_[a-z]+suit$/.test(topId))return C;const R0=C.__raw||C;{const _b=window.__BK&&window.__BK.body(an||(window.svChar&&window.svChar().animal)||'rabbit',C,'b|'+topId,true);if(_b)return _b}const li=topFor(topId,an||(window.svChar&&window.svChar().animal)||'rabbit',R0);if(!li||!li.__er)return R0;const K=li.__bdy||(li.__bdy=new WeakMap());let b=K.get(R0.i);if(b)return b;if(!ok(R0))return R0;
  const mk=(im,f)=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const q=c.getContext('2d');q.drawImage(im,0,0);const D=q.getImageData(0,0,c.width,c.height);f(D.data,c.width);q.putImageData(D,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;return c};
  const cut=col=>(Dt,w)=>{for(const k in li.__er){const [d,cl]=k.split(',').map(Number);if(col?cl===0:cl!==0)continue;const X=cl===0?[0,2,3,1][d]*32:(cl-1)*32,Y0=cl===0?0:d*32;for(const p of li.__er[k]){const i=((Y0+(p>>5))*w+X+(p&31))*4;Dt[i+3]=0}}
   /* 걸을 때 귀가 탈 밖으로: 실제 탈 그림이 없는 칸의 머리 쪽 몸 픽셀은 모두 지움 */try{const LD=li.__ld||(li.__ld=(()=>{const c=document.createElement('canvas');c.width=160;c.height=176;const g=c.getContext('2d');g.drawImage(li,0,0);return g.getImageData(0,0,160,176).data})());
    for(let d=0;d<4;d++)for(let cl=0;cl<5;cl++){if(col?cl!==0:cl===0)continue;const Bh=li.__hby&&li.__hby[d+','+cl];if(Bh==null)continue;const X=cl===0?[0,2,3,1][d]*32:(cl-1)*32,Y0=cl===0?0:d*32;
     const la=(x,y)=>LD[((d*44+y+12)*160+cl*32+x)*4+3]>40,ct=[],cb=[];for(let x=0;x<32;x++){ct[x]=99;cb[x]=-1;for(let y=-12;y<32;y++)if(la(x,y)){ct[x]=Math.min(ct[x],y);cb[x]=y}}
     for(let y=0;y<Bh&&y<32;y++){let l=99,r=-1;for(let x=0;x<32;x++)if(la(x,y)){l=Math.min(l,x);r=x}/* 가로·세로 모두 탈 바깥일 때만 — 얼굴 구멍은 그대로 */for(let x=0;x<32;x++){if(x>=l&&x<=r||y>=ct[x]&&y<=cb[x])continue;const i=((Y0+y)*w+X+x)*4;Dt[i+3]=0}}}}catch(e){}};
  const an2=an||(window.svChar&&window.svChar().animal)||'rabbit';
  /* 탈 안에서 보이는 말 갈기·닭 벼슬은 털색으로 덮음 */const RC={horse:{m:['156,98,73','181,122,90','135,83,64'],to:[232,176,120],h:21},chicken:{m:['242,82,74','204,58,60'],to:[255,248,236],h:12}}[an2];
  const hide=f=>RC?(Dt,w)=>{f(Dt,w);const H=Dt.length/4/w,M=new Uint8Array(w*H);for(let y=0;y<H;y++){if(y%32>=RC.h)continue;for(let x=0;x<w;x++){const i=(y*w+x)*4;if(Dt[i+3]>40&&RC.m.includes(Dt[i]+','+Dt[i+1]+','+Dt[i+2])){M[y*w+x]=1;Dt[i]=RC.to[0];Dt[i+1]=RC.to[1];Dt[i+2]=RC.to[2]}}}
   const op=(x,y)=>x>=0&&y>=0&&x<w&&y<H&&Dt[(y*w+x)*4+3]>40;for(let y=0;y<H;y++){if(y%32>=RC.h)continue;for(let x=0;x<w;x++){const i=(y*w+x)*4;if(M[y*w+x]||Dt[i+3]<40||Dt[i]+Dt[i+1]+Dt[i+2]>300)continue;let nb=0;for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]])if(y+c>=0&&y+c<H&&M[(y+c)*w+x+a])nb=1;
    if(nb&&op(x-1,y)&&op(x+1,y)&&op(x,y-1)&&op(x,y+1)&&(x%32)>0&&(x%32)<31&&(y%32)>0){Dt[i]=RC.to[0];Dt[i+1]=RC.to[1];Dt[i+2]=RC.to[2]}}}}:f;
  b=Object.assign({},R0,{i:mk(R0.i,hide(cut(1))),w:mk(R0.w,hide(cut(0))),__raw:R0});K.set(R0.i,b);return b};
 /* ---------- 모자: 동물별 자리 맞춤(위아래·좌우·해적모자 폭 줄임) + 인형탈 모자는 인형탈 옷의 머리 부분 그대로 ---------- */
 const HSRC={},HOOD={head_bearhood:'top_bearsuit',head_bunnyhood:'top_bunnysuit',head_chickhood:'top_chicksuit',head_melonhood:'top_melonsuit',head_chestnuthood:'top_chestnutsuit',head_snowhood:'top_snowsuit'};['mouse','ox','tiger','rabbit','dragon','snake','horse','sheep','monkey','rooster','dog','pig'].forEach(k=>{HOOD['hood_'+k]='top_z'+k+'suit'});
 /* [dx,dy,폭줄임] — dy<0이면 위로 */
 const HADJ={head_ikseon:{sheep:[0,-2]},head_feather:{sheep:[0,-2],chicken:[0,-2]},head_binyeo:{sheep:[0,-2],snake:[0,-2],chicken:[0,-2]},head_jeonmo:{sheep:[0,-2]},head_nubi:{sheep:[0,-2],chicken:[0,-2]},
  head_fur:{all:[0,2]},head_gwanmo:{chicken:[0,-2]},head_satgat:{monkey:[0,-1],dog:[0,-1],snake:[0,-1],sheep:[0,-5],chicken:[0,-1]},
  head_pirate:{all:[0,1,1],sheep:[0,-2]},head_nightcap:{horse:[-1,-2],monkey:[-1,-2],dog:[-1,-2],snake:[-1,-2],sheep:[0,-3],chicken:[0,-1]},
  head_crown:{sheep:[0,-3],snake:[0,-1]},head_hwangjini:{sheep:[0,-3]},face_eyepatch:{mouse:[0,2]}};
 /* 모자 쓰면 가려지는 몸 부분: 닭 벼슬, 소 뿔 */
 const HHIDE={chicken:/^head_(binyeo|tanggeon|satgat|nightcap|hwangjini|gat|bokgeon|joba|ikseon|gachae|yeoja_gachae|jeonmo|nubi|fur|hogeon|gwanmo|pirate)$/,cow:/^head_hwangjini$/};
 /* 옆모습(왼·오른쪽) 동물별 보정: 양은 털이 높아 위로, 쥐는 큰 귀를 피해 얼굴 쪽으로 */
 const HSIDE={sheep:[0,-4],mouse:[-2,0]};
 /* 옆모습 모자별: 얼굴 쪽으로(왼쪽 볼 땐 왼쪽, 오른쪽 볼 땐 오른쪽) 옮겨 귀가 덜 가려지게 */
 const HSIDEI={pig:{head_ikseon:-2,head_feather:-2,head_gat:-2,head_bokgeon:-2,head_joba:-2,head_binyeo:-2,head_tanggeon:-2},rabbit:{head_feather:-2,head_bokgeon:-2,head_joba:-2,head_gat:-2},
  chicken:{head_maedeup:-2},dragon:{head_binyeo:-2,head_feather:-2,head_gat:-2,head_bokgeon:-2},cow:{head_fur:-2,head_tanggeon:-2,head_gwanmo:-2},
  dog:{head_binyeo:[0,-1]},monkey:{head_binyeo:[0,-2],head_fur:[-2,-1]}};
 /* 크기 조절 [배율, 's'=옆만 / 'a'=모든 방향] — 아래 가운데 기준 */
 const HSCALE={chicken:{head_binyeo:[1.3,'a'],head_tanggeon:[1.3,'a'],head_maedeup:[.85,'s']},
  dragon:{head_binyeo:[.85,'s'],head_feather:[.85,'s'],head_gat:[.85,'s'],head_bokgeon:[.85,'s']},dog:{head_binyeo:[.85,'s']},
  pig:{head_joba:[.85,'s'],head_binyeo:[.85,'s'],head_tanggeon:[.85,'s']},cow:{head_fur:[.85,'s'],head_tanggeon:[.85,'s'],head_gwanmo:[.85,'s']},
  monkey:{head_binyeo:[.85,'s'],head_fur:[.85,'s']},horse:{head_nubi:[1.3,'s'],head_hwangjini:[1.2,'s']},
  rabbit:{head_fur:[1.25,'s'],head_nubi:[1.3,'s'],head_jeonmo:[1.25,'s'],head_gat:[.8,'s'],head_bokgeon:[.8,'s'],head_joba:[.8,'s'],head_ikseon:[.8,'s'],head_feather:[.8,'s'],head_binyeo:[.8,'s']}};
 /* 옆모습이 정면보다 작게 그려진 모자는 정면 그림을 옆에도 씀(오른쪽은 좌우 뒤집기) */
 const HFRONT=/^head_(satgat|pirate|nightcap|hwangjini)$/;
 window.__hoodSuit=k=>HOOD[k]||null;
 const HC=new Map();
 const headFor=(k,an,C)=>{{const _b=window.__BK&&window.__BK.get(an,'H|'+k,C);if(_b)return _b}if(/^(face_blush|band)_/.test(k))return accFor(k,an,C);if(/^hair_perm/.test(k))return buddhaFor(k,an,C);if(/^hair_gachae/.test(k))return hairFor(k,an,C);if(/^waist_/.test(k))return waistFor(k,an,C);if(/^hand_/.test(k))return handFor(k,an,C);C=C&&C.__raw||C;if(!C)return null;let m=HC.get(C.i);if(!m){m={};HC.set(C.i,m)}const ck=k+'|'+an;
  if(HOOD[k]){const t=topFor(HOOD[k],an,C);if(!t||!t.__hby)return null;if(m[ck]&&m[ck].__src===t)return m[ck];
   const c=document.createElement('canvas');c.width=160;c.height=176;const q=c.getContext('2d');for(let d=0;d<4;d++)for(let col=0;col<5;col++){const B=t.__hby[d+','+col];if(B==null)continue;const X=col*32,Y=d*44,h=Math.min(44,B+13);q.drawImage(t,X,Y,32,h,X,Y,32,h)}
   c.complete=true;c.naturalWidth=160;c.naturalHeight=176;c.__fx=1;c.__nw=t.__nw;/* 탈은 이미 동물 걷기에 맞춰 그린 옷에서 잘라 옴 → 또 옮기면 들썩임 */c.__src=t;return m[ck]=c}
  const b=HSRC[k];if(!b)return null;const A=HADJ[k]||{},v0=A[an]||(an!=='sheep'||!A.sheep?A.all:null)||[0,0,0],sd=HSIDE[an];
  const iv=(HSIDEI[an]||{})[k]||0,ix=typeof iv==='number'?iv:iv[0],iy=typeof iv==='number'?0:iv[1],sc=(HSCALE[an]||{})[k];
  const V=d=>{if(d!==1&&d!==2)return v0;const dx=(sd?sd[0]:0)+ix,dy=(!sd?v0[1]:an==='sheep'?Math.min(v0[1],sd[1]):v0[1]+sd[1])+iy;return [d===2?-dx:dx,dy,v0[2]]};
  const SC=d=>sc&&(sc[1]==='a'||d===1||d===2)?sc[0]:1;
  if(!v0[0]&&!v0[1]&&!v0[2]&&!sd&&!ix&&!iy&&!sc)return b;if(m[ck]&&m[ck].__src===b)return m[ck];
  const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const q=c.getContext('2d');
  for(let d=0;d*44<c.height;d++)for(let col=0;col*32<c.width;col++){const [dx,dy,tr]=V(d);const X=col*32,Y=d*44;q.save();q.beginPath();q.rect(X,Y,32,44);q.clip();
   const f=SC(d);if(f!==1){const T=document.createElement('canvas');T.width=32;T.height=44;const tq=T.getContext('2d');tq.drawImage(b,X,Y,32,44,0,0,32,44);const TD=tq.getImageData(0,0,32,44).data;let x0=99,x1=-1,y0=99,y1=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(TD[(y*32+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    if(x1>=0){const w=x1-x0+1,h=y1-y0+1,W2=Math.round(w*f),H2=Math.round(h*f),cx=(x0+x1+1)/2;q.imageSmoothingEnabled=false;q.drawImage(T,x0,y0,w,h,Math.round(X+cx-W2/2+dx),Y+y1+1-H2+dy,W2,H2)}q.restore();continue}
   if(tr){q.drawImage(b,X,Y,16,44,X+dx+1,Y+dy,16,44);q.drawImage(b,X+16,Y,16,44,X+16+dx-1,Y+dy,16,44)}else q.drawImage(b,X,Y,32,44,X+dx,Y+dy,32,44);q.restore()}
  c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;c.__fx=1;c.__src=b;return m[ck]=c};
 /* ---------- 얼굴(볼터치)·머리띠: 동물별 자리 맞춤 ---------- */
 const BLC=['255,175,182','255,176,182','255,143,163','255,179,188','255,169,176','255,159,152'];
 const cellPx=(im,X,Y)=>{const c=document.createElement('canvas');c.width=32;c.height=32;const g=c.getContext('2d');g.drawImage(im,X,Y,32,32,0,0,32,32);return g.getImageData(0,0,32,32).data};
 const eyeRow=D=>{for(let y=6;y<28;y++)for(let x=3;x<29;x++){const i=(y*32+x)*4;if(D[i+3]>40&&D[i]===53&&D[i+1]===34&&D[i+2]===42)return y}return -1};
 const blushPx=D=>{const e=eyeRow(D);if(e<0)return [];const r=[];for(let y=Math.max(0,e-1);y<=Math.min(31,e+7);y++)for(let x=0;x<32;x++){const i=(y*32+x)*4;if(D[i+3]>40&&BLC.includes(D[i]+','+D[i+1]+','+D[i+2]))r.push([x,y])}return r};
 const cen=a=>a.length?[a.reduce((s,p)=>s+p[0],0)/a.length,a.reduce((s,p)=>s+p[1],0)/a.length]:null;
 /* 볼터치 아이템 쓰면 원래 볼터치 지움 */
 const FM=new WeakMap();window.__faceHide=(C,id,an)=>{if(!C||!id||!/^face_blush_/.test(id)||!ok(C))return C;{const _b=window.__BK&&window.__BK.body(an,C,'f|'+id);if(_b)return _b}let m=FM.get(C.i);if(m)return m;
  const mk=(im,cells)=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const q=c.getContext('2d');q.drawImage(im,0,0);
   for(const [X,Y] of cells){if(X+32>c.width||Y+32>c.height)continue;const ID=q.getImageData(X,Y,32,32),D=ID.data;const bp=blushPx(D);const S=new Set(bp.map(p=>p[1]*32+p[0]));
    for(let it=0;it<6&&S.size;it++)for(const k of [...S]){const x=k%32,y=k/32|0,cnt={};for(const [a,b2] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const xx=x+a,yy=y+b2;if(xx<0||yy<0||xx>31||yy>31||S.has(yy*32+xx))continue;const i=(yy*32+xx)*4;if(D[i+3]<40)continue;const l=D[i]+D[i+1]+D[i+2];if(l<400)continue;const kk=D[i]+','+D[i+1]+','+D[i+2];cnt[kk]=(cnt[kk]||0)+1}
     const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(!best)continue;const [r,g,b3]=best[0].split(',').map(Number),i=(y*32+x)*4;D[i]=r;D[i+1]=g;D[i+2]=b3;S.delete(k)}
    q.putImageData(ID,X,Y)}c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;return c};
  const ci=[0,1,2,3].map(d=>[d*32,0]),cw=[];for(let d=0;d<4;d++)for(let k=0;k<4;k++)cw.push([k*32,d*32]);
  m=Object.assign({},C,{i:mk(C.i,ci),w:mk(C.w,cw),__raw:C.__raw||C});FM.set(C.i,m);return m};
 /* 머리띠 동물별 높이(dy<0 위로) [모든 방향] */
 const BDY={band_plain:{horse:-3,sheep:-3,chicken:-3,dragon:-2,snake:-2},band_trad:{horse:-3,sheep:-3,chicken:-3,dragon:-2,snake:-2},band_dragon:{horse:-3,sheep:-3,chicken:-3,dragon:-2,snake:-2},
  band_bunny:{sheep:-2},band_cat:{sheep:-2},band_puppy:{sheep:-2},band_fox:{sheep:-2},band_panda:{sheep:-2}};
 const BSIDE={sheep:-3};/* 동물 귀 머리띠 옆모습 추가 높이 */
 const EARB=/^band_(bear|bunny|cat|puppy|fox|panda)$/;
 const AC=new Map();
 const accFor=(k,an,C)=>{C=C&&C.__raw||C;const b=HSRC[k];if(!b||!C||!ok(C))return null;let m=AC.get(C.i);if(!m){m={};AC.set(C.i,m)}const ck=k+'|'+an;if(m[ck]&&m[ck].__src===b)return m[ck];
  const W=b.width,H=b.height,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');q.imageSmoothingEnabled=false;
  const src=document.createElement('canvas');src.width=W;src.height=H;const sq=src.getContext('2d');sq.drawImage(b,0,0);const SD=sq.getImageData(0,0,W,H);
  const P=(x,y)=>(y*W+x)*4;
  if(/^face_blush_/.test(k)){
   for(let d=0;d<4;d++){const bd=cellPx(C.i,[0,2,3,1][d]*32,0),bp=blushPx(bd);
    /* 아이템 볼 위치(0번 칸 기준) */const ip=[];for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(SD.data[P(x,d*44+y)+3]>20)ip.push([x,y-12]);if(!ip.length)continue;
    const fdy=window.__faceDY||0;let sh=[[0,fdy],[0,fdy]];
    if(bp.length){if(d===0){const bl=cen(bp.filter(p=>p[0]<16)),br=cen(bp.filter(p=>p[0]>=16)),il=cen(ip.filter(p=>p[0]<16)),ir=cen(ip.filter(p=>p[0]>=16));
      if(bl&&il)sh[0]=[Math.round(bl[0]-il[0]),Math.round(bl[1]-il[1])];if(br&&ir)sh[1]=[Math.round(br[0]-ir[0]),Math.round(br[1]-ir[1])];if(!bl&&br)sh[0]=[-sh[1][0],sh[1][1]];if(!br&&bl)sh[1]=[-sh[0][0],sh[0][1]]}
     else{const bc=cen(bp),ic=cen(ip);const v=[Math.round(bc[0]-ic[0]),Math.round(bc[1]-ic[1])];sh=[v,v]}}
    for(let col=0;col*32<W;col++){const X=col*32,Y=d*44;q.save();q.beginPath();q.rect(X,Y,32,44);q.clip();q.drawImage(src,X,Y,16,44,X+sh[0][0],Y+sh[0][1],16,44);q.drawImage(src,X+16,Y,16,44,X+16+sh[1][0],Y+sh[1][1],16,44);q.restore()}}
   c.__fdy=1}
  else{const dy0=(BDY[k]||{})[an]||0;
   for(let d=0;d<4;d++){let dy=dy0+((d===1||d===2)&&EARB.test(k)?(BSIDE[an]||0):0);
    /* 띠 3종 뒷모습: 정면 그림으로(높이·길이 같게) */const sd=/^band_(plain|trad|dragon)$/.test(k)&&d===3?0:d;
    for(let col=0;col*32<W;col++){const X=col*32,Y=d*44;q.save();q.beginPath();q.rect(X,Y,32,44);q.clip();q.drawImage(src,X,sd*44,32,44,X,Y+dy,32,44);q.restore()}}
   const O=q.getImageData(0,0,W,H),D=O.data;
   /* 토끼 귀: 한 칸 짧게, 한 칸 통통하게 */
   if(k==='band_bunny')for(let d=0;d<4;d++)for(let col=0;col*32<W;col++){const X=col*32,Y=d*44,cp=new Uint8ClampedArray(D);const g=(x,y)=>{const i=((Y+y)*W+X+x)*4;return [cp[i],cp[i+1],cp[i+2],cp[i+3]]},st=(x,y,v)=>{if(x<0||x>31||y<0||y>43)return;const i=((Y+y)*W+X+x)*4;D[i]=v[0];D[i+1]=v[1];D[i+2]=v[2];D[i+3]=v[3]};
    let R=-1;for(let y=0;y<44&&R<0;y++)for(let x=0;x<32;x++){const v=g(x,y);if(v[3]>20&&v[0]===127&&v[1]===91){R=y;break}}if(R<0)continue;let top=-1;for(let y=0;y<R&&top<0;y++)for(let x=0;x<32;x++)if(g(x,y)[3]>20){top=y;break}if(top<0)continue;
    /* 짧게: 맨 윗줄부터 R-2까지 한 칸 아래로 */for(let y=R-1;y>top;y--)for(let x=0;x<32;x++)st(x,y,g(x,y-1));for(let x=0;x<32;x++)st(x,top,[0,0,0,0]);
    /* 통통하게: 귀 칸(R-1 줄 기준) 바깥쪽으로 한 칸 */const cp2=new Uint8ClampedArray(D);const g2=(x,y)=>{const i=((Y+y)*W+X+x)*4;return [cp2[i],cp2[i+1],cp2[i+2],cp2[i+3]]};
    const runs=[];{let s0=-1;for(let x=0;x<=32;x++){const o=x<32&&g2(x,R-1)[3]>20;if(o&&s0<0)s0=x;if(!o&&s0>=0){runs.push([s0,x-1]);s0=-1}}}
    for(const [a,z] of runs){if(z-a<3)continue;const cx=(a+z)/2,left=cx<16||runs.length===1&&d!==2;for(let y=top;y<=R+1;y++){if(left){for(let x=a-1;x<=Math.floor(cx);x++)st(x,y,g2(x+1,y))}else{for(let x=z+1;x>=Math.ceil(cx);x--)st(x,y,g2(x-1,y))}}}
    /* 정면·뒤: 두 귀를 안쪽으로 2칸씩 붙임 */if(d===0||d===3){const cp3=new Uint8ClampedArray(D);const g3=(x,y)=>{const i=((Y+y)*W+X+x)*4;return [cp3[i],cp3[i+1],cp3[i+2],cp3[i+3]]};
     for(const [a,z] of runs){if(z-a<3)continue;const lf=(a+z)/2<16,sh=lf?2:-2,a2=lf?a-1:a,z2=lf?z:z+1;for(let y=top;y<=R+1;y++){for(let x=a2;x<=z2;x++)st(x,y,[0,0,0,0]);for(let x=a2;x<=z2;x++){const v=g3(x,y);if(v[3]>20)st(x+sh,y,v)}}
      /* 비운 자리 아래 줄(띠)은 띠 색으로 메움 */for(let y=R;y<=R+1;y++)for(let x=a2;x<=z2;x++){const i=((Y+y)*W+X+x)*4;if(D[i+3]<20){const v=g3(x,y+1);if(v[3]>20&&y+1>R+1)st(x,y,v)}}}}}
   /* 귀 머리띠 옆모습: 머리 앞뒤로 길게 걸친 띠를 귀 자리만 남김 */
   if(EARB.test(k))for(const d of [1,2])for(let col=0;col*32<W;col++){const X=col*32,Y=d*44,A=(x,y)=>D[((Y+y)*W+X+x)*4+3]>20,K=(x,y)=>{const i=((Y+y)*W+X+x)*4;return D[i]+','+D[i+1]+','+D[i+2]};
    let R=-1,best=0;for(let y=0;y<44;y++){let n=0;for(let x=0;x<32;x++)if(A(x,y))n++;if(n>best){best=n;R=y}}if(R<0)continue;const arc=new Set();for(let y=R-2;y<=R;y++)for(let x=13;x<=18;x++)if(y>=0&&A(x,y))arc.add(K(x,y));
    let eL=99,eR=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(A(x,y)&&!arc.has(K(x,y))){eL=Math.min(eL,x);eR=Math.max(eR,x)}if(eR<0)continue;
    for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(A(x,y)&&arc.has(K(x,y))&&(x<eL-1||x>eR+1))D[((Y+y)*W+X+x)*4+3]=0
    /* 머리 가운데로 */{let a=99,z=-1,yb=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(A(x,y)){a=Math.min(a,x);z=Math.max(z,x);yb=Math.max(yb,y)}const bd=cellPx(C.i,[0,2,3,1][d]*32,0),by=Math.min(31,Math.max(0,yb-12+1));let L=99,Rr=-1;for(let x=0;x<32;x++)if(bd[(by*32+x)*4+3]>40){L=Math.min(L,x);Rr=Math.max(Rr,x)}
     if(Rr>=0&&z>=0){const sh=Math.round((L+Rr)/2-(a+z)/2);if(sh){const cp=new Uint8ClampedArray(D);for(let y=0;y<44;y++)for(let x=0;x<32;x++)D[((Y+y)*W+X+x)*4+3]=0;for(let y=0;y<44;y++)for(let x=0;x<32;x++){const xx=x+sh;if(xx<0||xx>31)continue;const i=((Y+y)*W+X+x)*4,t=((Y+y)*W+X+xx)*4;if(cp[i+3]>20)for(let j=0;j<4;j++)D[t+j]=cp[i+j]}}}}}
   q.putImageData(O,0,0);
   /* 양: 띠 3종 옆모습은 몸 끝까지 길게 */
   if(an==='sheep'&&/^band_(plain|trad|dragon)$/.test(k)){const O2=q.getImageData(0,0,W,H),E=O2.data;for(const d of [1,2]){const bd=cellPx(C.i,[0,2,3,1][d]*32,0);for(let col=0;col*32<W;col++){const X=col*32,Y=d*44;
    for(let y=0;y<44;y++){let a=99,z=-1;for(let x=0;x<32;x++)if(E[((Y+y)*W+X+x)*4+3]>20){a=Math.min(a,x);z=Math.max(z,x)}if(z<0)continue;const by=y-12;if(by<0||by>31)continue;let L=99,Rr=-1;for(let x=0;x<32;x++)if(bd[(by*32+x)*4+3]>40){L=Math.min(L,x);Rr=Math.max(Rr,x)}if(Rr<0)continue;
     const per=4;for(let x=a-1;x>L;x--){const s2=((Y+y)*W+X+x+per)*4,t=((Y+y)*W+X+x)*4;for(let j=0;j<4;j++)E[t+j]=E[s2+j]}for(let x=z+1;x<Rr;x++){const s2=((Y+y)*W+X+x-per)*4,t=((Y+y)*W+X+x)*4;for(let j=0;j<4;j++)E[t+j]=E[s2+j]}}}}q.putImageData(O2,0,0)}}
  c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__src=b;return m[ck]=c};

 /* 뽀글 머리·가채: 인형탈과 같은 둥근 틀(뱀 탈 모양)에 곱슬 무늬를 채워 얼굴을 둘러쌈. 노리개·향낭·말방울: 작게 다시 그려 동물마다 바지 윗선에 매닮 */
 const HRC=new Map(),MOMH=['..............aaa..............', '............aabbbca............', '...........acbbbbbaa...........', '.......aaaaabbbbbddaaaca.......', '......abcbbbbbbbdddbbbbba......', '.....abbbbbbbbbcddbbcbbdda.....', '.....abbbbdbbbddddbbbbddda.....', '....aabbbdbbbbddbbbbdddddac....', '..aabbbbddbddbddbddbddbdbbbaa..', '..abbbbbdbddbddbddbddbdbbbbda..', '.abbbbbbbddbddbddbddbddbbdddda.', '.abbbbbbdddddddadddddbbbddddda.', '.abbbbbddddadaa.aadabbbdddddda.', '..addbdddda.a.....a.abdddddda..', '.abbbddddda.........adddddbbba.', 'abbbddadaa...........aadabbbdda', 'abbdddaa...............aabbddda', 'abdddda.................abdddda', '.addda...................addda.', '..aaa.....................aaa..'];/* 돼지 엄마(전 장면) 뽀글 머리 그대로: 옆은 눈 밑까지, 가운데 앞머리는 눈 위까지 */
 const HAIRP={hair_perm_brown:{a:[70,44,40],b:[150,98,72],c:[196,140,104],d:[116,72,56]},hair_perm_black:{a:[22,16,24],b:[62,52,62],c:[112,100,116],d:[40,32,42]},hair_gachae:{a:[16,12,20],b:[52,44,60],c:[96,86,112],d:[32,26,40],g:1},hair_gachae_flower:{a:[16,12,20],b:[52,44,60],c:[96,86,112],d:[32,26,40],g:2}};
 const hairFor=(k,an,C)=>{const HP=HAIRP[k];C=C&&C.__raw||C;if(!HP||!C||!ok(C))return null;let m=HRC.get(C.i);if(!m){m={};HRC.set(C.i,m)}if(m[k])return m[k];
  const W=160,H=176,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const O=q.createImageData(W,H),OD=O.data;const MW=MOMH[0].length,MH=MOMH.length;
  for(let d=0;d<4;d++)for(let col=0;col<5;col++){const D=col?cellPx(C.w,(col-1)*32,d*32):cellPx(C.i,[0,2,3,1][d]*32,0),X=col*32,Y=d*44;
   const op=(x,y)=>x>=0&&x<32&&y>=0&&y<32&&D[(y*32+x)*4+3]>40;let ey=d===3?-1:eyeRow(D);
   if(ey<0){/* 뒷모습 등 눈이 없으면 같은 방향 앞모습 눈 높이 */const D0=col?cellPx(C.w,(col-1)*32,0):cellPx(C.i,0,0);ey=eyeRow(D0);if(ey<0)ey=14}
   let L=99,R=-1;for(let x=0;x<32;x++)if(op(x,ey)){L=Math.min(L,x);R=Math.max(R,x)}if(R<0)continue;
   const gx=HP.g?2:0,x0=L-1-gx,x1=R+1+gx,tw=x1-x0+1,th=Math.max(12,Math.round(MH*tw/MW))+(HP.g?1:0),yb=ey+1+12,yt=yb-th+1,sd=d===1||d===2;
   const G=new Array(44*32).fill('.');
   for(let y=yt;y<=yb;y++)for(let x=x0;x<=x1;x++){if(y<0||y>43||x<0||x>31)continue;const v=(y-yt)/th,u=(x-x0)/tw;let sy=Math.min(MH-1,Math.floor(v*MH)),sx;
     sx=Math.min(MW-1,Math.floor(u*MW));
     G[y*32+x]=MOMH[sy][sx]}
   if(sd){/* 옆: 얼굴 쪽은 눈 위에서 끊기게(앞머리), 뒤쪽은 눈 밑까지 */const fs=d===1?-1:1;for(let x=x0;x<=x1;x++){const f=fs<0?(x1-x)/tw:(x-x0)/tw;/* 0=뒤, 1=얼굴 쪽 */if(f<.45)continue;const cut=Math.round(yb-(f<.6?3:5));for(let y=cut+1;y<=yb;y++)if(y>=0&&y<44)G[y*32+x]='.';if(cut>=0&&cut<44&&G[cut*32+x]!=='.')G[cut*32+x]='a'}
     for(let x=x0;x<=x1;x++)for(let y=yt;y<=yb;y++){if(y<1||y>42||G[y*32+x]==='.'||G[y*32+x]==='a')continue;if(G[(y+1)*32+x]==='.')G[y*32+x]='a'}}
   if(d===3){/* 뒤: 아래까지 꽉 채움 */for(let x=x0;x<=x1;x++){let last=-1;for(let y=yt;y<=yb;y++)if(y>=0&&y<44&&G[y*32+x]!=='.')last=y;let top=-1;for(let y=yt;y<=yb;y++)if(y>=0&&G[y*32+x]!=='.'){top=y;break}if(top<0)continue;for(let y=Math.max(last,top+1);y<=yb;y++){if(y<0||y>43)continue;const up=G[(y-6)*32+x];G[y*32+x]=up==='a'||up==='.'?'d':up}}
     for(let x=x0;x<=x1;x++){if(G[yb*32+x]!=='.')G[yb*32+x]='a';if(G[yb*32+x-32]==='a'&&x>x0+1&&x<x1-1)G[yb*32+x-32]='d'}}
{/* 질감: 부처님 머리=자글자글 촘촘한 곱슬, 가채=큼직한 덩어리 */const Z=HP.g?{p:5,r:1.7}:{p:2,r:1};const N=new Uint8Array(44*32);for(let i=0;i<N.length;i++)N[i]=G[i]!=='.'?1:0;const N2=N.slice();
     for(let y=0;y<44;y++)for(let x=0;x<32;x++){if(!N[y*32+x])continue;let ob=false;for(const [ex,ey2] of [[1,0],[-1,0],[0,-1]]){const nx=x+ex,ny=y+ey2;if(nx<0||nx>31||ny<0||!N[ny*32+nx])ob=true}if(!ob||y>=yb-1||(x*3+y*2)%Z.p)continue;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const nx=x+dx,ny=y+dy;if(nx<0||nx>31||ny<0||ny>yb||dx*dx+dy*dy>Z.r*Z.r+.2)continue;N2[ny*32+nx]=1}}
     const inn=(x,y)=>x>=0&&x<32&&y>=0&&y<44&&N2[y*32+x];for(let y=0;y<44;y++)for(let x=0;x<32;x++){if(!N2[y*32+x]){G[y*32+x]='.';continue}const e=!inn(x-1,y)||!inn(x+1,y)||!inn(x,y-1)||!inn(x,y+1);if(e){G[y*32+x]='a';continue}
       if(HP.g){const r=Math.floor(y/4),i=((x+(r&1?2:0))%5+5)%5,j=y%4;G[y*32+x]=(i===4||j===3)?'d':(i+j<=1&&!(i===0&&j===0))?'c':(i===3&&j===2)?'d':'b'}
       else{const r=Math.floor(y/2),i=(x+(r&1))%2,j=y%2;G[y*32+x]=i===0&&j===0?'c':i===1&&j===1?'d':'b'}}}
   if(HP.g){/* 가채: 머리 위 큰 둥근 다발 */let tp=99;for(let i=0;i<G.length;i++)if(G[i]!=='.')tp=Math.min(tp,i>>5);const cx=(x0+x1)/2,rx=sd?8:10.5,ry=5,cy=Math.max(ry+4,tp-1);
     for(let y=Math.floor(cy-ry);y<=cy+ry+1;y++)for(let x=0;x<32;x++){if(y<0)continue;const e=((x-cx)/rx)**2+((y-cy)/ry)**2;if(e<=1){const r2=Math.floor(y/4),i=((x+(r2&1?2:0))%5+5)%5,j=((y%4)+4)%4;G[y*32+x]=e>.76?'a':(i===4||j===3)?'d':(i+j<=1&&!(i===0&&j===0))?'c':'b'}}
     /* 다발 윗부분은 둥근 다발만 남김(머리틀이 위로 삐죽 튀어나오지 않게) */for(let y=0;y<Math.floor(cy);y++)for(let x=0;x<32;x++){if(G[y*32+x]==='.')continue;if(((x-cx)/(rx+.5))**2+((y-cy)/(ry+.5))**2>1)G[y*32+x]='.'}
     const by=Math.round(cy+1);for(let x=Math.round(cx-rx-3);x<=Math.round(cx+rx+3);x++)if(x>=0&&x<32)G[by*32+x]=x<Math.round(cx-rx-2)||x>Math.round(cx+rx+2)?'o':'g';
     const FL=HP.g===2?[[cx-4,cy-2,'p'],[cx+1,cy-3,'p'],[cx+5,cy-1,'y']]:[[cx+3,cy-2,'r']];if(d!==3||HP.g===2)for(const [fx0,fy0,pc] of FL){const fx=Math.round(fx0),fy=Math.round(fy0);for(const [a,b2] of [[0,-1],[-1,0],[1,0],[0,1]])if(fy+b2>=0)G[(fy+b2)*32+fx+a]=pc;if(fy>=0)G[fy*32+fx]='y'}}
   const CL=Object.assign({o:[150,100,30],g:[242,193,78],p:[255,154,184],y:[255,224,110],r:[224,74,90]},HP);
   const GDY=HP.g?(an==='monkey'?4:({rabbit:1,snake:1})[an]?1:({horse:1,chicken:1})[an]?-1:2):0;/* 가채(큰·꽃): 2칸 아래로, 원숭이 4칸, 토끼·뱀 1칸, 말·닭은 앞모습 눈 보이게 1칸 위로 */for(let y=Math.max(0,-GDY);y<Math.min(44,44-GDY);y++)for(let x=0;x<32;x++){const ch=G[y*32+x];if(ch==='.')continue;const cl=CL[ch];const o=((Y+y+GDY)*W+X+x)*4;OD[o]=cl[0];OD[o+1]=cl[1];OD[o+2]=cl[2];OD[o+3]=255}}
  q.putImageData(O,0,0);c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__nw=1;return m[k]=c};

 /* 부처님 머리: 동글동글 곱슬 알갱이(나발)가 줄지어 박힌 둥근 모자 모양 + 정수리 볼록(육계), 이마 선은 일자 */
 const buddhaFor=(k,an,C)=>{const HP=HAIRP[k];C=C&&C.__raw||C;if(!HP||!C||!ok(C))return null;let m=HRC.get(C.i);if(!m){m={};HRC.set(C.i,m)}if(m[k])return m[k];
  const W=160,H=176,c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const O=q.createImageData(W,H),OD=O.data;
  for(let d=0;d<4;d++)for(let col=0;col<5;col++){const D=col?cellPx(C.w,(col-1)*32,d*32):cellPx(C.i,[0,2,3,1][d]*32,0),X=col*32,Y=d*44;
   const op=(x,y)=>x>=0&&x<32&&y>=0&&y<32&&D[(y*32+x)*4+3]>40;let ey=d===3?-1:eyeRow(D);if(ey<0){const D0=col?cellPx(C.w,(col-1)*32,0):cellPx(C.i,0,0);ey=eyeRow(D0);if(ey<0)ey=14}
   let L=99,R=-1;for(let x=0;x<32;x++)if(op(x,ey)){L=Math.min(L,x);R=Math.max(R,x)}if(R<0)continue;
   const FLT={sheep:1,chicken:1,snake:1,dragon:1}[an];/* 닭·양·뱀·용: 머리가 넓고 낮아서 머리털도 넓고 납작하게(토끼 등과 같은 비율) */const sd=d===1||d===2,fs=d===1?-1:1,cx=(L+R)/2,a=Math.min(15.5,(R-L)/2+(FLT?3.5:1.5)),b=a*(FLT?.58:.8),cy=ey+12+1,hl=ey+12-(an==='sheep'?1:3);
   const inC=(x,y)=>{const e=((x-cx)/a)**2+((y-cy)/b)**2;if(e>1)return false;let lim=hl;if(d===3)lim=ey+12+1;else if(sd){const f=fs<0?(R+1-x)/(2*a):(x-L+1)/(2*a);lim=f>.55?hl:ey+12+1}return y<=lim};
   const ux=cx,uy=cy-b-(FLT?0:1),ua=Math.max(3.5,a*.33),ub=FLT?2.6:3.2;/* 육계 */const inU=(x,y)=>((x-ux)/ua)**2+((y-uy)/ub)**2<=1;
   const N=new Uint8Array(44*32);for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(inC(x+.5-.5,y)||inU(x,y))N[y*32+x]=1;
   /* 알갱이: 3칸마다 동그란 곱슬, 줄마다 엇갈림 */const G=new Array(44*32).fill('.');const P=3;
   for(let y=0;y<44;y++)for(let x=0;x<32;x++){if(!N[y*32+x])continue;const r=Math.floor(y/P),i=((x+(r&1?1:0))%P+P)%P,j=y%P;G[y*32+x]=i===1&&j===1?'b':i===0&&j===0?'d':(i===1&&j===0)||(i===0&&j===1)?'c':(i===2&&j===2)?'a':'d'}
   /* 바깥 테두리: 알갱이 따라 동글동글 */const isN=(x,y)=>x>=0&&x<32&&y>=0&&y<44&&N[y*32+x];
   for(let y=0;y<44;y++)for(let x=0;x<32;x++){if(!N[y*32+x])continue;if(!isN(x-1,y)||!isN(x+1,y)||!isN(x,y-1)||!isN(x,y+1))G[y*32+x]='a'}
   for(let y=1;y<43;y++)for(let x=1;x<31;x++){if(N[y*32+x])continue;const r=Math.floor(y/P),i=((x+(r&1?1:0))%P+P)%P,j=y%P;if(i===1&&j===1){let nb=0;for(const [ex,ey2] of [[1,0],[-1,0],[0,1],[0,-1]])if(isN(x+ex,y+ey2))nb++;if(nb>=1&&y<hl+1)G[y*32+x]='a'}}
   const BDY=an==='monkey'?2:0;/* 원숭이: 아래로 */for(let y=0;y<44-BDY;y++)for(let x=0;x<32;x++){const ch=G[y*32+x];if(ch==='.')continue;const cl=HP[ch];const o=((Y+y+BDY)*W+X+x)*4;OD[o]=cl[0];OD[o+1]=cl[1];OD[o+2]=cl[2];OD[o+3]=255}}
  q.putImageData(O,0,0);c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__nw=1;return m[k]=c};

 /* 부처님 머리: 양·개는 머리 밖으로 삐져나온 털·귀를 몸 그림에서 지움 */const HHM=new WeakMap();window.__hairHide=(C,hairId,an)=>{const GC=!!hairId&&/^hair_gachae/.test(hairId)&&!!({chicken:1,horse:1,monkey:1,dragon:1})[an];if(!C||!hairId||!GC&&(!/^hair_perm/.test(hairId)||!({sheep:1,dog:1})[an]))return C;const R0=C.__raw||C;if(!ok(C))return C;{const _b=window.__BK&&window.__BK.body(an,C,'r|'+hairId);if(_b)return _b}const h=GC?hairFor(hairId,an,R0):buddhaFor(hairId,an,R0);if(!h)return C;
  let m=HHM.get(C.i);if(!m){m={};HHM.set(C.i,m)}const key=an+hairId;if(m[key])return m[key];
  const hc=document.createElement('canvas');hc.width=160;hc.height=176;const hq=hc.getContext('2d');hq.drawImage(h,0,0);const HD2=hq.getImageData(0,0,160,176).data;
  const mk=(im,isW)=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const q=c.getContext('2d');q.drawImage(im,0,0);const D=q.getImageData(0,0,c.width,c.height),P=D.data,W=c.width;
   for(let fr=0;fr*32<c.height;fr++)for(let fc=0;fc*32<W;fc++){let d,col;if(isW){d=fr;col=fc+1}else{if(fr)continue;d=[0,3,1,2][fc];col=0}if(d==null||d>3||col>4)continue;const X=col*32,Y=d*44,hp=(x,y)=>y>=0&&y<44&&HD2[((Y+y)*160+X+x)*4+3]>20;
    let hl=99;const yb=[];for(let x=0;x<32;x++){let b=-1;for(let y=0;y<44;y++)if(hp(x,y))b=y;yb.push(b);if(b>=0)hl=Math.min(hl,b)}const FL=[];if(hl===99)continue;if(GC){/* 가채: 앞머리 선(머리털 아래끝 중간값) 위로 가채 밖 털·벼슬·뿔 지움 */const v=yb.filter(b=>b>=0).sort((a,b)=>a-b);hl=v[v.length>>1];for(let x=0;x<32;x++)yb[x]=-1}
    for(let fy=0;fy<32;fy++)for(let x=0;x<32;x++){const y=fy+12,i=((fr*32+fy)*W+fc*32+x)*4;if(P[i+3]<20||hp(x,y))continue;const RED=GC&&an==='chicken'&&y<hl+5&&P[i]>170&&P[i+1]<130;if(RED||(yb[x]>=0?y<yb[x]:y<hl)){if(GC){/* 가채: 지우지 않고 가채 머리털 무늬로 덮어 자연스럽게(닭 벼슬도) */const r=Math.floor(y/4),ii=((x+(r&1?2:0))%5+5)%5,j=y%4,t=(ii===4||j===3)?[32,26,40]:(ii+j<=1&&!(ii===0&&j===0))?[96,86,112]:[52,44,60];P[i]=t[0];P[i+1]=t[1];P[i+2]=t[2];P[i+3]=255;FL.push(i)}else P[i+3]=0}}
    if(GC){/* 덮은 부분 바깥 테두리 */const al=(xx,yy)=>xx>=0&&xx<32&&yy>=0&&yy<32&&P[((fr*32+yy)*W+fc*32+xx)*4+3]>20;for(const i of FL){const pi=i/4,xx=pi%W-fc*32,yy=Math.floor(pi/W)-fr*32;if(!al(xx-1,yy)||!al(xx+1,yy)||!al(xx,yy-1)){P[i]=16;P[i+1]=12;P[i+2]=20}}FL.length=0}}
   q.putImageData(D,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;return c};
  return m[key]=Object.assign({},C,{i:mk(C.i,false),w:mk(C.w,true),__raw:R0})};

 /* 손에 드는 물건: 토끼 기준 그림을 동물마다 손 위치(몸 너비·발끝 기준)로 옮기고 크기 조절 */
 const HDC=new Map(),HSC={hand_ohsaek:.5,hand_sword:1.5,hand_cutlass:1.5,hand_snowdoll:1};
 const handFor=(k,an,C)=>{const src=HSRC[k];C=C&&C.__raw||C;const REF=window.__aniRef&&window.__aniRef('rabbit');const ok3=c=>c&&c.i&&c.w&&(c.i.naturalWidth||c.i.width)&&(c.w.naturalWidth||c.w.width)&&c.i.complete!==false&&c.w.complete!==false;if(!src||!C||!ok3(C)||!ok3(REF))return null;let m=HDC.get(C.i);if(!m){m={};HDC.set(C.i,m)}const ck=k;if(m[ck])return m[ck];
  const W=160,H=176,sc=document.createElement('canvas');sc.width=W;sc.height=H;const sg=sc.getContext('2d',{willReadFrequently:true});sg.drawImage(src,0,0);const SD=sg.getImageData(0,0,W,H).data;
  const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const O=q.createImageData(W,H),OD=O.data;const f=HSC[k]||.8;
  const ext=(D,y)=>{const yy=Math.max(0,Math.min(31,y));const r=runAt(D,yy,16);if(r)return r;let a=99,b=-1;for(let x=0;x<32;x++)if(D[(yy*32+x)*4+3]>40){a=Math.min(a,x);b=Math.max(b,x)}return b<0?[8,23]:[a,b]};
  const bot=D=>{for(let y=31;y>=0;y--)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>40)return y;return 31};
  /* 새벽 북 원본의 칸별 세로 가운데 */let DRD=null;const DRB=(d,col)=>{if(!DRD){DRD=[];const dc=document.createElement('canvas');dc.width=160;dc.height=176;const dg=dc.getContext('2d',{willReadFrequently:true});dg.drawImage(HSRC.hand_drum,0,0);DRD.px=dg.getImageData(0,0,160,176).data}const X=col*32,Y=d*44;let t=99,b=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(DRD.px[((Y+y)*160+X+x)*4+3]>20){t=Math.min(t,y);b=Math.max(b,y)}return b<0?null:(t+b)/2};
  for(let d=0;d<4;d++)for(let col=0;col<5;col++){const X=col*32,Y=d*44;let l=99,r=-1,t=99,b=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(SD[((Y+y)*W+X+x)*4+3]>20){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}if(r<0)continue;
   const ax=(l+r)/2,ay=(t+b)/2,RD=frm(REF,d,col),TD=frm(C,d,col),rb=bot(RD),tb=bot(TD),by=Math.round(ay-12),re=ext(RD,by),u=(ax-(re[0]+re[1])/2)/Math.max(1,(re[1]-re[0])/2),v=rb-by;
   /* 뱀: 손 물건은 새벽 북처럼 몸 가운데 */const SNC=an==='snake'&&k!=='hand_drum'&&k!=='hand_soup'&&k!=='hand_basket'&&HSRC.hand_drum;let v2=v;if(SNC){const dr=DRB(d,col);if(dr)v2=rb-Math.round(dr-12)}
   const ty=tb-v2,te0=ext(TD,ty),te=d===0||d===3?(()=>{/* 앞·뒤: 꼬리 빼고 몸 가운데 기준 대칭 폭 */const hw0=Math.min(16-te0[0],te0[1]-15);return [16-hw0,15+hw0]})():te0,uu=SNC||(k==='hand_basket'&&d===0)?0:d===1||d===2?(d===1?-1:1)*.12:u;/* 옆모습: 배 앞이 아니라 몸 가운데 팔 자리 */let tx=(te[0]+te[1])/2+uu*Math.max(1,(te[1]-te[0])/2),tY=ty+12;
   const hw=(r-l+1)*f/2,hh=(b-t+1)*f/2;tx=Math.max(hw+.5,Math.min(30.5-hw,tx));tY=Math.max(hh-.5,Math.min(43.5-hh,tY));/* 칸 끝에 닿아 잘리지 않게 1칸 여유 */for(let y=Math.floor(tY-hh);y<=Math.ceil(tY+hh);y++)for(let x=Math.floor(tx-hw);x<=Math.ceil(tx+hw);x++){if(x<0||x>31||y<0||y>43)continue;const sx=Math.floor(ax+(x+.5-tx)/f),sy=Math.floor(ay+(y+.5-tY)/f);if(sx<l||sx>r||sy<t||sy>b)continue;const si=((Y+sy)*W+X+sx)*4;if(SD[si+3]<=20)continue;if(d===3&&y>=12&&TD[((y-12)*32+x)*4+3]>40)continue;/* 뒷모습: 몸 뒤에 가려짐 */const o=((Y+y)*W+X+x)*4;OD[o]=SD[si];OD[o+1]=SD[si+1];OD[o+2]=SD[si+2];OD[o+3]=255}}
  if(an==='dragon'&&!/^hand_(drum|soup|basket|sword|cutlass)$/.test(k)){/* 용: 앞은 오른팔(몸 안쪽 팔 고리) 가운데로, 뒤는 몸 옆에 붙게 */for(const [d,dx] of [[0,-4],[3,3]]){const Y=d*44,T=new Uint8ClampedArray(W*44*4);for(let y=0;y<44;y++)for(let x=0;x<W;x++){const cx=x%32,nx=cx+dx;if(nx<0||nx>31)continue;const si=((Y+y)*W+x)*4,di=(y*W+(x-cx)+nx)*4;for(let t=0;t<4;t++)T[di+t]=OD[si+t]}for(let y=0;y<44;y++)for(let x=0;x<W;x++){const di=((Y+y)*W+x)*4,si=(y*W+x)*4;for(let t=0;t<4;t++)OD[di+t]=T[si+t]}}}
  q.putImageData(O,0,0);c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__nw=1;return m[ck]=c};
 const WAC=new Map(),WART={waist_norigae:{px:[' r ','rgr',' b ','rrr','r r'],at:'R',dy:-1},waist_hyangnang:{px:[' rr ','obbo','obyo',' oo '],at:'L',dy:-1},waist_bells:{px:['rrrrrrr','g g g g'],at:'C',dy:0}},WCL={r:[214,58,64],g:[242,193,78],b:[70,110,200],y:[250,220,110],o:[120,72,30]};
 const waistFor=(k,an,C)=>{const A=WART[k];if(!A)return null;C=C&&C.__raw||C;if(!C)return null;const bid=['bottom_musa','bottom_pajama','bottom_pirate'].find(i=>WL[i]);if(!bid)return null;const b=botFor(bid,an,C);if(!b||!(b.naturalWidth||b.width))return null;
  let m=WAC.get(b);if(!m){m={};WAC.set(b,m)}if(m[k])return m[k];const W=160,H=176,q0=document.createElement('canvas');q0.width=W;q0.height=H;const g0=q0.getContext('2d',{willReadFrequently:true});g0.drawImage(b,0,0);const SD=g0.getImageData(0,0,W,H).data;
  const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');
  for(let d=0;d<4;d++)for(let col=0;col<5;col++){const X=col*32,Y=d*44;let wy=-1,l=99,r=-1;for(let y=0;y<44&&wy<0;y++){let n=0,a=99,z=-1;for(let x=0;x<32;x++)if(SD[((Y+y)*W+X+x)*4+3]>20){n++;a=Math.min(a,x);z=Math.max(z,x)}if(n>=4){wy=y;l=a;r=z}}if(wy<0)continue;
   const cx=(l+r)/2,hw=(r-l)/2,px=A.px,w=px[0].length;if(d===3&&A.at!=='C')continue;let x0;
   if(A.at==='C')x0=Math.round(cx-w/2+.5);else if(d===0)x0=A.at==='R'?Math.round(cx+hw*.45-w/2):Math.round(cx-hw*.45-w/2);else x0=Math.round(cx-w/2+(d===1?-1:1)*hw*.15);
   const y0=Math.min(wy+A.dy,44-px.length);for(let i=0;i<px.length;i++)for(let j=0;j<w;j++){const ch=px[i][j];if(ch===' ')continue;q.fillStyle='rgb('+WCL[ch].join(',')+')';q.fillRect(X+x0+j,Y+y0+i,1,1)}}
  c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__nw=1;c.__src=b;return m[k]=c};
 /* 걷기 안정화: 윗몸에 붙는 것(모자·탈·머리·얼굴·손·허리 등)은 서 있는 그림을 그 동물 몸이 걸을 때 움직이는 만큼만 옮겨 씀 → 혼자 튀거나 사라지지 않음 */
 const STB=new WeakMap();const STSL=/^(head|band|hair|face|ear|back|neck|waist|hand)$/;
 const bodyShift=C=>{const k=C.w;let r=STB.get(k);if(r&&r.__sh)return r.__sh;if(!r){r=new Map();STB.set(k,r)}const sh=[];
  for(let d=0;d<4;d++){const I=frm(C,d,0),row=[[0,0]];let top=31;for(let y=0;y<32&&top===31;y++)for(let x=0;x<32;x++)if(I[(y*32+x)*4+3]>40){top=y;break}const y1=Math.min(31,top+18);
   for(let col=1;col<5;col++){const Wd=frm(C,d,col);let best=[0,0],bs=-1;for(let dy=-3;dy<=3;dy++)for(let dx=-1;dx<=1;dx++){let sc=0;for(let y=top;y<=y1;y++)for(let x=0;x<32;x++){const a=I[(y*32+x)*4+3]>40,yy=y+dy,xx=x+dx;const b=yy>=0&&yy<32&&xx>=0&&xx<32&&Wd[(yy*32+xx)*4+3]>40;if(a===b)sc++}sc-=Math.abs(dx)*2+Math.abs(dy)*.5;if(sc>bs){bs=sc;best=[dx,dy]}}row.push(best)}sh.push(row)}
  r.__sh=sh;return sh};
 window.__stab=(li,C,sl,an)=>{if(!li||!C||!STSL.test(sl))return li;if(li.__bkh&&window.__BK){const _b=window.__BK.get(an||(window.svChar&&window.svChar().animal)||'rabbit','S|'+li.__bkh,C);if(_b)return _b}C=C.__raw||C;if(!C.i||!C.w||!(C.w.naturalWidth||C.w.width)||C.w.complete===false||!(li.naturalWidth||li.width)||li.complete===false)return li;
  let r=STB.get(C.w);if(!r){r=new Map();STB.set(C.w,r)}const hit=r.get(li);if(hit)return hit;const sh=bodyShift(C),W=li.naturalWidth||li.width,H=li.naturalHeight||li.height;if(W<160||H<176)return li;
  const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d',{willReadFrequently:true});for(let d=0;d<4;d++){q.drawImage(li,0,d*44,32,44,0,d*44,32,44);const _bw=(()=>{const D=q.getImageData(0,d*44,32,44).data;let l=99,r=-1;for(let y=0;y<44;y++)for(let x=0;x<32;x++)if(D[(y*32+x)*4+3]>20){if(x<l)l=x;if(x>r)r=x}return r-l+1})();fitCell(q,0,d*44,1+Math.max(0,...sh[d].map(v=>-v[1])),_bw>=26?1:1+Math.max(...sh[d].map(v=>Math.abs(v[0]))));/* 탈처럼 칸을 꽉 채우는 큰 그림은 가로로 안 눌러 줄임(뱀·용 탈이 좁아지던 원인) */for(let col=1;col<5;col++){const [dx,dy]=sh[d][col];q.save();q.beginPath();q.rect(col*32,d*44,32,44);q.clip();q.drawImage(c,0,d*44,32,44,col*32+dx,d*44+dy,32,44);q.restore()}}
  c.complete=true;c.naturalWidth=W;c.naturalHeight=H;c.__fx=1;c.__nw=1;c.__fdy=li.__fdy;r.set(li,c);return c};
 window.__headFor=(k,an,C)=>headFor(k,an||(window.svChar&&window.svChar().animal)||'rabbit',C)||WL[k];
 /* 몸 그림에서 모자에 가려질 부분 지우기(닭 벼슬·소 뿔) */
 const HM=new WeakMap();window.__headHide=(C,headId,an)=>{if(!C||!headId||!HHIDE[an]||!HHIDE[an].test(headId))return C;{const _b=window.__BK&&window.__BK.body(an,C,'h|'+headId);if(_b)return _b}let m=HM.get(C.i);if(!m){m={};HM.set(C.i,m)}const key=an+headId;if(m[key])return m[key];if(!ok(C))return C;
  const mk=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth||im.width;c.height=im.naturalHeight||im.height;const q=c.getContext('2d');q.drawImage(im,0,0);const D=q.getImageData(0,0,c.width,c.height),P=D.data,W=c.width;
   const H=c.height,RM=new Uint8Array(W*H);for(let y=0;y<H;y++){const fy=y%32;for(let x=0;x<W;x++){const i=(y*W+x)*4;if(P[i+3]<20)continue;if(an==='chicken'?fy<12&&P[i]>170&&P[i+1]<120&&P[i+2]<120:fy<5){P[i+3]=0;RM[y*W+x]=1}}}
   /* 닭: 벼슬 테두리까지 지우고, 드러난 머리 윗면에 테두리 다시 그림 */if(an==='chicken'){const dk=i=>P[i+3]>20&&P[i]+P[i+1]+P[i+2]<400;
    for(let y=0;y<H;y++){if(y%32>8)continue;for(let x=0;x<W;x++){const i=(y*W+x)*4;if(!dk(i))continue;let nb=0;for(let a=-1;a<=1;a++)for(let b2=-1;b2<=1;b2++){const xx=x+a,yy=y+b2;if(xx>=0&&yy>=0&&xx<W&&yy<H&&RM[yy*W+xx])nb=1}if(nb&&!(y%32===8&&y+1<H&&P[((y+1)*W+x)*4+3]>20&&!dk(((y+1)*W+x)*4)))P[i+3]=0}}
    for(let y=1;y<H;y++){if(y%32>10||y%32<1)continue;for(let x=0;x<W;x++){const i=(y*W+x)*4,u=((y-1)*W+x)*4;if(P[i+3]>20&&!dk(i)&&P[u+3]<20){P[u]=110;P[u+1]=70;P[u+2]=56;P[u+3]=255}}}}
   q.putImageData(D,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;return c};
  return m[key]=Object.assign({},C,{i:mk(C.i),w:mk(C.w),__raw:C.__raw||C})};
 const NEED=new Set();function fix(){for(const k of ['top_chicksuit','top_catsuit','top_chestnutsuit','top_melonsuit','top_monkeysuit',...Object.values(HOOD).filter(v=>/^top_(z|snow)/.test(v))])if(!WL[k]&&WL.top_bearsuit)WL[k]=WL.top_bearsuit;const ME=(window.__ME_CH&&window.__ME_CH.__raw)||window.__ME_CH||RAB,an=(window.svChar&&window.svChar().animal)||'rabbit';/* 굽기 묶음을 받는 중이면 맞추지 않음(받은 뒤 구운 그림을 꺼내 씀) */if(window.__BK&&window.__BK.wait(an))return;
  /* 시작 렉 줄이기: 안 입는 옷은 맞추지 않음 — 입은 옷(PRI)과 화면에 나온 옷(NEED, __wlNeed로 등록)만 이 동물 몸에 맞춤 */const PRI=new Set();try{if(typeof WEAR!=='undefined')for(const sl in WEAR){const v=WEAR[sl];if(v){PRI.add(v);if(HOOD[v])PRI.add(HOOD[v])}}}catch(e){}
  for(const k in WL){const s=WL[k];if(!s)continue;if(!PRI.has(k)&&!NEED.has(k))continue;{const _b=window.__BK&&window.__BK.get(an,'M|'+k,ME);if(_b){if(WL[k]!==_b)WL[k]=_b;continue}}
   if(/^(bottom|skirt)_/.test(k)){const o=botFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(isTop(k)){const o=topFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(/^feet_/.test(k)){if(!s.__out){if(!s.complete||!s.naturalWidth)continue;SRC[k]=s;delete s.__pal}const o=ok(ME)?shoeFor(k,ME,an):null;if(o&&WL[k]!==o){WL[k]=o;OUT[k]=o}continue}
   if(/^(head|hood)_/.test(k)&&(HSRC[k]||HOOD[k])){const o=headFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(/^hair_(perm|gachae)|^waist_(norigae|hyangnang|bells)$/.test(k)){const o=headFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(/^hand_/.test(k)){if(!HSRC[k]){if(s.__fx||!s.complete||!s.naturalWidth)continue;HSRC[k]=s}const o=handFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(/^(face_blush|band)_/.test(k)){if(!HSRC[k]){if(!s.complete||!s.naturalWidth)continue;HSRC[k]=s}const o=accFor(k,an,ME);if(o&&WL[k]!==o)WL[k]=o;continue}
   if(k==='face_eyepatch'){/* 쥐: 안대 아래로 */if(!HSRC[k]){if(!s.complete||!s.naturalWidth)continue;HSRC[k]=s}const b=HSRC[k],dy=an==='mouse'?2:0;let o=b;if(dy){const ck='__sh'+an;o=b[ck]||(b[ck]=(()=>{const c=document.createElement('canvas');c.width=b.naturalWidth||b.width;c.height=b.naturalHeight||b.height;const q=c.getContext('2d');for(let r=0;r*44<c.height;r++)q.drawImage(b,0,r*44,c.width,44-dy,0,r*44+dy,c.width,44-dy);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;c.__fx=1;return c})())}if(WL[k]!==o)WL[k]=o;continue}
   if(s.__fx||!s.complete||!s.naturalWidth)continue;
   if(/^head_/.test(k)&&!/hood|halo/.test(k)){const c=document.createElement('canvas');c.width=s.naturalWidth||s.width;c.height=s.naturalHeight||s.height;const q=c.getContext('2d');
    for(let r=0;r*44<c.height;r++)q.drawImage(s,0,r*44,c.width,44-HD,0,r*44+HD,c.width,44-HD);
    if(HFRONT.test(k)&&c.height>=176){const F=document.createElement('canvas');F.width=c.width;F.height=44;F.getContext('2d').drawImage(c,0,0,c.width,44,0,0,c.width,44);q.clearRect(0,44,c.width,88);q.drawImage(F,0,44);for(let col=0;col*32<c.width;col++){q.save();q.translate(col*32*2+32,0);q.scale(-1,1);q.drawImage(F,col*32,0,32,44,col*32,88,32,44);q.restore()}}
    /* 악마 링: 뿔 없앰(링만) */if(k==='head_devil')for(let r=0;r*44<c.height;r++)q.clearRect(0,r*44+15+HD,c.width,44-15-HD);
    c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;c.__fx=1;HSRC[k]=c;WL[k]=headFor(k,an,ME)||c}
   else s.__fx=1}}
 /* 내 캐릭터: 인형탈이면 지운 몸 그림으로 */const _bfx=fix;fix=function(){_bfx();try{const raw=(window.__ME_CH&&window.__ME_CH.__raw)||window.__ME_CH;if(!raw)return;const tp=typeof WEAR!=='undefined'&&WEAR.top,an=(window.svChar&&window.svChar().animal)||'rabbit';if(window.__BK&&window.__BK.wait(an))return;const hd=typeof WEAR!=='undefined'&&WEAR.head;let nb=window.__bodyFor(raw,(!tp||!/suit$/.test(tp))&&(window.__hoodSuit(hd)||window.__hoodSuit(typeof WEAR!=='undefined'&&WEAR.hair))?(window.__hoodSuit(hd)||window.__hoodSuit(WEAR.hair)):tp,an);nb=window.__headHide(nb,hd,an);nb=window.__hairHide(nb,typeof WEAR!=='undefined'&&WEAR.hair,an);nb=window.__faceHide(nb,typeof WEAR!=='undefined'&&WEAR.face,an);if(nb!==window.__ME_CH)window.__ME_CH=nb}catch(e){}};
 window.__wlFix=fix;fix();setInterval(fix,400);
 /* 화면에 그릴 옷: 처음 나올 때 한 번만 이 동물 몸에 맞춤(그 뒤는 저장해 둔 그림) */window.__wlNeed=id=>{if(id&&WL[id]&&!NEED.has(id)){NEED.add(id);if(HOOD[id])NEED.add(HOOD[id]);try{fix()}catch(e){}}return WL[id]}})();
