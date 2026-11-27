// Visual QA capture: node tools/shots.mjs <baseUrl> <outDir> [prefix]   (ONLY=a,b to filter)
import { chromium } from '@playwright/test';
const [base, out, prefix = ''] = process.argv.slice(2);
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const D = { width: 1440, height: 900 }, M = { width: 375, height: 812 };
async function revealAll(p) { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 90)); } window.scrollTo({ top: 0, behavior: 'instant' }); }); await p.waitForTimeout(2600); }
const to = (id) => async (p) => { await p.evaluate((i) => { document.getElementById(i).scrollIntoView({ behavior: 'instant' }); }, id); await p.waitForTimeout(2800); };
const shot = async (name, vp, opts = {}, before) => {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: vp.width < 500 ? 2 : 1 });
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(base, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1600);
  if (before) await before(p);
  await p.screenshot({ path: `${out}/${prefix}${name}.png`, fullPage: !!opts.full });
  if (errs.length) console.log(name, 'ERRORS', errs);
  await p.close();
};
const jobs = [
  ['desktop-hero', D], ['mobile-hero', M],
  ['desktop-full', D, { full: true }, revealAll], ['mobile-full', M, { full: true }, revealAll],
  ['mobile-nav', M, {}, async (p) => { await p.click('[data-menu-open]'); await p.waitForTimeout(500); }],
  ['desktop-about', D, {}, to('professeur')], ['mobile-about', M, {}, to('professeur')],
  ['desktop-methode', D, {}, to('methode')], ['mobile-methode', M, {}, to('methode')],
  ['desktop-services', D, {}, to('programme')], ['mobile-services', M, {}, to('programme')],
  ['desktop-content', D, {}, to('videos')], ['mobile-content', M, {}, to('videos')],
  ['desktop-study', D, {}, to('etudier')],
  ['desktop-contact', D, {}, to('contact')], ['mobile-contact', M, {}, to('contact')],
];
const only = process.env.ONLY?.split(',');
for (const [n, vp, o, fn] of jobs) { if (only && !only.includes(n)) continue; await shot(n, vp, o, fn); }
await b.close();
console.log('done');
