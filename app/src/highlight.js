// The highlight of a duel: the one moment worth watching when you come back.
//
//   highlight(rec, me = 0) -> { title, line, from, to }
//     rec    a duel as net.js films it: { names: [him, rival], win: 0 | 1 | -1, ko, hp: [end, end],
//            beats: [{ m, dmg: [he took from the rival, the rival took from him], hp: [after, after], done, ... }],
//            combos: [[{ name, seq, tier }], [...]] }
//     me     which of the two is our agent
//     title  2 to 4 words
//     line   one or two short sentences in his own voice, with the real numbers
//     from, to   the first and last beat to show, both counted in, 3 to 6 beats
//
// THIS IS THE STAND-IN. A better finder replaces the body of this one function: net.js calls nothing else, and it calls it
// once a match, when the match is written down. The answer is kept with the match, so old matches keep their old highlight.
const LEAST = 3, MOST = 6;
/** From beat a to beat b, made at least 3 and at most 6 long, never past either end. */
const cut = (a, b, n) => { let from = Math.max(0, a), to = Math.min(n - 1, b); if (to - from + 1 > MOST) from = to - MOST + 1; while (to - from + 1 < LEAST && (from > 0 || to < n - 1)) { if (from > 0) from--; else to++; } return { from, to }; };
const total = (B, i, a, b) => { let t = 0; for (let k = a; k <= b; k++) t += B[k].dmg[i]; return t; };
/** The few beats in which seat i took most from the other, less what it cost him. */
function swing(B, i) {
  let best = { a: 0, b: 0, net: -1, took: 0, lost: 0 };
  for (let a = 0; a < B.length; a++) for (let b = a; b < Math.min(B.length, a + 4); b++) {
    const took = total(B, i, a, b), lost = total(B, 1 - i, a, b);
    if (took - lost > best.net) best = { a, b, net: took - lost, took, lost };
  }
  return best;
}

export function highlight(rec, me = 0) {
  const B = rec.beats, n = B.length, you = 1 - me, rival = rec.names[you], found = [];
  const add = (worth, title, line, a, b) => found.push({ worth, title, line, ...cut(a, b, n) });
  const won = rec.win === me, lost = rec.win === you, end = `${rec.hp[me]} to ${rec.hp[you]}`;

  // he was well behind, and still won: the beat in which he passed the rival for the last time
  let gap = 0; B.forEach(b => { gap = Math.max(gap, b.hp[you] - b.hp[me]); });
  if (won && gap >= 15) {
    let turn = n - 1; while (turn > 0 && B[turn - 1].hp[me] > B[turn - 1].hp[you]) turn--;
    add(100 + gap, 'The comeback', `I was ${gap} health behind ${rival}. This is where I passed, and I won ${end}.`, turn - 2, turn + 1);
  }
  // the blow that ended it
  const last = B[n - 1];
  if (rec.ko && won) add(60 + last.dmg[me], last.done?.[me] >= 0 ? 'The combo finish' : 'The finishing blow', `${last.dmg[me]} health with the last one. ${rival} was done, and I still had ${rec.hp[me]}.`, n - 4, n - 1);
  if (rec.ko && lost && last.dmg[you]) add(40 + last.dmg[you], 'The blow that beat me', `${rival} took my last ${last.dmg[you]} health here. This is the one to study.`, n - 4, n - 1);
  // a whole combo, landed
  B.forEach((b, k) => {
    const c = b.done?.[me] >= 0 ? rec.combos?.[me]?.[b.done[me]] : null; if (!c) return;
    const a = k - c.seq.length + 1, took = total(B, me, Math.max(0, a), k);
    if (took >= 8) add(48 + took + (lost ? 14 : 0), 'A whole combo', `${c.name}, all ${c.seq.length} moves of it. It took ${took} health from ${rival}.`, a, k);
  });
  // the biggest swing, his way if he won, the rival's if he lost
  const s = swing(B, lost ? you : me);
  if (s.took) lost
    ? add(35 + s.net, 'Where I lost it', `${rival} took ${s.took} health from me in ${s.b - s.a + 1} move${s.b > s.a ? 's' : ''}. I took ${s.lost} back.`, s.a - 1, s.b)
    : add(35 + s.net, won ? 'Where I won it' : 'The big swing', `I took ${s.took} health from ${rival} in ${s.b - s.a + 1} move${s.b > s.a ? 's' : ''} and lost ${s.lost}.`, s.a - 1, s.b);
  if (!found.length) add(0, 'The last moves', `Nothing got through. It ended ${end}.`, n - 4, n - 1);
  const { title, line, from, to } = found.sort((x, y) => y.worth - x.worth)[0];
  return { title, line, from, to };
}
