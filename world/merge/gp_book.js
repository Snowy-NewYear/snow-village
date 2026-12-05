/* ===== 훈장님 화보집: 맵에 숨은 화보 2권을 주우면 행낭의 화보집이 채워짐(한 권에 사진 2장) =====
   저장: sv_gpb = [찾은 권 번호 0·1] — 0권: 1·2쪽, 1권: 3·4쪽. 사진 4장은 빌드 때 JPEG 한 장(2×2)으로 묶어 @GP_SHEET@ 자리에 들어감 */
window.__GPB_VER=1;
(function(){
const SHEET='@GP_SHEET@';
const SPOT=[[96,300],[880,880]];   // 연날리기 언덕 왼쪽 · 정문 오른쪽
const PG=[
 {en:'PEEK-A-BOO',h:'코끝 클로즈업, 숨 참으세요',t:'이불 너머로 살짝.\n이 각도는 훈장님이 직접 골랐다는 후문.'},
 {en:'THE LOOK',h:'정면 승부',t:'흑백이 또렷한 이목구비.\n볼살 한 줌까지 계산된 비주얼.'},
 {en:'KNIT LADY',h:'니트 입은 그녀',t:'겨울엔 역시 꽈배기 니트.\n"따뜻하면 그만이에요." — 훈장님'},
 {en:'LAZY AFTERNOON',h:'나른한 오후의 눈빛',t:'반쯤 감긴 눈, 담요 위의 여유.\n이번 호의 마지막 컷.'}];
const got=()=>LS('sv_gpb')||[];
const POS=['0% 0%','100% 0%','0% 100%','100% 100%'];// 0권→2·3쪽, 1권→4·5쪽(1쪽은 기니의 효능)

/* ---------- 행낭 아이템 ---------- */
let ICON='';
const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(10,4,44,56);x.drawImage(im,im.width/2,0,im.width/2,im.height/2,12,14,40,40);
  x.fillStyle='#c8243c';x.fillRect(12,6,40,10);x.fillStyle='#fff';x.font='bold 8px sans-serif';x.textAlign='center';x.fillText('월간 훈장',32,14);
  x.strokeStyle='#3b2422';x.lineWidth=2;x.strokeRect(10,4,44,56);ICON=c.toDataURL();const r=(window.__CAT||[]).find(q=>q.id==='gp_book');if(r)r.icon=ICON}catch(e){}};im.src=SHEET;
function addCat(){const CAT=window.__CAT;if(!CAT)return false;if(!CAT.some(c=>c.id==='gp_book'))CAT.push({id:'gp_book',nm:'훈장님 화보집',d:'월간 훈장 겨울 특집호. 마을에 숨은 두 권을 모아 보세요. 누르면 펼쳐 봐요.',cat:'deco',icon:ICON,price:0,own:0});return true}
(function w(){if(!addCat())setTimeout(w,500)})();
// 행낭에서 화보집 칸을 누르면 펼침(행낭 열 때 onSelect를 끼워 넣음)
(function w(){if(typeof SnowInventory==='undefined'||!SnowInventory.open)return setTimeout(w,500);if(SnowInventory.open.__gp)return;const o0=SnowInventory.open;
 const f=function(opt){opt=opt||{};const s0=opt.onSelect;return o0.call(this,Object.assign({},opt,{onSelect:it=>{if(s0)s0(it);if(it&&it.id==='gp_book'){try{SnowInventory.close()}catch(_){}setTimeout(()=>openBook(),120)}}}))};f.__gp=1;SnowInventory.open=f})();

/* ---------- 맵에 숨은 페이지 ---------- */
function pick(i){const a=got();if(a.includes(i))return;a.push(i);LS('sv_gpb',a);if(!inv.gp_book){inv.gp_book=1;LS('sv_inv',inv)}try{chime()}catch(_){}try{hudUp()}catch(_){}
 toast(a.length>=SPOT.length?'📸 훈장님 화보집 완성! '+SPOT.length+'/'+SPOT.length:'📸 훈장님 화보집 '+(i+1)+'권 발견! '+a.length+'/'+SPOT.length);setTimeout(()=>openBook(i*2+2),450)}
