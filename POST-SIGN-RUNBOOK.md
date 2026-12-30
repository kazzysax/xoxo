# Post-sign runbook: contract upgrade + combined server + site

Branch `release/combined` = `feat/upgrade-v2` + `integration/live-fixes` (lobby with 60 s wait, login/file cache, HOUSE BOT / PLAYER tags, logout fix).
Everything below is git-bash on the owner's laptop. Nothing here was run against mainnet or Vercel by whoever wrote it; the Vercel read-only facts
(project ids, root directories, env names, production ids) were read on 2026-12-30 22:20.

## 0. What is live now (record before anything) — rollback targets

| | production deployment | alias |
|---|---|---|
| xoxo-server (project `prj_iYwBdvnMuqboS7UPJ7lHqEsEyMeH`, root dir `chain`) | `xoxo-server-99e4xtqfo-kazzysaxs-projects.vercel.app` (`dpl_DxQFV4p6ZuK6vazLgJivmDDNfjR4`) | `xoxo-server.vercel.app` |
| xoxo (project `prj_o9SeJZAippiVXHfRU9HxqilrQF2B`, root dir `site`) | `xoxo-ey906r5ma-kazzysaxs-projects.vercel.app` | `xoxo-io.vercel.app` |

Re-record right before you start (someone may have deployed since):

```bash
cd C:/Users/HP/xoxo-launch/release
vercel ls xoxo-server --prod 2>&1 | head -8      # first Ready row = PREV_SERVER
vercel ls xoxo --prod 2>&1 | head -8             # first Ready row = PREV_SITE
mkdir -p ../deploy && curl -s https://xoxo-server.vercel.app/network | python -c "import sys,json;print(json.dumps(json.load(sys.stdin)['agents']))" > ../deploy/PREV-LAUNCHED.json
```

`LAUNCHED` is a *sensitive* env var (cannot be read back from Vercel), but `/network` publishes the same addresses, so `PREV-LAUNCHED.json` is the old value.
An old deployment keeps the env it was built with, so rolling back never needs the old value typed again.
Both projects have `createDeployments: disabled` for git, so only the CLI deploys. Both have a **root directory** (`chain`, `site`), so the CLI must upload
a folder that *contains* `chain/` or `site/`. Do not run `vercel deploy` inside `chain/` or `site/` of the repo: it would look for `chain/chain`.

## 1. Before the owner signs (do all of it; none of it touches production)

```bash
cd C:/Users/HP/xoxo-launch/release && git status --short   # must be clean; HEAD = release/combined
cd chain && npm test                                       # 'all ok' twice, kit 310 of 310
cd move && C:/Users/HP/AppData/Local/hermes/cache/scratch/xv/bin/sui.exe move test   # 150 passed
```

Stage clean upload folders (git archive carries no `data/`, no keys, no node_modules) and link them once:

```bash
cd C:/Users/HP/xoxo-launch
rm -rf deploy/server deploy/site && mkdir -p deploy/server deploy/site
git -C release archive HEAD chain | tar -x -C deploy/server
git -C release archive HEAD site  | tar -x -C deploy/site
(cd deploy/server && vercel link --yes --project xoxo-server --scope kazzysaxs-projects)
(cd deploy/site   && vercel link --yes --project xoxo        --scope kazzysaxs-projects)
```

**Pre-stage the uploads as previews** (slow part, in background, no effect on production). A preview deployment of the server will not serve
traffic usefully (production-only env), it only carries the files:

```bash
cd C:/Users/HP/xoxo-launch/deploy/server && (vercel deploy --yes --archive=tgz > ../server-stage.log 2>&1 &)
cd ../site                               && (vercel deploy --yes --archive=tgz > ../site-stage.log   2>&1 &)
# poll until each log ends with a https://...vercel.app line; then:
vercel ls xoxo-server 2>&1 | head -5 ; vercel ls xoxo 2>&1 | head -5       # newest Preview rows are STAGED_SERVER / STAGED_SITE
```

Write the two staged URLs down. They are what makes the cutover fast (section 3, fast path).

Then the owner starts the upgrade page as always: copy `data/mainnet` (it holds `launch.json`, and `server.key`, which is never opened, printed or committed) next to
`release/chain/data/mainnet/`, and run `cd release/chain && node tools/upgrade.mjs --dry`, then `node tools/upgrade.mjs`, and open the address it prints. Sui's checks
(`--dry`) must show step 1 and the number of old visits to move.

