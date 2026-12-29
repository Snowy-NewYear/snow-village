# 빌드 마지막 단계: 함께 하기(온라인) + 시작 화면 붙이기
# 사용: python3 post.py <world.html>   (제자리 수정)
# - 전체 빌드(mk_world.py) 결과든, world/base/world_base.html.gz(ph/ 폴더가 없을 때 쓰는 원본)든 똑같이 처리한다.
# - 아래 코드 패치는 소스(tpl_world.html, ui_extra.js)에도 이미 들어가 있으므로, 이미 적용돼 있으면 건너뛴다.
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
import intro_build, board_build

PATCH = [
 # 내 캐릭터 그림: 고른 동물로 (월드 / 각 구역)
 ("function sprR(x,y,dir,walk,t){const im=walk?RAB.w:RAB.i;", "function sprR(x,y,dir,walk,t){const _C=window.__ME_CH||RAB,im=walk?_C.w:_C.i;", 1),
 ("const c=CH[k],im=walk?c.w:c.i;", "const c=(k==='rabbit'&&window.__ME_CH)||CH[k],im=walk?c.w:c.i;", 0),
 # 시작 화면 동안 못 움직이게
 ("if(window.__talk||(window.__tour&&!window.__free)){dx=0;dy=0}", "if(window.__talk||window.__introOn||(window.__tour&&!window.__free)){dx=0;dy=0}", 2),
 # 다른 친구들 그리기
 ("if(!cur)E.push({sy:p.y,d:()=>sprR(p.x,p.y,p.dir,p.mv,t)});", "if(!cur)E.push({sy:p.y,d:()=>sprR(p.x,p.y,p.dir,p.mv,t)});if(window.__svDrawOthers)window.__svDrawOthers(E,t,vis);", 1),
 # 채팅 보내기
 ("PB={t:v,at:performance.now()};chIn.value=''}", "PB={t:v,at:performance.now()};chIn.value='';if(window.__svChat)window.__svChat(v)}", 1),
 # 튜토리얼은 시작 화면이 끝난 뒤
 ("if(!window.__rdy||(window.SnowHelp&&SnowHelp.isOpen)){setTimeout(boot,800);return}window.tgTour()};", "if(!window.__rdy||window.__introOn||(window.SnowHelp&&SnowHelp.isOpen)){setTimeout(boot,800);return}window.tgTour()};", 1),
 # 호패: 동물/직업
 ("  if(RAB.i.complete)c.drawImage(RAB.i,0,0,32,32,ox,oy+12*sc,32*sc,32*sc);", "  const _MI=(window.__ME_CH||RAB).i;if(_MI.complete)c.drawImage(_MI,0,0,32,32,ox,oy+12*sc,32*sc,32*sc);", 1),
 ("const rows=[['이름',NICK],['동물','토끼'],['직업','평민']];", "const _ch=window.svChar?svChar():{animal:'rabbit',job:'평민'};const rows=[['이름',NICK],['동물',window.svAnimalName?svAnimalName(_ch.animal):'토끼'],['직업',_ch.job]];", 2),
 ("   <b>동물</b><span>토끼</span><b>직업</b><span>평민</span><b>칭호</b>",
  "   <b>동물</b><select id=\"pfa\" ${sel}>${(window.SV_CHAR_DATA?SV_CHAR_DATA.ANIMALS:[['rabbit','토끼','🐰']]).map(a=>`<option value=\"${a[0]}\" ${a[0]===(window.svChar?svChar().animal:'rabbit')?'selected':''}>${a[2]} ${a[1]}</option>`).join('')}</select><b>직업</b><select id=\"pfj\" ${sel}>${(window.SV_CHAR_DATA?SV_CHAR_DATA.JOBS:[['평민','🙂']]).map(j=>`<option value=\"${j[0]}\" ${j[0]===(window.svChar?svChar().job:'')?'selected':''}>${j[1]} ${j[0]}</option>`).join('')}</select><b>칭호</b>", 2),
 ("const n=$('#pfn').value.trim().slice(0,8);if(n){NICK=n;try{localStorage.setItem('nick',NICK)}catch(_){}}\n",
  "const n=$('#pfn').value.trim().slice(0,8);if(n){NICK=n;try{localStorage.setItem('nick',NICK)}catch(_){}}if($('#pfa')){LS('sv_char',Object.assign({},LS('sv_char')||{},{animal:$('#pfa').value,job:$('#pfj').value}));if(window.__svApplyChar)window.__svApplyChar()}\n", 2),
 ("['pfn','pfs'].forEach(i=>{const e=$('#'+i);e.oninput=e.onchange=upd});", "['pfn','pfs','pfa','pfj'].forEach(i=>{const e=$('#'+i);if(e)e.oninput=e.onchange=upd});", 2),
]

