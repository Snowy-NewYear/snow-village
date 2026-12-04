// node render.js preview 3,8.3   → ../build/v2p_<t>.png (1920x1080 확대)
// node render.js all             → ../build/v2frames/f%04d.png (640x360, 30fps 900장)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');const OUT=path.resolve(__dirname,'../build');
const TY={'.html':'text/html','.js':'text/javascript','.png':'image/png','.ttf':'font/ttf'};
const srv=http.createServer((q,r)=>{const p=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'Content-Type':TY[path.extname(p)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const port=srv.address().port;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
 pg.on('pageerror',e=>console.log('E:',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('C:',m.text())});
 await pg.goto(`http://localhost:${port}/trailer/v2/index.html`);await pg.evaluate('window.READY');
 const mode=process.argv[2];
 if(mode==='preview'){for(const t of process.argv[3].split(',')){await pg.evaluate(`F(${t})`);await pg.locator('canvas').screenshot({path:`${OUT}/v2p_${t}.png`})}}
 else{const dir=OUT+'/v2frames';fs.mkdirSync(dir,{recursive:true});const N=900;for(let i=0;i<N;i++){const u=await pg.evaluate(`F(${(i/30).toFixed(4)})`);fs.writeFileSync(`${dir}/f${String(i).padStart(4,'0')}.png`,Buffer.from(u.split(',')[1],'base64'));if(i%60===0)console.log('frame',i)}}
 await b.close();srv.close()});
