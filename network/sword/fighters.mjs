// Kazzysax's ten fighters. Each = a weapon (what reach does) + a temperament (how he thinks) + seven skills (how well he does it).
import { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY, OPEN, SKILL_OF } from './engine.mjs';
import { NF, F, Q } from './mind.mjs';
import { COMBOS, combosFor } from './combos.mjs';
import { birth as born, PERSONAS } from './personalities.mjs';
const P = Object.fromEntries(PERSONAS.map((p, i) => [p.name, i]));
// far / near: damage per cent at that distance. x: extra per cent on single moves. take: per cent of damage taken while doing a move.
// bal: one overall damage number per weapon, set by tune.mjs so that no weapon wins too much.
export const FIGHTERS = [
  { name: 'Samurai',     weapon: 'Katana',       mind: 'Mirror',    far: 100, near: 100, x: { [PARRY]: 115 }, take: {} },
  { name: 'Ronin',       weapon: 'Dual katanas', mind: 'Showman',   far: 85,  near: 108, x: { [CUT]: 120, [KICK]: 105 }, take: { [GUARD]: 115 } },
  { name: 'Ninja',       weapon: 'Shuriken',     mind: 'Trickster', far: 125, near: 88,  x: { [FEINT]: 112 }, take: { [DODGE]: 80 } },
  { name: 'Spearman',    weapon: 'Spear',        mind: 'Shadow',    far: 120, near: 88,  x: { [THRUST]: 115 }, take: {} },
  { name: 'Archer',      weapon: 'Bow',          mind: 'Scholar',   far: 122, near: 82,  x: { [THRUST]: 110 }, take: { [STEP]: 70 } },
  { name: 'Mage Knight', weapon: 'Magic sword',  mind: 'Avalanche', far: 100, near: 92,  x: { [ENERGY]: 135 }, take: {} },
  { name: 'Berserker',   weapon: 'Greatsword',   mind: 'Berserker', far: 95,  near: 105, x: { [SMASH]: 125, [CUT]: 106 }, take: { [DODGE]: 115 } },
  { name: 'Monk',        weapon: 'Bare hands',   mind: 'Monk',      far: 50,  near: 108, x: { [KICK]: 130 }, take: { [DODGE]: 60 }, regen: 1 },
  { name: 'Assassin',    weapon: 'Daggers',      mind: 'Gambler',   far: 65,  near: 112, x: { [FEINT]: 120 }, take: { [DODGE]: 70 } },
  { name: 'Paladin',     weapon: 'Hammer',       mind: 'Glacier',   far: 90,  near: 100, x: { [SMASH]: 120 }, take: { [GUARD]: 65, [STEP]: 115 } },
];
export const BAL = Int32Array.from([95, 104, 94, 87, 92, 107, 104, 100, 105, 105]);
// How strongly each skill counts: per cent at 100 marks above/below 50. Tuned so +30 in any one skill is worth about the same.
export const K = { off: [36, 20, 60, 20, 20, 24, 10], shake: 130, lean: 4 };
export const FLAT = v => new Array(7).fill(v);
export function loadout(id, sk) {
  const f = FIGHTERS[id], off = [new Int32Array(13), new Int32Array(13)], take = new Int32Array(13), lean = new Int32Array(13), avg = Math.trunc(sk.reduce((a, b) => a + b, 0) / 7);
  for (let m = 0; m < 13; m++) { const k = SKILL_OF[m], up = sk[k] - 50;
    for (let n = 0; n < 2; n++) off[n][m] = Math.trunc(Math.trunc((n ? f.near : f.far) * (f.x[m] ?? 100) / 100) * BAL[id] / 100 * (100 + K.off[k] * up / 50) / 100);
    const def = m === GUARD || m === PARRY || m === DODGE || m === STEP || m === BREATHE;
    take[m] = m === OPEN ? 100 : Math.trunc((f.take[m] ?? 100) * (def ? 100 - 2 * K.off[k] * up / 50 : 100) / 100);
    lean[m] = m === OPEN ? 0 : (sk[k] - avg) * K.lean;
  }
  // Passives keep the quiet skills worth buying: Defend softens every hit, Dodge gives breath, Speed... see README
  const all = Math.trunc(100 - (K.guardAll ?? 0) * (sk[3] - 50) / 50 - (K.dodgeAll ?? 0) * (sk[4] - 50) / 50 - (K.speedAll ?? 0) * (sk[5] - 50) / 50);
  return { off, take, all, shake: Math.trunc(100 + K.shake * (sk[2] - 50) / 50), lean, charge: Math.trunc(100 + 2 * K.off[6] * (sk[6] - 50) / 50), regen: f.regen ?? 0 };
}
export function make(id, sk = FLAT(50), own = 0) {
  const m = born(P[FIGHTERS[id].mind]); m.id = id; const w = (f, mv, bits) => { m.anchor[mv * NF + F[f]] += Math.round(bits * Q); };
  w('always', ENERGY, 0.6); w('rivalOpen', ENERGY, 1.2); w('rivalEnergyReady', GUARD, 0.4); w('rivalEnergyReady', DODGE, 0.5); // common sense about the special
  if (FIGHTERS[id].far > 110) { w('near', STEP, 1.0); w('always', THRUST, 0.4); }                                            // long weapons like space
  if (FIGHTERS[id].far < 80) { w('always', STEP, 0.9); w('near', STEP, -1.6); w('always', THRUST, -0.5); }                   // short weapons like closing in
  for (let mv = 0; mv < 12; mv++) w('myComboNext', mv, 2.0);                                                                  // born wanting to finish what he started
  m.own = own; return setSkills(m, sk);
}
export function setSkills(m, sk) { m.sk = [...sk]; m.load = loadout(m.id, sk); m.load.combos = combosFor(m.id, m.own ?? 0); return m.sync(); }
export const copy = m => { const c = m.clone(); c.sk = [...m.sk]; c.own = m.own; return c; };
export const HOUSE = (v = 50, own = 0) => FIGHTERS.map((_, i) => make(i, FLAT(v), own));
export const give = (m, own) => { m.own = own; return setSkills(m, m.sk); };
