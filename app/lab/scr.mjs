import { open } from '../../tools/shot.mjs'; import { readFileSync } from 'node:fs';
const { browser, page } = await open({ width: 360, height: 780, dsf: 1, store: ['xoxo-agents-1', readFileSync('/tmp/xo-store-gA.json', 'utf8')] });
await page.waitForFunction(() => document.getElementById('boot').classList.contains('gone'), null, { timeout: 40000 }); const W = ms => page.waitForTimeout(ms);
const at = async n => console.log(n, await page.evaluate(() => [document.body.dataset.view, scrollY, history.scrollRestoration, history.state?.xo].join()));
await page.evaluate(() => { const s = window.scrollTo; window.scrollTo = (...a) => { console.log('ST', JSON.stringify(a)); s.apply(window, a); }; }); page.on('console', m => /ST/.test(m.text()) && console.log(m.text()));
const tap=q=>page.evaluate(q=>document.querySelector(q).click(),q), gone=()=>page.waitForFunction(() => document.getElementById('boot').classList.contains('gone'), null, { timeout: 40000 });
const real=process.argv[2]==='tap'?q=>page.locator(q).first().tap():tap;
await page.evaluate(() => scrollTo({ top: 400, behavior: 'instant' })); await real('[data-enter=scar]'); await W(500); await gone(); await W(500); await at('scar'); await real('.as'); await W(600); await at('fighter'); await real('[data-act=fightas]'); await W(500); await gone(); await W(800); await at('scar2'); await page.evaluate(()=>history.back()); for (let i = 0; i < 5; i++) { await at('b' + i); await W(200); }
await real('.quick [data-go=away]'); await W(600); await at('away'); await real('.backb'); for (let i = 0; i < 5; i++) { await at('c' + i); await W(200); }
await browser.close();