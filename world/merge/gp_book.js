/* ===== 훈장님 화보집 「훈장님의 리즈 시절」 =====
   찢어진 6쪽: 0 표지(용 사장님이 갖고 있음) · 1 기니의 효능 · 2~5 사진. 1~5쪽은 마을 길가에 떨어져 있어 해금 전에도 주울 수 있음.
   저장: sv_gpb2 = [찾은 쪽 번호]. 사진 5장은 빌드 때 JPEG 한 장(1200×2100: 위 2×2 정사각 600, 아래 표지 1200×900)으로 묶여 @GP_SHEET@ 자리에 들어감 */
window.__GPB_VER=2;
(function(){
const SHEET='@GP_SHEET@';
const SPOT=[null,[298,600],[228,250],[1148,508],[234,824],[688,820]];   // 쪽 번호별 위치(0=표지는 용 사장님)
const PG=[
 {en:'PEEK-A-BOO',h:'코끝 클로즈업, 숨 참으세요',t:'이불 너머로 살짝.\n이 각도는 훈장님이 직접 골랐다는 후문.'},
 {en:'THE LOOK',h:'정면 승부',t:'흑백이 또렷한 이목구비.\n볼살 한 줌까지 계산된 비주얼.'},
 {en:'KNIT LADY',h:'니트 입은 그녀',t:'겨울엔 역시 꽈배기 니트.\n"따뜻하면 그만이에요." — 훈장님'},
 {en:'LAZY AFTERNOON',h:'나른한 오후의 눈빛',t:'반쯤 감긴 눈, 담요 위의 여유.\n이번 호의 마지막 컷.'}];
const got=()=>LS('sv_gpb2')||[];
const NP=6,onMap=()=>got().filter(k=>k>=1).length;
/* 정사각 사진 i(0~3) → 시트 위치(원본 비율 그대로, 늘이지 않음) */
const SQ=i=>`background-size:200% 350%;background-position:${i%2?100:0}% ${i>1?40:0}%`;
const COV='background-size:100% 233.333%;background-position:0 100%';

/* ---------- 행낭 아이템 ---------- */
let ICON='';
const nm=()=>got().length>=NP?'훈장님 화보집':'찢어진 화보';
const ds=()=>got().length>=NP?'기니 훈장님이 아끼는 보물 1호. 누르면 펼쳐 봐요.':'기니 훈장님 사진이다. 어디서 온 걸까?';
const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(8,4,48,56);x.drawImage(im,150,1200,900,900,10,16,44,42);
  x.fillStyle='#d8243c';x.fillRect(10,6,44,10);x.fillStyle='#ffe600';x.fillRect(10,16,44,2);
  x.strokeStyle='#3b2422';x.lineWidth=2;x.strokeRect(8,4,48,56);ICON=c.toDataURL();upCat()}catch(e){}};im.src=SHEET;
function upCat(){const r=(window.__CAT||[]).find(q=>q.id==='gp_book');if(r){r.nm=nm();r.d=ds();if(ICON)r.icon=ICON}}
function addCat(){const CAT=window.__CAT;if(!CAT)return false;if(!CAT.some(c=>c.id==='gp_book'))CAT.push({id:'gp_book',nm:nm(),d:ds(),cat:'deco',icon:ICON,price:0,own:0});upCat();return true}
(function w(){if(!addCat())setTimeout(w,500)})();
(function w(){if(typeof SnowInventory==='undefined'||!SnowInventory.open)return setTimeout(w,500);if(SnowInventory.open.__gp)return;const o0=SnowInventory.open;
 const f=function(opt){opt=opt||{};const s0=opt.onSelect;return o0.call(this,Object.assign({},opt,{onSelect:it=>{if(s0)s0(it);if(it&&it.id==='gp_book'){try{SnowInventory.close()}catch(_){}setTimeout(()=>openBook(),120)}}}))};f.__gp=1;SnowInventory.open=f})();

