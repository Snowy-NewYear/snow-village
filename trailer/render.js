// 사용법: node render.js preview 0.5,3,8.3   → build/prev_<t>.png
//        node render.js all [fps]            → build/frames/f_00000.png ... (전체 30초)
const {open}=require('./harness');const path=require('path');const fs=require('fs');
(async()=>{const mode=process.argv[2]||'preview';const {b,p,errs}=await open();
 await p.addScriptTag({path:path.join(__dirname,'scenes.js')});
 await p.evaluate(async()=>{await document.fonts.load('16px Unifont');});
 for(let i=0;i<50;i++){if(await p.evaluate(()=>TR.ready()))break;await p.waitForTimeout(100)}
 await p.evaluate(()=>TR.init());
 const shot=async(t,file)=>{await p.evaluate(t=>TR.frame(t),t);await p.screenshot({path:file,clip:{x:0,y:0,width:1920,height:1080}})};
 if(mode==='preview'){for(const t of process.argv[3].split(',').map(Number))await shot(t,path.join(__dirname,'build',`prev_${t}.png`))}
 else{const fps=+(process.argv[3]||30),N=Math.round(30*fps),dir=path.join(__dirname,'build','frames');fs.mkdirSync(dir,{recursive:true});
  const t0=Date.now();for(let i=0;i<N;i++){await shot(i/fps,path.join(dir,`f_${String(i).padStart(5,'0')}.png`));if(i%60==0)console.log(i,'/',N,((Date.now()-t0)/1000).toFixed(0)+'s')}}
 console.log('errors:',errs.filter(e=>!e.includes('ERR_FILE_NOT_FOUND')).slice(0,8));await b.close()})();
