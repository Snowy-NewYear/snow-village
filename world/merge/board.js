/* 눈꽃마을 게시판: 애완동물 자랑(갤러리) · 건의함(오류·불편·건의·문의)
 * - 시작 화면(오른쪽 위 ✉)과 마을(눈꽃당 앞 게시판) 어디서든 window.SVBoard.open('pet'|'fb')
 * - 애완동물 자랑: Supabase(online/config.js)가 연결돼 있으면 sv_board 테이블에 올려 모두가 봄. 아니면 이 기기에만 저장(sv_board_*)
 * - 건의함: 비공개. 구글 시트(+메일)로만 보내고(SV_ONLINE.suggestUrl) 목록엔 내가 쓴 글만 보임
 * - 창은 심부름 게시판과 같은 두루마리(SnowHelp). 동물 자랑: 내 자랑 탭(지우기), 이모티콘 달기(댓글 없음, sv_board_react)
 * - 마을 게시판은 지나가면 바로 열리지 않고 "열어 볼까?"를 먼저 물어봄: window.boardAsk(이름)
 */
(function(){
const esc=s=>String(s==null?'':s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const LSg=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const nick=()=>{try{return localStorage.getItem('nick')||'눈꽃 친구'}catch(e){return '눈꽃 친구'}};
const sb=()=>window.__sb||null, TB=()=>(window.SV_ONLINE&&SV_ONLINE.boardTable)||'sv_board';
// 미리 넣은 자랑 사진 (빌드 때 world/board/pet*.jpg → 한 장 판)
const SEED=[['코앞까지 왔어요! 킁킁'],['아기 기니보구 월요팅하세요💕'],['별 목걸이 했어요 ⭐'],['빼꼼… 간식 있어요?'],['건초 먹는 중이에요 🌾']];
const seed=()=>{const n=window.__PET_N||0,a=[];for(let i=0;i<n;i++)a.push({id:'s'+i,seed:i,nick:'눈꽃마을',body:(SEED[i]||[''])[0],t:Date.UTC(2026,11,1,3,i)});return a.reverse()};
const CATS=[['inc','불편'],['ask','문의'],['idea','아이디어'],['good','칭찬'],['etc','기타']];
/* 예전 분류(오류·건의)로 쓴 글도 이름이 나오게 */const catNm=k=>(CATS.concat([['bug','불편']]).find(c=>c[0]===k)||['','기타'])[1];
const FBSUB='눈꽃마을을 즐기면서\n불편하거나 추가하면 좋을 부분들\n편하게 남겨 주세요.';
const ago=t=>{const d=(Date.now()-t)/1000;if(d<60)return '방금';if(d<3600)return Math.floor(d/60)+'분 전';if(d<86400)return Math.floor(d/3600)+'시간 전';const x=new Date(t);return (x.getMonth()+1)+'월 '+x.getDate()+'일'};
const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s)&&s.length<400000;

/* ---------- 저장소 ---------- */
const local=k=>(LSg('sv_board_'+k)||[]).filter(p=>p&&p.t);
async function list(k){const L=local(k);let R=[];const c=sb();
 /* 동물 자랑: 서버 글은 관리자가 승인한(status='ok') 것만. 내가 올린 글은 이 기기 사본으로 보이고 승인 상태를 붙임 */
 if(c&&k==='pet'){const ids=L.map(p=>p.sid).filter(x=>x!=null);if(ids.length){try{const {data,error}=await c.rpc('sv_board_status',{ids});if(!error&&data){const S={};data.forEach(r=>S[r.id]=r.status);L.forEach(p=>{if(p.sid!=null&&S[p.sid])p.st=S[p.sid]})}}catch(e){}}}
 if(c&&k!=='fb'){try{const {data,error}=await c.from(TB()).select('id,kind,nick,cat,body,img,created_at').eq('kind',k).eq('status','ok').order('created_at',{ascending:false}).limit(60);
  if(!error&&data){const MI=LSg('sv_board_mine')||[],HD=LSg('sv_board_hide')||[];const SI=L.map(p=>p.sid);R=data.filter(r=>!HD.includes('r'+r.id)&&!SI.includes(r.id)).map(r=>({id:'r'+r.id,mine:MI.includes('r'+r.id)?1:0,nick:String(r.nick||'').slice(0,12),cat:r.cat,body:String(r.body||'').slice(0,400),img:okImg(r.img)?r.img:'',t:Date.parse(r.created_at)||0}))}}catch(e){}}
 const all=L.map(p=>Object.assign({mine:1},p)).concat(R).sort((a,b)=>b.t-a.t);
 return k==='pet'?all.concat(seed()):all}
/* 건의함 → 구글 시트(+메일). online/config.js 의 suggestUrl(구글 Apps Script 웹 앱 주소)로 보냄. 설정법: docs/건의함_구글시트_설정.md */
async function fbSend(p){const u=window.SV_ONLINE&&SV_ONLINE.suggestUrl;if(!u)return false;
 const a=(()=>{try{return JSON.parse(localStorage.getItem('sv_char'))||{}}catch(_){return {}}})();
 try{await fetch(u,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({nick:p.nick,cat:catNm(p.cat),body:p.body,animal:a.animal||'',ua:navigator.userAgent.slice(0,160),page:location.href.slice(0,200)})});return true}catch(e){return false}}
async function post(k,o){const p={id:'l'+Date.now(),nick:nick().slice(0,12),cat:o.cat||'',body:o.body.slice(0,400),img:o.img||'',t:Date.now()};const c=sb();
 if(k==='fb'){/* 비공개: 다른 사람이 볼 수 있는 sv_board 에는 올리지 않음. 시트로 보내고 내 기기에 사본만 남김 */const ok=await fbSend(p);p.sent=ok?1:0;const L=local(k);L.unshift(p);while(L.length>30)L.pop();LSs('sv_board_'+k,L);return {ok:1,server:ok}}
 let srv=0;if(c){try{/* 승인 대기로 올림: 서버 함수 sv_board_post(번호를 돌려줌), 없으면 그냥 넣기 */let {data,error}=await c.rpc('sv_board_post',{p_kind:k,p_nick:p.nick,p_cat:p.cat,p_body:p.body,p_img:p.img||null});
  if(error)({error}=await c.from(TB()).insert({kind:k,nick:p.nick,cat:p.cat,body:p.body,img:p.img||null}));if(!error){srv=1;if(typeof data==='number'||typeof data==='string')p.sid=+data;p.st='wait'}}catch(e){}}
 const L=local(k);L.unshift(p);while(L.length>(srv?12:30))L.pop();
 if(!LSs('sv_board_'+k,L)){L.shift();if(srv){/* 사진 사본이 안 들어가면 글만 */p.img='';L.unshift(p);LSs('sv_board_'+k,L);return {ok:1,server:1}}return {ok:0,msg:'기기 저장 공간이 모자라요. 예전 글을 지워 주세요.'}}return {ok:1,server:srv}}
async function del(k,id){const me=local(k).find(p=>p.id===id);LSs('sv_board_'+k,local(k).filter(p=>p.id!==id));if(me&&me.sid!=null){const c=sb();if(c){try{await c.from(TB()).delete().eq('id',me.sid)}catch(e){}}}
 /* 서버 글: 지우기를 시도하고(정책이 있으면 지워짐), 어떻든 이 기기에서는 다시 안 보이게 */if(/^r\d+$/.test(id)){const c=sb();if(c){try{await c.from(TB()).delete().eq('id',+id.slice(1))}catch(e){}}const HD=LSg('sv_board_hide')||[];HD.push(id);LSs('sv_board_hide',HD.slice(-200));LSs('sv_board_mine',(LSg('sv_board_mine')||[]).filter(x=>x!==id))}}
const likes=()=>LSg('sv_board_like')||{};

/* ---------- 창: 심부름 게시판과 같은 두루마리(크기 고정) · 위 한 줄 안내 · 가운데 목록(안에서 스크롤) · 아래 버튼 ---------- */
const EMO=['❤️','😍','😆','👍'];
const css=`.sh-back.sh-web:has(.bq) .sh-scroll{zoom:.74}.sh-back.sh-web:has(.bq) .sh-guide{zoom:1.3}
.sh-back.sh-web:has(.rk-list) .sh-scroll{zoom:.74}.sh-back.sh-web:has(.rk-list) .sh-guide{zoom:1.3}
.sh-body:has(.bq){align-items:stretch!important;justify-content:center!important}.sh-body:has(.bq)>.sh-guide{flex:1;display:flex!important;flex-direction:column;min-height:0}.sh-guide>.ppw:has(.bq){flex:1;display:flex;flex-direction:column;min-height:0;width:100%}
.pp.bq{flex:1;min-height:0;width:100%;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;gap:.6em!important;padding:.2em 0 0!important;font-size:15px}
.bq-sub{margin:0;font-weight:700;color:#8a5a3a;text-align:center}
.bq-tabs{display:flex;gap:.5em}.bq-tabs button{flex:1;height:2.2em;border-radius:1.1em;border:2px solid #d9b873;background:#f6ecd8;color:#6a4a32;font:inherit;font-weight:700!important;cursor:pointer}.bq-tabs button.on{background:#c0503c;border-color:#8a2f20;color:#fff}
.bq-main{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:.15em .2em .3em}
/* 가운데가 비어 보이지 않게: 빈 안내·완료는 세로 가운데, 안내 쪽지는 맨 아래, 글쓰기 칸은 남는 높이만큼 */
.bq-main{display:flex;flex-direction:column}.bq-main>.bq-emp,.bq-main>.bq-ok{margin:auto 0}.bq-main>.bq-note{margin-top:auto;padding-top:.8em}.bq-main>textarea{flex:1;min-height:6.5em}
.bq-emp i{display:block;font-style:normal;font-size:2.6em;margin-bottom:.25em}.bq-emp{font-size:1.05em}
.bq-foot{display:flex;gap:.6em}.bq-foot .pp-b{flex:1;min-width:0;height:2.5em}
.bq-c{box-sizing:border-box;background:#fbf3e1;border:2px dashed #d9b873;border-radius:.8em;box-shadow:0 2px 0 rgba(120,80,40,.15)}
.bq-gal{display:grid;grid-template-columns:repeat(3,1fr);gap:.6em}.sh-back:not(.sh-web) .bq-gal{grid-template-columns:repeat(2,1fr)}
.bq-cd{padding:.45em;text-align:left;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;gap:.3em;min-width:0}
.bq-ph{display:block;width:100%;aspect-ratio:1;border-radius:.55em;background:#f3e6d2 center/cover no-repeat}
.bq-cp{font-weight:700!important;font-size:.9em;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bq-nk{font-size:.72em;color:#a07a5c}
.bq-rx{display:flex;flex-wrap:wrap;gap:.2em .45em;font-size:.72em;color:#8a6a4e;min-height:1.2em}
.bq-main:has(.bq-dt){display:flex;flex-direction:column}.bq-dt{flex:1;min-height:0;display:flex;gap:1em;align-items:center;container-type:size}.bq-dt>.bq-ph{flex:0 0 auto;width:min(100cqh,56cqw);height:min(100cqh,56cqw);aspect-ratio:auto;box-sizing:border-box;border:2px solid #ecdcbc}.bq-dt>.bq-tx{align-self:stretch}
.bq-dt>.bq-tx{flex:1;align-self:stretch;justify-content:flex-start;gap:.45em;padding:1em 1.1em;overflow:auto}.bq-say{font-size:1.6em!important;font-weight:700!important;color:#5a3a24;text-align:left;line-height:1.3}.bq-dt .bq-meta{justify-content:flex-start;font-size:.85em}.bq-body{color:#4a3424;font-size:.98em;margin:.3em 0 0!important;flex:1}.bq-dt .bq-emw{margin-top:auto;display:flex;flex-direction:column;gap:.4em}.bq-hr{display:block;border-top:2px dashed #e6d3b0;margin:.2em 0}.bq-dt .bq-lb{text-align:left;margin:0}
.sh-back:not(.sh-web) .bq-dt{flex-direction:column;align-items:center;gap:.6em}.sh-back:not(.sh-web) .bq-dt>.bq-ph{width:min(100cqw,40cqh);height:min(100cqw,40cqh)}.sh-back:not(.sh-web) .bq-dt>.bq-tx{align-self:stretch;flex:1;padding:.6em .8em;gap:.5em}
.bq-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:.5em}.bq-tx p{margin:0;line-height:1.5;white-space:pre-wrap;word-break:break-all;-webkit-user-select:text;user-select:text}
.bq-emo{display:grid;grid-template-columns:repeat(5,minmax(0,3.4em));justify-content:start;gap:.4em}.bq-emo button{display:flex;flex-direction:column;align-items:center;gap:.15em;padding:.45em 0 .35em;border-radius:.8em;border:2px solid #e6d3b0;background:#fff;font:inherit;cursor:pointer;color:#6a4a32}.bq-emo button span{font-size:1.5em;line-height:1}.bq-emo button.on{background:#ffe1ea;border-color:#e88aa8}.bq-emo b{font-weight:700!important;font-size:.85em}
.bq-it{padding:.6em .8em;margin-bottom:.55em}.bq-it p{margin:.35em 0 0;line-height:1.45;white-space:pre-wrap;word-break:break-all;-webkit-user-select:text;user-select:text}
.bq-meta{display:flex;align-items:center;gap:.5em;font-size:.78em;color:#a07a5c}.bq-meta .sp{flex:1}
.bq-dl{border:2px solid #e6b4ac;background:#fff;color:#a8442f;border-radius:.8em;padding:.15em .7em;font:inherit;font-size:.95em;font-weight:700!important;cursor:pointer}.bq-dl.sure{background:#c0503c;color:#fff;border-color:#8a2f20}
.bq-mine{display:flex;gap:.7em;align-items:center;padding:.5em;margin-bottom:.55em}.bq-mine .bq-ph{flex:0 0 4.6em;width:4.6em}.bq-mine .bq-tx{gap:.25em}
.bq-tg{display:inline-block;padding:.05em .6em;border-radius:1em;font-size:.95em;font-weight:700!important;color:#fff;background:#c88a4a}.bq-tg.bug{background:#e06a6a}.bq-tg.inc{background:#e39a3a}.bq-tg.idea{background:#5fae78}.bq-tg.ask{background:#6a92d8}.bq-tg.etc{background:#9a8a7a}.bq-tg.good{background:#e889a8}
.bq-emp{text-align:center;color:#a88a70;padding:2.4em .5em;line-height:1.7}
.bq-note{margin:0;font-size:.75em;color:#9a7458;text-align:center}
.bq .bq-in{box-sizing:border-box;width:100%;border:2px solid #e0b47c;border-radius:.8em;padding:.5em .6em;font:inherit;font-size:16px;color:#4a2f20;background:#fff;margin-bottom:.3em;-webkit-user-select:text;user-select:text}.bq-lb{display:block;font-size:.85em;font-weight:700!important;margin:.2em .1em .35em;color:#6a4a32}
.bq textarea{box-sizing:border-box;width:100%;min-height:6.5em;resize:none;border:2px solid #e0b47c;border-radius:.8em;padding:.6em;font:inherit;font-size:16px;color:#4a2f20;background:#fff;-webkit-user-select:text;user-select:text}
.bq-chips{display:flex;gap:.4em;margin-bottom:.6em}.bq-chips button{flex:1;padding:.4em .2em;border:2px solid #e0b47c;border-radius:.7em;background:#fff;font:inherit;font-weight:700!important;color:#7a5032;cursor:pointer}.bq-chips button.on{background:#c0503c;border-color:#8a2f20;color:#fff}
.bq-pick{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:.2em;width:100%;aspect-ratio:2.2;border:2px dashed #d7a66c;border-radius:.8em;background:#fffdf6 center/cover no-repeat;color:#a07a5c;font:inherit;cursor:pointer;margin-bottom:.6em}.bq-pick.has span{display:none}.bq-dt .bq-tx,.bq-dt .bq-tx p,.bq-main:has(#bti) .bq-lb{text-align:left}.bq-main:has(#bti) .bq-pick{aspect-ratio:auto;flex:1 1 0;min-height:5em;max-height:13em}.bq-main:has(#bti)>textarea{flex:0 0 auto;min-height:4.5em;height:4.5em}.sh-back:not(.sh-web) .bq-dt>.bq-ph{width:min(100cqw,32cqh);height:min(100cqw,32cqh)}
.bq-cnt{text-align:right;font-size:.72em;color:#b0907a;margin-top:.2em}.bq-msg{font-size:.82em;color:#d0564a;min-height:1.2em;margin:.3em .1em 0}
.bq-ok{text-align:center;padding:2.5em .5em;line-height:1.7}.bq-ok b{font-size:2.4em;display:block}
/* 4개 게시판 공통 글꼴 */.pp.bq{font-family:'SnowText','Noto Sans KR',sans-serif}.bq-sub{font-weight:500!important}
/* 동물 자랑 목록 카드: 제목(굵게, 길면 …) · 글쓴이(더 작게) 모두 칸 안에 */.bq-cd{overflow:hidden}.bq-cw{display:flex;flex-direction:column;gap:.1em;min-width:0;padding:0 .25em .1em}.bq-cw b{display:block;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:'SnowText',sans-serif!important;font-weight:700!important}.bq-cw .bq-cp{font-size:.78em;color:#4a2f20}.bq-cw .bq-nk{font-size:.66em;color:#a07a5c}
.sh-back:not(.sh-web) .bq-cw .bq-cp{font-size:.68em}.sh-back:not(.sh-web) .bq-cw .bq-nk{font-size:.58em}.bq .bq-dt{display:grid!important;grid-template-columns:auto 1fr;align-items:stretch;align-content:center}.bq .bq-dt>.bq-tx{contain:size;overflow:auto}.bq-dt .bq-lc>.bq-ph:not([style*="background-size"]){background-size:contain!important;background-position:center;background-color:#f3e6d2}.sh-back:not(.sh-web) .bq .bq-dt{gap:.5em}.sh-back:not(.sh-web) .bq .bq-dt .bq-lc{width:min(calc(100cqh - 3.4em),58cqw)!important;align-items:stretch}.sh-back:not(.sh-web) .bq .bq-dt .bq-lc>.bq-ph{width:100%!important}.sh-back:not(.sh-web) .bq .bq-dt .bq-emo button{flex-direction:column;gap:0;padding:.15em 0;font-size:.8em}.sh-back:not(.sh-web) .bq .bq-dt>.bq-tx{font-size:.78em;padding:.5em .55em}.sh-back:not(.sh-web) .bq .bq-dt .bq-meta{flex-wrap:wrap;gap:.1em .45em}.sh-back:not(.sh-web) .bq .bq-dt .bq-meta>*{white-space:nowrap}/* 글씨 크기·굵기: 게임 순위 기준(본문 17px·모바일 13px 보통, 강조 1.18배 볼드) */.bq-mbx{width:5.4em!important;height:4.5em!important;max-width:none!important;object-fit:contain;flex:none;image-rendering:pixelated;display:block;margin:0 auto}.bq-emp i:has(.bq-mbx){display:flex!important;justify-content:center;margin:0}.bq-emp:has(.bq-mbx){padding:.5em!important}.bq-emo button b{display:none!important}.bq-fe{display:flex;flex-direction:column;gap:1.1em;align-items:center;color:#6a5040!important;padding:0 .8em!important;word-break:keep-all}.bq-fe .bq-note{margin:0!important;padding:0!important}.bq-main>.bq-chips,.bq-main>.bq-cnt,.bq-main>.bq-msg{flex:0 0 auto!important}.bq-main>textarea{flex:1 1 0!important;min-height:4.5em!important;margin:.5em 0 0!important}.bq-main:has(>textarea){gap:0!important}body .bq:has(.bq-emp){justify-content:center!important;gap:1.3em!important}body .bq:has(.bq-emp) .bq-main{flex:0 1 auto!important}body .bq:has(.bq-emp) .bq-emp{padding:.6em .5em!important}.sh-back:not(.sh-web) .bq p.bq-sub,.sh-back:not(.sh-web) .bq p.bq-note{font-size:13px!important}body .bq .bq-cd{padding:.6em .6em .65em!important;gap:.5em!important;box-sizing:border-box}body .bq .bq-cd .bq-ph{border-radius:.5em!important}body .bq .bq-cd .bq-cw{padding:0 .35em!important;gap:.2em!important}body .bq{--bf:17px}body .sh-back:not(.sh-web) .bq,.sh-back:not(.sh-web) .bq{--bf:13px}.sh-back:not(.sh-web) .bq .bq-dt>.bq-tx{font-size:1em!important}body .bq .bq-cw .bq-cp{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-cw .bq-nk{font-size:calc(var(--bf)*0.82)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-dt .bq-say{font-size:calc(var(--bf)*1.18)!important;font-weight:700!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-dt .bq-nm{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-dt .bq-meta span{font-size:calc(var(--bf)*0.82)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-dt .bq-body{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-dt .bq-emo b{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-fr .bq-tg{font-size:calc(var(--bf)*0.82)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-fr .bq-pv{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-fr .bq-fn{font-size:calc(var(--bf)*0.82)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-fr .bq-ft{font-size:calc(var(--bf)*0.82)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}body .bq .bq-mine .bq-cp{font-size:calc(var(--bf)*1)!important;font-weight:500!important;font-family:'SnowText','Noto Sans KR',sans-serif!important}
/* 자세히: 왼쪽 사진+이모티콘, 오른쪽 제목·글쓴이·본문 */.bq-dt .bq-lc{flex:0 0 auto;display:flex;flex-direction:column;gap:.55em;align-items:stretch;width:min(calc(100cqh - 4.6em),52cqw)}.bq-dt .bq-lc>.bq-ph{width:100%;height:auto;aspect-ratio:1;box-sizing:border-box;border:2px solid #ecdcbc}.bq-dt .bq-emo{grid-template-columns:repeat(5,1fr)}.bq-dt .bq-emo button{padding:.3em 0 .25em}
.bq-dt .bq-say{font-family:'SnowText',sans-serif!important;font-weight:700!important;font-size:1.35em!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:keep-all;overflow-wrap:anywhere}.bq-dt .bq-nm{font-family:'SnowText',sans-serif!important;font-weight:700!important;font-size:1.05em;color:#8a5a3a}.bq-dt .bq-meta{gap:.6em}.bq-dt .bq-body{font-weight:500;font-size:1em;line-height:1.55;word-break:keep-all;overflow-wrap:anywhere;flex:0 1 auto}.bq-nob{color:#b99a80!important}
.bq-dt .bq-say{flex:none}.sh-back:not(.sh-web) .bq-dt .bq-lc{width:100%;align-items:center}.sh-back:not(.sh-web) .bq-dt .bq-lc>.bq-ph{width:min(100%,46cqh);max-width:100%}.sh-back:not(.sh-web) .bq-dt .bq-emo{width:100%}.sh-back:not(.sh-web) .bq-dt .bq-emo button{flex-direction:row;justify-content:center;gap:.25em;padding:.3em 0}.sh-back:not(.sh-web) .bq-dt .bq-emo button span{font-size:1.2em}.sh-back:not(.sh-web) .bq-dt .bq-say{font-size:1.2em!important}.sh-back:not(.sh-web) .bq-dt>.bq-tx{flex:1 1 auto;min-height:0;overflow:auto}
/* 건의·문의 목록: 분류 / 내용 미리보기 / 글쓴이 / 시간 */.bq-fl{display:flex;flex-direction:column;gap:.45em}.bq .bq-fr{display:flex!important;align-items:center;gap:.6em;padding:.6em .8em!important;min-width:0;text-align:left!important}.bq .bq-fr .bq-tg{flex:none;font-size:.8em!important;padding:.15em .7em!important;white-space:nowrap}.bq .bq-pv{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500!important;color:#4a3424;text-align:left}.bq .bq-fn{flex:none;max-width:6em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.82em!important;color:#8a5a3a;font-weight:700!important}.bq .bq-ft{flex:none;font-size:.78em!important;color:#a07a5c;white-space:nowrap}
.bq .bq-fr{display:grid!important;grid-template-columns:5.2em minmax(0,1fr) 6.4em 4.4em;align-items:center;column-gap:.7em}.bq .bq-fr .bq-tg{justify-self:start;width:100%;box-sizing:border-box;text-align:center!important;padding:.15em 0!important}.bq .bq-fr .bq-pv{justify-self:stretch;text-align:left!important}.bq .bq-fr .bq-fn{justify-self:start;max-width:100%;text-align:left!important}.bq .bq-fr .bq-ft{justify-self:start;text-align:left!important}.sh-back:not(.sh-web) .bq .bq-fr{grid-template-columns:3.6em minmax(0,1fr) auto;row-gap:.3em}.sh-back:not(.sh-web) .bq .bq-fr .bq-tg{padding:.1em 0!important}.sh-back:not(.sh-web) .bq .bq-fr .bq-pv{grid-column:1 / -1;grid-row:2}.sh-back:not(.sh-web) .bq .bq-fr .bq-fn{margin-left:0}.sh-back:not(.sh-web) .bq .bq-fr .bq-ft{justify-self:end}
.bq-chips{margin-top:.2em}.bq-chips button{font-size:.9em}
/* 리액션 4개: 아이콘 아래에 아주 작게 횟수 */.bq .bq-emo,.bq .bq-dt .bq-emo{grid-template-columns:repeat(4,1fr)!important}.bq .bq-emo button,.sh-back:not(.sh-web) .bq .bq-dt .bq-emo button{flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:.05em!important;padding:.3em 0 .2em!important}body .bq .bq-dt .bq-emo button b,.bq .bq-emo button b{display:block!important;font-size:8px!important;margin-top:1px;line-height:1!important;font-weight:700!important;color:#a07a5c}.bq .bq-emo button.on b{color:#c0503c}
.bq-st{display:inline-block;padding:.05em .55em;border-radius:1em;background:#f3e1b8;color:#8a5a2a;font-weight:700!important;font-size:.95em}.bq-st.no{background:#f6d6d0;color:#a8442f}
/* 관리자 내리기·내린 글 */body .bq .bq-dt .bq-off{flex:none;padding:.3em .9em!important}.bq-ofl{display:flex;flex-direction:column;gap:.5em}/* 관리자 승인 */.bq-ad{display:flex;gap:.7em;align-items:center;padding:.5em;margin-bottom:.55em}.bq-ad .bq-ph{flex:0 0 5.2em;width:5.2em;cursor:zoom-in}.bq-ad .bq-tx{gap:.2em}.bq-ad .bq-bt{display:flex;flex-direction:column;gap:.35em}.bq-ad .bq-bt button{border:2px solid #8a6a4e;border-radius:.8em;padding:.25em .8em;font:inherit;font-weight:700!important;cursor:pointer;background:#fff8e6;color:#6a4a32}.bq-ad .bq-bt .y{background:#5fae78;border-color:#3f8a5a;color:#fff}
/* 내가 쓴 글 한 줄: 글자 왼쪽 정렬, 지우기 버튼 크게·점선 테두리에서 띄움 */body .bq .bq-mine .bq-tx{align-items:flex-start!important;text-align:left!important}body .bq .bq-mine .bq-cp,body .bq .bq-mine .bq-meta{text-align:left!important;justify-content:flex-start!important;width:100%}body .bq .bq-mine .bq-dl{flex:none;padding:.25em .65em!important;margin-right:.6em;font-size:.82em!important;border-radius:.8em}/* 승인 화면: 글자 왼쪽 정렬·작게, 버튼 작게 */body .bq .bq-ad .bq-tx{align-items:flex-start!important;text-align:left!important;min-width:0}body .bq .bq-ad .bq-cp{font-size:.9em!important;text-align:left!important;width:100%}body .bq .bq-ad .bq-nk{font-size:.75em!important;text-align:left!important}body .bq .bq-ad .bq-tx p{font-size:.72em!important;text-align:left!important;margin:0}body .bq .bq-ad .bq-tx,body .bq .bq-mine .bq-tx{gap:.05em!important;line-height:1.25!important}body .bq .bq-ad .bq-tx>*,body .bq .bq-mine .bq-tx>*{margin:0!important;line-height:1.25!important}body .bq .bq-ad .bq-tx{gap:.3em!important}body .bq .bq-ad .bq-tx>*{line-height:1.4!important}body .bq .bq-meta .bq-st{font-size:.72em!important;padding:.2em .7em!important;line-height:1.2!important;font-weight:600!important}body .bq .bq-ad .bq-bt{gap:.5em;margin-right:.9em}body .bq .bq-ad .bq-bt button{font-size:.68em!important;padding:.32em .75em!important;min-height:0!important;height:auto!important;line-height:1.2!important;border-radius:.65em;border-width:1.5px!important}/* 건의함: 안내 문구 + 아래 글쓰기 버튼만 */.bq-fe2{margin:auto 0;text-align:center;line-height:1.8;font-size:1.1em;color:#6a4a32}.bq-fe2 i{display:block;font-style:normal;font-size:2.4em;margin-bottom:.2em}/* 2026-12-21: 글이 없을 때도 위 안내 문구는 맨 위, 아래 버튼은 맨 아래에 고정 (빈 안내만 가운데) */body .bq:has(.bq-emp){justify-content:flex-start!important;gap:.6em!important}body .bq:has(.bq-emp) .bq-main{flex:1 1 auto!important;min-height:0}body .bq:has(.bq-emp) .bq-main>.bq-emp{margin:auto 0}body .bq .bq-foot{margin-top:auto}`;
let cur=null,G=null;
const $=s=>G&&G.querySelector(s),$$=s=>G?[...G.querySelectorAll(s)]:[];
function ensure(){if(document.getElementById('bqCss'))return;const st=document.createElement('style');st.id='bqCss';st.textContent=css;document.head.appendChild(st)}
/* sub: 위 안내 한 줄, tabs: 탭 html, main: 가운데, foot: 아래 버튼 */
const MBX=()=>{if(MBX.u)return MBX.u;/* 마을 까치(소원 할매 심부름 앉은 그림) 그대로 + 다리에 쪽지 */const R=["......kk..........", ".....kkkk.........", "....kkwkkk........", "....kkkkkky.......", "....kkkkkk........", "...bkwwwwk........", "...bkwwwwkk.......", "...bkkwwkkkkk.....", "......kk..kkkkk...", "......d.d....kkk..", "......r...........", "......r...........", "....onrnno........", "....onrnno........", ".....oooo........."],P={"k": "#2a2433", "w": "#fbf8ff", "b": "#4f7fd0", "d": "#8a6a5a", "y": "#f0b14a", "o": "#5a3a2a", "n": "#f3e3bf", "r": "#d8392f"},c=document.createElement('canvas');c.width=18;c.height=R.length;const q=c.getContext('2d');R.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(P[r[x]]){q.fillStyle=P[r[x]];q.fillRect(x,y,1,1)}});return MBX.u=c.toDataURL()};function frame(sub,main,foot,tabs){if(!G||!document.body.contains(G))return;G.innerHTML=`<div class="ppw"><div class="pp bq sh-nopg">${sub?`<p class="bq-sub">${esc(sub)}</p>`:''}${tabs||''}<div class="bq-main">${main}</div>${foot?`<div class="bq-foot">${foot}</div>`:''}</div></div>`;
 /* 글 쓰는 동안 키가 마을(이동)로 새지 않게 */$$('textarea,input').forEach(t=>['keydown','keyup'].forEach(ev=>t.addEventListener(ev,e=>e.stopPropagation())));
 setTimeout(()=>window.dispatchEvent(new Event('resize')),0)}
