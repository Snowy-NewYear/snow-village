let gx=g;
/* 마지막 장면(대사 없이): ①저녁, 강아지 바스트샷 — 떡국 젓기 ②손 클로즈업 — 떡·참기름 한 방울·파 ③잘 차려진 떡국 한 그릇 ④한 숟갈 → "……" → "...엄마 맛이다." */
let VD=null;
const P=(x,y,w,h,c)=>{gx.fillStyle=c;gx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
/* 한옥 부엌 배경(저녁): 기둥·보, 창호지 살창, 옹기·백자 선반, 고추·마늘 타래, 청사초롱. 정적인 부분은 한 번만 그려 둠 */
let HB=null;
/* 한옥 부엌(저녁), 게임 픽셀 그림처럼 진한 테두리 + 따뜻한 나무색. u=3 */
const OL='#3b2422',WD='#7a4630',WM='#a8643c',WL='#c98a52',WH='#e2ad6c';
function hanokStatic(noMeju){const c=document.createElement('canvas');c.width=390;c.height=454;const x=c.getContext('2d');const u=3;
 const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a*u,b*u,w*u,h*u)};
 const O=(a,b,w,h,col)=>{R(a,b,w,h,OL);R(a+1,b+1,w-2,h-2,col)};
 const wood=(a,b,w,h)=>{O(a,b,w,h,WM);R(a+1,b+1,w-2,1,WH);R(a+1,b+h-2,w-2,1,WD);for(let i=a+4;i<a+w-3;i+=11)R(i,b+2+(i%3),3,1,WL)};
 const post=(a)=>{R(a,0,7,152,OL);R(a+1,0,5,152,WM);R(a+1,0,1,152,WH);R(a+5,0,1,152,WD);for(let b=20;b<152;b+=23)R(a+3,b,1,4,WL)};
 // 회벽(따뜻한 크림색)
 R(0,0,130,152,'#ead7b2');for(let k=0;k<90;k++){const a=(k*37)%126,b=(k*53)%92+12;R(a,b,1,1,k%2?'#dcc69c':'#f4e6c8')}
 // 머름(아래 나무 판벽)
 O(0,100,130,52,WM);for(let a=1;a<129;a+=16){R(a,101,1,50,OL);O(a+3,105,10,18,WL);R(a+4,106,8,1,WH);O(a+3,127,10,18,WL);R(a+4,128,8,1,WH)}R(1,101,128,1,WH);
 // 대들보 + 서까래 끝
 R(0,0,130,4,'#5a3424');for(let a=2;a<130;a+=8){O(a,0,6,5,WL);R(a+2,1,2,2,'#f0c88a')}wood(0,5,130,7);
 // 인방(가운데 가로대)
 wood(0,58,130,5);
 // 기둥
 for(const a of [0,61,123])post(a);
 // 왼쪽 창호(용자살) — 밤이라 달빛에 푸르스름
 O(10,15,46,40,WD);R(11,16,44,1,WM);
 R(13,18,40,34,'#c6cdee');for(let a=13;a<53;a+=5)R(a,18,1,34,'#d4daf4');
 for(let a=13;a<53;a+=10)R(a,18,1,34,WD);for(let b=18;b<52;b+=7)R(13,b,40,1,WD);R(32,18,2,34,OL);
 R(12,52,42,2,WD);R(12,54,42,1,OL);
 // 복조리 한 쌍(새해) — 가운데 기둥
 const jori=(a,b)=>{R(a+3,b-6,1,6,'#c8322a');O(a,b,8,10,'#d8b26a');for(let i=1;i<7;i+=2)R(a+i,b+1,1,8,'#b48a44');R(a+1,b+1,6,1,'#f0d48e');R(a+3,b+10,2,5,'#9a7040')};
 jori(56,66);jori(64,70);
 // 메주(짚으로 매단 콩 덩이) — 왼쪽 인방 아래
 const meju=(a,b)=>{R(a+3,63,1,b-63,'#c9a35a');O(a,b,8,7,'#c08848');R(a+1,b+1,6,1,'#dca866');R(a+2,b+3,1,1,'#8a5a30');R(a+5,b+4,1,1,'#8a5a30');R(a+3,b-1,2,1,'#c9a35a')};
 if(!noMeju){meju(12,70);meju(24,74);meju(36,69)}
 // 고추 타래 — 창 오른쪽
 R(58,12,1,30,'#9a7040');for(let b=14;b<40;b+=3){O(55,b,4,3,'#d63a2e');O(59,b+1,4,3,'#e8543a');R(56,b,1,1,'#ff8a6a')}
 // 오른쪽 찬장: 위는 선반, 아래는 장석 달린 문짝
 O(70,14,51,86,WD);R(71,15,49,1,WM);
 R(72,16,47,44,'#5e3626');R(72,16,47,2,'#4a2a1e');
 O(71,36,49,3,WL);O(71,57,49,3,WL);
 const jar=(a,b,w,h,col,hl)=>{O(a+1,b,w-2,h,col);O(a,b+2,w,h-4,col);R(a+2,b+2,w-4,1,hl);R(a+2,b+3,1,h-6,hl);R(a+(w>>1)-2,b-2,4,3,OL);R(a+(w>>1)-1,b-1,2,1,'#8a4a32')};
 jar(73,26,10,10,'#6e3a28','#9a5a3e');jar(84,28,8,8,'#7a4430','#a66a48');
 const bowl=(a,b,col,hl)=>{O(a,b,10,4,col);R(a+1,b+1,8,1,hl)};bowl(94,32,'#f2ede2','#ffffff');bowl(94,29,'#f2ede2','#ffffff');bowl(95,26,'#f2ede2','#ffffff');
 bowl(106,32,'#e2b24a','#ffe08a');bowl(106,29,'#e2b24a','#ffe08a');R(110,27,2,2,'#ffe08a');// 놋그릇
 O(73,49,13,8,'#d2aa64');R(74,50,11,1,'#ecc886');for(let a=75;a<85;a+=2)R(a,51,1,5,'#a8803e');// 소쿠리
 jar(88,47,10,10,'#6e3a28','#9a5a3e');bowl(100,53,'#f2ede2','#ffffff');bowl(109,53,'#f2ede2','#ffffff');O(103,49,6,4,'#5a7fc8');
 // 문짝 두 짝 + 놋쇠 장석
 for(const a of [72,96]){O(a,62,24,36,WM);O(a+3,65,18,30,WL);R(a+4,66,16,1,WH);O(a+(a<90?19:1),76,4,6,'#e2b24a');R(a+(a<90?20:2),77,2,1,'#fff0b0')}
 for(const b of [64,93]){O(72,b,4,4,'#e2b24a');O(116,b,4,4,'#e2b24a')}
 /* --- 디테일 --- */
 // 대들보 밑 그늘(벽 위쪽이 살짝 어두움) + 인방 밑 그림자
 for(let a=0;a<130;a++){if(a%2==0)R(a,12,1,1,'#cdb48c');R(a,13,1,1,a%2?'#dcc69c':'#e4cfa8')}
 R(0,63,61,1,'#d2bb92');R(68,63,2,1,'#d2bb92');R(0,100,130,1,'#5a3424');
 // 회벽 얼룩·잔금
 for(const [a,b] of [[22,40],[44,86],[8,90],[49,30]]){R(a,b,2,1,'#d8c196');R(a+1,b+1,1,1,'#d8c196')}
 R(26,66,1,3,'#cfb88e');R(27,69,1,2,'#cfb88e');
 // 기둥 옹이·결
 for(const a of [0,61,123]){for(let b=8;b<150;b+=31){R(a+2,b,3,2,WD);R(a+3,b,1,1,'#5a3424')}for(let b=14;b<150;b+=17)R(a+4,b,1,6,WL)}
 // 창틀 문고리 + 창호지 덧댄 자국
 O(53,33,3,4,'#e2b24a');R(54,34,1,1,'#fff0b0');R(20,25,4,4,'#d8def6');R(41,39,4,3,'#d8def6');
 // 머름 판자 나뭇결
 for(let a=1;a<129;a+=16){R(a+5,111,6,1,WM);R(a+6,116,4,1,WM);R(a+5,134,6,1,WM);R(a+7,139,3,1,WM)}
 // 왼쪽 아래: 기대 세운 수수 빗자루
 R(4,104,1,30,'#9a7040');R(5,104,1,30,'#c8a060');O(1,132,8,4,'#c8322a');for(let i=0;i<5;i++){R(1+i*2,136,1,15,i%2?'#d8b26a':'#b48a44');R(2+i*2,138,1,13,'#e8c880')}
 // 오른쪽 아래: 물독(옹기) + 바가지
 O(121,130,10,22,'#6e3a28');R(122,131,8,1,'#9a5a3e');R(122,132,1,18,'#9a5a3e');O(120,128,12,3,'#5a2e1e');O(122,124,8,4,'#e2c27a');R(123,125,6,1,'#f4dc9c');R(129,123,2,2,'#c8a060');
 // 찬장 위: 채반·떡살
 O(73,10,14,4,'#d2aa64');for(let a=74;a<86;a+=2)R(a,11,1,2,'#a8803e');O(96,9,10,5,WL);R(98,11,1,1,WD);R(101,11,1,1,WD);R(104,11,1,1,WD);
 // 가운데 기둥: 입춘첩(새해 글씨 종이)
 O(62,22,5,14,'#fff6e2');R(63,24,3,1,'#3a2a2a');R(64,26,1,2,'#3a2a2a');R(63,29,3,1,'#3a2a2a');R(64,31,1,3,'#3a2a2a');
 return c}
