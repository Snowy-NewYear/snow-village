/* ===== 훈장님 화보집 「훈장님의 리즈 시절」 =====
   찢어진 7쪽: 0 표지 · 1 기니의 효능 · 2~4 사진 화보 · 5 뒤표지(0~5쪽은 마을 길가, 해금 전에도 주울 수 있음) · 6 다음 호 예고(떡국집 용이 갖고 있음).
   6 '다음 호 예고'는 줍는 쪽이 아니라 6장을 다 모으면 맨 끝에 덤으로 보임.
   저장: sv_gpb2 = [찾은 쪽 번호]. 쪽 그림(world/gp/pg0~6.jpg)은 빌드 때 post.py gp_src()가 JPEG 한 장으로 묶어 아래 SHEET·R 자리표에 채움.
   ※ 주석에 자리표 글자를 그대로 쓰면 거기에도 그림이 통째로 들어가니(1.4MB 중복) 쓰지 말 것 */
window.__GPB_VER=3;
(function(){
const SHEET='@GP_SHEET@';
const SPOT=[[690,830],[690,400],[270,260],[1070,524],[153,885],[225,708]];   // 쪽 번호별 위치(팀원이 짚어 준 자리: 정문 위·게시판 사이·연 가게 앞·저잣거리 가운데·연못 얼음·전 마을 담장 틈). 6쪽은 떡국집 용
const R=@GP_RECTS@;   // 시트 크기와 쪽마다 자리(x,y,w,h) — 쪽 그림은 친구가 직접 디자인한 완성본(글자 포함)
const got=()=>LS('sv_gpb2')||[];
const NP=7,onMap=()=>got().filter(k=>k<=5).length;
/* 예전 저장(6쪽 체계)에서 이미 용에게 받은 사람은 6쪽도 가진 걸로 */try{const w3=LS('sv_wg3')||{},a=got();if(w3.st>=3&&!a.includes(6)){a.push(6);LS('sv_gpb2',a)}}catch(_){}

/* ---------- 행낭 아이템 ---------- */
let ICON='';
const nm=()=>got().length>=NP?'훈장님 화보집':'찢어진 화보';
const ds=()=>got().length>=NP?'기니 훈장님이 아끼는 보물 1호. 누르면 펼쳐 봐요.':'기니 훈장님 사진이다. 어디서 온 걸까?';
const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const r=R.r[0];x.fillStyle='#fff';x.fillRect(8,4,48,56);x.drawImage(im,r[0],r[1],r[2],r[3],10,6,44,Math.round(44*r[3]/r[2]));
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
window.__gpb={got,NP,onMap,MAPN:6,add:i=>{add(i);upCat()},open:(p,o)=>openBook(p,o),SPOT};

/* 쪽 그림을 시트에서 잘라 한 장씩 이미지 주소로(원래 비율 그대로) */
const PGS=[];im.addEventListener('load',()=>{R.r.forEach((r,i)=>{try{const c=document.createElement('canvas');c.width=r[2];c.height=r[3];c.getContext('2d').drawImage(im,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);PGS[i]=c.toDataURL('image/jpeg',.9)}catch(e){}});if(ui&&ui.d.classList.contains('on'))build(),show()});

/* ---------- 화보집 뷰어: 종이처럼 한 장씩 넘김 ---------- */
const CSS=`#gpBook{position:fixed;inset:0;z-index:9996;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:radial-gradient(circle at 50% 40%,#3a2a4a,#160f20);font-family:"Noto Sans KR",sans-serif;-webkit-user-select:none;user-select:none}
#gpBook.on{display:flex}
#gpBook .bk{position:relative;width:300px;aspect-ratio:6/7;perspective:1800px}
#gpBook .lf{position:absolute;inset:0;transform-origin:0 50%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.35,.05,.2,1),opacity .3s .7s}
#gpBook .lf.tn{transform:rotateY(-176deg);opacity:0}
#gpBook .fc,#gpBook .bc{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:3px 9px 9px 3px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45)}
#gpBook .fc{background:#fffaf5}#gpBook .fc:after{content:"";position:absolute;inset:0 auto 0 0;width:16px;background:linear-gradient(90deg,rgba(0,0,0,.18),transparent);pointer-events:none}
#gpBook .bc{transform:rotateY(180deg);background:linear-gradient(90deg,#efe6dc,#fffaf5)}
#gpBook .ph{position:absolute;background-image:var(--gp);background-repeat:no-repeat}
#gpBook .cv{background:#fff4c2!important;container-type:inline-size}#gpBook .cv .ph{left:25.3333cqw;top:26.6667cqw;width:74.6667cqw;height:56cqw}#gpBook .cv canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;image-rendering:crisp-edges}
#gpBook .tr{background:repeating-linear-gradient(45deg,#efe8ee 0 8px,#f6f1f5 8px 16px)!important;clip-path:polygon(0 0,100% 0,100% 18%,94% 23%,99% 31%,91% 38%,97% 47%,90% 55%,96% 63%,89% 71%,95% 80%,90% 88%,96% 94%,100% 100%,0 100%)}
#gpBook .tr b{position:absolute;left:0;right:12%;top:44%;text-align:center;font:900 46px Georgia,serif;color:#d6c8d4}
#gpBook .fc.pg{background:#2a1e30}#gpBook .fc.pg img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
#gpBook .tr{background:repeating-linear-gradient(45deg,#efe8ee 0 8px,#f6f1f5 8px 16px)!important;clip-path:polygon(0 0,100% 0,100% 18%,94% 23%,99% 31%,91% 38%,97% 47%,90% 55%,96% 63%,89% 71%,95% 80%,90% 88%,96% 94%,100% 100%,0 100%)}
#gpBook .tr b{position:absolute;left:0;right:12%;top:44%;text-align:center;font:900 46px Georgia,serif;color:#d6c8d4}
#gpBook .nv{display:flex;align-items:center;gap:14px;color:#f4eaff;font:700 13px sans-serif}
#gpBook .nv button{font:700 15px "Noto Sans KR",sans-serif;background:#fffaf0;color:#733d2f;border:2px solid #733d2f;border-radius:10px;padding:7px 14px}
#gpBook .nv button:disabled{opacity:.35}
#gpBook .cm{display:none;position:relative;width:min(88vw,420px);box-sizing:border-box;margin:4px 0 10px;background:#fff8e6;border:3px solid #c88a4a;border-radius:14px;padding:16px 14px 10px;font:700 15px/1.5 SnowText,"Noto Sans KR",sans-serif;color:#4a2f20;white-space:pre-wrap;word-break:keep-all;text-align:center;min-height:3em}#gpBook.with .cm{display:block}#gpBook .cm b{position:absolute;left:12px;top:-13px;background:#ffe8b8;border:2px solid #c88a4a;border-radius:9px;padding:1px 10px;font-size:12px;color:#8a3a1a}#gpBook.with .hint{display:none}
#gpBook .hint{color:#cdbfe0;font-size:11px;margin-top:-6px}`;
let ui=null,cur=0,N=0;
function build(){const a=got();const torn='<div class="fc tr"><b>?</b></div>';
 const ord=[0,1,2,3,4,5,6];
 const pages=ord.map(i=>a.includes(i)?`<div class="fc pg"><img alt="" src="${PGS[i]||''}"></div>`:torn);
 N=pages.length;ui.bk.innerHTML=pages.map((h,i)=>`<div class="lf" style="z-index:${N-i}">${h}<div class="bc"></div></div>`).join('')}
function fit(){const av=Math.min(innerWidth*.9,innerHeight*.7*6/7,480);ui.bk.style.width=Math.round(av)+'px'}
function show(){ui.bk.querySelectorAll('.lf').forEach((l,i)=>{const tn=i<cur;l.classList.toggle('tn',tn);l.style.zIndex=tn?i:N-i});
 ui.pn.textContent=(cur+1)+' / '+N;if(OPT&&OPT.cm){const t=OPT.cm[cur]||'';ui.d.querySelector('.cm span').textContent=t}ui.pv.disabled=cur<=0;ui.nx.disabled=cur>=N-1}
function go(d){const n=Math.max(0,Math.min(N-1,cur+d));if(n===cur)return;const l=ui.bk.children[d>0?cur:n];if(l)l.style.zIndex=N+2;cur=n;try{window.__pgSnd&&__pgSnd()}catch(_){}show()}
/* opt.cm: 쪽마다 할매가 옆에서 하는 말(같이 구경), opt.done: 닫을 때 한 번 */let OPT=null;
function openBook(page,opt){OPT=opt||null;if(!ui){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const d=document.createElement('div');d.id='gpBook';d.style.setProperty('--gp','url('+SHEET+')');
  d.innerHTML='<div class="bk"></div><div class="nv"><button class="pv" type="button">‹ 이전</button><span class="pn"></span><button class="nx" type="button">다음 ›</button></div><div class="cm"><b>소원 할매</b><span></span></div><div class="hint">책장을 눌러 넘겨요</div><div class="nv"><button class="x" type="button">닫기</button></div>';
  document.body.appendChild(d);ui={d,bk:d.querySelector('.bk'),pv:d.querySelector('.pv'),nx:d.querySelector('.nx'),pn:d.querySelector('.pn')};
  ui.pv.onclick=()=>go(-1);ui.nx.onclick=()=>go(1);d.querySelector('.x').onclick=closeBook;
  let sw=0;ui.bk.addEventListener('click',e=>{if(Date.now()-sw<600)return;const r=ui.bk.getBoundingClientRect();go(e.clientX-r.left<r.width*.35?-1:1)});
  let sx=null;ui.bk.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});ui.bk.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40){sw=Date.now();go(dx<0?1:-1)}})}
 ui.d.classList.toggle('with',!!(OPT&&OPT.cm));fit();build();cur=Math.max(0,Math.min(N-1,page||0));show();ui.d.classList.add('on');window.__talk=true}
function closeBook(){ui.d.classList.remove('on');window.__talk=false;const o=OPT;OPT=null;if(o&&o.done)setTimeout(o.done,250)}
window.__gpDev={open:openBook,all:()=>{LS('sv_gpb2',[0,1,2,3,4,5,6]);inv.gp_book=1;LS('sv_inv',inv);upCat()},map:()=>{LS('sv_gpb2',[0,1,2,3,4,5]);inv.gp_book=1;LS('sv_inv',inv);upCat()},reset:()=>{LS('sv_gpb2',[]);delete inv.gp_book;LS('sv_inv',inv);upCat()},go:i=>{p.x=SPOT[i][0];p.y=SPOT[i][1]+30},SPOT};
})();
