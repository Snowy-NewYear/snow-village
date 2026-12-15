/* 눈꽃마을 게시판: 애완동물 자랑(갤러리) · 건의함(오류·불편·건의·문의)
 * - 시작 화면(오른쪽 위 ✉)과 마을(눈꽃당 앞 게시판) 어디서든 window.SVBoard.open('pet'|'fb')
 * - 애완동물 자랑: Supabase(online/config.js)가 연결돼 있으면 sv_board 테이블에 올려 모두가 봄. 아니면 이 기기에만 저장(sv_board_*)
 * - 건의함: 비공개. 구글 시트(+메일)로만 보내고(SV_ONLINE.suggestUrl) 목록엔 내가 쓴 글만 보임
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
const CATS=[['bug','오류'],['inc','불편'],['idea','건의'],['ask','문의']];
const catNm=k=>(CATS.find(c=>c[0]===k)||['','기타'])[1];
const ago=t=>{const d=(Date.now()-t)/1000;if(d<60)return '방금';if(d<3600)return Math.floor(d/60)+'분 전';if(d<86400)return Math.floor(d/3600)+'시간 전';const x=new Date(t);return (x.getMonth()+1)+'월 '+x.getDate()+'일'};
const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s)&&s.length<400000;

/* ---------- 저장소 ---------- */
const local=k=>(LSg('sv_board_'+k)||[]).filter(p=>p&&p.t);
async function list(k){const L=local(k);let R=[];const c=sb();
 /* 건의함은 비공개: 서버 글은 불러오지 않고 내가 쓴 글(이 기기)만 보여 줌 */
 if(c&&k!=='fb'){try{const {data,error}=await c.from(TB()).select('id,kind,nick,cat,body,img,created_at').eq('kind',k).order('created_at',{ascending:false}).limit(60);
  if(!error&&data)R=data.map(r=>({id:'r'+r.id,nick:String(r.nick||'').slice(0,12),cat:r.cat,body:String(r.body||'').slice(0,400),img:okImg(r.img)?r.img:'',t:Date.parse(r.created_at)||0}))}catch(e){}}
 const all=L.map(p=>Object.assign({mine:1},p)).concat(R).sort((a,b)=>b.t-a.t);
 return k==='pet'?all.concat(seed()):all}
/* 건의함 → 구글 시트(+메일). online/config.js 의 suggestUrl(구글 Apps Script 웹 앱 주소)로 보냄. 설정법: docs/건의함_구글시트_설정.md */
async function fbSend(p){const u=window.SV_ONLINE&&SV_ONLINE.suggestUrl;if(!u)return false;
 const a=(()=>{try{return JSON.parse(localStorage.getItem('sv_char'))||{}}catch(_){return {}}})();
 try{await fetch(u,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({nick:p.nick,cat:catNm(p.cat),body:p.body,animal:a.animal||'',ua:navigator.userAgent.slice(0,160),page:location.href.slice(0,200)})});return true}catch(e){return false}}
async function post(k,o){const p={id:'l'+Date.now(),nick:nick().slice(0,12),cat:o.cat||'',body:o.body.slice(0,400),img:o.img||'',t:Date.now()};const c=sb();
 if(k==='fb'){/* 비공개: 다른 사람이 볼 수 있는 sv_board 에는 올리지 않음. 시트로 보내고 내 기기에 사본만 남김 */const ok=await fbSend(p);p.sent=ok?1:0;const L=local(k);L.unshift(p);while(L.length>30)L.pop();LSs('sv_board_'+k,L);return {ok:1,server:ok}}
 if(c){try{const {error}=await c.from(TB()).insert({kind:k,nick:p.nick,cat:p.cat,body:p.body,img:p.img||null});if(!error)return {ok:1,server:1}}catch(e){}}
 const L=local(k);L.unshift(p);while(L.length>30)L.pop();
 if(!LSs('sv_board_'+k,L)){L.shift();return {ok:0,msg:'기기 저장 공간이 모자라요. 예전 글을 지워 주세요.'}}return {ok:1}}
function del(k,id){LSs('sv_board_'+k,local(k).filter(p=>p.id!==id))}
const likes=()=>LSg('sv_board_like')||{};

