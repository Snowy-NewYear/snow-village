// 트레일러 페이지를 가상 시계로 띄우는 공용 하네스
const {chromium}=require('playwright');
const path=require('path');
const W=1920,H=1080;
const INIT=`(()=>{let VT=0;window.__setVT=v=>{VT=v};
 const pn=performance.now.bind(performance);performance.now=()=>window.__VT_ON?VT:pn();
 const raf=window.requestAnimationFrame.bind(window);let cb=null;
 window.requestAnimationFrame=f=>{if(window.__VT_ON){cb=f;return 1}return raf(f)};
 window.__step=t=>{VT=t;const f=cb;cb=null;if(f)f(t)};
 window.__hasCb=()=>!!cb;
 try{localStorage.setItem('sv_tut','true');localStorage.setItem('zbon','0')}catch(e){}
 Math.random=(()=>{let s=12345;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})();
})()`;
async function open(){
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:W,height:H+88},deviceScaleFactor:1});
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.addInitScript(INIT);
  await p.goto('file://'+path.join(__dirname,'build','trailer_page.html'));
  await p.waitForTimeout(3000);
  await p.addStyleTag({content:`body>*:not(#c){visibility:hidden!important} #c{visibility:visible!important;position:fixed!important;left:0!important;top:0!important;width:${W}px!important;height:${H}px!important}`});
  await p.evaluate(([W,H])=>{
    // 실제 게임 UI/플레이어/말풍선 숨김
    sprR=function(){};NICK='';wbub=function(){};window.__rdy=false;
    PORTALS.length=0;Zs.forEach(q=>{q.z.drawBub=function(){}});
    cv.width=W;cv.height=H;vw=W;vh=H;window.__NOFL=true;
    // 이후 rAF를 가상 시계로
    window.__VT_ON=true;
  },[W,H]);
  await p.waitForTimeout(300);
  return {b,p,errs};
}
module.exports={open,W,H};