/* 관리자 계정(서버 sv_admins)이면 동물 자랑 게시판 대신 승인·반려 목록을 바로 띄움. 결과는 로그인 동안 기억 */
let isAdm;async function admCheck(){const c=sb();if(!c)return false;if(isAdm!==undefined)return isAdm;try{const {data:ss}=await c.auth.getSession();if(!ss||!ss.session)return false;const {data,error}=await c.rpc('sv_is_admin');isAdm=!error&&data===true}catch(e){isAdm=false}return isAdm}
function open(k,plain){if(k==='pet'&&!plain&&sb()){/* 서버 대답이 늦으면(폰 데이터 등) 1.2초만 기다리고 일반 게시판을 엶 → 눌러도 안 열리는 것처럼 보이던 것 방지 */if(open.w)return;open.w=true;Promise.race([admCheck(),new Promise(r=>setTimeout(()=>r(false),1200))]).catch(()=>false).then(a=>{open.w=false;a?admin():open(k,true)});return}
 ensure();const T={pet:'동물 자랑',fb:'건의함'}[k];
 if(window.SnowHelp&&SnowHelp.isOpen)SnowHelp.close();
 const po=window.__ppOpen;G=po?po(T,'<div class="ppw"><div class="pp bq sh-nopg"></div></div>',()=>{cur=null;window.__boardOn=false}):null;if(!G)return;
 /* 시작 화면 위에서도 보이게 */const bk=document.querySelector('.sh-back');if(bk&&window.__introOn)bk.style.zIndex='100000';
 cur=k;window.__boardOn=true;(k==='pet'?petList:fbList)()}