/* ---------- 창 ---------- */
const css=`#svb{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;background:rgba(40,30,70,.45);font-family:"SnowText","Noto Sans KR","Apple SD Gothic Neo",system-ui,sans-serif;color:#4a2f20;-webkit-user-select:none;user-select:none}
#svb.on{display:flex}#svb *{box-sizing:border-box}
#svb .bx{position:relative;width:min(94vw,440px);height:min(86vh,640px);display:flex;flex-direction:column;background:#fff8e6;border:3px solid #c88a4a;border-radius:16px;box-shadow:0 0 0 3px #fff8e6,0 0 0 6px #c88a4a,0 10px 30px rgba(0,0,0,.3);overflow:hidden}
#svb .hd{display:flex;align-items:center;gap:8px;padding:12px 14px 10px;background:linear-gradient(#ffe9c2,#fff3da);border-bottom:2px dashed #e0b47c}
#svb .hd h3{margin:0;font-size:17px;flex:1;letter-spacing:.02em}#svb .hd small{display:block;font-size:11px;font-weight:400;color:#9a7458;margin-top:2px}
#svb .x{width:34px;height:34px;border:2px solid #c88a4a;border-radius:10px;background:#fff;color:#a0623a;font-size:18px;font-weight:700;cursor:pointer;flex:none}
#svb .bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px}
#svb .ft{padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:2px dashed #e0b47c;background:#fff3da;display:flex;gap:8px}
#svb .btn{flex:1;padding:11px 10px;border:2px solid #b8763e;border-radius:12px;background:#ffcf7a;color:#5a3418;font-weight:700;font-size:15px;font-family:inherit;cursor:pointer;box-shadow:0 3px 0 #b8763e}
#svb .btn.sub{background:#fff;flex:none;padding:11px 14px}#svb .btn:active{transform:translateY(2px);box-shadow:0 1px 0 #b8763e}#svb .btn[disabled]{opacity:.5}
#svb .gal{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
#svb .cd{background:#fff;border:2px solid #ecc999;border-radius:12px;overflow:hidden;cursor:pointer;padding:0;text-align:left;font:inherit;color:inherit}
#svb .ph{width:100%;aspect-ratio:1;background:#f3e6d2 center/cover no-repeat;display:block}
#svb .cd .cp{padding:6px 8px 7px;font-size:12px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#svb .cd .cp b{display:block;font-size:11px;color:#a07a5c;font-weight:400}
#svb .dt .ph{border-radius:12px;border:2px solid #ecc999}#svb .dt p{font-size:15px;line-height:1.5;margin:10px 2px 4px;white-space:pre-wrap;word-break:break-all;-webkit-user-select:text;user-select:text}
#svb .meta{display:flex;align-items:center;gap:8px;font-size:12px;color:#a07a5c}#svb .meta .sp{flex:1}
#svb .lk{border:2px solid #f0b3c3;background:#fff;border-radius:999px;padding:4px 10px;color:#d4567a;font-weight:700;font-size:13px;font-family:inherit;cursor:pointer}#svb .lk.on{background:#ffe1ea}
#svb .dl{border:none;background:none;color:#b98a6a;font-size:12px;font-family:inherit;text-decoration:underline;cursor:pointer;padding:4px}
#svb .note{font-size:11.5px;color:#9a7458;text-align:center;margin:10px 4px 2px;line-height:1.5}
#svb .it{background:#fff;border:2px solid #ecc999;border-radius:12px;padding:9px 11px;margin-bottom:8px}
#svb .it p{margin:6px 0 0;font-size:14px;line-height:1.5;white-space:pre-wrap;word-break:break-all;-webkit-user-select:text;user-select:text}
#svb .tg{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11.5px;font-weight:700;color:#fff;background:#c88a4a}
#svb .tg.bug{background:#e06a6a}#svb .tg.inc{background:#e39a3a}#svb .tg.idea{background:#5fae78}#svb .tg.ask{background:#6a92d8}
#svb .emp{text-align:center;color:#a88a70;font-size:14px;padding:40px 10px;line-height:1.7}
#svb label.f{display:block;font-size:13px;font-weight:700;margin:4px 2px 6px}
#svb textarea{width:100%;min-height:110px;resize:vertical;border:2px solid #e0b47c;border-radius:12px;padding:10px;font-size:16px;font-family:inherit;color:#4a2f20;background:#fff;-webkit-user-select:text;user-select:text}
#svb .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#svb .chips button{flex:1;min-width:60px;padding:8px 6px;border:2px solid #e0b47c;border-radius:10px;background:#fff;font-weight:700;font-size:14px;font-family:inherit;color:#7a5032;cursor:pointer}
#svb .chips button.on{background:#ffcf7a;border-color:#b8763e;color:#5a3418}
#svb .pick{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:4px;width:100%;aspect-ratio:1.5;border:2px dashed #d7a66c;border-radius:12px;background:#fffdf6 center/cover no-repeat;color:#a07a5c;font-size:14px;cursor:pointer;margin-bottom:10px}
#svb .pick.has span{display:none}#svb .cnt{text-align:right;font-size:11px;color:#b0907a;margin-top:3px}
#svb .msg{font-size:13px;color:#d0564a;min-height:1.2em;margin:6px 2px 0}
#svb .ok{text-align:center;padding:50px 10px;font-size:16px;line-height:1.7}#svb .ok b{font-size:40px;display:block}`;
let root=null,cur=null;
function ensure(){if(root)return root;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 root=document.createElement('div');root.id='svb';root.innerHTML='<div class="bx"><div class="hd"><h3></h3><button class="x" type="button" aria-label="닫기">✕</button></div><div class="bd"></div><div class="ft"></div></div>';
 document.body.appendChild(root);
 root.addEventListener('click',e=>{if(e.target===root)close()});root.querySelector('.x').onclick=close;
 // 글 쓰는 동안 키가 마을(이동)로 새지 않게
 ['keydown','keyup'].forEach(ev=>root.addEventListener(ev,e=>{e.stopPropagation();if(ev==='keydown'&&e.key==='Escape')close()}));
 return root}
