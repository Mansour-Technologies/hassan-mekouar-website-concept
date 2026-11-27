// Renders the original Open Graph image (1200x630) to public/og.png — typographic, no photo of the teacher.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const f = (p) => 'data:font/woff2;base64,' + readFileSync(resolve('node_modules', p)).toString('base64');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:S;font-weight:400 900;src:url(${f('@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2')})}
@font-face{font-family:X;font-style:italic;src:url(${f('@fontsource/stix-two-text/files/stix-two-text-latin-400-italic.woff2')})}
@font-face{font-family:X;font-style:normal;src:url(${f('@fontsource/stix-two-text/files/stix-two-text-latin-400-normal.woff2')})}
@font-face{font-family:H;src:url(${f('@fontsource/gochi-hand/files/gochi-hand-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#c9ccd2;font-family:S;color:#12151f;position:relative;overflow:hidden}
.top{position:absolute;top:0;left:0;right:0;height:50px;display:flex;align-items:center;justify-content:center;font-size:19px;background:linear-gradient(#dcdee2,#c9ccd2);border-bottom:1px solid #b3b7be}
.board{position:absolute;left:36px;right:36px;top:72px;bottom:44px;background:linear-gradient(115deg,transparent 0 60%,rgba(255,255,255,.8) 65%,transparent 72%),linear-gradient(#fdfdfb,#f1f2ef);border:10px solid #b6bac1;box-shadow:inset 0 0 40px rgba(0,0,0,.05)}
.tray{position:absolute;left:70px;right:70px;bottom:30px;height:14px;background:linear-gradient(#d9dbdf,#9da1a9);border-radius:0 0 5px 5px}
.handle{position:absolute;left:50px;top:24px;font-family:H;font-size:34px;color:#b8312a;border-bottom:3px solid rgba(184,49,42,.55)}
.k{position:absolute;left:52px;top:92px;font-size:20px;letter-spacing:.16em;text-transform:uppercase;font-weight:650;color:#444a58}
h1{position:absolute;left:46px;top:122px;line-height:.84;letter-spacing:-.045em}
h1 small{display:block;font-weight:700;font-size:62px;letter-spacing:-.035em}
h1 b{display:block;font-weight:900;font-size:120px;text-transform:uppercase}
.ul{position:absolute;left:40px;top:296px;width:610px;height:22px}
.lv{position:absolute;left:52px;top:338px;display:flex;gap:18px;align-items:center;font-weight:800;font-size:26px}
.lv span{border:2.5px solid #1d4f9e;color:#163c79;padding:4px 14px;transform:rotate(-1deg)}
.motto{position:absolute;left:52px;top:400px;font-family:H;font-size:40px;color:#1d4f9e}
.def{position:absolute;right:40px;top:120px;font-family:X;font-size:24px;border:2.5px solid #1d4f9e;padding:14px 20px;transform:rotate(-.6deg)}
.q{position:absolute;right:48px;top:214px;font-family:H;font-size:30px}
.calc{position:absolute;right:46px;top:276px;font-family:X;font-size:26px;color:#12151f;text-align:right;line-height:1.6}
.calc em{font-style:italic}
.ok{font-family:H;color:#b8312a;font-size:30px}
</style></head><body>
<div class="top">Concept de site internet proposé par Mansour Technologies — Démonstration non officielle</div>
<div class="board">
 <div class="handle">Mekouar Maths</div>
 <div class="k">Mathématiques · Professeur</div>
 <h1><small>Hassan</small><b>Mekouar</b></h1>
 <svg class="ul" viewBox="0 0 640 22"><path d="M4 14 C 160 6, 380 5, 636 9" fill="none" stroke="#b8312a" stroke-width="7" stroke-linecap="round"/></svg>
 <div class="lv"><span>2 BAC</span><span>1 BAC SM</span></div>
 <div class="motto">Comprendre, s’entraîner, réussir.</div>
 <div class="def"><em>f</em> continue en <em>a</em> ⇔ lim <em>f</em>(<em>x</em>) = <em>f</em>(<em>a</em>)</div>
 <div class="q"><em style="font-family:X">f</em> est-elle continue en 1 ?</div>
 <div class="calc">lim (<em>x</em> + 1) = 2 = <em>f</em>(1)<br><span class="ok">donc f est continue en 1.</span></div>
</div>
<div class="tray"></div>
</body></html>`;
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('og.png written');
