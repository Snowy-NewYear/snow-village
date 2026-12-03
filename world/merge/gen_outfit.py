import json,base64,io,os
from PIL import Image
O='/tmp/za/o';N='/tmp/za/n';H='/tmp/za/h'
d=json.load(open(O+'/items.json'));names=d['names']
def b64(path,opt=True):
    im=Image.open(path).convert('RGBA');f=io.BytesIO();im.save(f,'PNG',optimize=True);return 'data:image/png;base64,'+base64.b64encode(f.getvalue()).decode()
CW={'ivory':'아이보리','cream':'크림','black':'검정','lavender':'연보라','navy':'남색','pink':'분홍','purple':'보라','white':'흰색','blue':'파랑','gold':'금빛','teal':'청록','red':'빨강','mint':'민트','wine':'와인','indigo':'쪽빛','beige':'베이지'}
TN={'jeogori':'저고리','nubi':'누비 저고리','baeja':'배자','durumagi':'두루마기'}
TP={'jeogori':160,'nubi':200,'baeja':220,'durumagi':260}
SLOTN={'bottom':'하의','top':'상의','head':'머리','band':'머리띠','ear':'귀','back':'등','neck':'목','waist':'허리','hand':'손'}
BASEP={'bottom':120,'head':150,'band':90,'ear':100,'back':100,'neck':110,'waist':140,'hand':130}
items=[]
for sl,lst in d['items'].items():
    for it in lst:
        if sl=='top':
            t,c=it.split(':');c1,c2=c.split('_');fid=f'top_{t}_{c}';nm=f'{TN[t]} ({CW[c1]}·{CW[c2]})';pr=TP[t];desc=f'{CW[c1]} 바탕에 {CW[c2]} 포인트가 들어간 {TN[t]}.'
        elif sl=='bottom':
            fid=f'bottom_{it}';nm=f'바지 ({CW[it]})';pr=BASEP['bottom'];desc=f'{CW[it]}빛 바지.'
        else:
            fid=f'{sl}_{it}';nm=names[it];pr=BASEP[sl]+(60 if it in('gat','ikseon','gachae','yeoja_gachae','jeonmo','pouch') else 0);desc=f'{SLOTN[sl]}에 하는 {nm}.'
        if not os.path.exists(f'{O}/layers/rabbit/{fid}.png'):print('missing',fid);continue
        items.append(dict(id=fid,slot=sl,nm=nm,price=pr,d=desc))
ICON={};LAYER={}
for it in items:
    ICON[it['id']]=b64(f"{O}/icons/{it['id']}.png");LAYER[it['id']]=b64(f"{O}/layers/rabbit/{it['id']}.png")
NT={}
nj=json.load(open(N+'/nametags.json'));hj=json.load(open(H+'/nametags_hanok.json'))
for k,v in nj['tags'].items():
    NT['nt_'+k]=dict(nm=v['name']+' 이름표',img=b64(f'{N}/frames/{k}.png'),size=v['size'],box=v['textBox'],anchor=v['anchor'],color=nj.get('textColor','#4a3040'),fl=2)
for k,v in hj['tags'].items():
    NT['nt_'+k]=dict(nm=v['name']+' 이름표',img=b64(f'{H}/frames/{k}.png'),size=v['size'],box=v['textBox'],anchor=v['anchor'],color=v.get('textColor','#4a3040'),fl=4)
js="const OW_ITEMS=%s,OW_ICON=%s,OW_LAYER=%s,NT_DATA=%s;\n"%(json.dumps(items,ensure_ascii=False),json.dumps(ICON),json.dumps(LAYER),json.dumps(NT,ensure_ascii=False))
open('/home/claude/merge/outfit_data.js','w').write(js);print(len(items),len(NT),len(js))