const $=s=>root.querySelector(s);
function frame(title,sub,body,foot){$('.hd h3').innerHTML=esc(title)+(sub?'<small>'+esc(sub)+'</small>':'');$('.bd').innerHTML=body;$('.ft').innerHTML=foot||'';$('.ft').style.display=foot?'':'none';$('.bd').scrollTop=0}
function open(k){ensure();cur=k;window.__boardOn=true;root.classList.add('on');(k==='pet'?petList:fbList)()}
function close(){if(!root)return;root.classList.remove('on');window.__boardOn=false;cur=null;try{window.focus()}catch(e){}}
const serverNote=()=>sb()?'':'<p class="note">지금은 서버 연결 전이라 쓴 글은 이 기기에만 저장돼요.</p>';
const phStyle=p=>p.seed!=null?`background-image:url(${window.__PET_IMG});background-size:${(window.__PET_N||1)*100}% 100%;background-position:${(window.__PET_N>1?p.seed/(window.__PET_N-1)*100:0)}% 0`:(p.img?`background-image:url(${p.img})`:'');

/* ---------- 애완동물 자랑 ---------- */
let PL=[];
async function petList(){frame('🐾 애완동물 자랑','우리 집 친구를 자랑해 주세요','<div class="emp">불러오는 중...</div>','<button class="btn" type="button" id="bw">📷 자랑하기</button>');
 $('#bw').onclick=petWrite;PL=await list('pet');if(cur!=='pet')return;const lk=likes();
 $('.bd').innerHTML=(PL.length?'<div class="gal">'+PL.map((p,i)=>`<button class="cd" type="button" data-i="${i}"><i class="ph" style="${phStyle(p)}"></i><div class="cp">${esc(p.body)||'&nbsp;'}<b>${esc(p.nick)}${lk[p.id]?' · ♥':''}</b></div></button>`).join('')+'</div>':'<div class="emp">아직 자랑이 없어요.<br>첫 번째로 자랑해 볼까요?</div>')+serverNote();
 root.querySelectorAll('.cd').forEach(b=>b.onclick=()=>petView(PL[+b.dataset.i]))}