## 2. Order after signing, and why

1. **Step 1 (upgrade)** — owner signs. The page then shows **Copy** = new `LAUNCHED` (`package` = new id, `added` = new id, `original` unchanged). It is also saved in `data/mainnet/upgrade.json` as `a`.
2. **Server deploy with the new `LAUNCHED`** (section 3). Do this at once.
3. **Step 2 (move old visits)** — owner signs only after the new server answers `/network` with the new package id. Step 2 makes every first-package round function abort with `EVisit`; the old server cannot play after it.
4. **Step 3 (LOFI set up, OFF, Walrus wallet, Yeti type)** — owner signs. The page's Copy now has `vault` (the Lofi object), `lofiOff: true`, `coin`. It reads the Walrus wallet from `https://xoxo-server.vercel.app/network`, so the server must be up (either one).
5. **Env-only redeploy of the server** with the step-3 `LAUNCHED` (section 4).
6. **Site deploy** (section 5), after the server. The page asks the server's `/network` for all addresses, so the page needs no new package id inside it; `site/chain/agents.js` is already rebuilt from the combined client.
7. Checks (section 6).

## 3. Server deploy (after step 1)

Take the Copy text of step 1 and save it as a file; never paste it into chat or git:

```bash
cd C:/Users/HP/xoxo-launch/deploy/server
# $L1 = the page's Copy text, saved to ../LAUNCHED-1.json by pasting into an editor
python -c "import json;a=json.load(open('../LAUNCHED-1.json'));assert a['package']!=a['original'] and a['added']==a['package'];print('ok',a['package'][:12])"
vercel env rm LAUNCHED production --yes
vercel env add LAUNCHED production --sensitive < ../LAUNCHED-1.json      # if it asks for a value on a TTY, paste the one line
```

**Fast path (about 1–2 min; uses the pre-staged upload, no new upload; not tested here):**

```bash
vercel redeploy <STAGED_SERVER_URL> --target production --no-wait
vercel ls xoxo-server --prod 2>&1 | head -4          # poll every 15 s until the newest row is Ready (builds took 10–16 s on earlier deploys)
```

**Slow path (use if redeploy refuses; upload takes minutes):**

```bash
(vercel deploy --prod --yes --archive=tgz > ../server-prod.log 2>&1 &)
vercel ls xoxo-server --prod 2>&1 | head -4          # poll
```

Never wait on one call longer than 3 minutes: background + poll.
Deploy between `:03` and `:28` or `:33` and `:58`: the 30-minute tick (section 7) takes about 2 minutes from `:00` and `:30`; a tick running on the old deployment is not killed, and the shared Redis lock keeps two servers off the wallet at once, but a clean gap is simpler.

Check at once (new package must show; `added` equal to `package`):

```bash
curl -s https://xoxo-server.vercel.app/network | python -c "import sys,json;a=json.load(sys.stdin)['agents'];print(a['package']==a['original'],a.get('added')==a['package'])"   # False True
curl -s https://xoxo-server.vercel.app/health      # ok:true, sui, wal, saves
```

Rollback (only valid **before step 2**): `vercel promote <PREV_SERVER_URL> --yes` (or `vercel alias set <PREV_SERVER_URL> xoxo-server.vercel.app`). After step 2 the old server cannot work, so the way back is forward: fix and redeploy.

## 4. Server redeploy after step 3 (env only, nothing re-uploaded)

```bash
cd C:/Users/HP/xoxo-launch/deploy/server
vercel env rm LAUNCHED production --yes && vercel env add LAUNCHED production --sensitive < ../LAUNCHED-3.json
vercel redeploy <the production URL from section 3> --target production --no-wait ; vercel ls xoxo-server --prod 2>&1 | head -4
curl -s https://xoxo-server.vercel.app/network | python -c "import sys,json;a=json.load(sys.stdin)['agents'];print(bool(a.get('vault')),a.get('lofiOff'))"   # True True
```

LOFI stays off (`lofiOff: true`): `lofi` is false in the client, so the server never calls `lofi::` price/fill functions until the team switches LOFI on.

## 5. Site deploy

