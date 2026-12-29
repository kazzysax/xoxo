// The combo list. own = a 4-bit number: which of his four combos a fighter owns (bit 0,1 = two hits, bit 2 = three hits, bit 3 = finisher).
import { CUT, THRUST, RAISE, SMASH, FEINT, GUARD, PARRY, DODGE, KICK, STEP, BREATHE, ENERGY } from './engine.mjs';
export const TIERS = [{ marks: 5, land: 10, name: 'first pair' }, { marks: 10, land: 10, name: 'second pair' }, { marks: 25, land: 20, name: 'three hits' }, { marks: 40, land: 30, name: 'finisher' }]; // marks in BOTH skills; land = clean landings in training;
const A = 0, R = 1, P = 2, D = 3, G = 4, S = 5, E = 6; // Attack Reach Power Defend doDGe Speed Energy
export const tierOwn = v => TIERS.reduce((o, t, k) => o | (v >= t.marks ? 1 << k : 0), 0); // an evenly trained fighter at this level
export const COMBOS = [
  /* Samurai     */ [['Return Cut', [PARRY, CUT], D, A], ['Cut and Point', [CUT, THRUST], A, R], ['Answer, Cut, Point', [PARRY, CUT, THRUST], D, R], ['Mirror Fall', [PARRY, CUT, KICK], D, A]],
  /* Ronin       */ [['False Blade', [FEINT, CUT], S, A], ['Boot and Blade', [KICK, THRUST], A, R], ['Twin Storm', [FEINT, CUT, CUT], S, A], ['Crossing Swallows', [KICK, THRUST, CUT], A, R]],
  /* Ninja       */ [['Step and Throw', [STEP, THRUST], S, R], ['Empty Hand', [FEINT, THRUST], S, R], ['Three Lies', [FEINT, STEP, THRUST], S, R], ['Vanishing Star', [DODGE, STEP, THRUST], G, R]],
  /* Spearman    */ [['Slip and Stab', [DODGE, THRUST], G, R], ['Long Step', [STEP, THRUST], S, R], ['Two Tides', [STEP, THRUST, THRUST], S, R], ['Dragon Tail', [THRUST, STEP, THRUST], R, S]],
  /* Archer      */ [['Push and Shoot', [KICK, THRUST], A, R], ['Steady Shot', [BREATHE, THRUST], E, R], ['Running Fire', [STEP, THRUST, THRUST], S, R], ['Turn and Loose', [CUT, STEP, THRUST], A, R]],
  /* Mage Knight */ [['Door of Light', [THRUST, CUT], R, A], ['Spark', [BREATHE, THRUST], E, R], ['Falling Star', [THRUST, CUT, KICK], R, A], ['Comet', [BREATHE, THRUST, THRUST], E, R]],
  /* Berserker   */ [['Charge', [STEP, CUT], S, A], ['Run Through', [THRUST, CUT], R, A], ['Run Down', [STEP, CUT, CUT], S, A], ['Red Mist', [THRUST, CUT, CUT], R, A]],
  /* Monk        */ [['Slip Kick', [DODGE, KICK], G, A], ['Breath and Heel', [BREATHE, KICK], E, A], ['Slip, Palm, Kick', [DODGE, CUT, KICK], G, A], ['Still Water', [BREATHE, DODGE, KICK], E, G]],
  /* Assassin    */ [['Behind You', [DODGE, CUT], G, A], ['Bluff', [FEINT, CUT], S, A], ['Double Down', [FEINT, CUT, CUT], S, A], ['Last Card', [PARRY, CUT, CUT], D, A]],
  /* Paladin     */ [['Shield Shove', [GUARD, KICK], D, A], ['Stand and Swing', [GUARD, CUT], D, A], ['Judgement', [GUARD, KICK, CUT], D, A], ['Cathedral Bell', [GUARD, CUT, KICK], D, A]],
].map(l => l.map(([name, seq, a, b], tier) => ({ name, seq, skills: [a, b], tier })));
// Per cent added to damage and balance damage on the 2nd and 3rd move. ADJ: one number per combo kind and fighter (pairs, three hits, finisher),
// set by tunecombo.mjs at 10, 25 and 50 marks, so no combo list wins too much at any level.
export const BONUS = [[0, 10], [0, 10], [0, 10, 25], [0, 10, 40]];
export const ADJ = [[7, 10, 19, 0, 27, -6, 5, -30, -16, -29], [-30, 15, -30, -21, -24, 1, 31, -30, -29, -19], [-30, 24, -30, 19, 15, 32, 15, -30, -24, -9]].map(a => Int32Array.from(a));
const seqLen = c => c.seq.length;
export function combosFor(id, own) {
  return COMBOS[id].filter((c, k) => own >> k & 1).map(c => { const b = BONUS[c.tier]; const v = c.seq.map((_, i) => i === 0 ? 0 : (i === seqLen(c) - 1 ? b[b.length - 1] : b[1]) + ADJ[Math.max(0, c.tier - 1)][id]); return { ...c, bonus: v }; });
}
// The skill he should work on for his next combo: the weaker of its two skills, or -1. One of his three daily marks goes there.
export function goal(id, trained) { let b = -1, need = 1e9; COMBOS[id].forEach(c => { const g = c.skills.map(s => TIERS[c.tier].marks - trained[s]), sum = Math.max(0, g[0]) + Math.max(0, g[1]); if (sum > 0 && sum < need) { need = sum; b = g[0] > g[1] ? c.skills[0] : c.skills[1]; } }); return b; }
// trained = his seven trained marks, WITHOUT boosters. Which combos may he start to practise?
export const open = (id, trained) => COMBOS[id].reduce((o, c, k) => o | (c.skills.every(s => trained[s] >= TIERS[c.tier].marks) ? 1 << k : 0), 0);
