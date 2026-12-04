// 픽셀 벡터 엔진: 모든 도형을 고정된 저해상 격자(640x360)에 직접 래스터화한다.
// 카메라가 줌해도 도트 밀도는 그대로(=늘린 정지 이미지가 아님). 외곽선은 도형 가장자리에서 자동 생성.
const PX=(()=>{
const W=640,H=360;
let img=null,B=null,ctx=null;
const C={};
function col(h){if(typeof h==='number')return h;if(C[h])return C[h];let r,g,b,a=255;
 if(h[0]==='#'){r=parseInt(h.slice(1,3),16);g=parseInt(h.slice(3,5),16);b=parseInt(h.slice(5,7),16);if(h.length>7)a=parseInt(h.slice(7,9),16)}
 return C[h]=((a<<24)|(b<<16)|(g<<8)|r)>>>0}
function rgbOf(c){return [c&255,(c>>8)&255,(c>>16)&255]}
function mixC(c1,c2,u){const a=rgbOf(col(c1)),b=rgbOf(col(c2));return ((255<<24)|(Math.round(a[2]+(b[2]-a[2])*u)<<16)|(Math.round(a[1]+(b[1]-a[1])*u)<<8)|Math.round(a[0]+(b[0]-a[0])*u))>>>0}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bay=(x,y)=>(BAY[((y&3)<<2)|(x&3)]+.5)/16;
function init(c){ctx=c.getContext('2d');img=ctx.createImageData(W,H);B=new Uint32Array(img.data.buffer)}
function clear(c){B.fill(col(c))}
function flush(){ctx.putImageData(img,0,0)}
function pset(x,y,c){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;B[y*W+x]=c}
function blend(x,y,c,a){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const d=B[y*W+x],p=rgbOf(d),q=rgbOf(c);B[y*W+x]=((255<<24)|(Math.round(p[2]+(q[2]-p[2])*a)<<16)|(Math.round(p[1]+(q[1]-p[1])*a)<<8)|Math.round(p[0]+(q[0]-p[0])*a))>>>0}
function rect(x,y,w,h,c){c=col(c);const x0=Math.max(0,Math.round(x)),y0=Math.max(0,Math.round(y)),x1=Math.min(W,Math.round(x+w)),y1=Math.min(H,Math.round(y+h));for(let j=y0;j<y1;j++)B.fill(c,j*W+x0,j*W+Math.max(x0,x1))}
// 디더링 반투명 사각(픽셀 느낌 유지)
function drect(x,y,w,h,c,a){c=col(c);const x0=Math.max(0,Math.round(x)),y0=Math.max(0,Math.round(y)),x1=Math.min(W,Math.round(x+w)),y1=Math.min(H,Math.round(y+h));for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++)if(bay(i,j)<a)B[j*W+i]=c}
function hazeAll(c,a){const q=rgbOf(col(c));for(let i=0;i<B.length;i++){const d=B[i];const r=d&255,g=(d>>8)&255,b=(d>>16)&255;B[i]=((255<<24)|(Math.round(b+(q[2]-b)*a)<<16)|(Math.round(g+(q[1]-g)*a)<<8)|Math.round(r+(q[0]-r)*a))>>>0}}

// ---- 범용 도형: inside(x,y) 판정 + 색 함수 + 자동 외곽선(두께 ow)
// bb=[x0,y0,x1,y1] 픽셀
function part(bb,inside,fill,outline,ow){ow=ow===undefined?1:ow;
 const x0=Math.max(0,Math.floor(bb[0])-ow-1),y0=Math.max(0,Math.floor(bb[1])-ow-1),x1=Math.min(W-1,Math.ceil(bb[2])+ow+1),y1=Math.min(H-1,Math.ceil(bb[3])+ow+1);
 if(x1<x0||y1<y0)return;
 const w=x1-x0+1,h=y1-y0+1;const m=new Uint8Array(w*h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(inside(x0+i+.5,y0+j+.5))m[j*w+i]=1;
 const oc=outline?col(outline):0;const fc=typeof fill==='function'?null:col(fill);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;
  if(m[k]){const c=fc!==null?fc:fill(x0+i,y0+j);if(c)B[(y0+j)*W+x0+i]=col(c)}
  else if(outline&&ow>0){let n=0;for(let dj=-ow;dj<=ow&&!n;dj++)for(let di=-ow;di<=ow;di++){const ii=i+di,jj=j+dj;if(ii>=0&&jj>=0&&ii<w&&jj<h&&m[jj*w+ii]&&(Math.abs(di)+Math.abs(dj)<=ow+ (ow>1?1:0))){n=1;break}}if(n)B[(y0+j)*W+x0+i]=oc}}}
// 타원 (회전 rot)
function ellIn(cx,cy,rx,ry,rot){const c=Math.cos(rot||0),s=Math.sin(rot||0);return (x,y)=>{const dx=x-cx,dy=y-cy,u=(dx*c+dy*s)/rx,v=(-dx*s+dy*c)/ry;return u*u+v*v<=1}}
function ell(cx,cy,rx,ry,fill,outline,ow,rot){const r=Math.max(rx,ry);part([cx-r,cy-r,cx+r,cy+r],ellIn(cx,cy,Math.max(.5,rx),Math.max(.5,ry),rot),fill,outline,ow)}
// 음영 타원: 왼쪽 위 광원, base/shadow/hi 3톤 + 디더 경계
function shadeFn(cx,cy,rx,ry,base,sh,hi,amt){amt=amt===undefined?1:amt;const b=col(base),s=col(sh),h=hi?col(hi):b;return (x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry;const d=u*.45+v*.75+(u*u+v*v)*.35;const t=bay(x,y)*.18;
 if(d>.62*amt+t)return s;if(hi&&d<-.55-t&&u*u+v*v<.7)return h;return b}}
function sell(cx,cy,rx,ry,base,sh,hi,outline,ow,rot){ell(cx,cy,rx,ry,shadeFn(cx,cy,rx,ry,base,sh,hi),outline,ow,rot)}
// 다각형(짝홀 규칙)
function polyIn(P){return (x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}}
function poly(P,fill,outline,ow){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});part([x0,y0,x1,y1],polyIn(P),fill,outline,ow)}
// 굵은 선(캡슐)
function segD(px,py,ax,ay,bx,by){const vx=bx-ax,vy=by-ay,l=vx*vx+vy*vy||1;let t=((px-ax)*vx+(py-ay)*vy)/l;t=Math.max(0,Math.min(1,t));const dx=px-ax-vx*t,dy=py-ay-vy*t;return Math.sqrt(dx*dx+dy*dy)}
function line(ax,ay,bx,by,r,fill,outline,ow){part([Math.min(ax,bx)-r,Math.min(ay,by)-r,Math.max(ax,bx)+r,Math.max(ay,by)+r],(x,y)=>segD(x,y,ax,ay,bx,by)<=r,fill,outline,ow)}
// 폴리라인(굵기 r)
function pline(P,r,fill,outline,ow){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(p=>{x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});
 part([x0-r,y0-r,x1+r,y1+r],(x,y)=>{for(let i=1;i<P.length;i++)if(segD(x,y,P[i-1][0],P[i-1][1],P[i][0],P[i][1])<=r)return true;return false},fill,outline,ow)}
