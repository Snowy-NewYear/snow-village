const {open}=require('./harness');const S='/tmp/claude-0/-home-user-snow-village/dbd37e42-458a-53e8-9119-7223b865ef03/scratchpad/';
(async()=>{const {b,p,errs}=await open();const L=JSON.parse(process.argv[2]);
 for(const [nm,z,x,y,t] of L){await p.evaluate(([z,x,y,t])=>{window.__CAM={x,y,z};window.__step(t||10000)},[z,x,y,t]);
  await p.screenshot({path:S+`w_${nm}.png`,clip:{x:0,y:0,width:1920,height:1080}});}
 console.log(errs.slice(0,5));await b.close()})();
