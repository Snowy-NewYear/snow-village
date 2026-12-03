import re,json
ZN={'kite':'kite/kite.html','wish':'wish/wish.html','market':'market/market.html','jeon':'jeon/jeon.html','tteok':'tteok/tteok.html','pond':'pond/pond.html'}
DROP=("addEventListener('resize'","const keys=","let jx=0","function pj","pad.addEventListener('touchstart'","document.getElementById('tg')")
def script_of(path):
    t=open('/home/claude/'+path).read()
    i=t.index('<script>')+8;j=t.index('</script>')
    return t[i:j]
def module(name,path):
    s=script_of(path)
    k=s.index('function tick(')
    s=s[:k]
    lines=[l for l in s.split('\n') if not l.startswith(DROP)]
    s='\n'.join(lines)
    extra=''
    if name=='pond':
        s=s.replace('||x<6||x>458||y>288||y<8','||x<6||y<8').replace('&&!onBridge()}','&&!onBridge()&&!onDock()}').replace('p.x<300&&p.y>=79&&p.y<=90','p.x<300&&p.y>=79&&p.y<=98').replace("if(ob)E.push({sy:1000,d:()=>{g.save();g.beginPath();g.rect(p.x-12,p.y-30,24,26);g.clip();g.globalAlpha=.5;g.drawImage(L.bridge_rail,300,40);g.restore()}});",'').replace('const nx=288,ny=251','const nx=272,ny=272')
        s+="\nBL.push([180,79,190,106],[190,99,300,106]);\n"
        s=s.replace("if(o.name=='pavilion'&&ob)sy=-.5;E.push({sy,d:()=>g.drawImage(L[o.name],o.x,o.y)})","if(o.name=='pavilion'&&ob){sy=30}E.push({sy,d:()=>g.drawImage(L[o.name],o.x,o.y)})")
        s+="\nvar DOCKS_L=[[400,119,480,146]];function onDock(){return DOCKS_L.some(b=>p.x>=b[0]&&p.x<b[2]&&p.y>=b[1]&&p.y<b[3])}\n"
        extra='''function __phys(tx,tgy){if(onIce()){const r=p.mv?.06:.025;svx+=(tx-svx)*r;svy+=(tgy-svy)*r}else{svx=tx;svy=tgy}
 if(Math.abs(svx)+Math.abs(svy)>.03){const nx=p.x+svx;const lane0=inLane(p.x,p.y),ty=lane0?p.y+(dY(nx)-dY(p.x)):p.y;if(!WH(nx,ty)){p.x=nx;p.y=ty}else if(!WH(nx,p.y))p.x=nx;else svx=-svx*.3;const ny=p.y+svy;if(!WH(p.x,ny))p.y=ny;else svy=-svy*.3}}
'''
    ret='phys:__phys,' if name=='pond' else ''
    return f'''ZM['{name}']=function(WH,RM){{
{s}
let ME=false;const _s0=spr;spr=function(k,...a){{if(k==='rabbit'&&!ME)return;return _s0(k,...a)}};
RM(OBJ,L);
{extra}
return {{name:'{name}',p,hit,ents,drawBub,{ret}setP:(x,y,d,m)=>{{p.x=x;p.y=y;p.dir=d;p.mv=m}},setView:(a,b,c)=>{{vw=a;vh=b;Z=c}},setMe:v=>{{ME=v}}}}}};
'''
def plaza():
    s=script_of('pilot/pilot.html');k=s.index('function tick(');s=s[:k]
    s='\n'.join(l for l in s.split('\n') if not l.startswith(DROP))
    return f'''ZM['plaza']=function(WH,RM){{
{s}
const PX=110,PY=280;
let ME=false;const _s0=spr;spr=function(k,...a){{if(k==='rabbit'&&!ME)return;return _s0(k,...a)}};
function ents(t){{yutSay(t);const E=[];
 E.push({{sy:-1e4,d:()=>{{g.save();g.translate(PX,PY);g.drawImage(L.stage,0,0);g.drawImage(L.back,0,0);g.drawImage(L.sign,0,0);yutFx(t);g.restore()}}}});
 NPC.forEach((n,i)=>{{const c=(t+i*430)%1500,h=c<560?Math.round(8*Math.sin(Math.PI*c/560)):0;
  E.push({{sy:n[2]+PY,d:()=>{{g.save();g.translate(PX,PY);spr(n[0],n[1],n[2],n[3],0,t,h);
   if(h>5){{const hx=n[1],hy=n[2]-h-34;g.fillStyle='#fdc75f';g.fillRect(hx-12,hy+4,1,3);g.fillRect(hx-13,hy+5,3,1);g.fillRect(hx+11,hy+2,1,3);g.fillRect(hx+10,hy+3,3,1);g.fillStyle='#fbead5';g.fillRect(hx+1,hy-2,1,1)}}
   if(c>=560&&c<760){{g.fillStyle='#fbead5';g.fillRect(n[1]-10,n[2]-1,2,1);g.fillRect(n[1]+9,n[2]-1,2,1)}}
   g.restore()}}}})}});
 E.push({{sy:p.y+PY,d:()=>{{g.save();g.translate(PX,PY);spr('rabbit',p.x,p.y,p.dir,p.mv,t,0);g.restore()}}}});
 E.push({{sy:146.5+PY,d:()=>{{g.save();g.translate(PX,PY);g.drawImage(L.front,0,0);g.restore()}}}});
 return E}}
return {{name:'plaza',p,ents,setP:(x,y,d,m)=>{{p.x=x-PX;p.y=y-PY;p.dir=d;p.mv=m}},setView:(a,b,c)=>{{vw=a;vh=b;Z=c}},setMe:v=>{{ME=v}},
 hit:(lx,ly)=>{{const x=lx-PX,y=ly-PY;if(x<0||x>=240||y<0||y>=160)return false;return [x-5,x,x+5].some(xx=>BL.some(b=>xx>=b[0]&&xx<b[2]&&y>=b[1]&&y<b[3]))}},
 drawBub:(t,cx,cy)=>{{g.save();g.translate(PX,PY);drawBub(t,cx-PX,cy-PY);g.restore()}}}}}};
'''
out=''.join(module(n,p) for n,p in ZN.items())+plaza()
open('/home/claude/merge/zones.js','w').write(out);print(len(out))