/* ---------- 길가에 떨어진 찢어진 쪽 ---------- */
let say=null;
function add(i){const a=got();if(a.includes(i))return false;a.push(i);LS('sv_gpb2',a);if(!inv.gp_book){inv.gp_book=1;LS('sv_inv',inv)}upCat();try{hudUp()}catch(_){}return true}
function pick(i){if(!add(i))return;try{chime()}catch(_){}say={t:'…기니 훈장님의 사진이다.\n어디서 온 거지?',u:performance.now()+3200}}
function bub(x,y,t){g.save();g.font='700 7px "Noto Sans KR","Apple SD Gothic Neo",sans-serif';const ls=t.split('\n'),w=Math.round(Math.max(...ls.map(l=>g.measureText(l).width))+8),h=ls.length*9+5,bx=Math.round(x-w/2),by=Math.round(y-h);
 g.fillStyle='#733d2f';g.fillRect(bx-1,by,w+2,h);g.fillRect(bx,by-1,w,h+2);g.fillStyle='#fffaf0';g.fillRect(bx,by,w,h);g.fillRect(Math.round(x)-1,by+h,3,2);g.fillStyle='#733d2f';g.fillRect(Math.round(x),by+h+2,1,1);
 g.fillStyle='#4a3040';g.textBaseline='middle';g.textAlign='center';ls.forEach((l,k)=>g.fillText(l,Math.round(x),by+7+k*9));g.restore()}
(function w(){const d0=window.__wqDraw;if(!window.__WQ_VER&&!d0)return setTimeout(w,400);
 window.__wqDraw=function(E,t,vis){if(d0)d0(E,t,vis);if(!window.__rdy||window.__introOn)return;const a=got(),T=performance.now();
  if(say){if(T>say.u)say=null;else E.push({sy:1e6,d:()=>bub(p.x,p.y-34,say.t)})}
  SPOT.forEach((s,i)=>{if(!s||a.includes(i))return;const [x,y]=s;
   if(!window.__talk&&!document.querySelector('#gpBook.on')&&Math.abs(p.x-x)<11&&Math.abs(p.y-y)<10){pick(i);return}
   if(!vis(x-14,y-20,x+14,y+6))return;const fl=Math.round(Math.sin(T/700+i*1.7)*1);
   E.push({sy:y-6,d:()=>{const P=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(a,b,w,h)},X=Math.round(x)-6,Y=Math.round(y)-12;
    g.fillStyle='rgba(60,40,80,.22)';g.fillRect(X,Math.round(y)-1,13,2);
    /* 바닥에 떨어진 찢어진 종이 한 장(오른쪽 위가 뜯김) */
    P(X,Y+fl,9,11,'#3b2422');P(X+9,Y+2+fl,3,9,'#3b2422');P(X+9,Y+1+fl,1,1,'#3b2422');P(X+1,Y+1+fl,8,9,'#fffaf3');P(X+9,Y+3+fl,2,7,'#fffaf3');
    P(X+2,Y+3+fl,6,5,'#d9d2d6');P(X+3,Y+4+fl,4,3,'#1e1a22');P(X+4,Y+4+fl,2,2,'#fffaf3');P(X+4,Y+6+fl,2,1,'#f2a8b8');// 흑백 기니 사진
    P(X+2,Y+9+fl,7,1,'#c8243c');
    const tw=.5+.5*Math.sin(T/380+i*2.1);g.globalAlpha=tw;P(X+13,Y-2+fl,2,2,'#fff6c0');P(X-3,Y+5+fl,2,2,'#ffe0f0');g.globalAlpha=1}})})}})();
window.__gpb={got,NP,onMap,MAPN:5,add:i=>{add(i);upCat()},open:p=>openBook(p),SPOT};

