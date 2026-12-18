#!/usr/bin/env node
/* 옷 그림 미리 굽기: 지금 index.html(굽기 끈 상태 ?nobake)을 헤드리스 브라우저로 돌려
   12동물 × 모든 옷 결과를 outfit/<동물>.json(위치표) + outfit/<동물>.<지문>.png(묶음 그림)로 저장.
   쓰는 법: node tools/bake_outfits.js [동물...]   (build.sh 가 옷 코드가 바뀌었을 때 자동 실행)
   필요: Playwright(require('playwright')) + Chromium */
const fs = require('fs'), path = require('path');
const { ANI, serve, openVillage, pageCollect } = require('./outfit_probe');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'outfit');
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.error('Playwright 없음'); process.exit(2); }

/* 페이지 안: 모은 결과를 칸별로 잘라 한 장에 묶음 */
function pagePack(arg) {
  return (async () => {
    const { an, ch, R, BD } = await window.__collect();
    const SKIP = /^(complete|naturalWidth|naturalHeight|width|height|src|__src|__pal|__ld|__bdy|__bk|__bkh|__tok)$/;
    const props = c => { const o = {}; for (const k of Object.keys(c)) { if (SKIP.test(k) || /^__sh/.test(k)) continue; const v = c[k]; if (typeof v === 'function' || v == null) continue; if (typeof v === 'object') { if (ArrayBuffer.isView(v) || v instanceof HTMLElement || v instanceof WeakMap || v instanceof Map || v instanceof Image) continue; try { const s = JSON.stringify(v); if (s.length > 200000) continue; o[k] = JSON.parse(s); } catch (e) { continue; } } else o[k] = v; } return Object.keys(o).length ? o : 0; };
    const data = im => { const w = im.naturalWidth || im.width, h = im.naturalHeight || im.height; const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(im, 0, 0); return { w, h, d: q.getImageData(0, 0, w, h) }; };
    const hsh = (w, h, d) => { let a = 2166136261 >>> 0, b = 5381; for (let i = 0; i < d.length; i++) { a = Math.imul(a ^ d[i], 16777619) >>> 0; b = (Math.imul(b, 33) + d[i]) >>> 0; } return w + 'x' + h + ':' + a.toString(36) + b.toString(36); };
    const IM = [], BYH = {}, PIECES = [];
    /* 그림 등록: 픽셀이 같으면 한 번만(속성이 다르면 따로) */
    const add = (im, pr) => {
      const { w, h, d } = data(im), H = hsh(w, h, d.data), pk = H + '|' + JSON.stringify(pr || 0);
      if (BYH[pk] != null) return BYH[pk];
      const ix = IM.length, gw = 32, gh = h % 44 === 0 ? 44 : 32, cells = [];
      for (let cy = 0; cy < h; cy += gh) for (let cx = 0; cx < w; cx += gw) {
        let l = 99, r = -1, t = 99, b = -1; const W2 = Math.min(gw, w - cx), H2 = Math.min(gh, h - cy);
        for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) if (d.data[((cy + y) * w + cx + x) * 4 + 3]) { if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y; }
        if (r < 0) continue; const pc = { ix, dx: cx + l, dy: cy + t, w: r - l + 1, h: b - t + 1, d, W: w }; cells.push(pc); PIECES.push(pc);
      }
      IM.push({ w, h, pr: pr || 0, cells, H }); BYH[pk] = ix; return ix;
    };
    const K = {};
    for (const k in R) { const c = R[k]; const key = k.startsWith('S#') ? null : k; if (key) K[key] = add(c, props(c)); }
    /* __stab: 원본 그림 지문으로 찾음(S|<지문>) */
    for (const k in R) if (k.startsWith('S#')) { const src = R[k.slice(2)]; if (!src) continue; const sx = K[k.slice(2)]; K['S|' + IM[sx].H] = add(R[k], props(R[k])); }
    /* 몸 바꾸기: 기본 몸과 다른 자리만 — P(그 자리 결과 그림) + E(지울 자리 표시) */
    const delta = (raw, res) => {
      const A = data(raw), B = data(res), w = A.w, h = A.h; const P = new ImageData(w, h), E = new ImageData(w, h);
      for (let i = 0; i < A.d.data.length; i += 4) { const a = A.d.data, b = B.d.data; if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) { E.data[i] = E.data[i + 1] = E.data[i + 2] = 255; E.data[i + 3] = 255; P.data[i] = b[i]; P.data[i + 1] = b[i + 1]; P.data[i + 2] = b[i + 2]; P.data[i + 3] = b[i + 3]; } }
      const cv = id => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(id, 0, 0); return c; };
      return [cv(P), cv(E)];
    };
    const BDX = {}, DC = {};
    for (const k in BD) { const [pi, ei] = delta(ch.i, BD[k].i), [pw, ew] = delta(ch.w, BD[k].w); DC[k] = [pi, ei, pw, ew]; BDX[k] = [add(pi, 0), add(ei, 0), add(pw, 0), add(ew, 0)]; }
    /* 겹쳐 입기(탈→모자→머리카락→볼터치): 차이를 순서대로 덧그린 것이 실제 계산과 다르면 그 조합은 통째로 저장 */
    const compose = (raw, ks, j) => { const c = document.createElement('canvas'); c.width = raw.naturalWidth || raw.width; c.height = raw.naturalHeight || raw.height; const q = c.getContext('2d'); q.drawImage(raw, 0, 0); for (const k of ks) { q.globalCompositeOperation = 'destination-out'; q.drawImage(DC[k][j + 1], 0, 0); q.globalCompositeOperation = 'source-over'; q.drawImage(DC[k][j], 0, 0); } return c; };
    const G = { b: [], h: [], r: [], f: [] }; for (const k in BD) G[k[0]].push(k.slice(2));
    const CB = {}; let combos = 0, bad = 0;
    for (const b of [null, ...G.b]) for (const h of [null, ...G.h]) for (const r of [null, ...G.r]) for (const f of [null, ...G.f]) {
      const ks = []; if (b) ks.push('b|' + b); if (h) ks.push('h|' + h); if (r) ks.push('r|' + r); if (f) ks.push('f|' + f); if (ks.length < 2) continue;
      combos++;
      let x = ch; if (b) x = window.__bodyFor(x, b, an); if (h) x = window.__headHide(x, h, an); if (r) x = window.__hairHide(x, r, an); if (f) x = window.__faceHide(x, f, an);
      const ci = compose(ch.i, ks, 0), cw = compose(ch.w, ks, 2);
      if (hsh(...Object.values(data(ci)).slice(0, 2), data(ci).d.data) !== hsh(...Object.values(data(x.i)).slice(0, 2), data(x.i).d.data) || hsh(...Object.values(data(cw)).slice(0, 2), data(cw).d.data) !== hsh(...Object.values(data(x.w)).slice(0, 2), data(x.w).d.data)) { bad++; CB[ks.join('~')] = [add(x.i, 0), add(x.w, 0)]; }
    }
    /* 묶음 한 장: 높이순 선반 쌓기, 조각 사이 1칸 */
    const AW = 1024; PIECES.sort((a, b) => b.h - a.h || b.w - a.w); let X = 0, Y = 0, RH = 0;
    for (const p of PIECES) { if (X + p.w > AW) { X = 0; Y += RH + 1; RH = 0; } p.ax = X; p.ay = Y; X += p.w + 1; RH = Math.max(RH, p.h); }
    const AH = Y + RH; const A = document.createElement('canvas'); A.width = AW; A.height = Math.max(1, AH); const q = A.getContext('2d');
    for (const p of PIECES) q.putImageData(p.d, p.ax - p.dx, p.ay - p.dy, p.dx, p.dy, p.w, p.h);
    const im = IM.map(e => [e.w, e.h, e.pr, e.cells.flatMap(c => [c.dx, c.dy, c.w, c.h, c.ax, c.ay]), e.H]);
    /* aniRef(가게 랭킹 등에서 쓰는 몸)가 기본 몸과 픽셀이 같으면 그 몸에도 굽기 씀 */
    let ref = 0; try { const a = window.__aniRef(an); if (a) { const h1 = x => { const z = data(x); return hsh(z.w, z.h, z.d.data); }; ref = h1(a.i) === h1(ch.i) && h1(a.w) === h1(ch.w) ? 1 : 0; } } catch (e) { }
    const png = A.toDataURL('image/png').split(',')[1];
    return { an, h: window.__BK && window.__BK.hash, json: { v: 1, an, im, k: K, bd: BDX, cb: CB, ref }, png, stat: { keys: Object.keys(K).length, imgs: IM.length, pieces: PIECES.length, W: AW, H: AH, bodies: Object.keys(BD).length, combos, bad } };
  })();
}