function close(){if(window.SnowHelp&&SnowHelp.isOpen&&cur)SnowHelp.close();cur=null;window.__boardOn=false}
const serverNote=()=>sb()?'':'<p class="bq-note">지금은 서버 연결 전이라 쓴 글은 이 기기에만 저장돼요.</p>';
const phStyle=p=>p.seed!=null?`background-image:url(${window.__PET_IMG});background-size:${(window.__PET_N||1)*100}% 100%;background-position:${(window.__PET_N>1?p.seed/(window.__PET_N-1)*100:0)}% 0`:(p.img?`background-image:url(${p.img})`:'');
/* 두 번 눌러 지우기(창 안에서 확인) */const sure=(b,fn,ask='정말 지울까요?',back='지우기')=>{if(b.classList.contains('sure'))return fn();b.classList.add('sure');b.textContent=ask;setTimeout(()=>{if(b.isConnected&&!b.disabled){b.classList.remove('sure');b.textContent=back}},2600)};

/* ---------- 이모티콘(댓글 없음): 한 사람이 한 글에 여러 개 누를 수 있고, 다시 누르면 취소 ---------- */
const RT=()=>(window.SV_ONLINE&&SV_ONLINE.reactTable)||'sv_board_react';
const myR=()=>LSg('sv_board_react')||{};
const sid=p=>/^r\d+$/.test(p.id)?+p.id.slice(1):null;
let RC={},RSV=false;
async function loadRx(L){RC={};RSV=false;const c=sb(),ids=L.map(sid).filter(x=>x!=null);
 if(c&&ids.length){try{const {data,error}=await c.from(RT()).select('post_id,emoji').in('post_id',ids);if(!error&&data){RSV=true;data.forEach(r=>{const k='r'+r.post_id;(RC[k]=RC[k]||{})[r.emoji]=(RC[k][r.emoji]||0)+1})}}catch(e){}}
 /* 서버에서 못 센 글(미리 넣은 글·이 기기 글·서버 없음)은 내 것만 셈 */const M=myR();L.forEach(p=>{if(RSV&&sid(p)!=null)return;const a=M[p.id]||[];if(a.length){RC[p.id]={};a.forEach(e=>RC[p.id][e]=1)}})}