def emo_px():
    """emoji/*.png(32×32, 불투명 색만) → {id:{pal:{글자:'#rrggbb'},rows:[...]}} JSON"""
    import json
    from PIL import Image
    CH = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    out = {}
    for n in ['wave', 'party', 'heart', 'laugh', 'wow', 'thumbs-up', 'pleading', 'please', 'angry']:
        im = Image.open(f'{H}/emoji/{n}.png').convert('RGBA'); w, h = im.size
        pal, rows = {}, []
        for y in range(h):
            r = ''
            for x in range(w):
                c = im.getpixel((x, y))
                if c[3] < 128: r += '.'; continue
                hx = '#%02x%02x%02x' % c[:3]
                if hx not in pal: pal[hx] = CH[len(pal)]
                r += pal[hx]
            rows.append(r)
        out[n] = {'pal': {v: k for k, v in pal.items()}, 'rows': rows}
    return json.dumps(out, separators=(',', ':'))


def wq_src():
    """wish_quest.js + 할매 픽셀 지도 + 부엌 장면 코드 + 따뜻한 음악(data:audio, 이미지 개수엔 안 셈)"""
    import json, base64
    from PIL import Image
    def pmap(f):
        im = Image.open(f'{H}/{f}').convert('RGBA'); w, h = im.size; pal = []; rows = []
        ab = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
        for y in range(h):
            r = ''
            for x in range(w):
                c = im.getpixel((x, y))
                if c[3] < 128: r += '.'; continue
                hx = '#%02x%02x%02x' % c[:3]
                if hx not in pal: pal.append(hx)
                r += ab[pal.index(hx)]
            rows.append(r)
        assert len(pal) <= len(ab), f
        return json.dumps({'p': pal, 'r': rows}, separators=(',', ':'))
    s = open(f'{H}/wish_quest.js', encoding='utf-8').read()
    s = s.replace('"@WQ_GM@"', pmap('wq_gm.png')).replace('"@WQ_GMH@"', pmap('wq_gmh.png'))
    s = s.replace('/*@ANIM@*/', open(f'{H}/wq_anim.js', encoding='utf-8').read())
    s = s.replace('@WQ_BGM@', 'data:audio/mpeg;base64,' + base64.b64encode(open(f'{H}/wq_warm.mp3', 'rb').read()).decode())
    return s

def gp_src():
    """훈장님 화보집: gp_book.js + 완성된 화보 6쪽+다음 호 예고(world/gp/pg0~6.jpg, 6은 다 모으면 맨 끝에 덤으로 보임)을 JPEG 한 장(2열)으로 묶어 넣음.
    각 쪽의 원래 비율을 지키고, 자리(x,y,w,h)는 @GP_RECTS@ 에 넣음"""
    import io, base64, json
    from PIL import Image
    W = 640; ims = [Image.open(f'{H}/../gp/pg{i}.jpg').convert('RGB') for i in range(7)]
    ims = [im.resize((W, round(im.height * W / im.width)), Image.LANCZOS) for im in ims]
    rects = []; y = 0
    for r in range(0, len(ims), 2):
        row = ims[r:r + 2]; rects += [[W * j, y, W, im.height] for j, im in enumerate(row)]; y += max(im.height for im in row)
    out = Image.new('RGB', (W * 2, y), 'white')
    for im, (x, yy, w, h) in zip(ims, rects): out.paste(im, (x, yy))
    b = io.BytesIO(); out.save(b, 'JPEG', quality=78, optimize=True)
    s = open(f'{H}/gp_book.js', encoding='utf-8').read()
    return s.replace('@GP_RECTS@', json.dumps({'w': W * 2, 'h': y, 'r': rects})).replace('@GP_SHEET@', 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode())

