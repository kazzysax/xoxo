# Putting XOXO on the web

The site is online at https://xoxo-io.vercel.app. Every push to `main` puts `site/` there. This folder holds its settings and a check. The site is made into `app/dist-live`.

## Make the files
From the `app` folder:

    HOST=1 node build.mjs

(Set `TOOLS` to the folder that has `node_modules` with esbuild and three, as for the normal build.) `dist-live` is then a complete site of plain files, about 30 MB. three.js is inside it, so the page asks no other site for anything.

## Put it online
Copy `dist-live` over `site/`, leave `site/chain/login.json` as it is, and push to `main`. To go back, revert that commit and push.

## Check it before and after
- Before: `node hosting/check.mjs 390 844` and `node hosting/check.mjs 1440 900`. This serves `dist-live` on this machine with the same headers, blocks every other site, and goes through the first page, the docs and the login.
- After: the same with the site's address at the end. Then log in with Google on a phone.

## What vercel.json does
- Models, fonts and pictures are kept by the browser for 30 days. Pages and code are checked for a new version on every visit. File names don't change between builds, so if you change a model or a picture, give it a new name or people may see the old one for up to 30 days.
- The security policy lets the page use its own files only, plus the small WebAssembly decoder for the board models (`wasm-unsafe-eval`). `unsafe-inline` is for styles only.
- Other sites can't show XOXO inside a frame.

## What this is not
- No agent can be made until the launch on Sui. A player logs in with Google, gets a wallet, and his choice of agent waits in his browser.
- Nothing is on Sui or Walrus from this page yet, and there has been no outside audit.
- Lofi's name and pictures: ask the Lofi team before a public address goes out.