async function uid(){const c=sb();if(!c)return null;try{const {data}=await c.auth.getSession();return data&&data.session&&data.session.user.id||null}catch(e){return null}}
async function toggleRx(p,e){const M=myR(),a=M[p.id]||[],on=!a.includes(e);M[p.id]=on?a.concat(e):a.filter(x=>x!==e);if(!M[p.id].length)delete M[p.id];LSs('sv_board_react',M);
 const C=RC[p.id]=RC[p.id]||{};C[e]=Math.max(0,(C[e]||0)+(on?1:-1));
 const c=sb(),n=sid(p);if(c&&n!=null&&RSV){try{if(on)await c.from(RT()).insert({post_id:n,emoji:e});else{const u=await uid();let q=c.from(RT()).delete().eq('post_id',n).eq('emoji',e);if(u)q=q.eq('user_id',u);await q}}catch(_){}}}
const rxLine=p=>{const C=RC[p.id]||{};return EMO.filter(e=>C[e]>0).map(e=>`<span>${e}${C[e]}</span>`).join('')};

/* ---------- 동물 자랑 ---------- */
let PL=[],ptab='all';
/* 탭 없이: 아래 버튼 [내가 쓴 글] [자랑하기] → 내가 쓴 글 화면에서는 [← 목록] [자랑하기] */
const T1=p=>String(p.body||'').split('\n')[0],T2=p=>String(p.body||'').split('\n').slice(1).join('\n').trim();
const petFoot=()=>(ptab==='mine'?'<button class="pp-b" type="button" id="bmy">← 목록</button>':'<button class="pp-b" type="button" id="bmy">📝 내가 쓴 글</button>')+'<button class="pp-b go" type="button" id="bw">📷 자랑하기</button>';
function bindTabs(){const m=$('#bmy');if(m)m.onclick=()=>{ptab=ptab==='mine'?'all':'mine';petDraw()};const w=$('#bw');if(w)w.onclick=petWrite}
async function petList(){frame('','<div class="bq-emp bq-ld">불러오는 중...</div>','');
 PL=await list('pet');await loadRx(PL);if(cur!=='pet')return;petDraw()}
