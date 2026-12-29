// THE PLUG, version 1. A game is one plain JavaScript file that ends with:  game = { ... }
// It gets no imports, no clock, no network, no files, no random numbers of its own, no wallet, and is never told whose agent is playing.
// The words are in ADD-YOUR-GAME.md. This file is the contract the automatic check holds a game to.
//
// WHAT A GAME MUST PROVIDE
//   manifest             { plug: 1, id, name, version, seats, facts: [names], moves: [names], forced: index or -1, tags: [a TAG per move],
//                          skills: [the game's OWN skills, any names], stage: the 3D scene file, prices: [{ id, what, lofi }], maxBeats, contexts }
//   start(seats)         -> state. seats[i] = { kind, marks, boost, unlocks }: his marks in THIS game's own skills
//   see(state, seat)     -> list of fact numbers that are true for him now
//   open(state, seat)    -> bit mask of the moves he may make. 0 = only the forced move
//   play(state, m, dice, knobs) -> state after everybody's move, m[seat]. dice() gives the next 32-bit number, the only luck there is
//   over(state)          -> null while it runs, or { score: [one number per seat] }. The highest score wins, equal scores are a draw
//   signal(state, seat)  -> [gained, lost, edge, clean] for the beat just played. This is what he learns from
//   lead(state, seat)    -> how far ahead he is, -100 to 100
//   newborn(kind, nature)-> { weights: facts x moves whole numbers, then knobs x senses, loves: [move, move] }
//   show(state)          -> what the 3D stage draws. It never affects a result
// FOR SMOOTH CONTROL (steering, aiming, throttle), add to the manifest  knobs: [names], senses: [names]  and
//   sense(state, seat)   -> one number from -100 to 100 per sense. He sets each knob from -100 to 100 every beat
// OPTIONAL
//   credit(state, seat)  -> [own skill, amount] for the beat, to decide which of the game's own marks he earned
//   seeMove(state, seat) -> [[fact, moveMask], ...] facts that belong to one move ("I just did this", "this continues my combo")
//   lean(state, seat)    -> small push per move from his marks, at most one point (256)
//   read(state, seat)    -> [context, skip], with worth(state, seat, mine, his): lets him use his rival's habits. Two seats only
// The five general skills are not in this list on purpose: the network applies them, and a game never sees them.
export const TAGS = ['bold', 'heavy', 'trick', 'guard', 'slip', 'move', 'rest'];
export const LIMITS = { seats: 8, facts: 64, moves: 31, beats: 200, codeBytes: 262144, weight: 1536, lean: 256, msPerFight: 50, contexts: 32, skills: 12, knobs: 4, senses: 16 };
export function shapeProblems(g, codeBytes = 0) {
  const p = [], m = g?.manifest; if (!m) return ['no manifest']; const need = (ok, t) => { if (!ok) p.push(t); };
  need(m.plug === 1, 'plug version'); need(/^[a-z0-9-]{3,40}$/.test(m.id ?? ''), 'id'); need(/^\d+\.\d+\.\d+$/.test(m.version ?? ''), 'version'); need(Number.isInteger(m.seats) && m.seats >= 2 && m.seats <= LIMITS.seats, 'seats');
  need(m.facts?.length >= 1 && m.facts.length <= LIMITS.facts, 'facts'); need(m.moves?.length >= 2 && m.moves.length <= LIMITS.moves, 'moves'); need(m.forced === -1 || m.forced === m.moves?.length - 1, 'the forced move must be last');
  need(m.tags?.length === m.moves?.length && Array.from(m.tags).every((t, i) => TAGS.includes(t) || i === m.forced), 'one tag per move'); need(m.skills?.length >= 1 && m.skills.length <= LIMITS.skills, 'its own skills');
  need(!m.knobs || (m.knobs.length <= LIMITS.knobs && m.senses?.length >= 1 && m.senses.length <= LIMITS.senses && typeof g.sense === 'function'), 'knobs need senses'); need(typeof m.stage === 'string' && m.stage.length > 0, 'no 3D stage named'); need(Array.isArray(m.prices) || m.prices?.length >= 0, 'prices'); need(Array.from(m.prices ?? []).every(x => x.id && x.what && Number.isInteger(x.lofi) && x.lofi >= 0 && Object.keys(x).length === 3), 'every price must be in LOFI and nothing else');
  need(m.maxBeats >= 1 && m.maxBeats <= LIMITS.beats, 'maxBeats'); need((m.contexts ?? 0) <= LIMITS.contexts, 'contexts');
  for (const f of ['start', 'see', 'open', 'play', 'over', 'signal', 'lead', 'newborn', 'show']) need(typeof g[f] === 'function', 'missing ' + f); need(!g.read || (typeof g.worth === 'function' && m.seats === 2), 'read needs worth and two seats'); need(codeBytes <= LIMITS.codeBytes, 'code too big');
  return p;
}
