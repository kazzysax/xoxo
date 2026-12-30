// Walks down the first page a screen at a time: node lab/look.mjs W H -> /tmp/look-W-N.png
import { open } from '../../tools/shot.mjs'; const [,, w, h, from = 0, to = 99] = process.argv;
const { browser, page, errors } = await open({ width: +w, height: +h, dsf: 1, touch: +w < 700 });
await page.waitForFunction(() => document.getElementById('boot').classList.contains('gone'), null, { timeout: 40000 });
const H = await page.evaluate(() => document.documentElement.scrollHeight); console.log('height', H, 'sideways', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth));
let n = 0; for (let y = 0; y < H; y += h - 80, n++) { if (n < from || n > to) continue; await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(1800); await page.screenshot({ path: `/tmp/look-${w}-${String(n).padStart(2, '0')}.png` }); }
console.log(n, errors.length ? [...new Set(errors)] : 'no errors'); await browser.close();