function petDraw(){if(cur!=='pet')return;/* 모두 보기: 승인 전(확인 중·반려) 내 글은 빼고 */const L=ptab==='mine'?PL.filter(p=>p.mine):PL.filter(p=>!(p.sid!=null&&p.st!=='ok'));let main;
 if(ptab==='mine')main=L.length?L.map(p=>`<div class="bq-c bq-mine"><i class="bq-ph" style="${phStyle(p)}"></i><div class="bq-tx"><b class="bq-cp">${esc(T1(p))||'&nbsp;'}</b><div class="bq-meta"><span>${ago(p.t)}</span>${p.st==='wait'?'<span class="bq-st">확인 중</span>':p.st==='no'?'<span class="bq-st no">올리지 못했어요</span>':''}</div></div><button class="bq-dl" type="button" data-id="${esc(p.id)}">지우기</button></div>`).join(''):'<div class="bq-emp"><i>🐾</i>아직 올린 자랑이 없어요.<br>내 동물 사진을 자랑해 볼까요?</div>';
 else main=L.length?'<div class="bq-gal">'+L.map((p,i)=>`<button class="bq-c bq-cd" type="button" data-i="${PL.indexOf(p)}"><i class="bq-ph" style="${phStyle(p)}"></i><span class="bq-cw"><b class="bq-cp">${esc(T1(p))||'&nbsp;'}</b><b class="bq-nk">${esc(p.nick)}</b></span></button>`).join('')+'</div>':'<div class="bq-emp">아직 자랑이 없어요.<br>첫 번째로 자랑해 볼까요?</div>';
 frame(ptab==='mine'?'내가 쓴 글이에요. 지울 수도 있어요.':'우리 집 친구를 자랑해 주세요!',main+serverNote(),petFoot());bindTabs();
 $$('.bq-cd').forEach(b=>b.onclick=()=>petView(PL[+b.dataset.i]));
 $$('.bq-mine .bq-dl').forEach(b=>b.onclick=()=>sure(b,async()=>{await del('pet',b.dataset.id);PL=PL.filter(p=>p.id!==b.dataset.id);petDraw()}))}