let HB2=null,CEIL=null;
function ceilStatic(){const H=Math.max(3,VY0),c=document.createElement('canvas');c.width=390;c.height=H;const x=c.getContext('2d');const u=3,hU=Math.ceil(H/u);
 const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a*u,b*u,w*u,h*u)};const O=(a,b,w,h,col)=>{R(a,b,w,h,OL);R(a+1,b+1,w-2,h-2,col)};
 // 서까래 사이 판재(오래 그을려 어두움)
 R(0,0,130,hU,'#4e2e20');for(let b=hU-3;b>0;b-=5){R(0,b,130,1,'#3a2216');for(let a=(b*7)%11;a<130;a+=23)R(a,b-2,5,1,'#5a3626')}
 // 둥근 서까래(줄지어)
 for(let a=2;a<130;a+=10){R(a,0,7,hU,OL);R(a+1,0,5,hU,'#8a5236');R(a+1,0,1,hU,'#b8784c');R(a+2,0,1,hU,'#a0643e');R(a+5,0,1,hU,'#5e3626');for(let b=3;b<hU;b+=9)R(a+3,b+(a%4),1,3,'#6e4028')}
 // 위로 갈수록 그을음(줄마다 조금씩)
 for(let b=0;b<hU;b++){const k=1-b/hU;if(k>.35){x.fillStyle='rgba(18,8,8,'+((k-.35)*.7).toFixed(3)+')';x.fillRect(0,b*u,390,u)}}
 // 도리(굵은 가로 통나무)
 const db=Math.max(1,Math.round(hU*.42)-4);O(0,db,130,7,WM);R(1,db+1,128,1,WH);R(1,db+2,128,1,WL);R(1,db+5,128,1,WD);for(let a=5;a<128;a+=14){R(a,db+3,5,1,WL);R(a+7,db+4,2,1,WD)}
 // 도리 밑에 매단 것들(자리가 될 때만)
 const top=db+7,room=hU-top;
 if(room>=8){const k=Math.min(1,room/18),L=n=>Math.max(1,Math.round(n*k));
  // 시래기 다발
  {const a=14;R(a+3,top,1,L(3),'#c9a35a');const t2=top+L(3);for(let i=0;i<8;i++)R(a+i,t2+1,1,L(10)+(i%3),i%2?'#6b7a3a':(i%3?'#8a8a48':'#7a6a34'));R(a,t2+1,8,1,'#c9a35a');R(a+1,t2+2,6,1,'#a88a44')}
  // 마늘 타래
  {const a=40;R(a+2,top,2,L(14),'#c9a35a');for(let j=0;j<4&&j*3+5<=room;j++){O(a+(j%2?3:-1),top+2+j*3,5,4,'#f4ead8');R(a+(j%2?4:0),top+3+j*3,1,1,'#ffffff');R(a+(j%2?5:1),top+5+j*3,2,1,'#d8c8b0')}}
  // 조롱박
  {const a=92;R(a+3,top,1,L(3),'#c9a35a');const t2=top+L(3);R(a+2,t2,3,1,WD);O(a+1,t2+1,5,4,'#d8b26a');O(a,t2+4,7,7,'#d8b26a');R(a+1,t2+5,2,1,'#f0d48e');R(a+1,t2+6,1,2,'#f0d48e');R(a+5,t2+8,1,2,'#b48a44')}
  // 짚신 한 켤레
  {const a=106;R(a+4,top,1,L(4),'#c9a35a');const t2=top+L(4);for(const d of [0,5]){O(a+d,t2,5,10,'#d2aa64');for(let b=t2+2;b<t2+9;b+=2)R(a+d+1,b,3,1,'#b48a44');R(a+d+2,t2+1,1,1,'#8a6a3a')}}
  // 소쿠리
  if(room>=12){const a=64;R(a+6,top,1,L(4),'#c9a35a');const t2=top+L(4);O(a,t2+1,13,6,'#d2aa64');R(a+1,t2+2,11,1,'#ecc886');for(let i=a+2;i<a+12;i+=2)R(i,t2+3,1,3,'#a8803e')}}
 // 위 구석 거미줄
 if(hU>=14){const w='rgba(230,220,240,.35)';for(let i=0;i<8;i++){R(i,i,1,1,w);R(129-i,i,1,1,w)}for(const r of [3,6])for(let i=0;i<=r;i++){R(i,r-i,1,1,w);R(129-i,r-i,1,1,w)}}
 return c}
