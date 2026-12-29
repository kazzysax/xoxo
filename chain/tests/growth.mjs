// Writes move/tests/growth_tests.move: 20 agents and 6,000 steps from the design's own code (growth-vectors.json).
// The Move test plays every step in the contract and must reach the same levels, points and bests after each one.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const all = JSON.parse(readFileSync(new URL('growth-vectors.json', import.meta.url))),
  WHAT = ['session', 'loss', 'win'];
const one = steps => {
  const days = new Map(),
    out = [];
  for (const s of steps) {
    if (!days.has(s.day)) days.set(s.day, { strength: s.strength, middle: s.middle, does: [] });
    days.get(s.day).does.push(WHAT.indexOf(s.what) * 6 + (s.blame ?? 5));
    out.push(...s.general, ...s.points.flatMap(p => [p & 255, p >> 8]), ...s.best, +s.paid);
  }
  const bytes = [...days.values()].flatMap((d, i) => {
    if (d.middle !== 10 + Math.trunc((i + 1) / 2) || d.does.length !== 5) throw new Error('shape');
    return [...d.strength, ...d.does];
  });
  return [Buffer.from(bytes).toString('hex'), createHash('sha256').update(Buffer.from(out)).digest('hex')];
};
const v = all.map(one);
writeFileSync(
  new URL('../move/tests/growth_tests.move', import.meta.url),
  `/// Written by tests/growth.mjs from the design's own code. Don't edit by hand.
/// 20 agents, 60 days, ${all.flat().length} steps: the contract must reach the same levels, points and bests after every step.
#[test_only, allow(deprecated_usage)]
module agents::growth_tests;

use agents::agent::{Self, Agent};
use agents::rules;
use std::hash;
use std::unit_test::assert_eq;
use sui::clock;
use sui::test_scenario as ts;

fun play(a: &mut Agent, days: vector<u8>): vector<u8> {
    // The design's own worths: 1 for a session or a loss, 2 for a win, 2 back for the skill that let him down.
    let r = rules::new(100, 10, 20, 864_000, 1, 100, 200, 100, 10, 2, 20, 10, 7, 1, 5, 4, 100, 200, 10, 5, 7, 30, 7, 7_200_000);
    let mut out = vector[];
    60u64.do!(|d| {
        let strengths = vector::tabulate!(5, |k| days[d * 10 + k]);
        let day = (d as u32) + 1;
        let middle = (10 + (day as u16) / 2) * 5;
        5u64.do!(|i| {
            let does = days[d * 10 + 5 + i];
            let (what, blame) = (does / 6, does % 6);
            // The design paid three matches a day. Here energy does that job, so the fourth is left out.
            let paid = if (what == 0) a.grow_by_session(&r, &strengths, middle, day) else i < 4 && a.grow_by_match(
                &r, &strengths, &vector[object::id_from_address(sui::address::from_u256((i + 1) as u256))], &vector[100],
                &vector[true], &vector[if (what == 2) 1 else 2], 1, if (blame == 5) 255 else blame, middle, day,
            );
            out.append(a.general());
            a.points().do!(|p| { out.push_back((p % 256) as u8); out.push_back((p / 256) as u8) });
            out.append(a.best());
            out.push_back(if (paid) 1 else 0);
        });
    });
    out
}

fun compare(days: vector<vector<u8>>, answers: vector<vector<u8>>) {
    let mut sc = ts::begin(@0x1);
    agents::network::init_for_testing(sc.ctx());
    sc.next_tx(@0x1);
    let mut n = sc.take_shared<agents::network::Network>();
    let clock = clock::create_for_testing(sc.ctx());
    days.length().do!(|i| {
        let mut a = agent::for_testing(&mut n, &clock, sc.ctx());
        assert_eq!(hash::sha2_256(play(&mut a, days[i])), answers[i]);
        std::unit_test::destroy(a);
    });
    clock.destroy_for_testing();
    ts::return_shared(n);
    sc.end();
}

${Array.from({ length: 10 }, (_, t) => `#[test]\nfun same_as_the_design_${t + 1}() {\n    compare(\n        vector[\n${[v[2 * t], v[2 * t + 1]].map(x => `            x"${x[0]}",`).join('\n')}\n        ],\n        vector[x"${v[2 * t][1]}", x"${v[2 * t + 1][1]}"],\n    );\n}\n`).join('\n')}`,
);
console.log(v.length, 'agents written');
