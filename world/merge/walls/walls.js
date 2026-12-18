/* 충돌(walls/apply.py): 담벼락·맵 경계만 막고 나머지 소품은 통과. 건물은 앞면 아래 얇은 띠만 막아서 뒤로 돌아갈 수 있게.
   저잣거리(MKT)는 손대지 않기로 해서 예전 판정(wHit0) 그대로 */
var WALLS=[
 /* 눈꽃당 앞 돌담(왼쪽·오른쪽 계단만 열림) */[0,298,208,354],[256,298,1124,354],[1180,298,1380,354],
 /* 전 마당 담(오른쪽 위 틈·아래 가운데 문 열림) */[0,404,460,432],[0,404,18,650],[440,404,460,452],[440,504,460,650],[0,616,196,650],[266,616,460,650],
 /* 마을 아래 큰 담(연못 쪽 작은 문·정문 열림). 작은 문: 앞쪽(y 925~962)은 문 양옆을 막고 가운데 222~236만 통과(길찾기 8칸 격자도 지나가게), 들어가서(y 897~925)는 지붕 폭(x 193~267) 안에서 좌우 자유. 연못~정문은 담 앞 나무 밑동(y≈958)까지 막아 담 그림 위를 걷지 않게 */[0,897,193,962],[193,925,222,962],[236,925,267,962],[267,897,652,962],[718,897,920,962],[920,897,1380,950],
 /* 건물 앞면 띠: 연날리기 가게, 전 집, 당산나무 정자, 떡국 큰 집, 떡국 작은 초가집 */[48,180,314,190],[125,508,335,518],[690,527,818,541],[1062,792,1245,802],[1142,678,1206,688],
 /* 풍등 마당 폭포 연못: 돌 둘레까지 통째로 막음(오른쪽 나무는 통과) */[1178,150,1340,236],[1230,104,1346,150],[1196,138,1232,150],
 /* 떡국: 가마솥(통과 못 함), 토끼 방아 뒤 울타리 — 예전 판정과 같은 칸 */[1112,824,1192,852],[1218,735,1380,749],
 /* 구조물 밑동: 떡국 우물 앞 돌 받침, 전 가마솥(아궁이) */[1260,722,1326,734],[364,560,432,582]];
/* 얇은 선 충돌 [x1,y1,x2,y2,반두께]: 사용자가 표시한 곳만(떡국 짚·나무 울타리) */
var SEGS=[
 /* 떡국 위 짚 울타리(작은 초가집 왼쪽까지 / 우물 쪽) */[918,637,1160,637,4],[1257,640,1380,640,4],
 /* 떡국 왼쪽 나무 울타리(가운데는 드나드는 길) */[934,636,934,735,4],[932,795,932,897,4]];
function segHit(x,y){for(let i=0;i<SEGS.length;i++){const s=SEGS[i],dx=s[2]-s[0],dy=s[3]-s[1],L=dx*dx+dy*dy;let t=L?((x-s[0])*dx+(y-s[1])*dy)/L:0;t=t<0?0:t>1?1:t;const ex=s[0]+dx*t-x,ey=s[1]+dy*t-y;if(ex*ex+ey*ey<=s[4]*s[4])return true}return false}
var MKT=[920,358,1380,612];
/* 연못 구역은 사용자 요청으로 예전 충돌(wHit0) 그대로 되돌림 */var PND=[0,652,460,900];
/* 눈꽃당 앞(돌담·게시판·계단)은 사용자 요청으로 예전 충돌 그대로. 그 위 나무·눈사람은 통과 */var NKD=[460,290,920,392];
/* 연못에서 충돌 없앤 곳: 오른쪽 아래 돌(낚시터 옆), 왼쪽 물레방아 */var PFREE=[[418,845,462,897],[78,746,134,790]];
function wHit(x,y){if(x<6||x>WW-6||y<TOP+8||y>WH-4)return true;
 if(x>=MKT[0]&&x<MKT[2]&&y>=MKT[1]&&y<MKT[3])return wHit0(x,y);
 for(let i=0;i<PFREE.length;i++){const b=PFREE[i];if(x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3])return false}
 if(x>=PND[0]&&x<PND[2]&&y>=PND[1]&&y<PND[3])return wHit0(x,y);
 if(x>=NKD[0]&&x<NKD[2]&&y>=NKD[1]&&y<NKD[3])return wHit0(x,y);
 for(let i=0;i<WALLS.length;i++){const b=WALLS[i];if(x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3])return true}return segHit(x,y)}

