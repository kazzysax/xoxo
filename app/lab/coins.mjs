// The small turning LOFI coin (pack/art/lofi-turn.webp), and the still first picture of the hero (pack/art/hero-1*.webp), taken from the live 3D. Make them again after the coin's face (art/lofi-face.webp), the agent or the hero changes:
// node app.mjs, then node lab/coins.mjs coins|hero|hero-s <out.png> (then save as webp)
process.env.DIST = new URL('../dist-app', import.meta.url).pathname; const { open } = await import('../../tools/shot.mjs'); import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const [, , what, to] = process.argv, [w, h, dsf] = what === 'hero' ? [1800, 860, 1] : [390, 780, 1.6], { browser, page, errors } = await open({ width: w, height: h, dsf, touch: what !== 'hero' });
await page.waitForFunction(() => window.first?.lands.hero?.b, null, { timeout: 60000 });
const url = what === 'coins' ? await page.evaluate(async f => { const m = await import('./' + f); return m.coinStrip(); }, readdirSync(process.env.DIST).find(f => /^part-/.test(f) && /coinStrip/.test(readFileSync(process.env.DIST + '/' + f, 'utf8'))))
  : await page.evaluate(() => { const d = first.lands.hero, c = d.canvas; first.clock.manual = 3.5; d.draw(3.5); return [c.width, c.height, c.toDataURL('image/png')].at(-1); });
writeFileSync(to, Buffer.from(url.split(',')[1], 'base64')); console.log(what, errors); await browser.close();
