# 시작 화면(로그인 · 로고 · 캐릭터 만들기 · 로딩)을 world.html 맨 앞에 끼워 넣기
# - 아틀라스가 다 풀리기 전에 바로 보여야 하므로 atlas_pack '뒤에' 넣는다(x-boot 로 바뀌지 않게).
# - 그림은 기존 에셋을 한 장(intro sheet)으로 묶어 data URI 1개만 추가한다.
import os, io, json, base64
from PIL import Image

H = os.path.dirname(os.path.abspath(__file__))       # .../merge
R = os.path.dirname(H)                               # .../world(hc)
ANIMALS = ['rabbit', 'tiger', 'dragon', 'horse', 'sheep', 'monkey', 'chicken', 'dog', 'pig', 'mouse', 'cow', 'snake']

def _src():
    S = {}
    for a in ANIMALS:
        S['i_' + a] = f'{R}/chars/characters/{a}/{a}_idle_sheet_128x32.png'
        S['w_' + a] = f'{R}/chars/characters/{a}/{a}_walk_sheet_128x128.png'
    S.update({
        'hall': f'{H}/hall_ref.png', 'hanok': f'{R}/jeon/o_hanok.png', 'house': f'{R}/tteok/o_house.png',
        'hut': f'{R}/lantern/o_hut.png', 'bigpine': f'{H}/bigpine_src.png', 'wishtree': f'{R}/wish/o_wishtree.png',
        'plum': f'{R}/jeon/o_plBig.png', 'cam': f'{R}/jeon/o_camTree.png', 'pine': f'{R}/tteok/o_pn0.png',
        'pine2': f'{R}/tteok/o_tp2.png', 'lamp': f'{R}/jeon/o_lamp.png', 'hang': f'{R}/tteok/o_hangL.png',
        'fly': f'{R}/lantern/o_flyA.png', 'kA': f'{R}/kite/o_kA.png', 'kB': f'{R}/kite/o_kB.png', 'kC': f'{R}/kite/o_kC.png',
        'chim': f'{R}/tteok/o_chimney.png', 'hay': f'{R}/tteok/o_hay3.png', 'jar': f'{R}/tteok/o_jar3.png',
        'kmonkey': f'{H}/dressed/k_monkey.png', 'snowman': None,
        'pine3': f'{R}/market/o_pine3.png', 'pine5': f'{R}/market/o_pine5.png', 'plumA': f'{R}/market/o_plumA.png',
        'camS': f'{R}/market/o_camellia.png', 'vd_dog': f'{H}/dressed/vd_dog.png',
        **{'bw_' + n: f'{H}/dressed/bw_{n}.png' for n in ('monkey', 'horse', 'tiger', 'cow', 'dog', 'dog_t')},
    })
    return {k: v for k, v in S.items() if v and os.path.exists(v)}

def sheet():
    S = _src(); ims = {k: Image.open(p).convert('RGBA') for k, p in S.items()}
    order = sorted(ims, key=lambda k: (-ims[k].height, -ims[k].width))
    AW = 1024; x = y = rh = 0; M = {}
    for k in order:
        w, h = ims[k].size
        if x + w > AW: x = 0; y += rh + 1; rh = 0
        M[k] = [x, y, w, h]; x += w + 1; rh = max(rh, h)
    cv = Image.new('RGBA', (AW, y + rh), (0, 0, 0, 0))
    for k, (a, b, w, h) in M.items(): cv.paste(ims[k], (a, b))
    bio = io.BytesIO(); cv.save(bio, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode(), M

def inject(t):
    uri, M = sheet()
    css = open(f'{H}/intro.css', encoding='utf-8').read()
    js = open(f'{H}/intro.js', encoding='utf-8').read()
    wf = open(f'{H}/word_filter.js', encoding='utf-8').read()  # 금지어 (닉네임 검사, 소원 공방과 같은 목록)
    # 백틱으로 감싸서 atlas_pack 정규식(따옴표)과 섞이지 않게
    blk = ('<style id="svi-css">' + css + '</style>'
           '<script src="online/config.js"></script>'
           '<script>window.__INTRO_IMG=`' + uri + '`;window.__INTRO_MAP=' + json.dumps(M) + ';</script>'
           '<script>' + wf + '</script>'
           '<script>' + js + '</script>')
    i = t.index('<body>') + len('<body>')
    print('intro sheet', len(uri) // 1024, 'KB', len(M), 'imgs')
    return t[:i] + blk + t[i:]
