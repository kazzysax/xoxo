# The page's source
`src/` is the first page, the login, the agent's home and the match screens. `pack/` holds the packed models and pictures they load. `HOST=1 node build.mjs` bundles both into `dist-live/`, which is copied to `site/`. Without `HOST=1` it makes `dist-app/`, a private copy whose login is a practice one.

It draws with three.js and builds beside three folders that aren't in here: the network (`chain/`), Scarblade's 3D (`game/`) and Lofi of Wall Street's build (`wall/`). `src/chain/` and `src/hl/` are copies of their finished files, and stand in `site/`.

`src/nft.js` looks at the wallet that holds a player's Mystic Yetis. It uses `@mysten/wallet-standard` and `@mysten/slush-wallet`, asks for the address and nothing else, and can't sign.

`pack/logo-sources.md` says where each company's logo came from and what its rules ask for.
