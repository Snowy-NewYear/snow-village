#!/usr/bin/env node
/* 옷 그림 성능 측정(CPU 느리게): 마을 열림·15초 걷기 멈춤·가짜 유저 30명·가게 처음 열기·동물 바꾸기
   쓰는 법: node tools/perf_outfits.js <index.html 폴더> [CPU배수=4] [반복=1]  → JSON 한 줄 출력 */
const path = require('path');
const { chromium } = require('playwright');
const { ANI, serve, openVillage } = require('./outfit_probe');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..')), CPU = +(process.argv[3] || 4), REP = +(process.argv[4] || 1);
const WEAR = { top: 'top_jeogori_ivory_red', bottom: 'bottom_indigo', feet: 'feet_jipsin', head: 'head_gat', hand: 'hand_fan', waist: 'waist_norigae' };
/* 페이지 안: 프레임 간격 기록 */
const REC = () => { window.__gaps = []; let l = performance.now(); const f = t => { window.__gaps.push(t - l); l = t; window.__rec = requestAnimationFrame(f); }; window.__rec = requestAnimationFrame(f); };
const STOP = () => { cancelAnimationFrame(window.__rec); const g = window.__gaps.slice(1); return { n: g.length, stall: g.filter(x => x > 50).length, max: Math.round(Math.max(0, ...g)) }; };
async function one(b, base) {
  const p = await openVillage(b, base, { animal: 'dog', wear: WEAR, cpu: CPU, wait: false });
  await p.waitForFunction('window.__rdy', null, { timeout: 180000, polling: 50 });
  const open = Date.now() - p.tNav;
  await p.waitForFunction('!window.__introOn', null, { timeout: 180000, polling: 100 });
  const enter = Date.now() - p.tNav;
  await p.waitForTimeout(500);
  /* 15초 걷기 */
  await p.evaluate(REC); const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
  for (let i = 0; i < 6; i++) { const k = keys[i % 4]; await p.keyboard.down(k); await p.waitForTimeout(2500); await p.keyboard.up(k); }
  const walk = await p.evaluate(STOP);
  /* 가짜 유저 30명(12동물 섞어서, 옷 여러 벌) */
  await p.evaluate(REC);
  await p.evaluate(ANI => {
    const ids = Object.keys(WL), pick = (re, s = 0) => { const L = ids.filter(i => re.test(i)); return L[(s * 7 + 3) % L.length]; };
    const bc = new BroadcastChannel('sv-village'), P = window.__pPos ? window.__pPos() : { x: 300, y: 300 };
    for (let n = 0; n < 30; n++) {
      const w = { top: pick(/^top_/, n), bottom: pick(/^(bottom|skirt)_/, n), feet: pick(/^feet_/, n), head: n % 3 ? pick(/^(head|hood)_/, n) : undefined, hand: n % 2 ? pick(/^hand_/, n) : undefined, face: n % 4 === 0 ? pick(/^face_/, n) : undefined, hair: n % 5 === 0 ? pick(/^hair_/, n) : undefined };
      bc.postMessage({ k: 'hi', id: 'fake' + n, x: Math.round(P.x - 120 + (n % 6) * 45), y: Math.round(P.y - 80 + ((n / 6) | 0) * 35), d: n % 4, m: false, n: '친구' + n, a: ANI[n % 12], w, f: {} });
    }
  }, ANI);
  await p.waitForTimeout(6000); const crowd = await p.evaluate(STOP);
  const crowdShot = await p.screenshot();
  /* 가게 처음 열기(돼지 = 상의·하의 가게) */
  await p.evaluate(REC); const shopMs = await p.evaluate(() => { const t = performance.now(); window.shopUI('돼지'); return performance.now() - t; });
  await p.waitForTimeout(2500); const shop = await p.evaluate(STOP); shop.call = Math.round(shopMs);
  const shopShot = await p.screenshot();
  await p.evaluate(() => { const x = document.querySelector('#shopov .x,#shopov [data-x],.shop-x'); if (x) x.click(); else if (window.closeShop) window.closeShop(); });
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  /* 동물 바꾸기(개 → 닭) */
  await p.evaluate(REC);
  const swMs = await p.evaluate(() => { const t = performance.now(); const c = window.svChar(); localStorage.setItem('sv_char', JSON.stringify({ ...c, animal: 'chicken' })); window.__svApplyChar(); window.__wlFix && window.__wlFix(); return performance.now() - t; });
  await p.waitForTimeout(3000); const sw = await p.evaluate(STOP); sw.call = Math.round(swMs);
  const errs = p.errs.filter(e => !/Failed to load resource/.test(e));
  await p.ctx.close();
  return { open, enter, walk, crowd, shop, sw, errs, crowdShot, shopShot };
}
(async () => {
  const s = await serve(root), base = 'http://127.0.0.1:' + s.address().port + '/', b = await chromium.launch(); const R = [];
  for (let i = 0; i < REP; i++) R.push(await one(b, base));
  if (process.env.SHOT) { const fs = require('fs'); fs.writeFileSync(process.env.SHOT + '_crowd.png', R[0].crowdShot); fs.writeFileSync(process.env.SHOT + '_shop.png', R[0].shopShot); }
  R.forEach(r => { delete r.crowdShot; delete r.shopShot; });
  console.log(JSON.stringify(R)); await b.close(); s.close();
})();