// 1px 선(브레젠험)
function px1(ax,ay,bx,by,c,w){c=col(c);w=w||1;const n=Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay)))||1;for(let i=0;i<=n;i++){const x=Math.round(ax+(bx-ax)*i/n),y=Math.round(ay+(by-ay)*i/n);if(w===1)pset(x,y,c);else rect(x-(w>>1),y-(w>>1),w,w,c)}}
// 오프스크린 캔버스(텍스트 등)를 그대로 찍기(알파>0)
function blit(cv,x,y,scale){scale=scale||1;const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;x=Math.round(x);y=Math.round(y);
 for(let j=0;j<cv.height*scale;j++)for(let i=0;i<cv.width*scale;i++){const k=((Math.floor(j/scale))*cv.width+Math.floor(i/scale))*4;if(d[k+3]>127)pset(x+i,y+j,((255<<24)|(d[k+2]<<16)|(d[k+1]<<8)|d[k])>>>0)}}
// 픽셀 텍스트: 폰트로 그린 뒤 이진화 + 외곽선 + 그림자
const TX={};
function text(s,size,fg,ol,sh,font){font=font||'Jua';const key=[s,size,fg,ol,sh,font].join('|');if(TX[key])return TX[key];
 const c=document.createElement('canvas'),x=c.getContext('2d');x.font=size+'px '+font;const w=Math.ceil(x.measureText(s).width)+12,h=Math.ceil(size*1.5)+10;c.width=w;c.height=h;
 x.font=size+'px '+font;x.textBaseline='top';x.fillStyle='#fff';x.fillText(s,6,4);
 const d=x.getImageData(0,0,w,h),o=x.createImageData(w,h);const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&d.data[(j*w+i)*4+3]>120;
 const F=rgbOf(col(fg)),O=rgbOf(col(ol)),S=sh?rgbOf(col(sh)):null;const set=(p,c)=>{o.data[p]=c[0];o.data[p+1]=c[1];o.data[p+2]=c[2];o.data[p+3]=255};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=(j*w+i)*4;
  if(on(i,j)){set(p,(S&&!on(i,j-2))?mixRGB(F,[255,255,255],.45):F);continue}
  let n=false;for(let dj=-2;dj<=2&&!n;dj++)for(let di=-2;di<=2;di++)if(Math.abs(di)+Math.abs(dj)<=3&&on(i+di,j+dj)){n=true;break}
  if(n){set(p,O);continue}
  if(S){let m=false;for(let dj=-2;dj<=2&&!m;dj++)for(let di=-2;di<=2;di++)if(Math.abs(di)+Math.abs(dj)<=3&&on(i+di-2,j+dj-3)){m=true;break}if(m)set(p,S)}}
 x.clearRect(0,0,w,h);x.putImageData(o,0,0);return TX[key]=c}