function nightBG(t,noMeju,noLight){if(!HB)HB=hanokStatic();if(noMeju&&!HB2)HB2=hanokStatic(true);gx.drawImage(noMeju?HB2:HB,0,0);
 if(VY0>0&&gx===g){if(!CEIL)CEIL=ceilStatic();gx.drawImage(CEIL,0,-VY0)}
 if(noMeju)pm(NOTEPX,NOTEP,36,174,3);
 // 창호지에 비치는 눈 그림자
 for(let i=0;i<7;i++){const R=Math.sin(i*77.3)*9999,fx=R-Math.floor(R);gx.fillStyle='rgba(110,120,170,.32)';gx.fillRect(Math.round((40+fx*116)/3)*3,Math.round((54+((t/1000*10+i*15)%100))/3)*3,3,3)}
 // 청사초롱(픽셀, 테두리 포함)
 const lx=342,ly=118,B=(a,b,w,h,c)=>P(lx+a*3,ly+b*3,w*3,h*3,c);
 P(lx-1,36,3,ly-46,OL);B(-5,-4,11,4,OL);B(-4,-3,9,2,'#2f5bb8');B(-6,0,13,10,OL);B(-5,1,11,8,'#d8342c');B(-3,1,7,8,'#ffd36e');B(-1,1,3,8,'#fff2b8');B(-5,10,11,3,OL);B(-4,10,9,2,'#2f5bb8');B(-1,13,3,4,'#d8342c');B(-2,17,5,1,'#d8342c');
 if(!noLight)nightLight(t)}
function nightLight(t){const lx=342,ly=118;
 const fl=.30+.05*Math.sin(t/300)+.02*Math.sin(t/77);const gl=gx.createRadialGradient(lx,ly+14,6,lx,ly+14,210);gl.addColorStop(0,'rgba(255,190,100,'+fl+')');gl.addColorStop(1,'rgba(255,190,100,0)');gx.fillStyle=gl;gx.fillRect(0,-420,390,1300);
 // 아궁이 불빛이 아래서 따뜻하게
 const fg=gx.createLinearGradient(0,454,0,240);fg.addColorStop(0,'rgba(255,140,60,'+(.22+.03*Math.sin(t/140))+')');fg.addColorStop(1,'rgba(255,140,60,0)');gx.fillStyle=fg;gx.fillRect(0,240,390,640);
 // 저녁 톤(살짝만)
 gx.fillStyle='rgba(60,36,96,.16)';gx.fillRect(0,-420,390,1300)}

function steam(cx,cy,w,k,t){for(let i=0;i<10;i++){const ph=((t/2000+i/10)%1),a=Math.sin(Math.PI*ph)*k;gx.globalAlpha=.7*a;gx.fillStyle='#fff';const z=Math.round((2+ph*3))*3,sx=Math.round((cx-w/2+(i%5)*(w/4)+Math.sin(ph*5+i)*8)/3)*3,sy=Math.round((cy-ph*120)/3)*3;gx.fillRect(sx-z/2,sy-z/2,z,z);gx.fillRect(sx-z/2-3,sy-z/2+3,z+6,z-6)}gx.globalAlpha=1}
/* 게임 원본 강아지(갓 포함)를 정수 배율로 그대로 키움. 앞발만 같은 픽셀 크기로 움직임 */
const DS=7,DOX=83,DOY=26;
function dogImg(S,ox,oy,r0,lift){if(!VD||VD.complete===false)return;const PX=6,PY=33,PW=4;// 앞발 영역(원본 그대로, 왼쪽 앞발)
 gx.save();gx.beginPath();gx.rect(0,0,390,454);gx.rect(ox+PX*S,oy+(PY-r0)*S,PW*S,(40-PY)*S);gx.clip('evenodd');gx.drawImage(VD,0,r0,32,40-r0,ox,oy,32*S,(40-r0)*S);gx.restore();
 gx.drawImage(VD,PX,PY,PW,40-PY,ox+PX*S,oy+(PY-r0-lift)*S,PW*S,(40-PY)*S)}
