from playwright.sync_api import sync_playwright
S='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/'
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':1390,'height':1320})
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto('file:///home/claude/merge/world.html');p.wait_for_timeout(2000)
    p.evaluate("Z=1;p.x=690;p.y=700");p.wait_for_timeout(800)
    p.screenshot(path=S+'w_full.png');print(errs[:3])
    r=p.evaluate("""()=>{const seen=new Set();const sx=Math.round(p.x/4)*4,sy=Math.round(p.y/4)*4;const q=[[sx,sy]];seen.add(sx+','+sy);let n=0;
    while(q.length){const [x,y]=q.shift();n++;for(const [dx,dy] of [[4,0],[-4,0],[0,4],[0,-4]]){const nx=x+dx,ny=y+dy;const k=nx+','+ny;if(nx<0||ny<0||nx>WW||ny>WH||seen.has(k))continue;if(wHit(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
    const pts={kite:[232,96+276],palace:[460+230,96+130],wish:[920+200,96+150],lantern:[230,386+200],court:[690,386+170],market:[920+60,386+270],jeon:[100,676+200],plaza:[690,676+250],east:[920+300,676+150],pond:[100,966+60],gate:[690,966+120],tteok:[920+230,966+150]};
    const out={};for(const k in pts){const [x,y]=pts[k];out[k]=seen.has((Math.round(x/4)*4)+','+(Math.round(y/4)*4))}
    return {n,out}}""")
    print(r)
