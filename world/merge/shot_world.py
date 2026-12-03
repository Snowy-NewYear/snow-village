import sys
from playwright.sync_api import sync_playwright
S='/tmp/claude-0/-home-claude/7e36681e-5049-51e9-8066-1dc427d41f03/scratchpad/'
args=sys.argv[1:]
with sync_playwright() as pw:
    b=pw.chromium.launch();p=b.new_page(viewport={'width':940,'height':640})
    errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
    p.goto('file:///home/claude/merge/world.html');p.wait_for_timeout(1500)
    print('errors',errs[:5])
    for i in range(0,len(args),4):
        name,Zv,x,y=args[i],args[i+1],args[i+2],args[i+3]
        p.evaluate(f"Z={Zv};p.x={x};p.y={y}");p.wait_for_timeout(500)
        p.screenshot(path=S+f'w_{name}.png')