def main(path):
    t = open(path, encoding='utf-8').read()
    for old, new, n in PATCH:
        if new in t and old not in t: continue
        c = t.count(old)
        if c == 0 and n == 2: continue   # 선택 패치(예전 호패 화면용): 새 호패 화면엔 없음
        assert c and (n in (0, 2) or c == n), ('패치 위치를 못 찾음', old[:70], c)
        t = t.replace(old, new)
    if 'window.__svDrawOthers=function' not in t:   # 원본(base)에는 online.js 가 없음 → 호패 스크립트 뒤에 붙임
        k = t.index("window.profileUI=function(){"); k = t.index('</script>', k) + len('</script>')
        t = t[:k] + '<script type="text/x-boot">' + open(f'{H}/online.js', encoding='utf-8').read() + '</script>' + t[k:]
    # 소원 할매 심부름(까치·할매·강아지 쪽지): online.js 뒤에 붙임
    if 'window.__WQ_VER' not in t:
        k = t.index('window.__svDrawOthers=function'); k = t.index('</script>', k) + len('</script>')
        t = t[:k] + '<script type="text/x-boot">' + wq_src() + '</script>' + t[k:]
    # 훈장님 화보집: 소원 할매 심부름 뒤에
    if 'window.__GPB_VER' not in t:
        k = t.index('window.__WQ_VER'); k = t.index('</script>', k) + len('</script>')
        t = t[:k] + '<script type="text/x-boot">' + gp_src() + '</script>' + t[k:]
    # 미니게임에 지금 내 모습(동물+입은 옷) 넘겨주기: 월드 스크립트들 맨 뒤(그리는 함수들이 다 준비된 뒤 실행)
    if 'window.__gameLook=' not in t:
        k = t.index('<script>(function(){var run=function(){')
        t = t[:k] + '<script type="text/x-boot">' + open(f'{H}/game_look.js', encoding='utf-8').read() + '</script>' + t[k:]
    # 메인맵 이모지 말풍선: online.js(__svDrawOthers) 뒤. 그림은 emoji/*.png를 색 목록+글자 줄로 바꿔 넣음(새 임베드 이미지 없음)
    if 'window.__svEmo=' not in t:
        k = t.index('<script>(function(){var run=function(){')
        t = t[:k] + '<script type="text/x-boot">' + open(f'{H}/emote.js', encoding='utf-8').read().replace('@EMOPX@', emo_px()) + '</script>' + t[k:]
    if 'id="svi-css"' not in t: t = intro_build.inject(t)
    # 게시판(애완동물 자랑·건의함): 시작 화면보다 먼저 떠야 해서 body 맨 앞에
    if 'window.SVBoard=' not in t: t = board_build.inject(t)
    # 주소 뒤에 ?reset 을 붙이면 이 게임 기록(sv_*·nick·zbon)만 지우고 처음부터 (다른 사이트 기록은 그대로)
    if 'id="sv-reset"' not in t:
        RS = ('<script id="sv-reset">(function(){try{var q=new URLSearchParams(location.search);if(!q.has("reset"))return;'
              'Object.keys(localStorage).forEach(function(k){if(k.indexOf("sv_")===0||k==="nick"||k==="zbon")localStorage.removeItem(k)});'
              'q.delete("reset");var s=q.toString();history.replaceState(null,"",location.pathname+(s?"?"+s:"")+location.hash)}catch(e){}})();</script>')
        i = t.index('<head>') + len('<head>'); t = t[:i] + RS + t[i:]
    # 옷 그림 미리 굽기(꺼내 쓰기): 맨 앞(head)에 — 내 동물 묶음을 일찍 받기 시작. 지문(BAKE_HASH)은 build.sh가 줌
    if 'id="sv-bake"' not in t:
        bk = open(f'{H}/outfit_bake.js', encoding='utf-8').read().replace('@BAKEHASH@', os.environ.get('BAKE_HASH') or '@BAKEHASH@')
        i = t.index('<head>') + len('<head>')
        if 'id="sv-reset"' in t: i = t.index('</script>', t.index('id="sv-reset"')) + len('</script>')
        t = t[:i] + '<script id="sv-bake">' + bk + '</script>' + t[i:]
    # 빠른확인 목차(하단 📑 버튼 → 소원 심부름 장면 바로가기, 팀원 확인용)
    # → 하단 메뉴에서 빼 달라는 요청으로 넣지 않음(다시 넣으려면 아래 False를 True로)
    if 'id="wqToc"' not in t:
        i = t.rindex('</body>'); t = t[:i] + open(f'{H}/test_toc.html', encoding='utf-8').read() + t[i:]
    open(path, 'w', encoding='utf-8').write(t); print('post OK', len(t))

if __name__ == '__main__': main(sys.argv[1])
