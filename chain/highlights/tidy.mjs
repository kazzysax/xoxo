/** Runs a finder and keeps only moments a page can use. Whatever goes wrong in it, the match itself is never touched. */
export function moments(finder, { game, record, frames }, { most = 3, log = () => {} } = {}) {
  try {
    const last = record.beats - 1,
      seats = record.seats.length,
      whole = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
    return Array.from(finder({ game, record, frames }, { most }))
      .filter(
        m =>
          whole(m.from, 0, last) &&
          whole(m.to, m.from, last) &&
          whole(m.beat, m.from, m.to) &&
          whole(m.seat, 0, seats - 1) &&
          Number.isFinite(m.score),
      )
      .slice(0, most)
      .map(m => ({
        kind: String(m.kind).slice(0, 20),
        from: m.from,
        to: m.to,
        beat: m.beat,
        seat: m.seat,
        score: Math.max(0, Math.min(100, Math.round(m.score))),
        words: String(m.words ?? '').slice(0, 200),
      }));
  } catch (e) {
    log('highlights', e.message);
    return [];
  }
}
