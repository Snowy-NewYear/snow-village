/* ---------- 옷 그림 미리 굽기(꺼내 쓰기) ----------
   12동물 × 모든 옷을 빌드 때(tools/bake_outfits.js) 동물별 묶음으로 구워 outfit/<동물>.json + .png 로 둠.
   게임은 내 동물 묶음만 먼저 받고, 다른 동물 친구가 나오면 그 동물 묶음을 뒤에서 받음(받는 동안은 옷 없이 기본 모습).
   묶음을 못 받는 곳(한 파일로 여는 경우·주소에 ?nobake)이나 옷 코드가 바뀌어 굽기 값이 안 맞으면 예전처럼 실행 중 계산.
   키: T|옷(상의) B|(하의) F|(신발) H|(머리·손·허리 등 __headFor) M|(내 캐릭터 fix 결과) S|<그림해시>(__stab)
       몸 그림 바꾸기: b|탈  h|모자  r|머리카락  f|볼터치 — 바뀐 자리 그림(P)+지울 자리(E) 차이로 저장, 겹치면 순서대로 덧그림 */
(function(){'use strict';
 const HASH='@BAKEHASH@',ST={},PK={},IMC={},BODY={};let OFF=false;
 try{OFF=/[?&]nobake\b/.test(location.search)||!/^https?:$/.test(location.protocol)||HASH.charAt(0)==='@'}catch(e){OFF=true}
 const base=()=>{try{return new URL('outfit/',document.baseURI||location.href).href}catch(e){return 'outfit/'}};
 const want=an=>{if(!an)return 3;if(OFF)return 3;const s=ST[an];if(s)return s;ST[an]=1;
  const ctl=typeof AbortController!=='undefined'?new AbortController():null,to=setTimeout(()=>{try{ctl&&ctl.abort()}catch(e){}},15000);
  (async()=>{const u=base();const j=await (await fetch(u+an+'.json',{cache:'no-cache',signal:ctl&&ctl.signal})).json();if(j.h!==HASH||j.an!==an)throw new Error('hash');
   const bl=await (await fetch(u+j.png,{signal:ctl&&ctl.signal})).blob();const A=await (typeof createImageBitmap==='function'?createImageBitmap(bl):new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(bl)}));
   j.A=A;PK[an]=j;IMC[an]={};BODY[an]={};ST[an]=2})().catch(()=>{ST[an]=3}).finally(()=>clearTimeout(to));return 1};
 const st=an=>OFF?3:(ST[an]||0);
 /* 묶음에서 그림 하나 꺼내기(처음 한 번만 칸 조각을 이어 붙임 — 픽셀 읽기 없음) */
 const img=(an,ix)=>{const C=IMC[an];if(C[ix])return C[ix];const P=PK[an],e=P.im[ix],c=document.createElement('canvas');c.width=e[0];c.height=e[1];const q=c.getContext('2d');const L=e[3];
  for(let n=0;n<L.length;n+=6)q.drawImage(P.A,L[n+4],L[n+5],L[n+2],L[n+3],L[n],L[n+1],L[n+2],L[n+3]);
  if(e[2])Object.assign(c,e[2]);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;c.__bk=1;c.__bkh=e[4];return C[ix]=c};
 /* 그 동물의 기본 몸 그림인지(바꾼 몸·다른 그림이면 굽기 안 씀) */
 const canon=(an,R)=>{if(!R||!R.i)return false;try{const c=window.__chOf&&window.__chOf(an);if(c&&c.i===R.i&&(an==='rabbit'||c!==window.__chOf('?')))return true;const P=PK[an];if(P&&P.ref&&window.__aniRef){const a=window.__aniRef(an);if(a&&a.i===R.i)return true}}catch(e){}return false};
 /* 옷 그림: 있으면 그림, 굽기에 없으면 undefined(→ 실행 중 계산) */
 const get=(an,key,C)=>{if(OFF||!an)return;if(st(an)!==2){want(an);return}const R=C&&C.__raw||C;if(C&&!canon(an,R))return;const ix=PK[an].k[key];if(ix==null)return;return img(an,ix)};
 /* 몸 그림 바꾸기: C(지금까지 바뀐 몸)에 k를 더한 몸. reset=true면 원래 몸에서 새로 시작(탈) */
 const body=(an,C,k,reset)=>{if(OFF||!an||!C)return;if(st(an)!==2){want(an);return}const R0=C.__raw||C;if(!canon(an,R0))return;
  const prev=reset||C===R0?[]:C.__bkc;if(!prev)return;const P=PK[an];if(!P.bd[k])return reset?R0:C;const ks=prev.concat([k]),id=ks.join('~'),M=BODY[an];if(M[id])return M[id];
  const mk=(raw,ci,dl)=>{const c=document.createElement('canvas');c.width=raw.naturalWidth||raw.width;c.height=raw.naturalHeight||raw.height;const q=c.getContext('2d');
   if(ci!=null)q.drawImage(img(an,ci),0,0);else{q.drawImage(raw,0,0);for(const d of dl){q.globalCompositeOperation='destination-out';q.drawImage(img(an,d[1]),0,0);q.globalCompositeOperation='source-over';q.drawImage(img(an,d[0]),0,0)}}
   c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;return c};
  const cb=P.cb&&P.cb[id],D=ks.map(x=>P.bd[x]);
  return M[id]=Object.assign({},R0,{i:mk(R0.i,cb?cb[0]:null,D.map(d=>[d[0],d[1]])),w:mk(R0.w,cb?cb[1]:null,D.map(d=>[d[2],d[3]])),__raw:R0,__bkc:ks})};
 /* 묶음 받는 중(=옷 대신 기본 모습) */
 const wait=an=>!OFF&&!!an&&want(an)===1;
 window.__BK={want,st,get,body,wait,hash:HASH,off:()=>OFF};
 /* 내 동물 묶음은 시작하자마자 받기 시작 */
 try{const c=JSON.parse(localStorage.getItem('sv_char')||'null');const a=c&&c.animal||(()=>{try{return JSON.parse(localStorage.getItem('sv_animal'))}catch(e){return localStorage.getItem('sv_animal')}})();if(a&&typeof a==='string')want(a)}catch(e){}
})();