(function w(){const d0=window.__wqDraw;if(!window.__WQ_VER&&!d0)return setTimeout(w,400);
 window.__wqDraw=function(E,t,vis){if(d0)d0(E,t,vis);if(!window.__rdy||window.__introOn)return;const a=got(),T=performance.now();
  SPOT.forEach(([x,y],i)=>{if(a.includes(i))return;
   if(!window.__talk&&!document.querySelector('#gpBook.on')&&Math.abs(p.x-x)<11&&Math.abs(p.y-y)<10){pick(i);return}
   if(!vis(x-14,y-24,x+14,y+6))return;const bo=Math.round(Math.sin(T/640+i*1.7)*1.5);
   E.push({sy:1e5,d:()=>{const P=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(a,b,w,h)},X=Math.round(x)-6,Y=Math.round(y)-19+bo;
    g.fillStyle='rgba(60,40,80,.25)';g.fillRect(X+1,Math.round(y)-1,11,2);
    P(X-1,Y-1,14,17,'#3b2422');P(X,Y,12,15,'#fff7f2');P(X,Y,12,4,'#c8243c');P(X+2,Y+1,8,1,'#ffd6de');// 표지 + 빨간 제호
    P(X+3,Y+6,6,6,'#fffaf6');P(X+3,Y+6,2,3,'#1e1a22');P(X+7,Y+6,2,3,'#1e1a22');P(X+5,Y+9,2,1,'#f2a8b8');P(X+4,Y+11,4,1,'#e8dcd8');// 기니피그 얼굴
    P(X+1,Y+13,10,1,'#e0c8c8');
    const tw=.5+.5*Math.sin(T/380+i*2.1);g.globalAlpha=tw;P(X+12,Y-3,2,2,'#fff6c0');P(X-3,Y+4,2,2,'#ffe0f0');g.globalAlpha=1}})})}})();

