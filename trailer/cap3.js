const {open}=require('./harness');const S='/tmp/claude-0/-home-user-snow-village/dbd37e42-458a-53e8-9119-7223b865ef03/scratchpad/';
(async()=>{const {b,p,errs}=await open();
 await p.evaluate(()=>{const R={jeon:[171,170,206],tteok:[225],plaza:[340,408]};window.__ZF=(n,a)=>R[n]?a.filter(e=>!R[n].includes(Math.round(e.sy))):a;window.__NOYUT=1;window.__NOSPEC=1;window.__NOGP=1});
 for(const [nm,x,y] of [['f_jeon',250,540],['f_tteok',1150,800],['f_plaza',690,700]]){await p.evaluate(([x,y])=>{window.__CAM={x,y,z:1};window.__step(10000)},[x,y]);
  await p.screenshot({path:S+nm+'.png',clip:{x:0,y:0,width:1920,height:1080}});}
 console.log(errs);await b.close()})();