function dogBust(t,closed,stir,dy,lf){dy=dy||0;const OY=DOY+dy*DS;const lift=lf!=null?lf:stir!=null&&Math.sin(stir)>0?1:0;
 if(stir!=null){const B=(c,r,col)=>P(DOX+c*DS,OY+r*DS,DS,DS,col);// 국자 자루(앞발에 쥠)
  for(let k=0;k<6;k++){B(9+k,37-lift+k,OL);B(9+k,36-lift+k,'#b07a48')}}
 dogImg(DS,DOX,OY,0,lift);
 const B=(c,r,col)=>P(DOX+c*DS,OY+r*DS,DS,DS,col);const FACE='#f8d396';
 if(closed){for(const c of [10,11,20,21]){B(c,24,FACE);B(c,25,FACE);B(c,26,'#35222a')}}}
function pot(x,y,w,full){// 가마솥(픽셀): 진한 테두리, 무쇠 하이라이트, 돌 아궁이 + 불
 const u=Math.max(4,Math.floor(w/50)),ox=Math.round(x+w/2-25*u),top=y-14,now=performance.now();
 const Q=(c,r,ww,hh,col)=>P(ox+c*u,top+r*u,ww*u,hh*u,col);
 const ST='#8e7c72',SH='#6e5e58',SL='#ae9c8e',IR='#3e3644',IH='#64586c',IL='#7e7288',ID='#2a2430';
 // 아궁이(돌)
 const rows=Math.ceil((454-top)/u);Q(-7,10,64,rows,OL);Q(-6,11,62,rows,ST);
 for(let r=11;r<rows;r+=5){Q(-6,r+4,62,1,SH);const off=((r-11)/5)%2?0:5;for(let c=-6+off;c<56;c+=10){Q(c,r,1,4,SH);Q(c+1,r,Math.min(8,55-c),1,SL)}}
 // 아궁이 입구 + 불
 Q(12,23,26,10,OL);Q(13,24,24,9,'#2a1418');Q(13,24,24,1,'#4a2a22');
 for(let c=14;c<36;c+=2){const h=3+Math.round(2.4*Math.sin(now/110+c*1.7)+Math.sin(now/53+c));Q(c,33-h,2,h,'#e8542a');Q(c,33-Math.max(1,h-2),2,Math.max(1,h-2),'#ffa040');if(h>4)Q(c,32,2,1,'#ffe07a')}
 for(let i=0;i<3;i++){const p=((now/700+i/3)%1);Q(18+i*6+Math.round(Math.sin(p*7+i)),Math.round(30-p*8),1,1,p<.6?'#ffd36a':'#ff7a3a')}
 // 몸통(둥글게)
 for(let r=10;r<=21;r++){const hw=Math.round(23*Math.sqrt(Math.max(0,1-((r-9)/13.2)**2)));Q(25-hw-1,r,2*hw+2,1,OL);Q(25-hw,r,2*hw,1,IR);Q(25-hw+1,r,2,1,IH);Q(25+hw-3,r,2,1,ID)}
 {const hw=Math.round(23*Math.sqrt(1-(13/13.2)**2));Q(25-hw,22,2*hw,1,OL)}
 Q(5,11,3,4,IL);Q(6,15,2,2,IH);
 // 날개(솥전)
 Q(-3,7,56,3,OL);Q(-2,8,54,1,IR);Q(-2,8,54,1,IH);Q(0,8,8,1,IL);Q(-3,9,56,1,OL);
 // 어깨 + 아가리
 Q(1,1,48,6,OL);Q(2,5,46,2,IR);Q(3,5,6,1,IH);Q(2,1,46,4,'#564c5c');
 const soup=full?'#f6eedc':'#eadcc2',sh=full?'#fffaf0':'#f6ecd8';
 Q(4,2,42,2,soup);Q(6,1,38,1,soup);Q(6,4,38,1,soup);Q(8,2,14,1,sh);Q(2,0,46,1,OL);
 for(let i=0;i<4;i++){const p=((now/900+i*.27)%1);if(p<.5)Q(10+i*9+Math.round(p*4),3-(p<.25?0:1),1,1,'#ffffff')}}

