// The games in this launch and each game's own rules, exactly as they go on Sui.
// Marks for matches are in tenths: a match uses a tenth of a full bar of energy, so ten of them pay what three paid in the design.
// Scarblade's numbers are copied from sim/v4/mark-rules.json and combo-rules.json. Strengths are from network/strengths.json.
import { readFileSync } from 'node:fs';
const at = f => new URL(f, import.meta.url),
  read = f => readFileSync(at(f), 'utf8'),
  LOFI = 1_000_000_000,
  DAY = 86_400_000;
const combos = JSON.parse(read('scarblade.combos.json')),
  SKILLS = ['Attack', 'Reach', 'Power', 'Defend', 'Dodge', 'Speed', 'Energy'];
const pairs = Object.values(combos.fighters).flatMap(list => list.flatMap(c => c.skills.map(s => SKILLS.indexOf(s))));
if (pairs.length !== 80 || pairs.includes(-1)) throw new Error('combo-rules.json changed shape');
/**
 * What LOFI buys inside a game, the same in every game: skill upgrades at 1 LOFI each, half burned and half sent to the Walrus wallet, and boosters, which come back.
 * The contract fixes the price of an upgrade, and caps an agent's boosters at 50 dollars in one game (move/sources/vault.move).
 * The prices do nothing until the team switches LOFI on.
 */
const LOFI_RULES = {
  burnMarks: 1,
  burnsADay: 2,
  burnPrice: 1 * LOFI,
  boostPrice: 75 * LOFI,
  boostMost: 100,
  boostEach: 30,
  boostWaitMs: 3 * DAY,
};
export const LISTING = [
  {
    name: 'scarblade',
    version: '1.0.0',
    file: 'scarblade.js',
    kinds: 10,
    strengths: [3, 2, 2, 2, 1],
    house: { master: 'The Monk', names: null },
    own: {
      ceiling: 50,
      lead: 15,
      sessionMarks: 3,
      lessonMarks: 1,
      ...LOFI_RULES,
      winMarks: [6, 9, 12],
      margins: [20, 50],
      chosenMarks: 3,
      rivalBelow: 5,
      lossMarks: 3,
      crushedMarks: 9,
      unlockMarks: combos.unlock.kinds.map(k => k.marks),
      unlockLanded: combos.unlock.kinds.map(k => k.land),
      unlockSkills: pairs,
    },
  },
  {
    // Four seats. A clear or crushing gap in final wealth, measured to happen as often as in Scarblade (tests/gaps.mjs).
    name: 'lofi-of-wall-street',
    version: '2.0.0',
    file: 'wall-street.js',
    kinds: 10,
    strengths: [2, 0, 1, 0, 1],
    house: {
      master: 'The Old Trader',
      names: ['Businessman', 'Farmer', 'Rancher', 'Trader', 'Miller', 'Grocer', 'Builder', 'Driver', 'Tailor', 'Clerk'],
    },
    own: {
      ceiling: 50,
      lead: 15,
      sessionMarks: 3,
      lessonMarks: 1,
      ...LOFI_RULES,
      winMarks: [6, 9, 12],
      margins: [1500, 5200],
      chosenMarks: 3,
      rivalBelow: 5,
      lossMarks: 3,
      crushedMarks: 9,
      unlockMarks: [],
      unlockLanded: [],
      unlockSkills: [],
    },
  },
].map(g => ({ ...g, source: read(g.file) }));
