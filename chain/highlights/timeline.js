// TIME. A scene is a pure function of one number, S: the seconds since it began. Nothing here remembers the last frame.
// That is what lets a visitor open the page in the middle and see what everybody else sees.
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (a, b, t) => {
  t = clamp((t - a) / (b - a || 1e-9));
  return t * t * (3 - 2 * t);
}; // 0 before a, 1 after b, soft in between
export const between = (from, to, t, soft = 0.12) => ease(from, from + soft, t) * (1 - ease(to - soft, to, t)); // on during from..to

// The engine speaks once a beat. Curve draws a smooth line through its numbers and is EXACTLY the engine's number on every beat.
// It never overshoots, so a car or a health bar can't show a value the engine never had.
export class Curve {
  constructor(values) {
    const v = (this.v = Float64Array.from(values)),
      n = v.length,
      s = (this.s = new Float64Array(n));
    for (let i = 0; i < n; i++) {
      const a = i ? v[i] - v[i - 1] : v[1] - v[0],
        b = i < n - 1 ? v[i + 1] - v[i] : a;
      s[i] = a * b <= 0 ? 0 : Math.sign(a) * Math.min(Math.abs(a + b) / 2, 3 * Math.abs(a), 3 * Math.abs(b));
    }
  }
  at(b) {
    const { v, s } = this,
      n = v.length;
    if (n < 2 || b <= 0) return v[0];
    if (b >= n - 1) return v[n - 1];
    const i = Math.floor(b),
      t = b - i,
      u = 1 - t;
    return v[i] * (1 + 2 * t) * u * u + s[i] * t * u * u + v[i + 1] * t * t * (3 - 2 * t) - s[i + 1] * t * t * u;
  }
  rate(b) {
    return (this.at(b + 0.05) - this.at(b - 0.05)) / 0.1;
  }
  // the same line, blurred over w beats: for cameras and leaning, never for where a thing is
  soft(b, w = 1) {
    let a = 0;
    for (let k = -3; k <= 3; k++) a += this.at(b + (k * w) / 3) * (4 - Math.abs(k));
    return a / 16;
  }
}

// SLOW MOTION as a map between two clocks: U is time in the game, S is time on the screen.
// moments: [{ at, before, after, rate }] in game time. rate .3 = three times slower. They must not overlap.
export class Warp {
  constructor(length, moments = []) {
    const cuts = [];
    let from = 0;
    for (const m of [...moments].sort((a, b) => a.at - b.at)) {
      const a = Math.max(from, m.at - m.before),
        b = Math.min(length, m.at + m.after);
      if (b <= a) continue;
      if (a > from) cuts.push([from, a, 1]);
      cuts.push([a, b, m.rate]);
      from = b;
    }
    if (from < length) cuts.push([from, length, 1]);
    let S = 0;
    this.cuts = cuts.map(([a, b, r]) => {
      const c = { a, b, r, S };
      S += (b - a) / r;
      return c;
    });
    this.length = S;
  }
  toS(u) {
    const c = this.cuts.find(c => u <= c.b) ?? this.cuts.at(-1);
    return c.S + (u - c.a) / c.r;
  }
  toU(S) {
    let c = this.cuts[0];
    for (const x of this.cuts) if (x.S <= S) c = x;
    return c.a + (S - c.S) * c.r;
  }
  rate(S) {
    let r = 1;
    for (const x of this.cuts) if (x.S <= S) r = x.r;
    return r;
  }
}

// LIVE WITHOUT A SERVER. The day is cut into slots of equal length. The slot's number is the seed, so every phone works out
// the same match, and the clock says how far into it we are. seconds must be longer than your longest scene.
export class Slots {
  constructor({ seconds, start = 0, now = Date.now }) {
    Object.assign(this, { ms: seconds * 1000, start, now });
  }
  current() {
    const t = this.now() - this.start,
      n = Math.floor(t / this.ms);
    return { n, S: (t - n * this.ms) / 1000, next: this.ms / 1000 - (t - n * this.ms) / 1000 };
  }
}
// The visitor's own clock may be wrong. Pass any file of your own site; the server's answer carries the right time.
export async function trueNow(url) {
  try {
    const r = await fetch(url, { cache: 'no-store' }),
      d = Date.parse(r.headers.get('date') || '');
    const off = d && Math.abs(d - Date.now()) > 2500 ? d - Date.now() : 0;
    return () => Date.now() + off;
  } catch {
    return Date.now;
  }
}