/* ① 부뚜막: 강아지는 부뚜막 뒤에 서고, 작은 가마솥은 부뚜막 구멍에 걸침 */
const BT=300;let PC=null;
const STN=(()=>{const o=[];let y=BT+20,row=0;while(y<454+24){let x=-((row*17)%30);while(x<390){const R=Math.sin(x*12.9+y*78.2)*43758.5,f=R-Math.floor(R),w=30+Math.round(f*20),h=14+Math.round(((f*7)%1)*5);o.push([x,y,w,h,f]);x+=w+3}y+=17;row++}return o})();
function buttumak(t){const S=P,now=t;
 // 윗면: 매끈하게 바른 흙
 S(0,BT-2,390,3,OL);S(0,BT+1,390,13,'#cfa070');S(0,BT+1,390,2,'#e8c290');S(0,BT+3,390,1,'#dcb07e');
 for(let x=4;x<390;x+=19){const k=(x*7)%5;S(x,BT+6+k%3,6+k,1,'#bf9060');if(k>2)S(x+9,BT+9,2,1,'#e0b884')}
 S(0,BT+13,390,2,'#8a5e3c');S(0,BT+15,390,2,OL);
 // 앞면: 흙에 박은 돌
 const FE=gx===g?Math.min(VEB,18):0;// 아래로 늘어난 만큼 아궁이도 이어서
 S(0,BT+17,390,454-BT-17+FE,'#9c6e48');
 for(const [x,y,w,h,f] of STN){const c=f<.33?'#c2946a':f<.66?'#b48660':'#cfa278';S(x+1,y,w-2,h,'#6e4a34');S(x,y+1,w,h-2,'#6e4a34');S(x+1,y+1,w-2,h-2,c);S(x+2,y+1,w-4,1,'#e0b88a');S(x+1,y+h-2,w-2,1,'#9a6e4a');if(f>.5)S(x+Math.round(w*f*.6)+3,y+4,2,2,'#a87c54')}
 // 아궁이 입구(아치) + 그을음
 for(let i=0;i<14;i++){const R=Math.sin(i*41.3)*999,f=R-Math.floor(R);S(150+Math.round(f*90),BT+50+(i%4)*4,6,4,'rgba(40,22,18,.35)')}
 S(123,BT+62,144,4,OL);S(119,BT+66,152,90+FE,OL);S(127,BT+58,136,4,OL);S(123,BT+66,144,90+FE,'#2a1418');S(131,BT+62,128,4,'#3a221c');S(123,BT+66,144,6,'#40261e');
 for(const x of [119,263])for(let y=BT+70;y<454+FE;y+=18){S(x-2,y,12,14,'#6e4a34');S(x-1,y+1,10,12,'#b48660');S(x,y+1,8,1,'#e0b88a')}
 // 불
 for(let x=127;x<263;x+=8){const h=14+Math.round(6*Math.sin(now/110+x*.9)+3*Math.sin(now/53+x));S(x,454-h,8,h,'#e8542a');S(x,454-Math.max(4,h-8),8,Math.max(4,h-8),'#ffa040');if(h>18)S(x,450,8,4,'#ffe07a')}
 for(let i=0;i<4;i++){const q=((now/700+i/4)%1);S(150+i*26+Math.round(Math.sin(q*7+i)*4),Math.round(444-q*48),4,4,q<.6?'#ffd36a':'#ff7a3a')}
 // 아궁이 불빛이 부뚜막 앞면에 번짐
 const fl=.34+.06*Math.sin(now/120)+.03*Math.sin(now/47);const gr=gx.createRadialGradient(195,440,20,195,440,200);gr.addColorStop(0,'rgba(255,150,60,'+fl+')');gr.addColorStop(1,'rgba(255,150,60,0)');gx.fillStyle=gr;gx.fillRect(0,BT+15,390,454-BT-15+(gx===g?VEB:0));
 if(gx===g&&VEB>0)floorK(now,FE);
 // 솥 그림자
 gx.fillStyle='rgba(40,20,20,.3)';gx.fillRect(87,BT+11,216,4)}
function floorK(now,FE){const S=P,y0=454;
 // 재받이: 불 밑 재와 숯
 S(123,y0,144,FE,'#24120e');for(let i=0;i<15;i++){const f=.5+.5*Math.sin(now/180+i*1.7);S(127+i*9,y0+2+(i%3)*3,3,3,f>.6?'#ff8a3a':f>.3?'#c8401e':'#5a2418')}
 if(FE<18)return;
 // 아궁이 문턱돌
 S(113,y0+FE-3,164,3,OL);S(113,y0+FE,164,9,'#8a6a52');S(114,y0+FE,162,2,'#b89474');S(130,y0+FE+4,20,1,'#6e5040');S(220,y0+FE+5,26,1,'#6e5040');S(113,y0+FE+9,164,3,OL);
 // 흙바닥(밟아 다진 흙)
 const fy=y0+FE+12;S(0,fy,390,VEB,'#5e4030');S(0,fy,390,3,'#3e2a20');
 for(let k=0;k<60;k++){const R=Math.sin(k*12.7)*999,f=R-Math.floor(R);S(Math.round(f*130)*3,fy+6+((k*23)%Math.max(6,VEB-FE-16)),k%3?3:6,3,k%2?'#6e4c38':'#523828')}
 // 왼쪽: 장작 더미(나무 단면)
 const log=(x,y)=>{S(x,y,18,18,OL);S(x+3,y+3,12,12,'#c8945a');S(x+3,y+3,12,3,'#dcae74');S(x+6,y+6,6,6,'#a8743e');S(x+8,y+8,2,2,'#8a5a30');S(x+15,y+3,3,12,'#6e4a34')};
 for(let r=0;r<3;r++)for(let k=0;k<4-r;k++)log(12+k*18+r*9,fy+30-r*15);
 S(6,fy+48,84,3,'rgba(30,16,12,.5)');
 // 오른쪽: 짚단 + 부지깽이
 {const x=300,y=fy+6;S(x,y,36,36,OL);S(x+3,y+3,30,30,'#d8b26a');for(let i=x+4;i<x+33;i+=3)S(i,y+3,1,30,i%2?'#b48a44':'#ecc886');S(x,y+15,36,3,'#9a7040')}
 for(let i=0;i<14;i++)S(286-i*3,fy+42-i*3,6,6,i<2?'#3a2018':'#7a4a30');
 // 가운데: 흰 고무신 한 켤레
 {const x=228,y=fy+30;for(const d of [0,21]){S(x+d,y,18,9,OL);S(x+d+3,y+3,12,3,'#eeeaf4');S(x+d+3,y+6,12,3,'#c8c4d8');S(x+d+6,y,6,3,'#2a2030')}}}
