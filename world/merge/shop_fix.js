/* ===== 상점 정리 (2026-12) =====
   - 가게마다 물건·이름·설명·값 정리(옷 가게 손 장식 → 장신구 상점, 복주머니 빼기, 간식 효과 없애기, 주막 효과 음식 비싸게)
   - 효과 있는 물건은 c.fx('+ 동백꽃 효과' 같은 꼬리표) → 상세 칸 초상화 왼쪽 위에 표시(ui_extra.js shopUI)
   - 물건 칸·설명 칸 크기 고정(__spFix): 물건이 한 줄이어도 두 줄 높이, 설명 칸은 가장 긴 물건에 맞춤
   - 가게 창이 열려 있는 동안은 캐릭터가 안 움직임(__uiBlock / __stopMove)
   mk_world.py가 shop_more.js 바로 뒤에 붙임 */
(function(){
const CAT=window.__CAT,SHOPD=window.__SHOPD;if(!CAT||!SHOPD)return;
const cat=id=>CAT.find(c=>c.id===id);
const ed=(id,o)=>{const c=cat(id);if(c)Object.assign(c,o);return c};
/* 값을 바로 정함(__pxUp의 3배 올림을 건너뜀) */
const price=(id,p)=>{const c=cat(id);if(c){c.__pu=1;c.bp=p;c.price=p}};
const uniq=a=>a.filter((x,i)=>a.indexOf(x)===i);

/* ---------- 가게 인사(가게 창 말풍선) ---------- */
const LINE={'돼지':'어서 와요.\n설빔 맞춤 가게!','쥐':'머리, 얼굴, 귀, 팔까지\n반짝반짝 장신구 가게예요.','소':'마침 잘 왔어요.\n방금 신상품 들여왔거든.','호랑이':'어흥, 어서 와!\n따끈한 점심 먹고 가.','간식':'따뜻한 군고구마 있어.\n한 입 먹고 가요.'};
for(const k in LINE)if(SHOPD[k])SHOPD[k].line=LINE[k];

/* ---------- 돼지 옷 가게: 상의·하의·세트만 ---------- */
{const pig=SHOPD['돼지'],mouse=SHOPD['쥐'];
 const move=pig.items.filter(id=>{const c=cat(id);return c&&c.eq==='hand'});
 /* 복주머니(gift_ribbon)는 판매 끝(쥐 사장님 심부름 선물은 엿으로 바뀜). 행낭에 있는 건 그대로 둠 */
 pig.items=pig.items.filter(id=>{const c=cat(id);return c&&(c.eq==='top'||c.eq==='bottom')});
 mouse.items=uniq(mouse.items.concat(move));
 /* 세트(위아래 한 벌·인형탈 옷)는 '세트' 칸으로 */
 ['s2_top_musa','s2_bottom_musa','s2_top_pirate','s2_bottom_pirate','s2_top_pajama','s2_bottom_pajama','s2_top_bearsuit','s2_top_bunnysuit','ow_top_chicksuit','ow_top_chestnutsuit','ow_top_melonsuit'].forEach(id=>ed(id,{grp:'set'}));
 ed('ow_top_chicksuit',{d:'노란 오리가 되는 인형탈 옷이에요.'});ed('ow_top_chestnutsuit',{nm:'밤 인형탈 옷',d:'뾰족 꼭지 달린 알밤이 되는 옷이에요.'});ed('ow_top_melonsuit',{d:'그물 무늬 메론이 되는 인형탈 옷이에요.'});
 ed('ow_top_nubi_dot_red',{nm:'땡땡이 누비',d:'빨강 바탕에 크림색 땡땡이가 콕콕 박혔어요.'});ed('ow_top_nubi_heart_pink',{nm:'하트 누비',d:'가슴 한가운데 빨간 하트가 들어갔어요.'});ed('ow_top_nubi_flower_lavender',{nm:'꽃무늬 누비',d:'연보라 바탕에 작은 꽃이 송송 피었어요.'});
 ed('s2_bottom_pajama',{nm:'잠옷 바지'});
}
/* ---------- 쥐 장신구 상점: 긴 이름 줄이기 ---------- */
ed('ow_head_jeonmo',{nm:'전모'});ed('ow_head_yeoja_gachae',{nm:'땋은 가채'});ed('s2_head_hwangjini',{nm:'꽃 전모'});
ed('hh_head_chickhood',{nm:'오리 탈 모자'});ed('hh_head_melonhood',{nm:'메론 탈 모자'});ed('hh_head_chestnuthood',{nm:'알밤 탈 모자'});ed('s2_head_bearhood',{nm:'곰 탈 모자'});ed('s2_head_bunnyhood',{nm:'토끼 탈 모자'});
ed('ow_hand_reel',{nm:'얼레'});ed('ow_hand_envelope',{nm:'세뱃돈 봉투'});
['bear','bunny','cat','puppy','fox','panda'].forEach(k=>{const c=cat('s2_band_'+k);if(c)c.nm=c.nm.replace(' 머리띠','띠')});

/* ---------- 소 신발 가게: 이름 줄이기 + 효과 따로 ---------- */
const SH={
 shoes:['매화신','붉은 매화를 수놓았어요.','+ 매화꽃 효과'],
 jipsin:['짚신','볏짚을 꼬아 만든 신이에요.','+ 지푸라기 효과'],
 sh_pink:['동백신','겨울에 피는 동백을 수놓았어요.','+ 동백꽃 효과'],
 sh_fur:['날개신','발목에 작은 날개가 달렸어요.','+ 둥실 걷기 효과'],
 sh_wood:['나막신','숲속 나무로 깎은 신이에요.','+ 나뭇잎 효과'],
 sh_silk:['비단신','보랏빛 비단으로 지었어요.','+ 반짝 효과'],
 sh_snow:['눈꽃신','첫눈을 모아 지은 신이에요.','+ 눈꽃 효과'],
 sh_fire:['불꽃신','도깨비불을 담았대요.','+ 불꽃 효과'],
 sh_cloud:['구름신','구름 위를 걷듯 폭신해요.','+ 구름 효과'],
 sh_white:['신속신','바람처럼 날랜 전설의 신이에요.','+ 잔상 효과'],
 beoseon:['버선','버선코가 쏙 올라가 귀여워요.'],
 gajuk:['가죽신','눈길에도 끄떡없는 가죽신이에요.'],
 sh_black:['고무신','튼튼해서 오래 신을 수 있어요.'],
 sh_blue:['당혜','하늘빛 고운 가죽신이에요.'],
 sh_green:['운혜','풀빛 수를 놓은 신이에요.']};
for(const id in SH){const [nm,d,fx]=SH[id];ed(id,{nm,d,fx:fx||''})}

/* ---------- 간식 가게: 효과 없음, 값은 싸게 ---------- */
const SNACK={gogu:'호호 불어 먹는 달콤한 군고구마예요.',f_potato:'포슬포슬 김이 나는 구운 감자예요.',hotteok:'꿀이 주르륵 흐르는 호떡이에요.',gotgam:'호랑이도 무서워한 곶감이에요.',gunbam:'톡톡 터지는 고소한 군밤이에요.',f_bungeo:'팥이 꽉 찬 붕어빵이에요.',f_hoppang:'호호 불어 먹는 따끈한 찐빵이에요.',f_mandu:'속이 꽉 찬 찐만두예요.',f_gyul:'새콤달콤 겨울 귤이에요.',f_yeot:'쫀득쫀득 달콤한 엿이에요.',f_gangjeong:'깨가 고소한 쌀강정이에요.',gift_cheese:'쥐가 아주 좋아하는 고소한 치즈예요.',f_mint:'화한 박하 맛 사탕이에요.'};
for(const id in SNACK)ed(id,{d:SNACK[id],fx:''});

/* ---------- 호랑이 주막: 효과 음식은 줄이고 비싸게, 나머지는 그냥 음식 ---------- */
const JM={
 jeon:['갓 부쳐 따끈따끈한 전이에요.'],soup:['설날 아침에 먹는 떡국 한 그릇이에요.'],yakgwa:['달콤하고 바삭한 약과예요.'],f_japchae:['알록달록 채소를 버무린 잡채예요.'],
 sikhye:['시원하고 달콤한 단술이에요.','+ 빨라지기 효과',540],
 f_binggwa:['이가 시릴 만큼 차가워요.','+ 통통 뛰기 효과',600],
 f_ttokbokki:['매콤달콤한 떡볶이예요.','+ 빨개지기 효과',750],
 f_makgeolli:['뽀얀 쌀 술이에요.','+ 느릿느릿 효과',600],
 f_soju:['어른들이 마시는 독한 술이에요.','+ 거북이걸음 효과',750],
 f_galbi:['달콤 짭조름한 명절 요리예요.','+ 몸 커지기 효과',1200]};
for(const id in JM){const [d,fx,p]=JM[id];ed(id,{d:fx?d+' 효과는 30초 동안 이어져요.':d,fx:fx||''});if(p)price(id,p)}
/* 엿은 쥐 사장님 심부름 선물 → 간식 가게와 주막 둘 다에서 팜. 수정과는 식혜와 효과가 같아서 뺌 */
SHOPD['호랑이'].items=['jeon','soup','yakgwa','f_japchae','f_yeot','sikhye','f_binggwa','f_ttokbokki','f_makgeolli','f_soju','f_galbi'].filter(cat);

/* ---------- 연 가게: 설명 3줄 안에 ---------- */
{const K={kite:'하늘빛 꼬리를 단 방패연이에요.',taegeuk:'빨강·파랑 태극을 품었어요.',bandal:'꼭지에 노란 반달이 떴어요.',gaori:'분홍 꼬리를 살랑 흔들어요.'};for(const id in K)ed(id,{d:K[id]+' 연날리기에서 날려요.'})}
/* 먹어도 효과 없는 음식(간식 전부 + 주막 일반 음식) */
const PLAIN=new Set(Object.keys(SNACK).concat(['jeon','soup','yakgwa','f_japchae']));
{const o=window.__eatFx;window.__eatFx=function(id,n){if(PLAIN.has(id))return '냠냠! 맛있어요 😋';return o?o(id,n):null}}
/* 행낭 아래 설명(두 줄)도 효과 줄을 뺌 */
if(window.__SD){PLAIN.forEach(id=>{const s=window.__SD[id];if(s)window.__SD[id]=s.split('\n')[0]})}

/* ---------- 가게 창: 칸 크기 고정 ---------- */
const css=document.createElement('style');css.textContent=`
/* 물건 칸: 줄 높이는 내용에 맞춤(칸끼리 안 겹치게), 그림·이름·값은 눌려서 잘리지 않게(이름은 두 줄까지) */
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-grid{grid-auto-rows:auto!important;align-items:stretch!important}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-it{height:auto!important}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-it>*{flex:none!important}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-it b{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;max-width:100%;white-space:normal!important;overflow:hidden!important;line-height:1.25!important;word-break:keep-all;overflow-wrap:anywhere}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-it small{line-height:1.25!important;white-space:nowrap}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-it img.nt{margin:0!important}
html body .sh-back:not(.sh-web) .sp-shop.sp-shop.sp-shop:not(.sp-row5) .sp-it{min-height:82px!important;padding:5px 3px!important}
/* 설명 칸: 이름이 길면 값이 다음 줄로, 설명은 자르지 않고 다 보여 줌(칸 높이는 __spFix가 가장 긴 물건에 맞춰 고정) */
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-hd{flex-wrap:wrap!important;min-width:0;max-width:100%}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-hd h3{white-space:normal;max-width:100%;min-width:0;overflow-wrap:anywhere}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-tx{min-width:0}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-tx p{display:block!important;line-height:1.45!important;height:auto!important;min-height:0!important;max-height:none!important;word-break:keep-all;overflow-wrap:anywhere}
/* PC: 더 보기 ▼ 표시가 마지막 칸 글자를 가리지 않게 목록 아래 가운데로 */
html body .sh-back.sh-web .sp-shop.sp-shop.sp-shop .sp-sc{right:auto!important;left:50%!important;margin-left:-.95em!important;bottom:-1.05em!important}
/* 폰: 미리보기를 조금 줄여 글 자리를 넓힘 */
html body .sh-back:not(.sh-web) .sp-shop.sp-shop.sp-shop .sp-det{padding:10px!important;gap:12px!important}
html body .sh-back:not(.sh-web) .sp-shop.sp-shop.sp-shop .sp-pv{flex:0 0 96px!important;width:96px!important;height:96px!important}
@media (orientation:portrait){html body .sh-back:not(.sh-web) .sh-scroll:has(.sp-shop){height:560px!important}}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-pv{position:relative}
html body .sh-back .sp-shop.sp-shop.sp-shop .sp-pv .sp-fx{position:absolute;left:.35em;top:.35em;z-index:3;font-style:normal;font-size:.78em;font-weight:700;line-height:1;padding:.35em .6em;border-radius:1em;background:#fff6dc;color:#b0452a;border:1.5px solid #e2b25a;white-space:nowrap;box-shadow:0 1px 0 rgba(120,70,20,.18);pointer-events:none;max-width:calc(100% - .7em);overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}
html body .sh-back:not(.sh-web) .sp-shop.sp-shop.sp-shop .sp-pv .sp-fx{font-size:9.5px;left:3px;top:3px;padding:3px 5px}
/* 용의 동전 내기: 말풍선은 아래로, 상금 글자는 위로 — 남색 네모 테두리와 안 겹치게 */
html body .dg-stage{justify-content:space-between!important;padding:1.15em .8em 1em!important;box-sizing:border-box;overflow:hidden}
html body .dg-stage .dg-say{margin-top:.15em!important}
html body .dg-stage .dg-pot{margin-bottom:.15em;max-width:100%;text-align:center;line-height:1.2;white-space:normal;word-break:keep-all}
html body .sh-web .dg-stage .dg-pot{transform:none!important;font-size:1.3em!important}
html body .sh-web .dg-drg{bottom:3.6em!important}
html body .sh-back:not(.sh-web) .dg-stage .dg-pot{font-size:.95em!important}
html body .sh-back:not(.sh-web) .dg-drg{bottom:2.9em!important}
html body .dg-stage .dg-say{max-width:96%!important}
html body .sh-back:not(.sh-web) .dg-stage .dg-say{font-size:.85em!important;padding:.3em .7em!important}
/* 게시판(게임 순위·심부름 게시판): 기록 개수와 상관없이 위에 붙여 고정(가운데 정렬이라 줄 수에 따라 위치가 바뀌던 것) */
html body .sh-back.sh-web .sh-body:has(.rk-pp,.qb){align-items:flex-start!important}
html body .sh-back:not(.sh-web) .sh-body:has(.rk-pp,.qb){justify-content:flex-start!important}
html body .sh-back .pp.rk-pp,html body .sh-back .pp.qb{justify-content:flex-start!important}
/* 게임 순위 탭(게임 이름)은 배민을지로체 */
html body .sh-back .rk-pp button{font-family:'SVTitle','SnowText','Noto Sans KR',sans-serif!important;font-weight:400!important;letter-spacing:.02em}
/* 설정 창: 너무 크던 것 줄이고, 항목이 많으면 안에서 위아래로 밀어 보기 */
/* PC: 창 안을 꽉 채움(줄은 남는 높이만큼 고르게 늘어나고, 많으면 칸 안에서 스크롤) */
html body .sh-back.sh-web .sh-body:has(.st-box){align-items:stretch!important}
html body .sh-back.sh-web .sh-body:has(.st-box) .sh-guide{display:flex!important;flex-direction:column;width:100%;max-height:100%;min-height:0}
html body .sh-back.sh-web .st-box{zoom:1.2!important;flex:1 1 auto;min-height:0;width:100%!important;max-width:none!important;max-height:none;margin:0!important;box-sizing:border-box;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c0503c #f3e3c3}
html body .sh-back.sh-web .st-box .st-r{flex:1 0 auto;padding:13px 6px!important}
html body .sh-back:not(.sh-web) .st-box{max-height:300px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:#c0503c #f3e3c3}
html body .sh-back .sh-body:has(.st-box) .sh-guide{max-height:100%}
`;document.head.appendChild(css);
window.__spFix=function(animal,tab){
 const g=document.querySelector('.sp-shop .sp-grid'),det=document.querySelector('.sp-shop .sp-det');
 if(g){['height','max-height','min-height'].forEach(k=>g.style.removeProperty(k));const its=[...g.querySelectorAll('.sp-it')].slice(0,12);
  if(its.length){const cs=getComputedStyle(g),h=Math.max(...its.map(e=>e.offsetHeight)),gap=parseFloat(cs.rowGap)||0,H=Math.ceil(h*2+gap+(parseFloat(cs.paddingTop)||0)+3);/* 아래 여백(padding-bottom)은 빼야 셋째 줄이 안 비침 */
   ['height','max-height','min-height'].forEach(k=>g.style.setProperty(k,H+'px','important'))}}
 /* offsetHeight: 창이 sh-fit으로 확대·축소돼도 실제 CSS 크기로 잼 *//* 설명 칸: 이 가게에서 설명이 가장 긴 물건의 높이로 고정(물건을 바꿔도 안 출렁이고, 글도 안 잘리게). 보이지 않는 사본에 물건 글을 하나씩 넣어 한 번만 잼 */
 if(det&&det.querySelector('.sp-tx')){det.style.removeProperty('min-height');const M=window.__spDetM||(window.__spDetM={}),k=animal+'|'+tab+'|'+innerWidth+'x'+innerHeight+'|'+(document.fonts&&document.fonts.status==='loaded'?1:0);let h=M[k];
  if(!h){h=det.offsetHeight;const D=SHOPD[animal],w=det.offsetWidth,c=det.cloneNode(true);c.style.cssText='position:absolute!important;visibility:hidden!important;left:0;top:0;width:'+w+'px!important;height:auto!important;flex:none!important';det.parentElement.appendChild(c);
   const H3=c.querySelector('h3'),PR=c.querySelector('.sp-pr'),T=c.querySelector('.sp-tx p');
   const its=tab==='buy'?(D?D.items.map(cat):[]):CAT.filter(x=>{try{return inv[x.id]}catch(_){return false}});
   for(const x of its){if(!x)continue;H3.textContent=x.nm;PR.innerHTML='<i class="sp-sl">/</i>'+(x.fl?x.fl+' 눈송이':(x.price||0).toLocaleString('ko-KR')+' 냥');T.innerHTML=String(x.d||'').replace(/([.!?…)])\s+(?=\S)/g,'$1<br>');h=Math.max(h,c.offsetHeight)}
   c.remove();M[k]=h}
  det.style.setProperty('min-height',h+'px','important')}};

/* 가게를 연 채로 화면 크기가 바뀌면(폰 돌리기·창 크기 조절) 칸 크기를 새 화면에 맞춰 다시 그림. draw()도 resize를 부르므로 크기가 진짜 바뀐 때만 */
{let W=innerWidth,H=innerHeight,T=0;window.addEventListener('resize',()=>{if(innerWidth===W&&innerHeight===H)return;W=innerWidth;H=innerHeight;clearTimeout(T);T=setTimeout(()=>{const g=document.querySelector('.sp-shop .sp-grid');if(g&&g.getBoundingClientRect().height&&window.__spRedraw)window.__spRedraw()},150)})}

/* ---------- '전 훔쳐먹기' 입장 그림: 게임 속 전(감자전·애호박전 두 장, jesa-game sprites.ts JEON_ART) ---------- */
try{const J=(rows,col)=>rows.map(r=>[...r].map(ch=>col[ch]||null)),
 G=J(['...xxxxxx...','..xYYYYYYx..','.xYyyyyyyYx.','xYyyLLyyyyYx','xYyLyyyyyyYx','xYyyyyyyyyYx','xYyyyyyyyyYx','.xYyyyyyyYx.','..xYYYYYYx..','...xxxxxx...'],{x:'#733d2f',Y:'#f8d25a',y:'#f2bf30',L:'#ffe08a'}),
 H=J(['...xxxxxx...','..xGGGGGGx..','.xGPPppppGx.','xGppkpprppGx','xGppkpprppGx','xGpppkrpppGx','xGppppppppGx','.xGppppppGx.','..xGGGGGGx..','...xxxxxx...'],{x:'#733d2f',G:'#a9c75c',p:'#ffcf86',P:'#ffe2ac',k:'#2f7a3e',r:'#c8423a'}),
 c=document.createElement('canvas');c.width=88;c.height=80;const q=c.getContext('2d'),put=(A,ox,oy)=>A.forEach((r,y)=>r.forEach((v,x)=>{if(v){q.fillStyle=v;q.fillRect((ox+x)*4,(oy+y)*4,4,4)}}));
 put(H,9,2);put(G,1,8);window.__jeonIco=c.toDataURL()}catch(_){}

/* ---------- 입어 보기 그림: 인형탈 옷 ↔ 머리·바지를 같이 입은 모습이 안 나오게(한 벌 규칙은 ui_extra.js __suitOff) ---------- */
{const o=window.tryOn;if(o)window.tryOn=function(cv,c){if(!c||!c.eq||!c.wid||c.eq==='nametag'||!window.__suitOff)return o.apply(this,arguments);
 const T=window.__tryW,W=Object.assign({},WEAR,T||{}),off=window.__suitOff(W,c.eq,c.wid);if(!off.length)return o.apply(this,arguments);
 const N=Object.assign({},T||{});off.forEach(k=>{N[k]=null});window.__tryW=N;try{return o.apply(this,arguments)}finally{window.__tryW=T}}}

/* ---------- 가게 창이 열려 있으면 캐릭터 멈춤 ---------- */
/* 닫으면 창(.sh-back)은 hidden으로 남아 있어서, 보이는 창 안에 가게가 있을 때만 막음 */
window.__uiBlock=()=>{for(const b of document.querySelectorAll('.sh-back'))if(!b.hidden&&b.querySelector('.sp-shop,.dg-pp,.pp-portal'))return true;return false};
window.__stopMove=function(){try{window.__mvT=null}catch(_){}try{pset(0,0)}catch(_){}try{for(const k in keys)keys[k]=0}catch(_){}};
})();

