// HIGHLIGHTS. Every match is a replay, so its best moments can be found and cut without anybody watching it.
// The game says what happened (moments). This file decides what is worth showing, and where a clip begins and ends.
//
// A MOMENT is { S, side, weight, title, before, after }
//   S        the second it happens          side    whose moment it is
//   weight   how good it is, 0 to 10        title   one short line that is true, such as "Down to 12 health. He won."
//   before / after   how many seconds of run-up and of joy it needs (3 and 1.5 if you leave them out)
import { ease } from './timeline.js';

// COMEBACKS come free with any game. leads = how far side 0 is ahead on every beat, -100 to 100, as the plug's lead() gives it.
// Returns null, or who came back, how far behind he was, and the beat on which he took the lead for good.
export function comeback(leads, winner, { least = 20 } = {}) {
  if (winner < 0) return null;
  const mine = leads.map(v => (winner ? -v : v)),
    worst = Math.min(...mine);
  if (worst > -least) return null;
  let turn = mine.length - 1;
  while (turn > 0 && mine[turn - 1] > 0) turn--;
  return { side: winner, behind: -worst, worstBeat: mine.indexOf(worst), turn, late: turn / (mine.length - 1) };
}

// Cuts a match into its best clips, best first. shortest and longest are in seconds; 8 to 15 suits a phone.
export function findHighlights(moments, { length, most = 3, shortest = 8, longest = 15, least = 5 } = {}) {
  const L = [...moments].sort((a, b) => a.S - b.S),
    clips = [];
  for (const top of [...L].sort((a, b) => b.weight - a.weight)) {
    if (top.weight < least || clips.length >= most) break;
    if (clips.some(c => top.S > c.from && top.S < c.to)) continue;
    let from = top.S - (top.before ?? 3),
      to = top.S + (top.after ?? 1.5);
    const inside = [top];
    // other good moments close by come along, while the clip stays short enough. The strongest one stays the title
    for (const m of L.filter(m => m !== top).sort((a, b) => Math.abs(a.S - top.S) - Math.abs(b.S - top.S))) {
      const a = Math.min(from, m.S - Math.min(1.5, m.before ?? 1.5)),
        b = Math.max(to, m.S + (m.after ?? 1.2));
      if (b - a <= longest) {
        from = a;
        to = b;
        inside.push(m);
      }
    }
    if (to - from < shortest) from = to - shortest;
    if (from < 0) {
      to -= from;
      from = 0;
    }
    to = Math.min(to, length);
    from = Math.max(0, Math.min(from, to - shortest));
    const extra = inside.filter(m => m !== top).reduce((a, m) => a + m.weight, 0);
    clips.push({
      from,
      to,
      title: top.title,
      side: top.side,
      at: top.S,
      moments: inside.sort((a, b) => a.S - b.S),
      score: top.weight + Math.min(4, extra * 0.15),
    });
  }
  return clips.sort((a, b) => b.score - a.score);
}

// Turns one clip into a scene of its own: the title over the first seconds, the action, then a closing card.
// It draws the same match, so it needs no new camera and no new sound. root = the element that holds the words.
export class Clip {
  constructor(scene, clip, root, { names, game = '', colours = ['#fff', '#fff'], result = '', card = 2 } = {}) {
    Object.assign(this, { scene, clip, card });
    this.length = clip.to - clip.from + card;
    this.world = scene.world;
    this.camera = scene.camera;
    const el = (cls, text, up) => {
      const e = document.createElement('div');
      e.className = cls;
      e.textContent = text;
      up?.append(e);
      return e;
    };
    this.box = el('sk-clip', '', root);
    this.title = el('sk-clip-title', clip.title, this.box);
    this.title.style.setProperty('--c', colours[clip.side] || '#fff');
    this.end = el('sk-clip-end', '', this.box);
    el('sk-clip-who', names.join(' against '), this.end);
    el('sk-clip-result', result, this.end);
    el('sk-clip-game', game, this.end);
    this.sounds = (scene.sounds || []).filter(([S]) => S >= clip.from && S < clip.to).map(([S, f]) => [S - clip.from, f]);
    if (scene.hum) this.hum = (S, s) => scene.hum(this.time(S), s);
  }
  time(S) {
    return Math.min(this.clip.from + S, this.clip.to);
  }
  draw(S, w, h) {
    this.scene.draw(this.time(S), w, h);
  }
  hud(S, w, h) {
    this.scene.hud?.(this.time(S), w, h);
    this.words(S);
  }
  words(S) {
    const act = this.length - this.card;
    this.title.style.opacity = ease(0.1, 0.35, S) * (1 - ease(3.3, 3.7, S));
    this.title.style.transform = `translateY(${(1 - ease(0.1, 0.4, S)) * 26}px)`;
    const e = ease(act, act + 0.35, S);
    this.end.style.opacity = e;
    this.end.style.transform = `scale(${1.06 - 0.06 * e})`;
  }
}

