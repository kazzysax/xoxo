import { poster, BoardShow, AtlasMap, Display, fonts, clock, drawAll } from './world.js'; import FS from './wall-show.json'; import SHOW from './show.json'; import * as N from './net.js';
const cap = s => s[0] + s.slice(1).toLowerCase();
window.lab = { poster, async make(who, mode, w, h, pal) { clock.manual = 0; const c = document.createElement('canvas'); c.style.cssText = `display:block;width:${w}px;height:${h}px`; document.body.append(c); await fonts();
  if (mode === 'board') { await fonts(); this.d = new BoardShow(c, { pal, thoughts: FS.map(f => ({ odds: f.odds, pick: f.move })) }); this.c = c; return; }
  if (mode === 'map') { this.d = new AtlasMap(c, { id: 'XO 0412' }); this.c = c; await this.d.ready; return; }
  const th = who === 'wall' ? FS.map(f => ({ odds: f.odds, pick: f.move })) : [{ odds: [['PARRY', 47], ['DODGE', 31], ['CUT', 12]], pick: 'PARRY' }, { odds: [['CUT', 41], ['THRUST', 30], ['KICK', 18]], pick: 'CUT' }];
  this.d = new Display(c, { who, mode, pal, thoughts: th, name: m => N.MOVE_NAME[m] ?? cap(m), off: mode === 'hero' ? 0.42 : 0 }); this.c = c; await this.d.ready; }, at(t) { this.d.draw(t); return this.c.toDataURL('image/png'); } };
