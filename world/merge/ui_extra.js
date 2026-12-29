(function(){
const css=`
.sh-back.sh-map .sh-guide{grid-column:1/-1!important;grid-row:auto!important}.ppw{container-type:inline-size;width:100%;height:100%;min-height:0}
.pp{font-size:clamp(12px,2.7cqw,24px);width:100%;height:100%;display:flex;flex-direction:column;gap:.8em;color:#46302a;font-family:'SnowText','Noto Sans KR',system-ui,sans-serif;text-align:center;justify-content:center;align-items:center}
.pp *{box-sizing:border-box}
.pp h2{margin:0;font-size:1.9em;line-height:1.2;color:#a8442f;font-weight:700}
.pp p{margin:0;line-height:1.5;font-size:1.05em}
.pp-ic{width:4.6em;height:4.6em;image-rendering:pixelated;object-fit:contain}
.pp-bt{display:flex;gap:.8em;justify-content:center;flex-wrap:wrap;width:100%}
.pp-b{min-width:7em;height:2.9em;padding:0 1.2em;border-radius:1.5em;border:2px solid #d9b873;background:#f6ecd8;color:#4a2f20;font:700 1.05em 'SnowText','Noto Sans KR',system-ui,sans-serif;cursor:pointer}
.pp-b.go{background:#c0503c;border-color:#8a2f20;color:#fff}.pp-b:active{transform:translateY(2px)}.pp-b:disabled{opacity:.4;cursor:default}
.pp-b.big{min-width:9em;height:3.3em;font-size:1.15em}
.pp-m{min-height:1.5em;font-size:.9em;color:#8a6a4e}
.pp-box{background:#ffedcf;border-radius:.9em;padding:.8em 1em;width:100%}
/* 포탈 팝업: 위 그림 / 가운데 글 / 아래 버튼 */
#pfn,#pfs{width:100%;min-width:0;box-sizing:border-box}.sh-back.sh-back:has(.pp-portal):not(.sh-web) .sh-scroll{height:auto}/* 포탈 팝업은 메뉴보다 작게 */.sh-back.sh-web:has(.pp-portal) .sh-scroll{zoom:.58}.sh-back.sh-web:has(.pp-portal) .sh-guide{zoom:1.55}.sh-back.sh-web:has(.pp-portal) .sh-body{display:flex;align-items:center;justify-content:center}.pp-portal .pp{justify-content:center;gap:1em;padding:1.6em 0 .9em}.ppt-ic{display:flex;justify-content:center}.pp-portal .pp-ic{width:4.6em;height:4.6em}.ppt-tx{display:flex;flex-direction:column;align-items:center;gap:.3em}.ppt-tx p{line-height:1.6}.ppt-tx b{color:#a8442f}.pp-portal .ppt-tx p{font-family:'SnowText','Noto Sans KR',sans-serif!important;font-weight:500!important}.pp-portal .ppt-tx b.ppt-nm{font-family:'SVTitle','SnowText',sans-serif!important;font-weight:400!important;font-size:1.7em;line-height:1.4;display:inline-block;margin-bottom:.15em}.pp-portal .pp-bt{margin-top:0}.sh-web:is(:has(.bq),:has(.rk-pp),:has(.qb)) .sh-mt{zoom:1.351;width:300px;height:64px;margin-left:-150px;top:-8px;font-size:30px!important;background:#7b4429;border:3px solid #4a2414;border-radius:7px;box-shadow:inset 0 0 0 3px #7b4429,inset 0 0 0 5px #e0a850,0 3px 0 #4a241466;box-sizing:border-box}
.sh-web:has(.pp-portal) .sh-mt{zoom:1.724;width:300px;height:60px;margin-left:-150px;top:-6px;font-size:30px;background:#7b4429;border:3px solid #4a2414;border-radius:7px;box-shadow:inset 0 0 0 3px #7b4429,inset 0 0 0 5px #e0a850,0 3px 0 #4a241466;box-sizing:border-box}
.pp-wal{display:flex;gap:.6em;justify-content:center;align-items:center;font-weight:700}
.pp-wal span{display:inline-flex;align-items:center;gap:.4em;background:#ffedcf;border-radius:1.2em;padding:.25em .9em .25em .5em}
.pp-wal i{width:1.3em;height:1.3em;image-rendering:pixelated;display:inline-block}
.pp-top{display:flex;align-items:center;gap:.8em;width:100%;text-align:left}
.pp-av{width:4.2em;height:4.2em;image-rendering:pixelated;flex:none;background:#fbf1de;border-radius:.9em;border:2px solid #e6d3b0}
.pp-say{flex:1;min-height:3.6em;display:flex;align-items:center;background:#fff;border:2px solid #e6d3b0;border-radius:.9em;padding:.6em .9em;line-height:1.4;position:relative}
.sp-tabs{display:flex;gap:.5em;width:100%}
.sp-tabs button{flex:1;height:2.4em;border-radius:1.2em;border:2px solid #d9b873;background:#f6ecd8;color:#4a2f20;font:700 1em 'SnowText','Noto Sans KR',system-ui,sans-serif;cursor:pointer}
.sp-tabs button.on{background:#c0503c;border-color:#8a2f20;color:#fff}
.sp-main{display:flex;flex-direction:column;gap:.7em;width:100%;min-height:0}.sp-gw{position:relative;width:100%}.sp-sc{position:absolute;right:.5em;bottom:.3em;width:1.9em;height:1.9em;border-radius:50%;background:#c0503c;color:#fff;font-size:.9em;display:flex;align-items:center;justify-content:center;pointer-events:none;box-shadow:0 2px 0 #8a2f20;animation:spbob 1s infinite alternate}.sp-sc.off{display:none}@keyframes spbob{to{transform:translateY(3px)}}
.sp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(5.6em,1fr));grid-auto-rows:minmax(6.6em,auto);gap:.5em;align-content:start;max-height:15em;overflow-y:scroll;overflow-x:hidden;padding:0 .3em 1.6em 0;min-width:0;scrollbar-width:thin;scrollbar-color:#c0503c #f3e3c3}.sp-grid::-webkit-scrollbar{width:.7em}.sp-grid::-webkit-scrollbar-track{background:#f3e3c3;border-radius:1em}.sp-grid::-webkit-scrollbar-thumb{background:#c0503c;border-radius:1em}.sp-it.worn{border-color:#c0503c!important;box-shadow:inset 0 0 0 2px #f0c0b0}.sp-it img[src^="data:image/png"]{image-rendering:pixelated}
.sp-it{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2em;border:2px solid #e6d3b0;border-radius:.9em;background:#fbf0da;padding:.4em .2em;cursor:pointer;font:inherit;color:inherit;min-height:6.6em}
.sp-it.on{border-color:#c0503c;box-shadow:0 0 0 2px rgba(192,80,60,.35);background:#fff3dc}
.sp-it img{width:3em;height:3em;image-rendering:pixelated;object-fit:contain}
.sp-it b{font-size:.78em;font-weight:700;white-space:normal;text-align:center;line-height:1.15;word-break:keep-all;overflow-wrap:anywhere;max-width:100%;padding:0 .15em}.sp-it small{font-size:.72em;color:#8a6a4e}
.sp-it u{position:absolute;right:.2em;top:.1em;font-size:.7em;text-decoration:none;background:#5a5784;color:#fff;border-radius:.6em;padding:0 .4em}
.sp-it.lock{opacity:.45}
.sp-det{background:#ffedcf;border:3px solid #e0b060;border-radius:.9em;padding:.8em;display:flex;flex-direction:row;gap:.9em;align-items:stretch;text-align:left;width:100%}.sp-pv{position:relative;flex:0 0 9em;width:9em;height:9em;border-radius:.8em;border:2px solid #fff;background:linear-gradient(#cfe8f7,#f4f9fd);display:flex;align-items:center;justify-content:center;overflow:hidden}.sp-pv canvas{height:100%;width:100%;image-rendering:pixelated}.sp-pv>img{width:5em;height:5em}.sp-det .sp-pv{overflow:visible!important}body .sh-back .sp-det{padding-bottom:1.25em!important;padding-top:.9em!important}.sp-pv>img.sp-pi{position:absolute;right:-.85em;bottom:-.5em;box-shadow:0 .15em 0 #e0b060;z-index:2;width:2.6em;height:2.6em;background:#fffaf0;border:2px solid #e6d3b0;border-radius:.7em;padding:.15em}.sp-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:.3em;justify-content:space-between}.sp-ac{display:flex;align-items:center;gap:.6em;justify-content:flex-end;flex-wrap:wrap}.sp-ac .pp-b{min-width:6em;height:2.6em}
.sp-det img{width:4.4em;height:4.4em;image-rendering:pixelated}
.sp-det h3{margin:0;font-size:1.6em;line-height:1.15;color:#a8442f}.sp-det p{font-size:.78em;min-height:0;color:#6a5040;margin:0;line-height:1.4;text-align:left}
.sp-q{display:flex;align-items:center;gap:.5em}.sp-q button{width:2em;height:2em;border-radius:50%;border:2px solid #d9b873;background:#fff;font:700 1.1em system-ui;cursor:pointer;color:#4a2f20}
.sp-q b{min-width:2ch;font-size:1.2em}
.sp-pr{font-weight:700;font-size:1.5em;color:#46302a}
.sp-empty{grid-column:1/-1;padding:1.5em .5em;color:#8a6a4e;font-size:.95em}
@container (max-width:520px){.sp-grid{grid-template-columns:repeat(auto-fill,minmax(5.6em,1fr))}.pp-av{width:3.2em;height:3.2em}}
.dg-coin{width:5.6em;height:5.6em;border-radius:50%;background:#f2c14e;border:.28em solid #a8741a;display:flex;align-items:center;justify-content:center;font:700 2.1em 'SnowText','Noto Sans KR',system-ui,sans-serif;color:#7a4e10;margin:.2em auto}
.dg-coin.fl{animation:dgf .24s linear infinite}
@keyframes dgf{0%{transform:scaleX(1) translateY(0)}50%{transform:scaleX(.08) translateY(-.4em)}100%{transform:scaleX(1) translateY(0)}}
.dg-coin.win{background:#8fd19e;border-color:#3f8a56;color:#1f5a34}.dg-coin.lose{background:#e6b4ac;border-color:#a8442f;color:#7a2a20}
.dg-pips{display:flex;gap:.35em;justify-content:center}.dg-pips i{width:.9em;height:.9em;border-radius:50%;background:#e6d3b0;border:2px solid #c9b48a}.dg-pips i.on{background:#f2c14e;border-color:#a8741a}
.dg-pick{display:flex;gap:.8em;justify-content:center}.dg-row{flex-wrap:nowrap}.dg-row .pp-b{flex:1;min-width:0;padding:0 .3em;font-size:1.05em}.dg-pick button{width:6em;height:3em;border-radius:1.5em;border:2px solid #d9b873;background:#f6ecd8;font:700 1.15em 'SnowText','Noto Sans KR',system-ui,sans-serif;color:#4a2f20;cursor:pointer}
.dg-pick button.on{background:#c0503c;border-color:#8a2f20;color:#fff}
.dg-chips{display:flex;gap:.5em;justify-content:center;flex-wrap:wrap}.dg-chips button{min-width:4.4em;height:2.6em;border-radius:1.3em;border:2px solid #d9b873;background:#f6ecd8;font:700 1em 'SnowText','Noto Sans KR',system-ui,sans-serif;color:#4a2f20;cursor:pointer}.dg-chips button.on{background:#f2c14e;border-color:#a8741a}
.dg-cvw{display:flex;justify-content:center}.dg-cv{width:8.4em;height:9.5em;image-rendering:pixelated}.dg-mini{width:1.6em;height:1.6em;image-rendering:pixelated;margin-right:.4em;vertical-align:middle}
.dg-lad{display:flex;gap:.5em;justify-content:center}.dg-lad div{display:flex;flex-direction:column;align-items:center;min-width:3em;padding:.3em .2em;border-radius:.6em;border:2px solid #d9b873;background:#f6ecd8;color:#8a6a3a;font:700 1em 'SnowText','Noto Sans KR',sans-serif}.dg-lad i{width:.9em;height:.9em;background:#e6d3b0;border:2px solid #c9b48a;border-radius:50%;margin-bottom:.15em}.dg-lad .done{background:#fbe7a6;color:#7a4a10}.dg-lad .done i{background:#f2c14e;border-color:#a8741a}.dg-lad .now{border-color:#c0503c;background:#fff;color:#a8442f;transform:translateY(-2px)}
.rk-tabs{flex-wrap:nowrap}.rk-tabs button{flex:1 1 auto;min-width:0;white-space:nowrap;padding-left:.4em;padding-right:.4em;font-size:.9em;letter-spacing:-.03em}.rk-list{display:flex;flex-direction:column;gap:.3em;width:100%}.rk-r{display:flex;align-items:center;gap:.7em;padding:.35em .9em;border-radius:.8em;background:#f6ecd8;border:2px solid #e6d3b0;color:#4a2f20;font:700 1em 'SnowText','Noto Sans KR',sans-serif}.rk-r b{width:1.6em;text-align:center;color:#a8442f}.rk-r span{flex:1;text-align:left}.rk-r em{font-style:normal;color:#8a6a3a}.rk-r.me{background:#fbe7a6;border-color:#d8b86a}.rk-r:nth-child(-n+3) b{color:#d8892a}.rk-note{font-size:.85em;opacity:.7;margin:0}
/* 순위 아래 안내 문구('1000m에 도달한 기록만 · 빠른 순' 등)는 창 맨 아래에 붙인다 (2026-12-21) */
.sh-guide>.ppw:has(.rk-pp){flex:1;display:flex;flex-direction:column;min-height:0}.rk-pp{flex:1;min-height:0}.rk-pp .rk-note{margin-top:auto!important;padding:.6em 0 .2em}.sh-body:has(.rk-pp){align-items:stretch!important}.sh-guide:has(.rk-pp){align-self:stretch!important;display:flex!important;flex-direction:column!important;flex:1 1 auto!important;height:auto!important;max-height:none!important;margin-top:0!important;margin-bottom:0!important;min-height:0}.sh-guide:has(.rk-pp)>.ppw{flex:1 1 auto!important;height:auto!important}.rk-pp{justify-content:flex-start!important}
.rk-pp .rk-list{gap:.45em;max-height:24em;overflow-y:auto;padding-right:.2em}.rk-pp .rk-r{min-height:3.3em;padding:.2em .9em .2em .6em;gap:.7em;font-size:1.1em}.rk-emp{margin:2em 0;text-align:center;color:#8a6a4e}.rk-pp .rk-r b{font-size:1.1em}.rk-av{flex:none;width:2.9em;height:2.9em;border-radius:50%;overflow:hidden;background:linear-gradient(#c3dcf3 0 72%,#fff 72%);border:2px solid #c9a56e;box-sizing:border-box;display:flex;align-items:flex-end;justify-content:center}.rk-av canvas{width:72%;height:auto;image-rendering:pixelated;display:block}.rk-pp .rk-r em{font:700 1.08em 'SnowText','Noto Sans KR',sans-serif!important;color:#b8432f!important;background:#fffaf0;border:2px solid #e8c48a;border-radius:.6em;padding:.12em .6em;white-space:nowrap}.rk-d{flex:none;width:2.4em;text-align:center;font:700 .95em 'SnowText',sans-serif;font-style:normal}.rk-d.up{color:#e0453a}.rk-d.dn{color:#3a6ad8}.rk-d.eq{color:#b8a48c}.rk-pp .rk-r span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sh-back:not(.sh-web) .rk-pp .rk-r{gap:.45em;padding:.2em .5em .2em .4em}.sh-back .rk-pp .rk-r em{font-size:.86em!important;font-weight:600!important;padding:.08em .5em!important}.sh-back:not(.sh-web) .rk-pp .rk-r em{font-size:.72em!important;padding:.08em .45em;font-weight:600!important}.sh-back:not(.sh-web) .rk-d{width:1.9em;font-size:.85em}.sh-back:not(.sh-web) .rk-pp .rk-r b{width:1.1em}#rkhp{position:fixed;inset:0;z-index:2147483600;background:rgba(40,24,16,.55);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:'SnowText','Noto Sans KR',sans-serif;font-size:min(17px,4.2vw,4.4vh)}.rkh{position:relative;width:min(21em,100%);max-height:100%;overflow:auto;background:#f6e4c0;border:4px solid #8a4a34;border-radius:1em;box-shadow:0 0 0 3px #e8b955,0 8px 0 rgba(0,0,0,.25);padding:.9em 1em 1em;box-sizing:border-box;color:#4a2f20}.rkh-x{position:absolute;top:.35em;right:.35em;width:2em;height:2em;border-radius:.5em;border:2px solid #8a2f22;background:#e0563e;color:#fff;font-weight:900;font-size:1em;cursor:pointer}.rkh-t{margin:0 0 .7em;text-align:center;font:400 1.25em 'SVTitle',sans-serif!important;color:#d0612f}.rkh-av{margin:0 auto;width:7.4em;height:7.4em;border-radius:50%;overflow:hidden;border:4px solid #8a4a34;box-shadow:0 0 0 3px #e8b955;background:linear-gradient(#c3dcf3 0 72%,#fff 72%);display:flex;align-items:flex-end;justify-content:center}.rkh-av canvas{width:70%;image-rendering:pixelated}.rkh-rec{margin:.75em auto .6em;width:max-content;max-width:100%;padding:.15em .8em;border-radius:1em;background:#fffaf0;border:2px solid #e8c48a;color:#b8432f;font:700 .85em 'SnowText',sans-serif}.rkh-tb{display:grid;grid-template-columns:auto 1fr;gap:.4em .7em;align-items:center;background:#f6e4c0;border:2px solid #c9a56e;border-radius:.9em;padding:.7em .8em;box-shadow:inset 0 0 0 3px #fbf1de;text-align:left}.rkh-tb b{font:700 1em 'SnowText','Noto Sans KR',sans-serif!important;color:#4a2f20}.rkh-tb span{font:500 .92em 'SnowText','Noto Sans KR',sans-serif!important;color:#4a2f20;background:#fffaf0;border:2px solid #d9b873;border-radius:.6em;padding:.3em .55em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rkh-tb span.no{color:#b99a80}.rkh-bd{display:flex;justify-content:center;gap:1em;margin-top:.8em}.rkh-pp{justify-content:center!important;gap:0!important;font-family:'SnowText','Noto Sans KR',sans-serif}.rkh-pp .rkh-tb{width:100%;margin:0 auto}.rkh-pp .rkh-hd{display:flex;align-items:center;justify-content:center;gap:1.1em;width:100%;margin-bottom:.9em}.rkh-pp .rkh-hd .rkh-av{margin:0;width:6.4em;height:6.4em}.rkh-pp .rkh-rk{display:flex;flex-direction:column;gap:.3em;text-align:left;font:500 1em 'SnowText','Noto Sans KR',sans-serif;color:#6a5040}.rkh-pp .rkh-rk p{margin:0;font-weight:700;color:#4a2f20;font-size:1.1em}.rkh-pp .rkh-rk b{color:#b8432f;font-weight:700}.rkh-pp .rkh-av,.rkh-pp .rkh-bd i{flex:none!important;aspect-ratio:1}.rkh-pp .rkh-ft{display:flex;justify-content:center;margin-top:.8em}.rkh-pp .rkh-bd{margin-top:.6em}body .sh-back .pp.rkh-pp{font-size:12px!important;color:#4a2f20}body .sh-back.sh-web .pp.rkh-pp{font-size:17px!important}.rkh-pp .rkh-av{flex:none}.rkh-bd i{width:3.4em;height:3.4em;border-radius:50%;border:3px dashed #d9b873;background:#fbf1de;box-sizing:border-box}.rk-r.me .rk-av{border-color:#d8b86a}.sh-back:not(.sh-web) .rk-pp .rk-list{max-height:17em}
.dg-pot{font-size:1.3em;font-weight:700;color:#a8442f}
.sh-web .pp.dg-pp{justify-content:stretch!important;align-items:stretch!important;padding-top:0!important;height:100%;box-sizing:border-box}.sh-web .sh-body:has(.dg-pp){align-items:stretch!important;padding-top:4px!important}.sh-web .sh-body:has(.dg-pp)>.sh-guide{flex:1;display:flex!important;flex-direction:column}.sh-web .sh-guide>.ppw:has(.dg-pp){flex:1;display:flex;flex-direction:column}.sh-web .pp.dg-pp{flex:1}.sh-web .dg-stage .dg-cv{width:12em;height:13.6em}.sh-web .dg-say{font-size:1.1em}.sh-web .dg-stage .dg-pot{font-size:1.5em}.sh-web .dg-tip{font-size:1.05em}.sh-web .dg-side h4{font-size:1.4em}.pp.dg-pp{font-size:15px}
.dg{display:grid;grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto;gap:.8em;width:100%;flex:1;min-height:0}
.dg-stage{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4em;padding:.9em .8em;border-radius:1em;background:radial-gradient(1.5px 1.5px at 12% 18%,#fff8 99%,#0000),radial-gradient(1.5px 1.5px at 82% 12%,#fff9 99%,#0000),radial-gradient(2px 2px at 70% 34%,#ffe8a0aa 99%,#0000),radial-gradient(1.5px 1.5px at 22% 46%,#fff7 99%,#0000),radial-gradient(1.5px 1.5px at 90% 58%,#fff8 99%,#0000),radial-gradient(2px 2px at 40% 10%,#fff9 99%,#0000),#2c3670;border:3px solid #141a38;overflow:hidden;box-shadow:inset 0 0 0 3px #e0b050,inset 0 0 0 5px #2a3468,inset 0 0 0 6px #e0b05088}
.dg-say{position:relative;margin:0;max-width:92%;background:#fff8e6;color:#5a3a24;border:2px solid #c88a4a;border-radius:.8em;padding:.4em .9em;font-size:.95em;text-align:center;line-height:1.35}
.dg-say:after{content:'';position:absolute;left:50%;bottom:-7px;margin-left:-6px;border:6px solid transparent;border-top-color:#c88a4a;border-bottom:0}
.dg-stage .dg-cv{width:7.6em;height:8.6em}.dg-stage .dg-pot{color:#ffe08a;font-size:1.25em;text-shadow:0 2px 0 #141a38;position:relative;z-index:1}.dg-stage .dg-cvw,.dg-say{position:relative;z-index:1}.dg-drg{position:absolute;left:0;bottom:2.2em;width:7.5em;height:7.5em;image-rendering:pixelated;opacity:.95;pointer-events:none}.sh-web .dg-drg{width:8.5em;height:8.5em;bottom:2.4em;left:.2em}.sh-web .dg-stage .dg-cvw,.sh-web .dg-stage .dg-pot{transform:translateX(3.8em)}.sh-web .dg-stage .dg-cv{width:10em!important;height:11.3em!important}
.dg-side{display:flex;flex-direction:column;gap:.45em;padding:.8em .9em;border-radius:1em;background:#fbf1de;border:2px solid #e6d3b0;min-width:0}
.dg-side h4{margin:0;font-family:SVTitle,SnowText,sans-serif!important;font-weight:400!important;color:#8a3a1a;font-size:1.15em;text-align:center}
.dg-tbl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:.45em;flex:1;justify-content:center}
.dg-tbl li{flex:1;max-height:4.4em;font-size:1.05em!important;display:grid;grid-template-columns:2.6em 1fr auto;align-items:center;padding:.28em .7em;border-radius:.6em;background:#fffaf0;border:2px solid #ecdcbc;color:#8a6a4a;font-size:.92em}
.dg-tbl li b{font-weight:700!important;font-size:1em;color:#a08060}.dg-tbl li span{font-weight:700!important;color:#6a4a32}.dg-tbl li em{background:none!important;border:0!important;padding:0!important;box-shadow:none!important;font-size:1em!important;font-style:normal;font-weight:700!important;color:#a8442f}
.dg-tbl li.done{background:#fbe7a6;border-color:#e0b050}.dg-tbl li.now{background:#fff;border-color:#c0503c;box-shadow:0 0 0 2px #f6c8bc}
.dg-side{overflow:hidden}.dg-tbl li{min-width:0}.dg-tbl li>*{white-space:nowrap}.dg-side{justify-content:center}.dg-side h4{margin:0 0 .2em!important}.dg-th,.dg-tbl li{display:grid!important;grid-template-columns:1fr 1fr 1.3fr!important;text-align:center;align-items:center}.dg-th{font-size:.8em;color:#a08060;padding:0 .7em}.dg-tbl{flex:0 0 auto!important;justify-content:flex-start!important}.dg-tbl li{flex:0 0 auto!important;height:2.7em;max-height:none!important;padding:0 .7em!important}.dg-tbl li>*{text-align:center}.dg-tip{margin:.3em 0 0;word-break:keep-all;overflow-wrap:anywhere;font-size:.8em;line-height:1.45;color:#6a4a32;text-align:center}
.dg-act{grid-column:1/-1;display:flex;flex-direction:column;gap:.4em;align-items:stretch}.dg-act .dg-row{width:100%}.dg-act .dg-pick{width:100%}.dg-act .dg-pick button{flex:1;width:auto}
@media (max-width:700px),(orientation:portrait){.dg{grid-template-columns:1fr;grid-template-rows:auto auto auto;gap:.6em}.dg-stage{padding:.6em}.dg-stage .dg-cv{width:5.6em;height:6.4em}.dg-side{padding:.5em .6em;gap:.35em}.dg-side h4{display:none}.dg-tbl{flex-direction:row-reverse;gap:.3em}.dg-tbl li{flex:1;display:flex;flex-direction:column;align-items:center;padding:.25em .1em;font-size:.85em!important;max-height:none}.dg-tbl li b{display:none}.dg-tip{font-size:.85em}.dg-drg{width:5.6em;height:5.6em;bottom:1.6em}}
@media (max-width:700px),(orientation:portrait){.dg-th{display:none!important}.dg-tbl li{display:flex!important;flex:1!important;flex-direction:column;height:auto;padding:.3em .1em!important}}
@media (orientation:landscape) and (max-height:520px){.pp{gap:.45em}.pp h2{font-size:1.5em}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const ICO=n=>SnowInventory.icon(n);
// ---- 카탈로그
const NI={"gat": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABD0lEQVR4XmNgGOmAkZwAcNNR+Y9N364rd0g2j2gNKJaK6GF395tLcHFiHUOUA+CW47IYHUAdQowjmIiOAmItBwES1BLvAKivRETE4BgnQIoKQoB4B4AAIYNB8oTUoAEWQi6EgXcsUpDQRdaAZhlMDQgI/XlGlNFEOwAbQLaQXEBaFNAAjDpgNARIzgW37lyjalIk2gFJCl9IsnjDHeKUj6YBnNUxeqOD1FIPvSjGVTVjOABm8aMfPPBIlOMgLf5hAJsZ6A5BcQDIcmRNtAAgzyA7Ap4I6WE5CIA8iBy9gycXgIKF3LgmBaBHAVGJkBoA5jm8iRAZoGdDUhMnemgSnQ1xAVydEVwAl4WjYBSgAwBhFF6gBVUfkgAAAABJRU5ErkJggg==", "glasses": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAwklEQVR4XmNgGAWjYBSMgpEOGHEFgJuOyn90uV1X7uBUjwxI0cuCzQEgAyq2XsSU8tb/T8gRlOgFA5AByGDfw68oGJvvYIAcvSzoBmL1ORIAy2MJCZw+x6IXWYwR2QGELEcGHd768DRBjOXoemGABRan+IKWlIRKLIDZy0SsBloBihwA8gWhXEEIUOQAagC4A0A+ASUsYgByAgQBSvSihAAxBqFbDgPk6sWIAnwG4bKcGEfg0jvgdcEoGAWjYBQMOAAAPVar5JXZLPYAAAAASUVORK5CYII=", "earmuff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABGElEQVR4Xu1W2w3CMBADxB9bID47BwN0CMbgo2MwBAMwB5/sUpSiq67pXWKH8hDUUr8a+3zOpc1i8e9YlgSwr3atxbtcb7QeTPCKekDNrJAE2OIBKCebgCXkdcesFSQNxIJorAzP3QJGJEZsNLUd0AygnWugHNOAdowK5Y6llwKUwCsxMjBV9wKdoJXC9yXwbqxTBSWy0kH0Bk/DNHA+ngaL6ubQsiZCcUNn1O9gBixSQBBCuhEwOr0BjyRATbA6nQG2O29uSnT6BGS/NtV29OgUcmB15u/AxxPoLiQyPPG5jVE3j3OcuxExOl0CzEcmtbZEp9+CQJYOLYR3SAFWZzADHhktrn/BVjOWjnkpfeY+qDGVzozfxh2TQLFZmaVc0wAAAABJRU5ErkJggg==", "earring": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABGElEQVR4Xu2WvQ3CMBCFDWIKSqDMHBkhM0RMQEVBxQSIGRiBmhFSAiU1G4Aukq2LZeP3DJIp8lVO/PNeLmefjRkpzCRHv65Wr9C8c3el16MmaOHTcTHw0LR398wYgQ1YcSusBQX/PWoCMqDFrbAvgIzJRhZ/XupX7N9rmLEQOQsyc6aQi1IwX+KDzi0egdHAGIEkaDbnHkbFfwEEEwVmrDCDHBjTFyGpeE1r+rsAUowQoGoopMqxLcmxahkDNqBNWA7zyrXXj8610buAQBmwJkR4uds4wdt2PzDCGKB2AXIfCEXqE5QBQYc9RKrfB94FPjrs30BH4NfQBnS2h0j1+1AG0OxGx2VtQ53loXOAEc82ENtqrPhf8AY9y6IoZZOCbQAAAABJRU5ErkJggg==", "jipsin": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAzklEQVR4XmNgGAWjYKQDRmIDwE1H5T+xandduUO0uUzEGEqK5aQCFlI0LFsSR1B5VMwigmqQAUEHwHwPs3zfil04LXCKcAPLgfQQGw14o4CWQQ8DRKUBYoKeXIAzCtCDHgZgwUwtgDUEcFlODCA1tDAcQK14J9YcnGmAVJ+QC1DSACVBjw3gCwVYNkUpMkEaZkzyItczRIOMvG1wB+CMggc3HsENpAWbpHKAloCogoiWYNQBoyEweENAQUMOnvhpwYYBjOoYVEqNglFATwAAJvdL4ejh+4gAAAAASUVORK5CYII=", "beoseon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAwElEQVR4XmNgGAUDDBgJ2e+mo/KfkBp0sOvKHYLmwgALsYYv2HCCKKUJARZEqYMBJpJU0wCMOoDoNCAmQ7RSksBoFNAkBEgpO0h2wNNHX/DG8bYzZ0bTAEmA5CigNhh1wPANAWLLApqEAKwsADmCkENo4gAQADkC2SG4cg/NHAADhEKD5g6AhQYMoEcJXRyALUpgDiHZAdJyPBQVhuiVFckOoBaANd3p7gAvExMUP9DdASCA3HEhuqWJ7vJRQC0AAL0JNTxoyEjVAAAAAElFTkSuQmCC", "gajuk": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAApElEQVR4XmNgGAUDDBjx2e+mo/KfFPftunIHr3nYAAshC9x0RAgpAYNdV94QpQ4dEHQACKgoSMD13XnwgiyLcAEmqppGBhh1AME0cO7BBzCmFRjwKCAYAkYKAkTlAnKz4YCHwKgDRkOAYC4AAWqX/8gAa/VJajVMLgBV3zhDwEiGi1xziQLnnnwDqxtNhKMhMBoCeAsiWFahJRi8UUAP34+CQQEAyNokTd2+kR8AAAAASUVORK5CYII=", "durumagi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABCUlEQVR4XmNgGOmAkdgAcNNR+U+sWhjYdeUOQfMJKgABmOVbTp0h2g0+ZiZgtYQcwUTIRJjlPzSKGFzilhFSDgYgdSD1yI7HBfA6ANlycgAxjsDpAFyWEwoFdHlCjsDqAEp9jg7wOQLDAcRYjisU8IUOLkegOIAYyykB2BwBdwCplqP7llDagAF0RxDMhrQGLJRYoOdUB9YuJqNBtjGDJwRARSax5f2mgg1oPr4B5vtNCCA6JGBFNEYIcNzoI9oQcgC6+WSlAZhPXz2B+HxIp4EBT4SDywGEGg/UAsj2DK4QGAgwGgJYQ4BWpSE2cwdfFNA6K6KbP/hCgN4Aa9eM2HYBOYDWUUwyAADjUGS9HeqVcwAAAABJRU5ErkJggg==", "chima": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABKElEQVR4XmNgGAUDDBiJtd9NR+U/sWphYNeVOwTNJ6gABr6s2keyA3jCnAiaz0Sqr6gNiHIAOcEPAsToI8oBtAQD7gCCiQQWjBNkDEgOiIInF8B68OUGgiGwzCcOxXIxAz0Uh+DjgxwN0o8PEHQArQFeB7ypaPoftWURxW7AlxtICgFQcL+6cIliByEDgg4gJ/GRAnA6AF+wwQApIYLLPJwOAKVeasQ/IYA3CpCDnxTfogN80UgwDdAaYHUAudmPUChhSwc4QwBfsJEDcJlHVBQQ8hklAMMB5AY/sQA9GogKAWyAWqGC1QHUjn8YwGYuSnsAFDygAogv7huxIUoy8AlbA9YDayOghAC9Sj+8lRGtgh9XNMCjgJKmF6kAuanGgq4ZJjkK6AUA21JemuG9Yr8AAAAASUVORK5CYII=", "yakgwa": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABMElEQVR4Xu2WvRHCMAyFA0fNCKlSpOAYg4qZKJgpFXOkoKDKCCwQTnAC2dFfbHNp8nU5J35PkuWoqlZWFmaTon86NKP03a1/zNpz5zVARS/nvfLZz5zHjOkWhXVRnmv3fC9oRrZaBnLEATStlUw0kCuOWCbYEqSK1239FR7uQ5BcqRxiBubWnIoD8bO036QLIHruZS06L599m5EeSlcbctF1XR/o1q3XRkhQAil6D3HN42d6KGlXuDLgRRLVUO8BxBtdCu4MxCaOjXYd+3Fl4J+YGZDaz2pLax0JMgD9iTcWd5ngptalo63D/vQeWLwEEwNxFkoSRw+IGYCXpfaz2pJbp6WliANJ6h+RQxtMxAzgQZGce7GmIvUQ5pqwxAFzJkS8QynNWJGhlKPkWL6yOC+mbJ9FuHtMIAAAAABJRU5ErkJggg==", "sikhye": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAx0lEQVR4XmNgGAUDDBiJsX9fU8B/mDqnug1E6SEWMBGrkFZg1AGjITDgIcCCnLrddFTg2Q0XIEYNMWDXlTvg7IziABjYcmQTTjO25OGUIgr42PihqBtcUQAD6K6kJcAoVkFxvGHPEprZGeASA49/EBjwKBieDuAUNwdjYgBRIUCKgaQCrOUApeD7y5NEG0GUA3AZCAtmUixEB0RFAS0BUSGACxDjc0KhNPRCAJ+PsMkRCqWhFwL4fETIt9jA4AwBUI01CkYMAABv1TQUVwLyLwAAAABJRU5ErkJggg==", "nametag": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA6ElEQVR4XmNkIBO46aj8R9e668odRlKNI1kDNospcQhJDkC2HJtvCclTBECGE+N7ECBFLRMxriLWYnRAjD6iHAADxCYyYtWBAEkOGJaApFyADD4cccMoBwRsdpFsHgs5CQcXICbRgQByGsFwAAj0lNjgtAQBnmGoIUZfSc8RFH1YHUAMeHRHihhlBAFRDtAKayJoEC5wbVUdXr0Dng1HHUBUGoCBooAAotNC34YNRKkd8CggKQSI9RUpYGiFADFpgNRQGlohQKrviAEDHgID7gCisiGhCoUSMOAhMOAOwBoF6K2WUTCsAQC9fD/IiUHPfQAAAABJRU5ErkJggg==", "hunjang": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABfklEQVR4Xu2WMUqDQRCFf8XaAwSrYCFikROkFA8QPINYibWlB7AKOYPkAMHSE1hIKrESD2BlF3nCwLjZN/P2N4JFPggp/v3nvXmT3U3XbUk4PTlcZWsisvd3o5eXZ5PV3cEoLcKA+OfRdTeeTGkT1ADErXAfEyZuMBNVA158k9RMrBlg4i0plN17ShNrBo4X8x3WtWIiEgeP88sf9asj6GuiVRyEu6AliUycQQ1EKfShjN4IE1BHkXXPxAH9wXnKnXH19kRDwMHjicRlAwAmTPh+NqQGzi9ev5/BSCbeZAAxR8IlMPLw/JImLO2CSPz9dr+aBsxmF5G0DVs79ygmwgQyceuepQAyE9II/hJqQO3e6JvCntJdVNxTWze4+QglpBFkRRjKe1ICwIopaSjChpSAJyuePS+hBnCK2bH6W6JTsTkBPwJ0ax9lN9QIDUQplFGz6LM7Ib0sgJ0J6F6Zsa3LxIFkwJtQUcSbDJgJfCv/B5SruNmAEV2zqvC/4QuctMx80/6uFwAAAABJRU5ErkJggg==", "medal": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABg0lEQVR4Xu2WPW4CQQyFSZSCAoWGI6TkAFsgylSUESeg4gQcgRNQcQIUUaWijFLsAVLmCGmItki3kVcyGYyfx7OTX4knbbPrmffZnp/tdM6K6HZ4U8diLGWNH68WNT1tJ6FxVfXaPAjyEn0g45zMpRCECiDN3+d3yaWk7LdlecShQcAKSKVAaOZJLXicLy/giAz1eoOTed0VIHmqkJI9CQKgKlgQlrmWvQnwUzJbkFKFNtlnVSBsRWrfQ7lWuzwXuqt72CG591HvWVdwJqHQ9GEzgsMmRXH4JmE0uSrAd4FlLDWZPjWvds8vpkcUgMxTjDUQC8IEsMw5w1AIlGIRBARA5my8WV6fZDtdvDXvNBAE4V6E0rhfzI4A9uX6AMWxntapBxHKXstakxZHMNqPjesyooy85iyK19aJlAvgO/U/AKh/vMK9ovjWi5D2rNY/L4QWl70NOZvP7bhOOgeQ/u5JyPrVuyCEQEcs0pfdhhIiBhIu3thVTIpex5q0I5XlMQ31AZme1UeGEUeoAAAAAElFTkSuQmCC", "gogu": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABLUlEQVR4Xu2WsQ3CQAxFDWIECkqEKCgYITV1hmACBmEChkhNzQgUFAhRUmQHkAuDMbbPl5Amyuvh/e9zcgEYGOg7m/Xy6XUcdTEATXo8X1XX3wJo0nI+g+r+eHfUQrQOYIk5XohGASJSZLsDOOw/USgIn0Q4gLVMOGYOSiVeiFAAKZdSauuBIbQJTNxfCay2p2oKALX5V3wCkmQAak9yOWKUF6UtJ7T2yNiMHSAi99onA8j2uZDcap8M4BFpH8E8Aq99RB5pb06grTyHrCVcLWIbH22P/DyGTRYvtekeyfcAge0vtxoK+H6/W3ibz/k6Aqs9yZE2bTV+7oImR0DwaxexPkI46mXELx/t4uFIKadxACQVwhJHpMkJEDKEJs0VSpLfAzkfmJ2hhRjoDS+oDZp71q/kTQAAAABJRU5ErkJggg==", "hotteok": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABO0lEQVR4Xu2WsQoCMQyGVcRZxMlRHJ18CHH0OZx8FCefw1F8CCfHw9FJxNlFiRCpvfxJendwN9wHgnBt8vdv2rTTaWmpmW6R/K9n9kbzBsNZUsxeEQFV0vcGW85ncNUh4bjTJTPdMAdwwN1m6tX6Y7u/fv9rQtQtKJOcYNGae9ABmoRWPZqMoRuP2138Rm5ITogCUHItcYwkRBKR2wJkl5b8eDj/fgwaH8cXayC2noJJSSxiEdKWmsfQY/tqvYBaaD6qC+KvBuK99yT3EooIa6H2m7B2AWYNpELFymi1wRQWkJoIkbuIvIWYIgAVIGE6QJOl0+Cxl9COICEWIXcxxgqCiOfFcUUBqHWmikDj4/jN7IZM2fcAYT1K1IuI7ZL2zoOVPNcLNMI2ih4q4YqJSt6EEtoTy5O0pVF8AEWznZ5fu809AAAAAElFTkSuQmCC", "gotgam": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA20lEQVR4XmNgGAUUgmkpNv9BmFxjmMjVSC3ASI5Bbjoq/0XClDC0vll1j2HXlTskmUm0YpClMBtnJUgwVH3jwnBAG9c3hrQFL+DixDiGKAeALAdZSioAOYaQIwimAXItBwGQo5FDDhsg6ABaA4IOAAUhcrySAoiJAqLSAAigByWuXIAMCMU/CBAMAWwAV4IkJ6ESFQLkJkRiooBgCJBr+WguAAFiooCoNDCaC8hNiMREwWguIBgCo3XBaF1AbhYcrQsorgsINSbJAdhaSERXRsgAn+OIaYaNAmQAAMRejQIUKShDAAAAAElFTkSuQmCC", "gunbam": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABFUlEQVR4XmNgGAWjYKQDRmoGgJuOyn9083ZduYPXDhZqOQBkeZ6TDDbj/uNzBEkhgO5DmMF4LAeDSfue4AwJokIAZrGbBh+aDyFBjsPncACVxxoSBB0AshzTYlTDj9x4gTcmbTQkcDqCCZ9OQpZTA+AMAXTL85rcMOzLg4ocKdhAlFuwRQXBKCAGgIKYXIA1CkgJ+l0zTpBrNxjgTQMwgC34qQWIcgAtwdB2AKXxT1QawBf/oCKWFICtSB7wKMBZGRGbFXfd+ESwLgABXBUSxSEAqicIRQW+2hCnA0BVLch3xAB8jsBnOQjgLYoh9T3+2hAEQA6Ftg1IbhER1SDB1R6AhRChZhc+QJQDYABXi2gUjIIhDQATBXgWZNTPtQAAAABJRU5ErkJggg==", "gaori": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABP0lEQVR4Xu2WsQ3CQAxFA2IGJqBETECdkhJRMQBiAgrGYAQKSkpqJkCUFFQULAFypB8ZJz777hTR5DeJUO7+87cvoSh6ZaqcTj45WwxzFsM8ByIZAKan662qIRUiCUCajzfnZIhBTAt4laictD0+q+v7sKi3u9wfrr1dD/GIuTEEAAggHghXC2TklmJaYgLEmkNeiCBAqnkMhAqQa+6FaAxhirEcQk1tw/mTQIp5jNrmogbo2lxrSQ2AM7ucz2KKipZsg3kMu9YPQNcpmEPI5W3Fa7Uudue9GRT/TnA1WuB5f5MIkENqBlJy/9YZsFpBxvQM34zuNYjQx2lkZseEirWU6PfysKj+ouHMW1JPgUzBMoewDlWHqie5EkDkVjUSAmmEFHwPoBotckue9UEAUqq5TEOTCdC1eoA+gb8n8AUBLrKWH8sqiAAAAABJRU5ErkJggg==", "rainbow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABa0lEQVR4XtWWsW0CQRBFMQW4AouI0AFyEY4pxAElUAKBq6EI5MChI+QCkBuwtSf90+zczM6fXRH4SQRwOv7b2b8cq9V/5/V5+zuyhvXIzQgfkegWQOjpaTetoVeiS0CHj0ikBXQ46JVICXjhIxK0gBe+Of5UPc5OghKIwkckKIECVgZ0qCcREQpYx0uHeVLM8WwKWKPX4W/Xl2qR8jrTB1cganwB4VpCEkmYAlHpZDiQEplSLgSYcHC77KeXBStRCbDh3shbfZAnSRZ7FhgNt7aiEE1iFjh/fj2UGw7fH9VEr8fH6v375mKOHOjr+n58P/KmUMnIJLLhhUUJ2UlERCsH5jFkJPRq5Xs23JwA8CQkCG31Qu+5ZtEBphPes6AgVx+FNyegJyHRIwbW55ikR/g0BNHx9PY9ghKISpkpXboDEuYJyey7hJoAezKy4VQJNd529IR3CRS0RG94IfwdaCEfq9FxuxvWn9YMfyEZ/6OzhrfCAAAAAElFTkSuQmCC", "spool": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAi0lEQVR4XmNgGAUjHTCiB4Cbjsp/WgfKrit34PayYLOsIkyHZm7oWHUFxWwmmtlEJBh1ANY0gB5PtAQYuQAbAOWMVQf2kOyOMAcXlBSPDWANAWzgxo0bJDuAGEC0AzQ0NIgxj2Qw4LmA6BAYjQJagdEoGM0FRKeBYVsQjTbJBjwXjDpgwJtko2DAAQAz6iVUEtK0bQAAAABJRU5ErkJggg==", "gk_kite": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABpUlEQVR4AcSWLU4EQRBGa9EgEDiOgEFgOAIHwJCgYfEg0Ah+LBs0CYYDcAQMJCSEI+AQK8APeaKSmsnXne7N9O4mL91TPz2v0itmzVb86wkcH+x3yyDO3BOIiWXtpcDs6dlyTDe2TJHrIaeGkgKqsFVMCkyPDg2GL/06OTMYxv2ZHPizr5wF/hxXKRALWu+lAPcFWINL7DzcG/jzcCUHHqcXOAs8HlcpEAta77MCWANTgMswJcx+fwzYg+epBXrB42rNCqiGsWNFAkwBTAUpCXJALaTqYrxIIDaMva8SYCpY39yewOPL6wTYAzmokawSqDm4tFYKcI85UofnesipPimgClvFpAD3mCMlk+shp/qkgCpsFasS4B7hb/7dgX89sQdyUCNbJVBzcGltkQBTAfcIqcPJAbWQqovxIoHYMPZeCpzevRswBTAVlL6cWqAX5p+3BqpfCqjCVrGsQLd7brDoy68u9gxy/VmBXONYuSIB/g9Q+lLuG0rqiwRKDlq0RgpMPm5MwT864i+NMfaX12+m8Pq4SoFY0HrfE+DrZmzUeXGofwAAAP//WJsyOgAAAAZJREFUAwAEbGZQIAFTqAAAAABJRU5ErkJggg==", "gk_taegeuk": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABgklEQVR4AcSUPUoEQRBGaz2LoYmgIB7BA5iIgpk/qWiwsYE/6aqxYKCRJh7BREEQ7+ERVl5QUDt8W9vbTO8uPKanuqrrFTOzK7bk34TAwc72eBHEmScE4sai1lLg7unFWqCGkgIqsVVMCpzs7Rr01ZSzQJ0nBVRiq5gU8OePNXjz36NTK8HzqQU/z+PxKgViQut1KuDmPnWpjOd7fVaXCmSFfe2lAj7JvM1Gq4cGx7dfBll9KpAV9rVXJbD1/DZQMDXMI1clME+DWblSgG8XusVMB934rHvOApUnBVRiq5gU6H6/TA21Et3z4jlSICa0XlcJ7A9fx4oa2SqBmkbTalKBtYeRwbTiWfH7sw2DLC8VyAr72pMC/H8D3y4wBZQ2JReohb+fGwNVLwVUYqtYKjBePzfw5kwVGXxfG8QYa8+/vNg08Ht1TQVUQd+xIgHeByhtzvOGkvwigZKDanOkAM9VwRsd8aYxxnp49WkKz49XKRATWq8nBB7fPwZ9o86LQ/0DAAD//+tixLkAAAAGSURBVAMArG9CUFtwPb0AAAAASUVORK5CYII=", "gk_bandal": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABn0lEQVR4AcSWoU4EUQxFu2jMer6BYDB4DAqFIeEDCJYgRi8JnqAJCQYMCoNDYDB8BOg1+CVHNOmQO4++ybxlk5PXaW87t3krZsP++dczcHKwt1oHceeegVhYVywN3Nw/WGRxsWtjiDOI1VLSgBK2ykkDp8dHBv7S+fa5gT//daIF1zEL/Dme0kAUtI6lAe4LcA1ugq3An3+f1MDz9AKzwPPxlAaioHVcNIBrYAtwM2wJ3dW7ATF4HS3QC55XZ9GAapg6lzLAFsBWMGSCGqCFIV3MpwzEhqnjKgNsBZvzrRncPb/NgBioQY3JKgM1g7NaaYB7LDE0vNRDTfVJA0rYKicNcI8lhsyUeqipPmlACVvlqgxwj/C9/FyBfz0RAzWoMVtloGZwVpsywFbAPcLQcGqAFoZ0MZ8yEBumjqWB7vHSgC2ArSD7crRAL3zdvhqofmlACVvligbmhzsGY1/e7Z8ZlPqLBkqNU9VSBvg/QPal3Ddk9CkDmUFjNdLA8unDFPyjI/7SmCNevFybwvXxlAaioHXcM8DXzdSoeXGpHwAAAP//Z782vgAAAAZJREFUAwCkMF5QH1MhggAAAABJRU5ErkJggg==", "gk_gaori": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABfklEQVR4AezUvU0DMRjGcYd5mIARGIIalBHYANESUSPRQEPFCFRINGyRgoIBQL/ile6Q47PPd9AQ6S87fr+e542Uo/THny4BZ6cnX+jx0CWgZ3DUzhLANXb3DwnuiKYt5ywBLQOmcpsEcAmu8X6+TXCHGKaGDuNNAoaFS92rBHAFLsE1QoQ7xCAXES+dVQJKDXpjRQFcgCvUDpMLtSjVFQWUCpeKZQVQDS7wc9jx7U1CvLsjvsepFnoh3odnVsAwYe37SACVoBpTw3ef+4TJvMI/5kjAVKM14lkBF9evCUsN/HjcJuT6ZQXkEtd6Gwm4e37ZYPN2lWALmDuca1w+7RP0xrDfSMAw8Fv3rAAqYQuwBdSK4hpcQy/k6rMCcolrvRUFUA1bgC3gkBiuwTXU4lC+96IACWtTJYAL2AJsASGOa3ANuYh46awSUGrQG2sSwBVsATGca4gh3mvOJgE1DVtzZgngEjHMHfG95ZwloGXAVO6/gK4N+N1RWvNU7BsAAP//uBYLXgAAAAZJREFUAwAcl+5BldeCWAAAAABJRU5ErkJggg=="};
const CAT=[
 {id:'gogu',nm:'군고구마',d:'호호 불어 먹는 겨울 간식.',cat:'food',icon:NI.gogu,price:25},
 {id:'hotteok',nm:'호떡',d:'달콤한 꿀이 가득해요.',cat:'food',icon:NI.hotteok,price:30},
 {id:'gotgam',nm:'곶감',d:'쫀득하고 달아요.',cat:'food',icon:NI.gotgam,price:35},
 {id:'gunbam',nm:'군밤',d:'고소한 군밤 한 봉지.',cat:'food',icon:NI.gunbam,price:20},
 {id:'gaori',nm:'가오리연',d:'연날리기에서 날릴 수 있어요. 긴 꼬리가 멋진 연.',cat:'play',icon:NI.gk_gaori,price:90,own:1},
 {id:'rainbow',nm:'무지개연',d:'알록달록 하늘을 수놓아요.',cat:'play',icon:NI.rainbow,price:130},
 {id:'spool',nm:'얼레',d:'연줄을 감는 실패.',cat:'play',icon:NI.spool,price:60,own:1},
 {id:'durumagi',nm:'두루마기',d:'점잖은 남색 겉옷.',cat:'wear',part:'top',icon:NI.durumagi,price:250,own:1},
 {id:'chima',nm:'다홍치마',d:'곱게 물든 한복 치마.',cat:'wear',part:'bottom',icon:NI.chima,price:180,own:1},
 {id:'gat',nm:'갓',d:'양반 느낌 나는 검은 갓.',cat:'wear',part:'hat',icon:NI.gat,price:150,own:1},
 {id:'glasses',nm:'동그란 안경',d:'얼굴에 쓰는 멋쟁이 안경.',cat:'wear',part:'hat',icon:NI.glasses,price:110,own:1},
 {id:'earmuff',nm:'귀마개',d:'두 귀가 따뜻해져요.',cat:'wear',part:'hat',icon:NI.earmuff,price:90,own:1},
 {id:'earring',nm:'귀걸이',d:'귀에서 반짝이는 장신구.',cat:'wear',part:'hat',icon:NI.earring,price:130,own:1},
 {id:'jipsin',nm:'짚신',d:'볏짚을 꼬아 만든 신이에요. 걸으면 지푸라기가 폴폴 날려요.',cat:'wear',part:'shoes',icon:NI.jipsin,price:70,own:1},
 {id:'beoseon',nm:'버선',d:'버선코가 쏙 올라갔어요.',cat:'wear',part:'shoes',icon:NI.beoseon,price:50,own:1},
 {id:'gajuk',nm:'가죽신',d:'눈길에도 끄떡없어요.',cat:'wear',part:'shoes',icon:NI.gajuk,price:180,own:1},
 {id:'yakgwa',nm:'약과',d:'달콤하고 바삭한 과자.',cat:'food',icon:NI.yakgwa,price:40},
 {id:'sikhye',nm:'식혜',d:'시원 달콤한 단술.',cat:'food',icon:NI.sikhye,price:35},
 {id:'nametag',nm:'이름표',d:'내 이름을 새긴 나무 이름표.',cat:'deco',icon:NI.nametag,price:60,fl:3,own:1},
 {id:'hunjang',nm:'훈장',d:'열심히 모은 사람에게 주는 훈장.',cat:'deco',icon:NI.hunjang,price:120,fl:6,own:1},
 {id:'medal',nm:'황금 메달',d:'눈꽃마을 최고의 메달.',cat:'deco',icon:NI.medal,price:200,fl:10,own:1},
 {id:'jeon',nm:'전',d:'갓 부쳐 따끈따끈해요.',cat:'food',icon:'jeon',price:30},
 {id:'tteok',nm:'가래떡',d:'떡국에 넣는 하얀 떡이에요.',cat:'food',icon:'tteok',price:20},
 {id:'soup',nm:'떡국',d:'설날에 먹는 따뜻한 한 그릇.',cat:'food',icon:'soup',price:60},
 {id:'plum',nm:'매화 가지',d:'눈 속에서 핀 꽃이에요.',cat:'deco',icon:'plum',price:45},
 {id:'kite',nm:'방패연',d:'연날리기에서 날릴 수 있어요. 가운데 구멍이 뚫린 네모 연.',cat:'play',icon:NI.gk_kite,price:80,own:1},
 {id:'taegeuk',nm:'태극연',d:'연날리기에서 날릴 수 있어요. 빨강·파랑 태극 무늬.',cat:'play',icon:NI.gk_taegeuk,price:100,own:1},
 {id:'bandal',nm:'반달연',d:'연날리기에서 날릴 수 있어요. 꼭지에 노란 반달.',cat:'play',icon:NI.gk_bandal,price:100,own:1},
 {id:'yut',nm:'윷가락',d:'윷놀이에 쓰는 나무 막대예요.',cat:'play',icon:'yut',price:40},
 {id:'wish',nm:'소원패',d:'소원을 적어 나무에 걸어요.',cat:'deco',icon:'wish',price:25},
 {id:'sled',nm:'썰매',d:'얼어붙은 연못에서 타요.',cat:'play',icon:'sled',price:150},
 {id:'lantern',nm:'풍등',d:'특별한 날 하늘에 띄워요.',cat:'deco',icon:'lantern',price:100},
 {id:'hat',nm:'남바위',d:'따뜻한 겨울 모자.',cat:'wear',part:'hat',icon:'hat',price:120,own:1},
 {id:'tosi',nm:'털토시',d:'따뜻한 팔 덮개.',cat:'wear',part:'arm',icon:'tosi',price:90,own:1},
 {id:'band',nm:'매듭 팔찌',d:'복을 비는 팔찌.',cat:'wear',part:'arm',icon:'band',price:60,own:1},
 {id:'jeogori',nm:'색동저고리',d:'알록달록 설빔.',cat:'wear',part:'top',icon:'jeogori',price:200,own:1},
 {id:'pants',nm:'솜바지',d:'포근한 솜바지.',cat:'wear',part:'bottom',icon:'pants',price:160,own:1},
 {id:'shoes',nm:'매화신',d:'붉은 매화를 수놓았어요. 걸으면 매화 꽃잎이 날려요.',cat:'wear',part:'shoes',icon:'shoes',price:140,own:1}
];
CHI.sp_pig=(function(){const im=new Image();im.src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAAAgCAYAAADaInAlAAADQUlEQVR4Xu2bMWgUQRSGR0mTSjgExUKQaywSEFSwFy6NhZUBKy1S2OSaFBLEQuSwsMmBlYWpBK0sBMmB2FqmEKwOwSo2B1ZCmsjb5e2+nczOvJl9c3N688GR3cvM/jvvvZl5+zZRKpPJLC9nbEPfHtw60X8/nnwV79NG1o9v/1ZnovH3Xr6u/DPc2SqO24IgpI/L+Vk/rv3P2lYAanxAPzcR0qeNkGuF9FlmfeMKADO5MuS3H/UKsD+yxUvF3oPd+mTtSnEMq4dr+0Cy/vzsv8LxKHW8axUAR2P7RiB0IOvXE0/a/tYcAMRw33cJ69B+PrNfXwWyfpl3xbK/VxIYgitx9EkCQ8j69sTdKwkMwTdyKV36Il2u0aXvv6JvDYDM/48xABpZuAAwk0xFHdvyLzH76CzM+qeLSkBeAZYcvwBYX1Mb9x/aTcZpEwrn2pw2oXCuzWkTCufanDYEVh0A2Vi/WR1jdq0nO7SNNFlf3v5eAYCA8/UiT/EdqVvHJOvL2d9rCzh4+0ZdvbRirPBBQIBjoA18YpD15e1vXAGKmv3OVpmJfz6sfXn7Wr0djJ4Vxwe7TxUeQ3BUkH7DT6/Y7wGArD8/+1u3gD8/f6nVlqkMjkfwmPuyiEvWj29/5x93vNh+Xvlr9fKF4ti4B++PqhwAHIc8Hj/xmv0UeHbP+nHtbw0AAAsouiNMTwG646vlvANZvyzgxLK/MwBoEOg3YgJmPMJ9/++CVvGoIbL+aXztzwoAhFtOlXK8Tir9ojT+8YMa3rnritUCbCtth1TjL4RPjo+8Ptyb5ZBSH7RR//qjL04bYBvsxxmfi5jjd9YBqCNvDL+77rXRRiIIUusDR4P3znHrhPQxEXv8rEpgyGCgz8XJPW/DmUitD2yOjxs/bWBbKWKOnxUAqQ2wCPpAv99v+LTX6xXns9ms+l5vI0WsAGQHQGoDLIK+DnX8PIgRgF4BkNoAqfRhK6PL8HQ6NfqbOkhq+7MhEYCsAEhtgJT68CgHiRjcQ/2287zanJxr+Obd4LdSCj5lpRSQegyMOX5WHcD0L19mA5RIGyC1PkIzcj0xozNeyvG6Ln3dLmV/VgCkNsAi6utOpsEhHQAxx/8Xd+Uzogf7Z8UAAAAASUVORK5CYII=";return im})();
window.__bust=function(c,im,fx,filt,top){if(!c||!im||!im.complete||!im.naturalWidth)return;const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.imageSmoothingEnabled=false;q.clearRect(0,0,c.width,c.height);const h=Math.min(im.naturalHeight,64),o=document.createElement('canvas');o.width=32;o.height=h;const og=o.getContext('2d');og.drawImage(im,fx||0,0,32,h,0,0,32,h);const d=og.getImageData(0,0,32,h).data;let x0=32,x1=-1,y0=h,y1=-1;for(let y=0;y<h;y++)for(let x=0;x<32;x++)if(d[(y*32+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return;/* 증명사진처럼 얼굴+어깨만: 머리(위쪽 줄들) 너비로 가운데 잡고, 발 쪽 아랫몸(약 36%)만 잘라 냄 → 모자 써도 얼굴이 작아지지 않음 */const H=y1-y0+1,hy=y0+Math.round(H*.45);let hx0=32,hx1=-1;for(let y=y0;y<=hy;y++)for(let x=0;x<32;x++)if(d[(y*32+x)*4+3]>40){if(x<hx0)hx0=x;if(x>hx1)hx1=x}/* 배율은 쥐 사장님 기준으로 모두 같게(30px 정사각형), 발끝에서 6px 위까지 보이고 위로 넘치는 모자 등은 잘림 */const R=30,cx=(hx0+hx1+1)/2,sx=Math.round(cx-R/2),sy=top?y0-Math.max(1,Math.floor((R-(y1-y0+1))/2))/* 머리만 있는 그림(가판대 뒤): 가운데 맞춤 */:y1-35;if(filt)q.filter=filt;q.drawImage(o,sx,sy,R,R,0,0,c.width,c.height);q.filter='none'};
window.__CHI=CHI;(function(){const V={v_dog:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAACpUlEQVR4Xu2WQWtTQRDHJyXQm2BQD1JEiBUJHkSkVEGPvVj0IqWnfoAiKpT6ISI5KJKroJ7Egxbx0KOClCJSKJTSEigqPVSJIB5aKD75T968zm53325eqlTID5a8vDc7M/vf3dkl6tOnz//KrUtXErRe8x8o4gCBl7Z+ElqvSXSdgAQHF2ojPSfRdQICB19ZLCKgQSnWgy015GcVThwxXLz8+CHaJ4gy1rKHQELdJFF4CnycrPwO5WhQdlnbcsPp0lac33pjimiGeHtuts3xuZQxLGRvf94tEx07R/jFXG8O1Dh6pVLhxYdf2QX2+/PXm2z/dvUX99d+XLUjWwMyz3Debrf/6u+p8m6mRjYFkPn5k2lD52+tNXrQXKD6M/N9LPdnnlK9Men0KXACd8ZGE567f8Dx6lma7YwneTS/UCr5gmej7zGxjgr7Byf+D3wbdsvhTOCg5AeQH9Pg43Aq4OLqzcfcQsTaGduwCIPDE0a3nfUXRdy4z4I8JPBI7ZphtrjyLv0fVknDawCLzsdg6zS3969vqyCU+wxb6Sf4YpRRjVCV0urEcPltTLETgZ+HzTQvnzEvI4ZtCvrJTrBjIDaXYklCu+9kvEZDNMavd6obROsb2RTcvTFOD+fe8Df9zGuhSlnyX2meqLU3MCGN6b8RoUTDeHZ6lPughmtCi1Akh5pqkPsIXsnsRGIJBRaCCQiSSCwicQjnlczGPjFt+QWpBan8fNxqX3oQsQlyp+3lJjc8J9vfc5vYf3l1j5+1grqvfMtVQI8cB4qs+jxgg12BrScXD9j7+ganYE9u/4nmAv2GUDea48Znu2QHF6FIJbea5OjFXAVKPz7xd30Eu25E+J4VojxgpOcSAXznuwTSZdcOLneNYCFy7QT9Lm+FAztxX98/Dk+sPhbXQSkAAAAASUVORK5CYII=',v_pig:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAACJElEQVR4Xu2XMUhDMRBAo7g4ioO4uDm4ddS5IIJLF8FFcPmT8Lv8QaSjiINLPzg5KLgIKnRQkKKzjqKD4Cg6OIibHSuX/qSX5JL73xYR/A8+pOnl7pK73P0vRElJScl/Z8Q+gHhxvovn0vadI1METt8YVgbCzb0DU38SSYeKOqIMU/qwLsMBzc19b1it9BUkkbEwhLMRpM9mNKhJLRwERgd9AtWK0AtBAfwWwoknCzae6bAxHJCxSaJeHign0MLm4Zlr8+PTmasnkQ4h3gDM27nkhAAEDAUYMGY/HNkGKOMAecXsqwM42cygN4GgbhJZB+RRE0c7CJ2Xd7GZNvgQSIZsPISRA2QhGhLjM1NiN952whuuA78AXQcQc7U10o2n1rExn1cuWAd8huP0RP6VxqtahDIYkrMdVuhb4It/3p3llbNvw9/PAR9UofkJ/iTMGokdOzDcXN8ibdWPdtyKGWjFgBECiI8EdzFPO71sXWkn8Ngghx7tANRpKJXgRGd2uq/H00aXa0taBo8N0FrQSZVj7zshVC0MVDKFL/64YenTzIDNyatsvWN6Xzjtjmg7xKEMKqhOCHgdsKFadAifQRu2FANOkZqcoG1nXbR3/I3cL7FBwHj34VE+cvz2GnyU/NfFtRyHtTMUNa6cK+IEG4Ln8zbnJ0nedWwSOl84vvgrsjxQV5VLRvYEQAE4gXe0f3tK7npjYcWY54wPdA1t5dxHqI9vly5xIuvb9ZsAAAAASUVORK5CYII=',v_mouse:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAACxElEQVR4Xu1XQWtTQRDexvbiVakeJcjjtaXiQRQ1BVG8SC/5Ax4892YlxB9gEe3Ns39AsBRKwYMgqAc9iVL7DJKKJy167UHRyDcvk87M25fdkIQi9INHsnm78307OzM7ce4QhzhgTAzCn1bPdmLmZ+130XYnYwxKJNVUjVvtbFATCpWhVo8AA3tg2B1bFARcPu0/59ef488ViLWjggWLNt6+9Dp28fyC+/k3zufHKs493lgrTN760HKrzYbaTE8Ak+/u/nBJtq0DLZ1x09PH3cVzC1EK1jdzcp8dK4IESPI7S01aPJvqaGd8zIaL+gePVpSISd/OEWijDjbySDXNvTI/426v3Heu2ej00tC6a5yQXIUsWF+6qbhry3fV2BekiBvGrcW6mv/q4b2+eymtA0xsCSWZDzb6a11BZUK8AkDOxCHCECAIkV9bbnhFFEoxk4N4WHLG3HxCQWePE6igwqHIrP0+0lswKuIygIsLEnkAIvCDFDEuSHJwFEqxr4SOCr5SfODX8f8joH71Oj0hxM5j0F3Ag3GeP8DpiDuAOSkNudmwZXQcQLZx5oFX9QPSA/LCQD8gkVRP5MPNF/nnjSv00Wp/1/NEX8E2bCaoIMRLwN6Mctwjd8593d6hhyHf9bMhUagDKJn1qT8F72MHkqAf4Anf9W6LEKCOQBqVtxcWIoCsgLlTZ2jJ1pf3Sg8EwJtyI/Ye4Lib4CywXa/taqmD6eLaBR0TjOdv9ntJDjZGmf3ov1BlbXYZYtv4qD8mIFcZwllgwFlAwdxsdKQIuYFYcQQs/JTt0IPvnV97fR+e//TJM/rONuS6aG8OSs4kVoQVzpuBuOAR+NIpBliXTDm32u03arOXiNCW+2AQsrt44cmj+52TD9/28hpSVtbZDt4jFoIewCR5ZiAIGeeK6tsx1Y1uxQWCHmDYwAnVDSvcgtf/A0Wv+u4AaNVlAAAAAElFTkSuQmCC',v_cow:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAACvklEQVR4Xu1WPWgUQRQejxQWFhZaCEElWNylCmpAiIVVuOKCtWDlReQEPRBEEEVFBSEinAEPMYeNIIKNJKCksjBBLMRCvCiKCgcBtYggohaufC/3Ju923/ycWu4Hw+7Ovpnvm5n3M8bkyJEjR45IHB/fk6CFzGPt+gIm/f56hppPRKydRKEvJcaYK9OTRJQehz786xcDMQOuzz9dZ46ZpH5ir9d8+f0S/W9ce7I6JgJRRkDM+Uv8NwGS+FthE3G0Hs6ucf36mllnfaJs+0JCvEcAcibtgUIq0Zh9RJ+fOx1japOJT4TTCV3krQd3Ik52FZsHB82Z5oz3+MgHtPPVVt4PuQR24lItGyHYmQFtpRt+f6EmRfwtOcDkfDQWE+XE+kDrcM32V281SQBj8U3HlEr76LPdfuw8ArbR7Ih8bmFtbGWM3gvYBpCBVAPI5YSSRCIt0GVHqIxRpIDb5oG0H2D7Qa6tGJPL/vQ3g/s1H3BGBoQcKleS4tAIteTnCrXRoWFqeJf/Yu0+vXup1hE1DNnhXOfN/SG/8PkLw1uM/vW8XeMlnJkQ6uUEz9qLNI7T7PiO9fSO5/zbH7af7RihXXCn4rkF05663LPNdsvv3sgETOnAUSsQgmzkcOiNbMuMoTBUe0W8QgQgye9dvZ0Zdn7XKPWp5EjLLz6qVGo5RiQ0jpy1McvAll+onjQbt29RJ1v5sGzOtaZ6M153MfWbF9XQUwUAnBdQTBgoLrLUakDGoyrYBadhV9wHLyQyQUkxPsjCE7oPBAVIxN6KQqQSUQLIJ7qXDB+q+w/a36gvMUKCt2JJHjp/ZFCuoqglsTvmBCbgWiDfuc/15Hriyv8SwWt589Rpt0IPdhe3mvvT2YSVRtAHeBtjfECCjyvkB0EBnBOKwzvt/EuvnqtrT9uEyIEoASxCsqYnTztcDDnwB1OJvowtOcMgAAAAAElFTkSuQmCC',v_tiger:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAADHUlEQVR4Xs1XPWhTURQ+FgeHjk0ddEmWWqcugUziIF0sjsVBURwzJNVFkShSMygdTDpkkpISp04iKkU6iFNQEKdEl7pU0P6IY+nQJ+e8nPvOu+/ed+9LI/WDSx/353zn57s3pwDHjBNZ+K+VZgLf/S+6XzLZdgLJg4M/3iOLs05kJWdHR+LEsOQjceKo5P+FE8dahpGQM7KWw5d8zHkFAIj8SXvFZyvhx+am914vBxBnCgVl1EQg5+ReF7wd+Fc4qRuuzJZiz+3yu+6RnlSXvZhx3Nx8MKF82vm2DXeeH0Dnw/uhEnD9wkXoLJ2N2auvjcWCUhlQ5HtldSA31QKArUyiMmJgMzcBUJt/BAClgDObKEEMe2XoLLWgWomcai7Pqi2N++v0vXB7Us1VH++qb4peBGRCqgPV1iKdYVIkxCEJJRrPtiE/HjkUOrMIzfJDawljDmDNw7QDHVbR7ny2GkgD6gltYiBKW1GCCOoaYk1QIHSAyZFYkHPkGKkOntOzk5uahNr8IdlE21YRIkJhxK+hDlv6bfMSOjkiccfpNqDQhky7DaboEUYRsroRKrJiO7T96Wa6HrR9pnJJWG9BIqUuYoa2L003iRLoL+Go4RQhQqZMZmH6xhat91ejp9UGfW9aGZQIjdEP6jl9/pIiRuNpTsh1+u5txHSjZ8GsARbSAJKQv3+9KcUScPpyF/BcfzUSqTrnI2DMQLC/Gx8v3wY0tPlzhRma+3mvToPXeV7tt5yXP9H2hmT9YxSh/EYd9DaoLL+/9mj0r1bCMmG6GSnnrUhkwRIBRij3GrOHWTOc1xsU40uIHjZfvR7pLaxemSN7eodlbbekp09XGkM5c/fWgjqnEzOsDkjoafOFjVQivSMSkL2ifk0VBs8w33VbENIxZ1suHyjqcLQ3IoZim/ZwD8CZw7/58UPg4XcNARLkPsLEPSYnbHCXQEUcqtgbxTbkigCwNkcpTz71YWfsFCGnizWwn6+l+nDqe53WuTvmenMZEPgjh+u45swAe8+sSCBbb5NQUYTcbsoA+FdRrjszwHD9i2VaT7u+nJm/VauyK4IKcwsAAAAASUVORK5CYII=',v_horse:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAADLElEQVR4Xu2XMWiTQRTHT1GokSKB1iTQQUqLIFqxFqmQQYtEFC0dHBw6lE6lQyqlFMyg2MGChKoZShfFqThEKBEUIhSHDLVqhiqiVMQh2LTVBg1oQDDyv6/v63333ffdpQ4u+UFI8t3de/977+7lhbE6derU+c/s0PmPx7qrNCeVXdDOB7Ws2eUnAIYSw6fEKVWdiFrX7PQSIBoKNXTxaRAj7k5mO2s8BRDknN5NqGWNbwr8omMixISaBNycfs5tdrQE+XskbL2vFEts/fsvtlKu8Dl3R62UmaBNATEyleSOz3a1OhzDOWjet4ePRxob+FxTtBFYrbxy2SKnfqjWqVBGAKd5cqJfuYCcI+SmDPYe8rw9rgiQ83Kx4LIvOkW+KfQExu+9xJ4CLDDfydJzM3wolzrBBnv5R1cdUaZA5VwqSCx0PsEtjlyI2QKevA/wz5f6htiVnjxLz1lD0fgiS48fUAbMUVoVVcwTEkC0t/XZu5W5sxkNiLifeeco6Ua34OJohr90YOdAnk+pUGEkwAQKuwqcAS9sAbWEXwV2iVyroOfhlv2uG6GtA+DxlHWETVHNt9KTd5lQCgiVtk7savCzY1FzdIB///Pji+P5h/w0O9g5bB84hJ12DueByE+lfoeAYmGNHd3rzBfEQAQ59oNEANH55LEN9qLjDAstVViRrTlM2AI2G40qCoYoQnb+NJniBs6NxR2G6DlEEOu5ByxU2uBfs9kca2hcdF1DV4tFDQfKJ3Hk8rjvzr148/CWPVQ5mWCzV/tdbZ3rDAgt19ZvfmaAXU9OuPzcGLvGn/mNEU3lnLKnNGoygV8rpkLsHRdef6x2H29T+jK6hnKN8DqQyDnAYRZ/eJB/L7SV0NQ5IGFywYnFotsXIEItmR/yHGwAEfBKoW8ExN3D8O1ZK8R+YA7mUhQAIoB2DfZkIdoU/CtNp4fYt0fWbYEIEkJ2tYcw88xZik2hdV+XZ9gKmtVw0G7nSARuivYaUsioI9rd2uOr4feneT4ungVq40WWCiV+VbUCAEQcbt/6gXq7rI6KPIdqAdajXUfrDug/hLEAEiHuQP6TKh8u0/G/xvF1FrLsEnIAAAAASUVORK5CYII=',v_dragon:'iVBORw0KGgoAAAANSUhEUgAAACAAAAAoCAYAAACfKfiZAAACwElEQVR4Xu2WP2hUQRDG50LAKggShIDgn0YTSCMWFmmUcOBhcQQRIgiSxkJIgpxNBAvBazwkSRUhhIigIBKukAgptPCKgFYqObVQkWAgnqJgY/Xk28uss/t29+2TQxDuBy933M7O9+3M7uYRdenSpcv/wmTxeIIny29sXC6QNNm8q56Qidg4SY/PSadWkpWn12UAk+aWLrWHJiiz7KFFyDzza+sFO9ZpQKITENG3rS09ZLeCkyNmz8CAMS9EyhGTHKklVBwmWnvlnp9zrPCm4tTyGpAoM5JIcZ+oJFwBF5HiNj4zzlOQWjHzl+KY58upK7DRP50MnjvVsZ6HTDdbmzTUmlXa6g/E8TnYv8+oHAIZeywkAORcOzePwUSBxV0GQP3BhPo8fPK6YU4ZsloiRd8+uabjy2eXvAsLGmDxanlEJZipN/4kXXyealcwnk0Uh6l577HO04syyCoYpfWAajQdY/hdrjyFVTFoq1PAGyKrrwxE0AL7ySuOfOlNaLnkskrsnip25jnjrXalNiG34V8fQ7Te/GeU595/cdpscXU/0bFH5m+hi2uHHl59ah8wEUnAszvz0eJS07gJfbvexcLRdZpbWVZDU2MX1PfmgYXoFMZNKHEeyQ4ij726CWNzx7yQSlxvPwB5hq48VN83bp7JfiNi4RO1VSof2o7yW3+/l6hSUi2VRpBr9/n2tfzy9SclHnwlwwQIg9G+Bv38EqVPo33viGqr9PHzD5qkceNd8Gvru3oYbwuk+NNKScXzpssCmxLAPEx8uDWuKyFbieoEKwAgzlWYGivRjdszQf2rF6s6HnMPXr6v4+WiuDqZBhj0v7yyrI+cCz6ORNvtfRBBsAXsHiVkYirAcOXsSgJuTfAYcr/YyPTIr4g1tXFVAKIMLyrqHpAbB2ayjMw2djmNykry8YwyIMl7IUlcl9NvVHCdyEoDeF8AAAAASUVORK5CYII='};for(const k in V){const i=new Image();i.src='data:image/png;base64,'+V[k];CHI[k]=i}})();
const SHOPD={
 '간식':{av:'kv_cow',line:'따끈한 군고구마 있어요~',items:['gogu','hotteok','gotgam','gunbam']},
 '연가게':{av:'kv_dog',line:'튼튼한 연 사세요~ 높이 날아요!',items:['kite','taegeuk','bandal','gaori']},
 '돼지':{av:'v_pig',line:'설빔 맞춤! 곱게 차려입고 가세요~',items:['jeogori','pants','durumagi','chima']},
 '쥐':{av:'v_mouse',line:'머리, 얼굴, 귀, 팔까지 반짝반짝 장신구!',items:['hat','gat','glasses','earmuff','earring','tosi','band']},
 '소':{av:'v_cow',line:'눈길엔 역시 튼튼한 신발이지!',items:['shoes','jipsin','beoseon','gajuk']},
 '호랑이':{av:'v_tiger',line:'어흥~ 따끈한 먹거리 있어!',items:['jeon','tteok','soup','yakgwa','sikhye']},
 '말':{av:'v_horse',line:'눈송이로 이름표랑 훈장, 메달 바꿔가렴.',items:['nametag','hunjang','medal']}
};
OW_ITEMS.forEach(o=>CAT.push({id:'ow_'+o.id,nm:o.nm,d:o.d,cat:'deco',icon:OW_ICON[o.id],price:o.price,own:1,eq:o.slot,wid:o.id}));
CAT.push({id:'sesame_oil',nm:'참기름',d:'고소하고 미끈미끈한 참기름. 꽉 끼어서 안 빠지는 걸 빼 줄 때 쓰면 좋아요.',cat:'deco',icon:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAA4ElEQVR4XmNgGOqAkRgPeOkp/cembtulewT1sxBjAQismmaEojQs6xxRWpmIUkUBIOhFGAAFU10QG5jbtO4XUcEDAjT3Ac0twBlEuFIOLoArReFNRWlG34iK3lnnuHCqI5hM1bQk4JpvXXuBYtC5R78YjOQgEY8L0DwOaG4BwSACgZIln6AhgBrWJiK/8AYPCBBlAQhsPXEAw7B6HwPqWQACJwMC4Aaab9hA0HCSfAACxBqKDIgOIm8LBwwXm4gQ9gRRFvTE8IFNwswHhC0Y+GSK7mpkQCgXE4xkfGXMyAEARIoxChIkz/IAAAAASUVORK5CYII=',price:0,own:0});
/* 꾸밈 이름표 12종: 그림 한 장(세로 시트)을 실행 중에 잘라 씀 → 임베드 이미지 1개만 늘어남 */
(function(){const W=124,H=54,M=[["snow", "눈꽃 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["plum", "매화 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["bamboo", "대나무 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["pine", "소나무 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["maple", "단풍 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["lotus", "연꽃 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["cloud", "구름 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["moon", "달밤 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["wave", "물결 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["vine", "당초 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["knot", "매듭 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"], ["flame", "도깨비불 이름표", [16, 19, 107, 36], [62, 53], "#4a3040"]],sh=new Image();
 M.forEach(([k,nm,box,an,col])=>{const id='nt_d_'+k,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.complete=false;cv.naturalWidth=0;NTI[id]=cv;
  NT_DATA[id]={nm,img:'',size:[W,H],box,anchor:an,color:col,fl:3}});
 sh.onload=()=>{M.forEach(([k],i)=>{const id='nt_d_'+k,cv=NTI[id];cv.getContext('2d').drawImage(sh,0,i*H,W,H,0,0,W,H);cv.complete=true;cv.naturalWidth=W;cv.naturalHeight=H;
  const u=cv.toDataURL();NT_DATA[id].img=u;(window.__CAT||[]).forEach(c=>{if(c.id===id)c.icon=u})})};
 sh.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHwAAAKICAYAAACygp6YAAAexklEQVR42u2df2gc55nHn1m2pBe1F7l1XaGUnBC5q1ATZ30YE3yhGQUfp5tVgzCpK0yjCv1RXCOCUZNmD0LOFwq3TXPCBKOY3mGEY4yaC0I42mXLhWgdcsYYcd7aPaFyZtGVRKiOe92ksfFxonN/yO/43dn58c7vX98PCGlnZmfe9/m8zzuzq/edIQIAAAAAACCOKAVZRRQyIlopyKqqqir7O2sxyGVJ9gtLy23LXlhaTnS2B1b2NGQCy+jlD1VVVVV1+cNkZjkrL99T+eIosB1HFCQrklIn1mCNTk1seWg7XmupQgeLajvRDE9CPVjZmRdPst3uOC2BinM9WAM1a7gi0iW7c/YLS8skP0hU/4jopyND2jbVRl0yKuxAtySJVCqK7abl7fJXrixTcc9QouqhFGS1cmXZtuEU9wy11UlPXnTH8oNEMre8uGdI9XKBF8V2M/VlmpaHNNlW74tjPfhyiySirxl++tK2/Nadzvd3f75zGbbzZ7tpeYheWFqmn44MaT0Ve20n21Q4/7nVaMfj80v4FicCzoyNaA70pyZR6Tk72Tw/HdmWfmZsBNGPgPH5JcOEY8tdf9NWbdQlo9ZidkAQrnT2u7hnqO21CLZ9PjufG+0QmR6tdCMfdl163u0BzoyN0MLKMqIfAQf3uu9lXf3zBLKjZWHF/XVUDuHLFhAO4QDCAYQDCAcQDiAcQDiAcADhAMIBhAMIBxAO4Y4Yn1+ig3uHEL2I8DIAIu/2oJAeHV7GFAoLb1y/qf199aUJImofJrv7x3MwESBXX5rQYsy7YBQe3ulfl66XbTTPmjUC4L/oqy9NUOXKsva3nSNPwo1GQbLx6Uy26Jho4Fy2k+TyNPNET2lpXWUtzYziniHhrn3iiT9rez33wX+H1iW6We8XTurNxBpN99KXtTzSJ+RSclJYkTlnoszU2xsOm9kZNEZSwzwdOam3XXI5yWzX+DUhfa2lquwnzG5SKchqaWld+wn77g9O6h3EbUocfw5n05D053SnrcxqvnQY58awM9ttvflrJP7aKRK8ZkfY2a3PnKju7eKk3qm61VhUwv1orGHXGzcTBAAAAAAAAAAAAAAAAAAAAAAA4BT8rzljsu/ULiX+oXWBlD9NmcCGC92pXdJ+kjqEKJBGm5ZM0NfF7O/MNlq/dhqXIBrVRb122LCOce6e3TZayW6nC+UyHSyViIjI7G8R3lmcp2+NjsUmO1j5K2/20m8rT9NXi+ep+OyG43oFgUisFspl7W9WD1Z+frl++LhkJ1tkp/LgluE+6qt5emdxvmP5t0bHtPc81NtNRES/2WiZVi6Ibeqr+TbpvOzxA1+IpDxmsTIqj778Ro3WaK6AcIab7XT8wBe07flC6SuQ+8M0/fGLM4bS+cpbBcmvbViw+Earf21Wr6DKYxcro/JYNVqziSFCzzwx26lZZusrkvvDtNZY/vjFmQ7ZUcAHSx7c6ngdRXmcxEqk0RpJz4nIZucMvjtfKJepvip2P4E/fnFGq0BckAe32uTqX0eFaKxYefnTKv/alwzXZ4LTi5C4XbjFEZFY8Y2yvprXXrMEtJrnJ/wYK/1BiIgql8XuNVLcN0KVy0vab+AtVsV9I6bdvKtnj+qF63deX81DXAwahpEXV4+iBOkFwiEcQDiAcADhAMIBhAMIBxAOIBxAOIBwAOEAwiHcEfLgFhX3jSB6EWE2AEIE1081gvTo8DLuTlj4+kbnQ1T6uhH8KFjf6FzW1+vjU42MZPtagVYPLHpuBAE+1chv2Qvlcmal+1lvEVdCGT5bX5OCqCiTTUSa9KDE2+03igbnZ2MXdeT6qUZe8WuSolP6ujdjc0rRzxQJMrMjI+rpukpBVo/KA9pP2NOCo56bHvoXL9VGXeKnxLBJipU3e4WmyvjZvYed2fqpW0RE9z34etvrhXI5nfec4Vs0n+FhVDbKpxrp671Zng+9/rHo1sO++0LUd3iIqrHHIsONXqe93lE29kgrH5esQ2MHaOwAAAAAAAAAAAAAAAAAiBwOcSLq/M431sNrMoBTH3mnO+4/Odi+fIpUiI9OtFMfkujO9TvW05xahfQQZbv1kXfSRVxbbRru/NHBfliIADc+JLsuojm12vbabD2yOx5dut6X4TNPnHQRuGiL90WbXUK2CbfqIvQtB8QL0YTNM/vKFKldJi2kSfdkP1cb9qWA//j6Wfq7574bemCiOm5QZXh9uObonJ7Xd83ssp5frhRk9alTfURE9Kv1Nd8q7ue+knDcIMrAvLx3ZJWsEpb57bhK15+TMbguWQhdtNldFLBWBOLNe0fW/fumzewAIHy8JGDei+zKytuIfgQU9z7jWnoOspNHZeVt170r7tOWMSAcwgGEAwgHEA4gHEA4gHAA4QDCAYQDCAcQDiAcwh3x1Kk+Ku59BtGLCC8DIFyPeIH06PAyxMl0wJt+tGr30S1EOsb85e6H3Q1itJuz5Jf4j9Zb9GAEz8GK6rhBlKE1e0/fe7TuvEu3mmPGljenVpHtEcNEGyWlUpBVqyw3PIencVpwazZP3Ue3TDOLrU9CPeySUpkiVfiGAKLTUJOKkVS+a0wCIhM/Hd8BIq3TgpWCrPLSW7P5xNXNLimt6pO5ud0sWN1Ht7TMTmpjdpOUmZzMzwcKNzTIoHQAAAAAAAAAAAAAAAAAAAAAQBaI7H/BWfifdBzrKEVRcKUgq7cO92qvu85tpE56EHX0w4MUdsH1+0uj9CDq6JeHnNOC3zrci9EiMWhAbj3kwi54/8n91HVuo6Pl95/cn4qGFPc65sIqONtfc+oiERE9ur9P+yEiak5dTLz0IOrotwdJpOD9J/dr6/hl7G+nsPfqf6cJv+oo6kH0fG445YI95ciq4M2pi9Rfdv6Eo2apZl658nAqZPtZx+ZUjew8OMF0jo3RQ+naLhqUHrr2fsNFv9fTUcjm1EX3+4tl3+5jHZUe6qpukpUHIiKFrCcROvpYpu9a2EG80lXd9G1fccWvOjLpZh7YejvpYp/D77aytMtJegPqqm7691Qjo4NYdTUgnuS9tLSFlfOIYAQc3Pu06942B9nJY2HlvOveFfdpyxgQDuEAwgGEAwgHEA4gHEA4gHAA4QDCAYQDCAcQDuGOuKX00MG9TyN6EeFlAITrES+QHh1exhYKC//devsIi4e4ByT8ZjA5wWLlTmKZtXKvd452+XJfj3/CjWTzk9seOreRiAA+tEr03PD9RET0eu12YsosEuvfrW9Slx/ncP2wV30BiLZfP7SaHNlE238nocxOYi0yEUEow391ri49cji5k/xYgJ7/ze32FYPt2ySpmzdyJLKdownl/CRD/eT0uE8IfG74ftNuPK6ZLhprJzcGyLuRTUTaFFgioua5jbYJbnG7kwObLiX336b66v1t0h9apViWN6hYC38OrzbqktFUYXZw9nccb9tRbdSl12u3afdf7GzL6LhmdpCxzjktiJf1cZDOLtyY7LiWOahYu77BjL71JeWGPEm7XVisYo2b+yDWAAAAAAAAAAAAAAAAAAAAwAr8lyeBsXJbEKUgq5/OFVRIF4vVmvyIq1g5eU9OZGenB24K79RuO8j3N1ZKQVbnj7WE45rzsyD8wdnfRET6ZZC+HauZ7ptaXGa6b1LvRJ70y4xi5aWhSGYZPbm2PeDv9MBNun84T7drW23LJtd2Gg614UUbMXaiO7VPInQrndE7kaeNuS3t9XSrM8YsvmMnurVk4mPLlpnFuWOYcrVRlyZpW7oetsxMNgieaqMujZ0wTiq2zCqp8l5ap1UWGxWItUB06dSWxXyW88uDiJWp8Mm1nWSU5axbP3esu2Pd4RMtsurO+RZo9P4scfhEy1A0g62bbu3siNXhEy3bpHJ8Dudh53C9+Jnhrc6WWct3CNYXxOh9mcxuLlbsom1jbkvLbqNYTdfylklld61keg7Xn7f57LaSxpbzlYFo8i1WM8NbbcljllSOzuFsY6Pzh6g0fcEg2zpW07WdRCfEYmXVUHx5jJVV9wKi6xmMHPjyGCuzc3Xl8iKiHwHFfaOaEyv5Rri6ixNkR0vl8qLr3hX3acsYEA7hAMIBhAMIBxAOIBxAOIBwAOEAwgGEAwgHEA7hjpgZ3qLivlFELyL4ARBOcT1GCdKjw8v4QGHhjeudY6jHH77395nrPTT+8GZigpak8urL2rjeuU3h4Z3+delGsvUFmum+SWeu9yQmgPPHWoko75nrPXR6wD62do6EhZuNgrQrQNyCmaTyui2ryHw/4QmB888MqPqMZjMkjGZNsPVx6DZZgKzKIrJNmBktMnuXL+vY22vBPNWo7eLBZqprHDESGseunZ/xo5/qxc8AEs1sV1fp/I5FZjXGaUrxvXnV7RdA7Hwep3nrQcbW0xcvZlkc1+xmU59YRrPfdjMuo0CfxXbLRXH9kBv9VFd9l87ExyFr9HelsJqMF3V5nczedVNWyY9ux2yqa9y6dF4ym18tMuMyyrIaXbR5Kavrb9qsZpjG9WF1fHn5zI5beYOMreR3i0zSs8CSUN6kxRYAAAAAAAAAAAAAAABA8sGtuzMULKUgq3dql1Lz0J1A65HUYPHlVQqyqrY+U/XL0HhTEiylIKufzdVU9tCYO7VLqtr6TAsUvz7zjTcNwWJlZOXU14FflwTZfviwHcT41rGSo+Vx5a1jJbrv8UeIiOi+xx9JXPn98pFLc7Cqjbp06ETZcptDJ8qJG0nixUfeOlikWu2MBTMNV+9JKOehE2Wy8+HLDfKtGK/NxTZAZ4YnqP/kIJXo/PaCX52/t/LuzNf+k4PUnFqNdT34+nhFsmr1/ScHbXfQnFql/lPHYxmg5pHjlPQ6uKmLVZan+qEl/aeOU/PIcaHtsoLk9dyWpWDFIctFLlRdC9e6dhOpIgUAwfRcZj4Cu2hrHjlOb195F9GPgGf2HHDds+YgO3m8feVd170r7tOWMSAcwgGEAwgHEA4gHEA4gHAA4QDCAYQDCAcQDiAcwh3Rf+o4PbPnAKIXEV4GQLga8XLt6hrR0TH623/+F+qanTfc5tbRMe1vbOPvNl7GEQqPabt2dQ2pFWMe3T3g35g2vewfPD2s/f3G+Zrhe/htjAbQ3zo65ng/ad3GS3x4R11+dOnVRl16ksZUvqD8wfWv9cu6ZuepMK907LcxNk9vmLzH7bGSuI2X+Bi58uUcfuH7R6Qnf3bK8fwrVpl/f/8/Otb91bxCjbH5tvNUkHTN3juWUeDODE8QhVSWIOJz4ftHgn+qkSjGLbgaybnOKIBmF01h4TU+oTzVyBFjFJunJiizpOqvfiOfLhxifDJ3h33WS906OqZldpaeNJDJRyrgsRIZlw4AAAAAAAAAAAAAAAAAAAAAyAKx/F9wGv5fjf+5OwgUTxL/bx3nOkhxaq1KQVYrV5Y7lhf3DCUmU8KsQyBewmqt+uPwrDVa6lqjpSbhsVlh1SEQL2YVYI9N8qvgSkFW1xoty0DFWXrYdQjESxitlQWJ/VgRV+lh18Grl7zZeWFmbtHwDb/+5Sfa3zNzi0QTo2pUgU7DBarT9zjxYnRez+sLYLZDxtcfe6DtADNzizQ9MUqnF5cdV3hydMjxe9weKyjCqMPk6BC58WIk3beH3Kxf/8Txe15+bbuxsAKywrLCs6tbVtnpiVF6+bVFV8cKiqTVwbNwVgEvAWP7sQuol+MELT1udZieGDX8qCaJnMPtWisInleeHyUnXsw+l0tOLyhefm1ROziIVy/DvFh9CSN0yw+jLH7l+VGqrCwj0hFQ3DtEZk7svnHLue1eIDs6KivLrntZ3KctY0A4hAMIBxAOIBxAOIBwAOEAwgGEAwgHEA4gHEA4hDvi5dcWqbh3CNGLCLMBECI4HsTI/+Md0qPjlefdjScUFn61sU6LZ48RP1GuuGeIRr97AtEPCav47y70+SfcSDYRUeXKsjYrEuLDla2PP5FY/IWnCxtNgSW6N9NhemIU0kOUbRR/kSnDOTvRVtOP9POZFs8ei3XQvKyPqsyLZ48JzycTmatmOS7dbNC71YHNZl/4SWVJoeJIVXg5j1EvZCTbyzH8wm38rTI9H0RBg79Tg6IaH8NsOc8xlZe+ePYYOduXyDF8qGFAs2N9/eJF9DziFelrP5LUD19tC4j64auq9LUfCR2bZbRVN+71GFHgOf78nQ2MJrzz66KYr61++KrKftzUS6TMbo/hV5b7HX/JS/dSbdQlti5pt6ZSCrKalDKnMf4AAAAAAAAAAAAAAAAAAACeSMPdo4ED2eqHr6qQnoGshew0Ze3tS5YiEyUbLdJeNvsxihWT7bfwXFAVqiwpmZIuWlelIKuVi+W2ZZWL5dBilQtKNtH2kN4sSHfSwKuNulTcX2pbVtxfCm2IUi4o2VrrTbl0Nw2cly4i288YSk4rJ7IdLz2sQftRoW/gftdZJJZOegfJqeyCUrLdtlEtazM0RLZPMqyuvBQ/66zfv/4YjWrZkXTxYcq9Co2OPk1ERIuL5+3ftFEl6lWyccW2Ub03BSmIOt/df0cvwh9royokXRLNbMfCs0bQDXxD153rj3V3vZ10STS7QTIanZ3wvK+tDoSDhwTMe5H9zuVFBD8CvrVv1LX0nKushuxIeefyouveNedUttHnTpAccm5kV5aU7W4FpFS4QWZDepqF93be16Q4gvN4urt0TjpkZ0G4SaaDNAv3+KEfJFE4gHAA4QDCAYQDCAcQDiAchCu8F/84iRIvAyDcj3iB9OgIY4jTjRtNg3cPIPhRYOBi165+/7p0Q9kgXm1A0JGt8Cjuw71ray1zwvyos+enGjFWVk5JYVa8sqT4Lt1uf1E2Mj/qLOookMmEXgh6IuINg+uOqHsUr3UOZDJh0BhNNWYB8PO0ohRklZe+a2stssdHhFVn75/DA6DaqEtG4+aCqDjL6KgzO8w6x5YwbmTj5KlGaalz7KWn4RhJLg8AAAAAAAAAAAAAAAAAAEAmEL+5Lkem/l8bUwJzohRkdfMzte0H/8qLXnYgTox2DOnxk+2LE6sdQ3r8ZIs6EZ55Ur/+v0REJD98n+k2T5bq2sEulGUJ6/1d78aJ0EWbUpDV0x8sd+yYwR9g8okhujV8vKOQrPAXyrLE/4317tZ31Y6TEydmF3F50VakX6ZvVRfKsjQ1v6m10JNjPZK+xWK9+/VunHjq0q3oqh2nqflNtVke05ax16x1Yr239YF+Due7dKPWxHchk08M0fhcjT5Ya9ETA93aevb6jflL9IOxx7He4/ozE8PkxIlZly6JfrA3o780j8vnkOB7ACusvoQRfqoRxCajMdh945ZDFqcDUUd5P1oViKdcX4U3y2O0sLKM6EfAwb1DrqXnIDt5LKwsu+5dcZ+2jAHhEA4gHEA4gHAA4QDCAYQDCAcQDiAcQDiAcADhEO6I/tI8Hdw7hOhFhJcBEJYjXqxGrkJ6dAQyxEkpyOpCuUwHSyUiIrrWWKMfjD2urX9j/hLR3SlGjI71OrA+uPWikxUkK9laF1Iq0fhcre0g7OBsoLy+EFgf3vqu2nGqvNlLxWc3bIcp5+1kExEtlMt0cGKYfs5NZvvOjy90tLifv/Qk1oe8nskmorvSZdXxRASjDD/9wTJ958cXtGU/f+lJ7aCsMHFe31U7rs1yNUK/Pgn1m3xiSJPNY5Xphlfp1UZdYufug6WS9uau2nHthz9v8L/juv70B8um5zl+fZLqx+SKyrYljXd4UAqy+mSprv2koY5KQVbVa4eF6pK5uzGxoNwavpcpabgrlVKwPndnVri+58ItyDIoHQAAAAAAAAAAAAAAAAAAAACQBTLzv2A8imubvJNAiQQpboHV7gZ9crB9+RSpUZfPS6zcDuKwvV/66Z98RVs2+eLHpgcwC2xzajUy8UpBVvXl0dOcWg29bF5i5dSLUIYrBVllO2Q74w8y+WL7+CmrwLLlyhSpUWXTtdWm4fJHB/spTo3QLlZOvTju0idf/LijJfGv4xxY1uKVKVK7TLKpSauUxEbo1Itll85aEduJviVNvvixr1365i++3TG2rOdv/tVUgtvt+XpEXR5WFpFY8eV348VxhrOd8BcJZgMAT//kKzR5t9Ady1/sfI++4EZBCWL7uJSnaRAr/XnaaD9Gy1xftPEZXm3UJV4uW/5ybaJjR32/rND6Y0XTA+nXY3tn278yPNcW/1eG51xluGR10WZ2rph88WP65qmBtvdMfPI7mnvgy6YH0q/H9s63f//IGtl5sZMuubtK7xQOgocJt/LiSrjd5z3Ijla6mReRz+KOvjnTi2YHB+HyzVMDbbFnXt4/skaePoebiWY7r6wsIvoRUNw76rqXzbntViA7Oiori657V9ynLWNAOIQDCAcQDiAcQDiAcADhAMIBhAMIBxAOIBxAOIQ74punBqi4dxTRiwgvAyAcTw7kD4QhTtGj9+FpiJPhQMa7kruPfp66j34eEQ+R1uwdMvMhmvGWj7GyGxKbBuGt2TuJqEdr9o71EGXB3tZ2EKOXiWtJyJZKvURFuaz1WnHHyodvM0+MJq4lLbvtMpk1gDjWi2W314mEwhluNKGQBSgN0luzd6hS336KE8v2OGe4F2yF6ycU8suT2JUrs7LKS2/N3tGe/VWUy7Gsl/72HoE8vkMpyOrmL76tst/sh1+eSOEFWVUKsnr4Z8Mq+1tt1VS1VYt1nfzyYZvhRueMJMMyRH9Kimt2++1Dcvw53MENZOKe6XwDSEJ9/PAhOTlQGkSnAfgAAAAAAAAAAAAAANHD/mGS1frnsyZ7pp+5Tsb3534jZUU0EdE92dtMN7ernyXxUhZknz7Qq71uNT8iIqLu/ge1ZZPvbmRGupQl2VZkRTqmGmWMVAuvNurS5Lsb2uuvfm+7S598d4N++KXnMtmlp/4qvdqoS5O0fdFW+V5vRzeetYs24QxP8mdXK6FpGarl20Ub22HlzV4qPpvMjFAKssrKP9Ovah/Hdhwq0+/fKiVSulsveZFAMbTx28+m65uqJPZeZl5czx7Vy9YfrPjsBp0bHUxEcA4vrlquT0o9WF2svVhLz1ud24rP3pP+67//iL7+Dw/ebUkbbd9abV79z7b39uz+RqyW82eu6abU1q0nofz88pn+7fibefH0zBOzLNcL79n9DYMgx2v5dFOic6ODbcuZ/CSUn18+3ZTIzIsvD7lhXTh/4QOihUnnvYhcuAlfpbNukJfNd4sgPJgD/vTEfvvyVCN2AL3syuVFRD8CivtGaaZfNfTi2xcvHd0JZEf3kezyouveFf88yRgQDuEAwgGEAwgHEA4gHEA4gHAA4QDCAYQDCAcQDuGOmOlXqbhvFNGLCDYAwg2upxpBenR4GVMoLLyx+YnB0u628VXj97dgw2fO3O6McWOzc7tCzwP+CdfLPnO7u6OlbQ+i214O8f6IdhLjbUfdtvsVGhg1v7+g8gURuaMCpHuT7SbGYxcbki/CmXR9QayIm/Qzt7sty2O3PirZojEWke3oHD52seH44SqsW4q7dFbOuJVXtE5OZr86HuvK3zflq9/bnts03ZRox6Ey/dP/vK61vLhOwVUKsspLdxqwsMoYVIwdfyxLwx0VWKbHNaODjHHObYHcrItLMPnuO67lDSrGObddDj+BjYjo92+VaMehciIm17OAxblxBhXjzH6XntWnAeGfJxDuDJEpqiAFMTY6j2T5ttSIMQAAAAAAAACAMD8f+rl9XMqdxpjm3BTs9M5e4QM63T7IgMahHFHHFN+lZwzXwp22sLhkV1yzPKyYOhLOupI//e6q0PnEbPuousyoy+GlbCzGXuuS86NFiv5THlnurmxWMXZal5zblijSIp1sH1YGxSnL3ZTNa11cZfifHDjcscwqy/nto8yuuJTDbdl2HCrT5M0NT3XJOWmJeiZvbtCOQ2V67KkBoe2jyqC4fu4WKRvrzvUxdovQMOVqoy5NWhRwvPAA/fC9u1lOJZU1BrNGEuaXIHEph9ey8TF+5kSJKgfatxcdEeN4XPqnZwfp07MNmrzZ3Zbdjz01QL98b42IiOTBAaqvrrVtT3TvyUHy4EBoQY1LOdyUrb66Zhrj3060b+9rhisFWe3b1U2TNzZMtxl/+yj98EvP0Y5DZaq/VSKz7ft2ddP6zU16eff99MrV28IFdbu9XTm87t/L9lZlG+/9lOom12Q7DpVp8q1S2/ZKwf6ZZUQOnnnSt6tbW7Z+o0U7DpVN3/P7u8KBe5zGeP1GSzv9ehZuJI8dwAjI9k+6kxiv32j585AbswOaFciqoMA7XhIq76X1VS4vIfoRUNw34lp6DrKTR+XykuteFP8ezRgQDuEAwgGEAwgHEA4gHEA4gHAA4QDCAYQDCAcQDuGO6NvVTcV9I4heRHgZAOFpiBOkR0MoQ5z+68ZNRDomGLn48107/evSITuZjcAIoekpf114Avf3TAD/1vhA8iXDRXYUdz5nc/b6nPvLmcTIFs5wRhru5Pt/tJU62YE+1SjpKAVZ5aV/jvKZut97Jr94YRmd9Mx2QyafZMCfmvA0hwxKBwAAAAAAAAAAQuL/ARUlaNYMxEmpAAAAAElFTkSuQmCC'})();
Object.keys(NT_DATA).forEach(k=>{const n=NT_DATA[k];CAT.push({id:k,nm:n.nm,d:'이름이 이 틀 안에 들어가요. (최대 5글자)',cat:'deco',icon:n.img,fl:n.fl,price:0,own:1,eq:'nametag',wid:k})});
SHOPD['돼지'].items=OW_ITEMS.filter(o=>o.slot==='top'||o.slot==='bottom').map(o=>'ow_'+o.id);SHOPD['돼지'].line='설빔 맞춤! 입어 보고 마음에 들면 입고 가세요~';
SHOPD['쥐'].items=OW_ITEMS.filter(o=>['head','band','ear','back','neck','waist','hand'].includes(o.slot)).map(o=>'ow_'+o.id);
SHOPD['말'].items=Object.keys(NT_DATA);window.__CAT=CAT;window.__SHOPD=SHOPD;window.__ppOpen=ppOpen;SHOPD['말'].line='엽전으로 이름표나 효과를 바꿔가렴. 이름이 예쁘게 들어간단다.';/* 말 상인 물건은 눈송이 대신 엽전 */CAT.forEach(c=>{if(SHOPD['말'].items.includes(c.id)&&c.fl){c.price=c.price||c.fl*50;c.fl=0}});/* 돈 벌기가 쉬워서 상점 값 3배(10냥 단위 올림). 되팔 때는 사는 값의 80%. 가오리연은 소원 할매 심부름 보상(90냥)으로 사야 해서 그대로 */window.__pxUp=()=>{CAT.forEach(c=>{if(c.__pu||!(c.price>0)||c.id==='gaori')return;c.__pu=1;c.bp=c.price;c.price=Math.ceil(c.price*3/10)*10})};/* 테스트용 1회 지급: 주소 끝에 ?gift1000 붙여 열면 1000냥+눈송이 40(한 번만) */setTimeout(()=>{try{if(/[?&]gift1000/.test(location.search)&&!localStorage.getItem('sv_gift1000')){localStorage.setItem('sv_gift1000','1');flakes+=40;LS('sv_fl',flakes);setCoins(coins+1000);window.toast&&toast('🪙 테스트용 1000냥 + ❄ 눈송이 40개를 받았어요!')}}catch(_){}},1500);
/* ---- 교환소(말 사장님) 변경권: 호적 변경권(닉네임 바꾸기)·동물 변신약(동물 바꾸기). 호패를 뺐으니 이름·동물은 이걸로만 바꿈. 교환소에서 사면 행낭 [기타]에 들어가고, 행낭에서 '사용하기' */
(function(){const px=(P,C)=>{try{const c=document.createElement('canvas');c.width=16;c.height=16;const x=c.getContext('2d');P.forEach((r,y)=>[...r].forEach((ch,i)=>{if(C[ch]){x.fillStyle=C[ch];x.fillRect(i,y,1,1)}}));return c.toDataURL()}catch(e){return''}};
 const BR=px(['................','..kkkkkkkkkkkk..','..kwwwwwwwwwwk..','..kwddddddddwk..','..kwwwwwwwwwwk..','..kwddddddwwwk..','..kwwwwwwwwwwk..','..kwddddddddwk..','..kwwwwwwwwwwk..','..kwdddddwwwwk..','..kwwwwwwwwwwk..','..kwwwwwwwrrwk..','..kwwwwwwwrrwk..','..kwwwwwwwwwwk..','..kkkkkkkkkkkk..','................'],{k:'#8a4a34',w:'#fbf1de',d:'#5a3a2a',r:'#c0352a'});
 const TA=px(['......kkkk......','......kbbk......','......kbbk......','.......kk.......','.....kkkkkk.....','....kwppppwk....','...kwppppppk....','..kpppppppppk...','..kppwpppppppk..','..kpppppppppk...','..kpppppppppk...','..kppppppppk....','...kpppppppk....','....kkkkkkk.....','................','................'],{k:'#3a2448',b:'#a0703a',p:'#a46ad8',w:'#e8d4ff'});
 CAT.push({id:'tk_nick',nm:'호적 변경권',d:'호적에 새 이름을 올려 닉네임을 바꿔요. 한 번 쓰면 없어져요.',cat:'etc',icon:BR,price:10000,__pu:1,own:1,tk:'nick'},{id:'tk_ani',nm:'동물 변신약',d:'마시면 다른 띠 동물로 변신해요. 한 번 쓰면 없어져요.',cat:'etc',icon:TA,price:10000,__pu:1,own:1,tk:'ani'});
 SHOPD['말'].items.unshift('tk_nick','tk_ani');
 const box=(inner)=>{const o=document.createElement('div');o.id='tkpop';o.style.cssText="position:fixed;inset:0;z-index:2147483600;background:rgba(40,24,16,.55);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:'SnowText','Noto Sans KR',sans-serif;font-size:min(16px,3.9vw,4.4vh)";
  o.innerHTML=`<div style="position:relative;width:min(24em,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:#fffaf0;border:4px solid #8a4a34;border-radius:1em;box-shadow:0 0 0 3px #e8b955,0 8px 0 rgba(0,0,0,.25);padding:1em .9em .9em;text-align:center;color:#4a2f20"><button type="button" data-x aria-label="닫기" style="position:absolute;top:.35em;right:.35em;width:2em;height:2em;border-radius:.5em;border:2px solid #8a2f22;background:#e0563e;color:#fff;font-weight:900;font-size:1em;line-height:1;cursor:pointer">✕</button>${inner}</div>`;
  ['click','pointerdown','touchstart','keydown'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()));document.body.appendChild(o);return o};
 const use=id=>{delete inv[id];LS('sv_inv',inv);chime&&chime()};
 window.__useTk=function(id,after){const old=document.getElementById('tkpop');if(old)old.remove();const fin=()=>{after&&after()};
  if(id==='tk_nick'){const o=box(`<p style="margin:.1em 0 .7em;font-weight:700;color:#8a5a3a;font-size:1.05em">새 닉네임을 써 주세요</p><input id="tkn" maxlength="8" value="${String(NICK).replace(/"/g,'')}" style="width:100%;box-sizing:border-box;height:2.4em;border-radius:.6em;border:2px solid #c9a56e;padding:0 .7em;font:inherit;font-size:1em;background:#fff"><p id="tke" style="min-height:1.2em;margin:.4em 0;color:#c0503c;font-size:.85em"></p><div style="display:flex;gap:.6em;justify-content:center"><button type="button" class="pp-b" data-x style="min-width:6em">나중에</button><button type="button" class="pp-b go" id="tky" style="min-width:6em">바꾸기</button></div>`);
   const cl=()=>{o.remove();fin()};o.querySelectorAll('[data-x]').forEach(b=>b.onclick=cl);const I=o.querySelector('#tkn');setTimeout(()=>{try{I.focus();I.select()}catch(_){}},50);
   o.querySelector('#tky').onclick=()=>{const v=I.value.trim().slice(0,8),A=window.svAccount;const ok=A&&A.NICK_OK?A.NICK_OK(v):v;if(!v||!ok){o.querySelector('#tke').textContent='쓸 수 없는 이름이에요. (1~8글자)';return}if(v===NICK){o.querySelector('#tke').textContent='지금 이름과 같아요.';return}
    NICK=ok;try{localStorage.setItem('nick',NICK)}catch(_){}use(id);o.remove();window.toast&&toast('이제 「'+NICK+'」(이)라고 불러요!');fin()};return}
  if(id==='tk_ani'){const K=window.ANI_K||[],N=window.ANI_N||[],cur=window.svAnimalNow?svAnimalNow():'rabbit';
   const o=box(`<p style="margin:.1em 0 .8em;font-weight:700;color:#8a5a3a;font-size:1.05em">어떤 동물로 변신할까요?</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.4em">${K.map((k,i)=>`<button type="button" data-k="${k}" ${k===cur?'disabled':''} style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.15em;min-height:4.4em;padding:.25em .2em;border-radius:.7em;border:2px solid ${k===cur?'#8a4a34':'#d9b873'};background:${k===cur?'#e8b955':'#fffaf0'};color:#4a2f20;font-weight:700;font-size:.9em;font-family:inherit;cursor:pointer;opacity:${k===cur?.6:1}"><canvas width="32" height="32" style="width:2.5em;height:2.5em;image-rendering:pixelated"></canvas><span>${N[i]||k}</span></button>`).join('')}</div>`);
   const cl=()=>{o.remove();fin()};o.querySelector('[data-x]').onclick=cl;o.onclick=e=>{if(e.target===o)cl()};
   o.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k,c=e.querySelector('canvas');if(c&&window.svAniIcon)window.svAniIcon(c,k);e.onclick=()=>{if(k===cur)return;try{localStorage.setItem('sv_animal',k)}catch(_){}window.svAnimal&&svAnimal(k);use(id);o.remove();window.toast&&toast('펑! '+(N[K.indexOf(k)]||k)+'(으)로 변신했어요!');fin()}})}};
})();
const cat=id=>CAT.find(c=>c.id===id);
invItems=function(){const a=[];if(flakes>0)a.push({id:'flake',cat:'deco',name:'눈송이',desc:'나무 사이에 숨어 있던 눈송이예요.',count:flakes,icon:window.FLAKE_ICON});/* 입는 물건은 행낭 '의상' 칸·착용칸에 연결(eq→행낭 부위) */const PM={head:'hat',band:'hat',ear:'hat',hair:'hat',face:'hat',wing:'arm',aura:'arm',reel:'arm',top:'top',bottom:'bottom',feet:'shoes',hand:'arm',neck:'arm',waist:'arm',back:'arm',nametag:'arm'};CAT.forEach(r=>{if(inv[r.id])a.push({id:r.id,cat:r.eq&&r.eq!=='nametag'?'wear':r.cat,part:r.part||PM[r.eq],eq:r.eq,wid:r.wid,name:r.nm,desc:(window.__SD&&window.__SD[r.id])||r.d,count:inv[r.id],icon:r.icon,use:r.tk?1:0})});return a};
/* 행낭에서 입기/벗기 + 지금 입은 것 */window.invWorn=()=>{const w={};invItems().forEach(i=>{if(i.eq&&i.part&&WEAR[i.eq]===i.wid&&!w[i.part])w[i.part]=i.id});return w};window.invToggle=it=>{if(it.use&&/^tk_/.test(it.id)){window.__useTk(it.id,()=>{if(window.SnowInventory&&SnowInventory.isOpen&&window.__openBag)window.__openBag('bag')});return}if(it.cat==='food'){const r=CAT.find(c=>c.id===it.id);if(!r||!r.price||!inv[it.id])return;if(!window.__eatOK){if(document.getElementById('eatcf'))return;const o=document.createElement('div');o.id='eatcf';o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(30,20,40,.45);display:flex;align-items:center;justify-content:center;padding:16px';o.innerHTML='<div style="background:#fffaf0;border:3px solid #8a5a3b;border-radius:16px;padding:16px 18px;width:min(300px,100%);box-shadow:0 6px 0 #5a3a2a;text-align:center;color:#4a2f20;font-family:inherit"><img src="'+ICO(r.icon)+'" alt="" style="width:48px;height:48px;image-rendering:pixelated"><p style="margin:6px 0 14px;font-size:16px;font-weight:700">'+r.nm+'을(를) 먹을까요?</p><div style="display:flex;gap:10px;justify-content:center"><button type="button" class="pp-b" data-x="no" style="min-width:6em">취소</button><button type="button" class="pp-b go" data-x="yes" style="min-width:6em">먹기</button></div></div>';['click','pointerdown','touchstart'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()));document.body.appendChild(o);const cl=()=>o.remove();o.onclick=e=>{if(e.target===o)cl()};o.querySelector('[data-x=no]').onclick=cl;o.querySelector('[data-x=yes]').onclick=()=>{cl();window.__eatOK=1;try{window.invToggle(it)}finally{window.__eatOK=0}};return}const n=performance.now();inv[it.id]--;if(inv[it.id]<=0)delete inv[it.id];LS('sv_inv',inv);const fm=window.__eatFx?window.__eatFx(it.id,n):null;if(!fm)window.__boost=n+30000;try{chime()}catch(e){}toast(fm||'냠냠! 30초 동안 발걸음이 가벼워져요 💨');try{SnowInventory.close()}catch(e){}return}if(!it.eq)return;window.setWear(it.eq,WEAR[it.eq]===it.wid?null:it.wid);try{chime()}catch(e){}};
// ---- 재화 저장
{const o=setCoins;setCoins=window.setCoins=function(n){o(n);LS('sv_coin',coins)};
 /* 복주머니 화폐 폐지 → 엽전으로 통일(1개=100냥). 예전 호출(게임 보상 pouch 등)은 엽전으로 바꿔 줌 */window.setPouch=n=>{const d=n-pouch;pouch=0;if(d)setCoins(coins+d*100);hudUp()};window.addPouch=n=>window.setPouch(pouch+n);
 const c0=LS('sv_coin'),p0=LS('sv_pouch');pouch=0;if(c0==null&&!LS('sv_gift')){LS('sv_gift',1);o(100);LS('sv_coin',100)}else o(c0||0);if(p0>0){o(coins+p0*100);LS('sv_coin',coins);LS('sv_pouch',0)}hudUp()}
// ---- 공통 창
function ppOpen(title,html,onClose){if(SnowHelp.isOpen||SnowInventory.isOpen)return null;SnowHelp.open({map:html,title,sound:!MUTE,music:BGMON,onSound(on){MUTE=!on},onMusic(on){BGMON=on;if(on)bgmGo();else BGM.pause()},onClose});return $('.sh-guide')}
/* 가게 초상화도 월드맵에 그려진 그림 그대로 */
const AVW={kv_cow:['kite','v_cow'],kv_dog:['kite','v_dog'],v_pig:['market','v_pig'],v_mouse:['market','v_mouse'],v_cow:['market','v_cow'],v_tiger:['market','v_tiger'],v_horse:['market','v_horse'],sp_dragon:['market','v_dragon']};
function drawAv(cv,key){const w=AVW[key],Z=w&&window.__ZL&&window.__ZL[w[0]],zi=Z&&Z.L[w[1]];let im=zi&&zi.complete&&zi.naturalWidth?zi:CHI[key.replace(/^kv_/,'v_')];if(!cv||!im||!im.complete)return;window.__bust(cv,im,0)}
const wal=()=>`<div class="pp-wal"><span><i style="background:#f2c14e;border-radius:50%;border:2px solid #a8741a"></i>엽전 <b>${coins.toLocaleString('ko-KR')}</b></span><span><i style="background:#9fd4f2;border-radius:30%"></i>눈송이 <b>${flakes}</b></span></div>`;
// ---- 포탈 팝업
const PI={jeon:'jeon',kite:'kite',wish:'wish',pond:'sled',yut:'yut',lamp:'lantern',tteok:'soup'};
window.portalPopup=function(q){const gd=ppOpen(q[3],`<div class="ppw pp-portal"><div class="pp"><div class="ppt-ic"><img class="pp-ic" src="${q[2]==='jeon'&&window.__jeonIco?window.__jeonIco:ICO(PI[q[2]]||'wish')}" alt="" style="image-rendering:pixelated"></div><div class="ppt-tx"><p><b class="ppt-nm">${q[3]}</b><br>게임 입장문이 열렸어요<br>시작할까요?</p><p class="pp-m" id="pmsg"></p></div><div class="pp-bt"><button class="pp-b go big" id="pgo">시작하기</button><button class="pp-b big" id="pno">다음에</button></div></div></div>`);if(!gd)return;
 $('#pgo').onclick=()=>{let got='';/* 소원 할매 해금용: 어느 미니게임을 해 봤는지 기록 */{const a=LS('sv_mgp')||[];if(q[2]&&!a.includes(q[2])){a.push(q[2]);LS('sv_mgp',a)}}if(q[2]==='kite'&&window.kqHook)window.kqHook('p');window.__snkDrop&&window.__snkDrop(q[2]);if(q[2]==='jeon'&&LS('sv_tgacc')&&!LS('sv_oil')&&!(window.MINIGAMES&&MINIGAMES.jeon)){/* 게임이 연결 안 됐을 때만 바로 줌 */window.__oilGive();SnowHelp.close();setTimeout(()=>window.__oilShow(),300);return}if(typeof window.startGame==='function'){SnowHelp.close();window.startGame(q[2])}else $('#pmsg').textContent=got+'게임 준비 중이에요. 곧 열려요!'};$('#pno').onclick=()=>SnowHelp.close()};
/* 호랑이 심부름: 참기름은 '전 훔쳐먹기'를 한 판 끝내야(게임이 마을 순위에 점수를 보낼 때) 받음. 마을로 돌아오면 획득 팝업 한 번 + 호랑이 대사 */
window.__oilGive=()=>{if(!LS('sv_tgacc')||LS('sv_oil')||LS('sv_mk'))return false;LS('sv_oil',1);inv['sesame_oil']=(inv['sesame_oil']||0)+1;LS('sv_inv',inv);window.__oilPend=true;return true};
window.__oilShow=()=>{window.__oilPend=false;if(window.__rwPop)window.__rwPop(['🫙 참기름 1개']);setTimeout(()=>npcTalk({name:'호랑이',port:'tiger',start:{say:['찬장에서 참기름을 꺼내 왔어!','원숭이한테 가봐.\n원숭이는 풍등 만드는 곳에 있어.']}}),1800)};
setTimeout(()=>{const R=window.SV_RANK;if(R&&R.submit&&!R.__oilWrap){const s0=R.submit;R.submit=function(g,row){try{if(g==='jeon')window.__oilGive()}catch(e){}return s0.apply(this,arguments)};R.__oilWrap=1}},0);
// ---- 상점
window.tryOn=function(cv,c){if(!cv||!c||!c.eq)return;const q=cv.getContext('2d');q.imageSmoothingEnabled=false;
  const W2=Object.assign({},WEAR,window.__tryW||{});W2[c.eq]=c.wid;
  const go=()=>{q.clearRect(0,0,128,150);
   if(c.eq==='nametag'){const ntd=NT_DATA[c.wid],nti=NTI[c.wid];if(ntd&&nti&&nti.complete&&nti.naturalWidth){const s2=Math.min(3.6,112/ntd.size[0]),w=ntd.size[0]*s2,h=ntd.size[1]*s2,x0=(128-w)/2,y0=(150-h)/2;q.drawImage(nti,x0,y0,w,h);q.font="700 "+Math.round(10*s2)+"px 'SnowText','Noto Sans KR',sans-serif";q.textAlign='center';q.textBaseline='middle';q.fillStyle=ntd.color;const b=ntd.box;q.fillText([...NICK].slice(0,5).join(''),x0+(b[0]+b[2])/2*s2,y0+(b[1]+b[3])/2*s2+.5)}return}
   /* 머리 위 여백을 줄이고 크게(모자·머리띠까지 들어가게) */const sc=3.35,ox=64-16*sc,oy=150-44*sc-2;
   q.fillStyle='rgba(120,100,150,.25)';q.beginPath();q.ellipse(64,150-4,26,5,0,0,7);q.fill();
   if(RAB.i.complete)q.drawImage(RAB.i,0,0,32,32,ox,oy+12*sc,32*sc,32*sc);
   for(const sl of WORDER){const id=W2[sl];if(!id||window.__hideSl&&window.__hideSl(sl,null,W2))continue;const li=(window.__wlNeed?window.__wlNeed(id):WL[id]);if(li&&li.complete&&li.naturalWidth)q.drawImage(li,0,0,32,44,ox,oy,32*sc,44*sc)}};
  go();setTimeout(()=>{if(document.body.contains(cv))go()},400)};
/* ---- 상점 물건 채우기(가게마다 12개 이상): 그림은 16×16 글자 지도로 실행 중에 그림(임베드 이미지 늘리지 않음) ---- */
window.__pxi=function(rows,pal){/* 그림 둘레만 잘라 정사각 캔버스 가운데에(작은 그림도 칸에 꽉 차게) */let x0=16,x1=-1,y0=16,y1=-1;rows.forEach((r,y)=>{for(let x=0;x<16;x++){const k=r[x];if(k&&pal[k]){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}});const n=Math.max(x1-x0,y1-y0)+3,ox=Math.floor((n-(x1-x0+1))/2)-x0,oy=Math.floor((n-(y1-y0+1))/2)-y0;const c=document.createElement('canvas');c.width=c.height=n*2;const q=c.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<16;x++){const k=r[x],col=k&&pal[k];if(col){q.fillStyle=col;q.fillRect((x+ox)*2,(y+oy)*2,2,2)}}});return c.toDataURL()};
window.__PXM={
 shoe:['','','','','','','.........kkkk','........khhhhk','.......khccccck','.....kkhcccacck','...kkhhccccccck','..khcccccccccck','.kcccccccccccck','.kddddddddddddk','..kkkkkkkkkkkk'],
 bowl:['','...s....s','....s....s','','..kkkkkkkkkkkk','.kwwmmwwwmmwgwk','.kwmmmmwmmmmwwk','.kkkkkkkkkkkkkk','..kbbbbbbbbbbk','..kbhbbbbbbbbk','...kbbbbbbbbk','....kkkkkkkk','.....kddddk','.....kkkkkk'],
 cup:['','','....s...s','.....s...s','...kkkkkkkkk','..kllllpllllk','..kcclllllcck.','..kcccccccck.kk','..kcccccccck..k','..kcccccccckkk','...kcccccck','...kcccccck','....kkkkkk'],
 skew:['','......kkk','.....kaaak','.....kaaak','......kkk','.....kbbbk','....kbbbbbk','....kbhbbbk','.....kbbbk','......kkk','.....kaaak','.....kaaak','......kkk','.......d','.......d','.......d'],
 round:['','.......g','......gg','....kkkkkk','...kcchccck','..kcchhcccck','..kchhcccccck','..kcccccccccck','..kcccccccccck','..kccccccccdck','...kccccccdck','....kccddddk','.....kkkkkk'],
 fish:['','','','..kk......kkk','.kcck...kkcccck','kcckckkkcccccack','kccccccccchcccck','kcccccccccccccck','.kcccckkkcccdcck','..kk......kkkk'],
 stick:['','','..........kk','.........kcck','........kchck','.......kchck','......kchck','.....kchck','....kchck','...kchck','..kccck','..kcck','...kk'],
 top:['','.......kk','.......kk','...kkkkkkkkkk','..kaaabbbbaaak','..kbbbaaaabbbk','...kaaabbaaak','....kbbaabbk','.....kaabbk','......kbak','.......kk','.......k'],
 jegi:['.....b.b.b','....b.b.b.b','.....bbbbb','......bbb','.......b','.....kkkkk','....kaaaaak','....kahhaak','.....kkkkk'],
 ttak:['','','..kkkkkkkkkkk','..kaaaaakbbbbk','..kaaaaakbbbbk','..kahaaakbhbbk','..kaaaaakbbbbk','..kkkkkkkkkkkk','..kbbbbbkaaaak','..kbbbbbkaaaak','..kbhbbbkahaak','..kbbbbbkaaaak','..kkkkkkkkkkkk'],
 wind:['','...kk......kk','..kaak....kbbk','..kaaak..kbbbk','...kaaakkbbbk','....kaakbbk','.....kkdkk','....kcckkhhk','...kccck.khhhk','..kccck...khhk','..kcck.d...kk','...kk..d','.......d','.......d','.......d'],
 gong:['','','','....kk.....kk','...kaak...kbbk','...kaak...kbbk','....kk..kk.kk','.......kcck','.......kcck','...kk...kk..kk','..khhk.....kddk','..khhk.....kddk','...kk.......kk'],
 pop:['','.....kkkkkk','....kaaaaaak','....kahaaaak','....kahaaaak','....kbbbbbbk','....kbhbbbbk','....kbbbbbbk','....kcccccck','....kcccccck','.....kkkkkk','.......dd','.......dd','.......dd','.......kk'],
 bottle:['','......kkkk','......kddk','......kcck','.....kcccck','....kcccccck','....kchcccck','....kllllllk','....kllllllk','....kchcccck','....kcccccck','....kcccccck','.....kkkkkk'],
 hoop:['','....kkkkkkk','...kaaaaaaak','..kak.....kak','.kak.......kak','.kak.......kak','.kak.......kak','.kak.......kak','..kak.....kak','...kaaaaaaak.d','....kkkkkkk.d','............d','.............d']
};
/* ---- 신발: 입는 그림을 실행 중에 만듦(이미지 파일 수 그대로) ----
   지금 캐릭터의 모든 프레임에서 맨 아래 몇 줄(발)을 찾아 신발 색으로 칠함 → 걷기·방향·동물 바꿔도 발을 따라감 */
(function(){
 const SHOE={shoes:{c:'#c8423a',h:'#e46a5a',d:'#6e1c1c',a:'#f5d049'},jipsin:{c:'#d9b56a',h:'#ecd08e',d:'#7a5a26',s:'#b08a3c'},beoseon:{c:'#fbfbf5',h:'#ffffff',d:'#8e8ea0'},gajuk:{c:'#7a4a2a',h:'#a06a40',d:'#2e1a10'}};
 /* 소 신발 가게 12켤레로: 색만 다른 신발(입으면 발 색이 바뀜) */[['sh_white','신속신','바람처럼 빠른 전설의 신이에요. 신고 달리면 내 잔상이 남아요.',320,{c:'#2c3670',h:'#5ac8f0',d:'#10142e',a:'#f5d049'}],['sh_black','검정 고무신','튼튼한 검정 고무신.',60,{c:'#3a3640',h:'#5a5662',d:'#15131a'}],['sh_pink','동백신','겨울에 피는 붉은 동백을 수놓았어요. 걸으면 동백꽃이 피어나요.',150,{c:'#f08aa8',h:'#ffb6c9',d:'#8a3a52',a:'#fff3a0'}],['sh_fur','날개신','발목에 작은 날개가 달렸어요. 신으면 살짝 떠서 걸어요.',380,{c:'#f4f1ea',h:'#ffffff',d:'#8aa0c8',a:'#9ad8ff'}],['sh_wood','나막신','숲속 나무로 깎은 신이에요. 걸으면 나뭇잎이 흩날려요.',90,{c:'#b07a40',h:'#d09a58',d:'#5a3a18',s:'#9a6a34'}],['sh_silk','비단신','보랏빛 비단으로 지었어요. 걸을 때마다 보랏빛이 반짝여요.',200,{c:'#8a5ab8',h:'#b88ae0',d:'#3e2458',a:'#f5d049'}],['sh_blue','파란 당혜','하늘빛 고운 가죽신.',170,{c:'#4a86c8',h:'#7ab4ec',d:'#1e3e66'}],['sh_green','초록 운혜','풀빛 수를 놓은 신.',170,{c:'#4aa070',h:'#7ccc98',d:'#1e4a30',a:'#fff3a0'}],['sh_snow','눈꽃신','첫눈을 모아 지은 신이에요. 걸으면 눈꽃이 흩날려요.',420,{c:'#dff2ff',h:'#ffffff',d:'#4a86c8',a:'#9ad8ff'}],['sh_fire','불꽃신','도깨비불을 담았대요. 걸으면 발밑에 불꽃이 일어요.',450,{c:'#e2482a',h:'#ffb03a',d:'#6e1c10',a:'#ffe066'}],['sh_cloud','구름신','구름 위를 걷는 듯 폭신해요. 걸으면 구름이 몽글몽글.',420,{c:'#eef2fb',h:'#ffffff',d:'#9aa8c8',s:'#dfe6f5'}]].forEach(([id,nm,d,pr,P])=>{SHOE[id]=P;CAT.push({id,nm,d,cat:'wear',part:'shoes',own:1,price:pr,icon:__pxi(__PXM.shoe,{k:'#3a2418',c:P.c,h:P.h,d:P.d,a:P.a||P.c})});SHOPD['소'].items.push(id)});
 /* 눈송이 교환소 전용 눈사람 신발(가게엔 안 팜) */SHOE.sh_snowman={c:'#ffffff',h:'#ffffff',d:'#6a86b0',a:'#e2483a'};if(!CAT.some(c=>c.id==='sh_snowman'))CAT.push({id:'sh_snowman',nm:'눈사람 신발',d:'걸을 때마다 눈 뭉치가 퐁! 꼬마 눈사람이 뿅 솟아요.',cat:'wear',part:'shoes',own:1,price:0,icon:__pxi(__PXM.shoe,{k:'#3a2418',c:'#ffffff',h:'#ffffff',d:'#6a86b0',a:'#e2483a'})});
 const ids=Object.keys(SHOE);
 CAT.forEach(c=>{if(SHOE[c.id]){c.eq='feet';c.wid='feet_'+c.id}});
 if(!WORDER.includes('feet'))WORDER.splice(0,0,'feet');/* 신발은 바지 아래(바짓단이 신발 위를 덮음) */
 /* 눈사람 옷=상의+하의 한 벌: 입으면 바지를 벗고, 바지를 입으면 눈사람 옷을 벗음 */{const _sw=window.setWear;if(_sw&&!_sw.__sx){const f=(slot,id)=>{if(slot==='top'&&id==='top_snowsuit'&&typeof WEAR!=='undefined'&&WEAR.bottom)_sw('bottom',null);if(slot==='bottom'&&id&&typeof WEAR!=='undefined'&&WEAR.top==='top_snowsuit')_sw('top',null);return _sw(slot,id)};f.__sx=1;window.setWear=f}}
 /* 머리 쪽(모자·탈 head / 머리띠 band / 귀 장식 ear / 머리 모양 hair)은 한 번에 하나만: 하나를 차면 나머지 머리 칸은 벗음. 얼굴·옷·손 등은 그대로 */{const HG=['head','band','ear','hair'],_sw2=window.setWear;if(_sw2&&!_sw2.__hg){const f=(slot,id)=>{if(id&&HG.includes(slot)&&typeof WEAR!=='undefined')HG.forEach(k=>{if(k!==slot&&WEAR[k])_sw2(k,null)});return _sw2(slot,id)};f.__hg=1;f.__sx=1;window.setWear=f;
  /* 예전에 여러 개 차고 있던 기록은 모자·탈>머리 모양>머리띠>귀 장식 순으로 하나만 남김 */try{if(typeof WEAR!=='undefined'){const on=['head','hair','band','ear'].filter(k=>WEAR[k]);on.slice(1).forEach(k=>_sw2(k,null))}}catch(e){}}}
 /* 인형탈 옷(곰·토끼·오리·밤·메론) = 머리+상의+하의 한 벌. 입으면 다른 머리 쪽(모자·탈·머리띠·귀·머리 모양)·바지를 벗고, 입고 있는 동안 머리 쪽은 못 씀(바지를 입으면 인형탈 옷을 벗음)(다른 상의는 같은 칸이라 저절로 바뀜) */
 {const SU=/^top_(bear|bunny|chick|chestnut|melon)suit$/,OFF=['head','band','ear','hair','bottom'];window.__isSuit=id=>!!id&&SU.test(id);
  /* slot에 id를 입으면 함께 벗겨질 칸 목록 (W=지금 입은 것) */window.__suitOff=(W,slot,id)=>!id?[]:slot==='top'&&SU.test(id)?OFF.filter(k=>W[k]):OFF.includes(slot)&&W.top&&SU.test(W.top)?['top']:[];
  const _sw3=window.setWear;if(_sw3&&!_sw3.__su){const f=(slot,id)=>{/* 인형탈 옷을 입고 있으면 모자·탈·머리띠·귀·머리 모양은 못 씀(얼굴·손·날개·몸·효과·신발은 됨) */if(id&&/^(head|band|ear|hair)$/.test(slot)&&typeof WEAR!=='undefined'&&SU.test(WEAR.top||'')){try{toast('인형탈 옷을 입고 있으면\n모자·탈은 못 써요.')}catch(_){}return}if(typeof WEAR!=='undefined')window.__suitOff(WEAR,slot,id).forEach(k=>_sw3(k,null));return _sw3(slot,id)};f.__su=1;f.__hg=1;f.__sx=1;window.setWear=f;
   /* 예전에 인형탈 옷과 모자·바지를 같이 입고 있던 기록은 인형탈 옷만 남김 */try{if(typeof WEAR!=='undefined'&&WEAR.top)window.__suitOff(WEAR,'top',WEAR.top).forEach(k=>_sw3(k,null))}catch(e){}}}
 window.__hideSl=(sl,an,w)=>{/* 인형탈 옷을 입은 사람(예전 기록·다른 친구)은 머리 쪽·바지를 안 그림 */if(w&&window.__isSuit(w.top)&&/^(head|band|ear|hair|bottom)$/.test(sl))return true;/* 눈사람 옷은 상의+하의 한 벌: 입으면 바지는 숨김 */if(sl==='bottom'&&w&&w.top==='top_snowsuit')return true;if(sl!=='feet'||!w)return false;an=an||(window.svChar&&window.svChar().animal);return an==='snake'&&!!(w.head||w.band||w.hair||w.ear)};/* 뱀: 머리에 장신구를 쓰면 머리 위 신발은 숨김 */
 try{if(typeof WEAR!=='undefined'&&WEAR.hand==='hand_mortar'&&window.setWear)window.setWear('hand',null)}catch(e){}/* 절구떡은 판매 종료: 끼고 있던 건 벗김 */
 let lastI=null,lastW=null;
 const cell=(src,sx,sy)=>{const o=document.createElement('canvas');o.width=32;o.height=32;const g2=o.getContext('2d');g2.drawImage(src,sx,sy,32,32,0,0,32,32);return g2.getImageData(0,0,32,32)};
 function build(){const I=RAB.i,W=RAB.w;if(!I||!W||!I.complete||!W.complete)return;if(I===lastI&&W===lastW)return;lastI=I;lastW=W;
  const frames=[];for(let d=0;d<4;d++){frames.push([0,d,cell(I,[0,2,3,1][d]*32,0)]);for(let f=0;f<4;f++)frames.push([f+1,d,cell(W,f*32,d*32)])}
  for(const id of ids){const P=SHOE[id],cv=document.createElement('canvas');cv.width=160;cv.height=176;const g2=cv.getContext('2d');
   for(const [col,d,im] of frames){const D=im.data,A=(x,y)=>D[(y*32+x)*4+3]>40;let yb=-1;for(let y=31;y>=0&&yb<0;y--)for(let x=0;x<32;x++)if(A(x,y)){yb=y;break}if(yb<0)continue;
    const top=yb-1,ox=col*32,oy=d*44+12;
    for(let y=top;y<=yb;y++)for(let x=0;x<32;x++){if(!A(x,y)||Math.abs(x-15.5)>7)continue;const i=(y*32+x)*4,lum=D[i]*.3+D[i+1]*.59+D[i+2]*.11,edge=lum<95||!A(x,Math.min(31,y+1))&&y===yb;
     let col2=edge?P.d:(y===top?P.h:P.c);if(!edge&&P.s&&(x+y)%2===0)col2=P.s;g2.fillStyle=col2;g2.fillRect(ox+x,oy+y,1,1)}
    if(P.a){/* 꽃신: 발마다 노란 꽃점 하나 */let run=-1;for(let x=0;x<=32;x++){const on=x<32&&A(x,top);if(on&&run<0)run=x;if(!on&&run>=0){const cx=Math.floor((run+x-1)/2);g2.fillStyle=P.a;g2.fillRect(ox+cx,oy+top+1,1,1);run=-1}}}}
   cv.complete=true;cv.naturalWidth=160;cv.naturalHeight=176;WL['feet_'+id]=cv}if(window.__wlFix)__wlFix()}
 build();setInterval(build,700);
})();
/* 간식·주막·연 가게도 12개 이상으로 */(function(){const M=__PXM,K='#3a2418',add=(shop,arr)=>arr.forEach(([id,nm,d,cat,pr,m,pal])=>{CAT.push({id,nm,d,cat,price:pr,icon:__pxi(M[m],Object.assign({k:K},pal))});SHOPD[shop].items.push(id)});
 add('호랑이',[['f_ttokbokki','떡볶이','매콤달콤해요. 먹으면 30초 동안 얼굴이 빨개져요!','food',50,'bowl',{s:'#e8e8f0',w:'#d8402a',m:'#f6e6cc',g:'#5aa040',b:'#f4f1ea',h:'#ffffff',d:'#a09a90'}],['f_galbi','갈비찜','달콤 짭조름한 명절 요리예요. 든든해서 30초 동안 몸이 커져요.','food',90,'bowl',{s:'#e8e8f0',w:'#7a3e1e',m:'#a85a2a',g:'#f08a30',b:'#3a5a8a',h:'#5a7ab0',d:'#1e2e4a'}],['f_japchae','잡채','쫄깃한 당면에 알록달록 채소를 버무렸어요.','food',70,'bowl',{w:'#b08050',m:'#d8a870',g:'#5aa040',b:'#f4f1ea',h:'#ffffff',d:'#a09a90'}],['f_binggwa','빙과','이가 시릴 만큼 차가워요. 먹으면 30초 동안 통통 뛰어다녀요!','food',30,'pop',{a:'#f08aa8',h:'#ffd0de',b:'#fff6e0',c:'#7cc8a0',d:'#c8a060'}],['f_soju','소주','어른들의 술이에요. 마시면 30초 동안 아주 느릿느릿 걸어요.','food',60,'bottle',{c:'#5ab87a',h:'#a8e8c0',d:'#2e6a44',l:'#f4f1ea'}],['f_makgeolli','막걸리','뽀얀 쌀 술이에요. 마시면 30초 동안 걸음이 느려져요.','food',50,'bottle',{c:'#f0ead8',h:'#ffffff',d:'#4a7ac8',l:'#6aa0d8'}],['f_sujeong','수정과','계피 향이 나는 시원한 음료예요. 소화가 잘 돼서 30초 동안 빨라져요.','food',35,'cup',{s:'#e8e8f0',l:'#c87a4a',p:'#f5e0a0',c:'#f4f1ea'}]]);
 /* 주막 진열: 전·떡국·떡볶이·약과·갈비찜·잡채 / 빙과·소주·막걸리·수정과·식혜·엿 */
 SHOPD['호랑이'].items=['jeon','soup','f_ttokbokki','yakgwa','f_galbi','f_japchae','f_binggwa','f_soju','f_makgeolli','f_sujeong','sikhye','f_yeot'];
 add('간식',[['f_bungeo','붕어빵','팥이 꽉 찬 붕어빵.','food',25,'fish',{c:'#d89040',h:'#f5c070',a:'#3a2418',d:'#a86020'}],['f_eomuk','어묵꼬치','뜨끈한 국물이 최고!','food',25,'skew',{a:'#e8c080',b:'#e8c080',h:'#fff0c8',d:'#c8a060'}],['f_ttokkochi','떡꼬치','매콤달콤 양념 떡꼬치.','food',30,'skew',{a:'#d8402a',b:'#d8402a',h:'#ff8a6a',d:'#c8a060'}],['f_gyul','귤','손이 노래지도록 까먹어요.','food',15,'round',{g:'#4a9a40',c:'#f59a20',h:'#ffd070',d:'#c86a10'}],['f_hoppang','호빵','호호 불어 먹는 찐빵.','food',30,'round',{c:'#fbf6ea',h:'#ffffff',d:'#d8c8b0'}],['f_yeot','엿','쫀득쫀득 달콤한 엿.','food',20,'stick',{c:'#d8a050',h:'#f5d090'}],['f_gangjeong','강정','깨가 고소한 쌀강정.','food',30,'round',{c:'#f0e0b0',h:'#fff8e0',d:'#b89860'}]]);
 add('연가게',[['t_top','팽이','채로 치면 뱅글뱅글 돌아요.','play',50,'top',{a:'#c8423a',b:'#f5d049'}],['t_jegi','제기','발로 톡톡 차올려요.','play',40,'jegi',{a:'#d8b060',h:'#f5e0a0',b:'#e85a8a'}],['t_ttak','딱지','접어서 넘겨 먹기!','play',20,'ttak',{a:'#4a86c8',b:'#e85a5a',h:'#ffffff'}],['t_wind','바람개비','바람 불면 빙글빙글.','play',35,'wind',{a:'#e85a5a',b:'#f5d049',c:'#4a86c8',h:'#5aa060',d:'#8a6a3a'}],['t_gong','공기','다섯 알 공기놀이.','play',25,'gong',{a:'#e85a8a',b:'#4a86c8',c:'#f5d049',h:'#5aa060',d:'#a86ad8'}],['t_hoop','굴렁쇠','막대로 굴리며 달려요.','play',60,'hoop',{a:'#9a9aa8',d:'#8a6a3a'}]]);
})();
/* 가로 스크롤 안내: 양옆 화살표(누르면 넘어감) + 처음 한 번 '옆으로 밀어 보기' 손짓 */
window.__hsHint=function(gw,k){if(!gw)return;k=k||'_';const gr=gw.querySelector('.sp-grid');if(!gr)return;gw.classList.add('hs-w');
 if(!document.getElementById('hsCss')){const s=document.createElement('style');s.id='hsCss';s.textContent='.hs-w{position:relative}.hs-ar{display:none}.sh-back:not(.sh-web) .hs-ar{display:flex;position:absolute;top:0;bottom:.45em;width:40px;align-items:center;border:0;padding:0;z-index:3;cursor:pointer;color:#fff;font-family:inherit;font-weight:900;font-size:22px;line-height:1;transition:opacity .2s}.sh-back:not(.sh-web) .hs-ar i{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#c0503c;border:2px solid #fff8e6;box-shadow:0 2px 0 #8a2f22,0 0 0 1px #8a2f22;font-style:normal;font-size:24px;padding-bottom:3px;box-sizing:border-box}.hs-ar.l{left:-4px;justify-content:flex-start;background:linear-gradient(90deg,#fbf1de 30%,rgba(251,241,222,0))}.hs-ar.r{right:-4px;justify-content:flex-end;background:linear-gradient(270deg,#fbf1de 30%,rgba(251,241,222,0))}.hs-ar.off{opacity:0;pointer-events:none}.hs-ar.r:not(.off) i{animation:hsN 1.1s ease-in-out infinite}@keyframes hsN{50%{transform:translateX(5px)}}.hs-tip{display:none}.sh-back:not(.sh-web) .hs-tip{display:block;align-self:center;text-align:center;font-size:13px;font-weight:700;color:#fff;background:#c0503c;border-radius:999px;padding:4px 12px;box-shadow:0 2px 0 #8a2f22;margin:0 auto .1em;width:max-content;max-width:100%;transition:opacity .3s}.hs-tip.off{opacity:0;height:0;margin:0;overflow:hidden}';document.head.appendChild(s)}
 let l=gw.querySelector('.hs-ar.l'),r=gw.querySelector('.hs-ar.r');
 if(!l){l=document.createElement('button');l.type='button';l.className='hs-ar l';l.setAttribute('aria-label','왼쪽 보기');l.innerHTML='<i>‹</i>';gw.appendChild(l)}
 if(!r){r=document.createElement('button');r.type='button';r.className='hs-ar r';r.setAttribute('aria-label','오른쪽 보기');r.innerHTML='<i>›</i>';gw.appendChild(r)}
 let tip=gw.nextElementSibling&&gw.nextElementSibling.classList.contains('hs-tip')?gw.nextElementSibling:null;
 /* 안내 문구: 상점마다 처음 들어갔을 때 한 번만(그 방문 동안은 유지) */let S={};try{S=JSON.parse(localStorage.getItem('sv_hsseen2'))||{}}catch(_){}
 if(!S[k]){S[k]=1;try{localStorage.setItem('sv_hsseen2',JSON.stringify(S))}catch(_){}window.__hsShow=k}
 if(!tip&&window.__hsShow===k){tip=document.createElement('div');tip.className='hs-tip';tip.textContent='👉 옆으로 밀면 아이템을 볼 수 있어요';gw.after(tip)}
 const up=()=>{const m=gr.scrollWidth-gr.clientWidth;l.classList.toggle('off',gr.scrollLeft<=4);r.classList.toggle('off',gr.scrollLeft>=m-4);if(m<=4){l.classList.add('off');r.classList.add('off')}};
 const pg=d=>gr.scrollBy({left:d*gr.clientWidth*.8,behavior:'smooth'});l.onclick=()=>pg(-1);r.onclick=()=>pg(1);
 gr.addEventListener('scroll',()=>{up();if(gr.scrollLeft>20){window.__hsShow=null;if(tip)tip.classList.add('off')}},{passive:true});
 up();setTimeout(up,60);setTimeout(up,400)};
window.shopUI=function(animal){const D=SHOPD[animal];if(!D)return;window.__hsShow=null;window.__tryW={};let tab='buy',sel=0,qty=1,msg=D.line,sub='all';const SLB={set:'세트',hat:'모자',hood:'탈',wing:'날개',body:'몸',feet:'신발',top:'상의',bottom:'하의',head:'머리',band:'머리띠',ear:'귀',hair:'머리 장식',back:'등',neck:'목',waist:'허리',hand:'손',nametag:'이름표',face:'얼굴',aura:'효과',kitek:'연',reel:'얼레',etc:'기타'};const gd0=ppOpen(({'돼지':'옷 가게','쥐':'장신구 상점','소':'신발 가게','호랑이':'주막','말':'교환소','간식':'간식 가게','연가게':'연 가게'})[animal]||animal+' 가게','<div class="ppw"><div class="pp"></div></div>');if(!gd0)return;window.__stopMove&&window.__stopMove();
 /* 장신구 탭 단순화: 머리(모자·머리띠·귀) / 몸(등·목·허리) / 손 */const GK={head:'hat',band:'band',ear:'band',hair:'hair',face:'face',back:'body',neck:'body',waist:'body',wing:'wing'},gf=c=>c.grp?c.grp:/hood/.test(c.id)?'hood':/(head_(feather|binyeo|gachae|yeoja_gachae|gwanmo|maedeup|ribbon|halo|devil)|gift_marble)$/.test(c.id)?'hair':GK[c.eq]||c.eq||(/^(kite|taegeuk|bandal|gaori)$/.test(c.id)?'kitek':'etc'),GT={hat:'head',hood:'head',band:'head',hair:'head',wing:'body'},gk=c=>{const f=gf(c);return GT[f]||f};const GO=['top','bottom','set','feet','head','face','body','hand','nametag','aura','kitek','reel','etc'],GF=['top','bottom','set','feet','hat','hood','band','hair','face','wing','body','hand','nametag','aura','kitek','reel','etc'];const grp=()=>{const g=[];D.items.map(cat).forEach(c=>{const k=gk(c);if(!g.includes(k))g.push(k)});return g.sort((a,b)=>GO.indexOf(a)-GO.indexOf(b))};const list=()=>tab==='buy'?D.items.map(cat).filter(c=>sub==='all'||gk(c)===sub).map((c,i)=>[c,i]).sort((x,y)=>(GF.indexOf(gf(x[0]))-GF.indexOf(gf(y[0])))||x[1]-y[1]).map(x=>x[0]):CAT.filter(c=>inv[c.id]);
 window.__pxUp&&window.__pxUp();const unit=c=>tab==='buy'?(c.fl?c.fl:c.price):Math.max(5,Math.floor((c.price||c.bp||0)*.8));/* 팔 때는 지금 파는 값의 80% */
 const cur=c=>tab==='buy'&&c.fl?'눈송이':'엽전';
 let keepS=false,tryOff=false,picked=false;/* picked: 사람이 칸을 직접 눌렀는지(가게 열 때 첫 칸 자동 선택은 '입어 봄'으로 안 침 → 고르지 않은 옷이 구매 목록에 끼지 않게) *//* 아이콘이 늦게 준비되면 목록만 다시 그림(스크롤 유지) */window.__spRedraw=()=>{if(document.querySelector('.sp-grid')){keepS=true;draw()}};function draw(){const _g0=$('.sp-grid'),_gs=keepS&&_g0?_g0.scrollTop:0,_gl=keepS&&_g0?_g0.scrollLeft:0;const _anc=[];if(keepS){let e=$('.sh-guide');while(e&&e!==document.body){if(e.scrollHeight>e.clientHeight+2)_anc.push([e,e.scrollTop]);e=e.parentElement}}keepS=false;const L=list();if(sel>=L.length)sel=Math.max(0,L.length-1);const c=L[sel];if(c&&c.own)qty=1;const maxq=!c?1:tab==='buy'?(c.own?1:99):(inv[c.id]||1);qty=Math.max(1,Math.min(qty,maxq));
  const ok=c&&(tab==='buy'?((c.fl?flakes>=c.fl*qty:coins>=c.price*qty)&&!(c.own&&inv[c.id])):(inv[c.id]||0)>=qty);
  $('.sh-guide').innerHTML=`<style>.sp-tabs button[data-t=buy].on{background:#c0503c!important;border-color:#8a2f22!important;color:#fff!important}.sp-tabs button[data-t=sell].on{background:#3d78b8!important;border-color:#24507f!important;color:#fff!important}.sp-tabs button[data-t=sell]:not(.on){background:#eaf2fb!important;border-color:#9cbbe0!important;color:#2f5d8f!important}.sp-tabs button[data-t=buy]:not(.on){background:#fbeae6!important;border-color:#e0a99c!important;color:#9a3a2a!important}.sh-back:not(.sh-web) .sp-shop .pp-top{display:none!important}.sh-back:not(.sh-web) .sp-shop{justify-content:flex-start!important}.sh-back:not(.sh-web) .sp-shop .sp-main{display:flex!important;flex-direction:column!important;gap:.6em!important;width:100%;min-height:0}.sh-back:not(.sh-web) .sp-shop .sp-gw{width:100%;max-height:none!important;height:auto!important}.sh-back:not(.sh-web) .sp-shop .sp-grid{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;overflow-y:hidden!important;max-height:none!important;height:auto!important;gap:.45em!important;padding:.15em .1em .45em!important;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}.sh-back:not(.sh-web) .sp-shop .sp-it{flex:0 0 6.4em!important;width:6.4em!important;scroll-snap-align:start}.sh-back:not(.sh-web) .sp-shop .sp-sc{display:none!important}.sp-slot{border:2px dashed #e0cfa8!important;background:#fbf6ea!important;box-shadow:none!important;min-height:7.6em!important;pointer-events:none}.sh-back.sh-back .sp-shop .sp-it.sp-slot{min-height:7.6em!important;height:7.6em!important}.sh-back:not(.sh-web) .sp-shop{gap:.45em!important;padding:.3em 0!important}.sh-back:not(.sh-web) .sp-shop .sp-it{padding:.35em .2em!important;min-height:0!important;height:auto!important}/* 연 가게: 물건 다섯 가지를 밀지 않아도 한 줄에 */.sh-back .sp-shop.sp-row5 .sp-grid,.sp-shop.sp-row5 .sp-grid{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;grid-auto-rows:auto!important;overflow:visible!important;max-height:none!important;padding:.15em .1em .3em!important;gap:.35em!important}.sh-back .sp-shop.sp-row5 .sp-it,.sp-shop.sp-row5 .sp-it{flex:none!important;width:auto!important;min-width:0!important;min-height:0!important;padding:.3em .1em!important}.sp-shop.sp-row5 .sp-it>*{max-width:100%}.sp-shop.sp-row5 .sp-it span,.sp-shop.sp-row5 .sp-it b{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;word-break:keep-all;text-align:center;font-size:.72em!important;line-height:1.15}.sp-shop.sp-row5 .sp-sc,.sp-shop.sp-row5~.hs-tip,.sp-shop.sp-row5 .hs-tip{display:none!important}@media (orientation:landscape) and (max-height:520px){.sh-back:not(.sh-web) .sp-shop .sp-main{flex-direction:row!important;align-items:stretch}.sh-back:not(.sh-web) .sp-shop .sp-gw{width:52%!important;flex:0 0 52%}.sh-back:not(.sh-web) .sp-shop .sp-det{flex:1;min-width:0}}</style><div class="ppw"><div class="pp sp-shop sh-nopg sh-fit${animal==='호랑이'?' sp-jm':''}${animal==='연가게'&&tab==='buy'?' sp-row5':''}">${wal()}<div class="pp-top"><canvas class="pp-av" id="spav" width="32" height="32"></canvas><div class="pp-say">${msg}</div></div>
  <div class="sp-tabs"><button data-t="buy" class="${tab==='buy'?'on':''}">사기</button><button data-t="sell" class="${tab==='sell'?'on':''}">팔기</button></div>
  ${tab==='buy'&&grp().length>1?`<div class="sp-tabs sp-sub" style="flex-wrap:wrap;justify-content:center;gap:.3em"><button data-s="all" class="${sub==='all'?'on':''}" style="padding:0 .8em">전체</button>${grp().map(k=>`<button data-s="${k}" class="${sub===k?'on':''}" style="padding:0 .8em">${SLB[k]||k}</button>`).join('')}</div>`:''}<div class="sp-main"><div class="sp-gw"><div class="sp-grid">${L.length?L.map((x,i)=>`<button class="sp-it ${i===sel?'on':''} ${tab==='buy'&&x.own&&inv[x.id]&&!x.eq?'lock':''} ${x.eq&&WEAR[x.eq]===x.wid?'worn':''}" data-i="${i}"><img src="${ICO(x.icon)}" alt="" class="${/^nt_/.test(x.id)?'nt':''}"><b>${x.nm}</b><small>${tab==='buy'&&x.own&&inv[x.id]?(x.eq&&WEAR[x.eq]===x.wid?'착용중':'보유중'):unit(x)+(cur(x)==='엽전'?' 냥':cur(x)==='눈송이'?' ❄':' 복')}</small>${inv[x.id]&&tab==='buy'&&!x.own?'<u>'+inv[x.id]+'</u>':''}${tab==='sell'?'<u>'+inv[x.id]+'</u>':''}</button>`).join(''):''}${tab==='sell'?Array(Math.max(0,8-L.length)).fill('<div class="sp-it sp-slot" aria-hidden="true"></div>').join(''):''}</div><div class="sp-sc">▼</div></div>
  <div class="sp-det">${c?`<div class="sp-pv">${c.fx?'<em class="sp-fx">'+c.fx+'</em>':''}${c.eq&&tab==='buy'?`<canvas id="sppv" width="128" height="128"></canvas>${c.eq==='nametag'?'':`<img class="sp-pi" src="${ICO(c.icon)}" alt="">`}`:`<img src="${ICO(c.icon)}" alt="">`}</div><div class="sp-tx"><div class="sp-hd"><h3>${c.nm}</h3><div class="sp-pr"><i class="sp-sl">/</i>${(unit(c)*qty).toLocaleString('ko-KR')} ${cur(c)==='엽전'?'냥':cur(c)}</div></div><p>${String(c.d||'').replace(/([.!?…)])\s+(?=\S)/g,'$1<br>')}</p><div class="sp-ac">${c.own&&tab==='buy'?'':`<div class="sp-q"><button data-q="-1">−</button><b>${qty}</b><button data-q="1">+</button></div>`}${(animal==='돼지'||animal==='쥐')&&tab==='buy'?'<button class="pp-b" id="spoff" type="button">'+(animal==='돼지'?'옷 모두 벗기':'모두 벗기')+'</button>':''}<button class="pp-b go" id="spgo" ${ok||(tab==='buy'&&c.eq&&inv[c.id])?'':'disabled'}>${tab==='buy'?(c.tk&&inv[c.id]?'행낭에 있어요':c.eq&&inv[c.id]?(WEAR[c.eq]===c.wid?'벗기':'입기'):'구매하기'):'판매하기'}</button></div></div>`:`<p style="width:100%;text-align:center;margin:1.2em 0;color:#8a6a4e">${tab==='sell'&&!L.length?'팔 수 있는 물건이 없어요':'물건을 골라 주세요'}</p>`}</div></div>
  </div></div>`;drawAv($('#spav'),D.av);window.__spFix&&window.__spFix(animal,tab);window.__hsHint&&window.__hsHint($('.sp-gw'),animal);window.__tryW=window.__tryW||{};let suitNo=false;if(picked&&c&&c.eq&&tab==='buy'&&c.eq!=='nametag'&&!tryOff&&/^(head|band|ear|hair)$/.test(c.eq)&&window.__isSuit&&window.__isSuit(Object.assign({},WEAR,window.__tryW).top)){suitNo=true;try{toast('인형탈 옷을 입고 있으면\n모자·탈은 못 써요.')}catch(_){}}if(picked&&c&&c.eq&&tab==='buy'&&c.eq!=='nametag'&&!suitNo){if(tryOff){if(window.__tryW[c.eq]!==null)delete window.__tryW[c.eq]}else{window.__tryW[c.eq]=c.wid;/* 머리 쪽은 하나만: 다른 머리 칸은 입어 보기에서 벗김 */const HG=['head','band','ear','hair'];if(HG.includes(c.eq))HG.forEach(k=>{if(k!==c.eq)window.__tryW[k]=null});/* 인형탈 옷 ↔ 머리·바지는 같이 못 입음 */window.__suitOff(Object.assign({},WEAR,window.__tryW),c.eq,c.wid).forEach(k=>{window.__tryW[k]=null})}}if(tryOff&&c&&c.eq&&c.eq!=='nametag')tryOn($('#sppv'),Object.assign({},c,{wid:window.__tryW[c.eq]===null?null:(WEAR[c.eq]||null)}));else tryOn($('#sppv'),/* 가게를 막 열었을 때(물건을 아직 안 누름)는 지금 입은 그대로 */(!picked&&c&&c.eq&&c.eq!=='nametag')?Object.assign({},c,{wid:(window.__tryW[c.eq]!==undefined?window.__tryW[c.eq]:WEAR[c.eq])||null}):suitNo?Object.assign({},c,{wid:window.__tryW[c.eq]||null}):c);{const g=$('.sp-grid'),sc=$('.sp-sc');if(g){g.scrollTop=_gs;g.scrollLeft=_gl}_anc.forEach(a=>{a[0].scrollTop=a[1]});if(g&&sc){const u=()=>sc.classList.toggle('off',g.scrollHeight-g.clientHeight<4||g.scrollTop+g.clientHeight>=g.scrollHeight-4);u();g.onscroll=u;setTimeout(u,80)}}setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
  $$('.sp-sub button').forEach(b=>b.onclick=()=>{sub=b.dataset.s;sel=0;qty=1;draw()});$$('.sp-tabs button[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;sub='all';sel=0;qty=1;msg=tab==='buy'?D.line:'어떤 걸 팔아 주실래요?';draw()});
  $$('.sp-it[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;picked=true;if(i===sel&&tab==='buy'){tryOff=!tryOff}else{sel=i;tryOff=false}qty=1;keepS=true;draw()});
  $$('.sp-q button').forEach(b=>b.onclick=()=>{qty+=+b.dataset.q;keepS=true;draw()});
  {const h=$('.sp-hd');const fx=()=>{const a=h.querySelector('h3'),pr=h.querySelector('.sp-pr'),sl=pr&&pr.querySelector('.sp-sl');if(!a||!sl)return;sl.style.display='';const A=a.getBoundingClientRect(),P=pr.getBoundingClientRect();if(A.height&&P.top>=A.bottom-2)sl.style.display='none'};/* '/ 값'이 다음 줄로 내려가면 / 숨김(화면에 그려진 뒤 잼) */if(h){requestAnimationFrame(fx);if(window.ResizeObserver)new ResizeObserver(fx).observe(h)}}
  {const off=$('#spoff');if(off)off.onclick=()=>{/* 가게 안 미리보기에서만 벗김(진짜 입은 옷은 그대로) */const SL=animal==='돼지'?['top','bottom','hand']:['head','hair','face','band','ear','neck','waist','back','wing','hand'];window.__tryW={};SL.forEach(k=>{window.__tryW[k]=null});tryOff=true;msg='벗은 모습이에요!';keepS=true;draw()}}const go=$('#spgo');if(go)go.onclick=()=>{if(tab==='buy'&&c&&c.eq&&inv[c.id]){const on=WEAR[c.eq]!==c.wid;window.setWear(c.eq,on?c.wid:null);msg=on?'잘 어울려요!':'벗었어요.';chime();keepS=true;draw();return}if(!ok)return;if(tab==='buy'&&!window.__spOK){/* 구매 확인 팝업: 가격 + (입어 본 다른 옷도 있으면) 목록 */
  const ex=Object.entries(window.__tryW||{}).map(([eq,wid])=>D.items.map(cat).find(k=>k&&k.eq===eq&&k.wid===wid)).filter(k=>k&&k.id!==c.id&&!inv[k.id]&&!(k.own&&inv[k.id]));
  const pr=(k,n)=>k.fl?(k.fl*n)+' ❄':(k.price*n).toLocaleString('ko-KR')+' 냥';
  const rows=[[c,qty]].concat(ex.map(k=>[k,1]));
  const sumC=rows.reduce((s,[k,n])=>s+(k.fl?0:k.price*n),0),sumF=rows.reduce((s,[k,n])=>s+(k.fl?k.fl*n:0),0);
  const okAll=coins>=sumC&&flakes>=sumF;
  const o=document.createElement('div');o.id='spcf';o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(30,20,40,.45);display:flex;align-items:center;justify-content:center;padding:16px';
  o.innerHTML=`<div style="background:#fffaf0;border:3px solid #8a5a3b;border-radius:16px;padding:16px 18px;width:min(320px,100%);box-shadow:0 6px 0 #5a3a2a;font-family:inherit;color:#4a2f20;text-align:center"><b style="font-size:17px;color:#c0503c">정말 구매하시겠어요?</b>
   <div style="margin:12px 0;display:flex;flex-direction:column;gap:6px;max-height:40vh;overflow:auto">${rows.map(([k,n])=>`<div style="display:flex;justify-content:space-between;gap:10px;background:#fbf1de;border-radius:10px;padding:7px 10px;font-size:14px"><span style="text-align:left">${k.nm}${n>1?' × '+n:''}</span><b style="white-space:nowrap">${pr(k,n)}</b></div>`).join('')}</div>
   ${rows.length>1?`<div style="display:flex;justify-content:space-between;font-size:15px;padding:0 4px 10px;border-bottom:1px dashed #d9b873;margin-bottom:10px"><span>합계 (${rows.length}개)</span><b style="color:#c0503c">${[sumC?sumC.toLocaleString('ko-KR')+' 냥':'',sumF?sumF+' ❄':''].filter(Boolean).join(' + ')}</b></div>`:''}
   ${okAll?'':'<p style="margin:0 0 10px;color:#c0503c;font-size:13px">엽전(눈송이)이 모자라요!</p>'}
   <div style="display:flex;gap:10px;justify-content:center"><button type="button" class="pp-b" data-x="no" style="min-width:6em">취소</button><button type="button" class="pp-b go" data-x="yes" ${okAll?'':'disabled'} style="min-width:6em">구매하기</button></div></div>`;
  document.body.appendChild(o);const cl=()=>o.remove();o.onclick=e=>{if(e.target===o)cl()};o.querySelector('[data-x=no]').onclick=cl;
  o.querySelector('[data-x=yes]').onclick=()=>{cl();ex.forEach(k=>{if(k.fl){flakes-=k.fl;LS('sv_fl',flakes)}else setCoins(coins-k.price);inv[k.id]=1;if(k.eq)window.setWear(k.eq,k.wid)});window.__spOK=true;try{go.onclick()}finally{window.__spOK=false}};
  return}
 if(tab==='buy'){if(c.fl){flakes-=c.fl*qty;LS('sv_fl',flakes);hudUp()}else setCoins(coins-c.price*qty);inv[c.id]=(inv[c.id]||0)+qty;msg='고마워요! 또 오세요~';if(c.tk)msg='행낭에 넣어 뒀어요!\n행낭 [기타]에서 쓰면 돼요.';window.qTick('buy');if(c.eq){window.setWear(c.eq,c.wid);msg='바로 입혀 줄게요! 잘 어울려요~'}chime()}else{inv[c.id]-=qty;if(inv[c.id]<=0)delete inv[c.id];setCoins(coins+unit(c)*qty);msg='좋은 값에 받았어요!'}LS('sv_inv',inv);keepS=true;draw()}}
 draw()};

// ---- 실시간 랭킹 게시판
window.reportScore=function(g,v){if(g==='dragon'&&v>0)window.qTick('dragon');const r=LS('sv_rank')||{};if(!(v<=(r[g]||0))){r[g]=v;LS('sv_rank',r)}};
// ---- 미니게임 전체 랭킹 (Supabase 표 sv_rank — docs/온라인_설정.md '3-2. 랭킹')
// 연날리기(kite-game)가 끝날 때 같은 주소의 iframe에서 window.parent.SV_RANK.submit('kite',{score,clear_ms})를 부른다.
// 로그인한 사람은 계정마다 가장 좋은 기록 한 줄이 서버에 남고, 손님은 저장 없이 '이 기록이면 몇 등'만 받는다.
/* 순위 초상화: 닉네임 → 동물·옷 (호패와 같은 모습으로 그림) */
window.__rkPub=rows=>{const AN=window.__rkAni=window.__rkAni||{},WW=window.__rkWear=window.__rkWear||{};let ch=0;
 (rows||[]).forEach(r=>{const n=r&&r.nick;if(!n)return;if(r.animal&&AN[n]!==r.animal){AN[n]=r.animal;ch=1}if(r.wear&&typeof r.wear==='object'){const j=JSON.stringify(r.wear);if(JSON.stringify(WW[n]||{})!==j){WW[n]=r.wear;ch=1}}});if(ch)window.__rkAniV=(window.__rkAniV||0)+1};
window.__myPub=()=>{let a='',w={};try{a=(JSON.parse(localStorage.getItem('sv_char'))||{}).animal||''}catch(_){}try{w=JSON.parse(localStorage.getItem('sv_wear2'))||{}}catch(_){}return{animal:String(a).slice(0,12),wear:w}};
/* 로그인한 사람: 동물·옷이 바뀌면 내 순위 줄·프로필에도 반영(다른 사람 순위판에 지금 모습으로) */
(function(){let last='';const RT=()=>(window.SV_ONLINE&&SV_ONLINE.rankTable)||'sv_rank';
 const tick=async()=>{try{const c=window.__sb;if(!c||window.__svLeaving||!window.__rdy)return;const {data}=await c.auth.getSession();const ss=data&&data.session;if(!ss)return;const uid=ss.user.id,P=window.__myPub(),j=uid+JSON.stringify(P);if(j===last||!P.animal)return;last=j;
  let r=await c.from('profiles').update({animal:P.animal,wear:P.wear}).eq('id',uid);if(r.error)await c.from('profiles').update({animal:P.animal}).eq('id',uid);
  r=await c.from(RT()).update({animal:P.animal,wear:P.wear}).eq('user_id',uid);if(r.error)await c.from(RT()).update({animal:P.animal}).eq('user_id',uid)}catch(_){}};
 setTimeout(tick,6000);setInterval(tick,20000)})();
window.SV_RANK=(()=>{const T=()=>(window.SV_ONLINE&&SV_ONLINE.rankTable)||'sv_rank';
 // 연날리기: 1000m에 도달한 기록만 순위에 든다(도달 시간이 빠른 순). 못 닿은 판은 기록하지 않는다 / 그 밖의 게임: 점수 높은 순
 const CLEAR_ONLY={kite:1};
 const counts=(g,r)=>!CLEAR_ONLY[g]||r.clear_ms>0;
 const CMP={kite:(a,b)=>{const ac=a.clear_ms>0,bc=b.clear_ms>0;if(ac&&bc)return a.clear_ms-b.clear_ms;if(ac!==bc)return ac?-1:1;return b.score-a.score}};
 const cmp=g=>CMP[g]||((a,b)=>b.score-a.score);
 const clean=r=>({animal:typeof r.animal==='string'?r.animal.slice(0,12):'',user_id:r.user_id||null,nick:r.nick||'',score:Math.max(0,Math.floor(+r.score||0)),clear_ms:+r.clear_ms>0?Math.round(+r.clear_ms):null});
 async function sess(){const c=window.__sb;if(!c)return{c:null,uid:null};try{const {data}=await c.auth.getSession();return{c,uid:data&&data.session?data.session.user.id:null}}catch(e){return{c,uid:null}}}
 async function list(g){const {c,uid}=await sess();if(!c)return null;try{const {data,error}=await c.from(T()).select('*').eq('game',g).limit(3000);if(error)throw error;
  /* 랭킹 줄 옆 캐릭터: 닉네임 → 동물·옷 */window.__rkPub&&window.__rkPub((data||[]).map(r=>({nick:r.nick,animal:r.animal,wear:r.wear})));return{rows:(data||[]).map(clean).filter(r=>counts(g,r)).sort(cmp(g)),uid,c}}catch(e){console.warn('[눈꽃마을] 랭킹 불러오기 실패',e);return null}}
 // 이 기기의 내 최고 기록 (게시판의 '나' 줄, 서버가 없을 때도 보인다)
 function keepLocal(g,row){try{const r=LS('sv_rank')||{},k=g+'_row';if(!r[k]||cmp(g)(row,r[k])<0)r[k]=row;if(!(row.score<=(r[g]||0)))r[g]=row.score;LS('sv_rank',r)}catch(e){}}
 async function submit(g,raw){const row=clean(raw);if(!counts(g,row))return null;keepLocal(g,row);
  const L=await list(g);if(!L)return null;const uid=L.uid;let me=row,saved=false;
  if(uid){const mine=L.rows.find(r=>r.user_id===uid);
   if(mine&&cmp(g)(mine,row)<=0){me=mine;saved=true}
   else{try{const nick=String((typeof NICK!=='undefined'&&NICK)||localStorage.getItem('nick')||'마을 친구').slice(0,12);
    const base={game:g,user_id:uid,nick,score:row.score,clear_ms:row.clear_ms,updated_at:new Date().toISOString()};let ani='';try{ani=(JSON.parse(localStorage.getItem('sv_char'))||{}).animal||''}catch(_){}
    const PB=window.__myPub?window.__myPub():{animal:ani,wear:{}};let {error}=await L.c.from(T()).upsert(Object.assign({animal:PB.animal||ani,wear:PB.wear},base),{onConflict:'game,user_id'});if(error)({error}=await L.c.from(T()).upsert(Object.assign({animal:ani},base),{onConflict:'game,user_id'}));if(error)({error}=await L.c.from(T()).upsert(base,{onConflict:'game,user_id'}));/* animal 칸이 없는 표면 빼고 다시 */
    if(error)throw error;saved=true}catch(e){console.warn('[눈꽃마을] 랭킹 저장 실패',e)}}}
  const others=L.rows.filter(r=>!uid||r.user_id!==uid);
  return{rank:others.filter(r=>cmp(g)(r,me)<0).length+1,total:others.length+1,saved,loggedIn:!!uid}}
 return{submit,list,cmp}})();
// ---- 승률 랭킹 (윷놀이·썰매): Supabase 함수 sv_winrate — 윷놀이 저장소 supabase/ranking.sql, docs/온라인_설정.md '3-3'
// 승/패는 게임 서버가 game_results 표에 적고, 게시판은 이 함수로 닉네임·승·판 수·내 줄인지(me)만 받아 온다.
// 받아 오는 줄은 이미 승률 높은 순 → 판 수 많은 순 → 닉네임 순으로 정렬되어 있다.
window.SV_WINRATE=(()=>{const MIN=3;// 이 판 수 이상 한 사람만 순위 번호를 받는다
 // 게임('yut' | 'pond')의 승률 목록. 실패하면 null
 async function list(g){const c=window.__sb;if(!c)return null;
  try{const {data,error}=await c.rpc('sv_winrate',{p_game:g});if(error)throw error;
   return (data||[]).map(r=>({nick:String(r.nick||'마을 친구'),wins:r.wins|0,plays:r.plays|0,me:!!r.me}))}
  catch(e){console.warn('[눈꽃마을] 승률 랭킹 불러오기 실패',e);return null}}
 // 순위 매기기: min판 이상인 줄만 1부터 번호를 붙인다. 내 줄(me)은 mine으로 따로 (min판 미만이면 rank는 null)
 function view(rows,min=MIN){const pct=r=>Math.round(r.wins/r.plays*100);const ranked=[];let mine=null;
  for(const r of rows){if(r.plays>=min)ranked.push({rank:ranked.length+1,nick:r.nick,pct:pct(r),plays:r.plays,me:r.me});
   if(r.me)mine={rank:r.plays>=min?ranked.length:null,pct:pct(r),plays:r.plays}}
  return{ranked,mine}}
 // 지금 로그인해 있는지 (손님이면 false)
 async function loggedIn(){const c=window.__sb;if(!c)return false;try{const {data}=await c.auth.getSession();return !!(data&&data.session)}catch(e){return false}}
 return{list,view,loggedIn,MIN}})();
const fmtKite=r=>{if(r.clear_ms>0){const s=r.clear_ms/1000,m=Math.floor(s/60);return '🌕 '+(m?m+'분 ':'')+(s-m*60).toFixed(1)+'초'}return r.score+'m'};
/* 게임 순위 창 맨 아래 기록 기준 (2026-12-21) */const RK_CRIT=k=>({kite:'1000m(달)에 도달한 기록만 · 도달 시간이 빠른 순',jeon:'한 판 최고 점수 · 점수가 높은 순',yut:(window.SV_WINRATE?window.SV_WINRATE.MIN:3)+'판 이상 한 사람만 · 승률이 높은 순',pond:(window.SV_WINRATE?window.SV_WINRATE.MIN:3)+'판 이상 한 사람만 · 승률이 높은 순'})[k]||'';
window.rankBoard=function(){const GS=[['kite','연날리기','m'],['yut','윷놀이','점'],['jeon','전 훔쳐먹기','점'],['pond','썰매타기','점']];let cur=0;
 const SAMPLE={kite:[['눈송이냥',88400],['호랑이연',94100],['달토끼',99800],['바람개비',104300],['구름이',111700],['얼레왕',118200],['꼬리연',126500],['아기양',134900],['솜사탕',148300],['뚜벅이',163000]],yut:[['윷왕',34],['모도장',28],['도개걸',24],['백도',19],['낙장',15],['빽도',12],['개굴',9],['걸이',7],['윷돌',5],['말판',3]],dragon:[['용사냥꾼',8],['대박이',7],['꿀단지',6],['금전수',5],['엽전이',4],['복돌이',3],['한냥',3],['반냥',2],['동전팔',2],['쭈뼛이',1]],jeon:[['전도둑',2480],['호박전',2210],['동그랑땡',1960],['육전왕',1720],['꼬치전',1490],['표고전',1270],['감자전',1030],['동태전',820],['배추전',560],['깻잎전',310]],pond:[['쌩쌩이',88],['얼음왕',79],['눈썰매',71],['미끄럼',63],['씽씽',54],['펭귄',46],['스키어',38],['꽁꽁',29],['얼음꽃',21],['살얼음',13]],flake:[['눈꽃수집가',13],['흰토끼',12],['설경',11],['눈사람',10],['한겨울',9],['솜눈',8],['서리',7],['고드름',6],['첫눈',5],['싸락눈',4]]};
 if(!ppOpen('게임 순위','<div class="ppw"><div class="pp"></div></div>'))return;
 // 연날리기 전체 랭킹은 서버(sv_rank)에서 — 받아 오면 다시 그린다
 // 게시판을 열 때마다 새 번호. 늦게 도착한 결과는 "지금 열려 있는 이 게시판"일 때만 다시 그린다
 // (닫았다가 다시 열었거나 다른 창으로 바뀌었으면 건드리지 않는다)
 const gen=window.__rkGen=(window.__rkGen||0)+1;
 const live=()=>{const l=document.querySelector('.rk-list');return SnowHelp.isOpen&&!!l&&l.dataset.rk==gen};
 let KR=null;window.SV_RANK.list('kite').then(r=>{KR=r;if(GS[cur][0]==='kite'&&live())draw()});
 // 전 훔쳐먹기도 서버(sv_rank, game='jeon', 점수 높은 순)에서
 let JR=null;window.SV_RANK.list('jeon').then(r=>{JR=r;if(GS[cur][0]==='jeon'&&live())draw()});
 // 윷놀이·썰매 승률 순위도 게시판을 열 때마다 새로 받아 온다. WR[게임]: undefined=불러오는 중, null=실패, {rows,login}
 // 받아 왔을 때 그 탭이 열려 있을 때만 다시 그린다 (다른 탭 화면을 덮어쓰지 않게)
 /* 승률 순위는 동물이 안 와서, 모든 게임 기록에서 닉네임→동물을 한 번 받아 둠. 열려 있는 동안 새로 알게 되면 초상화 다시 그림 */
 (async()=>{try{const c=window.__sb;if(!c)return;const RT=(window.SV_ONLINE&&SV_ONLINE.rankTable)||'sv_rank';let {data,error}=await c.from(RT).select('nick,animal,wear').limit(5000);if(error)({data}=await c.from(RT).select('nick,animal').limit(5000));window.__rkPub((data||[]).map(r=>({nick:r.nick,animal:r.animal,wear:r.wear})));
  /* 순위에 동물이 안 오는 사람(윷놀이·썰매)도: 계정 프로필의 동물·옷 */const P=await c.from('profiles').select('nickname,animal,wear').limit(5000);if(!P.error)window.__rkPub((P.data||[]).map(r=>({nick:r.nickname,animal:r.animal,wear:r.wear})))}catch(_){}})();
 {let v0=window.__rkAniV||0;const iv=setInterval(()=>{if(!live()){clearInterval(iv);return}const v=window.__rkAniV||0;if(v!==v0){v0=v;document.querySelectorAll('.rk-r .rk-av').forEach(e=>e.remove());rkDeco()}},1000)}
 const WR={};['yut','pond'].forEach(g=>Promise.all([window.SV_WINRATE.list(g),window.SV_WINRATE.loggedIn()]).then(([rows,login])=>{WR[g]=rows?{rows,login}:null;if(GS[cur][0]===g&&live())draw()}));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // 승률 탭(윷놀이·썰매)의 말풍선 한마디·순위 줄·안내 줄
 function winPart(k){const note='승률 순 · 같으면 많이 한 순 · '+window.SV_WINRATE.MIN+'판 이상부터',W=WR[k];
  if(W===undefined)return{say:'기록을 불러오는 중이에요…',rows:'',note};
  /* 서버 기록이 없으면(연결 전·아직 아무도 안 함) 예시 순위를 보여 줌 */
  const SW={yut:[['윷왕',27,32],['모도장',22,29],['도개걸',19,27],['백도',16,24],['낙장',13,21],['빽도',11,20],['개굴',8,16],['걸이',6,14],['윷돌',4,11],['말판',2,8]],pond:[['쌩쌩이',30,34],['얼음왕',25,31],['눈썰매',20,27],['미끄럼',17,25],['씽씽',14,22],['펭귄',11,19],['스키어',9,17],['꽁꽁',6,13],['얼음꽃',4,10],['살얼음',2,7]]};
  let WW=W;if(W===null||!W.rows.length)WW={rows:SW[k].map(x=>({nick:x[0],wins:x[1],plays:x[2],me:false})),login:false,ex:1};
  const {ranked,mine}=window.SV_WINRATE.view(WW.rows),MIN=window.SV_WINRATE.MIN;
  if(WW.ex)return{say:'',rows:ranked.slice(0,10).map(r=>`<div class="rk-r"><b>${r.rank}</b><span>${esc(r.nick)}</span><em>${r.pct}% / ${r.plays}판</em></div>`).join(''),note:'예시 기록'};
  if(!ranked.length&&!mine)return{say:'아직 기록이 없어요. 한 판 해 봐요!',rows:'',note};
  const line=(rk,nm,val,me)=>`<div class="rk-r ${me?'me':''}"><b>${rk}</b><span>${esc(nm)}</span><em>${val}</em></div>`,fmt=r=>r.pct+'% / '+r.plays+'판';
  let rows=ranked.slice(0,10).map(r=>line(r.rank,r.me?myName:r.nick,fmt(r),r.me)).join('');
  if(mine&&mine.rank>10)rows+=line(mine.rank,myName,fmt(mine),1);// 10등 밖이면 맨 아래에 내 줄
  if(W.login&&!(mine&&mine.rank))rows+=line('-',myName,(mine?mine.plays:0)+'/'+MIN+'판',1);// 아직 MIN판 미만
  const say=!W.login?'로그인하면 랭킹에 올라요!':mine&&mine.rank?'내 순위는 '+mine.rank+'위! 더 올라가 보자~':MIN+'판을 채우면 순위에 올라요!';
  return{say,rows,note}}
 const me=()=>{const r=LS('sv_rank')||{};return{kite:r.kite||0,yut:r.yut||0,jeon:r.jeon||0,pond:r.pond||0,dragon:r.dragon||0,flake:flakes}};
 const myName='나 ('+(typeof NICK!=='undefined'?NICK:'눈토끼')+')';
 function kiteList(){const lr=(LS('sv_rank')||{}).kite_row,local=lr&&lr.clear_ms>0?lr:null;/* 1000m 도달 기록만 */
  if(KR){const L=KR.rows.map(r=>[KR.uid&&r.user_id===KR.uid?myName:(r.nick||'마을 친구'),fmtKite(r),KR.uid&&r.user_id===KR.uid?1:0,r]);
   if(!L.some(x=>x[2])&&local){const i=KR.rows.filter(r=>window.SV_RANK.cmp('kite')(r,local)<0).length;L.splice(i,0,[myName,fmtKite(local),1,local])}
   return{L,server:true,has:!!(local||L.some(x=>x[2]))}}
  const L=SAMPLE.kite.map(x=>[x[0],fmtKite({score:1000,clear_ms:x[1]}),0,{score:1000,clear_ms:x[1]}]);
  if(local)L.push([myName,fmtKite(local),1,local]);L.sort((a,b)=>window.SV_RANK.cmp('kite')(a[3],b[3]));return{L,server:false,has:!!local}}
 function jeonList(){const best=me().jeon;
  const L=JR.rows.map(r=>[JR.uid&&r.user_id===JR.uid?myName:esc(r.nick||'마을 친구'),r.score+' 점',JR.uid&&r.user_id===JR.uid?1:0,r.score]);
  if(!L.some(x=>x[2])&&best>0){const i=JR.rows.filter(r=>r.score>best).length;L.splice(i,0,[myName,best+' 점',1,best])}
  return{L,has:L.some(x=>x[2])}}
 function draw(){const[k,nm,u]=GS[cur];let L,my,mv,has,server,P;
  if(k==='yut'||k==='pond')P=winPart(k);// 윷놀이·썰매: 서버 승률 순위
  else{
  if(k==='kite'){const R=kiteList();L=R.L;server=R.server;has=R.has;my=L.findIndex(x=>x[2])+1;mv=my?L[my-1][1]:''}
  else if(k==='jeon'&&JR){const R=jeonList();L=R.L;server=true;has=R.has;my=L.findIndex(x=>x[2])+1;mv=my?L[my-1][1]:''}
  else{mv=me()[k];L=((window.RANKDATA&&window.RANKDATA[k])||SAMPLE[k].slice()).map(x=>[x[0],x[1]+' '+u,0,x[1]]);L.push([myName,mv+' '+u,1,mv]);L.sort((a,b)=>b[3]-a[3]);my=L.findIndex(x=>x[2])+1;has=mv>0;server=!!window.RANKDATA;mv=mv+' '+u}
  // 말풍선 한마디는 휴대폰에서도 한 줄에 들어가게 짧게
  P={say:has&&my?'내 순위는 '+my+'위! 더 올라가 보자~':(k==='kite'?'1000m에 닿으면 랭킹에 올라가요!':'아직 기록이 없어요. 도전해 봐요!'),
   rows:L.slice(0,10).map((x,i)=>`<div class="rk-r ${x[2]?'me':''}"><b>${i+1}</b><span>${x[0]}</span><em>${x[1]}</em></div>`).join('')+(my>10?`<div class="rk-r me"><b>${my}</b><span>나</span><em>${mv}</em></div>`:''),
   note:server?(k==='kite'?'1000m에 도달한 기록만 · 빠른 순':'서버 기록'):'지금은 예시 기록이에요. 서버가 연결되면 실시간으로 바뀌어요.'}}
  $('.sh-guide').innerHTML=`<div class="ppw"><div class="pp rk-pp sh-nopg">
  <div class="sp-tabs rk-tabs">${GS.map((g,i)=>`<button data-i="${i}" class="${i===cur?'on':''}">${g[1].replace(' 최고 연승','').replace(' 수집','')}</button>`).join('')}</div>
  <div class="rk-list" data-rk="${gen}">${P.rows||`<p class="rk-emp">${P.say}</p>`}</div>
  <p class="rk-note">${RK_CRIT(k)}</p></div></div>`;/* 아래: 게임마다 기록 기준 한 줄 (예시 기록일 때도) *//* 강아지·말풍선·예시 안내 없이 순위 목록만 크게 */
  rkDeco();rkMove(k);rkClick(k,nm);setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
  $$('.rk-tabs button').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()})}
 /* 줄마다 그 사람 캐릭터 그대로(정면 그림). 나는 지금 입은 옷까지. 예시 기록은 이름으로 동물을 정하고, 서버 기록인데 동물 정보가 없으면 ❄ */
 const myAni=()=>{try{return (JSON.parse(localStorage.getItem('sv_char'))||{}).animal||localStorage.getItem('sv_animal')||'rabbit'}catch(_){return 'rabbit'}};
 const SN=new Set(Object.values(SAMPLE).flat().map(x=>x[0]).concat(['윷왕','모도장','도개걸','백도','낙장','빽도','개굴','걸이','윷돌','말판','쌩쌩이','얼음왕','눈썰매','미끄럼','씽씽','펭귄','스키어','꽁꽁','얼음꽃','살얼음']));
 const hs=t=>{let h=0;for(const ch of t)h=(h*31+ch.charCodeAt(0))>>>0;return h};
 const aniOf=(nm,me)=>{const AL=((window.SV_CHAR_DATA&&SV_CHAR_DATA.ANIMALS)||[]).map(a=>a[0]);if(me)return myAni();
  /* 다른 사람 동물: 랭킹 표·지금 접속한 사람(온라인)·전에 본 사람(sv_rkani)에서 찾음 */
  let M=window.__rkAni||{};try{M=Object.assign({},JSON.parse(localStorage.getItem('sv_rkani')||'{}'),M)}catch(_){}
  let a=M[nm];if(!a&&nm.length>8)a=M[nm.slice(0,8)];return a||(SN.has(nm)&&AL.length?AL[hs(nm)%AL.length]:'')};
 /* 32x44 캔버스에 캐릭터 전신(나는 svDrawAv로 옷까지) */
 /* 다른 사람이 지금 입은 옷·꾸미기(접속 중 받은 것, 전에 본 것은 sv_rkwear) */
 const wearOf=nm=>{let M=window.__rkWear||{};try{M=Object.assign({},JSON.parse(localStorage.getItem('sv_rkwear')||'{}'),M)}catch(_){}return M[nm]||(nm.length>8?M[nm.slice(0,8)]:null)};
 const drawOtherAv=(c,a,w)=>{const C=window.__aniRef&&window.__aniRef(a);if(!C||typeof WORDER==='undefined'||typeof WL==='undefined')return false;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,32,44);x.drawImage(C.i,0,0,32,32,0,12,32,32);
  for(const sl of WORDER){const id=w[sl];if(!id||sl==='nametag'||window.__hideSl&&window.__hideSl(sl,a,w))continue;let li=sl==='feet'&&window.__shoeFor?window.__shoeFor(id,C,a):sl==='bottom'&&window.__botFor?window.__botFor(id,a,C):sl==='top'&&window.__topFor?window.__topFor(id,a,C):(window.__wlNeed?window.__wlNeed(id):WL[id]);if(!li||!(li.naturalWidth||li.width))continue;
   if(sl==='bottom'&&w.top&&window.__botMask){const t0=window.__topFor?window.__topFor(w.top,a,C):WL[w.top],bm=window.__botMask(li,t0,0,0,0);if(bm){x.drawImage(bm,0,0);continue}}
   x.drawImage(li,0,0,32,44,0,(sl==='face'&&!li.__fdy?(window.__faceDY||0):0),32,44)}return true};
 const drawCh=(c,a,me,nm)=>{if(me&&window.svDrawAv){window.svDrawAv(c);return}{const w=nm&&wearOf(nm);if(a&&w&&Object.keys(w).length&&drawOtherAv(c,a,w))return}const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,32,44);const IM=window.__svIntroImg,m=(window.__INTRO_MAP||{})['i_'+a];
  if(a&&m&&IM&&IM.complete&&IM.naturalWidth)x.drawImage(IM,m[0],m[1],32,32,0,12,32,32);else{x.font='14px sans-serif';x.textAlign='center';x.fillStyle='#8aa8c8';x.fillText('❄',16,30)}};
 function rkDeco(){$$('.rk-r').forEach(r=>{if(r.querySelector('.rk-av'))return;const nm=(r.querySelector('span')||{}).textContent||'',me=r.classList.contains('me');
   const w=document.createElement('i');w.className='rk-av';const c=document.createElement('canvas');c.width=32;c.height=44;w.appendChild(c);drawCh(c,aniOf(nm,me),me,nm);
   r.insertBefore(w,r.querySelector('span'))})}
 /* 순위 변동: 지난번과 순위가 달라졌으면 ↑(빨강)/↓(파랑). 예시 기록은 이름으로 정한 임의 변동 */
 function rkMove(k){const now={};$$('.rk-r').forEach(r=>{const n=(r.querySelector('span')||{}).textContent,b=+(r.querySelector('b')||{}).textContent;if(n&&b)now[n]=b});
  const S=LS('sv_rk_move')||{},o=S[k]||{cur:{},prev:{}};if(JSON.stringify(o.cur)!==JSON.stringify(now)){o.prev=o.cur;o.cur=now;S[k]=o;LS('sv_rk_move',S)}
  $$('.rk-r').forEach(r=>{const n=(r.querySelector('span')||{}).textContent,b=now[n];if(!b||r.querySelector('.rk-d'))return;
   const d=o.prev[n]!=null?o.prev[n]-b:(SN.has(n)?[2,0,-1,1,0,-2,3,0,-1,1][hs(n+k)%10]:0);
   const e=document.createElement('i');e.className='rk-d '+(d>0?'up':d<0?'dn':'eq');e.textContent=d>0?'↑'+d:d<0?'↓'+(-d):'-';r.insertBefore(e,r.querySelector('em'))})}
 /* 순위에 든 사람을 누르면 호패(읽기 전용) */
 const SAY=['오늘도 한 판 해 볼까?','1등 자리는 내 거야!','설날엔 떡국이지~','눈꽃마을 최고!','같이 놀자~','연습만이 살 길!'];
 function rkClick(k,gn){$$('.rk-r').forEach(r=>{r.style.cursor='pointer';r.onclick=()=>{const nm=(r.querySelector('span')||{}).textContent,me=r.classList.contains('me'),a=aniOf(nm,me);
   const P=me?(LS('sv_prof')||{}):{},name=me?(typeof NICK!=='undefined'?NICK:nm):nm,say=me?(P.say||'아직 한마디가 없어요'):(SN.has(nm)?SAY[hs(nm)%SAY.length]:'반가워요!');
   const an=a?((window.svAnimalName&&svAnimalName(a))||(window.ANI_N||[])[(window.ANI_K||[]).indexOf(a)]||''):'';
   const rk=(r.querySelector('b')||{}).textContent,val=(r.querySelector('em')||{}).textContent;
   const old=document.getElementById('rkhp');if(old)old.remove();const o=document.createElement('div');o.id='rkhp';
   const ttl='';/* 칭호는 게임 기록으로 줌(이름표 아님) */
   o.innerHTML=`<div class="rkh"><button type="button" class="rkh-x" aria-label="닫기">✕</button><p class="rkh-t">❄ 눈꽃마을 호패 ❄</p><div class="rkh-av"><canvas width="32" height="44"></canvas></div><p class="rkh-rec">${esc(gn)} ${esc(rk)}위 · ${esc(val)}</p><div class="rkh-tb"><b>이름</b><span>${esc(name)}</span><b>칭호</b><span class="${ttl?'':'no'}">${esc(ttl||'아직 얻은 칭호가 없어요')}</span><b>동물</b><span>${esc(an||'-')}</span></div><div class="rkh-bd"><i></i><i></i><i></i></div></div>`;
   const gd=document.querySelector('.sh-back:not([hidden]) .sh-guide'),mt=document.querySelector('.sh-back:not([hidden]) .sh-mt');
   if(gd&&mt){/* 두루마리 안에서 호패: 왼쪽 초상화 · 오른쪽 순위·기록, 아래 이름표. ✕는 순위로 돌아감 */const t0=mt.textContent,keep=[...gd.children];keep.forEach(n=>{n.dataset.rkd=n.style.display;n.style.display='none'});
    const m=String(val).match(/(\d+)%\s*\/\s*(\d+)\s*판/),rec=m?`<span>승률 <b>${m[1]}%</b></span><span>게임 <b>${m[2]}판</b></span>`:`<span>기록 <b>${esc(val)}</b></span>`;
    const w=document.createElement('div');w.className='ppw rkhw';w.innerHTML=`<div class="pp rkh-pp sh-nopg"><div class="rkh-hd"><div class="rkh-av"><canvas width="32" height="44"></canvas></div><div class="rkh-rk"><p class="rkh-g">${esc(gn)} <b>${esc(rk)}위</b></p>${rec}</div></div>`+o.querySelector('.rkh-tb').outerHTML+`</div>`;gd.appendChild(w);mt.textContent='호패';
    const x=document.querySelector('.sh-back:not([hidden]) .sh-x');const back=()=>{x&&x.removeEventListener('click',onX,true);w.remove();keep.forEach(n=>{n.style.display=n.dataset.rkd||''});mt.textContent=t0;window.dispatchEvent(new Event('resize'))};
    function onX(e){if(!document.body.contains(w))return x.removeEventListener('click',onX,true);e.preventDefault();e.stopImmediatePropagation();back()}x&&x.addEventListener('click',onX,true);
    drawCh(w.querySelector('canvas'),a,me,nm);window.dispatchEvent(new Event('resize'));try{if(window.chime)chime()}catch(_){}return}
   ['click','pointerdown','touchstart','keydown'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()));
   o.onclick=e=>{if(e.target===o)o.remove()};document.body.appendChild(o);o.querySelector('.rkh-x').onclick=()=>o.remove();drawCh(o.querySelector('canvas'),a,me,nm);try{if(window.chime)chime()}catch(_){}}})}
 draw()};
// ---- 용 동전 내기 (참가비 자동, 배수 사다리, 픽셀 동전)
const COIN_PX=(()=>{const mk=f=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
 const O='#7a4a10',G='#f2c14e',L='#ffe58a',D='#c98f2a',K='#5a3410';
 for(let y=0;y<16;y++)for(let i=0;i<16;i++){const d=Math.hypot(i-7.5,y-7.5);if(d>7.7)continue;x.fillStyle=d>6.6?O:(d>5.4?D:((i+y<10&&d<5)?L:G));x.fillRect(i,y,1,1)}
 if(f==='뒤'){x.fillStyle=D;x.fillRect(4,4,8,8);x.fillStyle=K;x.fillRect(5,5,6,6);x.fillStyle=G;x.fillRect(6,6,4,4);x.fillStyle=K;x.fillRect(7,7,2,2);x.fillStyle=L;x.fillRect(2,7,1,2);x.fillRect(13,7,1,2);x.fillRect(7,2,2,1);x.fillRect(7,13,2,1)}
 else{/* 앞면: 발바닥 */x.fillStyle=K;[[4,6,2,2],[6,4,2,2],[9,4,2,2],[11,6,2,2],[6,8,5,3],[7,11,3,1],[5,9,1,1],[11,9,1,1]].forEach(a=>x.fillRect(...a));x.fillStyle=L;x.fillRect(7,9,1,1)}
 return c};return{'앞':mk('앞'),'뒤':mk('뒤')}})();
function dgPaint(cv,face,sx,lift,spark){const x=cv.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,cv.width,cv.height);const S=6,cx=cv.width/2,gy=cv.height-14;
 x.fillStyle='rgba(90,60,40,.22)';const sw=Math.round(30*(1-Math.min(1,lift/90)*.5));x.fillRect(Math.round(cx-sw/2),gy,sw,5);
 x.save();x.translate(Math.round(cx),Math.round(gy-48-lift));const w=Math.abs(sx);
 if(w<.14){x.fillStyle='#7a4a10';x.fillRect(-2,-48,4,96);x.fillStyle='#c98f2a';x.fillRect(-1,-48,2,96)}
 else{x.scale(sx,1);x.drawImage(COIN_PX[face],-48,-48,96,96)}
 x.restore();
 if(spark){x.fillStyle='#fff6c8';[[-34,-20],[36,-30],[-40,8],[42,14]].forEach((q,i)=>{if((spark+i)%2)x.fillRect(Math.round(cx+q[0]),Math.round(gy-48+q[1]),4,4)})}}
window.dragonGame=function(){const FEE=30,MULT=[2,3,5,8,12];let ph='intro',wins=0,pick=null,last='앞',msg='참가비 '+FEE+'냥! 맞힐 때마다 배수가 올라간다~',busy=false,live=true;
 if(!ppOpen('용의 동전 내기','<div class="ppw"><div class="pp"></div></div>',()=>{live=false;if(ph==='pick'&&!busy&&wins===0)setCoins(coins+FEE);else if(ph==='won'&&wins>0)setCoins(coins+pay())}))return;window.__stopMove&&window.__stopMove();
 const pay=()=>wins>0?FEE*MULT[wins-1]:0;
 const lad=()=>`<div class="dg-lad">${MULT.map((m,i)=>`<div class="${i<wins?'done':''} ${i===wins&&ph!=='lost'?'now':''}"><i></i><b>×${m}</b></div>`).join('')}</div>`;
 const mini=f=>`<canvas class="dg-mini" data-f="${f}" width="16" height="16"></canvas>`;
 function draw(){const g=$('.sh-guide');if(!g)return;let body='';
  /* 판(왼쪽: 동전·용의 말) + 상금표(오른쪽) + 버튼(아래) */const C='<canvas class="dg-cv" id="dgc" width="150" height="170"></canvas>';let pot='',act='';
  if(ph==='intro'){pot='참가비 '+FEE+' 냥';act=`<div class="pp-bt dg-row"><button class="pp-b go big" id="dgst" ${coins>=FEE?'':'disabled'}>${coins>=FEE?'도전!':'엽전 부족'}</button><button class="pp-b big" id="dgx">나가기</button></div>`}
  else if(ph==='pick'){pot=(wins>0?'지금 '+pay()+' 냥 · ':'')+'맞히면 '+FEE*MULT[wins]+' 냥';act=`<div class="dg-pick">${['앞','뒤'].map(f=>`<button data-p="${f}" ${busy?'disabled':''}>${mini(f)}${f}</button>`).join('')}</div>`}
  else if(ph==='won'){pot='성공! '+pay()+' 냥';act=`<div class="pp-bt dg-row"><button class="pp-b go big" id="dgc2">계속 → ×${MULT[wins]}</button><button class="pp-b big" id="dgq">${pay()} 냥 받기</button></div>`}
  else{pot='아쉽네요… 참가비를 잃었어요';act=`<div class="pp-bt dg-row"><button class="pp-b go big" id="dgre" ${coins>=FEE?'':'disabled'}>다시 하기</button><button class="pp-b big" id="dgx">나가기</button></div>`}
  const tbl=MULT.map((m,i)=>({m,i})).reverse().map(({m,i})=>`<li class="${i<wins?'done':''} ${i===wins&&(ph==='pick'||ph==='won')?'now':''}"><b>${i+1}번</b><span>×${m}</span><em>${FEE*m} 냥</em></li>`).join('');
  const how=ph==='intro'?`<p class="dg-tip">맞힐 때마다 한 칸씩 올라가요.</p>`:`<p class="dg-tip">${ph==='won'?'틀리면 다 잃어요!':ph==='pick'?'앞? 뒤? 골라 봐요.':'다음 판엔 이길지도?'}</p>`;
  g.innerHTML=`<div class="ppw"><div class="pp dg-pp sh-fit"><div class="dg"><div class="dg-stage"><canvas class="dg-drg" width="32" height="32"></canvas><p class="dg-say">${msg}</p><div class="dg-cvw">${C}</div><div class="dg-pot">${pot}</div></div><div class="dg-side"><h4>상금표</h4><div class="dg-th"><span>단계</span><span>배수</span><span>상금</span></div><ol class="dg-tbl">${tbl}</ol>${how}</div><div class="dg-act">${act}${wal()}</div></div></div></div>`;
  {const d=$('.dg-drg'),IM=window.__svIntroImg,m=(window.__INTRO_MAP||{}).i_dragon;if(d){if(IM&&m&&IM.complete&&IM.naturalWidth){const x=d.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(IM,m[0],m[1],32,32,0,0,32,32)}else d.remove()}}
  $$('.dg-mini').forEach(c=>{const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(COIN_PX[c.dataset.f],0,0)});
  const cv=$('#dgc');if(cv){if(ph==='won')dgPaint(cv,last,1,0,1);else dgPaint(cv,last,1,0)}
  setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
  $$('.dg-pick button').forEach(b=>b.onclick=()=>{pick=b.dataset.p;toss()});
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
  on('#dgx',()=>SnowHelp.close());
  const start=()=>{if(coins<FEE)return;setCoins(coins-FEE);wins=0;pick=null;ph='pick';msg='앞? 뒤? 골라 봐~ 바로 던진다!';draw()};
  on('#dgst',start);on('#dgre',()=>{msg='한 판 더? 이번엔 이길지도?';start()});
  on('#dgc2',()=>{ph='pick';pick=null;msg='오호, 더 가보겠다? 좋아!';draw()});
  const cash=()=>{setCoins(coins+pay());msg=pay()+' 냥 챙겨 가라~ 다음에 또 와!';chime();ph='intro';wins=0;pick=null;draw()};
  on('#dgq',()=>{if(wins>0)cash();else{setCoins(coins+FEE);ph='intro';pick=null;msg='겁쟁이는 아니지? 참가비는 돌려줄게.';draw()}});
  const toss=()=>{if(!pick||busy)return;busy=true;const win=Math.random()<.5;const fin=win?pick:(pick==='앞'?'뒤':'앞');const k=6+(fin==='뒤'?1:0),st=last==='앞'?0:1,N=k+st; // 시작 면 기준
   draw();const cv2=$('#dgc'),T=1500,t0=performance.now();const prev=last;
   const step=now=>{if(!live||!$('#dgc')){return}const u=Math.min(1,(now-t0)/T),e=1-Math.pow(1-u,2.2),th=(prev==='앞'?0:Math.PI)+((fin===prev?6:7)*Math.PI)*e;
    const c=Math.cos(th),face=c>=0?'앞':'뒤';dgPaint($('#dgc'),face,c,Math.sin(Math.PI*Math.min(1,u*1.05))*56);
    if(u<1)requestAnimationFrame(step);else{busy=false;last=fin;
     if(win){wins++;window.reportScore('dragon',wins);chime();if(wins>=MULT.length){msg='대박!! 최고 배수까지 갔구나!';ph='won';draw();setTimeout(()=>{if(live)cash()},1500);return}ph='won';msg='허허, 운이 좋구나!'}else{ph='lost';wins=0;msg='내 동전은 정직하단다~ 하하!'}draw()}};
   requestAnimationFrame(step)};
 }
 draw()};
// ---- NPC 대화창 (하단 말풍선: 이름표 + 초상화 + 한 글자씩 + 선택지)
(function(){
 const css=document.createElement('style');css.textContent=`#npct{position:fixed;left:0;right:0;bottom:0;z-index:70;display:none;justify-content:center;padding:0 2vw calc(env(safe-area-inset-bottom,0px) + 1.6vh);font-size:clamp(12px,min(2.3vw,3.7vh),19px);font-family:"SnowText","Noto Sans KR",system-ui,sans-serif;color:#4a2f20;pointer-events:none}#npct.on{display:flex}@media (orientation:landscape){#npct{font-size:clamp(11px,min(1.03vw,2.1vh),21px)}#npct .nw{width:min(64vw,1150px)!important}#npct .nb{min-height:8.5em!important;padding:1em 1.2em .85em!important}#npct .nt{min-height:5em!important}}#npct .nw{width:min(96vw,780px);position:relative;pointer-events:auto;display:flex;flex-direction:column;gap:.55em}
#npct .nch{display:none;flex-direction:column;gap:.7em;align-items:stretch;margin:0 auto;width:min(100%,26em)}#npct .nw.ch .nch{display:flex}#npct .nw.ch .nb{display:none}#npct .nch button{text-align:center!important}#npct .nch button{font:inherit;font-weight:700;text-align:left;padding:.4em .9em;border-radius:.7em;border:.22em solid #c88a4a;background:#fff8e6;color:#4a2f20;box-shadow:0 0 0 .18em #fff8e6,0 0 0 .36em #c88a4a,0 .4em .9em rgba(60,30,10,.3);margin:.2em .36em;cursor:pointer}#npct .nch button:active{background:#ffe9c4}#npct .nch button:disabled{opacity:.5;filter:grayscale(.5);cursor:default}
#npct .nb{position:relative;display:flex;gap:.8em;align-items:stretch;background:#fff8e6;border:.22em solid #c88a4a;border-radius:1.1em;box-shadow:0 0 0 .2em #fff8e6,0 0 0 .4em #c88a4a,0 .5em 1.2em rgba(60,30,10,.35);padding:1.1em 1.1em .9em;min-height:7.6em}
#npct .nn{position:absolute;left:1.2em;top:-1.7em;background:#ffe8b8;border:.2em solid #c88a4a;border-radius:.8em;padding:.25em 1.1em;font-weight:900;font-size:1.35em;color:#8a3a1a;box-shadow:0 .15em 0 rgba(120,70,30,.3)}
#npct .nt{flex:1;line-height:1.55;font-size:1.1em;font-weight:700;white-space:pre-wrap;word-break:keep-all;overflow-wrap:anywhere;display:flex;align-items:center;min-height:4.5em}
#npct .np{flex:0 0 auto;width:7em;height:7em;border:.2em solid #c88a4a;border-radius:.8em;background:linear-gradient(#d9efff,#f3fbff);overflow:hidden;align-self:center}#npct .np.big{overflow:visible;margin-left:.9em}#npct .nt{min-width:0}#npct .np.big canvas{width:132%;height:132%;margin:-12% 0 0 -16%;position:relative}#npct .np canvas{width:100%;height:100%;image-rendering:pixelated;display:block}
#npct .nv{position:absolute;right:9.6em;bottom:.5em;color:#d4742a;font-size:1.1em;animation:npb .7s infinite alternate}@keyframes npb{to{transform:translateY(.25em)}}
@media (max-height:420px){#npct .np{width:5.2em;height:5.2em}#npct .nb{min-height:5.4em!important;padding:.9em 1em .7em!important}#npct .nt{min-height:3em!important}}
@media (orientation:landscape) and (max-height:520px){#npct{font-size:11px!important;padding-bottom:6px!important}#npct .nw{width:min(48vw,480px)!important}#npct .nb{min-height:0!important;padding:.75em .9em .5em!important;gap:.6em!important}#npct .nt{min-height:2.8em!important;font-size:1.05em!important;line-height:1.4!important}#npct .np{width:2.9em!important;height:2.9em!important}#npct .nv{right:5em!important;bottom:.3em!important}#npct .nn{font-size:1.2em!important;top:-1.5em!important}}`;
 document.head.appendChild(css);
 const root=document.createElement('div');root.id='npct';root.innerHTML='<div class="nw"><div class="nch"></div><div class="nb"><div class="nn"></div><div class="nt"></div><div class="np"><canvas width="100" height="100"></canvas></div><div class="nv">▼</div></div></div>';
 document.body.appendChild(root);
 const $n=s=>root.querySelector(s);
 /* 초상화 = 월드맵에 실제로 그려지는 그림 그대로(구역마다 옷 입은 그림이 따로 있음) */
 const ZI=(z,k)=>{const Z=window.__ZL&&window.__ZL[z];return Z&&Z.L[k]};
 const ZC=(z,k)=>{const Z=window.__ZL&&window.__ZL[z];return Z&&Z.CH[k]&&Z.CH[k].i};
 const ok=im=>im&&im.complete&&im.naturalWidth;
 /* 가판대 그림에 박힌 캐릭터만 오려냄: 테두리에서 이어진 어두운/색 배경을 지우고 가장 큰 덩어리만 남김 */
 const CUT={};const cutOut=(im,sx,sy,w,h,key)=>{if(CUT[key])return CUT[key];if(!ok(im))return null;const c=document.createElement('canvas');c.width=w;c.height=h;const g2=c.getContext('2d');g2.drawImage(im,sx,sy,w,h,0,0,w,h);const D=g2.getImageData(0,0,w,h),d=D.data,lt=i=>d[i*4]>235&&d[i*4+1]>170,rm=new Uint8Array(w*h),st=[];
  for(let x=0;x<w;x++){st.push(x,(h-1)*w+x)}for(let y=0;y<h;y++){st.push(y*w,y*w+w-1)}
  while(st.length){const i=st.pop();if(rm[i]||lt(i))continue;rm[i]=1;const x=i%w,y=i/w|0;if(x>0)st.push(i-1);if(x<w-1)st.push(i+1);if(y>0)st.push(i-w);if(y<h-1)st.push(i+w)}
  const lab=new Int32Array(w*h).fill(-1);let best=-1,bn=0;for(let s=0;s<w*h;s++){if(rm[s]||lab[s]>=0)continue;let n=0;const q=[s];lab[s]=s;while(q.length){const i=q.pop();n++;const x=i%w,y=i/w|0;for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1])if(j>=0&&!rm[j]&&lab[j]<0){lab[j]=s;q.push(j)}}if(n>bn){bn=n;best=s}}
  for(let i=0;i<w*h;i++)if(lab[i]!==best)d[i*4+3]=0;g2.putImageData(D,0,0);c.complete=true;c.naturalWidth=w;c.naturalHeight=h;return CUT[key]=c};
 const B=(c,im,old)=>window.__bust(c,ok(im)?im:old,0);
 const PORT={
  snow(c){const q=c.getContext('2d');q.imageSmoothingEnabled=false;const sp=PHL&&PHL.qsm;if(sp&&sp.complete&&sp.naturalWidth){q.drawImage(sp,0,0,58,62,1,0,46,49);return}const f=(x,y,w,h,col)=>{q.fillStyle=col;q.fillRect(x,y,w,h)};
   f(13,35,22,13,'#dfeaf5');f(11,37,26,9,'#dfeaf5');f(13,37,22,9,'#fff');
   f(10,8,28,30,'#cfdcec');f(8,12,32,22,'#cfdcec');f(11,9,26,28,'#fff');f(9,13,30,20,'#fff');
   f(15,20,3,3,'#2b2433');f(30,20,3,3,'#2b2433');f(10,26,6,4,'#ffb8c4');f(32,26,6,4,'#ffb8c4');
   f(22,24,7,3,'#f08a2c');f(22,24,5,2,'#ffb15a');f(20,31,8,2,'#2b2433');f(18,30,2,2,'#2b2433');f(28,30,2,2,'#2b2433');
   f(15,5,18,4,'#d9453f');f(17,2,14,4,'#d9453f');f(15,8,18,2,'#a82f2b')},
  gp(c){window.__bust(c,CHI.tg,0)},
  sheep(c){B(c,ZC('kite','sheep'),CHI.sp_sheep)},
  sheepb(c){const im=cutOut(ZI('kite','board'),27,15,31,28,'sheepb');if(ok(im))window.__bust(c,im,0,'',1);else B(c,null,CHI.sp_sheep)},
  mouse(c){B(c,ZI('market','v_mouse'),CHI.v_mouse)},
  pig(c){B(c,ZI('market','v_pig'),CHI.v_pig)},
  cow(c){B(c,ZI('market','v_cow'),CHI.v_cow)},
  kcow(c){B(c,ZI('kite','v_cow'),CHI.v_cow)},
  horse(c){B(c,ZI('market','v_horse'),CHI.v_horse)},
  dog(c){B(c,ZI('kite','v_dog'),CHI.v_dog);if(window.__wqTear)window.__wqTear(c)},
  wq_gm(c){if(window.__wqPort)window.__wqPort(c,'gm')},wq_gmh(c){if(window.__wqPort)window.__wqPort(c,'gmh')},wq_kk(c){if(window.__wqPort)window.__wqPort(c,'kk')},wq_ch(c){if(window.__wqPort)window.__wqPort(c,'ch')},
  snake(c){B(c,ZC('pond','snake'),CHI.sp_snake)},
  nyang(c){B(c,ZI('pond','v_nyang'),CHI.v_nyang)},
  rabbitb(c){const im=ZC('tteok','rabB');if(ok(im))window.__bust(c,im,0);else window.__bust(c,CHI.sp_rabbit,0,'sepia(1) saturate(2.4) hue-rotate(-20deg) brightness(.82)')},
  tiger(c){B(c,ZI('jeon','v_tiger'),CHI.sp_tiger)},
  tigerc(c){B(c,ZI('market','v_tiger'),CHI.v_tiger)},
  dragon(c){B(c,ZI('market','v_dragon'),CHI.sp_dragon)},
  tdragon(c){B(c,ZI('tteok','v_dragon')||ZI('market','v_dragon'),CHI.sp_dragon)},/* 떡국집 가마솥 옆 용 */
  monkey(c){const q=c.getContext('2d');q.imageSmoothingEnabled=false;const im=CHI.v_monkey;if(im&&im.complete&&!LS('sv_mk')){const off=document.createElement('canvas');off.width=64;off.height=48;const og=off.getContext('2d');og.imageSmoothingEnabled=false;const g0=g;g=og;window.__mkp=true;try{monkeyDraw(32,42,0)}finally{g=g0;window.__mkp=false}q.drawImage(off,6,2,52,44,0,3,48,41);return}if(im&&im.complete){q.drawImage(im,0,10,32,24,0,7,48,36);if(LS('sv_mk')){q.fillStyle='#4a2430';[[13,29],[14,30],[15,30],[16,30],[17,30],[18,29]].forEach(p=>q.fillRect(p[0]*1.5,(p[1]-10)*1.5+7,2,2))}}}
 };
 let st=null,tm=0;
 const flatten=(v)=>Array.isArray(v)?v:[v];
 function finish(){window.__ntop=false;window.__glowR=null;$n('.nw').classList.remove('ch');clearInterval(tm);tm=0;root.classList.remove('on');window.__talk=false;st=null}
 function setNode(n){clearInterval(tm);if(!n){finish();return}
  st.node=n;st.pages=flatten(typeof n.say==='function'?n.say():n.say);st.pi=0;page()}
 function place(){const b=document.getElementById('bSet'),tb=b&&b.parentNode;let h=0;if(tb){const r=tb.getBoundingClientRect();if(r.height>0&&r.top>innerHeight*.5)h=innerHeight-r.top}if(window.__ntop){root.style.top='64px';root.style.bottom='auto'}else{root.style.top='auto';root.style.bottom=(h?h+6:0)+'px'}}
 function page(){place();$n('.nw').classList.remove('ch');const t=st.pages[st.pi];const el=$n('.nt');el.textContent='';$n('.nv').style.visibility='hidden';$n('.nch').innerHTML='';st.full=t;st.i=0;st.typing=true;st.wait=false;
  if(st.node.onPage){try{st.node.onPage(st.pi)}catch(e){}place()}clearInterval(tm);tm=setInterval(()=>{st.i++;el.textContent=t.slice(0,st.i);if(st.i>=t.length){clearInterval(tm);tm=0;st.typing=false;after()}},26)}
 function after(){const last=st.pi>=st.pages.length-1;if(!last){$n('.nv').style.visibility='visible';return}
  const ch=(typeof st.node.ch==='function'?st.node.ch():st.node.ch)||[];
  $n('.nv').style.visibility='visible';if(!ch.length)return;st.wait=true}
 function showCh(){st.wait=false;$n('.nv').style.visibility='hidden';const ch=(typeof st.node.ch==='function'?st.node.ch():st.node.ch)||[];
  const box=$n('.nch');box.innerHTML='';$n('.nw').classList.add('ch');ch.forEach(c=>{const b=document.createElement('button');b.type='button';b.textContent=c.t;if(c.off)b.disabled=true;b.onclick=e=>{e.stopPropagation();if(c.off)return;const nx=c.go?c.go():null;setNode(nx||null)};box.appendChild(b)})}
 function adv(){if(!st)return;if(st.wait){showCh();return}if(st.typing){clearInterval(tm);tm=0;$n('.nt').textContent=st.full;st.typing=false;after();return}
  const last=st.pi>=st.pages.length-1;if(!last){st.pi++;page();return}
  const ch=(typeof st.node.ch==='function'?st.node.ch():st.node.ch)||[];if(!ch.length){const f=st.node.end;finish();if(f)f()}}
 $n('.nb').addEventListener('click',adv);
 addEventListener('keydown',e=>{if(!st)return;if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){e.preventDefault();adv()}else if(e.code==='Escape'&&!window.__tour){finish()}});
 window.npcTalk=function(o){if(window.SnowHelp&&SnowHelp.isOpen)return false;st={name:o.name,node:null,port:o.port,leave:o.leave};window.__talk=true;const n0=typeof o.start==='function'?o.start():o.start;
  $n('.nn').textContent=o.name;$n('.np').classList.toggle('big',o.port==='monkey');$n('.np').style.background=({snow:'linear-gradient(#ffe0e8,#fff4f7)',monkey:'linear-gradient(#fff0b8,#fffbe6)',gp:'linear-gradient(#e4e0ff,#f7f5ff)',tiger:'linear-gradient(#ffe2b0,#fff6e2)',sheep:'linear-gradient(#cdeedd,#f2fbf6)',sheepb:'linear-gradient(#cdeedd,#f2fbf6)',dragon:'linear-gradient(#dff0ff,#f5fbff)',tdragon:'linear-gradient(#dff0ff,#f5fbff)',mouse:'linear-gradient(#e2e6f6,#f7f8fe)',rabbitb:'linear-gradient(#ffe6cc,#fff7ee)',snake:'linear-gradient(#d8f2d2,#f4fcf1)',wq_gm:'linear-gradient(#e2f4dc,#f6fbf2)',wq_gmh:'linear-gradient(#e2f4dc,#f6fbf2)',wq_kk:'linear-gradient(#dbe8ff,#f5f8ff)',wq_ch:'linear-gradient(#fff0d8,#fffaf0)',nyang:'linear-gradient(#ddd6ee,#f5f2fb)'})[o.port]||'#fff4e0';const cv=$n('canvas');const q=cv.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,100,100);q.setTransform(100/48,0,0,100/48,0,0);try{(PORT[o.port]||(()=>{}))(cv)}catch(e){}q.setTransform(1,0,0,1,0,0)
  root.classList.add('on');setNode(n0);return true};
 window.npcTalkClose=finish;
 /* 지도로 다른 곳에 갈 때: 대사창이 따라오지 않게 먼저 끝낸다. o.leave가 있으면 그걸로 마무리(까치가 날아감). 심부름 이야기(wq_)는 중간에 끊으면 진행이 꼬여서 false를 돌려 이동을 막는다 */
 window.npcTalkLeave=function(){if(!st||window.__tour)return true;const f=st.leave;if(!f&&/^wq_/.test(st.port||''))return false;finish();if(f)f();return true};
})();

// ---- 눈송이 보물찾기 심부름 (눈사람 NPC / 심부름 게시판)
window.questUIold=function(){
 const gd=ppOpen('눈송이 보물찾기','<div class="ppw"><div class="pp"></div></div>');if(!gd)return;
 const tot=SFL.length;
 const draw=(msg)=>{const got=Math.min(FOUND.length,tot),done=got>=tot,claimed=!!LS('sv_qclaim');
  const say=msg||(claimed?'고마워! 눈송이를 다 모아 줘서 올겨울은 따뜻하겠어~':done?'우와, 전부 찾았구나!!! 약속한 선물이야!':'이봐!!! 잠깐만!!! 눈송이 '+tot+'개가 마을 곳곳에 숨어 버렸어. 다 찾아오면 선물을 줄게!');
  $('.sh-guide').innerHTML=`<div class="ppw"><div class="pp"><div class="pp-top"><img class="pp-av" src="${window.FLAKE_ICON}" alt="" style="padding:.5em"><div class="pp-say">${say}</div></div>
  <div class="pp-box"><b>찾은 눈송이 ${got} / ${tot}</b><div style="display:flex;flex-wrap:wrap;gap:.4em;justify-content:center;margin-top:.6em">${SFL.map((_,i)=>`<i style="width:1.5em;height:1.5em;border-radius:50%;border:2px solid ${FOUND.includes(i)?'#5d9fd6':'#d9b873'};background:${FOUND.includes(i)?'#bfe0ff':'#f6ecd8'}"></i>`).join('')}</div></div>
  <div class="pp-box">🎁 선물 : 엽전 800냥 + 눈송이 ❄ 3개</div>
  <div class="pp-bt"><button class="pp-b go big" id="qclaim" ${done&&!claimed?'':'disabled'}>${claimed?'받았어요':'선물 받기'}</button><button class="pp-b big" id="qno">닫기</button></div>${wal()}</div></div>`;
  setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
  $('#qno').onclick=()=>SnowHelp.close();
  $('#qclaim').onclick=()=>{if(!(FOUND.length>=tot)||LS('sv_qclaim'))return;LS('sv_qclaim',1);setCoins(coins+800);flakes+=3;LS('sv_fl',flakes);hudUp();chime();draw('선물이야! 올 한 해 복 많이 받아~')}};
 draw()};

// ---- 연 디자인 공방 (도트 패턴 에디터)
window.kiteDesigner=function(opt){
 const gd=ppOpen('연 만들기','<div class="ppw"><div class="pp"></div></div>');if(!gd)return;
 const GW=16,GH=20,PAL=['#fffaf0','#1f1a2e','#d9453f','#ef8a3c','#f5d049','#6dbb59','#2f9e8f','#3b7ddd','#5b4bc4','#c75fb5','#f4a6bd','#8a5a3b','#b0b0b8','#6b6b78','#ffd9a8','#a0e0f0'];
 /* 가운데 구멍·모서리 제한 없이 테두리 안쪽은 전부 칠할 수 있음 */const inMask=(x,y)=>!(x<1||x>14||y<1||y>18);
 const ld0=k=>{const v=LS(k);return v&&v.length===GW*GH?v.slice():null};
 /* 따라 만들기: opt.px(예시 연 그림)를 그대로 그려 놓고 연다. 아니면 임시 저장본 → 저장한 내 연 → 빈 연 */
 let px=(opt&&Array.isArray(opt.px)&&opt.px.length===GW*GH?opt.px.slice():null)||ld0('sv_kdraft')||ld0('sv_kite')||new Array(GW*GH).fill(-1);
 let tool='pen',col=2,sym=false,down=false;
 /* 확대 단계(디자인 툴처럼): 버튼·두 손가락 벌리기·Ctrl+휠 */
 const ZS=[1,1.5,2,3,4];let kz=1,hand=false;
 const hist=[];const snap=()=>{hist.push(px.slice());if(hist.length>60)hist.shift()};
 let kmsg=opt&&opt.msg?opt.msg:'';
 const KCSS='<style>.sh-back.sh-web .ppw:has(.kd){zoom:1!important}.kd{gap:.6em!important}.kd-top{display:flex;gap:1.4em;justify-content:center;align-items:flex-start;width:100%}.kd-cv{display:flex;flex-direction:column;align-items:center;gap:.45em}#kdsc{box-sizing:content-box;width:18em;height:22.5em;overflow:auto;border:3px solid #8a5a3b;border-radius:.5em;background:#e9dcc4;touch-action:none;overscroll-behavior:contain;position:relative}#kdsc.kd-fit{overflow:hidden}#kdsc::-webkit-scrollbar{width:6px;height:6px}#kdsc::-webkit-scrollbar-thumb{background:#c9a56e;border-radius:3px}#kdc{display:block;image-rendering:pixelated;touch-action:none;cursor:crosshair;margin:auto}#kpal{display:grid;grid-template-columns:repeat(2,2.5em);gap:.45em;align-self:center}#kpal button{width:2.5em;height:2.5em;border-radius:.4em;padding:0;cursor:pointer}.kd-zm{display:flex;gap:.35em;align-items:center;justify-content:center}.kd-zm button{min-width:2.1em;height:2.1em;border-radius:.55em;border:2px solid #8a4a34;background:#fff8e6;color:#4a2f20;font-weight:900;font-size:.95em;line-height:1;padding:0 .4em;cursor:pointer;box-shadow:0 2px 0 #8a4a34;font-family:inherit}.kd-zm button:disabled{opacity:.35;box-shadow:none}.kd-zm button.on{background:#c0503c;color:#fff;border-color:#8a2f22}.kd-zm b{min-width:3.1em;text-align:center;font-size:.85em;color:#8a6a4e}.kd .sp-tabs button{white-space:nowrap;padding:0 .75em}.sh-back:not(.sh-web) .kd .pp-say{display:none!important}</style>';
 const pct=()=>Math.round(kz*100)+'%';
 const html=()=>KCSS+`<div class="ppw"><div class="pp kd sh-nopg sh-fit"><div class="pp-say" style="justify-content:center;min-height:0;flex:0 0 auto;text-align:center;line-height:1.55;padding:.45em 1.4em;align-self:center">내 손으로 연을 그려 만들어요!<br>만든 연은 연날리기에서 바로 날릴 수 있어요.</div>
  <div class="kd-top"><div class="kd-cv"><div id="kdsc" class="${kz<=1?'kd-fit':''}"><canvas id="kdc" width="${GW*10}" height="${GH*10}" style="width:${18*kz}em;height:${22.5*kz}em"></canvas></div>
   <div class="kd-zm"><button type="button" data-z="-1" aria-label="축소" ${kz<=ZS[0]?'disabled':''}>−</button><b id="kdzl">${pct()}</b><button type="button" data-z="1" aria-label="확대" ${kz>=ZS[ZS.length-1]?'disabled':''}>+</button><button type="button" id="kdhd" aria-label="손으로 옮기기" class="${hand?'on':''}" ${kz>1?'':'disabled'}>✋ 이동</button><button type="button" id="kdun" aria-label="되돌리기" ${hist.length?'':'disabled'}>↶ 되돌리기</button></div></div>
   <div id="kpal">${PAL.map((c,i)=>`<button type="button" data-c="${i}" style="border:3px solid ${i===col?'#c0503c':'#d9b873'};background:${c};${i===col?'box-shadow:0 0 0 2px #fff8e6,0 0 0 4px #c0503c':''}"></button>`).join('')}</div></div>
  <div class="sp-tabs" style="width:auto;flex-wrap:wrap;justify-content:center"><button data-t="pen" class="${tool==='pen'?'on':''}">연필</button><button data-t="era" class="${tool==='era'?'on':''}">지우개</button><button data-a="all">모두 채우기</button><button data-a="clr">모두 지우기</button></div>
  <div class="pp-bt"><button class="pp-b big" id="kdtmp">임시 저장</button><button class="pp-b go big" id="kdsave">저장</button></div><p class="pp-m" id="kdmsg">${kmsg||((LS('sv_kmk')||0)>0?'저장할 때 재료값 50냥이 들어요.':'첫 저장은 무료예요.')}</p></div></div>`;
 const draw=()=>{const c=$('#kdc'),g2=c.getContext('2d');g2.clearRect(0,0,c.width,c.height);
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const v=px[y*GW+x],m=inMask(x,y);
   if(!m){g2.fillStyle='#e9dcc4';g2.fillRect(x*10,y*10,10,10);continue}
   g2.fillStyle=v<0?'#fffaf0':PAL[v];g2.fillRect(x*10,y*10,10,10)}
  g2.strokeStyle='rgba(120,90,60,.12)';g2.lineWidth=1;for(let i=0;i<=GW;i++){g2.beginPath();g2.moveTo(i*10+.5,0);g2.lineTo(i*10+.5,GH*10);g2.stroke()}for(let i=0;i<=GH;i++){g2.beginPath();g2.moveTo(0,i*10+.5);g2.lineTo(GW*10,i*10+.5);g2.stroke()}
  const u=$('#kdun');if(u)u.disabled=!hist.length};
 const put=(x,y,v)=>{if(!inMask(x,y))return;px[y*GW+x]=v;if(sym){const mx=GW-1-x;if(inMask(mx,y))px[y*GW+mx]=v}};
 const cell=t=>{const c=$('#kdc'),r=c.getBoundingClientRect();return [Math.floor((t.clientX-r.left)/r.width*GW),Math.floor((t.clientY-r.top)/r.height*GH)]};
 const act=t=>{const [x,y]=cell(t);if(x<0||y<0||x>=GW||y>=GH)return;put(x,y,tool==='era'?-1:col);draw()};
 /* 확대: 화면의 한 점(fx,fy)을 고정한 채로 배율 변경 */
 const setZ=(nz,fx,fy)=>{const sc=$('#kdsc'),c=$('#kdc');if(!sc||!c)return;nz=Math.max(ZS[0],Math.min(ZS[ZS.length-1],nz));const r=sc.getBoundingClientRect();if(fx===undefined){fx=r.left+r.width/2;fy=r.top+r.height/2}
  const cr=c.getBoundingClientRect(),ux=(fx-cr.left)/cr.width,uy=(fy-cr.top)/cr.height;kz=nz;c.style.width=(18*kz)+'em';c.style.height=(22.5*kz)+'em';/* 100%면 스크롤 없이 연 전체가 딱 보이게 */sc.classList.toggle('kd-fit',kz<=1);if(kz<=1){sc.scrollLeft=0;sc.scrollTop=0}
  const cr2=c.getBoundingClientRect();sc.scrollLeft+=(cr2.left+ux*cr2.width)-fx;sc.scrollTop+=(cr2.top+uy*cr2.height)-fy;
  const l=$('#kdzl');if(l)l.textContent=pct();const bm=$('.kd-zm button[data-z="-1"]'),bp=$('.kd-zm button[data-z="1"]');if(bm)bm.disabled=kz<=ZS[0];if(bp)bp.disabled=kz>=ZS[ZS.length-1];const hb=$('#kdhd');if(hb){if(kz<=1&&hand){hand=false;hb.classList.remove('on');$('#kdc').style.cursor='crosshair'}hb.disabled=kz<=1}};
 const step=d=>{let i=ZS.findIndex(z=>z>=kz-1e-6);if(i<0)i=ZS.length-1;if(d>0)i=ZS[i]>kz+1e-6?i:i+1;else i=ZS[i]<kz-1e-6?i:i-1;return ZS[Math.max(0,Math.min(ZS.length-1,i))]};
 const bind=()=>{const c=$('#kdc'),sc=$('#kdsc');
  /* 한 손가락=그리기, 두 손가락=끌어서 이동 + 벌려서 확대 */
  const P=new Map();let g=null,pre=null,pan=null;
  const mid=()=>{const a=[...P.values()];return [(a[0].x+a[1].x)/2,(a[0].y+a[1].y)/2,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)]};
  sc.onpointerdown=e=>{e.preventDefault();sc.setPointerCapture&&sc.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(P.size===1&&(hand||e.button===1)){pan={x:e.clientX,y:e.clientY,l:sc.scrollLeft,t:sc.scrollTop}}
   else if(P.size===1){pre=px.slice();down=true;act(e)}
   else if(P.size===2){if(down&&pre){px=pre;draw()}down=false;pre=null;const m=mid();g={x:m[0],y:m[1],d:m[2]||1,z:kz}}};
  sc.onpointermove=e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(g&&P.size>=2){const m=mid();sc.scrollLeft-=m[0]-g.x;sc.scrollTop-=m[1]-g.y;setZ(g.z*(m[2]/g.d),m[0],m[1]);g.x=m[0];g.y=m[1];return}
   if(pan&&P.size===1){sc.scrollLeft=pan.l-(e.clientX-pan.x);sc.scrollTop=pan.t-(e.clientY-pan.y);return}
   if(down)act(e)};
  const up=e=>{P.delete(e.pointerId);if(!P.size)pan=null;if(down&&pre){if(pre.some((v,i)=>v!==px[i])){hist.push(pre);if(hist.length>60)hist.shift();draw()}}down=false;pre=null;if(P.size<2)g=null};
  sc.onpointerup=sc.onpointercancel=up;
  sc.onwheel=e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZ(kz*(e.deltaY<0?1.15:1/1.15),e.clientX,e.clientY)}};
  $$('.kd-zm button[data-z]').forEach(b=>b.onclick=()=>setZ(step(+b.dataset.z)));
  $('#kdun').onclick=()=>{const p=hist.pop();if(p){px=p;draw()}};
  $('#kdhd').onclick=()=>{if(kz<=1)return;hand=!hand;$('#kdhd').classList.toggle('on',hand);$('#kdc').style.cursor=hand?'grab':'crosshair'};
  $$('#kpal button').forEach(b=>b.onclick=()=>{col=+b.dataset.c;if(tool==='era')tool='pen';hand=false;ui()});
  $$('.sp-tabs button[data-t]').forEach(b=>b.onclick=()=>{tool=b.dataset.t;hand=false;ui()});
  $$('.sp-tabs button[data-a]').forEach(b=>b.onclick=()=>{snap();for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(inMask(x,y))px[y*GW+x]=b.dataset.a==='all'?col:-1;draw()});
  $('#kdtmp').onclick=()=>{LS('sv_kdraft',px);kmsg='';$('#kdmsg').textContent='임시 저장했어요! 공방에 다시 오면 이어서 그릴 수 있어요. (연날리기엔 [저장]을 눌러야 들어가요)'};
  $('#kdsave').onclick=()=>{/* 연 만들기: 처음 1번은 무료, 그 뒤로는 만들 때마다 재료값 */{const KF=50,nm=LS('sv_kmk')||0;if(nm>0){if(coins<KF){$('#kdmsg').textContent='재료값 '+KF+'냥이 모자라요!';return}setCoins(coins-KF)}LS('sv_kmk',nm+1)}LS('sv_kite',px);LS('sv_kdraft',px);/* 연날리기(같은 주소)가 바로 이 연을 고르게 */try{localStorage.setItem('kite_choice','mine')}catch(_){}try{window.SV_KITE_API&&window.SV_KITE_API.add&&Promise.resolve(window.SV_KITE_API.add({name:typeof NICK!=='undefined'?NICK:'익명',px:px.slice()})).catch(()=>{})}catch(_){}window.qTick&&window.qTick('kite');window.kqHook&&window.kqHook('m');kmsg='';ui();/* 저장 완료 팝업 */const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;z-index:2147483600;background:rgba(30,20,40,.45);display:flex;align-items:center;justify-content:center;padding:16px';o.innerHTML='<div style="background:#fffaf0;border:3px solid #8a5a3b;border-radius:16px;padding:18px 20px;width:min(300px,100%);box-shadow:0 6px 0 #5a3a2a;text-align:center;color:#4a2f20;font-family:inherit"><div style="font-size:30px">🪁</div><b style="display:block;margin:4px 0 14px;font-size:17px;color:#c0503c">저장되었어요.</b><button type="button" class="pp-b go" style="min-width:7em">확인</button></div>';document.body.appendChild(o);o.onclick=e=>{if(e.target===o||e.target.tagName==='BUTTON')o.remove()}};
 };
 const ui=()=>{const s0=$('#kdsc'),sv=s0?[s0.scrollLeft,s0.scrollTop]:[0,0];$('.sh-guide').innerHTML=html();bind();draw();const s=$('#kdsc');if(s){s.scrollLeft=sv[0];s.scrollTop=sv[1]}setTimeout(()=>window.dispatchEvent(new Event('resize')),0)};
 ui()};


// ---- 호패
(function(){
 const TAGS=['조용한 다정러','좋아하는 일엔 초집중','눈 오는 날 최고','연날리기 장인','윷놀이 고수','떡국 한 그릇 더','소원 부자','보물찾기 달인','느긋한 산책러','장터 단골','낮잠 요정','호기심 대장','따뜻한 차 한잔','눈사람 친구','길치지만 괜찮아','복 많이 받으세요'];
 const MB=['ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'];
 const ZD=[[1,20,'염소자리'],[2,19,'물병자리'],[3,21,'물고기자리'],[4,20,'양자리'],[5,21,'황소자리'],[6,22,'쌍둥이자리'],[7,23,'게자리'],[8,23,'사자자리'],[9,24,'처녀자리'],[10,24,'천칭자리'],[11,23,'전갈자리'],[12,22,'사수자리'],[13,32,'염소자리']];
 const zodiac=(m,d)=>{if(!m||!d)return '-';const v=m*100+d;const T=[[120,'염소자리'],[219,'물병자리'],[320,'물고기자리'],[419,'양자리'],[520,'황소자리'],[621,'쌍둥이자리'],[722,'게자리'],[822,'사자자리'],[923,'처녀자리'],[1023,'천칭자리'],[1122,'전갈자리'],[1221,'사수자리']];for(const t of T)if(v<=t[0])return t[1];return '염소자리'};
 const FONT="'SnowText','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
 const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
 const ld=()=>Object.assign({m:0,d:0,mbti:'',say:'눈꽃마을에 오신 걸 환영해요!',t1:TAGS[0],t2:TAGS[1]},LS('sv_prof')||{});
 const ICI={};const icImg=id=>{if(ICI[id])return ICI[id];const c=CAT.find(x=>x.id===id),im=new Image();if(c&&c.icon)im.src=c.icon;return ICI[id]=im};
 function render(cv,P){
  const c=cv.getContext('2d'),W=cv.width,H=cv.height;c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#fff3dc');gr.addColorStop(1,'#ffe3c4');
  rr(c,4,4,W-8,H-8,22);c.fillStyle=gr;c.fill();c.lineWidth=6;c.strokeStyle='#f0904e';c.stroke();
  rr(c,14,14,W-28,H-28,16);c.lineWidth=2;c.strokeStyle='#f7c993';c.setLineDash([6,5]);c.stroke();c.setLineDash([]);
  c.textBaseline='middle';c.textAlign='center';c.fillStyle='#d0612f';c.font='800 18px '+FONT;c.fillText('❄ 눈꽃마을 호패 ❄',W/2,36);
  const bx=28,by=56,bw=158,bh=244;rr(c,bx,by,bw,bh,14);const sg=c.createLinearGradient(0,by,0,by+bh);sg.addColorStop(0,'#cfe8f7');sg.addColorStop(1,'#f4f9fd');c.fillStyle=sg;c.fill();c.lineWidth=4;c.strokeStyle='#fff';c.stroke();
  c.save();rr(c,bx,by,bw,bh,14);c.clip();c.fillStyle='#fff';for(let i=0;i<16;i++){c.fillRect(bx+(i*37%bw),by+(i*53%150),2,2)}c.fillStyle='#f4f9fd';c.fillRect(bx,by+bh-30,bw,30);c.fillStyle='rgba(120,100,150,.25)';c.beginPath();c.ellipse(bx+bw/2,by+bh-30,34,7,0,0,7);c.fill();
  const sc=4.2,ox=bx+bw/2-16*sc,oy=by+bh-30-44*sc;
  const _MI=(window.__ME_CH||RAB).i;if(_MI.complete)c.drawImage(_MI,0,0,32,32,ox,oy+12*sc,32*sc,32*sc);
  for(const sl of WORDER){const id=WEAR[sl];if(!id||window.__hideSl&&window.__hideSl(sl,null,WEAR))continue;const li=(window.__wlNeed?window.__wlNeed(id):WL[id]);if(li&&li.complete&&li.naturalWidth)c.drawImage(li,0,0,32,44,ox,oy,32*sc,44*sc)}
  c.restore();
  const nm=[...NICK].slice(0,5).join(''),ntd=WEAR.nametag&&NT_DATA[WEAR.nametag],nti=ntd&&NTI[WEAR.nametag];
  if(ntd&&nti&&nti.complete&&nti.naturalWidth){const s2=.85,x0=bx+bw/2-ntd.anchor[0]*s2,y0=by+bh-12-ntd.anchor[1]*s2;c.drawImage(nti,x0,y0,ntd.size[0]*s2,ntd.size[1]*s2);c.font='700 10px '+FONT;c.fillStyle=ntd.color;const q=ntd.box;c.textAlign='center';c.fillText(nm,x0+(q[0]+q[2])/2*s2,y0+(q[1]+q[3])/2*s2+.5)}
  const rx=206,rw=W-26-rx;
  const _ch=window.svChar?svChar():{animal:'rabbit'};const rows=[['이름',NICK],['동물',window.svAnimalName?svAnimalName(_ch.animal):'토끼']];
  rows.forEach((r,i)=>{const y=78+i*52;c.textAlign='left';c.fillStyle='#f0904e';c.font='800 14px '+FONT;c.fillText('♥ '+r[0],rx,y+8);c.textAlign='right';c.fillStyle='#5a3a2a';c.font='700 17px '+FONT;c.fillText(r[1],W-30,y+8);c.strokeStyle='#e9b98b';c.lineWidth=2;c.setLineDash([6,4]);c.beginPath();c.moveTo(rx,y+26);c.lineTo(W-26,y+26);c.stroke();c.setLineDash([])});
  /* 한마디는 뺌 */
  c.textAlign='left';c.fillStyle='#f0904e';c.font='800 14px '+FONT;c.fillText('♥ 칭호',rx,264);
  const own=[];/* 칭호는 게임 기록으로 주는 것(이름표 아님) — 아직 없음 */
  rr(c,rx,274,rw,32,10);c.fillStyle='rgba(255,255,255,.75)';c.fill();c.strokeStyle='#f1d3b0';c.lineWidth=2;c.stroke();
  if(!own.length){c.textAlign='center';c.fillStyle='#b99a80';c.font='700 12px '+FONT;c.fillText('아직 얻은 칭호가 없어요',rx+rw/2,291)}
  else own.slice(0,6).forEach((id,i)=>{const im=icImg(id);if(im.complete&&im.naturalWidth)c.drawImage(im,rx+8+i*30,277,26,26);else im.onload=()=>{try{render(cv,P)}catch(e){}}});
 }
 /* 지금 입은 모습을 32x44 캔버스에 그림(호패·행낭에서 같이 씀) */
 window.svDrawAv=e=>{if(!e)return;const c=e.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,32,44);if(RAB.i.complete)c.drawImage(RAB.i,0,0,32,32,0,12,32,32);for(const sl of WORDER){const id=WEAR[sl];if(!id||window.__hideSl&&window.__hideSl(sl,null,WEAR))continue;const li=(window.__wlNeed?window.__wlNeed(id):WL[id]);if(li&&li.complete&&li.naturalWidth)c.drawImage(li,0,0,32,44,0,0,32,44)}};
/* 작은 픽셀 아이콘(실행 중에 그림 → 이미지 파일 수 그대로) */
window.PXI=(()=>{const mk=(P,C)=>{try{const c=document.createElement('canvas');c.width=12;c.height=12;const g=c.getContext('2d');P.forEach((r,y)=>[...r].forEach((ch,x)=>{if(C[ch]){g.fillStyle=C[ch];g.fillRect(x,y,1,1)}}));return c.toDataURL()}catch(e){return ''}};
 return {sound:mk(['............','..oo........','.oooo.......','.oooo...oo..','..oo...oooo.','..o....oooo.','.......oo...','..oo...o....','.oooo.......','.oooo.......','..oo........','............'],{o:'#8a5a3a'}),
 music:mk(['......oooo..','....oooooo..','....oo..oo..','....o....o..','....o....o..','....o....o..','....o....o..','..ooo..ooo..','.oooo.oooo..','.oooo.oooo..','..oo...oo...','............'],{o:'#5a5784'}),
 zb:mk(['............','.oooooooooo.','.oyyyyyyyyo.','.oyddyddyyo.','.oyyyyyyyyo.','.oooooooooo.','.....ww.....','.....ww.....','.....ww.....','.....ww.....','....wwww....','............'],{o:'#5a3218',y:'#f6e2b4',d:'#a8442f',w:'#8a5a3a'}),
 nick:mk(['............','...oooooo...','..oyyyyyyo..','.oyyyyyyyyo.','.oyyddddyyo.','.oyyyyyyyyo.','.oyddddddyo.','.oyyyyyyyyo.','.oyyyyyyyyo.','..oyyyyyyo..','...oooooo...','............'],{o:'#5a3218',y:'#e8b96a',d:'#7a4a24'}),
 pen:mk(['.........oo.','........oppo','.......ooopo','......oyyoo.','.....oyyyo..','....oyyyo...','...oyyyo....','..owyyo.....','.owwwo......','.odwo.......','.ooo........','............'],{o:'#5a3218',p:'#e8857a',y:'#e8b96a',w:'#f6e2b4',d:'#3a2a20'})}})();
 window.profileUI=function(){
  if(!ppOpen('호패','<div class="ppw"><div class="pp"></div></div>'))return;
  const inp='height:2.4em;border-radius:.7em;border:2px solid #d9b873;background:#fffaf0;color:#4a2f20;font-weight:700;font-size:1em;font-family:inherit;padding:0 .5em;width:100%;min-width:0;box-sizing:border-box';
  const val=inp+';display:flex;align-items:center';
  const btn='height:2.4em;padding:0 .7em;border-radius:.7em;border:2px solid #8a4a34;background:#e8b955;color:#4a2f20;font-weight:700;font-size:.9em;font-family:inherit;white-space:nowrap;cursor:pointer;box-shadow:0 2px 0 #8a4a34';
  const pen=`<img src="${(window.PXI||{}).pen||''}" alt="수정" style="width:1.7em;height:1.7em;image-rendering:pixelated;justify-self:center">`;
  const card='background:#f6e4c0;border:2px solid #c9a56e;border-radius:.9em;padding:.8em .9em;box-shadow:inset 0 0 0 3px #fbf1de;width:min(34em,100%);box-sizing:border-box';
  /* 기본 화면 */
  const main=()=>{const P=ld(),own=['hunjang','medal'].concat(Object.keys(NT_DATA)).filter(id=>inv[id]),ak=window.svAnimalNow?svAnimalNow():'rabbit';
   const tn=own.map(id=>{const c=CAT.find(x=>x.id===id);return c?c.nm:''}).filter(Boolean).join(', ');
   $('.sh-guide').innerHTML=`<style>@media (orientation:landscape) and (max-height:520px){.pp.sh-fit{flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:1.4em!important}.pp.sh-fit>.pf-l{flex:0 0 auto;width:auto!important}}</style><div class="ppw"><div class="pp sh-fit" style="gap:.7em"><div class="pf-l" style="display:flex;flex-direction:row;align-items:center;justify-content:center;gap:4%;width:min(30em,100%)"><div style="flex:none;width:min(8.6em,36%);aspect-ratio:1;border-radius:50%;overflow:hidden;border:4px solid #8a4a34;box-shadow:0 0 0 3px #e8b955;background:linear-gradient(#c3dcf3 0 72%,#fff 72%);display:flex;align-items:flex-end;justify-content:center"><canvas id="pfav" width="32" height="44" style="width:70%;height:auto;image-rendering:pixelated"></canvas></div><div style="flex:1;display:flex;gap:6%;align-items:center;justify-content:center;max-width:15em"><div title="칭호·훈장 칸" style="flex:1;max-width:4.4em;aspect-ratio:1;border-radius:50%;border:3px dashed #d9b873;background:#fbf1de;box-sizing:border-box"></div><div title="칭호·훈장 칸" style="flex:1;max-width:4.4em;aspect-ratio:1;border-radius:50%;border:3px dashed #d9b873;background:#fbf1de;box-sizing:border-box"></div><div title="칭호·훈장 칸" style="flex:1;max-width:4.4em;aspect-ratio:1;border-radius:50%;border:3px dashed #d9b873;background:#fbf1de;box-sizing:border-box"></div></div></div><div style="${card};display:grid;grid-template-columns:4em 1fr 4.4em;gap:.4em .6em;align-items:center;text-align:left;font-size:.86em;width:min(30em,100%)">
   <b>이름</b><input id="pfn" maxlength="8" value="${NICK.replace(/"/g,'')}" style="${inp}">${pen}
   <b>칭호</b><span style="${val};grid-column:2 / 4;font-size:.92em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;display:block;line-height:2.25em;color:#b99a80">아직 얻은 칭호가 없어요</span>
   <b>동물</b><span id="pfav2" style="${val};cursor:pointer">${(window.ANI_N||[])[(window.ANI_K||[]).indexOf(ak)]||'토끼'}</span><button type="button" id="pfab" style="${btn}">바꾸기</button>
   <b>한마디</b><input id="pfs" maxlength="24" value="${(P.say||'').replace(/"/g,'')}" style="${inp}">${pen}</div></div></div>`;
   const av=()=>window.svDrawAv($('#pfav'));
   const upd=()=>{if(!$('#pfn'))return;const n=$('#pfn').value.trim().slice(0,8),bad=n&&window.SV_WORDS&&!window.SV_WORDS.checkText(n).ok;$('#pfn').style.outline=bad?'2px solid #d8392f':'';$('#pfn').title=bad?'쓸 수 없는 말이 들어 있어요':'';if(n&&!bad){NICK=n;try{localStorage.setItem('nick',NICK)}catch(_){}}
    LS('sv_prof',Object.assign({},ld(),{say:$('#pfs').value.slice(0,24)}));window.qTick('prof')};
   ['pfn','pfs'].forEach(i=>{const e=$('#'+i);if(!e)return;e.addEventListener('pointerdown',ev=>{if(document.activeElement!==e){ev.preventDefault();try{e.focus({preventScroll:true})}catch(_){e.focus()}}});e.addEventListener('focus',()=>{const y=scrollY;setTimeout(()=>{scrollTo(0,y)},0);setTimeout(()=>{scrollTo(0,y)},300)});e.addEventListener('blur',()=>setTimeout(()=>window.dispatchEvent(new Event('resize')),50))});{const s=$('#pfs');if(s){s.onfocus=()=>{s.dataset.old=s.value;s.value=''};s.onblur=()=>{if(!s.value.trim()){s.value=s.dataset.old||'';upd()}}}}['pfn','pfs'].forEach(i=>{const e=$('#'+i);e.oninput=e.onchange=upd;const im=e.nextElementSibling;if(im)im.onclick=()=>e.focus()});
   $('#pfab').onclick=()=>pick('어떤 띠로 할까요?',window.ANI_K||[],ak,k=>{try{localStorage.setItem('sv_animal',k)}catch(_){}window.svAnimal(k);[0,80,300].forEach(t=>setTimeout(()=>{if($('#pfav'))av()},t))},k=>(window.ANI_N||[])[(window.ANI_K||[]).indexOf(k)],true);
   $('#pfav2').onclick=$('#pfab').onclick;
   av();[150,500,1200].forEach(t=>setTimeout(()=>{if($('#pfav'))av()},t));
   setTimeout(()=>window.dispatchEvent(new Event('resize')),0)};
  /* 동물 고르기 창: 호패 위에 새 창으로 뜨고, 고르면 닫히며 호패에 바로 반영 */
  const pick=(q,list,cur,done,name,ani)=>{
   const old=document.getElementById('pfpk');if(old)old.remove();
   const it=k=>`<button type="button" data-k="${k}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.15em;min-height:${ani?'4.4em':'2.5em'};padding:.25em .2em;border-radius:.7em;border:2px solid ${k===cur?'#8a4a34':'#d9b873'};background:${k===cur?'#e8b955':'#fffaf0'};color:#4a2f20;font-weight:700;font-size:.9em;font-family:inherit;cursor:pointer">${ani?`<canvas width="32" height="32" style="width:2.5em;height:2.5em;image-rendering:pixelated"></canvas>`:''}<span>${name(k)}</span></button>`;
   const o=document.createElement('div');o.id='pfpk';
   o.style.cssText="position:fixed;inset:0;z-index:2147483600;background:rgba(40,24,16,.55);display:flex;align-items:center;justify-content:center;padding:12px;box-sizing:border-box;font-family:'SnowText','Noto Sans KR',sans-serif;font-size:min(16px,3.9vw,4.4vh)";
   o.innerHTML=`<div style="position:relative;width:min(24em,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:#fffaf0;border:4px solid #8a4a34;border-radius:1em;box-shadow:0 0 0 3px #e8b955,0 8px 0 rgba(0,0,0,.25);padding:1em .9em .9em;text-align:center">
    <button type="button" id="pfpx" aria-label="닫기" style="position:absolute;top:.35em;right:.35em;width:2em;height:2em;border-radius:.5em;border:2px solid #8a2f22;background:#e0563e;color:#fff;font-weight:900;font-size:1em;line-height:1;cursor:pointer">✕</button>
    <p style="margin:.1em 0 .8em;font-weight:700;color:#8a5a3a;font-size:1.05em">${q}</p>
    <div style="display:grid;grid-template-columns:repeat(${ani?4:3},1fr);gap:.4em">${list.map(it).join('')}</div></div>`;
   ['click','pointerdown','touchstart','keydown'].forEach(ev=>o.addEventListener(ev,e=>e.stopPropagation()));
   const close=()=>o.remove();o.onclick=e=>{if(e.target===o)close()};
   document.body.appendChild(o);
   o.querySelector('#pfpx').onclick=close;
   o.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k,c=e.querySelector('canvas');if(c)window.svAniIcon(c,k);e.onclick=()=>{done(k);close();if($('#pfn'))main()}})};
  main()};
 const b=document.createElement('button');b.className='tb';b.id='bProf';/* 호패는 뺌(닉네임·동물은 교환소 변경권으로). 버튼은 숨겨 둠 */b.style.display='none';b.type='button';/* 하단 메뉴 호패 아이콘: 픽셀 호패(사용법 창과 같은 그림, 실행 중에 그림) */const hpI=(()=>{try{const P=['.....rr.....','....r..r....','....r..r....','..oooooooo..','.oyyyyyyyyo.','.oyyddddyyo.','.oyyyyyyyyo.','.oyyddddyyo.','.oyyyyyyyyo.','.oyyddddyyo.','.oyyyyyyyyo.','.oyyddddyyo.','.oyyyyyyyyo.','.owwwwwwwwo.','..oooooooo..','.....rr.....','....rrrr....','.....rr.....'],C={o:'#5a3218',y:'#e8b96a',w:'#c98a44',d:'#7a4a24',r:'#d8523f'},c=document.createElement('canvas');c.width=12;c.height=18;const g=c.getContext('2d');P.forEach((row,y)=>[...row].forEach((ch,x)=>{if(C[ch]){g.fillStyle=C[ch];g.fillRect(x,y,1,1)}}));return c.toDataURL()}catch(e){return ''}})();
 b.innerHTML=(hpI?'<img src="'+hpI+'" alt="">':'<b style="font-size:22px;line-height:1">🪪</b>')+'<span>호패</span>';
 const st=document.getElementById('bSet');if(st&&st.parentNode)st.parentNode.insertBefore(b,st);b.onclick=()=>window.profileUI();
})();

// ---- 하단 메뉴 '옷장': 행낭과 같은 창. 행낭은 물건(음식·이름표·놀이·기타), 옷장은 입는 것(착용칸 8개)
(function(){
 /* 입는 칸(WEAR) → 옷장 착용칸 */const PW={head:'head',band:'head',ear:'head',hair:'head',top:'top',bottom:'bottom',feet:'feet',hand:'acc',neck:'acc',waist:'acc',back:'acc',face:'face',wing:'wing',aura:'aura',/* 이름표는 행낭에서 옷장으로 옮김 */nametag:'tag'};
 const C=()=>window.__CAT||[],ic=f=>{const c=C().find(f);return c&&c.icon?ICO(c.icon):''};
 const isOn=i=>!!i.eq&&WEAR[i.eq]===i.wid;
 /* 인형탈 옷은 머리·상의·하의 세 칸에 함께 보임 */const S3=['head','top','bottom'],su=i=>i.eq==='top'&&window.__isSuit&&window.__isSuit(i.wid),wornOf=items=>()=>{const w={};items.forEach(i=>{if(i.part&&isOn(i))(su(i)?S3:[i.part]).forEach(k=>{if(!w[k])w[k]=i.id})});return w};
 /* 창 안 내 이름을 지금 단 이름표 모양으로: 마을에서 머리 위에 그리는 것과 같은 그림·글자 자리(tpl_world.html). 안 달았으면 null → 글자만 */
 const nameTag=()=>{const id=WEAR.nametag,d=id&&typeof NT_DATA!=='undefined'&&NT_DATA[id],im=d&&NTI[id];if(!d||!im)return null;
  if(!im.complete||!im.naturalWidth){im.addEventListener('load',()=>window.SnowInventory&&SnowInventory.refresh(),{once:true});return null}
  const k=4,c=document.createElement('canvas');c.width=Math.round(d.size[0]*k);c.height=Math.round(d.size[1]*k);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,c.width,c.height);
  g.font='700 '+14*k+"px 'SVBody','SnowText','Noto Sans KR',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillStyle=d.color;const b=d.box;g.fillText([...NICK].slice(0,5).join(''),(b[0]+b[2])/2*k,((b[1]+b[3])/2+1)*k);
  c.style.setProperty('--w',d.size[0]);return c};
 /* 창 안 내 캐릭터: 마을에서처럼 날개가 펄럭이고 효과가 앞뒤로 움직임(그림은 1배로 그려 칸 크기에 맞춰 키움, 창을 닫으면 멈춤) */
 const avU=document.createElement('canvas');avU.width=avU.height=64;let avOn=false;
 const avPaint=cv=>{const W=cv.clientWidth,H=cv.clientHeight,I=RAB.i;if(!W||!H||!I||!I.complete)return;
  const u=avU.getContext('2d'),t=performance.now();u.setTransform(1,0,0,1,0,0);u.clearRect(0,0,64,64);u.imageSmoothingEnabled=false;u.translate(16,14);/* 발밑 6칸 띄움: 아래쪽 효과·신발이 안 잘리게 */
  if(window.__sprPre)window.__sprPre(u,16,12,0,false,t);
  u.drawImage(I,0,0,32,32,0,12,32,32);
  for(const sl of WORDER){const id=WEAR[sl];if(!id||sl==='nametag'||window.__hideSl&&window.__hideSl(sl,null,WEAR))continue;const li=window.__wlNeed?window.__wlNeed(id):WL[id];if(li&&li.complete&&li.naturalWidth)u.drawImage(li,0,0,32,44,0,sl==='face'&&!li.__fdy?(window.__faceDY||0):0,32,44)}
  if(window.__sprPost)window.__sprPost(u,16,12,0,false,t);
  const r=Math.min(3,window.devicePixelRatio||1),w=Math.round(W*r),h=Math.round(H*r);if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;
  const s=(parseFloat(getComputedStyle(cv).getPropertyValue('--as'))||.8*H/44)*r*64,q=cv.getContext('2d');q.clearRect(0,0,w,h);q.imageSmoothingEnabled=false;q.drawImage(avU,Math.round((w-s)/2),Math.round(h-s),Math.round(s),Math.round(s))};
 const drawAvatar=cv=>{if(avOn)return;avOn=true;const go=()=>{try{avPaint(cv)}catch(e){}if(window.SnowInventory&&SnowInventory.isOpen&&cv.isConnected)requestAnimationFrame(go);else avOn=false};go()};
 window.__invOpt=function(mode){const all=invItems();
  if(mode==='ward'){const items=all.filter(i=>i.eq&&PW[i.eq]).map(i=>Object.assign({},i,{part:PW[i.eq]}));
   /* 인형탈·탈·누비 그림은 가게를 처음 열 때 만들어져서, 가게를 안 들르고 옷장을 열면 깨져 보임 → 여기서도 만들기 시작하고(없는 가게 이름으로 불러 창은 안 뜸), 다 되면 그림만 바꿔 다시 그림 */
   {const NO='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',late=i=>{const c=C().find(x=>x.id===i.id);return !!c&&(!c.icon||su(i)&&!c.__si||/hood/.test(i.wid||'')&&i.wid!=='head_snowhood'&&!c.__hi)},Q=items.filter(late);
    if(Q.length){Q.forEach(i=>{if(!i.icon)i.icon=NO});try{window.shopUI&&window.shopUI('')}catch(e){}let n=0;const go=()=>{let ch=0;for(let k=Q.length-1;k>=0;k--)if(!late(Q[k])){Q[k].icon=C().find(x=>x.id===Q[k].id).icon;Q.splice(k,1);ch=1}if(!window.SnowInventory||!SnowInventory.isOpen&&n>2)return;if(ch)SnowInventory.refresh();if(Q.length&&++n<100)setTimeout(go,100)};setTimeout(go,100)}}
   return {title:'옷장',items,isWorn:isOn,worn:wornOf(items),
    /* 위 탭 8칸(4개씩 2줄): 머리·상의·하의·신발 / 장신구·얼굴·[날개·효과]·이름표. 아래 착용칸 8개는 날개·효과를 따로 보여 주고, 이름표는 캐릭터 아래 이름에 바로 보이므로 칸이 없음 (2026-12-26) */
    tabs:[['head','머리'],['top','상의'],['bottom','하의'],['feet','신발'],['acc','장신구'],['face','얼굴'],['fx','날개·효과'],['tag','이름표']],
    tabOf:i=>su(i)?S3:i.part==='wing'||i.part==='aura'?'fx':i.part,
    parts:[['head','머리','hat'],['top','상의','jeogori'],['bottom','하의','pants'],['feet','신발','shoes'],['acc','장신구','band'],['wing','날개',ic(c=>c.id==='wing_angel')],['face','얼굴',ic(c=>c.id==='s2_face_glasses')],['aura','효과',ic(c=>c.eq==='aura')]],nameTag,drawAvatar}}
  const items=all.filter(i=>!(i.eq&&PW[i.eq])).map(i=>Object.assign({},i,{part:i.eq||undefined}));
  return {title:'행낭',items,parts:[],isWorn:isOn,worn:wornOf(items),nameTag,drawAvatar,
   tabs:[['all','전체'],['food','음식'],['play','놀이'],['etc','기타']],
   tabOf:i=>i.cat==='food'?'food':i.cat==='play'?'play':'etc'}};
 const b=document.createElement('button');b.className='tb';b.id='bWard';b.type='button';
 /* 아이콘: 픽셀 옷장(실행 중에 그림) */const wI=(()=>{try{const P=['.oooooooooo.','oyyyyyyyyyyo','oywwwwwwwwyo','oyddddoddddo','oydddd.ddddo','oydddd.ddddo','oyddrdodrddo','oydddd.ddddo','oydddd.ddddo','oydddd.ddddo','oyddddoddddo','oywwwwwwwwyo','oyyyyyyyyyyo','.oooooooooo.','.oo......oo.'],K={o:'#5a3218',y:'#c98a44',w:'#e8b96a',d:'#a8662e',r:'#f5d049','.':0},c=document.createElement('canvas');c.width=12;c.height=15;const g=c.getContext('2d');P.forEach((row,y)=>[...row].forEach((ch,x)=>{if(K[ch]){g.fillStyle=K[ch];g.fillRect(x,y,1,1)}}));return c.toDataURL()}catch(e){return ''}})();
 b.innerHTML=(wI?'<img src="'+wI+'" alt="" style="image-rendering:pixelated">':'<b style="font-size:22px;line-height:1">👘</b>')+'<span>옷장</span>';
 b.onclick=()=>window.__openBag&&window.__openBag('ward');
 /* 순서: 사용법 / 지도 / 옷장 / 행낭 / 설정 → 행낭 바로 앞에 넣음 */const add=()=>{const iv=document.getElementById('bInv');if(document.getElementById('bWard'))return;if(iv&&iv.parentNode)iv.parentNode.insertBefore(b,iv);else setTimeout(add,300)};add();
})();


// 테스트용 엽전 300 (한 번만)
setTimeout(()=>{try{if(!LS('sv_rst3')){LS('sv_rst3',1);['sv_mk','sv_mka','sv_oil','sv_tgacc'].forEach(k=>localStorage.removeItem(k));delete inv.sesame_oil;LS('sv_inv',inv);window.__mkf=false}}catch(e){}},300);
setTimeout(()=>{try{if(!LS('sv_g300')){LS('sv_g300',1);setCoins(coins+300);hudUp();toast('엽전 300냥을 받았어요! 🪙')}}catch(e){}},900);

// ---- 심부름 게시판 (목록형: 출석 + 무작위 2개)
(function(){
 const DQP=[{id:'buy',t:'장터 나들이',d:'상점에서 물건을 1번 구매해요.',key:'buy',need:1,r:{c:80}},{id:'wear',t:'멋쟁이 되기',d:'옷이나 장신구를 1번 입어 봐요.',key:'wear',need:1,r:{c:60}},{id:'kite',t:'나만의 연',d:'연 디자인 공방에서 연을 저장해요.',key:'kite',need:1,r:{c:100}},{id:'dragon',t:'용 내기 도전',d:'용 내기에서 1번 이겨요.',key:'dragon',need:1,r:{c:120}},{id:'flake',t:'눈송이 사냥',d:'숨은 눈송이를 1개 찾아요.',key:'flake',need:1,r:{f:1}},{id:'flake2',t:'눈송이 수집가',d:'숨은 눈송이를 2개 찾아요.',key:'flake',need:2,r:{c:50,f:1}}];
 const today=()=>{try{return new Date().toLocaleDateString('sv')}catch(e){return new Date().toISOString().slice(0,10)}};
 const hash=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h};
 const st=()=>{let d=LS('sv_dq');if(!d||d.d!==today()){d={d:today(),c:{},cl:{},ac:{att:1}};LS('sv_dq',d)}if(!d.ac)d.ac={};return d};
 const pick=()=>{let h=hash(st().d);const a=DQP.slice();for(let k=a.length-1;k>0;k--){h=(h*1103515245+12345)>>>0;const r=(h>>>8)%(k+1);[a[k],a[r]]=[a[r],a[k]]}return a.slice(0,3)};
 /* 수락한 일일 심부름이 쓰는 행동만 셈 */window.qTick=function(k){try{const d=st();if(!pick().some(q=>q.key===k&&d.ac[q.id]))return;d.c[k]=(d.c[k]||0)+1;LS('sv_dq',d)}catch(e){}};
 const list=()=>[{id:'att',t:'출석 체크',d:'오늘도 눈꽃마을에 찾아왔어요!',key:'att',need:1,r:{c:50},att:1}].concat(pick());
 const rw=r=>[r.c?r.c+'냥':'',r.f?'눈송이 ❄'+r.f:''].filter(Boolean).join(' + ');
/* 직업 기능 없앰: 예전 저장값 정리 */try{['sv_char','sv_prof'].forEach(k=>{const v=LS(k);if(v&&typeof v==='object'&&'job' in v){delete v.job;LS(k,v)}})}catch(e){}
window.__qlist=()=>{const d=st();return list().filter(q=>d.ac[q.id]&&!d.cl[q.id]).map(q=>({t:q.t,n:q.att?1:Math.min(q.need,d.c[q.key]||0),need:q.need,cl:false}))};
 window.questBoard=function(){
  if(!ppOpen('심부름 게시판','<div class="ppw"><div class="pp"></div></div>'))return;
  const draw=()=>{const d=st(),L=list();
   $('.sh-guide').innerHTML=`<style>.sh-back.sh-web:has(.qb) .sh-scroll{zoom:.74}.sh-back.sh-web:has(.qb) .sh-guide{zoom:1.3}.sh-back.sh-web:has(.qb) .sh-body{display:flex;align-items:center;justify-content:center}.sh-back.sh-web .qb .qbc{height:auto!important;padding:1em .8em!important}.qb,.qb p,.qb span{font-family:'SnowText','Noto Sans KR',sans-serif!important;font-weight:500!important}.qb .qbc>b{font-family:'SVTitle','SnowText',sans-serif!important;font-weight:400!important;font-size:1.12em}.qb button,.qb .pp-wal b{font-family:'SnowText','Noto Sans KR',sans-serif!important;font-weight:700!important}</style><div class="ppw"><div class="pp qb">
   <p style="margin:0 0 .8em;font-weight:700;color:#8a5a3a">오늘의 심부름이에요. 수락하면 시작돼요!</p><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.7em;width:100%">${L.map(q=>{const ac=d.ac[q.id],n=q.att?(ac?1:0):Math.min(q.need,d.c[q.key]||0),done=ac&&n>=q.need,cl=d.cl[q.id];
    return `<div class="qbc" style="box-sizing:border-box;height:15.6em;background:#fbf3e1;border:2px dashed #d9b873;border-radius:.8em;padding:.7em .6em;display:flex;flex-direction:column;justify-content:center;gap:.5em;text-align:center;box-shadow:0 2px 0 rgba(120,80,40,.15)"><b style="color:${q.att?'#c0503c':'#5a3a2a'}">${q.att?'📅 ':''}${q.t}</b><span style="font-size:.85em;line-height:1.35;min-height:0;overflow:hidden;margin-bottom:.3em">${q.d}</span><span style="font-size:.82em;color:#8a6a4e">진행 ${n} / ${q.need}</span><span style="font-size:.82em;background:#ffedcf;border-radius:.6em;padding:.2em .3em">🎁 ${rw(q.r)}</span><button class="pp-b ${(done&&!cl)||!ac?'go':''}" data-q="${q.id}" ${(done&&!cl)||!ac?'':'disabled'} style="min-width:0;height:2.4em;padding:0 .6em">${cl?'완료':!ac?'수락하기':done?'보상 받기':'진행 중'}</button></div>`}).join('')}</div>${wal()}</div></div>`;
   setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
   $$('button[data-q]').forEach(b=>b.onclick=()=>{const d=st(),q=list().find(x=>x.id===b.dataset.q);if(!q||d.cl[q.id])return;if(!d.ac[q.id]){d.ac[q.id]=1;LS('sv_dq',d);if(window.toast)toast('심부름 수락: '+q.t);chime();draw();return}const n=q.att?1:(d.c[q.key]||0);if(n<q.need)return;d.cl[q.id]=1;LS('sv_dq',d);if(q.r.c)setCoins(coins+q.r.c);if(q.r.f){flakes+=q.r.f;LS('sv_fl',flakes)}hudUp();chime();draw()})};
  draw()};
})();


// ---- 가면(상자) 쓴 원숭이 심부름
window.monkeyUIold=function(){
 const gd=ppOpen('도와줘요!','<div class="ppw"><div class="pp"></div></div>');if(!gd)return;
 const draw=(msg)=>{const freed=!!LS('sv_mk'),oil=inv['sesame_oil']||0;
  const say=msg||(freed?'덕분에 살았어! 정말 고마워~ 이 은혜는 잊지 않을게!':'으악 살려줘!!! 이 상자가 머리에 끼어서 안 빠져! 그냥 잡아당기는 걸론 안 되나 봐... 미끈미끈한 참기름만 있으면 될 텐데! 전 부치기 하는 집에서 구할 수 있을 거야!');
  $('.sh-guide').innerHTML=`<div class="ppw"><div class="pp"><div class="pp-top"><canvas class="pp-av" id="mkav" width="32" height="32"></canvas><div class="pp-say">${say}</div></div>
  ${freed?'<div class="pp-box">🎉 심부름 완료!</div>':`<div class="pp-box" style="text-align:center">🧴 참기름 ${oil}개 보유<br><small style="color:#8a6a4e">참기름은 전 부치기 하는 집('전 훔쳐먹기')에 처음 도전하면 받을 수 있어요.</small></div>
  <div class="pp-bt"><button class="pp-b big" id="mkpull">잡아당기기</button><button class="pp-b go big" id="mkoil" ${oil?'':'disabled'}>참기름 바르기</button></div>`}
  <div class="pp-bt"><button class="pp-b big" id="mkno">닫기</button></div>${wal()}</div></div>`;
  try{const c=$('#mkav'),q=c.getContext('2d');q.imageSmoothingEnabled=false;const im=CHI.v_monkey;if(im&&im.complete)q.drawImage(im,0,0,32,40,0,-4,32,40)}catch(e){}
  setTimeout(()=>window.dispatchEvent(new Event('resize')),0);
  $('#mkno').onclick=()=>SnowHelp.close();
  const pl=$('#mkpull');if(pl)pl.onclick=()=>draw('끄응~~~ 꿈쩍도 안 해! 미끈미끈한 게 있으면 좋을 텐데... 참기름이라든가! 전 부치기 하는 집에서 구할 수 있을 거야!');
  const ob=$('#mkoil');if(ob)ob.onclick=()=>{if(!(inv['sesame_oil']>0))return;inv['sesame_oil']--;if(inv['sesame_oil']<=0)delete inv['sesame_oil'];LS('sv_inv',inv);LS('sv_mk',1);window.__mkf=true;setCoins(coins+150);flakes+=2;LS('sv_fl',flakes);hudUp();chime();draw('쑥~ 빠졌다!!! 고마워! 사례로 엽전 150냥과 눈송이 2개를 줄게!')}};
 draw()};



// ---- NPC 대화형 심부름 (눈사람 / 원숭이)
/* 눈사람: 하루에 눈송이 3개를 못 받으면 녹아 버린대서 매일 모아다 줌(sv_qsd=마지막으로 준 날, sv_qsn=며칠째) */
window.questUI=function(){
 /* 눈사람 선물: 눈송이를 전해 줄 때마다 눈송이템을 차례로 줌(3→5→8→10→12개, 하루 숨은 눈송이 12개라 하루에 하나씩 받을 수 있게 낮춤). 다 받은 뒤엔 하루 3개·엽전 100냥. 단계 sv_qst */
 const GIFT=window.__SXG||[],D=window.__svDay(),today=()=>LS('sv_qsd')===D,n=()=>LS('sv_qsn')||0,st=()=>LS('sv_qst')||0,cur=()=>GIFT[st()]||null,NEED=()=>cur()?cur().need:3;
 const give3=()=>{const g=cur(),k=NEED();flakes-=k;LS('sv_fl',flakes);const y=LS('sv_qsy');LS('sv_qsn',y===window.__svDay(-1)?n()+1:1);LS('sv_qsd',D);LS('sv_qsy',D);
  if(g){inv[g.id]=(inv[g.id]||0)+1;LS('sv_inv',inv);LS('sv_qst',st()+1);hudUp();chime();/* 보상은 획득 팝업으로 */if(window.__rwPop)window.__rwPop([g.ic+' '+g.nm]);const nx=cur();
   return {say:['아아... 시원하다~','고마워! 이건 내 선물이야.\n'+g.nm+'!'].concat(nx?['다음에는 눈송이 '+nx.need+'개가 필요해!']:['이제 줄 선물은 다 줬어.','앞으론 하루 3개만 줘도 돼!']),ch:[{t:nx?'꼭 모아 올게!':'고마워!',go:()=>null}]}}
  setCoins(coins+100);hudUp();chime();if(window.__rwPop)window.__rwPop(['🪙 엽전 100냥']);
  return {say:['아아... 시원하다~','오늘은 안 녹겠어! 고마워!'].concat(n()>1?['벌써 '+n()+'일째야!']:[]),ch:[{t:'내일 또 올게!',go:()=>null}]}};
 const root=()=>{
  if(today())return {say:['오늘은 든든해!',cur()?'다음에는 눈송이 '+NEED()+'개가 필요해!\n(지금 '+flakes+'개)':'내일도 눈송이 3개\n꼭 부탁해~'],ch:[{t:'응, 또 올게!',go:()=>null}]};
  if(!LS('sv_qacc'))return {say:['이봐!!! 잠깐만!!!','나 눈송이를 못 받으면\n녹아 버려...','눈송이 '+NEED()+'개만 모아 줄래?\n그러면 선물을 줄게!'],ch:[{t:'좋아, 모아 올게!',go:()=>{LS('sv_qacc',1);if(window.toast)toast('심부름 수락: 눈사람 지키기');return flakes>=NEED()?{say:['고마워!!!','어? 벌써 눈송이가 있네!'],ch:[{t:'❄ 눈송이 '+NEED()+'개 주기',go:give3},{t:'나중에 줄게',go:()=>null}]}:{say:['고마워!!!','눈송이는 마을 곳곳에\n매일 새로 떨어져.','반짝이는 데를 잘 찾아봐!'],ch:[{t:'다녀올게!',go:()=>null}]}}},{t:'지금은 바빠서...',go:()=>({say:'흑... 녹기 전에\n꼭 다시 와 줘~',ch:[{t:'응, 나중에!',go:()=>null}]})}]};
  const melt=LS('sv_qsy')&&LS('sv_qsy')!==window.__svDay(-1);
  if(flakes>=NEED())return {say:[melt?'어제는 조금 녹았어... 흑.':'왔구나!','눈송이 '+NEED()+'개\n가져왔어?'],ch:[{t:'❄ 눈송이 '+NEED()+'개 주기',go:give3},{t:'조금만 기다려',go:()=>null}]};
  return {say:[melt?'어제는 조금 녹았어... 흑.':'몸이 조금씩 녹고 있어...','눈송이 '+NEED()+'개만 모아 줘!\n(지금 '+flakes+'개)'],ch:[{t:'금방 모아 올게!',go:()=>null},{t:'어디 있어?',go:()=>({say:'나무 사이, 담벼락 옆, 연못가...\n가까이 가면 반짝여!',ch:[{t:'알았어!',go:()=>null}]})}]}};
 npcTalk({name:'눈사람',port:'snow',start:()=>root()})};
window.monkeyUI=function(){try{localStorage.setItem('sv_nph_mk','1')}catch(e){}
 window.__mkdemo=false;
 const freed=()=>!!LS('sv_mk'),oil=()=>inv['sesame_oil']||0;
 const free=()=>{inv['sesame_oil']--;if(inv['sesame_oil']<=0)delete inv['sesame_oil'];LS('sv_inv',inv);LS('sv_mk',1);window.__mkf=true;setCoins(coins+150);flakes+=2;LS('sv_fl',flakes);hudUp();chime();
  const sk=!!LS('sv_tskip')&&!LS('sv_tgrw');if(sk){LS('sv_tgrw',1);setCoins(coins+300);hudUp()}
  return {say:sk?['쑥~ 빠졌다!!!','휴... 도와줘서 정말 고마워! 이건 보상이야.']:['쑥~ 빠졌다!!!','도와줘서 정말 고마워.\n이건 보상이야.','근데 훈장님이 널 찾던데?\n처음 만난 정문 바로 밑에 계셔.'],onPage:i=>{if(i===1&&window.__rwPop)window.__rwPop(sk?['🪙 엽전 150냥','❄️ 눈송이 2개','🎁 기니 훈장님의 선물: 엽전 300냥']:['🪙 엽전 150냥','❄️ 눈송이 2개'])}}};
 const ask=()=>{LS('sv_mka',1);if(window.toast)toast('심부름 수락\n원숭이 가면 벗기기');return {say:['미끈미끈한 참기름만 있으면 될 텐데!','호랑이한테 가봐.\n걔가 가지고 있을지도 몰라.']}};
 const root=()=>{
  if(freed())return {say:LS('sv_tgrw')||LS('sv_tskip')?'덕분에 살았어! 정말 고마워~ 이 은혜는 잊지 않을게!':'덕분에 살았어!\n근데 훈장님이 널 찾던데?\n처음 만난 정문 바로 밑에 계셔.'};
  LS('sv_mkh',1);
  if(oil())return free();
  if(LS('sv_mka'))return {say:['으악 살려줘!!!','호랑이한테 가봐.\n걔가 가지고 있을지도 몰라.']};
  return {say:['으악 살려줘!!!','이 상자가 머리에 끼어서 안 빠져!'],ch:[{t:'일단 잡아당겨 본다',go:()=>({say:'끄응~~~ 꿈쩍도 안 해!!',ch:[{t:'어떻게 해야 하지?',go:ask}]})},{t:'어떻게 해야 하지?',go:ask}]}};
 npcTalk({name:'원숭이',port:'monkey',start:()=>root()})};


// ---- 전 부치기 호랑이 (참기름 심부름)
window.tigerUI=function(){try{localStorage.setItem('sv_nph_tgr','1')}catch(e){}
 const root=()=>{
  if(LS('sv_mk'))return {say:'덕분에 전 실컷 먹었어~ 엄마한텐 비밀이야, 쉿!',ch:[{t:'쉿!',go:()=>null}]};
  if(LS('sv_oil')||(inv['sesame_oil']||0)>0)return {say:'원숭이한테 가봐.\n원숭이는 풍등 만드는 곳에 있어.',ch:[{t:'응, 고마워!',go:()=>null}]};
  if(LS('sv_tgacc'))return {say:['"전 훔쳐먹기" 게임을 한 판 끝내면\n찬장에서 참기름을 꺼내 줄게!','바닥에 빛나는 포탈에서\n게임을 시작할 수 있어.']};
  const expl=pre=>({say:[...pre,'바닥에 반짝반짝 빛나는 포탈이 보이지?\n저기로 가면 게임이 시작 돼!','게임을 하면 점수가 순위에 오르고,\n가끔 보상도 받을 수 있어!','"전 훔쳐먹기" 게임을 한 판 끝내면\n찬장에서 참기름을 꺼내 줄게!'],onPage:i=>{window.__glowR=(i===pre.length)?[222,596,272,620]:null}});
  const acc=pre=>()=>{LS('sv_tgacc',1);if(window.toast)toast('심부름 진행: 호랑이 도와주기');return expl(pre)};
  if(LS('sv_mka')||LS('sv_mkh'))return {say:['참기름? 아... 지금 엄마 몰래 전 먹고 있어서...','혹시 도와줄 수 있어?\n그럼 참기름 꺼내줄게!'],ch:[{t:'응',go:acc([])},{t:'아니',go:acc(['이건 튜토리얼이라 무조건 해야 돼!'])}]};
  return {say:['쉿! 지금 엄마 몰래 전을 먹는 중이야.','들키면 큰일 나니까 조용히 해 줘~'],ch:[{t:'알았어, 쉿!',go:()=>null}]}};
 npcTalk({name:'호랑이',port:'tiger',start:()=>root()})};

// ---- 기니 훈장님 (튜토리얼 NPC)
(function(){
 const css=document.createElement('style');css.textContent='body.tour #bar,body.tour #qtrk,body.tour #pad{pointer-events:none!important}body.tour.qhl #qtrk{pointer-events:auto!important}#tgring{position:fixed;display:none;border:4px solid #ffd84a;border-radius:14px;box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 18px 6px rgba(255,216,74,.8);pointer-events:none;z-index:66;animation:tgp .8s infinite alternate}@keyframes tgp{to{box-shadow:0 0 0 3px rgba(255,255,255,.85),0 0 28px 12px rgba(255,216,74,.9)}}.tgg{animation:tgg .7s infinite}@keyframes tgg{0%,100%{filter:none}50%{filter:brightness(1.45) drop-shadow(0 0 7px #ffd84a)}}body.tour.free #pad{pointer-events:auto!important}#tgbub{position:fixed;display:none;z-index:70;background:#fff8e6;border:.2em solid #c88a4a;border-radius:1em;padding:.4em .9em;font:700 14px SnowText,Noto Sans KR,sans-serif;color:#4a2f20;transform:translateX(-50%);box-shadow:0 0 0 .15em #fff8e6,0 0 0 .3em #c88a4a;pointer-events:none;white-space:nowrap}@media (hover:hover) and (pointer:fine) and (min-width:900px){#tgbub{font-size:19px!important;padding:.55em 1.2em!important}}#tgbub:after{content:\'\';position:absolute;left:50%;bottom:-10px;margin-left:-8px;border:8px solid transparent;border-top-color:#c88a4a;border-bottom:0}#tgfade{position:fixed;inset:0;background:#1d1830;opacity:0;pointer-events:none;transition:opacity .45s;z-index:65}';
 document.head.appendChild(css);
 const ring=document.createElement('div');ring.id='tgring';document.body.appendChild(ring);
 const bub=document.createElement('div');bub.id='tgbub';bub.textContent='혹시 위치를 모르면 날 눌러봐!';document.body.appendChild(bub);
 const fade=document.createElement('div');fade.id='tgfade';document.body.appendChild(fade);
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const HOME={x:782,y:1012};/* 정문 오른쪽 아래 눈밭 */const TG=window.__tg;TG.face='f';TG.hy=0;
 let glowEl=null;
 const qar=document.createElement('div');qar.id='tgqar';qar.textContent='◀';document.body.appendChild(qar);{const c=document.createElement('style');c.textContent='#tgqar{position:fixed;display:none;z-index:67;font:900 34px/1 sans-serif;color:#ff5a3c;-webkit-text-stroke:2px #fff;text-shadow:0 2px 6px rgba(60,20,0,.45);pointer-events:none;animation:tgqa .5s ease-in-out infinite alternate}@keyframes tgqa{from{transform:translate(0,-50%)}to{transform:translate(-12px,-50%)}}';document.head.appendChild(c)}
 const hl=id=>{bub.style.display='none';qar.style.display='none';if(glowEl){glowEl.classList.remove('tgg');glowEl=null}window.__qhl=id==='quest';document.body.classList.toggle('qhl',id==='quest');if(id==='quest'){const t=document.getElementById('qtrk');if(t)t.style.display='block';id='qtrk'}const e=id&&document.getElementById(id);if(!e||!e.getBoundingClientRect().width||getComputedStyle(e).display==='none'){ring.style.display='none';return}const r=e.getBoundingClientRect();ring.style.cssText='display:block;left:'+(r.left-5)+'px;top:'+(r.top-5)+'px;width:'+(r.width+6)+'px;height:'+(r.height+6)+'px';if(id==='qtrk'){qar.style.left=(r.right+10)+'px';qar.style.top=(r.top+r.height/2)+'px';qar.style.display='block'}e.classList.add('tgg');glowEl=e;};
 const black=async fn=>{fade.style.opacity=1;await sleep(520);fn&&fn();await sleep(300);fade.style.opacity=0;await sleep(480)};
 const arr=()=>window.__tfx=window.__tfx||[];
 const spark=(x,y)=>{const a=arr();a.push({x,y,vx:(Math.random()-.5)*6,vy:-9,l:900,m:900,t:1});if(a.length>160)a.splice(0,a.length-160)};
 const burst=(x,y)=>{const a=arr();for(let i=0;i<6;i++)a.push({x:x+(Math.random()-.5)*16,y:y+2,vx:(Math.random()-.5)*26,vy:-4-Math.random()*8,l:480,m:480,t:0});for(let i=0;i<3;i++)spark(x+(Math.random()-.5)*26,y-4-Math.random()*16)};
 window.__glowR=null;setInterval(()=>{const r=window.__glowR;if(!r)return;for(let i=0;i<2;i++)spark(r[0]+Math.random()*(r[2]-r[0]),r[1]+Math.random()*(r[3]-r[1]))},70);
 const tgHop=(x,y)=>new Promise(res=>{const x0=TG.x,y0=TG.y,dx=x-x0,dy=y-y0,dist=Math.hypot(dx,dy),hops=Math.max(2,Math.round(dist/30)),ms=hops*640,t0=performance.now();TG.face='f';let prev=0;const st=now=>{const k=Math.min(1,(now-t0)/ms);TG.x=x0+dx*k;TG.y=y0+dy*k;const ph=k*hops,fl=Math.floor(ph),fr=ph-fl;TG.hy=k<1?Math.sin(Math.PI*fr)*17:0;if(fl!==prev){prev=fl;burst(TG.x,TG.y)}if(k<1&&fr>.1&&fr<.9&&Math.random()<.5)spark(TG.x+(Math.random()-.5)*22,TG.y-12-TG.hy);if(k<1)requestAnimationFrame(st);else{TG.hy=0;burst(TG.x,TG.y);res()}};requestAnimationFrame(st)});
 const poofTo=async(x,y)=>{burst(TG.x,TG.y);burst(TG.x+10,TG.y-14);await sleep(200);TG.x=x;TG.y=y;burst(TG.x,TG.y);burst(TG.x-10,TG.y-14)};
 const talk=(pages,hls,gl)=>window.__skip?Promise.reject('skip'):new Promise((res,rej)=>{window.__tourRej=rej;const ok=window.npcTalk({name:'기니 훈장님',port:'gp',start:{say:pages,onPage:i=>{hl(hls&&hls[i]);window.__ntop=false;{const r=document.getElementById('npct'),pd=document.getElementById('pad');clearTimeout(window.__padT);if(r){if(hls&&hls[i]==='pad'&&pd&&pd.getBoundingClientRect().width>0&&getComputedStyle(pd).display!=='none'){r.style.visibility='hidden';window.__free=true;document.body.classList.add('free');window.__talk=false;window.__mvhint&&window.__mvhint('조이스틱을 움직여 보세요!');
    const sx=p.x,sy=p.y;let fin=false,mt=0;const iv=setInterval(()=>{const d=Math.hypot(p.x-sx,p.y-sy);if(d>46){const k=46/d;p.x=sx+(p.x-sx)*k;p.y=sy+(p.y-sy)*k}if(d>26&&!mt)mt=setTimeout(done,500)},30);
    const done=()=>{if(fin)return;fin=true;clearInterval(iv);clearTimeout(window.__padT);window.__free=false;document.body.classList.remove('free');window.__talk=true;window.__mvhint&&window.__mvhint(null);r.style.visibility='';window.__padDone=null};
    window.__padDone=done;window.__padT=setTimeout(done,10000)}else r.style.visibility=''}}window.__glowR=(gl&&gl[i])||null},end:()=>{hl(null);clearTimeout(window.__padT);if(window.__padDone)window.__padDone();window.__free=false;document.body.classList.remove('free');window.__mvhint&&window.__mvhint(null);{const r=document.getElementById('npct');if(r)r.style.visibility=''}window.__ntop=false;window.__glowR=null;res()}}});if(ok===false)res()});
 window.__adminMoney=n=>{setCoins(coins+n);window.toast&&toast('🪙 엽전 '+n+'냥을 넣었어요!')};window.__adminFlake=n=>{flakes+=n;LS('sv_fl',flakes);hudUp();window.toast&&toast('❄ 눈송이 '+n+'개를 넣었어요!')};window.__adminGive=(id,c)=>{inv[id]=(inv[id]||0)+1;LS('sv_inv',inv);hudUp();if(c&&window.setWear){window.setWear(c.eq,c.wid);try{chime()}catch(_){}window.toast&&toast(c.nm+' 착용!')}};window.__giveJumak=n=>{(SHOPD['호랑이'].items||[]).forEach(id=>{inv[id]=(inv[id]||0)+n});LS('sv_inv',inv);hudUp();window.toast&&toast('🍶 주막 음식 '+n+'개씩 행낭에 넣었어요!')};
 const resetMonkey=()=>{['sv_mk','sv_mka','sv_mkh','sv_oil','sv_tgacc','sv_tgrw'].forEach(k=>localStorage.removeItem(k));delete inv.sesame_oil;LS('sv_inv',inv);window.__mkf=false;window.__mkdemo=false};
 const RB=[578,352,635,404],QB=[742,352,799,404],PB=[524,352,580,404],FB=[798,352,854,404];
 /* rp=true: 훈장님께 '처음부터 다시' 부탁한 경우 → 원숭이 심부름 진행은 지우지 않음 */window.tgTour=async function(rp){
  if(window.__tourRun)return;window.__tourRun=true;window.__tour=true;document.body.classList.add('tour');if(rp!==true)resetMonkey();window.__tgRp=rp===true;
  try{
   if(Math.hypot(p.x-TG.x,p.y-TG.y)>260){await black(()=>{p.x=HOME.x+150;p.y=HOME.y;p.dir=0;TG.x=HOME.x;TG.y=HOME.y})}
   p.dir=0;await sleep(500);await tgHop(p.x-40,p.y);p.dir=0;await sleep(250);
   await talk(['어서 오게나~\n설날을 맞은 눈꽃마을에 잘 왔네!','이곳은 눈송이를 모으고, 게임도 하고,\n친구들과 어울려 노는 마을이라네.']);
   await talk(['먼저 움직이는 법이라네.\n컴퓨터는 방향키나 W A S D 키로 움직이게.','가고 싶은 곳을 톡 누르면 걸어간다네.\n조이스틱으로도 움직일 수 있지.','설정에서 조이스틱을 켜고 끌 수 있다네.','아래쪽 메뉴도 하나씩 알려 주지.','사용법 : 헷갈릴 땐 언제든 눌러 보게나.','지도 : 가고 싶은 곳을 누르면 바로 이동한다네.','옷장 : 옷과 장신구를 입고 벗는다네.','행낭 : 모은 물건을 볼 수 있지.','설정 : 소리·음악·조이스틱·심부름 창을 켜고 끈다네.','받은 심부름은 왼쪽 위 칸에서 볼 수 있지.\n설정에서 심부름 창을 끌 수 있다네.','엽전은 심부름과 게임으로 모아서\n저잣거리 상점에서 옷이나 간식을 살 수 있지.','자, 이번엔 게시판으로 가 보세!'],[null,'pad','bSet',null,'bHelp','bMap','bWard','bInv','bSet','quest',null,null]);
   const narrow=(typeof vw!=='undefined'&&typeof Z!=='undefined')?(vw/Z)<270:false;
   /* 당산나무 잎 속에 서지 않게 계단 앞(나무 오른쪽)에 섬. 폰은 화면을 왼쪽으로 밀어 왼쪽 게시판 둘이 보이게 */await black(()=>{p.x=735;p.y=422;p.dir=3;TG.x=p.x-36;TG.y=422;window.__camOX=narrow?-100:-60;window.__camOY=narrow?0:-42});
   await talk(['저기 게시판들이 보이는가?\n맨 왼쪽은 동물 자랑 게시판이라네.','내 동물 사진을 올려 자랑할 수 있지!','그 옆은 게임 순위 게시판이라네.','게임을 하면 점수가 여기 순위에 오른다네.'],[null,null,null,null],[PB,PB,RB,RB]);
   window.__camOX=0;window.__camOY=0;if(narrow){window.__walk=true;p.dir=2;await new Promise(res=>{const x0=p.x,t0=performance.now(),D=1400;const st=n=>{const k=Math.min(1,(n-t0)/D);p.x=x0+(776-x0)*k;TG.x=p.x-40;if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)});window.__walk=false;p.dir=3}
   if(window.__tgRp){/* 다시 듣는 사람: 원숭이 대신 게임 포탈 안내 */
    await talk(['여기서는 매일 새 심부름을\n받을 수 있다네.','받은 심부름은 여기에서도 볼 수 있지\n(전체보기를 누르면 목록이 열린다네)','머리 위에 느낌표가 뜨면 도와줄 수 있지!','수락하면 심부름이 시작되고\n다 끝내면 보상을 받을 수 있지!','오른쪽 건의함엔\n바라는 점을 남겨 주게나.'],[null,'quest',null,null,null],[QB,null,null,null,FB]);
    const PG=[222,596,272,620];await black(()=>{p.x=247;p.y=640;p.dir=3;TG.x=207;TG.y=640});
    await talk(['이번엔 게임하는 법이라네.','바닥에 반짝반짝 빛나는 포탈이 보이는가?\n포탈 위에 올라서면 게임을 시작할 수 있지.','마을 곳곳에 연날리기, 윷놀이, 떡국 만들기 같은 포탈이 있다네.','게임을 하면 점수가 순위에 오르고, 심부름 재료나 보상도 얻을 수 있지!','자, 이제 마을을 마음껏 즐기게나!'],[null,null,null,null,null],[null,PG,PG,null,null]);
   }else{
   await talk(['여기서는 매일 새 심부름을\n받을 수 있다네.','받은 심부름은 여기에서도 볼 수 있지\n(전체보기를 누르면 목록이 열린다네)','오른쪽 건의함엔\n바라는 점을 남겨 주게나.'],[null,'quest',null],[QB,null,FB]);
   /* 원숭이 머리 위 느낌표·말풍선이 위쪽 '건너뛰기' 버튼에 가리지 않게 화면을 조금 위로 */await black(()=>{p.x=925;p.y=514;p.dir=0;TG.x=900;TG.y=486;window.__mkdemo=true;window.__camOY=-44});
   await talk(['심부름 받는 법도 알려줘야겠군.','머리 위에 노란 느낌표가 뜬 친구는\n부탁이 있는 친구라네.','수락하면 심부름이 시작되고\n다 끝내면 보상을 받을 수 있지!','마침 곤경에 처한 친구가 보이는군.','가서 이야기를 들어주게나!']);}
   window.__camOY=0;await poofTo(HOME.x,HOME.y);
  }catch(e){if(e!=='skip')console.error(e)}
  finally{window.__camOX=0;window.__camOY=0;if(window.__skip&&!window.__tgRp)LS('sv_tskip',1);LS('sv_tut',1);if(window.__tgRp){window.__mkdemo=false;window.__mkf=!!LS('sv_mk');window.__tgRp=false}if(window.__skip||Math.hypot(TG.x-HOME.x,TG.y-HOME.y)>4){TG.x=HOME.x;TG.y=HOME.y;TG.face='f'}window.__skip=false;window.__tourRej=null;hl(null);window.__glowR=null;fade.style.opacity=0;window.__tourRun=false;window.__tour=false;window.__walk=false;TG.hy=0;document.body.classList.remove('tour');if(window.npcTalkClose&&window.__talk)npcTalkClose()}
 };
 /* 원숭이 심부름 끝나고 훈장님 엽전까지 받으면 정문 앞 훈장님은 사라짐(사용법 다시 듣기 중엔 잠깐 나옴) */window.__tgGone=()=>!!LS('sv_tgrw')&&!window.__tour&&!window.__tourRun;
 window.tgUI=function(){
  if(LS('sv_mk')&&!LS('sv_tgrw')){npcTalk({name:'기니 훈장님',port:'gp',start:{say:['왔는가? 친구를 잘 도와줬더군.\n참으로 기특하네!','이건 훈장님이 주는 선물이라네.\n이제 마을 어디든 마음껏 둘러보게.'],ch:[{t:'🎁 선물 받기',go:()=>{LS('sv_tgrw',1);setCoins(coins+300);hudUp();chime();try{window.__rwPop?window.__rwPop(['🪙 엽전 300냥']):toast('엽전 300냥을 받았어요! 🪙')}catch(e){}return null}}]}});return}
  const GR=['어서오게나~','새해 복 많이 받게나!','떡국은 많이 먹었는가?','이번 설날은 참 풍요롭구먼.'];
  npcTalk({name:'기니 훈장님',port:'gp',start:{say:GR[Math.floor(Math.random()*GR.length)],ch:[{t:'사용법을 다시 알려주세요',go:()=>{setTimeout(()=>window.tgTour(true),60);return null}},{t:'괜찮아요!',go:()=>null}]}})};
 /* 튜토리얼 건너뛰기 버튼 */
 {const sk=document.createElement('button');sk.id='tskip';sk.type='button';sk.textContent='튜토리얼 건너뛰기 ▶▶';document.body.appendChild(sk);/* 세로 화면: 오른쪽 위 미니맵·확대 버튼 바로 아래 */const skp=()=>{if(innerHeight>innerWidth){const m=document.getElementById('mmw'),r=m&&m.getBoundingClientRect();sk.style.top=((r&&r.bottom?r.bottom:150)+10)+'px';sk.style.right='';sk.style.transform='none'}else{const m=document.getElementById('mmw'),r=m&&m.getBoundingClientRect();if(r&&r.width){sk.style.top=r.top+'px';sk.style.right=(innerWidth-r.left+10)+'px';sk.style.transform='none'}else{sk.style.top='';sk.style.right='';sk.style.transform=''}}};addEventListener('resize',()=>setTimeout(skp,120));new MutationObserver(skp).observe(document.body,{attributes:true,attributeFilter:['class']});skp();
  const cs=document.createElement('style');cs.textContent='#tskip{display:none;position:fixed;right:12px;top:50%;transform:translateY(-50%);z-index:96;padding:8px 14px;border-radius:999px;border:2px solid #c88a4a;background:rgba(255,248,230,.95);color:#8a3a1a;font:700 var(--t4,12px) "SnowText","Noto Sans KR",sans-serif;box-shadow:0 2px 8px rgba(40,24,70,.3);cursor:pointer;touch-action:manipulation}body.tour #tskip{display:block}';document.head.appendChild(cs);
  sk.onclick=e=>{e.stopPropagation();if(!window.__tourRun)return;window.__skip=true;clearTimeout(window.__padT);window.__free=false;document.body.classList.remove('free');window.__mvhint&&window.__mvhint(null);{const r=document.getElementById('npct');if(r)r.style.visibility=''}window.__ntop=false;if(window.npcTalkClose&&window.__talk)npcTalkClose();if(window.__tourRej)window.__tourRej('skip')}}
 window.tgMenu=async function(){
  if(window.__tourRun)return;window.__tourRun=true;window.__tour=true;document.body.classList.add('tour');
  try{await talk(['메뉴를 하나씩 알려 주지.','사용법 : 마을 이용법을 다시 볼 수 있다네.','지도 : 가고 싶은 곳을 누르면 바로 이동한다네.','옷장 : 옷과 장신구를 입고 벗는다네.','행낭 : 모은 물건을 볼 수 있지.','설정 : 소리·음악·조이스틱·심부름 창을 켜고 끈다네.','심부름 : 받은 심부름은 왼쪽 위 칸에서 볼 수 있지.','궁금하면 또 물어보게나!'],[null,'bHelp','bMap','bWard','bInv','bSet','quest',null])}catch(e){console.error(e)}
  finally{hl(null);window.__tourRun=false;window.__tour=false;document.body.classList.remove('tour');if(window.npcTalkClose&&window.__talk)npcTalkClose()}
 };
 const ALWAYS=false;/* 테스트용: 재접속해도 항상 튜토리얼 */
 if(ALWAYS||!LS('sv_tut')){window.__tour=true;document.body.classList.add('tour')}
 const boot=()=>{if(!ALWAYS&&LS('sv_tut'))return;if(!window.__rdy||window.__introOn||(window.SnowHelp&&SnowHelp.isOpen)){setTimeout(boot,800);return}window.tgTour()};
 setTimeout(boot,2600);
})();

// ---- 심부름 자세히: 어디로(구역·누구)·할 일 단계·바로 가기 (내 심부름 창에서 심부름을 누르면 펼쳐짐)
(function(){
 const Z=(x,y)=>{const c=Math.min(2,Math.floor(x/460)),r=y<362?0:y<(c==2?634:706)?1:2;try{return MTN[r*3+c]}catch(e){return ''}};
 const PT=id=>{try{const o=PORTALS.find(a=>a[2]===id);return o?{x:o[0],y:o[1]}:null}catch(e){return null}};
 const to=(x,y,who)=>({x,y,who});
 const pt=(id,who)=>{const o=PT(id);return o?to(o.x,o.y,who):null};
 const BOARD=Object.assign(to(771,398,'📋 심부름 게시판'),{z:'눈꽃당 앞'}),PIG=to(988,444,'🐷 돼지 사장님(옷 가게)'),MOUSE=to(1140,444,'🐭 쥐 사장님(장신구 가게)');
 window.__qZone=T=>T?(T.z||Z(T.x,T.y)):'';
 window.__qGuide=function(q){const G=k=>LS(k),I=k=>(inv&&inv[k])||0,t=q.t||'',dn=q.n>=q.need;
  const board=(step,T,tip)=>dn?{to:BOARD,steps:[[step,true],['심부름 게시판에서 보상 받기',false]]}:{to:T||null,steps:[[step,false],['다 하면 심부름 게시판에서 보상 받기',false]],tip};
  if(t==='출석 체크')return {to:dn?BOARD:null,steps:[['마을에 들어오면 저절로 돼요',true],['심부름 게시판에서 보상 받기',false]]};
  if(t==='장터 나들이')return board('저잣거리 가게에서 물건 1개 사기',PIG,'옷·장신구·신발·주막 아무 가게나 괜찮아요.');
  if(t==='멋쟁이 되기')return board('🎒 행낭을 열어 옷이나 장신구 입기',null,'화면 아래 🎒 행낭 버튼을 눌러요.');
  if(t==='나만의 연')return board('연 공방에서 연을 만들고 저장하기',to(275,182,'🪁 연 공방'));
  if(t==='용 내기 도전')return board('용 내기에서 1번 이기기',to(1304,582,'🐲 용 내기'));
  if(t==='눈송이 사냥'||t==='눈송이 수집가')return board('숨은 눈송이 찾기 ('+Math.min(q.n,q.need)+'/'+q.need+')',null,'마을 곳곳에 반짝이는 눈송이가 숨어 있어요. 가까이 가면 주워요.');
  if(t.indexOf('눈사람')>=0){const nd=q.need||3,k=Math.min(flakes,nd);return {to:to(540,152,'⛄ 눈사람'),steps:[['숨은 눈송이 모으기 ('+k+'/'+nd+')',k>=nd],['눈사람에게 눈송이 주기',false]],tip:k<nd?'눈송이는 마을 곳곳에 반짝이며 숨어 있어요.':''}}
  if(t==='원숭이 가면 벗기기'){const oil=I('sesame_oil')>0||G('sv_oil'),acc=G('sv_tgacc')||oil;let mx=953;try{const m=window.__talkList().find(n=>n.id==='mk');if(m)mx=m.x}catch(e){}
   return {to:oil?to(mx,178,'🐵 원숭이'):acc?pt('jeon','🥟 전 훔쳐먹기 포탈'):to(296,570,'🐯 호랑이'),steps:[['전 훔쳐먹기 마을 호랑이와 이야기하기',!!acc],['전 훔쳐먹기 포탈에서 게임 한 판 → 참기름 받기',!!oil],['원숭이에게 참기름 전하기',false]]}}
  if(t==='호랑이 도와주기')return {to:pt('jeon','🥟 전 훔쳐먹기 포탈'),steps:[['전 훔쳐먹기 포탈을 밟아 게임 한 판',false],['받은 참기름을 원숭이에게',false]]};
  if(t==='엄마를 기쁘게'){const k=G('sv_kq')||{};return {to:!k.m?to(275,182,'🪁 연 공방'):!k.p?pt('kite','🪁 연 날리기 포탈'):to(160,300,'🐑 아기 양'),steps:[['연 공방에서 연 만들기',!!k.m],['연 날리기 포탈에서 한 판 하기',!!k.p],['아기 양에게 알려 주기',false]],tip:'아기 양은 연 날리기 마을을 돌아다녀요.'}}
  if(t==='쥐에게 선물하기'){const lv=G('sv_lv')||0;if(lv%2){const GF={1:['gift_cheese','치즈 한 조각','간식 가게',to(75,182,'🍠 간식 가게')],3:['sh_black','고무신','신발 가게',to(1276,444,'🐮 신발 가게(소 사장님)')],5:['gift_heartcake','하트떡','갈색 토끼',to(1346,820,'🐰 갈색 토끼')]}[lv];const hv=I(GF[0])>0||(lv===3&&I('gift_marble')>0)||(lv===5&&(I('gunbam')>0||I('f_yeot')>0||I('gift_ribbon')>0));
    return {to:hv?MOUSE:GF[3],steps:[[lv===5?'갈색 토끼에게 하트떡 받기':GF[2]+'에서 '+GF[1]+' 사기',hv],['쥐 사장님께 선물 전하기',false]],tip:'토끼 이름은 비밀이에요!'}}
   return {to:to(1346,820,'🐰 갈색 토끼'),steps:[['쥐 사장님께 선물 전하기',true],['갈색 토끼에게 돌아가 알려 주기',false]]}}
  if(t==='냥그네에게 떡국'){const hv=I('nyg_tteok')>0;return {to:hv?to(272,978,'🐱 냥그네'):pt('tteok','🍲 떡국 만들기 포탈'),steps:[['떡국 만들기 포탈에서 뜨끈한 떡국 받기',hv],['냥그네에게 건네주기',false]],tip:hv?'':'한 번에 안 나오면 다시 해 봐요. 3번째엔 꼭 나와요.'}}
  if(t==='뱀의 어망'){const a=I('snk_thread')>0,b=I('snk_wood')>0,c=I('snk_needle')>0;return {to:!a?pt('lamp','🏮 풍등 만들기 포탈'):!b?pt('yut','🎲 윷놀이 포탈'):!c?PIG:to(80,816,'🐍 뱀'),steps:[['풍등 만들기 포탈 → 🧵 실',a],['윷놀이 포탈 → 🪵 나무',b],['돼지 사장님께 빌리기 → 🪡 바늘',c],['뱀에게 재료 가져가기',false]],tip:'포탈 재료는 한 번에 안 나오면 다시! 3번째엔 꼭 나와요.'}}
  /* 소원 할매 심부름: wish_quest.js가 정한 목적지(__wqMapT) */
  const T=(window.__wqWhere&&window.__wqWhere())||window.__wqMapT,wn=T?String(T.w).replace(/^\S+\s/,''):'';return {to:T?to(T.x,T.y,T.w):null,steps:[[q.s||t,false]].concat(T&&!/곳$/.test(wn)?[[wn+'에게 말 걸기',false]]:[])};
 };
 /* 바로 가기: 목적지 앞 빈 땅으로 순간 이동(포탈 위는 피함) */
 window.__qGo=function(T){if(!T||window.__tour||window.__introOn)return;const bad=(X,Y)=>wHit(X,Y)||(typeof PORTALS!=='undefined'&&PORTALS.some(q=>Math.hypot(q[0]-X,q[1]-Y)<44));let x=T.x,y=T.y+34,ok=!bad(x,y);
  for(let r=10;r<170&&!ok;r+=6)for(const a of [1.57,0,3.14,.8,2.36,-1.57,-.8,-2.36]){const X=T.x+Math.cos(a)*r,Y=T.y+Math.sin(a)*r;if(!bad(X,Y)){x=X;y=Y;ok=1;break}}
  p.x=x;p.y=y;window.__navT=null;window.__mvT=null;if(window.__cam)window.__tpSnap=1;try{chime&&chime()}catch(_){}toast(T.who.replace(/^\S+\s/,'')+' 앞으로\n이동했어요.')};
 /* 내 심부름 창: 펼침 칸 그리기·누르기 (줄 모양은 dangsan/apply.py가 바꿈) */
 if(!document.getElementById('mqdCss')){const c=document.createElement('style');c.id='mqdCss';c.textContent='.mq-r{cursor:pointer}.mq-r .mqc{font-style:normal;color:#b08a5a;font-size:.85em;margin-left:.5em;flex:none}.mq-r .mqc{font-size:1.3em!important;color:#c0a070!important}.mqhint{margin:0 0 .45em;color:#8a6a4e;font-size:.85em;text-align:center;font-weight:600}.mqd{width:100%;max-width:26em;text-align:left;font:600 15px/1.35 SnowText,"Noto Sans KR",sans-serif;color:#4a2f20}.mqd .bx{background:#fff3d6;border:2px solid #e6cf9c;border-radius:12px;padding:.55em .85em .6em}.mqd .w{border-bottom:1.5px dashed #e6cf9c;padding:0 0 .45em;margin-bottom:.45em;color:#c0503c;font-weight:800;font-size:1.12em;line-height:1.35}.mqd .w small{display:block;font-size:.68em;color:#8a6a4e;font-weight:700}.mqd .w span{color:#4a2f20;font-size:.9em}.pp.mqd{margin-left:auto!important;margin-right:auto!important;align-items:stretch!important;justify-content:flex-start!important}.mqd>*{align-self:stretch;text-align:left}.mqd .gb{text-align:center}.mqd .hd{font-weight:800;color:#8a5a3a;font-size:.9em;margin:0 0 .15em}.mqd .s{padding:.12em 0}.mqd .s{display:flex;gap:.45em;color:#8a7a68}.mqd .s b{flex:none;width:1.4em;height:1.4em;line-height:1.4em;border-radius:50%;background:#fbe9c4;text-align:center;font-size:.85em}.mqd .s.now b{background:#ffd36b}.mqd .s.ok b{background:#d9ead0;color:#5a8a4a}.mqd .s.now{color:#4a2f20;font-weight:800}.mqd .s.ok{color:#a89a88;text-decoration:line-through}.mqd .tip{color:#8a6a4e;font-size:.9em;margin-top:.35em}.mqd .gb button{padding:.45em 1.15em!important;height:auto!important;width:auto!important;min-width:0!important;line-height:1.25!important;white-space:nowrap!important;font-size:15px!important;display:inline-flex!important;align-items:center;gap:.3em;box-sizing:border-box!important;margin:0!important}.mqd .gb{display:flex;gap:.6em;justify-content:center;flex-wrap:wrap;margin-top:.6em}.mqbk{font:700 1em SnowText,"Noto Sans KR",sans-serif;background:#fff8e6;color:#8a5a3a;border:2px solid #d9b873;border-radius:999px;padding:.3em 1em;box-shadow:0 3px 0 #b08a5a;cursor:pointer}.mqgo{font:700 1em SnowText,"Noto Sans KR",sans-serif;background:#ffe9a8;color:#8a3a1a;border:2px solid #c88a4a;border-radius:999px;padding:.3em 1.1em;box-shadow:0 3px 0 #8a5a30;cursor:pointer}';document.head.appendChild(c)}
 /* 심부름 안내 창: 어디로(구역·누구)·할 일 단계·바로 가기 */
 window.__qDetail=function(q){const P=window.__ppOpen;if(!P||!q)return;let g=null;try{g=window.__qGuide(q)}catch(e){}if(!g)return;const k0=g.steps.findIndex(x=>!x[1]),T=g.to;
  const h=`<div class="ppw"><div class="pp mqd sh-fit"><div class="bx">`+(T?`<div class="w"><small>여기로 가요</small>📍 ${window.__qZone(T)}<br><span>${T.who}</span></div>`:'')+`<div class="hd">할 일</div>`+g.steps.map((x,k)=>`<div class="s${x[1]?' ok':k===k0?' now':''}"><b>${x[1]?'✔':k===k0?'▶':(k+1)}</b><span>${x[0]}</span></div>`).join('')+(g.tip?`<div class="tip">💡 ${g.tip}</div>`:'')+`</div>`
   +`<div class="gb">`+(T&&!window.__tour?`<button type="button" class="mqgo" id="mqGo">🚩 바로 가기</button>`:'')+`<button type="button" class="mqbk" id="mqBk">← 내 심부름</button></div></div></div>`;
  const w=P(q.t,h);if(!w)return;const go=document.getElementById('mqGo'),bk=document.getElementById('mqBk');
  if(go)go.onclick=()=>{try{SnowHelp.close()}catch(_){}setTimeout(()=>window.__qGo(T),120)};
  if(bk)bk.onclick=()=>{try{SnowHelp.close()}catch(_){}setTimeout(()=>window.myQuestUI&&window.myQuestUI(),180)}};
 window.__mqBind=function(L){document.querySelectorAll('.mq-r[data-r]').forEach(r=>r.onclick=()=>{const q=L[+r.dataset.r];try{SnowHelp.close()}catch(_){}setTimeout(()=>window.__qDetail(q),180)})};
})();

// ---- 심부름 목록 패널(PC) / 하단 심부름 버튼(모바일)
(function(){
 const css=document.createElement('style');css.textContent='#qtrk{position:fixed;left:8px;z-index:30;width:clamp(230px,19.5vw,345px);background:rgba(255,250,240,.93);border:2px solid #e6d3b0;border-radius:12px;padding:10px 14px 12px;font:700 clamp(13px,1.03vw,17px) "SnowText","Noto Sans KR",system-ui,sans-serif;color:#4a2f20;box-shadow:0 2px 0 rgba(120,80,40,.15);cursor:pointer;line-height:1.3}#qtrk h6{margin:0 0 8px;font-size:1.1em;color:#c0503c;display:flex;justify-content:space-between;align-items:center;gap:8px}#qtrk .qall{font-size:.78em;color:#8a6a4e;background:#f6e4c0;border:1px solid #d9b873;border-radius:999px;padding:1px 8px;white-space:nowrap}#qtrk.qm{width:min(44vw,180px);padding:5px 8px 6px;font-size:11px;border-radius:9px;background:rgba(255,250,240,.88)}#qtrk.qm h6{margin:0 0 3px;font-size:1.05em}#qtrk.qm .qr{padding:2px 0;gap:5px}#qtrk.qm .qr span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}#qtrk.qm .qall{font-size:.85em;padding:0 6px}#qtrk .qr{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px dashed #e6d3b0}#qtrk .qr.dn{color:#9a8a78;text-decoration:line-through}#qtrk .qr.rd{color:#c0503c}#qtrk .qr span:last-child{white-space:nowrap}#qtrk .qx{flex:none;width:1.6em;height:1.6em;margin:-2px -4px 0 0;padding:0;border:1px solid #d9b873;border-radius:50%;background:#f6e4c0;color:#8a5a3a;font:800 .8em/1 system-ui,sans-serif;cursor:pointer}#qtrk .qft{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;font-size:.85em;color:#8a6a4e}#qtrk.qc{width:auto;cursor:pointer}#qtrk.qc h6{margin:0}#qtrk .qop{font-size:.78em;color:#8a6a4e;margin-left:6px}#qtrk.qm .qft{margin-top:3px}';
 document.head.appendChild(css);
 const tr=document.createElement('div');tr.id='qtrk';document.body.appendChild(tr);
 const bq=document.createElement('button');bq.className='tb';bq.id='bQuest';bq.type='button';bq.innerHTML='<b style="font-size:22px;line-height:1">📜</b><span>심부름</span>';
 const st0=document.getElementById('bSet');if(st0&&st0.parentNode)st0.parentNode.insertBefore(bq,st0);
 /* 전체보기: 게시판 대신 '내가 받은 심부름' 목록. 맨 아래에 게시판 가기 버튼 */
 window.myQuestUI=function(op){const P=window.__ppOpen;if(typeof op!=='number')op=0;if(!P)return window.questBoard&&window.questBoard();
  const L=window.__qlist().concat(npcQ());
  const row=q=>{const dn=q.cl,rd=!dn&&q.n>=q.need,st=q.s||(dn?'완료':rd?'받기!':q.n+'/'+q.need);return `<div style="display:flex;justify-content:space-between;gap:.8em;padding:.7em .2em;border-top:1px dashed #e6d3b0;${dn?'color:#9a8a78;text-decoration:line-through':''}"><b style="font-weight:700;color:${rd?'#c0503c':'#4a2f20'}">${q.t}</b><span style="white-space:nowrap;color:${rd?'#c0503c':'#8a5a3a'};font-weight:700">${st}</span></div>`};
  const h=`<div class="ppw"><div class="pp" style="width:100%;max-width:30em;text-align:left;font:700 15px/1.4 'SnowText','Noto Sans KR',sans-serif">${L.length?L.map(row).join(''):'<p style="margin:.6em 0;color:#8a6a4e">아직 받은 심부름이 없어요.<br>게시판이나 느낌표 친구에게 받아 보세요!</p>'}<div style="text-align:center;margin-top:1em"><button type="button" id="mqBoard" style="font:700 14px 'SnowText','Noto Sans KR',sans-serif;background:#fff8e6;color:#8a3a1a;border:2px solid #c88a4a;border-radius:999px;padding:.5em 1.2em;box-shadow:0 3px 0 #8a5a30;cursor:pointer">📋 심부름 게시판 보기</button></div></div></div>`;
  const g=P('내 심부름',h);if(!g)return;try{window.__mqBind&&window.__mqBind(L)}catch(_){}const bt=document.getElementById('mqBoard');if(bt)bt.onclick=()=>{try{SnowHelp.close()}catch(_){}setTimeout(()=>window.questBoard&&window.questBoard(),200)}};
 const open=i=>window.myQuestUI(i);tr.onclick=e=>{if(e.target.closest('.qx')){e.stopPropagation();LS('sv_qcol',1);last='';upd();return}if(LS('sv_qcol')===1){LS('sv_qcol',0);last='';upd();return}const qr=e.target.closest('.qr[data-i]');if(qr&&window.__qDetail){const L0=window.__qlist().concat(npcQ()),q=L0[+qr.dataset.i];if(q&&!q.cl)return window.__qDetail(q)}open()};bq.onclick=()=>open(0);
 /* NPC 일회성 심부름: 수락했고 아직 안 끝난 것만 */
 const npcQ=()=>{const a=[],G=k=>LS(k),oil=(inv&&inv.sesame_oil)||0;try{
  if(G('sv_qacc')&&G('sv_qsd')!==window.__svDay()){const _nd=((window.__SXG||[])[LS('sv_qst')||0]||{need:3}).need,k=Math.min(flakes,_nd);a.push({t:'⛄ 눈사람 지키기',n:k,need:_nd,s:k>=_nd?'눈송이 주기!':'눈송이 '+k+'/'+_nd})}
  if(G('sv_mka')&&!G('sv_mk'))a.push({t:'원숭이 가면 벗기기',n:oil?1:0,need:1,s:oil?'전해 주기!':'참기름 필요'});
  if(G('sv_tgacc')&&!G('sv_oil')&&!oil&&!G('sv_mk'))a.push({t:'호랑이 도와주기',n:0,need:1,s:'전 게임 한 판'});
  const k=Object.assign({a:0,m:0,p:0,d:0},G('sv_kq')||{});if(k.a&&!k.d)a.push({t:'엄마를 기쁘게',n:(k.m?1:0)+(k.p?1:0),need:2});
  const lv=G('sv_lv')||0;if(lv>=1&&lv<=6)a.push({t:'쥐에게 선물하기',n:lv%2?0:1,need:1,s:lv%2?'선물 전하기':'토끼에게 가기'});
  if(G('sv_nyg')===1){const hv=inv&&inv.nyg_tteok;a.push({t:'냥그네에게 떡국',n:hv?1:0,need:1,s:hv?'냥그네에게 가기':'떡국 만들기'})}
  try{if(window.__wqQ)a.push(...window.__wqQ())}catch(e){}
  if(G('sv_snk')===1){const sn=['snk_thread','snk_wood','snk_needle'].filter(k=>inv&&inv[k]).length;a.push({t:'뱀의 어망',n:sn,need:3,s:sn>=3?'뱀에게 가기':'재료 '+sn+'/3'})}
 }catch(e){}return a};
 let last='';
 /* 휴대폰도 화폐 밑에 작은 심부름 칸을 띄우고, 하단 메뉴의 심부름 버튼은 뺌 */const upd=()=>{if(!window.__qlist)return;const mob=matchMedia('(max-width:899px), (hover:none)').matches;tr.style.display=window.__tour&&mob&&!window.__qhl?'none':'block';bq.style.display='none';tr.classList.toggle('qm',mob);const hd=document.getElementById('hud');if(hd){const r=hd.getBoundingClientRect();tr.style.top=Math.round(r.bottom+8)+'px'}
  const col=LS('sv_qcol')===1;tr.classList.toggle('qc',col);if(col){const h='<h6><span>📜 심부름</span><span class="qop">펼치기 ▾</span></h6>';if(h!==last){last=h;tr.innerHTML=h}return}
  const L0=window.__qlist().concat(npcQ()),MX=3,L=L0.slice(0,MX);const h='<h6><span>📜 심부름</span><button type="button" class="qx" aria-label="심부름 칸 접기">✕</button></h6>'+(L.length?L.map((q,i)=>`<div class="qr ${q.cl?'dn':q.n>=q.need?'rd':''}" data-i="${i}"><span>${q.t}</span><span>${q.s||(q.cl?'완료':q.n>=q.need?'받기!':q.n+'/'+q.need)}</span></div>`).join('')+'':((window.__qmk?window.__qmk().length:0)?'<div class="qr"><span>❗ 느낌표 친구가 기다려요</span><span></span></div>':'<div class="qr" style="opacity:.7"><span>오늘 심부름은 없어요</span><span></span></div>'))+`<div class="qft"><span>${L0.length>MX?'외 '+(L0.length-MX)+'개':''}</span><span class="qall">전체보기 ›</span></div>`;
  if(h!==last){last=h;tr.innerHTML=h}};
 setInterval(upd,800);window.addEventListener('resize',()=>{last='';upd()});setTimeout(upd,600);
})();

})();

// ---- 원숭이·호랑이(튜토리얼 심부름)에 다가가면: 노란 안내 팝업 "캐릭터를 클릭하면 대화창이 열립니다."
(function(){
 const c=document.createElement('style');c.textContent='#nph{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;display:none;max-width:82vw;text-align:center;white-space:pre-line;line-height:1.35;padding:10px 20px;border-radius:18px;background:rgba(255,250,240,.96);border:2px solid #d9b873;color:#4a2f20;font:800 15px/1.35 "Noto Sans KR",system-ui,sans-serif;pointer-events:none}@media (orientation:landscape) and (max-height:520px){#nph{font-size:13px;padding:6px 14px}}';document.head.appendChild(c);
 const el=document.createElement('div');el.id='nph';el.textContent='캐릭터를 클릭하면\n대화창이 열립니다.';document.body.appendChild(el);
 const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 /* 원숭이·호랑이 각각 처음 대화를 열 때까지만 보여 줌 */setInterval(()=>{const n=window.__nearT&&window.__nearT(),T=!!n&&(n.id==='mk'||n.id==='tgr');const on=T&&!L('sv_nph_'+n.id)&&!L('sv_mk')&&window.__rdy&&!window.__tour&&!window.__talk&&!(window.SnowHelp&&SnowHelp.isOpen)&&!document.querySelector('#rwp.on')&&!document.querySelector('#toast.on');el.style.display=on?'block':'none'},250);
})();

// ---- 이동 안내(상단 방향키)
(function(){
 const css=document.createElement('style');css.textContent='#mvh{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;display:none;background:rgba(255,250,240,.96);border:2px solid #d9b873;border-radius:18px;padding:10px 20px;font:800 15px "Noto Sans KR",system-ui,sans-serif;color:#4a2f20;pointer-events:none;text-align:center;line-height:1.35;white-space:nowrap}#mvh small{display:block;font-size:12px;color:#8a6a4a}#mvh i{font-style:normal;font-size:20px;letter-spacing:4px;color:#d9b873;display:block;animation:mvb .8s infinite alternate}@keyframes mvb{to{transform:translateY(-3px)}}@media (orientation:landscape) and (max-height:520px){#mvh{font-size:13px;padding:6px 14px}#mvh i{font-size:14px;letter-spacing:3px}}';document.head.appendChild(css);
 const el=document.createElement('div');el.id='mvh';document.body.appendChild(el);let force=null;
 window.__mvhint=t=>{force=t};
 const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 setInterval(()=>{let t=force;if(!t&&window.__rdy&&!window.__tour&&!window.__talk&&!(window.SnowHelp&&SnowHelp.isOpen)){if(L('sv_mk')&&!L('sv_tgrw'))t='기니 훈장님';else if(L('sv_oil')&&!L('sv_mk'))t='원숭이';else if(L('sv_tgacc')&&!L('sv_oil')&&!L('sv_mk'))t='반짝이는 포탈';else if(!L('sv_mkh'))t='곤경에 처한 친구';else if(L('sv_mka')&&!L('sv_tgacc')&&!L('sv_mk'))t='전 부치는 집의 호랑이'}
  {const bb=document.getElementById('tgbub'),mp=document.getElementById('bMap');if(bb&&mp){const on=window.__rdy&&!window.__tour&&!window.__talk&&!(window.SnowHelp&&SnowHelp.isOpen)&&L('sv_mka')&&!L('sv_tgacc')&&!L('sv_mk');if(on&&mp.getBoundingClientRect().width>0){const rc=mp.getBoundingClientRect();bb.style.display='block';bb.style.left=Math.min(innerWidth-90,Math.max(90,rc.left+rc.width/2))+'px';bb.style.top=(rc.top-(bb.offsetHeight||40)-22)+'px'}else bb.style.display='none'}}
  if(t&&t===force){el.innerHTML=t+'<i>⬆ ⬅ ⬇ ➡</i>';el.style.display='block'}else el.style.display='none'},400);
})();

// ---- 획득 팝업 / 길 안내 화살표
(function(){
 const css=document.createElement('style');css.textContent='#rwp{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.6);z-index:80;opacity:0;pointer-events:none;background:rgba(255,250,240,.97);border:4px solid #e0a830;border-radius:18px;padding:14px 26px;text-align:center;font:700 18px SnowText,Noto Sans KR,sans-serif;color:#4a2f20;max-width:92vw;box-sizing:border-box;white-space:nowrap;box-shadow:0 6px 0 rgba(120,80,20,.25),0 0 30px 8px rgba(255,216,74,.7);transition:opacity .25s,transform .25s}#rwp.on{opacity:1;transform:translate(-50%,-50%) scale(1)}#rwp small{display:block;font-size:13px;color:#c0503c;margin-bottom:4px}#rwp div{margin:3px 0;white-space:nowrap}';document.head.appendChild(css);
 const el=document.createElement('div');el.id='rwp';document.body.appendChild(el);let tm=0;
 window.__rwPop=ls=>{el.innerHTML='<small>획득!</small>'+ls.map(t=>'<div>'+t+'</div>').join('');/* 한 줄에 안 들어가면 글씨를 조금씩 줄임(줄바꿈 없이) */el.style.fontSize='';el.style.padding='';for(let f=18;f>=12&&el.scrollWidth>el.clientWidth+1;f--){el.style.fontSize=f+'px';el.style.padding='14px '+Math.max(12,f)+'px'}el.classList.add('on');try{chime()}catch(e){}clearTimeout(tm);tm=setTimeout(()=>el.classList.remove('on'),2200)};
 const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 /* 튜토리얼이 끝난 뒤 길 안내 화살표는 띄우지 않음(요청) */window.__guideT=()=>{const N=window.__navT;if(N){if(window.__tour){window.__navT=null;return null}if(Math.hypot(N.x-p.x,N.y-p.y)<56){window.__navT=null;toast('🚩 '+N.n+'에 도착했어요!');return null}return {x:N.x,y:N.y}}return null;if(window.__tour||window.__talk||!window.__rdy)return null;
  if(L('sv_mka')&&!L('sv_tgacc')&&!L('sv_mk'))return {x:296,y:570};
  if(L('sv_tgacc')&&!L('sv_oil')&&!L('sv_mk'))return {x:246,y:608};
  if(L('sv_oil')&&!L('sv_mk'))return {x:mkx(),y:562};
  if(L('sv_mk')&&!L('sv_tgrw'))return {x:__tg.x,y:__tg.y};
  return null};
})();

// ================= 새 이야기 심부름: 양 엄마 연 공방 / 갈색 토끼 러브라인 / 뱀 어망 =================
(function(){
 const CAT=window.__CAT,SHOPD=window.__SHOPD,ppOpen=window.__ppOpen;
 const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
 const ico=fn=>{const c=document.createElement('canvas');c.width=c.height=24;const q=c.getContext('2d');q.imageSmoothingEnabled=false;fn(q);return c.toDataURL()};
 const ICN={
  cheese:ico(q=>{q.fillStyle='#b8860b';q.beginPath();q.moveTo(2,17);q.lineTo(22,17);q.lineTo(22,9);q.lineTo(2,17);q.fill();q.fillStyle='#f5c842';q.beginPath();q.moveTo(4,16);q.lineTo(20,16);q.lineTo(20,11);q.lineTo(4,16);q.fill();q.fillStyle='#d9a21c';q.fillRect(2,17,20,3);q.fillStyle='#f5c842';q.fillRect(3,17,18,2);q.fillStyle='#e0a820';q.fillRect(8,17,3,2);q.fillRect(15,18,2,1);q.fillRect(15,13,2,2)}),
  marble:ico(q=>{q.fillStyle='#2a6ab0';q.beginPath();q.arc(12,12,9,0,7);q.fill();q.fillStyle='#4aa3ff';q.beginPath();q.arc(12,12,7.5,0,7);q.fill();q.fillStyle='#8ccaff';q.beginPath();q.arc(10,10,4,0,7);q.fill();q.fillStyle='#fff';q.fillRect(8,7,3,3);q.fillStyle='#7ee6c9';q.fillRect(14,14,3,2)}),
  pin:ico(q=>{q.fillStyle='#8a6a3a';q.fillRect(4,16,13,2);q.fillStyle='#c8a060';q.fillRect(4,16,13,1);q.fillStyle='#7a1a2a';[[13,8],[18,8],[15,4],[11,12],[19,13]].forEach(([x,y])=>{q.beginPath();q.arc(x,y,3.4,0,7);q.fill()});q.fillStyle='#e2485a';[[13,8],[18,8],[15,4],[11,12],[19,13]].forEach(([x,y])=>{q.beginPath();q.arc(x,y,2.6,0,7);q.fill()});q.fillStyle='#ff9aa8';q.fillRect(12,6,2,2);q.fillStyle='#ffe066';q.beginPath();q.arc(15,9,2,0,7);q.fill()}),
  heartcake:ico(q=>{/* 하트떡: 분홍 하트 모양 떡 */q.fillStyle='#b8485e';q.beginPath();q.moveTo(12,21);q.bezierCurveTo(2,14,1,8,5,5);q.bezierCurveTo(8,3,11,4,12,7);q.bezierCurveTo(13,4,16,3,19,5);q.bezierCurveTo(23,8,22,14,12,21);q.fill();q.fillStyle='#f48aa0';q.beginPath();q.moveTo(12,19.5);q.bezierCurveTo(3.5,13.5,3,8.5,6,6.2);q.bezierCurveTo(8.5,4.6,11,5.6,12,8.6);q.bezierCurveTo(13,5.6,15.5,4.6,18,6.2);q.bezierCurveTo(21,8.5,20.5,13.5,12,19.5);q.fill();q.fillStyle='#ffc4d0';q.fillRect(7,8,3,2);q.fillRect(8,10,1,1);q.fillStyle='#fff3c4';q.fillRect(11,12,2,2);q.fillStyle='#e0607a';q.fillRect(14,14,1,1);q.fillRect(9,14,1,1)}),
  ribbon:ico(q=>{/* 복주머니 */q.fillStyle='#7a1f2a';q.fillRect(9,4,6,3);q.fillStyle='#f5d049';q.fillRect(8,7,8,2);q.fillStyle='#8a1f2f';q.beginPath();q.moveTo(7,9);q.lineTo(17,9);q.quadraticCurveTo(22,14,19,20);q.lineTo(5,20);q.quadraticCurveTo(2,14,7,9);q.fill();q.fillStyle='#c8344a';q.beginPath();q.moveTo(8,10);q.lineTo(16,10);q.quadraticCurveTo(20,14,18,19);q.lineTo(6,19);q.quadraticCurveTo(4,14,8,10);q.fill();q.fillStyle='#f5d049';q.beginPath();q.arc(12,15,3,0,7);q.fill();q.fillStyle='#8a1f2f';q.fillRect(11,13,2,4);q.fillRect(10,14,4,1)})};
 [['gift_cheese','치즈 한 조각','고소한 치즈. 쥐가 아주 좋아하는 간식이에요.','cheese',40,'간식'],['gift_marble','매화 머리핀','붉은 매화 한 송이를 단 고운 머리핀이에요.','pin',70,'쥐'],['gift_ribbon','복주머니','복(福) 자를 곱게 수놓은 복주머니예요.','ribbon',80,'돼지'],['gift_heartcake','하트떡','갈색 토끼가 마음을 담아 직접 빚은 하트 모양 떡이에요.','heartcake',0,'']].forEach(g=>{
  CAT.push({id:g[0],nm:g[1],d:g[2],cat:'deco',icon:ICN[g[3]],price:g[4]});if(SHOPD[g[5]])SHOPD[g[5]].items.push(g[0])});
 const give=(o,lines)=>{if(o.c)setCoins(coins+o.c);if(o.p)window.setPouch(pouch+o.p);if(o.f){flakes+=o.f;LS('sv_fl',flakes)}hudUp();chime();if(window.__rwPop)window.__rwPop(lines)};
 const lose=id=>{inv[id]--;if(inv[id]<=0)delete inv[id];LS('sv_inv',inv)};
 const has=id=>(inv[id]||0)>0;
 const tq=t=>{if(window.toast)try{toast(t)}catch(e){}};
 const bye=t=>({t,go:()=>null});

 // ---------- 1. 양 엄마 연 공방 ----------
 const KQ=()=>Object.assign({a:0,m:0,p:0,d:0},L('sv_kq')||{});
 const kqSet=o=>LS('sv_kq',Object.assign(KQ(),o));
 window.kqHook=k=>{const q=KQ();if(!q.a||q.d)return;if(k==='m'&&!q.m){kqSet({m:1});tq('연을 만들었어요! 🪁')}if(k==='p'&&!q.p){kqSet({p:1});tq('연날리기를 했어요! 🪁')}};
 window.kqUI=function(){
  const q=KQ(),ok=q.m&&q.p;
  const root=()=>{
   if(q.d)return {say:['덕분에 엄마 공방에 손님이 엄청 늘었어!','엄마가 요즘 웃음이 떠나질 않아~ 정말 고마워!'],ch:[bye('다행이다!')]};
   if(q.a&&ok)return {say:['우와, 연도 만들고 연날리기도 했구나!','엄마가 \"요즘 연 날리는 아이가 많아졌네~\" 하고 기뻐하셨어!'],ch:[{t:'🎁 보상 받기',go:()=>{kqSet({d:1});give({c:300},['🪙 엽전 300냥']);return {say:['고마워! 이건 엄마랑 나의 마음이야.','앞으로도 공방에 자주 놀러 와 줘~']}}}]};
   if(q.a)return {say:['엄마 기쁘게 해 주는 거, 잊지 않았지?','연 만들기 '+(q.m?'✔':'✖')+' / 연날리기 '+(q.p?'✔':'✖')],ch:[{t:'열심히 해 볼게!',go:()=>null},{t:'어떻게 하면 돼?',go:()=>({say:['공방에서 연을 만들어 저장하고,','연날리기 포탈에서 한 번 놀아 봐 주면 돼!'],ch:[bye('알았어!')]})}]};
   return {say:['우리 엄마가 연 만들기 공방을 열었는데... 장사가 잘 안 돼서 속상해하셔.','혹시 엄마 기쁘게 해 줄 수 있어?','공방에서 연을 만들어 보고, 연날리기도 이용해 주면 엄마가 분명 좋아할 거야!'],ch:[{t:'좋아, 도와줄게!',go:()=>{kqSet({a:1});tq('심부름 수락: 엄마를 기쁘게 해 줘');return {say:['고마워!!! 공방에서 연을 만들고,','연날리기도 꼭 해 줘~ 기다릴게!'],ch:[bye('다녀올게!')]}}},{t:'지금은 바빠서...',go:()=>({say:'그래... 마음 바뀌면 다시 와 줘.',ch:[bye('응, 나중에!')]})}]}};
  npcTalk({name:'아기 양',port:'sheep',start:()=>root()})};
 // 연 공방 (엄마): 좌 '만들어진 연 보기' / 우 '연 만들기'
 const PAL=['#fffaf0','#1f1a2e','#d9453f','#ef8a3c','#f5d049','#6dbb59','#2f9e8f','#3b7ddd','#5b4bc4','#c75fb5','#f4a6bd','#8a5a3b','#b0b0b8','#6b6b78','#ffd9a8','#a0e0f0'];
 /* 만들어진 연 보기: 마을 사람들의 연 예시 8개(4×2). 예시라서 날릴 수는 없고, [따라 만들기]로 공방에 그대로 옮겨 그릴 수 있다 */
 const KM=(x,y)=>!(x<1||x>14||y<1||y>18);
 const KP=[['양 사장님',(x,y)=>x===1||x===14||y===1||y===18?1:(y<10?2:7)],['아기 양',(x,y)=>[2,3,4,5,7,8][Math.floor((y-1)/3)%6]],['쥐 사장님',(x,y)=>((x>>1)+(y>>1))%2?4:5],['호랑이 사장님',(x,y)=>(x+y)%4<2?3:1],['소 아저씨',(x,y)=>x===1||x===14||y===1||y===18?2:(Math.abs(x-7.5)+Math.abs(y-9.5)<6?4:0)],['돼지 사장님',(x,y)=>(x+y)%3?10:0],['용 사장님',(x,y)=>x<8?6:15],['훈장님',(x,y)=>y%4<2?12:13]];
 const kpx=f=>{const a=new Array(320).fill(-1);for(let y=0;y<20;y++)for(let x=0;x<16;x++)if(KM(x,y))a[y*16+x]=f(x,y);return a};
 const kdraw=(c,px)=>{const g2=c.getContext('2d');g2.clearRect(0,0,c.width,c.height);if(px&&px.d){const sx=c.width/px.w,sy=c.height/px.h;for(let i=0;i<px.d.length;i++){g2.fillStyle=px.pal[parseInt(px.d[i],36)+(/[A-Z]/.test(px.d[i])?26:0)]||'#000';g2.fillRect((i%px.w)*sx,Math.floor(i/px.w)*sy,Math.ceil(sx),Math.ceil(sy))}return}const s=c.width/16;px.forEach((v,i)=>{if(v>=0){g2.fillStyle=PAL[v]||'#000';g2.fillRect((i%16)*s,Math.floor(i/16)*s,s,s)}})};
 /* 따라 만들기: 큰 연 그림(28×36 등)도 공방 칸(16×20)·공방 색으로 줄여 옮김 */const k32=p=>{if(Array.isArray(p))return p.slice();const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),P=PAL.map(hx),o=[];for(let y=0;y<20;y++)for(let x=0;x<16;x++){const ch=p.d[Math.floor((y+.5)*p.h/20)*p.w+Math.floor((x+.5)*p.w/16)];const v=ch&&ch!=='.'?parseInt(ch,36)+(/[A-Z]/.test(ch)?26:0):-1;const c=v>=0?p.pal[v]:null;if(!c||!/^#[0-9a-f]{6}$/i.test(c)){o.push(-1);continue}const q=hx(c);let bi=0,bd=1e9;P.forEach((t,i)=>{const d=(t[0]-q[0])**2+(t[1]-q[1])**2+(t[2]-q[2])**2;if(d<bd){bd=d;bi=i}});o.push(bi)}return o};
 const kok=p=>Array.isArray(p)&&p.length===320&&p.some(v=>v>=0);
 const SEEDK=()=>(window.__KITE_SEED||[]).map(([n,w,h,pal,d])=>({name:n,user:!/사장님|아저씨|훈장님|아기 양/.test(n),px:{w,h,pal,d}}));
 const viewKites=async()=>{if(!ppOpen('연 구경하기','<div class="ppw"><div class="pp"></div></div>'))return;
  /* 왼쪽: 하늘에 뜬 큰 연(꼬리·실) / 오른쪽: 액자 3×3. 새 연은 실시간으로 맨 앞에 붙음 */
  const nm0=typeof NICK!=='undefined'?NICK:'나';const api=window.SV_KITE_API;
  const MINE=(api&&api.mine?api.mine():[]).filter(k=>kok(k.px));const last=L('sv_kite');
  let U=[],K=[],sel=0,pg=0,fresh={};const PER=9;const SEED=SEEDK();
  const rebuild=()=>{const me=MINE.length?MINE.map(k=>({name:nm0,px:k.px,me:1,id:k.id})):(kok(last)?[{name:nm0,px:last,me:1}]:[]);
   const ids=new Set(me.map(k=>k.id).filter(Boolean));const NPC=SEED.length?SEED.filter(k=>!k.user):KP.map(([n,f])=>({name:n,px:kpx(f)}));/* 연 구경하기: 마을 예시 연 8개 + 내 연 1개만(다른 사람 연은 안 보임), 한 화면 9칸 */K=NPC.slice(0,8).concat(me.slice(0,1))};
  const CSS=`<style>.sh-back.sh-web .ppw:has(.kg){zoom:1!important}.kg{display:flex;gap:1.6em;align-items:stretch;justify-content:center;flex-wrap:wrap;width:100%}
.kg-sky{position:relative;width:13em;min-height:19em;border-radius:1em;background:linear-gradient(#8fd0ee,#cdeefa 70%,#fff6e4);border:3px solid #8a5a3b;box-shadow:inset 0 -.4em 0 rgba(255,255,255,.5),0 .25em 0 #c9a56e;overflow:hidden;display:flex;flex-direction:column;align-items:center}
.kg-sky:before,.kg-sky:after{content:'';position:absolute;background:#fff;border-radius:99px;opacity:.85}.kg-sky:before{width:3.4em;height:1em;top:1.2em;left:.7em;box-shadow:1.2em -.45em 0 -.1em #fff}.kg-sky:after{width:2.8em;height:.85em;top:3.2em;right:.6em;box-shadow:-1em -.4em 0 -.1em #fff}
.kg-fly{position:relative;margin-top:2.2em;animation:kgf 3.2s ease-in-out infinite;transform-origin:50% 0}@keyframes kgf{0%,100%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-.3em)}}
.kg-fly canvas{display:block;width:7.6em;height:9.5em;image-rendering:pixelated;filter:drop-shadow(0 .2em 0 rgba(60,30,20,.25))}
.kg-tail{display:flex;flex-direction:column;align-items:center;margin-top:-.1em}.kg-tail i{width:.5em;height:.5em;border-radius:.1em;margin-top:.15em}.kg-tail i:nth-child(odd){background:#d9453f;margin-left:-.5em}.kg-tail i:nth-child(even){background:#f5d049;margin-left:.5em}
.kg-sky svg{position:absolute;left:0;bottom:0;width:100%;height:100%;pointer-events:none}
.kg-tag{position:absolute;left:50%;bottom:.7em;transform:translateX(-50%);background:#fffaf0;border:2px solid #8a5a3b;border-radius:.6em;padding:.2em .9em;white-space:nowrap;text-align:center;box-shadow:0 .15em 0 #c9a56e}
.kg-tag b{display:block;color:#c0503c;font-size:1em}.kg-tag small{display:block;color:#8a6a4e;font-size:.72em}
.kg-r{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.55em}
.kg-grid{display:grid;grid-template-columns:repeat(3,5.6em);grid-template-rows:repeat(3,7.1em);gap:.55em}
.kg-it{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.25em;background:#fbf1de;border:2px solid #d9b873;border-radius:.7em;padding:.35em .25em .3em;cursor:pointer;font:inherit;color:#4a2f20;position:relative;min-width:0;box-shadow:0 .15em 0 #e6d3b0;transition:transform .12s}
.kg-it:hover{transform:translateY(-2px)}.kg-it.on{border-color:#c0503c;background:#fff4ec;box-shadow:0 0 0 2px #f3c9bf,0 .15em 0 #c0503c}.kg-it.emp{visibility:hidden}
.kg-it canvas{width:3.6em;height:4.5em;image-rendering:pixelated;border-radius:.35em;background:linear-gradient(#bfe6f6,#e9f7fc);padding:.15em;box-sizing:content-box}
.kg-it span{font-size:.72em;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kg-it.me span{color:#c0503c;font-weight:700}
.kg-it em{position:absolute;top:-.55em;right:-.45em;font-style:normal;font-size:.62em;background:#c0503c;color:#fff;border-radius:99px;padding:.05em .45em}
.ppw:has(.kg) .pp-bt .pp-b{font-family:'SVTitle','SnowText','Noto Sans KR',sans-serif!important;font-weight:400!important;letter-spacing:.02em}.kg-pg{display:none!important}.kg-pg{display:flex;align-items:center;gap:.7em}.kg-pg button{width:2em;height:2em;border-radius:50%;border:2px solid #d9b873;background:#fbf1de;color:#8a4a34;cursor:pointer;font:inherit}.kg-pg button:disabled{opacity:.35;cursor:default}.kg-pg span{font-size:.85em;color:#7a5a40;min-width:3em;text-align:center}</style>`;
  const paint=()=>{const g=document.querySelector('.sh-guide');if(!g)return;const np=Math.max(1,Math.ceil(K.length/PER));pg=Math.min(pg,np-1);
   g.innerHTML=CSS+`<div class="ppw"><div class="pp sh-nopg sh-fit"><div class="kg"><div class="kg-sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 52 Q60 75 92 104" stroke="#fffaf0" stroke-width=".8" fill="none"/></svg><div class="kg-fly"><canvas id="kvc" width="168" height="216"></canvas><div class="kg-tail"><i></i><i></i><i></i><i></i><i></i></div></div><div class="kg-tag"><b id="kgn"></b><small>마을 연 ${K.length}개</small></div></div>
   <div class="kg-r"><div class="kg-grid">${Array.from({length:PER},(_,j)=>{const i=pg*PER+j,k=K[i];return k?`<button type="button" class="kg-it ${k.me?'me':''} ${i===sel?'on':''}" data-i="${i}"><canvas width="56" height="72"></canvas><span>${String(k.name).replace(/[<>&"]/g,'')}</span>${k.id&&fresh[k.id]?'<em>새 연</em>':''}</button>`:'<div class="kg-it emp"></div>'}).join('')}</div>
   <div class="kg-pg"><button type="button" id="kgp" ${pg?'':'disabled'} aria-label="앞 쪽">◀</button><span>${pg+1} / ${np}</span><button type="button" id="kgx" ${pg<np-1?'':'disabled'} aria-label="뒤 쪽">▶</button></div></div></div>
   <div class="pp-bt"><button class="pp-b go big" id="kvmk">나만의 연 만들기</button><button class="pp-b go big" id="kvcp">따라 만들기</button><button class="pp-b big" id="kvno">닫기</button></div></div></div>`;
   g.querySelectorAll('.kg-it[data-i]').forEach(b=>{const i=+b.dataset.i;kdraw(b.querySelector('canvas'),K[i].px);b.onclick=()=>{sel=i;show()}});
   const show=()=>{g.querySelectorAll('.kg-it[data-i]').forEach(b=>b.classList.toggle('on',+b.dataset.i===sel));const k=K[sel];if(!k)return;kdraw(document.getElementById('kvc'),k.px);document.getElementById('kgn').textContent=k.name};show();
   document.getElementById('kgp').onclick=()=>{pg--;sel=pg*PER;paint()};document.getElementById('kgx').onclick=()=>{pg++;sel=pg*PER;paint()};
   document.getElementById('kvno').onclick=()=>SnowHelp.close();document.getElementById('kvmk').onclick=()=>{SnowHelp.close();setTimeout(()=>window.kiteDesigner(),120)};document.getElementById('kvcp').onclick=()=>{const k=K[sel];if(!k)return;const q=k32(k.px);SnowHelp.close();setTimeout(()=>window.kiteDesigner({px:q,msg:k.name+'의 연을 따라 그렸어요. 마음대로 고쳐 보세요!'}),120)};
   setTimeout(()=>window.dispatchEvent(new Event('resize')),0)};
  rebuild();paint();
  if(api&&api.list&&api.live&&api.live()){try{const r=await api.list();U=(r||[]).filter(k=>k&&kok(k.px)).map(k=>({id:k.id,name:String(k.name||'익명').slice(0,10),px:k.px}));rebuild();paint()}catch(e){}}
  if(api&&api.subscribe){const off=api.subscribe(k=>{if(!k||!kok(k.px)||K.some(x=>x.id&&x.id===k.id))return;if(document.getElementById('kvc')==null){off&&off();return}
    if(k.mine){MINE.unshift(k)}else U.unshift({id:k.id,name:String(k.name||'익명').slice(0,10),px:k.px});if(k.id)fresh[k.id]=1;const cur=K[sel];rebuild();sel=Math.max(0,K.indexOf(cur));paint()});
   const chk=setInterval(()=>{if(!document.getElementById('kvc')){clearInterval(chk);off&&off()}},1500)}};
 window.__viewKites=viewKites;
 window.kiteShopUI=function(){const q=KQ();
  npcTalk({name:'양 사장님',port:'sheepb',start:{say:q.a&&!q.d?['어머, 우리 아이가 부탁했나 보구나? 고마워요~','어서 와요! 연을 구경하거나 직접 만들어 볼래요?']:'어서 와요~ 연 만들기 공방이에요! 어떤 걸 해 볼래요?',ch:[{t:'🪁 만들어진 연 보기',go:()=>{setTimeout(viewKites,120);return null}},{t:'✏️ 연 만들기',go:()=>{setTimeout(()=>window.kiteDesigner(),120);return null}}]}})};

 // ---------- 2. 갈색 토끼 러브라인 ----------
 const LV=()=>L('sv_lv')||0;const lvSet=n=>LS('sv_lv',n);
 const GIFT=[null,'gift_cheese',null,'sh_black',null,'gift_heartcake'];/* 두 번째 선물: 매화 머리핀 → 고무신(신발 가게). 세 번째: 복주머니 → 엿 → 토끼가 직접 빚은 하트떡(사지 않고 토끼가 줌). 예전에 사 둔 머리핀·군밤·엿·복주머니도 받아 줌 */
 const GN={gift_cheese:'치즈',sh_black:'고무신',gift_heartcake:'하트떡',gift_marble:'매화 머리핀',gunbam:'군밤',f_yeot:'엿',gift_ribbon:'복주머니'};
 const SHOPN={gift_cheese:'간식 가게(연날리기 맵)',sh_black:'신발 가게(상점가)',gift_marble:'장신구 가게(상점가)',gunbam:'간식 가게(연날리기 맵)',f_yeot:'간식 가게나 주막',gift_ribbon:'옷 가게(상점가)'};
 const thought=t=>'💭 '+t;
 window.loveRabbitUI=function(){
  const lv=LV();
  const HEART=()=>{if(!has('gift_heartcake')){inv.gift_heartcake=1;LS('sv_inv',inv);if(window.__rwPop)window.__rwPop(['💗 하트떡'])}};
  const askNext=(pre,n)=>{lvSet(n);const g=GIFT[n];tq('심부름 진행: 쥐에게 선물하기');if(g==='gift_heartcake'){HEART();return {say:[...pre,'밤새 내가 직접 빚은 하트떡이야.\n쥐에게 꼭 전해 줘!','내 이름은 비밀이야... 알았지?'],ch:[bye('알았어!')]}}return {say:[...pre,GN[g]+'을(를) 선물해 보자! '+SHOPN[g]+'에서 살 수 있어.','내 이름은 비밀이야... 알았지?'],ch:[bye('알았어!')]}};
  const root=()=>{
   if(lv===0)return {say:['휴... 어떡하지...','나 상점가에 있는 쥐를 좋아해. 근데 말도 못 걸겠어...','그래서 맨날 상점에 들러서 모자만 샀더니 집에 모자가 넘쳐나고 있어... 곤란해.','내 마음을 전할 수 있는 방법이 있을까?'],ch:[{t:'내가 도와줄게!',go:()=>askNext(['정말?! 고마워!','쥐는 치즈를 좋아한다고 들었어.'],1)},{t:'모자나 좀 그만 사...',go:()=>({say:'아야... 맞는 말이야. 하지만 그래도 용기가 안 나는걸...',ch:[bye('힘내!')]})}]};
   if(lv===5&&!has('gift_heartcake')&&!has('gunbam')&&!has('f_yeot')&&!has('gift_ribbon')){HEART();return {say:['하트떡을 잃어버렸어? 괜찮아,\n하나 더 빚어 왔어!','쥐한테 꼭 전해 줘!'],ch:[bye('알았어!')]}}
   if(lv===5)return {say:['하트떡, 쥐한테 전해 줬어?','내 이름은 절대 말하면 안 돼!'],ch:[bye('알았어!')]};
   if(lv===1||lv===3||lv===5)return {say:['쥐한테 '+GN[GIFT[lv]]+'을(를) 전해 줬어? 아직이라면 '+SHOPN[GIFT[lv]]+'에서 구할 수 있어!','내 이름은 절대 말하면 안 돼!'],ch:[bye('알았어!')]};
   if(lv===2)return {say:['어... 어땠어?! 쥐가 뭐래?'],ch:[{t:'엄청 좋아하던데?',go:()=>({say:['정말?! 내 이름은 말 안 했지?',thought('(근데... 누가 줬는지 궁금해하지도 않았다고? 아 눈치 드럽게 없네...)'),'아니야, 그래도 좋아하니까 됐어. 요즘 가게 보느라 발이 시리대!'],ch:[{t:'다음 선물은?',go:()=>askNext(['이번엔 고무신이야.'],3)}]})}]};
   if(lv===4)return {say:['이번엔 어땠어?! 쥐가 뭐라고 했어?'],ch:[{t:'또 좋아하던데... 누가 보냈는지 모르더라',go:()=>({say:[thought('(두 번이나 선물을 받고도 몰라...? 아 진짜 눈치 드럽게 없네...)'),'아냐, 아냐. 마지막 한 번만 더 해 볼래!','이번엔 내 마음을 담아 볼래.'],ch:[{t:'알겠어!',go:()=>askNext(['세 번째야, 이번엔 꼭...!'],5)}]})}]};
   if(lv===6)return {say:['어, 어떻게 됐어?! 쥐가 뭐래?!'],ch:[{t:'쥐가 가게 앞에서 기다린대!',go:()=>{lvSet(7);give({c:500},['🪙 엽전 500냥']);return {say:['뭐, 뭐라고?!! 나를... 알아냈다고?!','꺄아아~!! 고마워!!! 이건 보답이야!','나 이제 용기 내서 가 볼게! (모자는 이제 그만 살래...)'],ch:[bye('잘 되길 바랄게!')]}}}]};
   return {say:['덕분에 쥐랑 친해졌어! 요즘 같이 지내는 시간이 너무 행복해.','이제 모자는 그만 사려고... 집에 너무 많아서 ㅎㅎ'],ch:[bye('행복해야 해!')]}};
  npcTalk({name:'갈색 토끼',port:'rabbitb',start:()=>root()})};
 const mouseGift=(id,n)=>{lose(id);const pay={c:50};return n};
 const SHP={'돼지':['돼지 사장님','pig','어서 와요.\n설빔 맞춤 가게!'],'소':['소 사장님','cow','마침 잘 왔어요.\n방금 신상품 들여왔거든.'],'호랑이':['호랑이 사장님','tigerc','어흥, 어서 와!\n따끈한 점심 먹고 가.'],'말':['말 사장님','horse','어서 오렴. 엽전으로 예쁜 이름표와\n반짝이는 효과를 바꿔 주마.'],'간식':['얼룩소 아주머니','kcow','따뜻한 군고구마 있어.\n한 입 먹고 가요.'],'연가게':['강아지 사장님','dog','튼튼한 연 사세요~ 높이 날아요!'],'용':['용 사장님','dragon','큰 돈 벌고 싶지 않아? 동전 앞뒤 맞히기 한 판 어때~']};
 window.shopTalk=function(a){const o=SHP[a];if(!o)return window.shopUI(a);npcTalk({name:o[0],port:o[1],start:()=>({say:[o[2]],ch:[a==='용'?{t:'🎲 한 판 하기',go:()=>{setTimeout(()=>window.dragonGame(),120);return null}}:{t:'🛍 가게 구경하기',go:()=>{setTimeout(()=>window.shopUI(a),120);return null}},...(window.__pigNeedle?window.__pigNeedle(a):[]),...(window.__wqCh?window.__wqCh(a):[]),bye('나가기')]})})};
 window.mouseUI=function(){
  const lv=LV(),g=lv===5&&!has('gift_heartcake')?(['gunbam','f_yeot','gift_ribbon'].find(has)||'gift_heartcake'):lv===3&&!has('sh_black')&&has('gift_marble')?'gift_marble':GIFT[lv];
  const shop={t:'🛍 가게 구경하기',go:()=>{setTimeout(()=>window.shopUI('쥐'),120);return null}};
  const root=()=>{
   if(g&&has(g)){
    const gv=()=>{lose(g);if(!has(g)&&window.WEAR&&WEAR.feet===g&&window.setWear)try{setWear('feet',null)}catch(e){}lvSet(lv+1);give({c:40},['🪙 엽전 40냥']);};
    if(lv===1)return {say:['어머, 이거 치즈? 나 치즈 진짜 좋아하는데!','누가 이런 걸... 혹시 네가 준 거야?'],ch:[{t:'🎁 그냥 전해 주는 거야',go:()=>{gv();return {say:['그래? 아무튼 고마워~ 잘 먹을게!',thought('(...이 쥐 정말 눈치가 없네. 토끼가 얼마나 용기를 냈는데.)')],ch:[bye('맛있게 먹어!')]}}},shop]};
    if(lv===3)return {say:[g==='gift_marble'?'어머, 매화 머리핀이야! 너무 예쁘다~':'어머, 고무신이야! 발이 따뜻하겠다~','또 누가 보냈지? 이상하다... 너도 모르는 거야?'],ch:[{t:'🎁 모르는 척 전해 준다',go:()=>{gv();return {say:['흐음~ 누굴까? 아무튼 고마워!',thought('(아... 눈치 정말 드럽게 없네...)')],ch:[bye('응, 잘 간직해!')]}}},shop]};
    return {say:[g==='gift_heartcake'?'어머, 하트 모양 떡...?! 세 번째 선물이라니.':'어머, 이건 '+GN[g]+(g==='gunbam'?'이잖아':'잖아')+'...! 세 번째 선물이라니.','이건 우연이 아니야. 혹시... 누가 보내는 건지 알려 줄래? 너 알고 있지?'],ch:[{t:'갈색 토끼야!',go:()=>{lose(g);lvSet(6);give({c:60},['🪙 엽전 60냥']);return {say:['토끼...? 아! 맨날 모자만 사 가던 그 토끼?!','아... 이제야 알겠다. 매일 오던 이유가 그거였구나... 😳','토끼한테 가서 내가 가게 앞에서 기다린다고 전해 줄래?'],ch:[bye('응, 전해 줄게!')]}}},shop]};
   }
   if(lv===6)return {say:['토끼는... 지금 뭐 하고 있을까? 얼른 만나고 싶다...'],ch:[shop,bye('나가기')]};
   if(lv>=7)return {say:['요즘은 토끼가 매일 놀러 와! 모자는 이제 안 사도 된다고 했는데 ㅎㅎ','어서 와요~ 장신구 구경하고 가요!'],ch:[shop,bye('나가기')]};
   return {say:['머리, 얼굴, 귀, 팔까지\n반짝반짝 장신구 가게예요.'],ch:[shop,bye('나가기')]}};
  npcTalk({name:'쥐 사장님',port:'mouse',start:()=>root()})};

 // ---------- 3. 뱀 어망 ----------
 /* 재료 3개: 실(연날리기 랜덤), 나무(풍등 날리기 랜덤), 바늘(돼지 사장님께 빌리기)
    sv_snk: 1=수락, 2=완료 / sv_snkt: 놀이 시도 횟수(3번째엔 꼭 나옴) */
 const SNI=(e,bg)=>{const c=document.createElement('canvas');c.width=c.height=48;const g2=c.getContext('2d');g2.fillStyle=bg;g2.beginPath();g2.arc(24,24,22,0,7);g2.fill();g2.font='28px sans-serif';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(e,24,26);return c.toDataURL()};
 const SNK={snk_thread:['튼튼한 풍등실','🧵','#f6e4c0','풍등을 만들다 남은 질긴 실. 그물을 엮기 좋아요.'],snk_wood:['윷가락 나무','🪵','#e8d6b8','윷놀이하다 얻은 단단한 나무. 어망 틀로 쓰기 좋아요.'],snk_needle:['돼지 사장님 바늘','🪡','#f3dde6','돼지 사장님께 빌린 바늘. 다 쓰면 돌려드려야 해요.']};
 try{Object.keys(SNK).forEach(id=>{const s=SNK[id];CAT.push({id,nm:s[0],d:s[3],cat:'deco',icon:SNI(s[1],s[2]),price:0,own:0})})}catch(e){}
 const SNST=()=>L('sv_snk')||0;
 const sHave=()=>({t:has('snk_thread'),w:has('snk_wood'),n:has('snk_needle')});
 /* 랜덤 드랍: 50%, 대신 세 번째 시도엔 꼭 */
 window.__snkRoll=id=>{if(id==='tteok'){if(L('sv_nyg')!==1||has('nyg_tteok'))return;const T=L('sv_snkt')||{};T.nyg=(T.nyg||0)+1;LS('sv_snkt',T);if(!(Math.random()<.5||T.nyg>=3))return;inv.nyg_tteok=1;LS('sv_inv',inv);hudUp();chime();if(window.__rwPop)window.__rwPop(['🍲 뜨끈한 떡국 1그릇']);tq('떡국을 받았어요! 냥그네에게 가져가자');return}
  const it=id==='lamp'?'snk_thread':id==='yut'?'snk_wood':null;if(!it||SNST()!==1||has(it))return;
  const T=L('sv_snkt')||{};T[it]=(T[it]||0)+1;LS('sv_snkt',T);if(!(Math.random()<.5||T[it]>=3))return;
  inv[it]=1;LS('sv_inv',inv);hudUp();chime();if(window.__rwPop)window.__rwPop([SNK[it][1]+' '+SNK[it][0]+' 1개']);tq(SNK[it][0]+'을(를) 얻었어요!')};
 /* 포탈에서 놀이를 시작할 때: 게임이 붙어 있으면 끝나고(나가기) 굴리고, 아직 준비 중이면 바로 굴림 */
 window.__snkDrop=id=>{if(id!=='yut'&&id!=='lamp'&&id!=='tteok')return;if(window.MINIGAMES&&window.MINIGAMES[id])window.__pendDrop=id;else setTimeout(()=>window.__snkRoll(id),400)};
 /* 돼지 상점: 바늘 빌리기 선택지 */
 window.__pigNeedle=a=>a!=='돼지'||SNST()!==1||has('snk_needle')?[]:[{t:'🪡 바늘 좀 빌려주세요',go:()=>({say:['바늘? 어디에 쓰려고요?','뱀이 어망을 만든다고요? 호호, 그럼 빌려줄게요!','다 쓰면 꼭 돌려줘야 해요~'],ch:[{t:'고마워요!',go:()=>{inv.snk_needle=1;LS('sv_inv',inv);give({},['🪡 돼지 사장님 바늘 1개']);return null}}]})}];
 window.snakeUI=function(){const st=SNST(),h=sHave(),all=h.t&&h.w&&h.n;
  const list=()=>'실 '+(h.t?'✔':'✖')+' · 나무 '+(h.w?'✔':'✖')+' · 바늘 '+(h.n?'✔':'✖');
  const how={t:'재료는 어디서 구해?',go:()=>({say:['🧵 실은 풍등 만들기를 하다 보면 얻을 수 있어.','🪵 나무는 윷놀이를 하다 보면 생겨.','🪡 바늘은 상점가 돼지 사장님께 빌려 달라고 해 봐!'],ch:[bye('알았어!')]})};
  let start;
  if(st===2)start={say:['어망 덕분에 오늘도 물고기가 한가득이야!','바늘은 돼지 사장님께 잘 돌려드렸어. 정말 고마워~'],ch:[bye('다행이다!')]};
  else if(st===1&&all)start={say:['우와! 실이랑 나무, 바늘까지 다 구해 왔구나!'],ch:[{t:'🎁 재료 건네주기',go:()=>{['snk_thread','snk_wood','snk_needle'].forEach(k=>delete inv[k]);LS('sv_inv',inv);LS('sv_snk',2);give({c:300,f:3},['🪙 엽전 300냥','❄ 눈송이 3개']);return {say:['슥슥... 엮고 꿰매고... 완성!','이제 물고기를 잔뜩 잡을 수 있겠어!','바늘은 내가 돼지 사장님께 돌려드릴게. 고마워!'],ch:[bye('잘 잡아!')]}}}]};
  else if(st===1)start={say:['어망 재료는 잘 모이고 있어?',list()],ch:[how,bye('더 구해 올게!')]};
  else start={say:['하아... 오늘도 한 마리도 못 잡았어...','낚시로는 영 잡히질 않아. 어망이 있으면 훨씬 잘 잡을 텐데...','혹시 어망 재료 좀 구해 줄 수 있어?'],ch:[{t:'내가 구해 올게!',go:()=>{LS('sv_snk',1);tq('심부름 수락: 뱀의 어망 재료 구하기');return {say:['정말?! 고마워!!','실, 나무, 바늘이 하나씩 필요해.','🧵 실은 연날리기, 🪵 나무는 풍등 날리기에서 얻을 수 있고,','🪡 바늘은 돼지 사장님께 빌려 달라고 해 봐!'],ch:[bye('다녀올게!')]}}},{t:'다음에 도와줄게',go:()=>({say:'그래... 알았어. 난 계속 낚시나 해야겠다...',ch:[bye('힘내!')]})}]};
  npcTalk({name:'뱀',port:'snake',start})};
 // ---------- 4. 냥그네 (십이지에 초대받지 못한 고양이) ----------
 /* 열리는 때: 토끼(쥐 선물)·뱀 어망·양(엄마 기쁘게)·원숭이 가면 심부름을 모두 끝낸 뒤
    sv_nyg: 1=떡국 구해 주기 수락, 2=완료 / 떡국은 '떡국 만들기'에서 랜덤 드랍 */
 const NYX=272,NYY=706+272;
 const nyOpen=()=>(LV()>=7)&&L('sv_snk')===2&&!!(KQ().d)&&!!L('sv_mk');
 window.__nyOpen=nyOpen;
 try{CAT.push({id:'nyg_tteok',nm:'뜨끈한 떡국',d:'떡국 만들기에서 받아 온 뜨끈한 떡국 한 그릇.',cat:'food',icon:SNI('🍲','#fbe7c6'),price:0,own:0})}catch(e){}
 window.nyangUI=function(){const st=L('sv_nyg')||0;let start;
  if(st===2)start={say:['떡국... 정말 따뜻했다네.','올해는... 나도 설날을 보낸 것 같구먼. 고맙네, 친구.'],ch:[bye('새해 복 많이 받아!')]};
  else if(st===1&&has('nyg_tteok'))start={say:['그, 그 냄새는...!'],ch:[{t:'🍲 떡국 건네주기',go:()=>{lose('nyg_tteok');LS('sv_nyg',2);give({c:400,f:5},['🪙 엽전 400냥','❄ 눈송이 5개']);return {say:['후루룩... 후... 따뜻하다...','십이지신 잔치엔 끝내 못 갔지만...','이렇게 떡국을 끓여 주는 친구가 있으니, 그걸로 됐다네.','이건 내 작은 마음이야. 새해 복 많이 받게나.'],ch:[bye('냥그네도 새해 복 많이 받아!')]}}}]};
  else if(st===1)start={say:['(꼬르륵...) 흠흠, 아무 소리도 안 났다네.','떡국은... 정말 끓여 오는 겐가?'],onPage:i=>{if(i===0)window.__nyGr=performance.now()},ch:[{t:'떡국 대신 츄르는 어때?',go:()=>({say:['츄... 츄르...?!','(귀가 쫑긋)','아, 아니라네! 설날엔 떡국이라네! 흥!'],ch:[bye('떡국으로 가져올게~')]})},{t:'떡국은 어디서 구해?',go:()=>({say:['떡국 만들기 포탈에서 놀다 보면 한 그릇 받을 수 있을 걸세.','...기대 같은 건 안 한다네. 정말이야.'],ch:[bye('금방 가져올게!')]})},bye('조금만 기다려!')]};
  else start={say:['나는...\n냥그네라네...'],ch:[{t:'다들 설날 즐기는데, 여기서 뭐 해?',go:()=>({say:['설날...? 흥.','열두 동물이 모이던 그날, 나만 초대받지 못했지.','쥐도, 소도, 호랑이도... 다들 잔치를 즐기는데','나는... 초대받지 못한 자...','풍요로운 설날도 나에겐 그저 춥고 긴 겨울일 뿐이라네.'],ch:[{t:'...',go:()=>({say:['(꼬르륵~~~)','......','못 들은 걸로 하게나.'],onPage:i=>{if(i===0)window.__nyGr=performance.now()},ch:[{t:'방금 천둥 쳤어?',go:()=>({say:['처, 천둥이라네! 겨울 천둥!','(꼬르르륵~~~)','......이번 건 메아리라네.'],onPage:i=>{if(i===1)window.__nyGr=performance.now()},ch:[{t:'잠깐만 기다려 봐! 설날이니까 떡국 정도는 먹어야지!',go:()=>{LS('sv_nyg',1);tq('심부름 수락: 냥그네에게 떡국 주기');return {say:['...떡국?','흥, 마음대로 하게나. ...따뜻한 걸로 부탁하네.','(떡국 만들기 포탈에서 떡국을 구해 오자!)'],ch:[bye('다녀올게!')]}}}]})},{t:'배에서 고양이 우는 소리 나는데?',go:()=>({say:['고양이 배에서 고양이 소리가 나는 게 뭐가 이상한가!','...아니, 그게 아니라...'],ch:[{t:'잠깐만 기다려 봐! 설날이니까 떡국 정도는 먹어야지!',go:()=>{LS('sv_nyg',1);tq('심부름 수락: 냥그네에게 떡국 주기');return {say:['...떡국?','흥, 마음대로 하게나. ...따뜻한 걸로 부탁하네.','(떡국 만들기 포탈에서 떡국을 구해 오자!)'],ch:[bye('다녀올게!')]}}}]})},{t:'잠깐만 기다려 봐! 설날이니까 떡국 정도는 먹어야지!',go:()=>{LS('sv_nyg',1);tq('심부름 수락: 냥그네에게 떡국 주기');return {say:['...떡국?','흥, 마음대로 하게나. ...따뜻한 걸로 부탁하네.','(떡국 만들기 포탈에서 떡국을 구해 오자!)'],ch:[bye('다녀올게!')]}}}]})}]})}]};
  npcTalk({name:'냥그네',port:'nyang',start})};

 // ---------- NPC 트리거 / 느낌표 ----------
 const SH=()=>{const q=window.__shp;return q&&performance.now()-q.t<600?q:null};
 window.__npcs=function(){const a=[];const q=SH();if(q)a.push({id:'nSheep',x:q.x,y:q.y,r:22,go:()=>window.kqUI()});
  a.push({id:'nRabB',x:1346,y:820,r:34,go:()=>window.loveRabbitUI()});a.push({id:'nSnake',x:80,y:816,r:38,go:()=>window.snakeUI()});if(nyOpen())a.push({id:'nNyang',x:NYX,y:NYY,r:36,go:()=>window.nyangUI()});return a};
 window.__qmk=function(){const a=[];const k=KQ(),lv=LV(),q=SH();
  if(q&&(!k.a||(k.m&&k.p&&!k.d)))a.push({x:q.x,y:q.y-46});
  if(lv===0||lv===2||lv===4||lv===6)a.push({x:1346,y:820-46});
  if(GIFT[lv]&&has(GIFT[lv]))a.push({x:1140,y:460-52});
  if(!L('sv_snk')||(L('sv_snk')===1&&has('snk_thread')&&has('snk_wood')&&has('snk_needle')))a.push({x:80,y:816-46});
  if(nyOpen()&&(!L('sv_nyg')||(L('sv_nyg')===1&&has('nyg_tteok'))))a.push({x:NYX,y:NYY-50});
  return a};
})();

;(function(){let n=0;const iv=setInterval(()=>{if(window.__rdy&&window.__pfWarm){clearInterval(iv);setTimeout(()=>{try{window.__pfWarm()}catch(e){}},800)}else if(++n>200)clearInterval(iv)},500)})();

/* ===== 미니게임 연결 API (친구들 게임 붙이는 곳) =====
   window.SnowVillage : 월드 쪽 기능 (재화/알림/보상)
   window.MINIGAMES   : 포탈 id → 게임 등록표 (minigames/games.js 에서 채움)
   포탈 id: jeon(전 훔쳐먹기) kite(연날리기) wish(소원나무) pond(눈썰매) yut(윷놀이) lamp(풍등) tteok(떡국) */
(function(){
 if(window.SnowVillage)return;
 let ov=null,cur=null,onMsg=null,ownBgm=false;
 /* 자기 음악을 트는 게임이 열려 있는 동안에는 마을 음악을 다시 켜지 않는다 */
 try{const _bg=bgmGo;bgmGo=function(){if(!ownBgm)_bg()}}catch(e){}
 const API={
  coins:()=>coins,pouch:()=>pouch,flakes:()=>flakes,
  addCoins(n){window.setCoins(coins+n)},addPouch(n){window.addPouch(n)},
  toast(t){try{toast(t)}catch(e){}},
  reward(lines){if(window.__rwPop)window.__rwPop(lines)},
  close(){close()},
  /* 게임을 화면 위에 띄움. src: 주소 문자열(iframe) 또는 함수(container,api)=>정리함수 */
  open(id,src){close();ov=document.createElement('div');ov.id='mgov';ov.style.cssText='position:fixed;inset:0;z-index:99990;background:#1d1830;display:flex;flex-direction:column';
   /* 위쪽 '✕ 나가기' 줄은 두지 않는다: 연결된 게임마다 안에 '마을로' 버튼이 있고, 누르면 {sv:1,type:'exit'}로 닫힌다 */
   const box=document.createElement('div');box.style.cssText='flex:1;min-height:0;position:relative';ov.appendChild(box);document.body.appendChild(ov);window.__talk=true;cur=null;
   if(typeof src==='function'){cur=src(box,API)||null}
   else{const f=document.createElement('iframe');f.src=src;f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';f.allow='autoplay; fullscreen';box.appendChild(f);
    onMsg=e=>{const d=e.data;if(!d||d.sv!==1)return;if(d.type==='reward'){if(d.coins)API.addCoins(d.coins|0);if(d.pouch)API.addPouch(d.pouch|0);if(d.lines)API.reward(d.lines)}else if(d.type==='bgm'){/* 게임이 자기 음악을 튼다 → 마을 음악은 게임이 닫힐 때까지 쉬고, 배경음 설정을 알려 준다 */ownBgm=true;BGM.pause();try{e.source.postMessage({sv:1,type:'bgm',on:BGMON},e.origin)}catch(_){}}else if(d.type==='exit')close()};window.addEventListener('message',onMsg)}}
 };
 function close(){if(window.__oilPend&&window.__oilShow)setTimeout(()=>window.__oilShow(),400);if(window.__pendDrop){const d=window.__pendDrop;window.__pendDrop=null;setTimeout(()=>window.__snkRoll&&window.__snkRoll(d),300)}if(onMsg){window.removeEventListener('message',onMsg);onMsg=null}if(typeof cur==='function'){try{cur()}catch(e){}}cur=null;if(ov){ov.remove();ov=null}window.__talk=false;if(ownBgm){ownBgm=false;bgmGo()}}
 window.SnowVillage=API;window.MINIGAMES=window.MINIGAMES||{};
 const prev=window.startGame;
 window.startGame=function(id){const g=window.MINIGAMES[id];if(g){API.open(id,g);return}if(typeof prev==='function')return prev(id);API.toast('게임 준비 중이에요. 곧 열려요!')};
})();

// ---- 글자 크기 단계(모든 메뉴 창 공통): 타이틀 / 강조 / 본문 / 보조. 대사창은 따로(#npct)
(function(){const s=document.createElement('style');s.textContent=`:root{--t1:20px;--t2:15px;--t3:13px;--t4:12px}
@media (min-width:900px) and (hover:hover){:root{--t1:28px;--t2:20px;--t3:17px;--t4:15px}}
.sh-mt,.si-mt{font-size:var(--t1)!important}
.sh-item h3,.sh-game h3,.st-r>span,.st-box .st-r span,.si-nick,.pp b,.pp-say b{font-size:var(--t2)!important}
.sh-item p,.sh-item p b,.sh-game li,.sh-game li b,.sh-mob .mh,.sh-mob .mg b,.pp,.pp span,.pp-say,.si-money,.si-money b,.si-info,.st-box input{font-size:var(--t3)!important}
.sh-item p em,.pp [style*=".82em"],.pp-wal span,.pp-wal b,.pp-b,.si-tab,.si-part{font-size:var(--t4)!important}
.pp-b.big{font-size:var(--t3)!important}
.pp-wal{display:none!important}
.st-r{padding:10px 6px!important;gap:10px!important}.st-r>span,.st-box .st-r span{font-size:var(--t3)!important}#stNick{font-size:var(--t3)!important;height:34px!important;box-sizing:border-box}.st-r .sh-toggle{height:30px!important}
/* 굵기: 타이틀·강조·버튼·숫자=굵게(700), 본문·보조=보통(500). 본문 속 강조어는 굵기 대신 색으로 */
.sh-mt,.si-mt,.sh-item h3,.sh-game h3,.st-r>span,.st-box .st-r span,.si-nick,.pp b,.pp-say b,.sh-mob .mg b,.pp-b,.si-tab,.si-part,.pp-wal b,.si-money b{font-weight:700!important}
.sh-item p,.sh-game li,.sh-mob .mh,.pp span,.pp-say,.si-info,.si-money,.pp-wal span,.st-box input{font-weight:500!important}
.sh-item p b,.sh-game li b{font-weight:500!important;color:#b4502a!important}`;document.head.appendChild(s)})();

// ---- 상점 물건 설명을 문장으로 ("갓 부쳐 따끈따끈해요."처럼) — 옷·장신구·신발·연·교환소·먹거리
(function(){const C=window.__CAT;if(!C)return;
 const D={
  /* 바지 */
  ow_bottom_indigo:'쪽빛으로 곱게 물들인 바지예요.',ow_bottom_ivory:'뽀얀 아이보리빛이라 어디에나 잘 어울려요.',ow_bottom_mint:'산뜻한 민트빛 바지예요.',ow_bottom_wine:'깊은 와인빛이라 점잖아 보여요.',ow_bottom_purple:'은은한 보랏빛 바지예요.',ow_bottom_blue:'맑은 하늘을 닮은 파란 바지예요.',ow_bottom_cream:'부드러운 크림빛 바지예요.',ow_bottom_teal:'시원한 청록빛 바지예요.',ow_bottom_black:'단정한 검정 바지예요. 무엇과도 잘 어울려요.',
  /* 장신구 */
  ow_head_gat:'선비처럼 점잖게 쓰는 검은 갓이에요.',ow_head_bokgeon:'공부하는 도령이 쓰던 머리쓰개예요.',ow_head_joba:'귀까지 폭 덮어 주는 따뜻한 겨울 모자예요.',ow_head_ikseon:'임금님이 쓰던 날개 달린 관이에요.',ow_head_feather:'머리에 꽂으면 깃털이 살랑거려요.',ow_head_binyeo:'쪽 찐 머리에 꽂는 고운 비녀예요.',ow_head_gachae:'풍성하게 올린 화려한 머리예요.',ow_head_yeoja_gachae:'곱게 땋아 올린 가채예요.',ow_head_jeonmo:'넓은 챙이 멋스러운 모자예요.',ow_head_nubi:'누벼 만들어 포근한 모자예요.',ow_head_fur:'보송보송 털이 달려 따뜻해요.',ow_head_hogeon:'호랑이 얼굴이 그려진 아이 모자예요.',ow_head_tanggeon:'갓 아래 받쳐 쓰는 망건이에요.',ow_head_gwanmo:'관모에 달아 멋을 내는 장식이에요.',ow_head_maedeup:'알록달록 매듭으로 머리를 꾸며요.',
  ow_band_plain:'이마에 두르는 깔끔한 머리띠예요.',ow_band_trad:'전통 무늬를 수놓은 머리띠예요.',ow_band_dragon:'용 무늬가 새겨진 멋진 머리띠예요.',ow_ear_earmuff:'머리 양옆에 콕 다는 동글동글 장식이에요.',ow_back_daenggi:'땋은 머리 끝에 다는 고운 댕기예요.',ow_neck_knot:'목에 거는 복 매듭이에요.',
  ow_waist_norigae:'허리춤에 달면 찰랑찰랑 흔들려요.',ow_waist_hyangnang:'은은한 향이 나는 작은 주머니예요.',ow_waist_bells:'걸을 때마다 딸랑딸랑 소리가 나요.',
  ow_hand_pouch:'복을 담아 손에 꼭 쥐어요.',ow_hand_soup:'따끈한 떡국 한 그릇을 들고 다녀요.',ow_hand_kite:'손에 들고 다니는 작은 연이에요.',ow_hand_yut:'언제든 윷놀이 한 판 할 수 있어요.',ow_hand_jegi:'틈날 때마다 톡톡 차 봐요.',ow_hand_top:'손에 쥐고 다니는 팽이예요.',ow_hand_envelope:'세뱃돈이 두둑이 들었을까요?',ow_hand_straw:'볏짚을 엮어 만든 장식이에요.',ow_hand_mortar:'절구에 콩콩 찧은 떡이에요.',ow_hand_reel:'연줄을 감아 두는 얼레예요.',ow_hand_scroll:'글이 적힌 두루마리를 들어요.',ow_hand_cloud:'몽실몽실 구름을 손에 들어요.',ow_hand_fan:'살랑살랑 부치는 작은 부채예요.',ow_hand_drumstick:'둥둥 북을 치는 북채예요.',ow_hand_basket:'떡이 가득 담긴 바구니예요.',ow_hand_drum:'새벽을 깨우는 작은 북이에요.',ow_hand_ohsaek:'다섯 빛깔 끈이 복을 불러요.',ow_hand_yeot:'쫀득한 엿을 들고 다녀요.',
  /* 신발 */
  shoes:'꽃을 곱게 수놓은 신이에요.',jipsin:'짚으로 엮어 가볍고 튼튼해요.',beoseon:'버선코가 쏙 올라가 귀여워요.',gajuk:'눈길에도 끄떡없는 가죽신이에요.',sh_white:'깨끗하게 빛나는 흰 고무신이에요.',sh_black:'튼튼해서 오래 신을 수 있어요.',sh_pink:'분홍빛에 꽃 한 송이가 피었어요.',sh_fur:'속이 보송보송 따뜻해요.',sh_wood:'비 오는 날 신는 나무 신이에요.',sh_silk:'보랏빛 비단으로 지었어요.',sh_blue:'하늘빛 고운 가죽신이에요.',sh_green:'풀빛 수를 놓은 신이에요.',
  /* 연 가게 */
  kite:'가운데 구멍이 뚫린 네모 연이에요. 연날리기에서 날릴 수 있어요.',taegeuk:'빨강·파랑 태극 무늬가 들어갔어요. 연날리기에서 날릴 수 있어요.',bandal:'꼭지에 노란 반달이 떴어요. 연날리기에서 날릴 수 있어요.',gaori:'긴 꼬리를 흔들며 날아요. 연날리기에서 날릴 수 있어요.',spool:'연줄을 감았다 풀었다 해요.',t_top:'채로 치면 뱅글뱅글 돌아요.',t_jegi:'발로 톡톡 차올려요.',t_ttak:'세게 내리쳐서 넘기면 내 거예요.',t_wind:'바람이 불면 빙글빙글 돌아요.',t_gong:'다섯 알을 던지고 받으며 놀아요.',t_hoop:'막대로 굴리며 신나게 달려요.',
  /* 교환소 */
  hunjang:'열심히 모은 사람에게 주는 훈장이에요.',medal:'눈꽃마을에서 제일 빛나는 메달이에요.',
  /* 먹거리(문장으로 맞춤) */
  gogu:'호호 불어 먹는 달콤한 겨울 간식이에요.',gunbam:'고소한 군밤이 한 봉지 가득해요.',f_bungeo:'팥이 꽉 차 있어요.',f_eomuk:'뜨끈한 국물까지 마시면 최고예요!',f_ttokkochi:'매콤달콤 양념을 듬뿍 발랐어요.',f_hoppang:'호호 불어 먹는 따끈한 찐빵이에요.',f_yeot:'쫀득쫀득 달콤해요.',f_gangjeong:'깨를 듬뿍 묻혀 고소해요.',
  soup:'설날 아침에 먹는 따뜻한 한 그릇이에요. 먹을 때마다 30초 동안 몸이 더 커져요!',yakgwa:'달콤하고 바삭해요.',sikhye:'시원하고 달콤한 단술이에요. 30초 동안 걸음이 빨라져요.',f_mandu:'만두가 동동 떠 있어 따끈해요.',f_yuja:'새콤달콤 따뜻하게 마셔요.',f_hangwa:'쌀로 만들어 바삭바삭해요.'
 };
 /* 저고리·누비·배자·두루마기: "A 바탕에 B 포인트가 들어간 ○○." → 옷마다 한 문장 */
 const KIND={jeogori:(a,b)=>`${a} 바탕에 ${b} 깃을 단 저고리예요.`,nubi:(a,b)=>`누벼 지어 포근해요. ${a} 바탕에 ${b}이 어울려요.`,baeja:(a,b)=>`저고리 위에 걸쳐 입어요. ${a} 바탕에 ${b}이 멋스러워요.`,durumagi:(a,b)=>`점잖게 걸치는 겉옷이에요. ${a} 바탕에 ${b}이 은은해요.`};
 /* 이름표: 동물은 "얼굴", 나머지는 "모양/무늬" */
 const ANI=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'];
 C.forEach(c=>{if(D[c.id]){c.d=D[c.id];return}
  const m=/^ow_top_(jeogori|nubi|baeja|durumagi)_/.exec(c.id),pm=/\(([^·)]+)·([^)]+)\)/.exec(c.nm||'');
  if(m&&pm){c.d=KIND[m[1]](pm[1],m[1]==='jeogori'||/빛$/.test(pm[2])?pm[2]:pm[2]+' 빛');return}
  const NTS={"nt_mouse": "십이지신의 첫째, 자(子)를 맡은 쥐 모양을 따서 만들었어요. 부지런히 달려 맨 먼저 도착했대요.", "nt_cow": "십이지신 중 축(丑)에 속하는 소의 모양을 따서 만들었어요. 묵묵하고 듬직한 기운이 담겼어요.", "nt_tiger": "십이지신 중 인(寅)에 속하는 호랑이 모양을 따서 만들었어요. 나쁜 기운을 쫓아 준대요.", "nt_rabbit": "십이지신 중 묘(卯)에 속하는 토끼 모양을 따서 만들었어요. 달에서 떡방아를 찧는다고 해요.", "nt_dragon": "십이지신 중 진(辰)에 속하는 용의 모양을 따서 만들었어요. 비와 구름을 부르는 귀한 동물이에요.", "nt_snake": "십이지신 중 사(巳)에 속하는 뱀의 모양을 따서 만들었어요. 지혜와 재물을 지켜 준대요.", "nt_horse": "십이지신 중 오(午)에 속하는 말의 모양을 따서 만들었어요. 힘차게 앞으로 달려 나가요.", "nt_sheep": "십이지신 중 미(未)에 속하는 양의 모양을 따서 만들었어요. 순하고 평화로운 기운이 담겼어요.", "nt_monkey": "십이지신 중 신(申)에 속하는 원숭이의 모양을 따서 만들었어요. 재주 많고 꾀가 많대요.", "nt_chicken": "십이지신 중 유(酉)에 속하는 닭의 모양을 따서 만들었어요. 새벽을 깨워 새날을 알려요.", "nt_dog": "십이지신 중 술(戌)에 속하는 개의 모양을 따서 만들었어요. 집과 식구를 든든히 지켜요.", "nt_pig": "십이지신의 막내, 해(亥)를 맡은 돼지 모양을 따서 만들었어요. 복과 재물을 불러온대요.", "nt_basic": "눈꽃마을에 처음 온 이에게 주는 이름표예요. 깔끔하고 소박해요.", "nt_byeongpung": "잔칫날 방을 꾸미던 병풍을 본떠 만들었어요. 그림 사이에 이름이 쏙 들어가요.", "nt_changho": "한지를 바른 창호문을 본떠 만들었어요. 햇살이 은은하게 비쳐 드는 느낌이에요.", "nt_chogajip": "볏짚으로 지붕을 얹은 초가집을 본떠 만들었어요. 정겨운 시골 마을 냄새가 나요.", "nt_chorong": "밤길을 밝히던 초롱을 본떠 만들었어요. 어두운 길에서도 내 이름이 빛나요.", "nt_dambyeok": "돌과 흙으로 쌓은 옛 담벼락을 본떠 만들었어요. 골목길 담장에 이름을 새긴 듯해요.", "nt_gojip": "처마 끝에 고드름이 달린 겨울 마루를 본떠 만들었어요. 눈꽃마을의 겨울 그대로예요.", "nt_hanok": "기와지붕을 얹은 한옥을 본떠 만들었어요. 대문 위에 내 이름이 걸려요.", "nt_hyeonpan": "옛 집 대문 위에 걸던 현판을 본떠 만들었어요. 집주인처럼 이름이 당당해요.", "nt_jeongja": "마을 어귀 쉼터인 정자를 본떠 만들었어요. 바람 쐬며 쉬어 가는 느낌이에요.", "nt_snow_hanok": "흰 눈이 소복이 쌓인 한옥을 본떠 만들었어요. 설날 아침 풍경 같아요.", "nt_soseul": "양반집 대문인 솟을대문을 본떠 만들었어요. 높이 솟은 지붕 아래 이름이 빛나요."};if(NTS[c.id]){c.d=NTS[c.id];return}
  if(/^nt_/.test(c.id)){const k=String(c.nm||'').replace(/ 이름표$/,'');c.d=(ANI.includes(k)?k+' 얼굴이 그려진 틀에':k+' 모양 틀에')+' 내 이름이 들어가요.'}})})();

// ---- 주막 음식 효과(30초): 떡볶이=빨개짐, 떡국·갈비찜=커짐(떡국은 먹을수록 더), 막걸리·소주=느려짐, 수정과·식혜=빨라짐, 빙과=통통 뛰기
(function(){const FX=window.__fx={};const D=30000;
 window.__eatFx=function(id,n){switch(id){
  case 'f_ttokbokki':FX.red=n+D;return '맵다 매워! 30초 동안 얼굴이 빨개져요 🌶';
  case 'soup':FX.small=0;FX.bigN=FX.big>n?Math.min(6,(FX.bigN||1)+1):1;FX.big=n+D;return '떡국 먹고 쑥쑥! 30초 동안 몸이 커져요'+(FX.bigN>1?' (×'+FX.bigN+')':'');
  case 'f_galbi':FX.small=0;if(!(FX.big>n))FX.bigN=1;FX.big=n+D;return '든든해서 30초 동안 몸이 커졌어요!';
  case 'f_makgeolli':FX.slowM=FX.slow>n?Math.min(FX.slowM||1,.6):.6;FX.slow=n+D;return '알딸딸~ 30초 동안 걸음이 느려져요';
  case 'f_soju':FX.slowM=.38;FX.slow=n+D;return '어질어질… 30초 동안 아주 느려져요';
  case 'f_sujeong':case 'sikhye':window.__boost=n+D;return '소화가 잘 돼요! 30초 동안 빨라져요 💨';
  case 'f_binggwa':FX.hop=n+D;return '앗 차가워! 30초 동안 통통 뛰어다녀요 🧊';
  case 'jeon':case 'yakgwa':case 'f_japchae':case 'f_yeot':return '냠냠! 맛있어요 😋';
  default:return null}};
 window.__spdMul=function(){const n=performance.now();return ((window.__boost||0)>n?1.35:1)*(FX.slow>n?(FX.slowM||.6):1)};
})();

// ---- 주막 음식 아이콘: 같은 외곽선·같은 그릇 모양으로 통일(픽셀 그림, 실행 때 그림)
(function(){const C=window.__CAT||[],J={"jeon": [["................", "................", "................", "....kkkkkkkk....", "..kkAAAAAAAAkk..", ".kAAGAAAARAAAAk.", ".kAAAAAAAAAGAAk.", ".kARAAGAAAAAAAk.", ".kAAAAAAAARAAAk.", "..kkAAGAAAAAkk..", "....kkkkkkkk....", "................", "kkkkkkkkkkkkkkkk", "kppppppppppppppk", ".kkkkkkkkkkkkkk.", "................"], {"p": "#e8e4da", "k": "#4a2a1e", "A": "#f2c14e", "G": "#5aa040", "R": "#d8402a"}], "soup": [["................", "...s.....s......", "....s.....s.....", "...s.....s......", "..kkkkkkkkkkkk..", ".kAABAAACAABAAk.", ".kABAAGAAAAAABk.", "kkkkkkkkkkkkkkkk", "kbbbbbbbbbbbbbbk", "khbbbbbbbbbbbbbk", "kuuuuuuuuuuuuuuk", ".kbbbbbbbbbbbbk.", "..kbbbbbbbbbbk..", "...kkkkkkkkkk...", "....kddddddk....", "....kkkkkkkk...."], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "A": "#f6f0dc", "B": "#ffffff", "C": "#f2c84a", "G": "#5aa040"}], "f_ttokbokki": [["................", "...s.....s......", "....s.....s.....", "...s.....s......", "..kkkkkkkkkkkk..", ".kAABAAACAABAAk.", ".kABAAGAAAAAABk.", "kkkkkkkkkkkkkkkk", "kbbbbbbbbbbbbbbk", "khbbbbbbbbbbbbbk", "kuuuuuuuuuuuuuuk", ".kbbbbbbbbbbbbk.", "..kbbbbbbbbbbk..", "...kkkkkkkkkk...", "....kddddddk....", "....kkkkkkkk...."], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "A": "#d8402a", "B": "#f6e6cc", "C": "#f08a30", "G": "#5aa040"}], "yakgwa": [["................", "................", ".....kk..kk.....", "....kAAkkAAk....", "...kAAAAAAAAk...", "..kAABAAAABAAk..", "..kAAAAkkAAAAk..", "...kAAAkkAAAk...", "..kAABAAAABAAk..", "..kAAAAAAAAAAk..", "...kAAkkkkAAk...", "....kk....kk....", "kkkkkkkkkkkkkkkk", "kppppppppppppppk", ".kkkkkkkkkkkkkk.", "................"], {"p": "#e8e4da", "k": "#4a2a1e", "A": "#b0682e", "B": "#e0a050"}], "f_galbi": [["................", "...s.....s......", "....s.....s.....", "...s.....s......", "..kkkkkkkkkkkk..", ".kAABAAACAABAAk.", ".kABAAGAAAAAABk.", "kkkkkkkkkkkkkkkk", "kbbbbbbbbbbbbbbk", "khbbbbbbbbbbbbbk", "kuuuuuuuuuuuuuuk", ".kbbbbbbbbbbbbk.", "..kbbbbbbbbbbk..", "...kkkkkkkkkk...", "....kddddddk....", "....kkkkkkkk...."], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "A": "#8a4a22", "B": "#b0682e", "C": "#f08a30", "G": "#e8d070"}], "f_japchae": [["................", "...s.....s......", "....s.....s.....", "...s.....s......", "..kkkkkkkkkkkk..", ".kAABAAACAABAAk.", ".kABAAGAAAAAABk.", "kkkkkkkkkkkkkkkk", "kbbbbbbbbbbbbbbk", "khbbbbbbbbbbbbbk", "kuuuuuuuuuuuuuuk", ".kbbbbbbbbbbbbk.", "..kbbbbbbbbbbk..", "...kkkkkkkkkk...", "....kddddddk....", "....kkkkkkkk...."], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "A": "#c8a070", "B": "#e8cfa0", "C": "#f08a30", "G": "#5aa040"}], "f_binggwa": [[".....kkkkkk.....", "....kAAAAAAk....", "....kAhAAAAk....", "....kBBBBBBk....", "....kBhBBBBk....", "....kCCCCCCk....", "....kChCCCCk....", "....kCCCCCCk....", ".....kkkkkk.....", ".......dd.......", ".......dd.......", ".......dd.......", ".......kk.......", "................", "................", "................"], {"k": "#4a2a1e", "A": "#f08aa8", "B": "#fff6e0", "C": "#7cc8a0", "h": "#ffffff", "d": "#c8a060"}], "f_soju": [["......kkkk......", "......kddk......", "......kkkk......", "......kCCk......", ".....kCCCCk.....", "....kCCCCCCk....", "....kChCCCCk....", "....kllllllk....", "....klLLLLlk....", "....kllllllk....", "....kChCCCCk....", "....kCCCCCCk....", "....kCCCCCCk....", "....kkkkkkkk....", "................", "................"], {"k": "#4a2a1e", "C": "#5ab87a", "h": "#a8e8c0", "l": "#f4f1ea", "L": "#4a7ac8", "d": "#2e6a44"}], "f_makgeolli": [["......kkkk......", "......kddk......", "......kkkk......", "......kCCk......", ".....kCCCCk.....", "....kCCCCCCk....", "....kChCCCCk....", "....kllllllk....", "....klLLLLlk....", "....kllllllk....", "....kChCCCCk....", "....kCCCCCCk....", "....kCCCCCCk....", "....kkkkkkkk....", "................", "................"], {"k": "#4a2a1e", "C": "#f0ead8", "h": "#ffffff", "l": "#6aa0d8", "L": "#ffffff", "d": "#4a7ac8"}], "f_sujeong": [["................", "................", "................", "...kkkkkkkkkk...", "..kLLLPLLLLPLk..", "..kLPLLLLLPLLk..", "..kkkkkkkkkkkk..", "..kbbbbbbbbbbk..", "..khbbbbbbbbbk..", "..kuuuuuuuuuuk..", "...kbbbbbbbbk...", "....kkkkkkkk....", ".....kddddk.....", ".....kkkkkk.....", "................", "................"], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "L": "#b8643a", "P": "#f5e0a0"}], "sikhye": [["................", "................", "................", "...kkkkkkkkkk...", "..kLLLPLLLLPLk..", "..kLPLLLLLPLLk..", "..kkkkkkkkkkkk..", "..kbbbbbbbbbbk..", "..khbbbbbbbbbk..", "..kuuuuuuuuuuk..", "...kbbbbbbbbk...", "....kkkkkkkk....", ".....kddddk.....", ".....kkkkkk.....", "................", "................"], {"b": "#f4f1ea", "h": "#ffffff", "u": "#4a7ac8", "d": "#c8c0b0", "s": "#d8d0c8", "k": "#4a2a1e", "L": "#f4ecd0", "P": "#ffffff"}], "f_yeot": [["................", "................", ".............kk.", "............kAAk", "...........kABk.", "..........kABk..", ".........kABk...", "........kABk....", ".......kABk.....", "......kABk......", ".....kABk.......", "....kABk........", "...kABk.........", "..kABk..........", "..kBk...........", "...k............"], {"k": "#4a2a1e", "A": "#e8b060", "B": "#c08030"}]};for(const id in J){const c=C.find(x=>x.id===id);if(c&&window.__pxi)c.icon=window.__pxi(J[id][0],J[id][1])}})();

// ---- 신발 이펙트(걸을 때): 꽃신=빨간 꽃, 분홍 꽃신=분홍 꽃, 털신=샤샤샥 바람, 신속신=먼지 구름+바람
(function(){const P=[];let last=0,lx=null,ly=null;
 const KIND={feet_shoes:'red',feet_sh_pink:'pink',feet_sh_fur:'wind'};/* 신속신은 잔상(tpl_world sprR) */
 window.__shoeFx=function(g,x,y,dir,walk,t){const W=window.__WEAR_NOW?window.__WEAR_NOW():null,k=W&&KIND[W.feet];const n=performance.now();
  /* 구역마다 좌표 원점이 달라서, 전역 플레이어 위치와의 차이로 맞춤 */const gp=window.__pPos?window.__pPos():{x,y},ox=gp.x-x,oy=gp.y-y;
  if(k&&walk&&n-last>(k==='dash'?45:k==='wind'?70:110)){last=n;const bx=dir===1?6:dir===2?-6:0,by=dir===3?3:dir===0?-2:0;
   P.push({x:gp.x+bx+(Math.random()*6-3),y:gp.y+by-1+(Math.random()*3-1),t0:n,k,d:dir,r:Math.random()})}
  for(let i=P.length-1;i>=0;i--){const q=P[i],life=q.k==='dash'?520:q.k==='wind'?320:800,u=(n-q.t0)/life;if(u>=1){P.splice(i,1);continue}
   const px=Math.round(q.x-ox),py=Math.round(q.y-oy);g.save();g.globalAlpha=1-u;
   if(q.k==='red'||q.k==='pink'){const c=q.k==='red'?'#e2383a':'#f58ab0',l=q.k==='red'?'#ff8a7a':'#ffd0e0',fy=py-Math.round(u*6);
    g.fillStyle=c;g.fillRect(px-1,fy-2,2,1);g.fillRect(px-1,fy+1,2,1);g.fillRect(px-2,fy-1,1,2);g.fillRect(px+1,fy-1,1,2);g.fillStyle=l;g.fillRect(px-1,fy-1,1,1);g.fillStyle='#ffe066';g.fillRect(px,fy,1,1)}
   else{const hz=q.d===1||q.d===2,sg=q.d===1?1:q.d===2?-1:0,sv=q.d===3?1:q.d===0?-1:0,L=Math.round(4+u*6);
    if(q.k==='dash'){/* 먼지 구름 */const rr=1.5+u*3.5;g.fillStyle='#3a3a4c';g.beginPath();g.arc(px+sg*u*8,py-2+sv*u*6-u*2,rr,0,7);g.fill();g.fillStyle='#5a5a70';g.beginPath();g.arc(px+sg*u*8-1,py-3+sv*u*6-u*2,rr*.5,0,7);g.fill()}
    g.fillStyle=q.k==='dash'?'#7ad8ff':'#ffffff';const yy=py-4-Math.round(q.r*8);
    if(hz)g.fillRect(px+(sg>0?0:-L),yy,L,1);else g.fillRect(px-4+Math.round(q.r*8),py-2+(sv>0?0:-L),1,L)}
   g.restore()}};
 /* 신속신 아이콘: 날개 달린 남색 신 */const c=(window.__CAT||[]).find(x=>x.id==='sh_white');if(c&&window.__pxi)c.icon=window.__pxi([
 '................',
 '..........kk....',
 '.........kwwk...',
 '........kwwwwk..',
 '...kkk..kwwwk...',
 '..kcccckkwwk....',
 '.kchhccccck.....',
 '.kccccccccck....',
 'kccccaacccccck..',
 'kcccccccccccck..',
 'kdddddddddddddk.',
 '.kkkkkkkkkkkkkk.',
 '..s..s...s......',
 '.s..s...s.......'],{k:'#10142e',c:'#2c3670',h:'#5ac8f0',d:'#141a38',a:'#f5d049',w:'#e8f6ff',s:'#7ad8ff'});
})();
// ---- 눈사람 선물(눈송이템) 차례
window.__SXG=[{id:'sx_hand_snowdoll',nm:'눈사람 인형',ic:'⛄',need:3},{id:'sx_head_snowhood',nm:'눈사람 탈',ic:'⛄',need:5},{id:'sx_top_snowsuit',nm:'눈사람 옷',ic:'⛄',need:8},{id:'sh_snowman',nm:'눈사람 신발',ic:'👟',need:10},{id:'aura_bless',nm:'눈꽃의 축복',ic:'❄️',need:12}];
/* 관리자: 눈사람 선물 장면 바로 실행(오늘 받은 표시 지우고 필요한 눈송이를 채운 뒤 눈사람 대화 열기) */
window.__adminSnowGift=function(){const g=window.__SXG[LS('sv_qst')||0],k=g?g.need:3;LS('sv_qacc',1);localStorage.removeItem('sv_qsd');if(flakes<k){flakes=k;LS('sv_fl',flakes);hudUp()}window.questUI()};
window.__adminSnowReset=function(){localStorage.removeItem('sv_qst');localStorage.removeItem('sv_qsd');window.toast&&toast('⛄ 눈사람 선물을 처음부터!')};
// ---- 관리자: 상점 물건 전부(눌러서 받기·입기)
window.__adminItems=function(){const C=window.__CAT||[],S=Object.assign({__sx:{items:window.__SXG.map(g=>g.id)}},window.__SHOPD||{}),LSs=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const SH=[['__sx','⛄ 눈송이템 (눈사람 선물)'],['돼지','옷 가게'],['쥐','장신구 상점'],['소','신발 가게'],['호랑이','주막'],['말','교환소'],['간식','간식 가게'],['연가게','연 가게']];
 const ic=c=>{try{return SnowInventory.icon(c.icon)}catch(_){return ''}};
 const html='<div class="ppw"><div class="pp bq adm sh-nopg"><style>.adm h4{margin:.5em 0 .3em;font-family:SVTitle,sans-serif;font-weight:400;color:#8a3a1a;text-align:left}.adm .ag{display:grid;grid-template-columns:repeat(auto-fill,minmax(5.4em,1fr));gap:.35em}.adm .ag button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:.15em;padding:.35em .2em;border-radius:.6em;border:2px solid #e6d3b0;background:#fffaf0;font:inherit;font-size:.78em;line-height:1.25;cursor:pointer;color:#4a2f20;min-width:0;word-break:keep-all}.adm .ag button.on{background:#fbe7a6;border-color:#e0b050}.adm .ag img{width:2.4em;height:2.4em;object-fit:contain;image-rendering:pixelated}.adm .all{margin-left:.5em;font:inherit;font-size:.75em;border-radius:1em;border:2px solid #d9b873;background:#f6ecd8;cursor:pointer}.adm .bq-main{overflow-y:auto;display:block!important}</style><div class="bq-sub">누르면 행낭에 1개 넣고, 입는 물건이면 바로 입어요.</div><div class="bq-main">'+
  SH.map(([k,t])=>{const it=((S[k]||{}).items||[]).map(id=>C.find(c=>c.id===id)).filter(Boolean);return it.length?`<h4>${t}<button class="all" data-s="${k}">전부 받기</button></h4><div class="ag">${it.map(c=>`<button data-id="${c.id}"><img src="${ic(c)}" alt=""><span>${c.nm}</span></button>`).join('')}</div>`:''}).join('')+'</div></div></div>';
 if(!window.__ppOpen('관리자 · 상점 물건',html))return;
 const give=(id,wear)=>{const c=C.find(x=>x.id===id);if(!c)return;const inv=JSON.parse(localStorage.getItem('sv_inv')||'{}');window.__adminGive&&window.__adminGive(id,wear&&c.eq?c:null)};
 document.querySelectorAll('.adm .ag button').forEach(b=>b.onclick=()=>{give(b.dataset.id,1);b.classList.add('on')});
 document.querySelectorAll('.adm .all').forEach(b=>b.onclick=()=>{((S[b.dataset.s]||{}).items||[]).forEach(id=>give(id,0));b.parentNode.nextSibling.querySelectorAll('button').forEach(x=>x.classList.add('on'));window.toast&&toast('🎒 '+b.parentNode.firstChild.textContent+' 물건을 전부 넣었어요!')})};
