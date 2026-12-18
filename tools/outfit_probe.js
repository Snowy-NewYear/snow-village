/* 옷 굽기·확인 공용: 페이지 안에서 돌리는 함수들 + 작은 정적 서버 + 페이지 열기
   (bake_outfits.js 가 굽고, verify_outfits.js 가 지금 게임 결과와 픽셀 비교할 때 같이 씀) */
const http = require('http'), fs = require('fs'), path = require('path');
const ANI = ['mouse', 'cow', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'sheep', 'monkey', 'chicken', 'dog', 'pig'];

function serve(root, port = 0) {
  const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg', '.css': 'text/css', '.webmanifest': 'application/json' };
  const s = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(root)) { r.writeHead(403); r.end(); return; }
    fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
  });
  return new Promise(ok => s.listen(port, '127.0.0.1', () => ok(s)));
}

/* 마을까지 바로 들어간 페이지(바깥 서버는 막음). wear: 입힐 옷, cpu: CPU 느리게 배수 */
async function openVillage(browser, base, { animal = 'rabbit', wear = null, query = '', cpu = 0, vp = [940, 640], extra = {}, wait = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] } });
  await ctx.route('**/*', r => { const u = r.request().url(); return u.startsWith(base) || /^(data|blob):/.test(u) ? r.continue() : r.fulfill({ status: 204, body: '' }); });
  const init = { sv_char: JSON.stringify({ animal, job: 'farmer' }), nick: 'tester', sv_tut: '1', sv_auth: JSON.stringify({ mode: 'guest' }), ...extra };
  if (wear) init.sv_wear2 = JSON.stringify(wear);
  await ctx.addInitScript(i => { if (!sessionStorage.getItem('__init')) { sessionStorage.setItem('__init', '1'); sessionStorage.setItem('sv_after_cloud', '1'); for (const k in i) localStorage.setItem(k, i[k]); } }, init);
  const p = await ctx.newPage(); p.errs = [];
  p.on('pageerror', e => p.errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error') p.errs.push(m.text()); });
  if (cpu) { const s = await ctx.newCDPSession(p); await s.send('Emulation.setCPUThrottlingRate', { rate: cpu }); }
  p.ctx = ctx; p.tNav = Date.now();
  await p.goto(base + 'index.html' + query);
  if (wait) await p.waitForFunction('window.__rdy&&!window.__introOn&&window.__wlNeed&&typeof WL!=="undefined"', null, { timeout: 120000 });
  return p;
}

/* ---- 페이지 안: 이 동물(= 지금 내 동물)의 모든 옷 결과를 모음 ----
   돌려주는 것: R = { key: canvas }, BD = { 몸바꾸기키: {i,w} }, ch(기본 몸), 슬롯표
   key: M|id(내 캐릭터 WL) T|/B|/F|/H|id(다른 친구 그리기와 같은 호출) S#<원본키>(__stab) */
function pageCollect() {
  return (async () => {
    const an = (window.svChar && window.svChar().animal) || 'rabbit';
    const ch = (window.__ME_CH && window.__ME_CH.__raw) || window.__ME_CH;
    const slotOf = {}; (window.__CAT || []).forEach(c => { if (c && c.wid && c.eq && WL[c.wid] && !slotOf[c.wid]) slotOf[c.wid] = c.eq; });
    const ids = Object.keys(WL);
    for (const id of ids) if (!slotOf[id]) { const p = id.split('_')[0]; slotOf[id] = p === 'hood' ? 'head' : p === 'skirt' ? 'bottom' : p; }
    const done = () => ids.every(k => { const s = WL[k]; return s && s.complete !== false && (s.naturalWidth || s.width); });
    for (let t = 0; t < 200 && !done(); t++) await new Promise(r => setTimeout(r, 50));
    /* 모든 옷을 "화면에 나온 옷"으로 등록 → fix 가 전부 내 동물 몸에 맞춤 */
    for (const id of ids) window.__wlNeed(id);
    for (let t = 0; t < 6; t++) { window.__wlFix(); await new Promise(r => setTimeout(r, 120)); }
    const R = {}, ORD = [];
    const put = (k, v) => { if (v && (v.naturalWidth || v.width) && v.complete !== false) { R[k] = v; ORD.push(k); } };
    const STSL = /^(head|band|hair|face|ear|back|neck|waist|hand)$/;
    for (const id of ids) {
      const sl = slotOf[id]; put('M|' + id, WL[id]);
      if (sl === 'top') put('T|' + id, window.__topFor(id, an, ch));
      else if (sl === 'bottom') put('B|' + id, window.__botFor(id, an, ch));
      else if (sl === 'feet') put('F|' + id, window.__shoeFor(id, ch, an));
      else if (/^(head|band|face|hair|waist|hand)$/.test(sl)) put('H|' + id, window.__headFor(id, an, ch));
      if (STSL.test(sl)) {
        for (const k of ['M|' + id, 'H|' + id]) if (R[k]) put('S#' + k, window.__stab(R[k], ch, sl, an));
      }
    }
    /* 몸 그림 바꾸기(인형탈 몸 지우기·닭 벼슬 가리기·머리카락·볼터치) — 기본 몸에 하나씩 */
    const BD = {};
    const suits = [...new Set(ids.filter(i => /^top_[a-z]+suit$/.test(i)).concat(Object.values(ids.reduce((o, i) => { const h = window.__hoodSuit && window.__hoodSuit(i); if (h) o[i] = h; return o; }, {}))))];
    for (const s of suits) { const r = window.__bodyFor(ch, s, an); if (r && r !== ch && r.i !== ch.i) BD['b|' + s] = r; }
    for (const id of ids) {
      const sl = slotOf[id]; let r;
      if (sl === 'head') { r = window.__headHide(ch, id, an); if (r !== ch) BD['h|' + id] = r; }
      if (sl === 'hair') { r = window.__hairHide(ch, id, an); if (r !== ch) BD['r|' + id] = r; }
      if (sl === 'face') { r = window.__faceHide(ch, id, an); if (r !== ch) BD['f|' + id] = r; }
    }
    return { an, ch, R, ORD, BD, slotOf, suits };
  })();
}

/* 페이지 안: 그림 → 픽셀 지문(같은지 비교용) */
function pageHashFn() {
  window.__pxh = im => { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0); const d = q.getImageData(0, 0, w, h).data; let a = 2166136261 >>> 0, b = 5381; for (let i = 0; i < d.length; i++) { a = Math.imul(a ^ d[i], 16777619) >>> 0; b = (Math.imul(b, 33) + d[i]) >>> 0; } return w + 'x' + h + ':' + a.toString(36) + b.toString(36); };
}

module.exports = { ANI, serve, openVillage, pageCollect, pageHashFn };
