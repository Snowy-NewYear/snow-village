/* ---------- 미니게임에 '지금 내 모습'(동물 + 입은 옷) 넘겨주기 ----------
   마을이 실제로 그리는 함수(sprR)로 내 캐릭터를 한 장(시트)에 그려 localStorage 'svlook'에 둔다.
   미니게임은 같은 주소(도메인)라 그대로 읽어 쓴다 → 옷 그림·동물별 맞춤 계산을 게임마다 따로 둘 필요가 없음.
   (키 이름이 sv_ 로 시작하지 않는 이유: 언제든 다시 그릴 수 있는 그림이라 클라우드 저장에 올리지 않으려고)

   svlook = { v:1, a:동물, w:sv_wear2 원문, cw, ch, ox, oy, img:'data:image/png…' }
     · 칸 cw×ch, 5칸 × 4줄 — 칸: 서기, 걷기 1~4 / 줄: 앞, 왼쪽, 오른쪽, 뒤
     · 칸 안에서 원래 32×32 몸 그림의 왼쪽 위가 (ox, oy). 모자·날개가 몸 밖으로 나와도 안 잘리게 둘레가 있음
     · 게임은 a·w 가 지금 저장된 sv_char·sv_wear2 와 같을 때만 쓰고, 다르면 옷 없는 기본 동물로 그린다
   움직이는 효과(반짝이 효과·신발 발자국)와 그림자는 넣지 않음. */
(function(){'use strict';
 const KEY='svlook',CW=56,CH=48,OX=12,OY=14;
 const ok=i=>!!i&&i.complete!==false&&!!(i.naturalWidth||i.width);
 const me=()=>window.__ME_CH||RAB;
 const animal=()=>(window.svChar&&window.svChar().animal)||'rabbit';
 /* 옷 묶음을 받는 중이거나 그림이 덜 불러와졌으면 다음에 */
 function ready(){if(typeof sprR!=='function'||!me()||!ok(me().i)||!ok(me().w))return false;
  if(window.__BK&&window.__BK.wait(animal()))return false;
  for(const sl of WORDER){const id=WEAR[sl];if(id&&WL[id]&&!ok(WL[id]))return false}return true}
 function paint(){
  const c=document.createElement('canvas');c.width=CW*5;c.height=CH*4;const q=c.getContext('2d',{willReadFrequently:true});q.imageSmoothingEnabled=false;
  /* 그리는 동안만: 붓(g)을 이 캔버스로 바꾸고, 발자국·잔상·음식 효과·반짝이를 끔 */
  const S={g,fx:window.__fx,sf:window.__shoeFx,sl:window.__shoeLift,pp:window.__pPos,au:WEAR.aura,bl:window.BLIFT};
  try{g=q;window.__fx={};window.__shoeFx=null;window.__shoeLift=null;window.__pPos=null;window.BLIFT=0;if(S.au)WEAR.aura=null;
   for(let d=0;d<4;d++)for(let k=0;k<5;k++){q.save();q.beginPath();q.rect(k*CW,d*CH,CW,CH);q.clip();
    q.fillRect=function(){delete q.fillRect};/* sprR가 맨 먼저 그리는 그림자 한 번만 건너뜀 */
    try{sprR(k*CW+OX+16,d*CH+OY+30,d,k>0,k?(k-1)*110+1:0)}finally{delete q.fillRect;q.restore()}}
  }finally{g=S.g;window.__fx=S.fx;window.__shoeFx=S.sf;window.__shoeLift=S.sl;window.__pPos=S.pp;window.BLIFT=S.bl;if(S.au)WEAR.aura=S.au}
  return c}
 /* 옷 그림이 뒤늦게 내 동물에 맞춰지거나(그림이 바뀜) 갈아입으면 다시 만든다 */
 let last=null;
 const parts=()=>{const w=localStorage.getItem('sv_wear2')||'';return[animal(),w,me().i,me().w].concat(WORDER.map(sl=>WEAR[sl]?WL[WEAR[sl]]:null),WEAR.wing||'')};
 function publish(){try{if(!ready())return false;const p=parts();if(last&&p.length===last.length&&p.every((x,i)=>x===last[i])&&localStorage.getItem(KEY))return true;
   const v=JSON.stringify({v:1,a:p[0],w:p[1],cw:CW,ch:CH,ox:OX,oy:OY,img:paint().toDataURL('image/png')});
   if(localStorage.getItem(KEY)!==v)localStorage.setItem(KEY,v);last=p;return true}catch(e){return false}}
 window.__gameLook=publish;
 setInterval(()=>{if(!window.__introOn)publish()},1000);
 /* 게임을 열기 직전에 한 번 더(방금 갈아입었어도 바로 반영) */
 const prev=window.startGame;if(typeof prev==='function')window.startGame=function(id){publish();return prev.apply(this,arguments)};
})();