function potTop(){if(!PC){PC=document.createElement('canvas');PC.width=390;PC.height=454}const k=gx;gx=PC.getContext('2d');gx.clearRect(0,0,390,454);pot(95,296,200,false);gx=k;gx.drawImage(PC,0,282,390,42,0,282,390,42)}
function kitchen(t,closed,stir,dy,lf){nightBG(t,false,true);const st=stir!=null;dogBust(t,closed,null,dy,st?(Math.sin(stir)>0?1:0):lf);buttumak(t);potTop();
 if(st){const lift=Math.sin(stir)>0?1:0,OY=DOY+dy*DS,x0=DOX+10*DS,y0=OY+(35-lift)*DS-4,x1=178+Math.round(Math.sin(stir)*8),y1=291,n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/3));
  gx.fillStyle='rgba(60,40,30,.35)';gx.fillRect(x1-10,y1+1,20,3);// 국자 테(국물 속)
  P(x1-9,y1-2,18,4,'#4a3020');P(x1-8,y1-1,16,2,'#c8a06a');P(x1-6,y1-1,6,1,'#f0d49a');
  for(let i=0;i<=n;i++){const x=Math.round((x0+(x1-x0)*i/n)/3)*3,y=Math.round((y0+(y1-y0)*i/n)/3)*3;P(x-3,y-3,9,9,OL)}
  for(let i=0;i<=n;i++){const x=Math.round((x0+(x1-x0)*i/n)/3)*3,y=Math.round((y0+(y1-y0)*i/n)/3)*3;P(x,y-3,3,6,'#b07a48');P(x-3,y-3,3,3,'#d8a46a')}}}
/* 벽에 붙인 소원 쪽지(픽셀) */
const NOTEPX=['.....rr.......','....rrrr......','oooooooooooo..','opppppppppppo.','oplllllllllpo.','opppppppppppo.','opllllllllppo.','opppppppppppo.','oplllllllpppo.','opppppppppppo.','opllllllllppo.','opppppppppppo.','oppppppphhppo.','opppppphhhhpo.','oppppppphhppo.','opppppppppsso','oooooooooosso.','..........oo..'],NOTEP={o:'#5a3a30',p:'#fff6e2',l:'#c8b496',r:'#d9533c',h:'#e8707a',s:'#e8d6b0'};
/* 픽셀 스프라이트(문자 지도) */
function pm(map,pal,x,y,U,c2){const c=c2||gx;for(let r=0;r<map.length;r++)for(let q=0;q<map[r].length;q++){const col=pal[map[r][q]];if(col){c.fillStyle=col;c.fillRect(Math.round(x+q*U),Math.round(y+r*U),U,U)}}}
const TTEOK=['..ooooo..','.ohhfffo.','ohffffffo','offffffso','.ossssso.','..ooooo..'],TTP={o:'#a8957c',f:'#fffcf4',h:'#ffffff',s:'#ebe0cc'};
const PA_F=['.ooo.','oglgo','olhlo','oglgo','.ooo.'],PA_S=['.ooo.','ogggo','.ooo.'],PA_L=['.ooooo.','oglhlgo','.ooooo.'],PAP={o:'#2f7a34',g:'#6cbc48',l:'#d6f0a0',h:'#9cd070'};
const JIDAN=['oooooo','oyyyyo','oooooo'],JDP={o:'#c8901e',y:'#ffd75a'},GIM=['kk.','kkk'],GIP={k:'#1e1c22'},MEAT=['ooo','obo','ooo'],MTP={o:'#5a2e1e',b:'#9a5a38'};
/* 떡국 그릇: 게임 떡국 아이콘처럼 파란 그릇 + 소복한 떡국 */
let BW=null;
function bowlSprite(){const W=62,H=36,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const BO='#5a3a30',CR='#fff6e2',CS='#f5dfae',CW='#fffdf6',BL='#5b86c8',BD='#46649a';
 const ins=(i,r)=>{if(r<0||r>=H||i<0||i>=W)return 0;const dx=i-30.5;
  if((dx/30)**2+((r-13)/12)**2<=1)return 1;if(r>=13&&(dx/30)**2+((r-13)/19)**2<=1)return 1;if(r>=28&&r<=34&&Math.abs(dx)<=12)return 1;return 0};
 const soup=(i,r)=>((i-30.5)/28)**2+((r-12.5)/10.5)**2<=1&&r<=20;
 const px=(i,r,col)=>{x.fillStyle=col;x.fillRect(i,r,1,1)};
 for(let r=0;r<H;r++)for(let i=0;i<W;i++){if(!ins(i,r))continue;const dx=i-30.5;
  if(!ins(i-1,r)||!ins(i+1,r)||!ins(i,r-1)||!ins(i,r+1)){px(i,r,BO);continue}
  if(soup(i,r)){const e=((i-30.5)/28)**2+((r-12.5)/10.5)**2;px(i,r,e>.8?CR:(r>16?CS:CW));continue}
  if(r>=30){px(i,r,BD);continue}
  if(r===29){px(i,r,BO);continue}
  let col=BL;if(soup(i,r-1)||soup(i,r-2)&&Math.abs(dx)>12)col=Math.abs(dx)>10?'#ffffff':BL;if(dx>22&&r>20)col=BD;px(i,r,col)}
 // 떡(아이콘처럼 하얀 타원 + 연노랑 그림자)
 const tt=(i,r)=>{x.fillStyle=CS;x.fillRect(i,r+2,6,1);x.fillRect(i-1,r+1,1,1);x.fillRect(i+6,r+1,1,1);x.fillStyle=CW;x.fillRect(i+1,r,4,1);x.fillRect(i,r+1,6,1);x.fillStyle='#ffffff';x.fillRect(i+1,r,2,1)};
 [[8,9],[15,6],[23,4],[31,5],[39,6],[46,9],[11,13],[19,11],[27,9],[35,10],[43,13],[16,16],[25,14],[33,15],[40,17],[22,18]].forEach(q=>tt(...q));
 for(const [i,r] of [[20,8],[22,8],[28,13],[30,13],[38,9],[13,11]]){x.fillStyle='#5f8f4a';x.fillRect(i,r,2,1)}
 for(const [i,r] of [[37,13],[39,13],[41,13],[29,7],[31,7]]){x.fillStyle='#ffd35a';x.fillRect(i,r,2,1)}
 for(const [i,r] of [[34,8],[24,12]]){x.fillStyle='#d9533c';x.fillRect(i,r,1,1)}
 for(const [i,r] of [[32,11],[27,16],[18,14]]){x.fillStyle='#3a3030';x.fillRect(i,r,2,1)}
 return c}