// THE REEL: the two or three best clips of a match, short, in the order they happened. The end of the match always closes it.
// Unlike findHighlights, every clip is one moment, so it can be titled with one true line.
export function cutReel(moments, { length, most = 3, total = 26, longest = 9, least = 5 } = {}) {
  const span = m => {
    const to = Math.min(length, m.S + (m.after ?? 1.5)),
      from = Math.max(0, m.S - (m.before ?? 3));
    return { from, to, at: m.S, title: m.title, side: m.side, kind: m.kind, rate: m.rate, weight: m.weight };
  };
  const L = moments.map(span).map(c => (c.to - c.from > longest + 3 ? { ...c, from: c.to - longest - 3 } : c)),
    secs = c => (c.to - c.from) / (c.rate ?? 1),
    last = L.reduce((a, c) => (c.at > a.at || (c.at === a.at && c.weight > a.weight) ? c : a), L[0]),
    out = last ? [last] : [];
  let used = last ? secs(last) : 0; // everybody wants to know who won, so the end is always in
  while (out.length < most) {
    let best = null,
      score = 0;
    for (const c of L) {
      if (
        (c.weight < least && out.length) ||
        out.includes(c) ||
        out.some(o => c.from < o.to + 0.4 && c.to > o.from - 0.4) ||
        (out.length && used + secs(c) > total)
      )
        continue;
      const v = c.weight - (out.some(o => o.kind && o.kind === c.kind) ? 2 : 0);
      if (!best || v > score) {
        best = c;
        score = v;
      }
    }
    if (!best) break;
    out.push(best);
    used += secs(best);
  }
  return out.sort((a, b) => a.at - b.at);
}

