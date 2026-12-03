from playwright.sync_api import sync_playwright
import json
S='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/'
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':940,'height':640})
    p.goto('file:///home/claude/merge/world.html');p.wait_for_timeout(1500)
    r=p.evaluate("""()=>{const step=2;const seen=new Set();const sx=Math.round(p.x/step)*step,sy=Math.round(p.y/step)*step;const q=[[sx,sy]];seen.add(sx+','+sy);
    while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){const nx=x+dx,ny=y+dy;const k=nx+','+ny;if(nx<0||ny<0||nx>WW||ny>WH||seen.has(k))continue;if(wHit(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
    const res={};for(const name in ORG){const [ox,oy]=ORG[name];let free=0,reach=0;for(let y=Math.ceil(oy/step)*step;y<oy+TH;y+=step)for(let x=Math.ceil(ox/step)*step;x<ox+TW;x+=step){if(!wHit(x,y)){free++;if(seen.has(x+','+y))reach++}}res[name]=[free,reach]}
    return res}""")
    for k,v in r.items():print(k,v,round(v[1]/max(1,v[0]),2))