/* 상점 중복 정리: 두 가게에서 팔던 엿은 간식 가게만, 거의 똑같은 금빛·크림 저고리는 가게에서 뺌(이미 산 건 그대로).
   색만 다르고 이름이 같은 옷은 이름 앞에 색을 붙여 구분 */
(function(){const CAT=window.__CAT,SHOPD=window.__SHOPD;if(!CAT||!SHOPD)return;
 const run=()=>{
  if(SHOPD['호랑이'])SHOPD['호랑이'].items=SHOPD['호랑이'].items.filter(i=>i!=='f_yeot');
  if(SHOPD['돼지'])SHOPD['돼지'].items=SHOPD['돼지'].items.filter(i=>i!=='ow_top_jeogori_gold_cream');
  /* 색만 다른 옷에 붙였던 색 이름은 원래대로 되돌림. 먹거리와 이름이 겹치는 손 장신구만 구분 */const NM={ow_hand_yeot:'엿가락',ow_hand_jegi:'손에 든 제기',ow_hand_top:'손에 든 팽이',gift_ribbon:'福 복주머니'};
  CAT.forEach(c=>{if(NM[c.id])c.nm=NM[c.id]})};
 run();window.addEventListener('load',run)})();

/* ===== 값 내리기 (2026-12) =====
   전체 한 바퀴 ≈ 1500냥 기준: 상의+하의+신발+장신구 한 벌이 1500냥 안에 들어오게.
   - 옷 가게(상의·하의·세트) 60%, 날개 70%, 나머지 장신구·간식·연·신발·주막·이름표 40% (10냥 단위 올림)
   - 그대로: 효과 붙은 물건(c.fx: 효과 신발·효과 음식), 아우라, 10000냥(호적 변경권·동물 변신약), 가오리연, 눈송이 값
   - 심부름에서 사는 가오리연 90냥·떡국 60냥은 따로 정해져 있어 영향 없음
   가게를 열 때 __pxUp(3배) 다음에 한 번만 적용(c.__dc) → 나중에 추가된 물건도 같이 내려감 */
(function(){const CAT=window.__CAT,SHOPD=window.__SHOPD;if(!CAT||!SHOPD)return;
 const shown=c=>c.__pu?c.price:Math.ceil(c.price*3/10)*10;
 const rate=(c,shop)=>{if(c.fx||c.fl||c.eq==='aura'||c.id==='gaori')return 0;if(shop==='돼지')return (c.eq==='top'||c.eq==='bottom')?.6:0;if(c.eq==='wing')return .7;return .4};
 const apply=()=>{for(const shop in SHOPD){(SHOPD[shop].items||[]).forEach(id=>{const c=CAT.find(x=>x.id===id);if(!c||c.__dc||!(c.price>0))return;const p=shown(c);if(p>=10000){c.__dc=1;return}const f=rate(c,shop);c.__dc=1;if(!f)return;const n=Math.max(10,Math.ceil(p*f/10)*10);c.__pu=1;c.bp=n;c.price=n})}};
 const up0=window.__pxUp;window.__pxUp=function(){if(up0)up0.apply(this,arguments);apply()};
 apply();window.addEventListener('load',apply)})();
