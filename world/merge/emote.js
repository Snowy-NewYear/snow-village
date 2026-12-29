/* 이모지 말풍선 (메인맵 하단 '이모지' 버튼)
 - 윷놀이·얼음썰매와 같은 이모지 6개 + 마을에만 있는 3개(안녕·웃음·깜짝, 같은 색으로 새로 그림). 그림은 world/merge/emoji/*.png(구글 Noto Emoji를 32×32 픽셀아트로 고친 것, 라이선스 글 3개 같은 폴더)
 - 그림은 이미지로 넣지 않고 빌드 때 post.py가 PNG를 색 목록+글자 줄(@EMOPX@)로 바꿔 넣음 → 임베드 이미지 개수 그대로
 - 고르면 내 머리(이름표) 위에 3초 동안 뜨고, 2초 동안은 다시 못 보냄
 - 온라인이면 online.js의 window.__svEmoSend로 다른 사람에게 보내고, 받은 것은 그 사람 머리 위에(o.emo) */
(function(){
 if(window.__svEmo)return;
 const PX=@EMOPX@;
 const LIST=[['wave','안녕'],['party','파티'],['heart','하트'],['laugh','웃음'],['wow','깜짝'],['thumbs-up','최고'],['pleading','글썽글썽'],['please','제발'],['angry','화남']];
 const SHOW=3000,COOL=2000;
 /* 픽셀 글자 줄 → 32×32 캔버스 */
 const IM={};for(const [id] of LIST){const d=PX[id];if(!d)continue;const c=document.createElement('canvas');c.width=c.height=32;const q=c.getContext('2d');
  d.rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=r[x];if(k==='.')continue;q.fillStyle=d.pal[k];q.fillRect(x,y,1,1)}});IM[id]=c}
 const ok=id=>!!IM[id];
 /* 말풍선: 흰 둥근 네모 + 갈색 테두리 + 아래 꼬리, 안에 이모지 16px */
 function bubble(g,x,y,id,age){const im=IM[id];if(!im)return;
  const pop=age<160?.6+.4*(age/160):1,fade=age>SHOW-300?Math.max(0,(SHOW-age)/300):1,S=Math.round(20*pop),bx=Math.round(x-S/2-2),by=Math.round(y-S-7);
  g.save();g.globalAlpha=fade;g.imageSmoothingEnabled=false;
  g.fillStyle='#6b4226';g.fillRect(bx+1,by,S+2,S+4);g.fillRect(bx,by+1,S+4,S+2);g.fillRect(Math.round(x)-2,by+S+4,4,2);g.fillRect(Math.round(x)-1,by+S+6,2,1);
  g.fillStyle='#fffaf0';g.fillRect(bx+1,by+1,S+2,S+2);g.fillRect(Math.round(x)-1,by+S+3,2,2);
  g.drawImage(im,0,0,32,32,bx+2,by+2,S,S);g.restore()}
 window.__svEmo={list:LIST,img:IM,bubble,ok};
 /* 내 것 */let mine=null,rest=0;
 function send(id){if(!ok(id))return;const T=performance.now();if(T<rest)return;rest=T+COOL;mine={e:id,at:T};try{window.__svEmoSend&&window.__svEmoSend(id)}catch(e){}btnRest()}
 window.__svEmoShow=send;
 /* 그리기: online.js 그리기 뒤에 내 머리와 다른 사람 머리 위 말풍선을 맨 위 층에 */
 const hook=()=>{const f=window.__svDrawOthers;window.__svDrawOthers=function(E,t,vis){if(f)f.apply(this,arguments);const T=performance.now();
  if(mine&&T-mine.at<SHOW){const P=window.__pPos?window.__pPos():null;if(P){const up=(window.__myUp||34)+(window.NICK||(typeof NICK!=='undefined'&&NICK)?9:0),m=mine;E.push({sy:1e6-3,d:()=>bubble(g,P.x,P.y-up,m.e,T-m.at)})}}else mine=null;
  const OT=window.__svOthers||{};for(const k in OT){const o=OT[k];if(!o||!o.emo||!o.n)continue;const a=T-o.emo.at;if(a>=SHOW){o.emo=null;continue}if(vis&&!vis(o.x-20,o.y-80,o.x+20,o.y+10))continue;const up=(window.__nameUp?window.__nameUp(o.__row===undefined?44:o.__row,o.w,1,false):34)+9,e=o.emo.e;E.push({sy:1e6-3,d:()=>bubble(g,o.x,o.y-up,e,a)})}}};
 if(window.__svDrawOthers)hook();else{let n=0;const w=setInterval(()=>{if(window.__svDrawOthers||++n>50){clearInterval(w);hook()}},200)}
 /* 버튼 + 고르는 창 */
 const css=document.createElement('style');css.textContent=
  '#bEmo img{image-rendering:pixelated}'+
  '#emoPk{position:fixed;z-index:60;display:none;grid-template-columns:repeat(3,52px);gap:6px;padding:8px;background:#fffaf0;border:3px solid #6b4226;border-radius:14px;box-shadow:0 4px 0 rgba(60,30,10,.35)}'+
  '#emoPk.on{display:grid}#emoPk button{width:52px;height:52px;padding:0!important;margin:0;border:2px solid #e6c98f;border-radius:10px;background:#fff3dc;display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation}'+
  '#emoPk button:active{transform:translateY(1px);background:#ffe6b8}#emoPk canvas{width:36px;height:36px;image-rendering:pixelated}'+
  '#bEmo.rest{opacity:.55}';
 document.head.appendChild(css);
 const pk=document.createElement('div');pk.id='emoPk';pk.setAttribute('role','menu');
 for(const [id,lb] of LIST){if(!IM[id])continue;const b=document.createElement('button');b.type='button';b.title=lb;b.setAttribute('aria-label',lb);const c=document.createElement('canvas');c.width=c.height=32;c.getContext('2d').drawImage(IM[id],0,0);b.appendChild(c);b.onclick=e=>{e.stopPropagation();close();send(id)};pk.appendChild(b)}
 document.body.appendChild(pk);
 const bt=document.createElement('button');bt.className='tb';bt.id='bEmo';bt.type='button';bt.setAttribute('aria-label','이모지');
 bt.innerHTML='<img src="'+(IM.party?IM.party.toDataURL():'')+'" alt=""><span>이모지</span>';
 function place(){const r=bt.getBoundingClientRect(),w=pk.offsetWidth||186,h=pk.offsetHeight||124;let l=Math.round(r.left+r.width/2-w/2);l=Math.max(6,Math.min(innerWidth-w-6,l));pk.style.left=l+'px';pk.style.top=Math.max(6,Math.round(r.top-h-8))+'px'}
 function open(){if(window.__introOn)return;pk.classList.add('on');place()}
 function close(){pk.classList.remove('on')}
 function btnRest(){bt.classList.add('rest');setTimeout(()=>bt.classList.remove('rest'),COOL)}
 bt.onclick=e=>{e.stopPropagation();if(pk.classList.contains('on'))close();else open()};
 document.addEventListener('pointerdown',e=>{if(pk.classList.contains('on')&&!pk.contains(e.target)&&e.target!==bt&&!bt.contains(e.target))close()},true);
 addEventListener('keydown',e=>{if(e.key==='Escape')close()});addEventListener('resize',()=>{if(pk.classList.contains('on'))place()});
 /* 자리: 지도 바로 뒤 (사용법 / 지도 / 이모지 / 옷장 / 행낭 / 설정) */
 const add=()=>{if(document.getElementById('bEmo'))return;const m=document.getElementById('bMap');if(m&&m.parentNode){m.parentNode.insertBefore(bt,m.nextSibling)}else setTimeout(add,300)};add();
})();
