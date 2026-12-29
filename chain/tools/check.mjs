// Anyone can run this. It needs no key and trusts nobody: it reads a round from Sui, fetches the pinned files from Walrus,
// plays every match and training session again on this computer, and compares.   node tools/check.mjs <round id>
import { sha256 } from '@noble/hashes/sha2.js';
import { pathToFileURL } from 'node:url';
import { network, connect } from '../client/net.mjs';
import { Agents, seedOf, REPORTED } from '../client/agents.mjs';
import { Files, hashOf } from '../client/files.mjs';
import { replayMatch, replaySession, ratingOf } from '../server/server.mjs';
import { kitText } from './launch-steps.mjs';
export async function checkRound(id, { agents, files }) {
  const r = await agents.round(id),
    games = new Map(),
    game = async g => games.get(g) ?? games.set(g, await agents.game(g)).get(g),
    out = { sameKit: r.kit.hash === hashOf(new TextEncoder().encode(kitText())), matches: [], sessions: [] };
  for (const [n, m] of r.matches.entries())
    if (m.state === REPORTED) {
      const record = await files.getJson(m.record),
        x = await replayMatch({
          files,
          game: await game(m.game),
          match: m,
          seed: seedOf(sha256, r.seed, true, n),
          lessons: record.lessons,
        }),
        same =
          x.moves === m.moves &&
          x.scores.join() === m.scores.join() &&
          x.best.join() === m.best_skill.join() &&
          x.worst.join() === m.worst_skill.join() &&
          x.used.join() === m.used_lesson.join() &&
          x.blame.join() === m.let_down.join();
      out.matches.push({ number: n, same, moves: x.moves, onSui: m.scores.join(' to '), here: x.scores.join(' to ') });
    }
  for (const [n, s] of r.sessions.entries())
    if (s.state === REPORTED) {
      const a = await agents.agent(s.agent),
        x = await replaySession({
          files,
          game: await game(s.game),
          session: s,
          kind: a.kind,
          seed: seedOf(sha256, r.seed, false, n),
        });
      // With a mentor: the plan has to name the same agent and the same mind as Sui.
      const m = x.plan.mentor,
        same = hashOf(x.mind) === s.after.hash && (m?.agent ?? null) === s.mentor && (!m || m.mind.hash === s.mentor_mind.hash);
      out.sessions.push({ number: n, agent: a.name, mentor: m?.name ?? null, same });
    }
  out.ok = out.sameKit && [...out.matches, ...out.sessions].every(x => x.same);
  return out;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const net = network(),
    client = connect(net),
    files = new Files({ client, readers: net.readers }),
    agents = new Agents(client, net);
  for (const id of process.argv.slice(2)) {
    const r = await checkRound(id, { agents, files });
    if (!r.sameKit) console.log('This round used another version of the kit. Fetch that one from Walrus first.');
    r.matches.forEach(m =>
      console.log(`match ${m.number}: ${m.same ? 'the same' : 'DIFFERENT'} (on Sui ${m.onSui}, here ${m.here})`),
    );
    r.sessions.forEach(s =>
      console.log(
        `training ${s.number}, ${s.agent}${s.mentor ? ' with ' + s.mentor : ''}: ${s.same ? 'the same mind, byte for byte' : 'A DIFFERENT MIND'}`,
      ),
    );
    console.log(r.ok ? 'Everything matches.' : 'Something does not match.');
  }
}
