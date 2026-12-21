# 눈송이 교환소 '눈사람 인형'(손에 드는 물건) 그림 만들기: 복주머니(hand_pouch) 칸마다 같은 자리에 꼬마 눈사람을 그림
import re,base64,io,json
from PIL import Image
def build(outfit_js):
    m=re.search(r'"hand_pouch": "(data:image/png;base64,[^"]+)"',outfit_js)
    cands=[x for x in re.finditer(r'"hand_pouch": "data:image/png;base64,([^"]+)"',outfit_js)]
    src=None
    for c in cands:
        im=Image.open(io.BytesIO(base64.b64decode(c.group(1)))).convert('RGBA')
        if im.size==(160,176):src=im
    assert src is not None
    P={'o':(74,90,120,255),'w':(255,255,255,255),'s':(207,220,238,255),'k':(42,42,54,255),'n':(240,138,48,255),'r':(216,74,74,255)}
    F=["  ooo  "," owwso "," okwks "," owwns ","  rrr  "," owwso ","owwkwso","owwwwso"," ooooo "]
    B=["  ooo  "," owwso "," owwws "," owwws ","  rrr  "," owwso ","owwwwso","owwwwso"," ooooo "]
    out=Image.new('RGBA',src.size,(0,0,0,0))
    for d in range(4):
        for col in range(5):
            X,Y=col*32,d*44;cell=src.crop((X,Y,X+32,Y+44));bb=cell.getbbox()
            if not bb:continue
            pat=B if d==3 else F
            if d==1:pat=[r[::-1] for r in pat]
            cx=(bb[0]+bb[2])//2;by=bb[3]
            h=len(pat);w=len(pat[0]);x0=cx-w//2;y0=by-h
            for y in range(h):
                for x in range(w):
                    ch=pat[y][x]
                    if ch!=' ' and 0<=x0+x<32 and 0<=y0+y<44:out.putpixel((X+x0+x,Y+y0+y),P[ch])
    ic=Image.new('RGBA',(24,24),(0,0,0,0))
    big=Image.new('RGBA',(7,9),(0,0,0,0))
    for y,r in enumerate(F):
        for x,ch in enumerate(r):
            if ch!=' ':big.putpixel((x,y),P[ch])
    big=big.resize((14,18),Image.NEAREST);ic.paste(big,(5,3),big)
    def u(im):
        b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
    return ';OW_LAYER.hand_snowdoll=%s;OW_ICON.hand_snowdoll=%s;'%(json.dumps(u(out)),json.dumps(u(ic)))