/* ---------- 화보집 뷰어: 종이처럼 한 장씩 넘김 ---------- */
const CSS=`#gpBook{position:fixed;inset:0;z-index:9996;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 40%,#3a2a4a,#160f20);font-family:"Noto Sans KR",sans-serif;-webkit-user-select:none;user-select:none}
#gpBook.on{display:flex}
#gpBook .bk{position:relative;width:min(80vw,calc(70vh*3/4),380px);aspect-ratio:3/4;perspective:1800px}
#gpBook .lf{position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.35,.05,.2,1),opacity .3s .7s}
#gpBook .lf.tn{transform:rotateY(-176deg);opacity:0}
#gpBook .fc,#gpBook .bc{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:3px 9px 9px 3px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45)}
#gpBook .fc{background:#fffaf5}#gpBook .fc:after{content:"";position:absolute;inset:0 auto 0 0;width:16px;background:linear-gradient(90deg,rgba(0,0,0,.18),transparent);pointer-events:none}
#gpBook .bc{transform:rotateY(180deg);background:linear-gradient(90deg,#efe6dc,#fffaf5)}
#gpBook .ph{position:absolute;background-image:var(--gp);background-size:200% 200%}
#gpBook .cv .ph{inset:0}
#gpBook .cv{container-type:inline-size;font-family:"Noto Sans KR","Apple SD Gothic Neo",sans-serif}
#gpBook .cv .ph{filter:saturate(1.2) contrast(1.06) sepia(.14)}
#gpBook .cv .gr{position:absolute;inset:0;pointer-events:none;opacity:.35;mix-blend-mode:multiply;background:radial-gradient(circle at 30% 20%,#0000 0 60%,#5a2a1a55),repeating-radial-gradient(circle at 17% 31%,#0002 0 1px,#0000 1px 3px),repeating-radial-gradient(circle at 71% 63%,#fff3 0 1px,#0000 1px 4px)}
#gpBook .cv .fold{position:absolute;left:0;right:0;top:47%;height:2px;background:linear-gradient(#fff6,#0002);pointer-events:none}
#gpBook .cv>b,#gpBook .cv>div{position:absolute;font-weight:900;line-height:1;letter-spacing:-.05em}
#gpBook .cv .sd{left:0;top:0;bottom:0;width:22cqw;background:#f7931e;box-shadow:inset -.6cqw 0 0 #d86f08}
#gpBook .cv .ys{position:absolute;left:0;right:0;top:0;height:19cqw;background:#ffe600}
#gpBook .cv .vn{position:absolute;left:0;right:0;top:22cqw;writing-mode:vertical-rl;text-orientation:upright;margin:auto;font-size:11.5cqw;line-height:1.02;color:#ffee00;-webkit-text-stroke:.5cqw #2a1a0a;paint-order:stroke fill;text-shadow:.5cqw .5cqw 0 #8a3a00}
#gpBook .cv .vs{position:absolute;left:0;right:0;top:79cqw;display:flex;flex-direction:row-reverse;justify-content:center;gap:.6cqw}
#gpBook .cv .vs span{writing-mode:vertical-rl;text-orientation:upright;font:900 4.4cqw/1.05 "Noto Sans KR",sans-serif;color:#1a1010;letter-spacing:-.04em}
#gpBook .cv .ins{position:absolute;left:1.5cqw;bottom:2cqw;width:19cqw;height:19cqw;border-radius:50%;border:1.2cqw solid #18b04a;background-image:var(--gp);background-size:200% 200%;box-sizing:border-box}
#gpBook .cv .mt{left:2cqw;right:1cqw;top:3cqw;font-size:20cqw;text-align:center;color:#ff2626;-webkit-text-stroke:1.4cqw #fff;paint-order:stroke fill;text-shadow:.6cqw .9cqw 0 #0005;transform:scaleY(1.18);transform-origin:top}
#gpBook .cv .no{right:4cqw;top:30cqw;font:italic 900 5.6cqw sans-serif;color:#ff2626;-webkit-text-stroke:.8cqw #fff;paint-order:stroke fill}
#gpBook .cv .dm{right:3cqw;top:58cqw;display:flex;gap:1.2cqw}
#gpBook .cv .dm i{width:6.4cqw;height:6.4cqw;display:flex;align-items:center;justify-content:center;transform:rotate(45deg);background:#ff2d8a;border:.5cqw solid #fff;font-style:normal}
#gpBook .cv .dm i:nth-child(even){background:#1430d8}
#gpBook .cv .dm u{transform:rotate(-45deg);text-decoration:none;color:#fff;font-size:4.2cqw}
#gpBook .cv .s1,#gpBook .cv .s2,#gpBook .cv .s3,#gpBook .cv .s4{right:2.5cqw;text-align:right;paint-order:stroke fill;white-space:nowrap}
#gpBook .cv .s1{top:69cqw;font-size:4.4cqw;line-height:1.12;color:#111;-webkit-text-stroke:.7cqw #fff}
#gpBook .cv .s2{top:80cqw;font-size:6.1cqw;line-height:1.08;color:#ffe600;-webkit-text-stroke:1cqw #111}
#gpBook .cv .s3{top:94.5cqw;font-size:4.9cqw;line-height:1.1;color:#1d2cff;-webkit-text-stroke:.8cqw #fff}
#gpBook .cv .s4{top:105.5cqw;font:italic 700 2.8cqw sans-serif;color:#222;-webkit-text-stroke:.4cqw #fff}
#gpBook .cv .pk{left:24cqw;right:1.5cqw;top:109cqw;background:#ff3d8f;color:#fff;font-size:3.9cqw;padding:1.2cqw 2cqw;border-radius:2cqw;text-align:center}
#gpBook .cv .tg{left:23cqw;top:116.5cqw;background:#ffe600;color:#111;font-size:4cqw;padding:.8cqw 1.4cqw;border:.5cqw solid #111;transform:rotate(-8deg);z-index:2}
#gpBook .cv .hl{left:24cqw;right:1cqw;bottom:1.5cqw;text-align:center;font-size:13cqw;color:#1fd06a;-webkit-text-stroke:1.6cqw #0d5a2a;paint-order:stroke fill;text-shadow:0 0 0 #fff,.7cqw .7cqw 0 #fff;transform:scaleY(1.15);transform-origin:bottom}
#gpBook .ef{background:linear-gradient(#cfe0ff,#b9d0ff)!important;border:6px solid #8a93a8;box-sizing:border-box;padding:9% 9% 0;font-family:Gaegu,"Noto Sans KR",sans-serif;color:#2a2a3a;container-type:inline-size}
#gpBook .ef h3{margin:0;text-align:center;font:700 13cqw/1 Gaegu,"Noto Sans KR",sans-serif;letter-spacing:.04em}#gpBook .ef h3 span{color:#d8304a}#gpBook .ef h3 em{color:#1f9a4a;font-style:normal}
#gpBook .ef small{display:block;text-align:right;color:#7a4ab0;font-size:4cqw;margin:0 4% 5% 0}
#gpBook .ef p{margin:0 0 4.5%;font-size:5.6cqw;line-height:1.25}#gpBook .ef p.big{font-size:6.4cqw;margin-top:7%}
#gpBook .ef .cl{position:absolute;left:7%;bottom:6%;background:#5aa8ff;color:#fff;font:italic 700 6cqw Georgia,serif;padding:3cqw 6cqw;border-radius:50%;box-shadow:0 0 0 2cqw #5aa8ff55;text-shadow:0 1px 0 #2a6ad0}
#gpBook .ef .fd{position:absolute;right:9%;bottom:6%;font-size:13cqw}
#gpBook .in .ph{left:7%;right:7%;top:6%;aspect-ratio:1;border:4px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.25)}
#gpBook .in .tx{position:absolute;left:8%;right:8%;top:73%;color:#3a2432}
#gpBook .in .en{font:italic 700 11px Georgia,serif;letter-spacing:3px;color:#c8243c}
#gpBook .in h3{margin:3px 0 5px;font:900 clamp(17px,5.2vw,23px)/1.2 "Noto Sans KR",sans-serif;white-space:pre-line}
#gpBook .in p{margin:0;font:400 11.5px/1.45 "Noto Sans KR",sans-serif;white-space:pre-line;opacity:.8}
#gpBook .in .no{position:absolute;right:8%;top:calc(6% + 8px);font:700 11px Georgia,serif;color:#fff;background:#c8243c;padding:2px 7px;border-radius:2px}
#gpBook .lk .ph{background:repeating-linear-gradient(45deg,#e8dfe8 0 10px,#f2ebf2 10px 20px);display:flex;align-items:center;justify-content:center;font:900 64px Georgia,serif;color:#cbbccb}
#gpBook .bk2{background:#1e1a22!important;color:#fff}#gpBook .bk2 .tx{position:absolute;inset:auto 10% 12% 10%}
#gpBook .bk2 h3{font:900 22px/1.3 "Noto Sans KR",sans-serif;margin:6px 0}#gpBook .bk2 p{font-size:12px;line-height:1.6;opacity:.8;margin:0;white-space:pre-line}
#gpBook .bk2 .en{font:italic 700 11px Georgia,serif;letter-spacing:3px;color:#ff7a90}
#gpBook .nv{display:flex;align-items:center;gap:14px;color:#f4eaff;font:700 13px sans-serif}
#gpBook .nv button{font:700 15px "Noto Sans KR",sans-serif;background:#fffaf0;color:#733d2f;border:2px solid #733d2f;border-radius:10px;padding:7px 14px}
#gpBook .nv button:disabled{opacity:.35}
#gpBook .hint{color:#cdbfe0;font-size:11px;margin-top:-6px}`;
let ui=null,cur=0,N=0;
function build(){const a=got();const ph=i=>`<div class="ph" style="background-position:${POS[i]}"></div>`;
 const pages=[`<div class="fc cv">${ph(1)}<i class="gr"></i><i class="fold"></i>
  <div class="sd"><i class="ys"></i><span class="vn">기니훈장</span><div class="vs"><span>요즘기니는</span><span>다이래요.</span></div><div class="ins" style="background-position:${POS[3]}"></div></div>
  <b class="mt">월간훈-장</b><b class="no">제1호</b>
  <div class="dm"><i><u>연</u></i><i><u>예</u></i><i><u>화</u></i><i><u>제</u></i></div>
  <div class="s1">단/독/입/수/ 이불 속 사생활<br>훈장님 맞으세요?</div>
  <div class="s2">불건전한 볼살 '뽀송-'<br>니트 노출 열풍, 이유는?</div>
  <div class="s3">이불 속에서도 꼬물대는 그녀<br>볼-살 중독도 병이다</div>
  <div class="s4">설날 특대호 · 눈꽃마을 까치 발행</div>
  <div class="pk">특별부록, 기니의 효능 수록</div><b class="tg">특급!</b><b class="hl">망측 데뷔</b></div>`,
 /* 내지: 기니의 효능(아닐수도…) */
 `<div class="fc ef"><h3><span>기니의</span> <em>효능</em></h3><small>(아닐수도...)</small>
  <p>어린이 정서 발달, 어른 월요병<br>예방에 좋습니다</p>
  <p>눈에 부담도 없으며<br>몸과 마음을 말랑하게 해줍니다</p>
  <p>불면 예방, 스트레스, 피부미용에도<br>도움이 되어 특히 바쁜 분들에게<br>적극 추천합니다</p>
  <p class="big">상대의 마음을 녹일 수 있으며<br>간식 시간을 조종할 수 있습니다</p>
  <div class="cl">Guinea Hun</div><div class="fd">🥒🥕</div></div>`];
 PG.forEach((q,i)=>pages.push(a.includes(i>>1)?`<div class="fc in">${ph(i)}<div class="no">${i+1}</div><div class="tx"><div class="en">${q.en}</div><h3>${q.h}</h3><p>${q.t}</p></div></div>`
  :`<div class="fc in lk"><div class="ph">?</div><div class="tx"><div class="en">COMING SOON</div><h3>아직 못 찾은 페이지</h3><p>마을 어딘가에 떨어져 있어요.\n반짝이는 화보집 한 권을 더 찾아보세요!</p></div></div>`));
 pages.push(`<div class="fc bk2"><div class="tx"><div class="en">NEXT ISSUE</div><h3>다음 호 예고</h3><p>훈장님의 하루 — 건초 먹방 특집\n찾은 화보집 ${a.filter(k=>k<SPOT.length).length} / ${SPOT.length}권</p></div></div>`);
 N=pages.length;ui.bk.innerHTML=pages.map((h,i)=>`<div class="lf" style="z-index:${N-i}">${h}<div class="bc"></div></div>`).join('')}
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
 build();cur=Math.max(0,Math.min(N-1,page||0));show();ui.d.classList.add('on');window.__talk=true}
function closeBook(){ui.d.classList.remove('on');window.__talk=false}
window.__gpDev={open:openBook,all:()=>{LS('sv_gpb',[0,1]);inv.gp_book=1;LS('sv_inv',inv)},reset:()=>{LS('sv_gpb',[]);delete inv.gp_book;LS('sv_inv',inv)},go:i=>{p.x=SPOT[i][0];p.y=SPOT[i][1]+30},SPOT};
})();