/* ---------- 표지: 픽셀 글자(SnowText를 작은 크기로 그린 뒤 알파 임계값으로 각지게) ---------- */
const CW=150,CH=200,PY=50,PH=112.5;   // 표지 논리 해상도(3:4) · 사진 띠(4:3 원본 비율)
const SERIF='Didot,"Bodoni 72","Bodoni MT","Times New Roman",Georgia,serif';
function pxMask(txt,size,wt,fam){const U=4,c=document.createElement('canvas');const q=c.getContext('2d');const f=`${wt||700} ${size*U}px ${fam||'SnowText,"Noto Sans KR",sans-serif'}`;q.font=f;
 const w=Math.ceil(q.measureText(txt).width/U)+4,h=Math.ceil(size*1.3)+4;c.width=w*U;c.height=h*U;q.font=f;q.textBaseline='middle';q.fillStyle='#000';q.fillText(txt,2*U,h*U/2);
 const d=q.getImageData(0,0,w*U,h*U).data,m=new Uint8Array(w*h),th=size<=13?.4:.45;   // 4배로 그려서 칸마다 덮인 비율로 판정(작은 한글도 획이 살아남)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let a=0;for(let j=0;j<U;j++)for(let i=0;i<U;i++)a+=d[((y*U+j)*w*U+x*U+i)*4+3];m[y*w+x]=a/(U*U*255)>th?1:0}return{w,h,m}}
function dil(M){const{w,h,m}=M,o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x])for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const X=x+b,Y=y+a;if(X>=0&&Y>=0&&X<w&&Y<h)o[Y*w+X]=1}return{w,h,m:o}}
function blit(q,M,x,y,c){q.fillStyle=c;for(let j=0;j<M.h;j++)for(let i=0;i<M.w;i++)if(M.m[j*M.w+i])q.fillRect(x+i,y+j,1,1)}
/* txt를 (x,y=가운데 높이)에 찍음. al: 'l'|'c'|'r', st: 테두리색, sh: 그림자색 */
function pt(q,txt,x,y,size,fill,st,sh,al,wt,fam){const M=pxMask(txt,size,wt,fam),D=st||sh?dil(M):null;let X=al==='c'?Math.round(x-M.w/2):al==='r'?Math.round(x-M.w):Math.round(x);const Y=Math.round(y-M.h/2);
 if(sh)blit(q,st?D:M,X+1,Y+1,sh);if(st)blit(q,D,X,Y,st);blit(q,M,X,Y,fill);return M.w-4}
function burst(q,cx,cy,r,c,e){for(let y=-r-3;y<=r+3;y++)for(let x=-r-3;x<=r+3;x++){const a=Math.atan2(y,x),R=r+2.6*Math.cos(a*12);const d=Math.hypot(x,y);if(d<=R+1.2){q.fillStyle=d>R-0.2?e:c;q.fillRect(cx+x,cy+y,1,1)}}}
const PX0=38,PY0=40,PW0=112,PH0=84;   // 표지 사진 칸(4:3 원본 비율)
function dots(q,x0,y0,w,h,c){q.fillStyle=c;for(let y=y0;y<y0+h;y+=3)for(let x=x0+((y-y0)/3%2?1:0);x<x0+w;x+=3)q.fillRect(x,y,1,1)}
function drawCover(cv){const q=cv.getContext('2d');cv.width=CW;cv.height=CH;q.clearRect(0,0,CW,CH);
 /* 윗단: 빨간 띠 + 노란 바탕 제호 */
 q.fillStyle='#ffe600';q.fillRect(0,0,CW,PY0);dots(q,0,12,CW,28,'#f6cf00');
 q.fillStyle='#d8243c';q.fillRect(0,0,CW,12);
 pt(q,'설날 특대호',4,6.5,10,'#fff',null,null,'l',500);pt(q,'제1호',CW-4,6.5,10,'#ffe600',null,null,'r',500);
 pt(q,'월간 훈-장',CW/2,26.5,24,'#ff2626','#fff','#2a1010','c',900);
 q.fillStyle='#2a1010';q.fillRect(0,PY0-1,CW,1);
 /* 왼쪽 주황 기둥 + 세로 글씨 */
 q.fillStyle='#f7931e';q.fillRect(0,PY0,PX0,PH0);q.fillStyle='#d86f08';q.fillRect(PX0-2,PY0,2,PH0);
 const col=(t,x,y0,sz,f,s)=>[...t].forEach((ch,k)=>pt(q,ch,x,y0+k*(sz+1),sz,f,s,null,'c',900));
 col('요즘기니는',26,PY0+9,13,'#ffee00','#2a1a0a');col('다이래요',11,PY0+16,13,'#fff','#2a1a0a');
 q.fillStyle='#2a1010';q.fillRect(PX0,PY0,1,PH0);
 /* 아랫단: 연노랑 망점 + 자극적인 제목(오른쪽 정렬, 줄마다 따로) */
 const by=PY0+PH0;q.fillStyle='#2a1010';q.fillRect(0,by,CW,1);q.fillStyle='#fff4c2';q.fillRect(0,by+1,CW,CH-by-1);dots(q,0,by+2,CW,CH-by-2,'#f3e2a0');
 pt(q,'단독! 이불 속 사생활',CW-4,by+9,12,'#111',null,null,'r',500);
 q.fillStyle='#111';q.fillRect(22,by+16,CW-22,16);pt(q,"불건전한 볼살 '뽀송'",CW-4,by+24,13,'#ffe600',null,null,'r',500);
 pt(q,'니트 노출 열풍?!',CW-4,by+39,12,'#1d2cff',null,null,'r',500);
 q.fillStyle='#ff3d8f';q.fillRect(42,by+46,CW-46,12);pt(q,'특별부록 · 기니의 효능',CW/2+20,by+52,10,'#fff',null,null,'c',500);
 burst(q,21,by+58,15,'#ffe600','#111');pt(q,'특급!',21,by+58,12,'#d8243c',null,null,'c',500);
 pt(q,'망측 데뷔',CW/2+20,by+67,15,'#1fd06a','#0d5a2a','#fff','c',900)}

