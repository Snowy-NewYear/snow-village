from PIL import Image,ImageDraw
import base64,io,json
O=(70,44,36,255)
def new():
    im=Image.new('RGBA',(32,32),(0,0,0,0));return im,ImageDraw.Draw(im)
def ol_ell(d,b,fill,o=O):
    d.ellipse(b,fill=o);x0,y0,x1,y1=b;d.ellipse((x0+1,y0+1,x1-1,y1-1),fill=fill)
def ol_rect(d,b,fill,o=O):
    d.rectangle(b,fill=o);x0,y0,x1,y1=b;d.rectangle((x0+1,y0+1,x1-1,y1-1),fill=fill)
I={}
def gat():
    im,d=new();ol_ell(d,(2,18,29,27),(40,36,48,255));ol_rect(d,(9,4,22,20),(52,48,62,255));ol_ell(d,(9,2,22,8),(70,64,82,255));d.rectangle((10,16,21,18),fill=(150,80,50,255));d.rectangle((12,6,14,14),fill=(90,84,104,255));return im
def glasses():
    im,d=new();ol_ell(d,(2,10,14,22),(190,225,245,255));ol_ell(d,(17,10,29,22),(190,225,245,255));d.rectangle((14,15,17,16),fill=O);d.rectangle((0,13,2,14),fill=O);d.rectangle((29,13,31,14),fill=O);d.rectangle((5,12,7,13),fill=(255,255,255,255));d.rectangle((20,12,22,13),fill=(255,255,255,255));return im
def earmuff():
    im,d=new();d.arc((4,2,27,26),180,360,fill=O,width=3);ol_ell(d,(1,14,12,27),(244,170,190,255));ol_ell(d,(19,14,30,27),(244,170,190,255));d.rectangle((4,19,8,22),fill=(255,214,224,255));d.rectangle((22,19,26,22),fill=(255,214,224,255));return im
def earring():
    im,d=new();d.ellipse((7,3,24,22),outline=O,width=3);d.ellipse((8,4,23,21),outline=(240,196,70,255),width=1);ol_ell(d,(11,20,21,30),(220,70,80,255));d.rectangle((14,22,16,24),fill=(255,200,200,255));return im
def jipsin():
    im,d=new();ol_rect(d,(3,16,29,27),(222,190,110,255));d.polygon([(3,16),(10,6),(20,6),(22,16)],fill=O);d.polygon([(5,16),(11,8),(19,8),(20,16)],fill=(236,208,130,255));
    for x in range(6,28,3):d.line((x,18,x,25),fill=(190,150,80,255))
    d.rectangle((12,9,18,11),fill=(170,120,60,255));return im
def beoseon():
    im,d=new();d.polygon([(8,3),(20,3),(21,18),(30,24),(28,29),(8,29)],fill=O);d.polygon([(10,4),(19,4),(20,19),(28,25),(27,28),(10,28)],fill=(252,248,240,255));d.rectangle((10,4,19,7),fill=(230,220,236,255));d.line((12,12,12,24),fill=(225,218,228,255));return im
def gajuk():
    im,d=new();ol_rect(d,(7,3,18,22),(140,88,56,255));ol_rect(d,(5,18,30,28),(120,72,46,255));d.rectangle((7,26,29,28),fill=(70,44,36,255));d.rectangle((9,5,11,16),fill=(176,120,80,255));d.rectangle((8,9,17,10),fill=(90,56,40,255));return im
def durumagi():
    im,d=new();d.polygon([(10,2),(22,2),(30,10),(27,30),(5,30),(2,10)],fill=O);d.polygon([(11,3),(21,3),(28,10),(26,29),(6,29),(4,10)],fill=(62,84,150,255));d.polygon([(11,3),(16,12),(21,3)],fill=(250,246,240,255));d.rectangle((15,12,16,29),fill=(40,56,110,255));d.rectangle((13,14,18,15),fill=(240,196,70,255));return im