function petView(p){const lk=likes();
 frame('🐾 애완동물 자랑','',`<div class="dt"><i class="ph" style="${phStyle(p)}"></i><p>${esc(p.body)}</p><div class="meta"><span>${esc(p.nick)} · ${ago(p.t)}</span><span class="sp"></span>${p.mine?'<button class="dl" type="button" id="bdl">지우기</button>':''}<button class="lk ${lk[p.id]?'on':''}" type="button" id="blk">${lk[p.id]?'♥':'♡'} 귀여워요</button></div></div>`,
  '<button class="btn sub" type="button" id="bbk">← 목록</button><button class="btn" type="button" id="bw">📷 자랑하기</button>');
 $('#bbk').onclick=petList;$('#bw').onclick=petWrite;
 $('#blk').onclick=()=>{const L=likes();if(L[p.id])delete L[p.id];else L[p.id]=1;LSs('sv_board_like',L);const b=$('#blk');b.classList.toggle('on',!!L[p.id]);b.textContent=(L[p.id]?'♥':'♡')+' 귀여워요'};
 if(p.mine)$('#bdl').onclick=()=>{if(confirm('이 자랑을 지울까요?')){del('pet',p.id);petList()}}}
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=rej;fr.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{
 const s=Math.min(1,560/Math.max(im.width,im.height)),w=Math.round(im.width*s),h=Math.round(im.height*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);
 let q=.8,u=c.toDataURL('image/jpeg',q);while(u.length>140000&&q>.4){q-=.1;u=c.toDataURL('image/jpeg',q)}res(u)};im.src=fr.result};fr.readAsDataURL(file)})}
function petWrite(){let img='';
 frame('📷 자랑하기','사진 한 장과 한마디를 남겨요',`<input type="file" accept="image/*" id="bf" hidden><button class="pick" type="button" id="bpk"><span style="font-size:30px">📷</span><span>눌러서 사진 고르기</span></button>
  <label class="f" for="bt">한마디</label><textarea id="bt" maxlength="80" placeholder="예) 우리 집 콩이예요! 간식 주면 춤춰요"></textarea><div class="cnt"><span id="bc">0</span>/80</div><div class="msg" id="bm"></div>`,
  '<button class="btn sub" type="button" id="bbk">취소</button><button class="btn" type="button" id="bok">올리기</button>');
 $('#bbk').onclick=petList;$('#bpk').onclick=()=>$('#bf').click();
 $('#bt').oninput=()=>{$('#bc').textContent=$('#bt').value.length};
 $('#bf').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('#bm').textContent='';try{img=await shrink(f);const pk=$('#bpk');pk.style.backgroundImage='url('+img+')';pk.classList.add('has')}catch(_){$('#bm').textContent='이 사진은 열 수 없어요. 다른 사진을 골라 주세요.'}};
 $('#bok').onclick=async()=>{const t=$('#bt').value.trim();if(!img){$('#bm').textContent='사진을 먼저 골라 주세요.';return}if(!t){$('#bm').textContent='한마디를 적어 주세요.';return}
  $('#bok').disabled=true;const r=await post('pet',{body:t,img});if(!r.ok){$('#bok').disabled=false;$('#bm').textContent=r.msg;return}petList()}}

/* ---------- 건의함 ---------- */
async function fbList(){frame('📮 건의·문의','오류, 불편한 점, 바라는 점을 알려 주세요 (비공개)','<div class="emp">불러오는 중...</div>','<button class="btn" type="button" id="bw">✏️ 글쓰기</button>');
 $('#bw').onclick=fbWrite;
 /* 받는 곳(suggestUrl)이 나중에 연결되면, 그 전에 이 기기에만 남았던 글을 한 번 보냄 */if(window.SV_ONLINE&&SV_ONLINE.suggestUrl){const Lo=local('fb');let ch=0;for(const q of Lo)if(!q.sent&&await fbSend(q)){q.sent=1;ch=1}if(ch)LSs('sv_board_fb',Lo)}
 const L=await list('fb');if(cur!=='fb')return;
 $('.bd').innerHTML=(L.length?L.map(p=>`<div class="it"><div class="meta"><span class="tg ${esc(p.cat)}">${catNm(p.cat)}</span><span>${esc(p.nick)} · ${ago(p.t)}</span><span class="sp"></span>${p.mine?`<button class="dl" type="button" data-id="${esc(p.id)}">지우기</button>`:''}</div><p>${esc(p.body)}</p></div>`).join(''):'<div class="emp">아직 보낸 글이 없어요.<br>불편한 점이 있으면 편하게 알려 주세요!</div>')+'<p class="note">🔒 건의·문의는 만든 사람들만 읽어요. 여기엔 내가 보낸 글만 보여요.</p>';
 root.querySelectorAll('.dl').forEach(b=>b.onclick=()=>{if(confirm('이 글을 지울까요?')){del('fb',b.dataset.id);fbList()}})}