function bowlPx(cx,top,u){if(!BW)BW=bowlSprite();const w=62*u;
 for(let k=0;k<3;k++)P(cx-w/2+u*(12+k*4),top+(33+k)*u,w-u*(24+k*8),u,'rgba(30,14,20,'+(.24-k*.06)+')');
 gx.drawImage(BW,0,0,62,36,Math.round(cx-w/2),top,w,36*u)}
function jangpan(y0){if(VEB<=0||gx!==g)return;
 P(0,y0,390,3,OL);P(0,y0+3,390,9,'#6e3424');P(0,y0+3,390,2,'#8a4430');P(0,y0+12,390,3,OL);
 // 상다리(호족반 다리처럼 살짝 휜)
 for(const x of [24,342]){const h=Math.min(VEB,60);for(let i=0;i<h;i+=3){const bow=Math.round(Math.sin(i/h*3.1)*4)*(x<195?-1:1);P(x+bow-3,y0+15+i,30,3,OL);P(x+bow,y0+15+i,24,3,i<6?'#8a4430':'#6e3424');P(x+bow,y0+15+i,6,3,'#a05238')}}
 // 장판(콩댐 기름 먹인 노란 바닥)
 const fy=y0+15;gx.globalCompositeOperation='destination-over';P(0,fy,390,VEB,'#d09a48');gx.globalCompositeOperation='source-over';
 for(let y=fy+24;y<y0+VEB+12;y+=33){P(0,y,390,3,'#b07c34');for(let x=((y/33)|0)%2*60;x<390;x+=120)P(x,y-30,3,30,'#b8843a')}
 for(let k=0;k<10;k++)P(((k*83)%360)+6,fy+9+((k*37)%Math.max(9,VEB-12)),24,3,'#e2b45e')}
function bowlScene(t,k){// 소반 위 떡국 한 그릇
 nightBG(t);const u=4,Q=(a,b,w,h,c)=>P(a*u,b*u,w*u,h*u,c);
 jangpan(460);Q(0,49,98,66,'#8a4430');Q(0,49,98,1,OL);Q(0,50,98,1,'#b4623e');Q(0,51,98,1,'#a05238');for(let r=58;r<114;r+=9){Q(0,r,98,1,'#743626');Q((r*7)%80,r+3,10,1,'#9a5034')}
 // 김치 종지
 Q(4,72,18,6,OL);Q(5,73,16,4,'#fbf7f0');Q(5,76,16,1,'#e2dace');Q(7,71,12,3,OL);Q(8,71,10,2,'#d8402e');Q(9,70,3,2,'#e86a4a');Q(14,70,3,1,'#f08a5a');Q(10,71,2,1,'#ff9a7a');
 bowlPx(195,196,4);
 // 숟가락·젓가락
 Q(80,58,13,1,OL);Q(80,59,13,1,'#cfd2dc');Q(80,60,13,1,OL);Q(75,57,6,4,OL);Q(76,58,4,2,'#e4e6ee');Q(76,58,2,1,'#ffffff');
 Q(78,64,18,1,'#7a5430');Q(78,65,18,1,'#c8a06a');Q(79,67,17,1,'#7a5430');Q(79,68,17,1,'#c8a06a');
 steam(195,236,150,k,t)}