/* ---------- 화보집 뷰어: 종이처럼 한 장씩 넘김 ---------- */
const CSS=`#gpBook{position:fixed;inset:0;z-index:9996;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 40%,#3a2a4a,#160f20);font-family:"Noto Sans KR",sans-serif;-webkit-user-select:none;user-select:none}
#gpBook.on{display:flex}
#gpBook .bk{position:relative;width:300px;aspect-ratio:3/4;perspective:1800px}
#gpBook .lf{position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.35,.05,.2,1),opacity .3s .7s}
#gpBook .lf.tn{transform:rotateY(-176deg);opacity:0}
#gpBook .fc,#gpBook .bc{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:3px 9px 9px 3px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45)}
#gpBook .fc{background:#fffaf5}#gpBook .fc:after{content:"";position:absolute;inset:0 auto 0 0;width:16px;background:linear-gradient(90deg,rgba(0,0,0,.18),transparent);pointer-events:none}
#gpBook .bc{transform:rotateY(180deg);background:linear-gradient(90deg,#efe6dc,#fffaf5)}
#gpBook .ph{position:absolute;background-image:var(--gp);background-repeat:no-repeat}
#gpBook .cv{background:#fff4c2!important;container-type:inline-size}#gpBook .cv .ph{left:25.3333cqw;top:26.6667cqw;width:74.6667cqw;height:56cqw}#gpBook .cv canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}
#gpBook .tr{background:repeating-linear-gradient(45deg,#efe8ee 0 8px,#f6f1f5 8px 16px)!important;clip-path:polygon(0 0,100% 0,100% 18%,94% 23%,99% 31%,91% 38%,97% 47%,90% 55%,96% 63%,89% 71%,95% 80%,90% 88%,96% 94%,100% 100%,0 100%)}
#gpBook .tr b{position:absolute;left:0;right:12%;top:44%;text-align:center;font:900 46px Georgia,serif;color:#d6c8d4}
#gpBook .ef{background:linear-gradient(#cfe0ff,#b9d0ff)!important;border:6px solid #8a93a8;box-sizing:border-box;padding:9% 9% 0;font-family:SnowText,"Noto Sans KR",sans-serif;color:#2a2a3a;container-type:inline-size}
#gpBook .ef h3{margin:0;text-align:center;font:700 13cqw/1 SnowText,"Noto Sans KR",sans-serif;letter-spacing:.04em}#gpBook .ef h3 span{color:#d8304a}#gpBook .ef h3 em{color:#1f9a4a;font-style:normal}
#gpBook .ef small{display:block;text-align:right;color:#7a4ab0;font-size:4cqw;margin:0 4% 5% 0}
#gpBook .ef p{margin:0 0 4.5%;font-size:5.4cqw;line-height:1.3}#gpBook .ef p.big{font-size:6cqw;margin-top:7%}
#gpBook .ef .cl{position:absolute;left:7%;bottom:6%;background:#5aa8ff;color:#fff;font:italic 700 6cqw Georgia,serif;padding:3cqw 6cqw;border-radius:50%;box-shadow:0 0 0 2cqw #5aa8ff55;text-shadow:0 1px 0 #2a6ad0}
#gpBook .ef .fd{position:absolute;right:9%;bottom:6%;font-size:13cqw}
#gpBook .in{background:#fff7e8!important;container-type:inline-size}#gpBook .in:before{content:"";position:absolute;left:0;right:0;top:0;height:3.2%;background:#d8243c;box-shadow:0 2px 0 #ffe600}
#gpBook .in .ph{left:7%;right:7%;top:7%;aspect-ratio:1;border:4px solid #fff;box-shadow:0 0 0 2px #3b2422,3px 4px 0 2px #3b2422}
#gpBook .in .tx{position:absolute;left:8%;right:8%;top:76%;color:#3a2432}
#gpBook .in .en{font:italic 900 11px Georgia,serif;letter-spacing:2px;color:#d8243c}
#gpBook .in h3{margin:3px 0 4px;font:900 clamp(17px,6.2cqw,23px)/1.2 SnowText,"Noto Sans KR",sans-serif;white-space:pre-line}
#gpBook .in p{margin:0;font:400 11.5px/1.45 SnowText,"Noto Sans KR",sans-serif;white-space:pre-line;opacity:.85}
#gpBook .in .no{position:absolute;right:8%;top:calc(7% + 8px);font:900 12px SnowText,sans-serif;color:#111;background:#ffe600;border:2px solid #111;padding:1px 6px;z-index:2}
#gpBook .bk2{background:#d8243c!important;color:#fff}#gpBook .bk2 .tx{position:absolute;inset:auto 10% 12% 10%}
#gpBook .bk2 h3{font:900 22px/1.3 SnowText,"Noto Sans KR",sans-serif;margin:6px 0}#gpBook .bk2 p{font-size:12px;line-height:1.6;opacity:.9;margin:0;white-space:pre-line}
#gpBook .bk2 .en{font:italic 900 11px Georgia,serif;letter-spacing:3px;color:#ffe600}
#gpBook .nv{display:flex;align-items:center;gap:14px;color:#f4eaff;font:700 13px sans-serif}
#gpBook .nv button{font:700 15px "Noto Sans KR",sans-serif;background:#fffaf0;color:#733d2f;border:2px solid #733d2f;border-radius:10px;padding:7px 14px}
#gpBook .nv button:disabled{opacity:.35}
#gpBook .hint{color:#cdbfe0;font-size:11px;margin-top:-6px}`;
let ui=null,cur=0,N=0;
function build(){const a=got(),has=i=>a.includes(i);const torn='<div class="fc tr"><b>?</b></div>';
 const pages=[has(0)?'<div class="fc cv"><div class="ph" style="'+COV+'"></div><canvas class="cc"></canvas></div>':torn,
 /* 내지: 기니의 효능(아닐수도…) */
 has(1)?`<div class="fc ef"><h3><span>기니의</span> <em>효능</em></h3><small>(아닐수도...)</small>
  <p>어린이 정서 발달, 어른 월요병<br>예방에 좋습니다</p>
  <p>눈에 부담도 없으며<br>몸과 마음을 말랑하게 해줍니다</p>
  <p>불면 예방, 스트레스, 피부미용에도<br>도움이 되어 특히 바쁜 분들에게<br>적극 추천합니다</p>
  <p class="big">상대의 마음을 녹일 수 있으며<br>간식 시간을 조종할 수 있습니다</p>
  <div class="cl">Guinea Hun</div><div class="fd">🥒🥕</div></div>`:torn];
 PG.forEach((q,i)=>pages.push(has(i+2)?`<div class="fc in"><div class="ph" style="${SQ(i)}"></div><div class="no">${i+1}</div><div class="tx"><div class="en">${q.en}</div><h3>${q.h}</h3><p>${q.t}</p></div></div>`:torn));
 pages.push(`<div class="fc bk2"><div class="tx"><div class="en">NEXT ISSUE</div><h3>다음 호 예고</h3><p>훈장님의 하루 — 건초 먹방 특집</p></div></div>`);
 N=pages.length;ui.bk.innerHTML=pages.map((h,i)=>`<div class="lf" style="z-index:${N-i}">${h}<div class="bc"></div></div>`).join('');
 const cc=ui.bk.querySelector('canvas.cc');if(cc){drawCover(cc);if(document.fonts&&document.fonts.load)document.fonts.load('900 20px SnowText').then(()=>drawCover(cc)).catch(()=>{})}}