(async () => {
  const want = process.argv.slice(2).filter(a => ANI.includes(a)); const list = want.length ? want : ANI;
  fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(ROOT); const base = 'http://127.0.0.1:' + srv.address().port + '/';
  const b = await chromium.launch(); let fail = 0;
  for (const an of list) {
    const t0 = Date.now();
    try {
      const p = await openVillage(b, base, { animal: an, query: '?nobake' });
      await p.evaluate(`window.__collect=${pageCollect.toString()}`);
      const r = await p.evaluate(pagePack);
      if (!r.h || r.h[0] === '@') throw new Error('index.html 에 굽기 지문이 없음(./build.sh 로 다시 만들 것)');
      const name = an + '.' + r.h + '.png';
      for (const f of fs.readdirSync(OUT)) if (f.startsWith(an + '.') && f.endsWith('.png') && f !== name) fs.unlinkSync(path.join(OUT, f));
      fs.writeFileSync(path.join(OUT, name), Buffer.from(r.png, 'base64'));
      fs.writeFileSync(path.join(OUT, an + '.json'), JSON.stringify({ ...r.json, h: r.h, png: name }));
      const errs = p.errs.filter(e => !/Failed to load resource/.test(e));
      console.log(`${an}: 그림 ${r.stat.imgs}개(키 ${r.stat.keys}) 몸바꾸기 ${r.stat.bodies} 겹침 ${r.stat.combos}중 통째저장 ${r.stat.bad} 묶음 ${r.stat.W}x${r.stat.H} ${(Buffer.byteLength(r.png, 'base64') / 1024) | 0}KB ${((Date.now() - t0) / 1000).toFixed(1)}s` + (errs.length ? ' 에러:' + errs.slice(0, 3).join(' / ') : ''));
      await p.ctx.close();
    } catch (e) { fail++; console.error(an + ': 실패 ' + e.message); }
  }
  await b.close(); srv.close(); process.exit(fail ? 1 : 0);
})();