/* 관리자가 내릴 수 있는 글: 서버에 있는 남의 글만(미리 넣은 눈꽃마을 사진·내 글 제외). 실제 권한은 서버 규칙이 막음 */const canOff=p=>isAdm===true&&/^r\d+$/.test(p.id);
/* 승인 상태 바꾸기: 정말 바뀐 줄이 있을 때만 true */async function setSt(id,s){const c=sb();if(!c)return false;try{const {data,error}=await c.from(TB()).update({status:s}).eq('id',id).select('id');return !error&&!!data&&data.length>0}catch(e){return false}}
function petView(p){const M=myR()[p.id]||[],C=RC[p.id]||{};
 frame('',`<div class="bq-dt"><div class="bq-lc"><i class="bq-ph" style="${phStyle(p)}"></i><div class="bq-emo">${EMO.map(e=>`<button type="button" data-e="${e}" class="${M.includes(e)?'on':''}"><span>${e}</span><b>${C[e]||0}</b></button>`).join('')}</div></div><div class="bq-c bq-tx"><p class="bq-say">${esc(T1(p))}</p><div class="bq-meta"><b class="bq-nm">${esc(p.nick)}</b><span>${ago(p.t)}</span>${p.mine?'<span class="sp"></span><button class="bq-dl" type="button" id="bdl">지우기</button>':canOff(p)?'<span class="sp"></span><button class="bq-dl bq-off" type="button" id="bof">내리기</button>':''}</div><i class="bq-hr"></i>${T2(p)?`<p class="bq-body">${esc(T2(p))}</p>`:'<p class="bq-body bq-nob">남긴 글이 없어요.</p>'}</div></div>`,
  '<button class="pp-b" type="button" id="bbk">← 목록</button><button class="pp-b go" type="button" id="bw">📷 자랑하기</button>');
 $('#bbk').onclick=petDraw;$('#bw').onclick=petWrite;
 $$('.bq-emo button').forEach(b=>b.onclick=async()=>{const e=b.dataset.e;const on=!b.classList.contains('on');b.classList.toggle('on',on);const k=b.querySelector('b');k.textContent=Math.max(0,(+k.textContent||0)+(on?1:-1));try{if(window.chime&&on)chime()}catch(_){}await toggleRx(p,e)});
 /* 내리기: 지우지 않고 status='no' 로 숨김(관리자 화면의 [내린 글]에서 되살림) */const of=$('#bof');if(of)of.onclick=()=>sure(of,async()=>{of.disabled=true;if(!await setSt(+p.id.slice(1),'no')){of.disabled=false;of.classList.remove('sure');of.textContent='실패 · 다시';return}PL=PL.filter(x=>x.id!==p.id);window.toast&&toast('게시판에서 내렸어요.');petDraw()},'정말 내릴까요?','내리기');
 if(p.mine)$('#bdl').onclick=()=>sure($('#bdl'),async()=>{await del('pet',p.id);PL=PL.filter(x=>x.id!==p.id);petDraw()})}
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
 const s=Math.min(1,560/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
 let q=.8,u=c.toDataURL('image/jpeg',q);while(u.length>140000&&q>.4){q-=.1;u=c.toDataURL('image/jpeg',q)}res(u)};im.src=fr.result};fr.readAsDataURL(file)})}