/* ② 확대 컷: ①과 똑같은 구도(강아지 뒤·가마솥 앞)를 그대로 3배 정수 확대. 떡은 앞발로 쥐었다가 솥에 살며시 넣음 */
const rot90=m=>{const H=m.length,W=Math.max(...m.map(r=>r.length));const o=[];for(let c=0;c<W;c++){let r='';for(let k=H-1;k>=0;k--)r+=(m[k][c]||'.');o.push(r)}return o};
const BOT=['..dd..','..cc..','.dccd.','.doo..','doooo d','dlooood','dlwwwod','dlwwwod','dloooo d','dloooo d','.dddddd'].map(r=>r.replace(/ /g,'')),BTP={d:OL,c:'#8a5a3a',o:'#d89a38',l:'#f4c868',w:'#fff4dc'};
const BOTR=rot90(BOT);
const TS=['.ooooo.','ohhfffo','offfsso','.ooooo.'];// 떡 한 조각(솥 안에 뜬 모양)
const ZX0=112,ZY0=178,ZK=3;// 잘라 올 곳(130×151) → 3배
let ZC=null,zc=null;
const HX=139,HY=255;// 앞발 끝(①의 좌표)
const TT=[[152,290],[176,293],[201,289],[128,295],[224,292]],TD=.62,TA=.5;
const PK=[...Array(12)].map((_,i)=>{const R=Math.sin(i*91.7)*9999,f=R-Math.floor(R),R2=Math.sin(i*33.1)*9999,f2=R2-Math.floor(R2);return [122+f*108,287+f2*8,i*.07,f-.5]});
function drawClose(t,u){if(!ZC){ZC=document.createElement('canvas');ZC.width=390;ZC.height=454;zc=ZC.getContext('2d');zc.imageSmoothingEnabled=false}
 const OI=TA+TT.length*TD+.25,PI=OI+1.7;
 let lift=0,hold=-1;
 TT.forEach((_,i)=>{const q=(u-TA-i*TD)/TD;if(q>=0&&q<.38){lift=1;hold=i}});
 const oil=u>=OI&&u<OI+1.45;if(oil)lift=1;
 for(let j=0;j<3;j++){const q=(u-PI-j*TD)/TD;if(q>=0&&q<.38)lift=1}
 gx=zc;zc.clearRect(0,0,390,454);kitchen(t,(t%3000)<130,null,0,lift);
 const bob=i=>(((t/650+i*.7)|0)%2);
 // 떡: 쥠 → 살며시 내려놓음 → 퐁(작은 물결) → 천천히 자리 잡음
 TT.forEach(([fx,fy],i)=>{const q=(u-TA-i*TD)/TD;if(q<0)return;
  if(q<.38){pm(TS,TTP,HX-7,HY-4-lift*0,2,zc);return}
  const lx=HX+(i%3-1)*5,ly=290;
  if(q<.72){const k=(q-.38)/.34,e=k*k;pm(TS,TTP,Math.round(HX-7+(lx-HX)*e),Math.round(HY-4+(ly-HY)*e),2,zc);return}
  const k=Math.min(1,(q-.72)/2.4),e=k*(2-k),x=lx+(fx-lx)*e,y=ly+(fy-ly)*e;
  if(q<1.1){const r=Math.round((q-.72)*22);gx.fillStyle='#fffaf0';for(const d of [-1,1]){P(x+d*(8+r),y+1,2,1,'#fffaf0');P(x+d*(5+r),y-1,1,1,'#ffffff')}}
  pm(TS,TTP,Math.round(x-7),Math.round(y-4+bob(i)),2,zc)});
 // 참기름 한 방울
 const OX=HX+18;// 기울인 병 주둥이 x
 if(oil){if(u<OI+.4)pm(BOT,BTP,HX-14,HY-35,4,zc);else pm(BOTR,BTP,HX-26,HY-15,4,zc);
  if(VD)zc.drawImage(VD,6,33,4,4,DOX+6*DS,DOY+(33-lift)*DS,4*DS,4*DS);// 앞발이 병을 감싸 쥠(앞발을 병 위에 다시 그림)
  if(u>OI+.55){const q=Math.min(1,(u-OI-.55)/.4);if(q<1){const y=HY-3+(292-HY+3)*q*q;P(OX-1,y,3,3,'#e8b030');P(OX-1,y,1,1,'#fff0a0')}}}
 if(u>OI+.95){const a=Math.min(1,(u-OI-.95)/.4);zc.globalAlpha=a*.9;for(const [dx,dy] of [[-2,0],[2,0],[-1,-1],[1,-1],[-1,1],[1,1],[0,0],[0,-1],[0,1],[-1,0],[1,0]])P(OX+dx*2,292+dy,2,1,(Math.abs(dx)<=1&&dy==0)?'#ffe48a':'#f2c050');zc.globalAlpha=1}
 // 파: 떡처럼 앞발로 한 줌씩 쥐었다가 살며시 내려놓음(세 번)
 if(u>PI)PK.forEach(([cx,cy],i)=>{const j=(i/4)|0,q=(u-PI-j*TD)/TD;if(q<0)return;
  const hx=HX-5+(i%4)*3,hy=HY-1+(i%2)*2,lx=HX-6+(i%4)*4,ly=289+(i%3);
  if(q<.38){pm(i%2?PA_S:PA_L,PAP,hx-2,hy-1,1,zc);return}
  if(q<.72){const k=(q-.38)/.34,e=k*k;pm(i%2?PA_S:PA_L,PAP,Math.round(hx-2+(lx-hx)*e),Math.round(hy-1+(ly-hy)*e),1,zc);return}
  const k=Math.min(1,(q-.72)/1.6),e=k*(2-k);pm(PA_L,PAP,Math.round(lx+(cx-lx)*e-3),Math.round(ly+(cy-ly)*e-1+bob(i+3)),1,zc)});
 nightLight(t);gx=g;g.drawImage(ZC,ZX0,ZY0-VY0/3,130,VHH/3,0,-VY0,130*ZK,VHH);
 steam(195,330,260,Math.min(1,u/2),t)}
function drawAnim(t){const v=(t-anim.t0)/1000;const T=[0,3.4,11.4,14.2,20.7];
 if(v<T[1]){// ① 바스트샷: 떡국 젓기
  kitchen(t,(t%3200)<140,t/520,((t/700)|0)%2);nightLight(t);steam(195,282,180,Math.min(.55,v),t)}
 else if(v<T[2]){// ② 클로즈업: 솥 안 + 앞발 — 떡 → 참기름 한 방울 → 파
  const u=v-T[1];nightBG(t);drawClose(t,u)}
 else if(v<T[3]){bowlScene(t,1)}// ③ 떡국 한 그릇
 else{// ④ 한 숟갈 → 눈 감고 → 화면 까매지며 "...엄마 맛이다."
  const u=v-T[3];nightBG(t,true);const sip=(u>.15&&u<.45)||(u>.7&&u<1)?1:0;dogBust(t,u>1.25,null,6+sip);
  {jangpan(455);const Q=(a,b,w,h,c)=>P(a*5,b*5,w*5,h*5,c);Q(0,66,78,25,'#8a4430');Q(0,66,78,1,OL);Q(0,67,78,1,'#b4623e');for(let r=72;r<91;r+=6)Q(0,r,78,1,'#743626')}gx.fillStyle='rgba(30,14,20,.28)';gx.fillRect(100,335,190,5);gx.fillStyle='rgba(30,14,20,.14)';gx.fillRect(110,340,170,4);bowlPx(195,318,4);
  steam(195,316,200,u<1.6?.6:.3,t);
  const k=Math.max(0,Math.min(1,(u-1.8)/1));if(k>0){gx.fillStyle='rgba(12,8,20,'+k+')';gx.fillRect(0,-VY0,390,VHH)}
  const q=Math.max(0,Math.min(1,(u-3)/1.2));if(q>0){gx.globalAlpha=q;gx.fillStyle='#fbf3e4';gx.font='bold 22px "Noto Sans KR",sans-serif';gx.textAlign='center';gx.fillText('...엄마 맛이다.',195,(VHH/2|0)-VY0);gx.textAlign='left';gx.globalAlpha=1}}
 // 장면 사이 짧게 어두워졌다 밝아짐
 let d=9;for(const b of T.slice(1,4))d=Math.min(d,Math.abs(v-b));if(d<.25){gx.fillStyle='rgba(20,14,36,'+(1-d/.25)+')';gx.fillRect(0,-VY0,390,VHH)}
 if(v>T[4]&&!anim.fin){anim.fin=1;anim.done()}}