/* 표지 픽셀이 고르게 보이도록 책 너비를 150px 단위로 맞춤 */
function fit(){const av=Math.min(innerWidth*.88,innerHeight*.68*3/4,450);ui.bk.style.width=Math.max(150,Math.floor(av/150)*150)+'px'}
function show(){ui.bk.querySelectorAll('.lf').forEach((l,i)=>{const tn=i<cur;l.classList.toggle('tn',tn);l.style.zIndex=tn?i:N-i});
 ui.pn.textContent=(cur+1)+' / '+N;ui.pv.disabled=cur<=0;ui.nx.disabled=cur>=N-1}
function go(d){const n=Math.max(0,Math.min(N-1,cur+d));if(n===cur)return;const l=ui.bk.children[d>0?cur:n];if(l)l.style.zIndex=N+2;cur=n;try{window.__pgSnd&&__pgSnd()}catch(_){}show()}
function openBook(page){if(!ui){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const d=document.createElement('div');d.id='gpBook';d.style.setProperty('--gp','url('+SHEET+')');
  d.innerHTML='<div class="bk"></div><div class="nv"><button class="pv" type="button">‹ 이전</button><span class="pn"></span><button class="nx" type="button">다음 ›</button></div><div class="hint">책장을 눌러 넘겨요</div><div class="nv"><button class="x" type="button">닫기</button></div>';
  document.body.appendChild(d);ui={d,bk:d.querySelector('.bk'),pv:d.querySelector('.pv'),nx:d.querySelector('.nx'),pn:d.querySelector('.pn')};
  ui.pv.onclick=()=>go(-1);ui.nx.onclick=()=>go(1);d.querySelector('.x').onclick=closeBook;
  let sw=0;ui.bk.addEventListener('click',e=>{if(Date.now()-sw<600)return;const r=ui.bk.getBoundingClientRect();go(e.clientX-r.left<r.width*.35?-1:1)});
  let sx=null;ui.bk.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});ui.bk.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40){sw=Date.now();go(dx<0?1:-1)}})}
 fit();build();cur=Math.max(0,Math.min(N-1,page||0));show();ui.d.classList.add('on');window.__talk=true}
function closeBook(){ui.d.classList.remove('on');window.__talk=false}
window.__gpDev={open:openBook,all:()=>{LS('sv_gpb2',[0,1,2,3,4,5]);inv.gp_book=1;LS('sv_inv',inv);upCat()},map:()=>{LS('sv_gpb2',[1,2,3,4,5]);inv.gp_book=1;LS('sv_inv',inv);upCat()},reset:()=>{LS('sv_gpb2',[]);delete inv.gp_book;LS('sv_inv',inv);upCat()},go:i=>{p.x=SPOT[i][0];p.y=SPOT[i][1]+30},SPOT};
})();