function mixRGB(a,b,u){return a.map((v,i)=>Math.round(v+(b[i]-v)*u))}

// ---- 스프라이트(원본 PNG 그대로): 기준점 bottom-center, 배율 sc(정수 권장), 뒤집기/찌그러짐/회전/디더 투명
const SPR={};
function loadSprites(map){return Promise.all(Object.entries(map).map(([k,src])=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
 const d=x.getImageData(0,0,im.width,im.height);SPR[k]={w:im.width,h:im.height,d:new Uint32Array(d.data.buffer.slice(0))};res()};im.onerror=()=>rej(new Error('load '+src));im.src=src})))}
function spr(k,x,y,sc,o){o=o||{};const S=SPR[k];if(!S)throw new Error('no sprite '+k);sc=sc||1;const sx=sc*(o.sx||1),sy=sc*(o.sy||1);
 const ax=o.ax===undefined?.5:o.ax,ay=o.ay===undefined?1:o.ay;const rot=o.rot||0,cr=Math.cos(rot),sr=Math.sin(rot);const cut=o.crop;
 const w=S.w*sx,h=S.h*sy;const R=Math.abs(rot)>1e-4?Math.hypot(w,h):0;
 const x0=Math.max(0,Math.floor(R?x-R:x-ax*w)),x1=Math.min(W,Math.ceil(R?x+R:x+(1-ax)*w)),y0=Math.max(0,Math.floor(R?y-R:y-ay*h)),y1=Math.min(H,Math.ceil(R?y+R:y+(1-ay)*h));
 const a=o.alpha===undefined?1:o.alpha;const tint=o.tint?rgbOf(col(o.tint)):null,ta=o.tintA||0;const sil=o.sil?col(o.sil):0;
 for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){let dx=i+.5-x,dy=j+.5-y;if(R){const ux=dx*cr+dy*sr,uy=-dx*sr+dy*cr;dx=ux;dy=uy}
  let u=Math.floor(dx/sx+ax*S.w),v=Math.floor(dy/sy+ay*S.h);if(o.flip)u=S.w-1-u;if(u<0||v<0||u>=S.w||v>=S.h)continue;if(cut&&(v<cut[1]||v>=cut[3]||u<cut[0]||u>=cut[2]))continue;
  const c=S.d[v*S.w+u];if((c>>>24)<128)continue;if(a<1&&bay(i,j)>=a)continue;
  if(sil){B[j*W+i]=sil;continue}
  if(tint){const r=c&255,g=(c>>8)&255,b=(c>>16)&255;B[j*W+i]=((255<<24)|(Math.round(b+(tint[2]-b)*ta)<<16)|(Math.round(g+(tint[1]-g)*ta)<<8)|Math.round(r+(tint[0]-r)*ta))>>>0}else B[j*W+i]=c}}

return {SPR,loadSprites,spr,W,H,init,clear,flush,pset,blend,rect,drect,hazeAll,part,ell,sell,shadeFn,ellIn,poly,polyIn,line,pline,px1,blit,text,col,mixC,bay,get B(){return B}}})();
