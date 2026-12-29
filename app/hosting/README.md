# Putting XOXO on the web

Nothing here is online yet. This folder holds the settings and the steps. The site itself is made into `app/dist-host`.

## Make the files
From the `app` folder:

    HOST=1 node build.mjs

(Set `TOOLS` to the folder that has `node_modules` with esbuild and three, as for the normal build.) `dist-host` is then a complete site of plain files, about 30 MB. three.js is inside it, so the page asks no other site for anything.

## Before you start
The first upload of a new Vercel project counts as the public one, even without `--prod`. So do this only when you're ready for people to open the address. You sign in with your own account; nobody else needs your password.

## Way 1: with Vercel's own tool, on your laptop
1. `npm i -g vercel`, then `vercel login`.
2. `cd app/dist-host`, then `vercel`. It asks for a project name. If it asks about a framework or build, choose "Other" and leave the build command empty: there's nothing to build.
3. It prints the address, ending in `.vercel.app`. Open it on your phone and laptop.
4. After that first time, `vercel` makes a separate preview address and `vercel --prod` updates the public one.

## Way 2: by hand, in the browser
1. Make a private GitHub repo and put the contents of `dist-host` in it (the files themselves, with `index.html` and `vercel.json` at the top).
2. On vercel.com choose Add New, Project, and import that repo. Framework "Other", no build command.
3. Press Deploy. Each later push to the main branch updates the site.

Later, run the build again and upload `dist-host` again the same way. Your own domain: Project, Settings, Domains.

## Check it before and after
- Before: `node hosting/check.mjs 390 780` and `node hosting/check.mjs 1440 900`. This serves `dist-host` on this machine with the same headers, blocks every other site, and opens the first page, home, a duel and Wall Street.
- After: open the address, press Log in, play one match in each game, and look for red lines in the browser's console.

## What vercel.json does
- Models, fonts and pictures are kept by the browser for 30 days. Pages and code are checked for a new version on every visit. File names don't change between builds, so if you change a model or a picture, give it a new name or people may see the old one for up to 30 days.
- The security policy lets the page use its own files only, plus the small WebAssembly decoder for the board models (`wasm-unsafe-eval`). `unsafe-inline` is for styles only.
- Other sites can't show XOXO inside a frame.

## Later: wallet and Google sign-in (closed for now, on purpose)
When the real login is built, open only what it needs in `Content-Security-Policy`:
- Sui network: add the exact RPC address to `connect-src`.
- Walrus: add the exact publisher and aggregator addresses to `connect-src`.
- Wallets that are browser extensions normally need nothing here.
- Google sign-in with zkLogin: a plain redirect to Google needs nothing here, but the proving service and the salt service go in `connect-src`. Google's own button needs `https://accounts.google.com/gsi/` in `script-src`, `style-src`, `connect-src` and `frame-src`.
- The address of the site must also be registered in the Google login settings.

## What this is not
- Accounts are still practice accounts, kept only in the visitor's own browser. Clearing the browser removes them, and another device doesn't have them.
- Nothing is on Sui or Walrus from this page, and there has been no outside audit.
- Lofi's name and pictures: ask the Lofi team before a public address goes out.
