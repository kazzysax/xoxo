// FALLBACK. Used only until highlights/highlights.js is here (it comes from the stage kit: network/stage/kit/highlights.js).
// It sees no moves and no pictures: it finds the biggest swing and the beat the winner took the lead for good, from record.story alone.
export const fallback = true;
export function highlights({ record }, { most = 3 } = {}) {
  const lead = record.story?.lead ?? [],
    n = lead[0]?.length ?? 0,
    out = [];
  if (n < 2) return out;
  const name = i => record.seats[i].name,
    span = b => ({ from: Math.max(0, b - 2), to: Math.min(n - 1, b + 1), beat: b });
  let big = { d: 0 };
  lead.forEach((row, seat) => {
    for (let b = 1; b < n; b++) if (row[b] - row[b - 1] > big.d) big = { d: row[b] - row[b - 1], b, seat };
  });
  if (record.winner >= 0) {
    // The last beat on which he went from not leading to leading.
    const row = lead[record.winner];
    let b = n - 1;
    while (b > 0 && row[b - 1] > 0) b--;
    out.push({
      kind: 'decided',
      ...span(b),
      seat: record.winner,
      score: 90,
      words: `${name(record.winner)} takes the lead and keeps it.`,
    });
  }
  if (big.d > 0 && big.b !== out[0]?.beat)
    out.push({
      kind: 'swing',
      ...span(big.b),
      seat: big.seat,
      score: Math.min(89, 30 + big.d),
      words: `The biggest swing of the match goes to ${name(big.seat)}.`,
    });
  return out.sort((a, b) => b.score - a.score).slice(0, most);
}
