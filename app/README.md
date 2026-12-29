# The page's source
`src/` is the first page, the login, the dashboard and the match screens. `node build.mjs` (with `HOST=1` for the public site) bundles it into `site/`.
It draws with three.js and builds beside three folders that aren't in here: the network (`chain/`), Scarblade's 3D (`game/`) and Lofi of Wall Street's build (`wall/`). `src/chain/` and `src/hl/` are copies of their finished files, and stand in `site/`.