def chima():
    im,d=new();d.polygon([(10,4),(22,4),(30,29),(2,29)],fill=O);d.polygon([(11,5),(21,5),(28,28),(4,28)],fill=(214,72,84,255));d.rectangle((10,3,22,8),fill=(244,170,190,255));d.rectangle((10,3,22,3),fill=O)
    for x in range(8,26,4):d.line((x,10,x-2+ (x-16)//3,27),fill=(236,120,130,255))
    d.rectangle((5,25,27,27),fill=(250,214,120,255));return im
def yakgwa():
    im,d=new();ol_ell(d,(3,5,29,28),(196,120,50,255));
    for a,b in ((9,12),(18,10),(13,19),(21,19),(7,19)):d.ellipse((a,b,a+4,b+4),fill=(226,160,80,255))
    d.rectangle((14,13,17,16),fill=(150,84,36,255));return im
def sikhye():
    im,d=new();ol_rect(d,(4,12,28,28),(246,232,200,255));d.rectangle((3,10,29,13),fill=O);d.rectangle((5,11,27,12),fill=(250,240,214,255))
    for x,y in ((9,18),(15,20),(21,17),(12,24),(19,24),(24,22)):d.rectangle((x,y,x+1,y+1),fill=(255,255,255,255))
    d.rectangle((9,3,11,10),fill=(190,130,80,255));return im
def nametag():
    im,d=new();ol_rect(d,(4,9,28,28),(210,160,96,255));d.rectangle((9,12,23,24),fill=(252,246,226,255));d.line((11,16,21,16),fill=(110,70,50,255),width=2);d.line((11,20,19,20),fill=(110,70,50,255),width=2)
    d.arc((9,0,23,12),180,360,fill=O,width=2);d.rectangle((14,8,18,10),fill=(240,196,70,255));return im
def hunjang():
    im,d=new();d.polygon([(8,2),(16,12),(12,16),(4,6)],fill=(214,72,84,255));d.polygon([(24,2),(16,12),(20,16),(28,6)],fill=(62,84,150,255));d.line((8,2,16,12),fill=O);d.line((24,2,16,12),fill=O)
    ol_ell(d,(6,12,26,30),(240,196,70,255));d.polygon([(16,15),(18,20),(23,20),(19,23),(21,27),(16,24),(11,27),(13,23),(9,20),(14,20)],fill=(214,72,84,255));return im
def medal():
    im,d=new();d.polygon([(8,2),(16,14),(10,16),(5,5)],fill=(62,150,120,255));d.polygon([(24,2),(16,14),(22,16),(27,5)],fill=(244,244,236,255));d.line((8,2,16,14),fill=O);d.line((24,2,16,14),fill=O)
    ol_ell(d,(5,13,27,31),(250,214,96,255));ol_ell(d,(9,17,23,27),(240,180,50,255));d.rectangle((14,19,17,25),fill=(255,236,150,255));return im

def gogu():
    im,d=new();d.polygon([(3,22),(10,10),(24,5),(29,10),(22,24),(9,28)],fill=O);d.polygon([(5,22),(11,12),(23,7),(27,10),(21,22),(10,26)],fill=(150,76,60,255));d.polygon([(12,13),(23,9),(25,11),(20,19),(12,21)],fill=(250,190,60,255));d.line((9,22,17,12),fill=(190,110,80,255));return im
def hotteok():
    im,d=new();ol_ell(d,(3,6,29,28),(214,150,70,255));d.ellipse((7,10,25,24),fill=(232,176,90,255))
    for a,b in ((10,13),(17,12),(14,19),(20,18)):d.rectangle((a,b,a+2,b+1),fill=(160,96,40,255))
    d.rectangle((13,5,19,7),fill=(250,240,220,255));return im
def gotgam():
    im,d=new();d.line((16,2,16,26),fill=(150,100,60,255),width=2)
    for k in range(4):
        y=4+k*6;ol_ell(d,(8,y,24,y+7),(224,140,60,255));d.rectangle((14,y,18,y+1),fill=(90,130,70,255))
    d.line((6,28,26,28),fill=O);return im
def gunbam():
    im,d=new();ol_ell(d,(5,8,20,26),(140,84,50,255));ol_ell(d,(14,6,28,24),(180,110,64,255));d.polygon([(10,12),(16,12),(14,20),(8,20)],fill=(250,214,120,255));d.rectangle((17,10,24,12),fill=(120,70,40,255));return im
def gaori():
    im,d=new();d.polygon([(16,2),(30,14),(24,24),(16,18),(8,24),(2,14)],fill=O);d.polygon([(16,4),(28,14),(23,22),(16,17),(9,22),(4,14)],fill=(92,150,214,255));d.polygon([(16,4),(16,17),(9,22),(4,14)],fill=(240,240,246,255));d.line((16,18,16,31),fill=(214,72,84,255),width=2);return im
def rainbow():
    im,d=new();d.polygon([(16,1),(30,16),(16,31),(2,16)],fill=O);d.polygon([(16,3),(28,16),(16,29),(4,16)],fill=(214,72,84,255))
    d.polygon([(16,7),(24,16),(16,25),(8,16)],fill=(244,200,70,255));d.polygon([(16,11),(20,16),(16,21),(12,16)],fill=(96,170,120,255));d.rectangle((15,14,16,17),fill=(80,120,200,255));return im
def spool():
    im,d=new();ol_rect(d,(4,4,28,9),(190,130,80,255));ol_rect(d,(4,23,28,28),(190,130,80,255));ol_rect(d,(9,9,23,23),(240,236,224,255))
    for y in range(11,23,3):d.line((10,y,22,y),fill=(200,196,184,255))
    return im
for n,f in dict(gat=gat,glasses=glasses,earmuff=earmuff,earring=earring,jipsin=jipsin,beoseon=beoseon,gajuk=gajuk,durumagi=durumagi,chima=chima,yakgwa=yakgwa,sikhye=sikhye,nametag=nametag,hunjang=hunjang,medal=medal,gogu=gogu,hotteok=hotteok,gotgam=gotgam,gunbam=gunbam,gaori=gaori,rainbow=rainbow,spool=spool).items():
    im=f();b=io.BytesIO();im.save(b,'PNG');I[n]='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
    globals().setdefault('ims',{})[n]=im
json.dump(I,open('/home/claude/merge/new_icons.json','w'))
sheet=Image.new('RGBA',(21*100,100),(255,245,225,255))
for k,(n,im) in enumerate(ims.items()):sheet.alpha_composite(im.resize((96,96),Image.NEAREST),(k*100,0))
sheet.save('/tmp/icons.png')