/* 작은 문 도우미: 위아래로 걷는 중 문 근처면 문 가운데(229)로 살짝 끌어 줌 → 비껴 와도 걸리지 않고 쏙 들어감 */
function gateAssist(){try{if(!p.mv||(p.dir!==0&&p.dir!==3))return;if(p.x<204||p.x>254||p.y<925||p.y>980)return;const d=229.5-p.x;if(Math.abs(d)<.5)return;const nx=p.x+Math.sign(d)*Math.min(Math.abs(d),1.6);if(!wHit(nx,p.y))p.x=nx}catch(e){}}

/* 나무 반투명: 캐릭터 몸이 실제 나무 그림(불투명 픽셀)과 겹치고, 나무 밑동보다 뒤(위)에 있을 때만 */
window.__treeBehind=function(im,o,q){if(!q||!im||!o)return false;if(!(q.y<o.sy&&q.y>o.y+o.h*.1))return false;if(q.x<o.x-10||q.x>o.x+o.w+10)return false;
 let M=im.__am;if(M===undefined){M=null;try{const W=im.width||im.naturalWidth,H=im.height||im.naturalHeight;if(W&&H){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,W,H).data;M=new Uint8Array(W*H);for(let i=0;i<W*H;i++)M[i]=d[i*4+3]>60?1:0;M.W=W;M.H=H}}catch(e){M=null}im.__am=M}
 if(!M)return q.x>o.x+4&&q.x<o.x+o.w-4;
 for(let dy=2;dy<=26;dy+=6)for(let dx=-7;dx<=7;dx+=3.5){const ix=Math.floor(q.x+dx-o.x),iy=Math.floor(q.y-dy-o.y);if(ix>=0&&iy>=0&&ix<M.W&&iy<M.H&&M[iy*M.W+ix])return true}return false};

/* 못 가는 곳(담·물·건물 밑동)을 누르면: 누른 곳에서 내 쪽으로 오면서 처음 나오는 빈 땅을 목표로 → 담 건너편으로 돌아가거나 벽에 계속 부딪히지 않음 */
window.__tapFree=function(x,y){if(!wHit(x,y))return {x,y};const ok=(X,Y)=>!wHit(X,Y)&&!wHit(X-4,Y)&&!wHit(X+4,Y)&&!wHit(X,Y-4)&&!wHit(X,Y+4);const L=Math.hypot(p.x-x,p.y-y);
 for(let d=2;d<L;d+=2){const X=x+(p.x-x)*d/L,Y=y+(p.y-y)*d/L;if(ok(X,Y)){const e=Math.min(L-d,4);return {x:X+(p.x-x)*e/L,y:Y+(p.y-y)*e/L}}}return {x:p.x,y:p.y}};
/* 길찾기 화살표·누른 곳 이동: 다음 목표점까지 직선이 담 모서리를 가로지르면 그 점은 건너뛰지 않음(모서리에 걸려 멈추는 것 방지) */
window.__losBlk=function(x0,y0,x1,y1){try{const L=Math.hypot(x1-x0,y1-y0),n=Math.ceil(L/3);for(let k=1;k<=n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;if(wHit(x,y)||wHit(x-3,y)||wHit(x+3,y)||wHit(x,y-3)||wHit(x,y+3))return true}return false}catch(e){return false}};
