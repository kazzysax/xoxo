// Ten characters. `start` = birth preferences in bits (1 = twice as likely). `t` = temperament, never changes.
import { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, NM } from './engine.mjs';
import { Mind, NF, F, Q } from './mind.mjs';

// Shared common sense every student is born with (scaled by temperament.instinct / 64).
const SENSE = [
  ['rivalOpen', SMASH, 1.5], ['rivalOpen', CUT, 1.6], ['rivalOpen', RAISE, 1.4], ['rivalOpen', THRUST, 1.2], ['rivalOpen', GUARD, -2.5], ['rivalOpen', PARRY, -2.5], ['rivalOpen', DODGE, -2.5],
  ['myStaminaLow', BREATHE, 2.2], ['myStaminaLow', RAISE, -0.8], ['rivalRaised', GUARD, 0.5], ['rivalRaised', PARRY, 0.9], ['rivalRaised', DODGE, 0.9], ['rivalRaised', STEP, 0.7], ['rivalRaised', BREATHE, -1.6], ['rivalRaised', RAISE, -0.8],
  ['always', BREATHE, -1.4], ['always', CUT, -2.2], ['near', CUT, 2.6], ['always', THRUST, 0.6], ['near', THRUST, -0.6], ['always', STEP, 0.5], ['near', STEP, -1.0], ['always', DODGE, -0.9], ['always', PARRY, -0.5],
  ['rivalJustAttacked', PARRY, 0.4], ['rivalJustAttacked', GUARD, 0.2], ['rivalJustDefended', KICK, 0.6], ['again', CUT, -0.6], ['again', THRUST, -0.6], ['again', PARRY, -0.4], ['again', GUARD, -0.3], ['myPostureLow', GUARD, -0.6], ['myPostureLow', DODGE, 0.4],
];
const T = (focus, instinct, learn, docility, pull, hunger, caution, read, forget, flair, love1, love2, patience, nerve) => ({ focus, instinct, learn, docility, pull, hunger, caution, read, forget, flair, love1, love2, patience, nerve });
//                                                                      focus inst learn doci pull hung caut read forg flair love1  love2  patience nerve
export const PERSONAS = [
  { name: 'Avalanche', line: 'One big answer to every question.',        t: T(64, 87, 40, 40, 45, 22, 14, 8, 20, 24, RAISE, SMASH, 215, 150),
    start: [['always', RAISE, 1.5], ['iAmRaised', SMASH, 0.9], ['always', PARRY, -0.8], ['always', KICK, -0.4], ['iAmBehind', RAISE, 0.6]] },
  { name: 'Glacier', line: 'Gives nothing. Waits for you to be tired.',  t: T(66, 100, 34, 30, 45, 16, 18, 8, 20, 16, GUARD, BREATHE, 235, 170),
    start: [['always', GUARD, 1.4], ['always', RAISE, -0.9], ['rivalJustAttacked', PARRY, 0.8], ['rivalStaminaLow', CUT, 1.0], ['rivalStaminaLow', THRUST, 1.0], ['always', BREATHE, 0.5], ['iAmAhead', GUARD, 0.6]] },
  { name: 'Mirror', line: 'Becomes the answer to whoever is in front.',  t: T(56, 37, 60, 80, 20, 18, 18, 22, 40, 6, PARRY, KICK, 215, 128),
    start: [['always', PARRY, 0.3], ['rivalJustAttacked', PARRY, 0.7], ['rivalJustDefended', KICK, 0.7]] },
  { name: 'Trickster', line: 'You saw the sword go up. You saw wrong.',  t: T(56, 40, 52, 45, 30, 18, 16, 14, 30, 30, FEINT, STEP, 205, 128),
    start: [['always', RAISE, 1.3], ['iAmRaised', FEINT, 1.4], ['always', STEP, 0.7], ['always', GUARD, -0.9]] },
  { name: 'Monk', line: 'Breathes. Steps once. Cuts once.',              t: T(78, 42, 36, 60, 45, 16, 20, 10, 20, 12, BREATHE, DODGE, 240, 200),
    start: [['always', DODGE, 1.3], ['always', BREATHE, 0.9], ['rivalRaised', DODGE, 0.6], ['always', RAISE, -0.8], ['always', KICK, -0.5]] },
  { name: 'Gambler', line: 'Losing? Good. Now it gets interesting.',     t: T(44, 51, 64, 50, 25, 24, 8, 6, 60, 20, PARRY, SMASH, 190, 70),
    start: [['always', PARRY, 1.4], ['iAmBehind', RAISE, 1.4], ['iAmBehind', PARRY, 0.7], ['iAmBehind', GUARD, -1.5], ['always', GUARD, -1.0]] },
  { name: 'Shadow', line: 'Never where the last cut landed.',            t: T(64, 85, 40, 45, 45, 16, 22, 14, 25, 24, STEP, THRUST, 220, 150),
    start: [['always', STEP, 0.6], ['always', THRUST, 1.4], ['near', STEP, 0.9], ['near', CUT, -0.7], ['iWasJustHurt', STEP, 0.8], ['always', DODGE, 0.7], ['rivalRaised', STEP, 0.6], ['always', KICK, -0.6]] },
  { name: 'Berserker', line: 'Forward. Always forward.',                 t: T(66, 70, 64, 25, 30, 18, 16, 12, 20, 26, CUT, KICK, 180, 110),
    start: [['always', CUT, 0.5], ['near', CUT, 0.4], ['always', GUARD, -1.6], ['always', DODGE, -1.2], ['always', STEP, 0.5], ['near', STEP, -1.5], ['always', PARRY, -1.0], ['iWasJustHurt', CUT, 0.7], ['again', CUT, 0.4]] },
  { name: 'Scholar', line: 'Writes down everything you do.',             t: T(58, 48, 44, 70, 30, 16, 18, 16, 12, 4, THRUST, PARRY, 230, 140),
    start: [['always', THRUST, 0.8], ['always', GUARD, 0.5], ['late', PARRY, 0.7], ['late', KICK, 0.4]] },
  { name: 'Showman', line: 'Would rather lose well than win ugly.',      t: T(52, 82, 50, 65, 30, 20, 12, 10, 35, 40, KICK, FEINT, 205, 100),
    start: [['always', KICK, 1.1], ['near', KICK, 0.3], ['rivalJustDefended', KICK, 0.6], ['always', STEP, 0.3], ['iAmRaised', FEINT, 0.6], ['iAmAhead', RAISE, 0.9], ['always', GUARD, -0.6]] },
];
export function birth(id, mode = 'lin') {
  const p = PERSONAS[id], m = new Mind(id, p.t, 'lin');
  const add = (list, k) => { for (const [f, mv, bits] of list) m.anchor[mv * NF + F[f]] += Math.round(bits * Q * k / 64); };
  add(SENSE, p.t.instinct); add(p.start, 64);
  if (mode === 'lin') return m.sync();
  // same character written into the big table (hp, hurt and late features cannot be expressed there)
  const tab = new Mind(id, p.t, 'tab');
  for (let near = 0; near < 2; near++) for (let me = 0; me < 2; me++) for (let r = 0; r < 3; r++) for (let sl = 0; sl < 2; sl++) for (let rl = 0; rl < 2; rl++) for (let pl = 0; pl < 2; pl++) for (let l = 0; l < 3; l++) {
    const row = ((((((near * 2 + me) * 3 + r) * 2 + sl) * 2 + rl) * 2 + pl) * 3 + l);
    const on = ['always', near && 'near', me && 'iAmRaised', r === 1 && 'rivalRaised', r === 2 && 'rivalOpen', sl && 'myStaminaLow', rl && 'rivalStaminaLow', pl && 'myPostureLow', l === 1 && 'rivalJustAttacked', l === 2 && 'rivalJustDefended'].filter(Boolean);
    for (let a = 0; a < NM; a++) { let v = 0; for (const f of on) v += m.anchor[a * NF + F[f]]; tab.anchor[a * tab.nf + row] = v; }
  }
  return tab.sync();
}
export const FIELD = () => PERSONAS.map((_, i) => birth(i));
