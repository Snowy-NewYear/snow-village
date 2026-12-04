# ph/o_*.png 복구: 빌드된 index.html 안의 아틀라스에서 PHIM 그림을 다시 꺼냄
# 사용: python3 extract_ph.py ../../index.html ph
import re,json,base64,io,sys,os
from PIL import Image
t=open(sys.argv[1]).read();out=sys.argv[2];os.makedirs(out,exist_ok=True)
def jv(name):
    i=t.index('window.%s='%name)+len('window.%s='%name)
    v,_=json.JSONDecoder().raw_decode(t[i:]);return v
AT=jv('__AT');AM=jv('__AM');BG=jv('__BG')
atl=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA') for u in AT]
def img(k):
    if str(k) in BG:return Image.open(io.BytesIO(base64.b64decode(BG[str(k)].split(',')[1]))).convert('RGBA')
    m=AM[k];return atl[m[0]].crop((m[1],m[2],m[1]+m[3],m[2]+m[4]))
i=t.index('PHIM={');j=t.index('}',i)
n=0
for nm,k in re.findall(r'"([^"]+)": __U\((\d+)\)',t[i:j]):
    img(int(k)).save(f'{out}/o_{nm}.png');n+=1
print('saved',n)