// WITHOUT A SCREEN. The same question asked of the saved record alone, beat by beat, for a list or a server (chain/MATCH-RECORDS.md, section 4).
// moment = { kind, from, to, beat, seat, score 0..100, words }, best first. No clock, no chance, no page: the same record always gives the same answer.
// It needs only record.story. With frames (the game's own show(state) after every beat) it can also say how much and what.
export function highlights({ record, frames = null }, { most = 3 } = {}) {
  const st = record.story ?? {},
    n = record.seats.length,
    name = i => String(record.seats[i]?.name ?? 'Seat ' + (i + 1)),
    B = st.lead?.[0]?.length ?? frames?.length ?? record.beats ?? 0;
  if (!B) return [];
  const last = B - 1,
    L = [],
    sc = record.scores ?? [],
    num = v => Math.round(v).toLocaleString('en-US'),
    add = (kind, beat, seat, score, words, before = 3, after = 1) =>
      L.push({
        kind,
        from: Math.max(0, beat - before),
        to: Math.min(last, beat + after),
        beat,
        seat,
        score: Math.round(Math.min(100, Math.max(0, score))),
        words,
      }),
    F = frames?.length === B ? frames : null;
  const top = Math.max(...sc),
    won =
      record.winner >= 0 && record.winner !== undefined
        ? record.winner
        : sc.filter(v => v === top).length === 1
          ? sc.indexOf(top)
          : -1,
    second = Math.max(...sc.filter((_, i) => i !== won), 0);
  // the end, and the way back to it
  const mine = won >= 0 ? st.lead?.[won] : null,
    worst = mine ? Math.min(...mine) : 0;
  let turn = last;
  if (mine) while (turn > 0 && mine[turn - 1] > 0) turn--;
  if (won < 0) add('end', last, 0, 74, 'Nobody could be separated at the end.', 5, 0);
  else if (worst <= -20)
    add(
      'comeback',
      last,
      won,
      78 + Math.min(12, -worst / 6) + (8 * turn) / Math.max(1, last),
      `${name(won)} was far behind and still won.`,
      5,
      0,
    );
  else if (n > 2 ? top && (top - second) / top < 0.08 : top - second <= 8)
    add('close', last, won, 84, `${name(won)} won by only ${num(top - second)}.`, 5, 0);
  else
    add(
      'end',
      last,
      won,
      64,
      n > 2 ? `${name(won)} won with ${num(top)}.` : `${name(won)} won, ${num(top)} to ${num(second)}.`,
      5,
      0,
    );
  // the lead changes hands for good, late
  if (mine && worst <= -10 && turn > last * 0.5 && turn < last - 3)
    add('turn', turn, won, 58 + Math.min(14, -worst / 5), `${name(won)} took the lead for good.`);
  // what the frames can tell: a blow, a rent, a bankruptcy
  if (F)
    for (let b = 1; b < B; b++) {
      const a = F[b - 1],
        z = F[b];
      if (a.hp && z.hp && n === 2)
        for (const i of [0, 1]) {
          const d = a.hp[1 - i] - z.hp[1 - i];
          if (d >= 14 && b < last - 1)
            add('blow', b, i, 50 + Math.min(30, (d - 14) * 1.6), `${name(i)} took ${d} health in one beat.`);
        }
      if (z.worth && z.log)
        for (const e of z.log) {
          if (e[0] === 'out')
            add(
              'out',
              b,
              e[2] >= 0 ? e[2] : e[1],
              88,
              e[2] >= 0 ? `${name(e[2])} took everything ${name(e[1])} owned.` : `${name(e[1])} went bankrupt.`,
              2,
            );
          else if (e[0] === 'pay' && e[2] >= 0 && a.worth) {
            const part = e[3] / Math.max(1, a.worth[e[1]]);
            if (part >= 0.19)
              add('pay', b, e[2], 50 + Math.min(34, part * 80), `${name(e[1])} paid ${name(e[2])} ${num(e[3])}.`, 2);
          }
        }
    }
  // what is left when a game tells nothing more: the beats that were worth most
  const V =
    st.value
      ?.flatMap((q, i) => q.map((v, b) => ({ v, b, i })))
      .filter(q => q.v > 0 && q.b < last - 1)
      .sort((a, b) => b.v - a.v || a.b - b.b)
      .slice(0, 6) ?? [];
  for (const [k, q] of V.entries())
    add(
      'swing',
      q.b,
      q.i,
      46 - k * 2,
      `${name(q.i)} gained the most ground here.`.replace('the most', k ? 'a lot of' : 'the most'),
    );
  // best first, no two on the same beats, and a repeat of a kind counts for less. The end is always one of them
  L.sort((a, b) => b.score - a.score || a.beat - b.beat);
  const end = L.find(m => m.beat === last),
    out = [end];
  while (out.length < most) {
    let best = null,
      s = -1;
    for (const m of L) {
      if (out.includes(m) || out.some(o => m.from <= o.to && m.to >= o.from)) continue;
      const v = m.score - 14 * out.filter(o => o.kind === m.kind).length;
      if (v > s) {
        s = v;
        best = m;
      }
    }
    if (!best) break;
    out.push(best);
  }
  return out.sort((a, b) => b.score - a.score || a.beat - b.beat);
}
