// ---- 함께 하기(멀티플레이) · 내 캐릭터(동물/직업) · 클라우드 저장
// 전송: online/config.js 에 Supabase 가 설정돼 있으면 Supabase Realtime(broadcast),
//       없으면 BroadcastChannel(같은 브라우저의 탭끼리만 = 로컬 테스트 모드).
(function(){
 const CFG=window.SV_ONLINE||{};
 /* 방문 기록: 기기마다 하루 한 줄을 sv_visits에 남김(익명 기기 번호 did·로그인 여부·폰 여부만, 개인정보 없음). 테이블이 없거나 실패해도 게임엔 영향 없음. 보는 법 docs/온라인_설정.md 3-4 */
 (function(){try{if(!CFG.url||!CFG.anonKey||navigator.webdriver)return;const n=new Date(),day=new Date(n.getTime()+9*36e5).toISOString().slice(0,10);if(localStorage.getItem('sv_visit_d')===day)return;let did=localStorage.getItem('sv_did');if(!did){did=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)).slice(0,36);localStorage.setItem('sv_did',did)}const au=localStorage.getItem('sv_auth')||'';fetch(CFG.url.replace(/\/$/,'')+'/rest/v1/'+(CFG.visits||'sv_visits'),{method:'POST',keepalive:true,headers:{apikey:CFG.anonKey,Authorization:'Bearer '+CFG.anonKey,'Content-Type':'application/json',Prefer:'return=minimal,resolution=ignore-duplicates'},body:JSON.stringify({day,did,login:/"mode":"save"/.test(au),mobile:matchMedia('(pointer:coarse)').matches})}).then(r=>{if(r.ok||r.status===409)localStorage.setItem('sv_visit_d',day)}).catch(()=>{})}catch(e){}})();
 const CHAT=CFG.chat===true; // 채팅은 꺼 둔다 (online/config.js 에 chat:true 를 넣으면 다시 켜짐)
 const D=window.SV_CHAR_DATA||{ANIMALS:[['rabbit','토끼','🐰']],JOBS:[['평민','🙂']]};
 const AN={};D.ANIMALS.forEach(a=>AN[a[0]]=a);
 const Lg=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 const char=()=>{const c=Object.assign({animal:'rabbit'},Lg('sv_char')||{});delete c.job;return c};
 // 동물 그림: 시작 화면 묶음(intro sheet)에서 잘라 캔버스로 (월드 아틀라스에 이미지를 더 늘리지 않음)
 const AIM={};const cut=(k)=>{const M=window.__INTRO_MAP||{},I=window.__svIntroImg,m=M[k];if(!m||!I||!I.complete||!I.naturalWidth)return null;const c=document.createElement('canvas');c.width=m[2];c.height=m[3];c.getContext('2d').drawImage(I,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);c.complete=true;c.naturalWidth=m[2];return c};
 const chOf=a=>{if(a==='rabbit')return RAB;if(AIM[a])return AIM[a];const i=cut('i_'+a),w=cut('w_'+a);if(i&&w)return AIM[a]={i,w};return RAB};window.__chOf=chOf;
 if(window.__svIntroImg&&!window.__svIntroImg.complete)window.__svIntroImg.addEventListener('load',()=>{if(window.__svApplyChar)window.__svApplyChar()});
 // 내 캐릭터 그림(월드 sprR + 각 구역 spr('rabbit') 이 window.__ME_CH 를 씀)
 let myChar=char();
 window.__svApplyChar=function(){const c=myChar=char();window.__ME_CH=chOf(c.animal);try{const n=localStorage.getItem('nick');if(n&&!(window.SV_WORDS&&!window.SV_WORDS.checkText(n).ok))NICK=n}catch(e){}hello(true)};
 window.svChar=char;window.svAnimalName=a=>(AN[a]||AN.rabbit)[1];
 window.__ME_CH=chOf(char().animal);

 // ---------- 전송 계층 ----------
 let myId='';try{myId=sessionStorage.getItem('sv_pid')}catch(e){}
 if(!myId){myId=Math.random().toString(36).slice(2,10);try{sessionStorage.setItem('sv_pid',myId)}catch(e){}}
 const OT={};window.__svOthers=OT;
 let send=()=>{},mode='off';
 function recv(m){if(!m||m.id===myId)return;if(m.k==='bye'){delete OT[m.id];return}
  let o=OT[m.id];if(!o){o=OT[m.id]={x:m.x||0,y:m.y||0,tx:m.x||0,ty:m.y||0,d:0,m:false,bub:null};if(m.k!=='hi')hello(true);else setTimeout(()=>hello(true),150+Math.random()*400)}
  o.last=performance.now();
  if(m.n!=null){o.n=String(m.n).replace(/[<>&"'`\u0000-\u001f]/g,'').slice(0,8);o.a=AN[m.a]?m.a:'rabbit';try{if(o.n){const WW=window.__rkWear=window.__rkWear||{},wj=JSON.stringify(o.w||{});if(JSON.stringify(WW[o.n]||{})!==wj){WW[o.n]=o.w||{};window.__rkAniV=(window.__rkAniV||0)+1;try{const S=JSON.parse(localStorage.getItem('sv_rkwear')||'{}');S[o.n]=o.w||{};const ks=Object.keys(S);if(ks.length>300)delete S[ks[0]];localStorage.setItem('sv_rkwear',JSON.stringify(S))}catch(_){}}}}catch(_){}try{if(o.n){const M=window.__rkAni=window.__rkAni||{};if(M[o.n]!==o.a){M[o.n]=o.a;window.__rkAniV=(window.__rkAniV||0)+1;const S=JSON.parse(localStorage.getItem('sv_rkani')||'{}');S[o.n]=o.a;const ks=Object.keys(S);if(ks.length>300)delete S[ks[0]];localStorage.setItem('sv_rkani',JSON.stringify(S))}}}catch(_){}o.w=m.w&&typeof m.w==='object'?m.w:{};
   {const f=m.f&&typeof m.f==='object'?m.f:{},T=performance.now(),ms=v=>T+Math.max(0,Math.min(60000,+v||0));o.f={b:+f.b>=1&&+f.b<=2.2?+f.b:0,bt:ms(f.bt),s:ms(f.s),h:ms(f.h),r:ms(f.r),a:typeof f.a==='string'&&/^[a-z]{1,12}$/.test(f.a)?f.a:'',at:ms(f.at)}}}
  if(typeof m.x==='number'){o.tx=m.x;o.ty=m.y;o.d=m.d|0;o.m=!!m.m;if(Math.hypot(o.tx-o.x,o.ty-o.y)>200){o.x=o.tx;o.y=o.ty}}
  if(CHAT&&m.k==='chat'&&m.t){const T0=performance.now();if(o.lastChat&&T0-o.lastChat<700)return;o.lastChat=T0;const t=String(m.t).replace(/[\u0000-\u001f]/g,'').slice(0,40);o.bub={t,at:performance.now()};try{CHL.push({n:o.n||'친구',t,at:performance.now()});if(CHL.length>30)CHL.shift()}catch(e){}}
  /* 이모지 말풍선(emote.js): 목록에 있는 이모지만, 0.5초에 한 번까지 */if(m.k==='emo'&&typeof m.e==='string'&&window.__svEmo&&window.__svEmo.ok(m.e)){const T0=performance.now();if(!o.emo||T0-o.emo.at>500)o.emo={e:m.e,at:T0}}}
 async function connect(){
  const sb=window.__svOnlineReady?await window.__svOnlineReady:null;
  if(sb){try{const ch=sb.channel(CFG.room||'sv-village',{config:{broadcast:{self:false}}});
    ch.on('broadcast',{event:'m'},({payload})=>recv(payload));
    await new Promise((ok,no)=>{ch.subscribe(s=>{if(s==='SUBSCRIBED')ok();else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT')no(new Error(s))})});
    send=m=>{ch.send({type:'broadcast',event:'m',payload:m})};mode='online';badge();hello(true);return}catch(e){console.warn('[눈꽃마을] 온라인 연결 실패 → 로컬 모드',e)}}
  if('BroadcastChannel' in window){const bc=new BroadcastChannel('sv-village');bc.onmessage=e=>recv(e.data);send=m=>{try{bc.postMessage(m)}catch(e){}};mode='local';badge();hello(true)}}
 /* 먹은 음식 효과(커짐·작아짐·통통·빨개짐·잠깐 뜨는 효과)도 같이 보냄: 남은 시간(ms)으로 */
 const fxOut=()=>{const F=window.__fx||{},n=performance.now(),r=v=>v>n?Math.min(60000,Math.round(v-n)):0;return{b:F.big>n?Math.min(2.2,1+.2*(F.bigN||1)):0,bt:r(F.big),s:r(F.small),h:r(F.hop),r:r(F.red),a:F.au&&F.au.t>n?F.au.k:'',at:F.au?r(F.au.t):0}};
 const fxSig=()=>{const f=fxOut();/* 옷·이름표를 바꾸면 바로 알림 */let w='';try{w=JSON.stringify(typeof WEAR==='object'?WEAR:{})}catch(e){}return [f.b,f.s>0,f.h>0,f.r>0,f.a,w].join('|')};let lastFx='';
 const info=()=>{const c=myChar;lastFx=fxSig();return{n:NICK,a:c.animal,w:typeof WEAR==='object'?WEAR:{},f:fxOut()}};
 let lastHi=0,lx=-1,ly=-1,ld=-1,lm=null,lastMv=0;
 // 미니게임 창(#mgov)이 열려 있으면 마을에서 잠깐 사라진다 (포탈 앞에 사람이 몰려 보이지 않게)
 const away=()=>!!document.getElementById('mgov');let wasAway=false;
 function hello(force){if(away())return;const T=performance.now();if(!force&&T-lastHi<3000)return;if(force&&T-lastHi<120)return;lastHi=T;send(Object.assign({k:'hi',id:myId,x:Math.round(p.x),y:Math.round(p.y),d:p.dir,m:p.mv},info()))}
 setInterval(()=>{if(window.__introOn||mode==='off')return;const T=performance.now();
  // 게임에 들어가면 '나가요' 신호를 한 번 보내 다른 사람 화면에서 지우고, 게임 중에는 위치를 보내지 않는다
  if(away()){if(!wasAway){wasAway=true;send({k:'bye',id:myId})}for(const id in OT)if(T-OT[id].last>12000)delete OT[id];return}
  // 게임에서 나오면 다시 인사해서 나타난다 (위치도 새로 보내게 기억을 지운다)
  if(wasAway){wasAway=false;lx=-1;hello(true)}
  /* 음식 효과가 생기거나 끝나면 바로 알림 */if(fxSig()!==lastFx)hello(true);
  if(Math.round(p.x)!==lx||Math.round(p.y)!==ly||p.dir!==ld||p.mv!==lm){if(T-lastMv>=160){lastMv=T;lx=Math.round(p.x);ly=Math.round(p.y);ld=p.dir;lm=p.mv;send({k:'mv',id:myId,x:lx,y:ly,d:ld,m:lm})}}
  hello(false);for(const id in OT)if(T-OT[id].last>12000)delete OT[id]},80);
 addEventListener('pagehide',()=>send({k:'bye',id:myId}));
 window.__svEmoSend=e=>send({k:'emo',id:myId,e:String(e).slice(0,12),x:Math.round(p.x),y:Math.round(p.y),d:p.dir,m:p.mv});
 let lastSend=0;window.__svChat=t=>{if(!CHAT)return;const T=performance.now();if(T-lastSend<700)return;lastSend=T;send({k:'chat',id:myId,t,x:Math.round(p.x),y:Math.round(p.y),d:p.dir,m:p.mv})};

 // ---------- 다른 친구들 그리기 ----------
 const F='"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
 /* 다른 친구 옷도 그 동물 걷기 높낮이에 맞춤(내 캐릭터의 WOF와 같은 계산) */const WOFO=new Map(),WREFO=[0,1,-1,-1];function wofOf(ch,dir,wc){if(!wc||!ch||!ch.w||!ch.i||!ch.w.complete||!ch.i.complete)return 0;let a=WOFO.get(ch.w);if(!a){const c=document.createElement('canvas');c.width=32;c.height=32;const q=c.getContext('2d',{willReadFrequently:true});const top=(im,sx,sy)=>{q.clearRect(0,0,32,32);q.drawImage(im,sx,sy,32,32,0,0,32,32);const d=q.getImageData(0,0,32,32).data;for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(d[(y*32+x)*4+3]>40)return y;return 0};a=[];try{for(let d=0;d<4;d++){const i0=top(ch.i,[0,2,3,1][d]*32,0);a.push([0,1,2,3].map(f=>(top(ch.w,f*32,d*32)-i0)-WREFO[f]))}}catch(e){a=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]}WOFO.set(ch.w,a)}return a[dir][wc-1]||0}
 /* 사람이 많아도 안 멈추게: 처음 보는 옷(옷+동물)은 한 프레임에 5ms까지만 맞추고, 못 맞춘 건 다음 프레임에(그동안은 그 옷 없이 기본 모습) */
 const DONE=new Set();let FT=-1,FS=0;const G=(k,f,fb)=>{if(DONE.has(k))return f();const n0=performance.now();if(FT!==window.__fid){FT=window.__fid;FS=0}if(FS>5)return fb;const r=f();FS+=performance.now()-n0;DONE.add(k);return r};window.__ogDone=DONE;
 function drawOther(o,t){/* 이 동물 옷 묶음을 받는 중이면 옷 없이 기본 모습 */if(o.w&&window.__BK&&window.__BK.wait(o.a)){const w0=o.w;o.w=null;try{drawOther(o,t)}finally{o.w=w0}return}const ch=chOf(o.a),walk=o.m&&Math.hypot(o.tx-o.x,o.ty-o.y)>.3||o.m,_bd=!o.w?ch:G('b|'+o.a+'|'+o.w.top+'|'+o.w.head+'|'+o.w.hair+'|'+o.w.face,()=>(()=>{let r=ch;if(!o.w)return r;const tp=o.w.top,hs=window.__hoodSuit&&(window.__hoodSuit(o.w.head)||window.__hoodSuit(o.w.hair));if(window.__bodyFor)r=window.__bodyFor(ch,(!tp||!/suit$/.test(tp))&&hs?hs:tp,o.a);if(window.__headHide)r=window.__headHide(r,o.w.head,o.a);if(window.__hairHide)r=window.__hairHide(r,o.w.hair,o.a);if(window.__faceHide)r=window.__faceHide(r,o.w.face,o.a);return r})(),ch),im=walk?_bd.w:_bd.i;if(!im||!im.complete)return;
  const x=Math.round(o.x),y=Math.round(o.y);g.fillStyle='rgba(120,100,150,.3)';g.fillRect(x-8,y-1,16,2);const by=y-30-(o.w&&o.w.feet==='feet_sh_fur'?3+Math.round(Math.sin(t/300)*1.5):0)/* 날개신: 살짝 떠서 걸음 */+(walk?0:(Math.sin(t/430+x)>.4?-1:0));
  const f=o.f||{},n=performance.now(),S=f.s>n?.6:(f.bt>n&&f.b?f.b:1),hop=f.h>n?Math.round(Math.abs(Math.sin(t/(walk?120:240)))*(walk?8:4)):0,tf=S!==1||hop,au=f.a&&f.at>n&&window.__drawTmpAura?f.a:'';
  if(tf){g.save();g.translate(x,y);g.scale(S,S);g.translate(-x,-y-hop/S)}
  if(au)window.__drawTmpAura(g,x,by,au,t,false);
  /* 남의 효과(오라)·날개·신발 이펙트도 보이게 */if(window.__fxOther)window.__fxOther(g,o,x,by,walk,t,false);
  const sx=walk?(Math.floor(t/110)%4)*32:[0,2,3,1][o.d]*32,sy=walk?o.d*32:0;
  /* 신속신: 지나온 자리에 잔상(내 캐릭터와 같은 방식) */if(o.w&&o.w.feet==='feet_sh_white'){const H=o.__gh||(o.__gh=[]);if(walk&&(!H.lt||n-H.lt>40)){H.lt=n;H.unshift({x:o.x,y:o.y,sx,sy,im,t:n});if(H.length>6)H.pop()}
   for(let i=H.length-1;i>=0;i--){const h=H[i],a=1-(n-h.t)/380;if(a<=0){H.splice(i,1);continue}if(Math.hypot(h.x-o.x,h.y-o.y)<3)continue;g.globalAlpha=Math.max(0,.6*a*(1-i/8));g.drawImage(h.im,h.sx,h.sy,32,32,Math.round(h.x-16),Math.round(by+(h.y-o.y)),32,32)}g.globalAlpha=1}
  g.drawImage(im,sx,sy,32,32,x-16,by,32,32);
  if(f.r>n){const rc=drawOther.rc||(drawOther.rc=document.createElement('canvas'));rc.width=rc.height=32;const q=rc.getContext('2d');q.drawImage(im,sx,sy,32,32,0,0,32,32);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(255,50,40,.4)';q.fillRect(0,0,32,32);g.drawImage(rc,x-16,by)}
  o.__row=44;const wc=walk?1+Math.floor(t/110)%4:0;if(typeof WORDER!=='undefined')for(const sl of WORDER){const id=o.w&&o.w[sl];if(!id||sl==='nametag'||window.__hideSl&&window.__hideSl(sl,o.a,o.w))continue;let li=G(sl+'|'+id+'|'+o.a,()=>{let li=sl==='feet'&&window.__shoeFor?(window.__shoeFor(id,ch,o.a)):sl==='bottom'&&window.__botFor?window.__botFor(id,o.a,ch):sl==='top'&&window.__topFor?window.__topFor(id,o.a,ch):(sl==='head'||sl==='band'||sl==='face'||sl==='hair'||sl==='waist'||sl==='hand')&&window.__headFor?window.__headFor(id,o.a,ch):(window.__wlNeed?window.__wlNeed(id):WL[id]);if(window.__stab&&sl!=='bottom'&&sl!=='feet')li=window.__stab(li,ch,sl,o.a);return li},null);if(!li)continue;if(window.__wearTop&&li.complete&&li.naturalWidth)o.__row=Math.min(o.__row,window.__wearTop(li));if(sl==='bottom'&&o.w.top&&window.__botMask&&DONE.has('top|'+o.w.top+'|'+o.a)){const t0=window.__topFor?window.__topFor(o.w.top,o.a,ch):WL[o.w.top],bm=window.__botMask(li,t0,wc,o.d,0);if(bm){g.drawImage(bm,x-16,by-12);continue}}if(li&&li.complete&&li.naturalWidth)g.drawImage(li,wc*32,o.d*44,32,44,x-16,by-12+(sl==='feet'||sl==='bottom'||li.__nw?0:wofOf(ch,o.d,wc)),32,44)}
  if(window.__fxOther)window.__fxOther(g,o,x,by,walk,t,true);
  if(au)window.__drawTmpAura(g,x,by,au,t,true);
  if(tf)g.restore()}
 window.__drawFriend=drawOther;/* game_look.js가 미니게임에 줄 그림을 그릴 때 씀 */
 /* 이름 아래 끝 높이: 입은 옷보다 항상 위(내 이름과 같은 계산) */const upOf=o=>{const f=o.f||{},n=performance.now();return window.__nameUp?window.__nameUp(o.__row===undefined?44:o.__row,o.w,f.s>n?.6:(f.bt>n&&f.b?f.b:1),f.h>n):34};
 function tagOther(o){const nm=o.n||'친구',up=upOf(o);/* 상점에서 산 꾸밈 이름표를 단 사람은 그 이름표로 보이게 (내 이름표 그리기와 같은 방식) */{const id=o.w&&o.w.nametag,ntd=id&&typeof NT_DATA!=='undefined'&&NT_DATA[id],nti=ntd&&typeof NTI!=='undefined'&&NTI[id];if(ntd&&nti&&nti.complete&&nti.naturalWidth){const sc=.5,ox=Math.round(o.x-ntd.anchor[0]*sc),oy=Math.round(o.y-up-ntd.anchor[1]*sc);g.save();g.imageSmoothingEnabled=false;g.drawImage(nti,ox,oy,ntd.size[0]*sc,ntd.size[1]*sc);g.font='700 7px '+F;g.textAlign='center';g.textBaseline='middle';g.fillStyle=ntd.color;const bx=ntd.box;g.fillText([...nm].slice(0,5).join(''),ox+(bx[0]+bx[2])/2*sc,oy+(bx[1]+bx[3])/2*sc+.5);g.restore();return}}g.save();g.font='700 7px '+F;g.textAlign='center';g.textBaseline='middle';const w=Math.ceil(g.measureText(nm).width)+10,h=10,x=Math.round(o.x-w/2),y=Math.round(o.y-up-11);/* 내 이름표와 같은 높이 */
  g.fillStyle='#2f6f8f';g.fillRect(x+1,y,w-2,h);g.fillRect(x,y+1,w,h-2);g.fillStyle='#fff';g.fillText(nm,o.x,y+h/2+.5);g.restore()}
 window.__svDrawOthers=function(E,t,vis){const T=performance.now();window.__fid=(window.__fid|0)+1;/* 한 화면 최대 25명: 많으면 나와 가까운 순 */const L=[];for(const id in OT){const o=OT[id];if(!o.n)continue;const k=Math.min(1,.18*(window.DTF||1));o.x+=(o.tx-o.x)*k;o.y+=(o.ty-o.y)*k;if(vis(o.x-20,o.y-60,o.x+20,o.y+10))L.push(o)}
  if(L.length>25){const P=window.__pPos?window.__pPos():{x:0,y:0};L.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));L.length=25}
  for(const o of L){E.push({sy:o.y,d:()=>drawOther(o,t)});E.push({sy:1e6-6,d:()=>{tagOther(o);if(o.bub&&T-o.bub.at<5000&&typeof wbub==='function')wbub(o.x,o.y-upOf(o)-2,o.bub.t)}})}};

 // 접속 인원 표시("○명 접속 중")는 뺐다. 연결될 때 부르는 badge()는 아무것도 하지 않는다
 function badge(){}

 // ---------- 클라우드 저장 (계정으로 시작하기) ----------
 const snap=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if((k.startsWith('sv_')&&k!=='sv_auth'&&k!=='sv_cloud_t')||k==='nick')d[k]=localStorage.getItem(k)}return d};
 let lastJ='',busy=false;
 async function push(){const a=Lg('sv_auth');if(window.__svLeaving||!a||a.mode!=='save'||busy)return;const sb=window.__svOnlineReady&&await window.__svOnlineReady;if(!sb)return;
  const {data}=await sb.auth.getSession();const s=data&&data.session;if(!s)return;const d=snap(),j=JSON.stringify(d);if(j===lastJ)return;busy=true;
  try{d.__t=Date.now();const {error}=await sb.from(CFG.table||'sv_saves').upsert({user_id:s.user.id,data:d,updated_at:new Date().toISOString()});if(error)throw error;lastJ=j;localStorage.setItem('sv_cloud_t',String(d.__t))}
  catch(e){console.warn('[눈꽃마을] 클라우드 저장 실패',e)}finally{busy=false}}
 window.svCloudSave=push;setInterval(push,20000);document.addEventListener('visibilitychange',()=>{if(document.hidden)push()});

 // ---------- 닉네임을 계정(profiles)·윷놀이와 맞추기 ----------
 // 설정·호패·사용법의 이름 칸은 모두 NICK을 바꾼다. 1초마다 보고, 바뀐 뒤 1.5초 그대로면
 // 윷놀이 이름(yut.name)에 쓰고, 로그인 상태면 계정 닉네임과 맞춘다(svAccount.syncNick: 계정 이름과 다를 때만 저장).
 // 계정 읽기·저장이 실패하면 10초 뒤 다시 시도한다.
 let nkSeen=null,nkAt=0,nkShared=null,nkBusy=false;
 setInterval(async()=>{const A=window.svAccount;if(window.__introOn||nkBusy||!A)return;
  const v=A.NICK_OK(typeof NICK==='string'?NICK:'');if(!v)return;const T=performance.now();
  if(v!==nkSeen){nkSeen=v;nkAt=T;return}
  if(T<nkAt+1500)return;
  if(v!==nkShared){A.shareName(v);nkShared=v}
  nkBusy=true;try{if(!await A.syncNick(v))nkAt=T+10000}finally{nkBusy=false}},1000);

 // 시작 화면 → 마을: 도착 인사 + 구역 이름 배너
 const start=()=>{window.__svApplyChar();connect();setTimeout(()=>{try{if(typeof showZone==='function')showZone('눈꽃마을');if(window.toast&&LS('sv_tut'))toast('어서 와요\n'+NICK+'님! ❄')}catch(e){}},700)};
 if(window.__introOn)addEventListener('sv-intro-done',start,{once:true});else start();
})();
