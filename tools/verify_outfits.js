#!/usr/bin/env node
/* 구운 옷 그림이 지금 게임(실행 중 계산) 결과와 픽셀까지 같은지 비교
   쓰는 법: node tools/verify_outfits.js <비교할 기준 index.html 이 있는 폴더(예: 메인 빌드)> [동물...]
   기준 폴더가 없으면 같은 index.html 의 ?nobake(실행 중 계산)와 비교 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { ANI, serve, openVillage, pageCollect, pageHashFn } = require('./outfit_probe');
const ROOT = path.resolve(__dirname, '..');

function pageDigest() {
  return (async () => {
    const r = await window.__collect(); const H = {};
    for (const k in r.R) H[k] = window.__pxh(r.R[k]);
    /* 몸 바꾸기: 하나씩 + 겹쳐 입기 전부 */
    const G = { b: [], h: [], r: [], f: [] }; for (const k in r.BD) G[k[0]].push(k.slice(2));
    for (const b of [null, ...G.b]) for (const h of [null, ...G.h]) for (const q of [null, ...G.r]) for (const f of [null, ...G.f]) {
      if (!b && !h && !q && !f) continue; let x = r.ch; if (b) x = window.__bodyFor(x, b, r.an); if (h) x = window.__headHide(x, h, r.an); if (q) x = window.__hairHide(x, q, r.an); if (f) x = window.__faceHide(x, f, r.an);
      H['body:' + [b, h, q, f].join(',')] = window.__pxh(x.i) + '/' + window.__pxh(x.w);
    }
    return H;
  })();
}
async function digest(b, base, an, query, needPack) {
  const p = await openVillage(b, base, { animal: an, query });
  if (needPack) await p.waitForFunction(a => window.__BK && window.__BK.st(a) === 2, an, { timeout: 60000 });
  await p.evaluate(`window.__collect=${pageCollect.toString()};(${pageHashFn.toString()})()`);
  const H = await p.evaluate(pageDigest); const st = needPack ? await p.evaluate(a => window.__BK.st(a), an) : 0;
  const errs = p.errs.filter(e => !/Failed to load resource/.test(e)); await p.ctx.close(); return { H, st, errs };
}
(async () => {
  const ref = process.argv[2] && fs.existsSync(path.join(process.argv[2], 'index.html')) ? path.resolve(process.argv[2]) : null;
  const list = process.argv.slice(ref ? 3 : 2).filter(a => ANI.includes(a)); const L = list.length ? list : ANI;
  const s1 = await serve(ROOT), b1 = 'http://127.0.0.1:' + s1.address().port + '/';
  const s2 = ref ? await serve(ref) : null, b2 = ref ? 'http://127.0.0.1:' + s2.address().port + '/' : b1;
  const br = await chromium.launch(); let tot = 0, bad = 0; const rows = [];
  for (const an of L) {
    const A = await digest(br, b2, an, ref ? '' : '?nobake', false), B = await digest(br, b1, an, '', true);
    const ks = new Set([...Object.keys(A.H), ...Object.keys(B.H)]); let n = 0, d = 0; const ex = [];
    for (const k of ks) { n++; if (A.H[k] !== B.H[k]) { d++; if (ex.length < 5) ex.push(k); } }
    tot += n; bad += d; rows.push({ an, n, d, pack: B.st === 2 ? '받음' : '못 받음', errs: A.errs.length + B.errs.length });
    console.log(`${an}: ${n}개 중 다름 ${d}${ex.length ? ' 예: ' + ex.join(', ') : ''} | 묶음 ${B.st === 2 ? '받음' : '못받음'} | 콘솔에러 ${A.errs.length + B.errs.length}${A.errs.concat(B.errs).length ? ' ' + A.errs.concat(B.errs).slice(0, 2).join(' / ') : ''}`);
  }
  console.log(`합계 ${tot}개 중 다름 ${bad}`);
  fs.writeFileSync(process.env.VERIFY_OUT || '/dev/null', JSON.stringify(rows));
  await br.close(); s1.close(); s2 && s2.close(); process.exit(bad ? 1 : 0);
})();
