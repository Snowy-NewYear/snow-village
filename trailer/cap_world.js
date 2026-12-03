const {open}=require('./harness');
(async()=>{const {b,p,errs}=await open();
 const info=await p.evaluate(()=>({WW,WH,SKYX,zones:Zs.map(q=>[q.name,q.ox,q.oy]),TW,TH}));console.log(JSON.stringify(info));
 for(const [nm,z,x,y] of [['full',1.4,690,560],['plaza',4,690,700],['tteok',4,1150,1080],['jeon',4,230,880],['lantern',4,230,560],['palace',3,690,200]]){
  await p.evaluate(([z,x,y])=>{window.__CAM={x,y,z};window.__step(10000)},[z,x,y]);
  await p.screenshot({path:`/tmp/claude-0/-home-user-snow-village/dbd37e42-458a-53e8-9119-7223b865ef03/scratchpad/w_${nm}.png`,clip:{x:0,y:0,width:1920,height:1080}});
 }
 console.log(errs.slice(0,5));await b.close()})();
