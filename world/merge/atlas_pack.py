
import re,io,base64,json
from PIL import Image
def atlas_pack(t):
    pat=re.compile(r'(?<![=(])(["\'])(data:image/png;base64,[A-Za-z0-9+/=]+)\1')
    uris=[]
    seen={}
    for m in pat.finditer(t):
        u=m.group(2)
        if u not in seen:seen[u]=len(uris);uris.append(u)
    ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA') for u in uris]
    big=[k for k,im in enumerate(ims) if im.width*im.height>600000]
    # 인코딩만 다르고 픽셀이 같은 그림은 한 번만 넣기
    import hashlib as _hl
    _hk={};dup={}
    for k,im in enumerate(ims):
        if k in big:continue
        h=_hl.md5(repr(im.size).encode()+im.tobytes()).hexdigest()
        if h in _hk:dup[k]=_hk[h]
        else:_hk[h]=k
    small=[k for k in range(len(uris)) if k not in big and k not in dup]
    small.sort(key=lambda k:(-ims[k].height,-ims[k].width))
    AW=2048;MAXH=4096
    atl=[];place={}  # atl: list of [h_used, rows state]
    cur=None
    def newatlas():
        return {'x':0,'y':0,'rh':0,'items':[]}
    cur=newatlas();atl.append(cur)
    for k in small:
        im=ims[k];w,h=im.size
        if cur['x']+w>AW:cur['y']+=cur['rh'];cur['x']=0;cur['rh']=0
        if cur['y']+h>MAXH:
            cur=newatlas();atl.append(cur)
        cur['items'].append((k,cur['x'],cur['y']));place[k]=(len(atl)-1,cur['x'],cur['y'],w,h)
        cur['x']+=w;cur['rh']=max(cur['rh'],h)
    for k,o in dup.items():place[k]=place[o]
    ATL=[]
    for a in atl:
        H=max(y+ims[k].height for k,x,y in a['items'])
        cv=Image.new('RGBA',(AW,H),(0,0,0,0))
        for k,x,y in a['items']:cv.paste(ims[k],(x,y))
        bio=io.BytesIO();cv.save(bio,'PNG',optimize=True)
        ATL.append('data:image/png;base64,'+base64.b64encode(bio.getvalue()).decode())
    def rep(m):
        k=seen[m.group(2)];return '__U(%d)'%k
    t=pat.sub(rep,t)
    AM=[list(place[k]) if k in place else 0 for k in range(len(uris))]
    BIG={k:uris[k] for k in big}
    pre=('<script>window.__AT='+json.dumps(ATL)+';window.__AM='+json.dumps(AM)+';window.__BG='+json.dumps({str(k):v for k,v in BIG.items()})+';'
     'window.__UC={};window.__AC=[];window.__U=function(k){var c=window.__UC[k];if(c)return c;var b=window.__BG[k];if(b)return window.__UC[k]=b;var m=window.__AM[k],a=window.__AC[m[0]],cv=document.createElement("canvas");cv.width=m[3];cv.height=m[4];cv.getContext("2d").drawImage(a,m[1],m[2],m[3],m[4],0,0,m[3],m[4]);return window.__UC[k]=cv.toDataURL("image/png")};</script>')
    boot=('<script>(function(){var run=function(){var ss=[].slice.call(document.querySelectorAll(\'script[type="text/x-boot"]\'));ss.forEach(function(o){var s=document.createElement("script");s.textContent=o.textContent;document.head.appendChild(s)})};'
      'Promise.all(window.__AT.map(function(u){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(i)};i.src=u})})).then(function(a){window.__AC=a;run()})})();</script>')
    # 기존 인라인 스크립트는 아틀라스가 준비된 뒤 실행되도록 보류
    t=t.replace('<script>','<script type="text/x-boot">')
    i=t.index('<script type="text/x-boot">');t=t[:i]+pre+t[i:]
    k=t.rindex('</body>') if '</body>' in t else len(t)
    t=t[:k]+boot+t[k:]
    print('atlas',len(ATL),'big',len(big),'imgs left',len(re.findall(r'data:image/',t)),[len(a) for a in ATL])
    return t