function fbWrite(){let cat='bug';
 frame('✏️ 글쓰기','만든 사람들이 꼼꼼히 읽어요',`<label class="f">어떤 글인가요?</label><div class="chips">${CATS.map(c=>`<button type="button" data-c="${c[0]}" class="${c[0]===cat?'on':''}">${c[1]}</button>`).join('')}</div>
  <label class="f" for="bt">내용</label><textarea id="bt" maxlength="400" placeholder="예) 연못에서 썰매를 타다가 화면이 멈췄어요. (어디서, 무엇을 하다가 그랬는지 적어 주면 고치기 쉬워요)"></textarea><div class="cnt"><span id="bc">0</span>/400</div><div class="msg" id="bm"></div>`,
  '<button class="btn sub" type="button" id="bbk">취소</button><button class="btn" type="button" id="bok">보내기</button>');
 root.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{cat=b.dataset.c;root.querySelectorAll('.chips button').forEach(x=>x.classList.toggle('on',x===b))});
 $('#bt').oninput=()=>{$('#bc').textContent=$('#bt').value.length};$('#bbk').onclick=fbList;
 $('#bok').onclick=async()=>{const t=$('#bt').value.trim();if(t.length<2){$('#bm').textContent='내용을 조금 더 적어 주세요.';return}
  $('#bok').disabled=true;const r=await post('fb',{cat,body:t});if(!r.ok){$('#bok').disabled=false;$('#bm').textContent=r.msg;return}
  frame('📮 건의·문의','',`<div class="ok"><b>💌</b>잘 받았어요, 고마워요!<br><span style="font-size:13px;color:#9a7458">${r.server?'만든 사람들만 읽어요. 읽고 고칠게요.':'아직 받는 곳이 연결 전이라 이 기기에만 저장됐어요.'}</span></div>`,'<button class="btn sub" type="button" id="bbk">목록 보기</button><button class="btn" type="button" id="bx2">닫기</button>');
  $('#bbk').onclick=fbList;$('#bx2').onclick=close}}

/* ---------- 마을 게시판: 열기 전에 물어보기 ---------- */
const ASK={'펫게시판':['애완동물 자랑 게시판이다.\n열어 볼까?',()=>open('pet')],'건의함':['건의·문의 게시판이다.\n열어 볼까?',()=>open('fb')],
 '심부름':['심부름 게시판이다.\n열어 볼까?',()=>window.questBoard&&window.questBoard()],'랭킹판':['게임 순위 게시판이다.\n열어 볼까?',()=>window.rankBoard&&window.rankBoard()]};
function drawBoard(cv){if(!cv)return;const x=cv.getContext('2d'),s=100/48;x.save();x.setTransform(s,0,0,s,0,0);const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
 R(10,14,4,30,'#96623c');R(34,14,4,30,'#96623c');R(7,11,34,4,'#68402a');R(7,9,34,3,'#fff');R(12,15,24,20,'#d6a46a');R(14,17,9,8,'#fff6e2');R(25,17,9,8,'#ffdce2');R(14,27,9,6,'#cee6ff');R(25,27,9,6,'#fff0c4');x.restore()}
window.boardAsk=function(nm){const a=ASK[nm];if(!a)return;if(!window.npcTalk){a[1]();return}
 const ok=window.npcTalk({name:'게시판',port:'board',start:{say:[a[0]],ch:[{t:'📖 열어 본다',go:()=>{setTimeout(a[1],60);return null}},{t:'그냥 지나간다',go:()=>null}]}});
 if(ok)drawBoard(document.querySelector('#npct .np canvas'))};
window.SVBoard={open,close,isOpen:()=>!!(root&&root.classList.contains('on'))};
})();