```bash
cd C:/Users/HP/xoxo-launch/deploy/site
vercel redeploy <STAGED_SITE_URL> --target production --no-wait      # fast path, no upload (build was 3 s before)
# or: (vercel deploy --prod --yes --archive=tgz > ../site-prod.log 2>&1 &)
vercel ls xoxo --prod 2>&1 | head -4                                  # poll
```

Rollback: `vercel promote <PREV_SITE_URL> --yes`. `site/chain/login.json` already names `https://xoxo-server.vercel.app`; do not change it.

## 6. Checks after each deploy

- `curl -s https://xoxo-server.vercel.app/health` → `ok:true`, SUI above 0.15, saves above 0.
- `/network` as in sections 3 and 4.
- `vercel logs -p xoxo-server --since 15m --no-branch --environment production -n 30` — no `EVisit`, `ESealed`, `vault::` or `Unknown function`.
- In a private window on https://xoxo-io.vercel.app: log in, press Play on an agent. A match arrives in under about 65 s (60 s lobby wait, then the house, tagged HOUSE BOT). Two real players pressing Play within 60 s must get each other (tagged PLAYER).
- A new server tick (next `:00` / `:30`) logs `POST /api/tick 200`, and the old-visit move runs inside it (`old visits` is only logged on failure).

## 7. The downtime window, in plain words

What the code and tests show (`tests/upgrade.mjs`, passed here against a local node; move tests 150/150):

- **Between step 1 and the server deploy, nothing user-facing is expected to break.** The upgrade is compatible. The first package's functions stay callable, the old server keeps opening
  first-version rounds and spending visits that are still where the old package keeps them, and LOFI is off so it never calls `vault::`. What stays open in that gap is the hole the upgrade exists to close:
  rounds the old server opens are first-version rounds (no `EntriesKey`), and anyone can still push into them. Length of the gap = how long you take to get the new server live: about 1–2 minutes with the staged redeploy, about 5–15 minutes with a cold upload.
  This was reasoned from the code and the upgrade test, not tested end to end with an old server after step 1 (the test uses the old *client*, `tests/v1`).
- **After step 2 the old server is dead**: every first-package round call aborts with `EVisit`. That is why step 2 is signed after the new server is up. If step 1 and 2 are signed back to back (the page allows it), the window is from step 2 until the new server is live, and every Play fails or the house plays nothing.
- **Do not pause the old server.** It does not need pausing to be safe in the gap, and a paused project also stops the 30 min tick and the page. There is no API call used here that pauses only writes.
- The new server works on agents whose visit is still in the old place (`visit_of` reads both), so it does not need step 2 first. Its tick moves visits itself (`moveVisits`, 50 per transaction, only agents it knows); step 2 does all at once.
- In-flight: a Play held in the lobby (up to 60 s) finishes on the deployment it started on. Rounds the old server left open are finished by the new one: the shared Redis notes list them and `Agents.round()` falls back to the round's own vectors when `EntriesKey` is missing.
- Shortest possible sequence: pre-stage (section 1) → sign 1 → copy → `env rm/add` → `redeploy --target production` → `/network` check → sign 2 → sign 3 → `env` + redeploy → site redeploy.

## 8. The 30-minute tick (checked 2026-12-30)

`chain/vercel.json` uses `functions["api/tick.mjs"].experimentalTriggers = [{type: "schedule/v1beta"}]` plus a `schedules` block. Vercel's cron list **does not show it**:
the project's `crons.definitions` is `[]` and the deployment's `crons` is `[]` (`vercel api /v9/projects/xoxo-server`, `vercel api /v13/deployments/dpl_DxQFV4p6ZuK6vazLgJivmDDNfjR4`).
**But it fires**: runtime logs show `POST /api/tick 200 {"seconds":128}` at 21:30:27 and 22:00:27 (and 22:30 is next), each on the then-current production deployment, so the schedule is registered through the trigger, not the `crons` list. Vercel Hobby keeps only about 1 hour of runtime logs, so only those two were visible.
After every deploy, check the next `:00`/`:30` with `vercel logs -p xoxo-server --since 40m --no-branch --environment production -q tick`. If a deploy ever drops the schedule, the `crons` form would be `"crons":[{"path":"/api/tick","schedule":"*/30 * * * *"}]`, but Hobby allows crons once a day only, so do not switch to it.