function petWrite(){let img='';
 frame('사진과 제목, 내용을 남겨요',`<input type="file" accept="image/*" id="bf" hidden><button class="bq-pick" type="button" id="bpk"><span style="font-size:1.8em">📷</span><span>눌러서 사진 고르기</span></button>
  <label class="bq-lb" for="bti">제목</label><input id="bti" class="bq-in" maxlength="30" placeholder="예) 우리 집 콩이예요!"><label class="bq-lb" for="bt">내용 <span style="font-weight:500;color:#a07a5c">(안 써도 돼요)</span></label><textarea id="bt" maxlength="30" placeholder="예) 간식 주면 빙글빙글 춤춰요!"></textarea><div class="bq-cnt"><span id="bc">0</span>/30</div><div class="bq-msg" id="bm"></div>`,
  '<button class="pp-b" type="button" id="bbk">취소</button><button class="pp-b go" type="button" id="bok">올리기</button>');
 $('#bbk').onclick=petDraw;$('#bpk').onclick=()=>$('#bf').click();
 $('#bt').oninput=()=>{$('#bc').textContent=$('#bt').value.length};
 $('#bf').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('#bm').textContent='';try{img=await shrink(f);const pk=$('#bpk');pk.style.backgroundImage='url('+img+')';pk.classList.add('has')}catch(_){$('#bm').textContent='이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'}};
 $('#bok').onclick=async()=>{const ti=$('#bti').value.replace(/\s+/g,' ').trim(),bd=$('#bt').value.trim(),t=bd?ti+'\n'+bd:ti;if(!img){$('#bm').textContent='사진을 먼저 골라 주세요.';return}if(!ti){$('#bm').textContent='제목을 적어 주세요.';return}
  $('#bok').disabled=true;const r=await post('pet',{body:t,img});if(!r.ok){$('#bok').disabled=false;$('#bm').textContent=r.msg;return}
  frame('',`<div class="bq-ok"><b>📷</b>눈꽃지기들이 확인하고<br>게시판에 올려 줄게요.</div>`,'<button class="pp-b go" type="button" id="bk2">확인</button>');$('#bk2').onclick=()=>{ptab='mine';petList()}}}

/* ---------- 건의·문의 ---------- */
const fbFoot='<button class="pp-b go" type="button" id="bw">✏️ 글쓰기</button>';
async function fbList(){fbMain();
 /* 받는 곳(suggestUrl)이 나중에 연결되면, 그 전에 이 기기에만 남았던 글을 한 번 보냄 */if(window.SV_ONLINE&&SV_ONLINE.suggestUrl){const Lo=local('fb');let ch=0;for(const q of Lo)if(!q.sent&&await fbSend(q)){q.sent=1;ch=1}if(ch)LSs('sv_board_fb',Lo)}
 if(cur!=='fb')return;fbMain()}
