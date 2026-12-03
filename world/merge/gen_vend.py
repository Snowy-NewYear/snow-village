from PIL import Image
import numpy as np,re
src=open('gen_bearers.py').read()
exec(src.split("COAT=")[0].replace("from PIL import Image\n","").replace("import numpy as np\n",""))
B='/home/claude/chars/characters/'
OL=(84,52,58)
def cells(name,cw,ch,ox,oy):
    s=Image.open(B+name+'/'+name+'_walk_sheet_128x128.png').convert('RGBA');out=[]
    for r in (1,2):
        for c in range(4):
            cell=Image.new('RGBA',(cw,ch),(0,0,0,0));cell.paste(s.crop((c*32,r*32,c*32+32,r*32+32)),(ox,oy));out.append(np.array(cell))
    return out
def P(a,x,y,c):
    if 0<=x<a.shape[1] and 0<=y<a.shape[0]:a[y,x]=tuple(c)+(255,)
def R(a,x0,y0,x1,y1,c):
    for y in range(y0,y1):
        for x in range(x0,x1):P(a,x,y,c)
def sheet(fr,cw,ch,path):
    o=Image.new('RGBA',(cw*4,ch*2),(0,0,0,0))
    for i,a in enumerate(fr):o.paste(Image.fromarray(a),((i%4)*cw,(i//4)*ch))
    o.save(path);return o
# ---- 물지게꾼 (원숭이)
fr=cells('monkey',48,60,8,14);res=[]
for i,a in enumerate(fr):
    al=a[:,:,3]>0;ty,x0,x1,cx=head(al);cx=24
    paint(a,al,39,43,(70,110,190));paint(a,al,44,45,(122,128,134))
    for y in (21,22,23):
        for x in range(8,40):
            if al[y,x] and (x+y)>=0:P(a,x,y,(250,246,238))
    sw=1 if i%2 else 0;yy=39
    R(a,cx-18,yy,cx+19,yy+2,(150,100,56));R(a,cx-18,yy+2,cx+19,yy+3,(98,62,40))
    for ex in (cx-17,cx+17):
        R(a,ex,yy+3,ex+1,yy+9+sw,(110,80,60))
        R(a,ex-3,yy+9+sw,ex+4,yy+15+sw,(176,116,62));R(a,ex-3,yy+11+sw,ex+4,yy+12+sw,(110,70,40));R(a,ex-3,yy+9+sw,ex+4,yy+10+sw,(96,176,196))
        for x in range(ex-4,ex+5):P(a,x,yy+8+sw,OL) if x in(ex-4,ex+4) else None
    res.append(a)
sheet(res,48,60,'dressed/vd_monkey.png')
# ---- 아낙네 (양) + 아이
fr=cells('sheep',32,44,0,12);res=[]
for i,a in enumerate(fr):
    al=a[:,:,3]>0;ty,x0,x1,cx=head(al);cx=16;ty=13
    paint(a,al,31,33,(232,182,62));paint(a,al,34,41,(112,44,64),stripe=(6,(82,34,52)))
    R(a,cx-8,ty-4,cx+9,ty,(214,176,96))
    for x in range(cx-8,cx+9,3):R(a,x,ty-4,x+1,ty,(168,128,64))
    R(a,cx-9,ty,cx+10,ty+1,(120,84,48));R(a,cx-6,ty-7,cx+7,ty-4,(150,196,76));R(a,cx-4,ty-8,cx+5,ty-7,(150,196,76));R(a,cx-5,ty-6,cx+6,ty-5,(112,160,60))
    res.append(a)
sheet(res,32,44,'dressed/vd_mom.png')
fr=cells('sheep',32,40,0,8);res=[]
for a in fr:
    al=a[:,:,3]>0
    paint(a,al,18,21,(236,200,92));paint(a,al,22,29,(176,104,56))
    res.append(np.array(Image.fromarray(a).resize((24,30),Image.NEAREST)))
sheet(res,24,30,'dressed/vd_kid.png')