/* 건의함: 다른 사람 글·작성자 목록 없이 안내 문구와 글쓰기만. 보낸 글은 관리자(구글 시트)만 읽음 */
function fbMain(){frame('',`<div class="bq-fe2"><i>💌</i>${esc(FBSUB).replace(/\n/g,'<br>')}</div>`,fbFoot);$('#bw').onclick=fbWrite}
function fbWrite(){let cat='inc';
 frame('',`<div class="bq-chips">${CATS.map(c=>`<button type="button" data-c="${c[0]}" class="${c[0]===cat?'on':''}">${c[1]}</button>`).join('')}</div>
  <textarea id="bt" maxlength="400" placeholder="예) 연못에서 썰매를 타다가 화면이 멈췄어요. (어디서, 무엇을 하다가 그랬는지 적어 주면 고치기 쉬워요)"></textarea><div class="bq-cnt"><span id="bc">0</span>/400</div><div class="bq-msg" id="bm"></div>`,
  '<button class="pp-b" type="button" id="bbk">취소</button><button class="pp-b go" type="button" id="bok">보내기</button>');
 $$('.bq-chips button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;$$('.bq-chips button').forEach(x=>x.classList.toggle('on',x===b))});
 $('#bt').oninput=()=>{$('#bc').textContent=$('#bt').value.length};$('#bbk').onclick=fbList;
 $('#bok').onclick=async()=>{const t=$('#bt').value.trim();if(t.length<2){$('#bm').textContent='내용을 조금 더 적어 주세요.';return}
  $('#bok').disabled=true;const r=await post('fb',{cat,body:t});if(!r.ok){$('#bok').disabled=false;$('#bm').textContent=r.msg;return}
  frame('',`<div class="bq-ok"><b>💌</b>잘 받았어요, 고마워요!<br><span style="font-size:.85em;color:#9a7458">${r.server?'만든 사람들만 읽어요. 읽고 고칠게요.':(window.SV_ONLINE&&SV_ONLINE.suggestUrl?'지금은 보내지 못해 이 기기에 담아 뒀어요.<br>다음에 건의함을 열면 다시 보낼게요.':'아직 받는 곳이 연결 전이라 이 기기에만 저장됐어요.')}</span></div>`,'<button class="pp-b" type="button" id="bbk">처음으로</button><button class="pp-b go" type="button" id="bx2">닫기</button>');
  $('#bbk').onclick=fbList;$('#bx2').onclick=close}}

/* ---------- 관리자: 내리거나 반려한 글(status='no') 목록 → [다시 올리기] ---------- */
async function admOff(){ensure();const po=window.__ppOpen;G=po?po('내린 글','<div class="ppw"><div class="pp bq sh-nopg"></div></div>',()=>{cur=null;window.__boardOn=false}):null;if(!G)return;cur='off';window.__boardOn=true;
 const foot='<button class="pp-b" type="button" id="bbk">← 승인 목록</button>',back=()=>{$('#bbk').onclick=()=>{close();setTimeout(admin,200)}};
 frame('','<div class="bq-emp">불러오는 중...</div>',foot);back();
 const c=sb();let L=null;try{const {data,error}=await c.from(TB()).select('id,nick,body,img,created_at').eq('kind','pet').eq('status','no').order('created_at',{ascending:false}).limit(50);if(!error&&data)L=data}catch(e){}
 if(cur!=='off')return;
 const draw=()=>{frame(L&&L.length?'내리거나 반려한 글이에요. 다시 올릴 수 있어요.':'',!L?'<div class="bq-emp">목록을 불러오지 못했어요.<br>잠시 뒤에 다시 열어 주세요.</div>':L.length?'<div class="bq-ofl">'+L.map(r=>`<div class="bq-c bq-ad" data-id="${r.id}"><i class="bq-ph" style="cursor:default;${okImg(r.img)?`background-image:url(${r.img})`:''}"></i><div class="bq-tx"><b class="bq-cp">${esc(T1(r))||'&nbsp;'}</b><span class="bq-nk">${esc(r.nick||'')} · ${ago(Date.parse(r.created_at)||0)}</span><p>${esc(T2(r))}</p></div><div class="bq-bt"><button class="y" type="button">다시 올리기</button></div></div>`).join('')+'</div>':'<div class="bq-emp">내린 글이 없어요.</div>',foot);back();
  $$('.bq-ofl .y').forEach(b=>b.onclick=async()=>{const id=+b.closest('.bq-ad').dataset.id;b.disabled=true;if(!await setSt(id,'ok')){b.disabled=false;b.textContent='실패 · 다시';return}
   L=L.filter(r=>r.id!==id);window.toast&&toast('다시 올렸어요.\n이제 모두에게 보여요.');if(cur==='off')draw()})};
 draw()}
/* ---------- 관리자: 동물 자랑 승인·반려 (서버의 sv_admins 에 등록된 계정만. 권한은 서버 규칙이 막음) ---------- */
async function admin(){ensure();if(window.SnowHelp&&SnowHelp.isOpen)SnowHelp.close();
 const po=window.__ppOpen;G=po?po('동물 자랑 승인','<div class="ppw"><div class="pp bq sh-nopg"></div></div>',()=>{cur=null;window.__boardOn=false}):null;if(!G)return;cur='adm';window.__boardOn=true;
 const c=sb();const fail=t=>frame('',`<div class="bq-emp"><i>🔒</i>${t}</div>`,'<button class="pp-b" type="button" id="bx2">닫기</button>')||($('#bx2')&&($('#bx2').onclick=close));
 if(!c){fail('서버에 연결되지 않았어요.');$('#bx2').onclick=close;return}
 frame('','<div class="bq-emp">불러오는 중...</div>','');
 let isA=false;try{const {data,error}=await c.rpc('sv_is_admin');isA=!error&&data===true}catch(e){}
 if(cur!=='adm')return;if(!isA){fail('관리자 계정으로 로그인해야 열 수 있어요.<br><span style="font-size:.8em">(눈꽃지기 계정은 서버의 sv_admins에 등록해요)</span>');$('#bx2').onclick=close;return}
 let L=[];try{const {data,error}=await c.from(TB()).select('id,nick,body,img,created_at').eq('kind','pet').eq('status','wait').order('created_at',{ascending:true}).limit(50);if(!error&&data)L=data}catch(e){}
 if(cur!=='adm')return;
 const draw=()=>{frame(L.length?'확인을 기다리는 자랑이에요 ('+L.length+'개)':'',L.length?L.map(r=>`<div class="bq-c bq-ad" data-id="${r.id}"><i class="bq-ph" style="${okImg(r.img)?`background-image:url(${r.img})`:''}"></i><div class="bq-tx"><b class="bq-cp">${esc(String(r.body||'').split('\n')[0])}</b><span class="bq-nk">${esc(r.nick||'')} · ${ago(Date.parse(r.created_at)||0)}</span><p style="font-size:.8em">${esc(String(r.body||'').split('\n').slice(1).join(' '))}</p></div><div class="bq-bt"><button class="y" type="button" data-a="ok">승인</button><button type="button" data-a="no">반려</button></div></div>`).join(''):'<div class="bq-emp"><i>✅</i>기다리는 자랑이 없어요.</div>','<button class="pp-b" type="button" id="bxv" style="margin-right:.5em">게시판 보기</button><button class="pp-b" type="button" id="bxo" style="margin-right:.5em">내린 글</button><button class="pp-b" type="button" id="bx2">닫기</button>');
  $('#bx2').onclick=close;$('#bxv').onclick=()=>{close();setTimeout(()=>open('pet',true),200)};$('#bxo').onclick=()=>{close();setTimeout(admOff,200)};
  $$('.bq-ad .bq-ph').forEach(i=>i.onclick=()=>{const u=(i.style.backgroundImage||'').slice(5,-2);if(u)window.open().document.write('<img src="'+u+'" style="max-width:100%">')});
  $$('.bq-ad button[data-a]').forEach(b=>b.onclick=async()=>{const row=b.closest('.bq-ad'),id=+row.dataset.id,a=b.dataset.a;b.disabled=true;
   const {error}=await c.from(TB()).update({status:a}).eq('id',id);if(error){b.disabled=false;b.textContent='실패';return}
   L=L.filter(r=>r.id!==id);window.toast&&toast(a==='ok'?'승인했어요.\n이제 모두에게 보여요.':'반려했어요.');draw()})};
 draw()}

/* ---------- 마을 게시판: 열기 전에 물어보기 ---------- */
const ASK={'펫게시판':['동물 자랑 게시판이다.\n열어 볼까?',()=>open('pet')],'건의함':['건의함이다.\n열어 볼까?',()=>open('fb')],
 '심부름':['심부름 게시판이다.\n열어 볼까?',()=>window.questBoard&&window.questBoard()],'랭킹판':['게임 순위 게시판이다.\n열어 볼까?',()=>window.rankBoard&&window.rankBoard()]};
function drawBoard(cv){if(!cv)return;const x=cv.getContext('2d'),s=100/48;x.save();x.setTransform(s,0,0,s,0,0);const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
 R(10,14,4,30,'#96623c');R(34,14,4,30,'#96623c');R(7,11,34,4,'#68402a');R(7,9,34,3,'#fff');R(12,15,24,20,'#d6a46a');R(14,17,9,8,'#fff6e2');R(25,17,9,8,'#ffdce2');R(14,27,9,6,'#cee6ff');R(25,27,9,6,'#fff0c4');x.restore()}
window.boardAsk=function(nm){const a=ASK[nm];if(!a)return;if(!window.npcTalk){a[1]();return}
 const ok=window.npcTalk({name:'게시판',port:'board',start:{say:[a[0]],ch:[{t:'📖 열어 본다',go:()=>{setTimeout(a[1],60);return null}},{t:'그냥 지나간다',go:()=>null}]}});
 if(ok)drawBoard(document.querySelector('#npct .np canvas'))};
try{ensure()}catch(e){}
window.SVBoard={open,close,admin,isOpen:()=>!!(root&&root.classList.contains('on'))};
})();
