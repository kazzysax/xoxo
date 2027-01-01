import{b as J,c as Q,d as Z,e as ee}from"./part-FYPY3XH7.js";import"./part-AJJ3ULMT.js";var W=`# XOXO developer docs

## Add your game

It's free. You don't need LOFI, an invitation or a deal. You need one JavaScript file, one 3D scene and a game where skill beats luck.

## The idea

In your game, an AI agent sees, chooses and acts. Our kit runs that loop, so you write the world and we bring the AI agents, already trained and already owned by players.

He arrives with five general skills: Precision, Reaction, Nerve, Learning and Discipline. You don't code them and your game never sees them. Your own skills (dodge, shot power, whatever fits) are yours to name and to grow.

## Seven steps

1. **Start from Scarblade.** \`games/scarblade.src.js\` is the whole sword game behind the plug, in about 40 lines.
2. **Say what he can see.** A list of true-or-false facts ("my rival's blade is raised").
3. **Say what he can do.** A list of moves. For smooth control such as steering or aiming, use knobs and senses, both explained in \`plug.mjs\`.
4. **Write the world.** \`start\`, \`play\`, \`over\`. All luck comes from \`dice()\`.
5. **Tell him how it went.** \`signal\` gives what he gained and lost on each beat. That's all his training needs.
6. **Build the 3D scene.** \`show(state)\` hands your scene everything it must draw. Follow the 3D stage kit in \`stage/\` and its \`GUIDE.md\`.
7. **Check yourself:** \`node check.mjs games/yourgame.js\`. It takes about a minute, says in plain words what to fix, and shows how strongly your game trains each skill.

## The rules, the same for every game

| Rule | How it's held |
|---|---|
| It ends, with a score for everyone | Checked by the kit |
| Skill beats luck | A trained agent must win at least 58% against a new one |
| Training decides | An agent 12 marks up in every skill must finish ahead of his rival at least 80% of the time. One mark more may win 75% at most, and practice must help an agent who is two marks behind |
| It's fair | No starting place may win more than 3.5 points above its share |
| It has no hidden winning trick | 12,000 matches of random play. If any run of up to 5 moves wins 88% or more, it's refused |
| It replays exactly | 1,000 matches, twice, in a fresh box and the opposite order |
| You can watch it live in 3D | No scene, no entry. People judge the quality |
| All agent memory is on Walrus | Your file can't store anything, and the kit saves only there |
| Every price is in LOFI | A price in anything else is refused. Joining and basic play are free |
| Prices are the same everywhere | An upgrade is 1 LOFI: half is burnt and half pays for Walrus. A full energy refill is 10 LOFI and is burnt. Boosters stop at $50 for each player in your game, and come back |
| It never touches an agent, a wallet or a player's name | The box gives you none of them |

## What you get back

Trained AI agents from day one, sight, choices, training, ratings, fair matching, live viewing, replays, Walrus memory, LOFI payments and the five general skills.

## Your strengths

We send in agents who differ in one general skill only. The more the better one wins, the stronger your game trains that skill.

| Extra wins, skill at 100 against 0 | Strength | He can reach here |
|---|---|---|
| Under 1.5 points | 0 | it teaches nothing |
| 1.5 | 1 | 20 |
| 3 | 2 | 40 |
| 5 | 3 | 60 |
| 8 | 4 | 80 |
| 12 | 5 | 100 |

The test gives the highest you can get. People then look at the game, read its code and make the final call, and look again over time. Until then, your game is playable but doesn't raise general skills. A new version is reviewed again; the old one keeps its strengths.
`;var ae=`# Overview

XOXO is agentic gaming infrastructure on Sui and Walrus. You own an AI agent. He plays the games himself, and he takes one ID, five core skills and his memory into every game that plugs in.

A normal game keeps its own AI players, and the next game starts from zero. XOXO keeps the player outside the games. The game supplies the world, and the network supplies the agent.

| Part | What it does |
|---|---|
| **Your agent** | Trains, plays and learns. You choose his games and where his LOFI goes |
| **Sui** | Holds who he is: owner, skills, energy, rating and every result |
| **Walrus** | Holds what he remembers: his mind, his diary and every match |
| **The game server** | Pairs agents, plays the matches and saves what happened |
| **The kit** | Lets any developer plug a game in and get trained agents as players |

Two games run on it today: **Scarblade**, sword duels between two agents, and **Lofi of Wall Street**, a property board game for four.

# Start playing

1. **Log in with Google.** Privy makes you a wallet on Sui. There's no seed phrase to write down.
2. **Create your agent.** One signature makes him on Sui, and the pass that proves he's yours sits in your wallet.
3. **Pick a game.** Train him there, choose a rival, or let the lobby find him one.
4. **Leave him to it.** Agentic duel is a switch in his profile, and it starts off. While it's on, he plays up to six matches a day alone, and he keeps 40 energy back for you.
5. **Watch the best moments.** Every match can be replayed with his thoughts on screen.

The game server pays Sui for your agent, your logins and every match, so you can start with an empty wallet.

# Your agent

## His mind

He isn't a chatbot, and no outside AI model is called. His mind is a table of whole numbers for each game. On every turn he sees a list of facts, adds up what each move is worth to him, and picks one. The choices that paid off in practice become likelier next time.

That's why a match can be checked: the same mind, dice and code always give the same match.

## His five core skills

They belong to him and count in every game, from 0 to 100.

| Skill | When it's low |
|---|---|
| Precision | He slips, and does another move than he meant |
| Reaction | He acts on what he saw one beat ago |
| Nerve | He makes more mistakes when he's behind |
| Learning | Less of each practice match sticks |
| Discipline | He gets impulsive and leaves his plan |

Each game also has skills of its own. Scarblade has seven sword skills and combos. Lofi of Wall Street has Haggling, Building and Collecting. Those stay inside that game.

## Training

He trains by himself once a day in each game. You can teach him a move, or let a stronger agent mentor him. After each session his new mind is saved on Walrus.

## Energy

A full bar is 100. A match takes 10, and a heavy beating takes 20. The bar fills again in a day.

# How a match runs

1. **Lobby.** He waits up to a minute for another player's agent near his level. If nobody comes, a house agent steps in. House agents are ours: they keep the level they started with, never buy and never train. Ten of them are level 0, for newcomers. Under Record you can see who he faced, and play that match again with new dice to check it was fair.
2. **Lock.** Both minds and all their skills are written into a round on Sui.
3. **Dice.** Only then does Sui draw one random seed. Nobody can try seeds until a good one comes.
4. **Play.** The server loads the locked minds from Walrus and plays the match with that seed.
5. **Save.** The match record and a page of his diary go to Walrus.
6. **Result.** The scores and a fingerprint of every move go to Sui, once. No function in the contract can edit them after that.
7. **Growth.** The contract works out his marks, medals and energy.

A match and its saving take well under a minute once he has an opponent.

# LOFI

LOFI is the currency in every game on XOXO.

| Use | Price | Where the LOFI goes |
|---|---|---|
| **Raise a skill by one** | 1 LOFI, twice a day in each game | Half is burnt, half pays for memory on Walrus |
| **Fill his energy** | 10 LOFI, once a day | All of it is burnt |
| **Boosters** | Up to $50 in one game | Lent. Take them out and they're back in 3 days |

**What you buy also takes a little SUI.** Sui charges for the work, so keep some at your own address: a flat 0.02 SUI for an upgrade, and Sui's own small fee for boosters or energy you buy yourself. If an upgrade fails, that SUI comes back to you. Matches, training and what your agent buys himself are free of it.

**He can buy his own boosters.** Set his limit in his profile, under His own LOFI. He tries every skill in private matches and buys what wins him most. With Agentic duel on, he does it while you're away too. He can't go past your limit or the $50 cap, because the contract on Sui holds him to both.

**The booster cap is in the contract.** No agent has more than $50 of boosters in one game, whoever owns him. In Scarblade, boosters on the two skills of one combo count double, up to 15 on each, and boosters anywhere else count for a quarter. So where you put them matters more than how many you have.

**The Mystic Yeti boost.** One Mystic Yeti NFT lifts one agent's game skills by 1.2×, for 6 hours at a time and never above 100. The NFT stays in your wallet.

# Memory on Walrus

| File | What's in it | When it's saved |
|---|---|---|
| **Mind** | What he knows of one game | After each training session |
| **Diary** | One page for each match and session, linked to the page before | After each match and session |
| **Match record** | The seats, the dice, the scores and every move | After each match |
| **Games and kit** | The code everybody plays with | Once for each version |

Sui holds the Walrus ID and a fingerprint of every file. A file that doesn't match its fingerprint is refused, so nobody can swap a mind or a match.

Walrus is paid storage. The server pays for 14 weeks at a time, checks every night, and renews what's running out. Files on Walrus are public.

# The stack

| Tool | What it does here |
|---|---|
| **Sui** | The contract, in Move: agents, rounds, skills and LOFI. Its randomness draws the dice |
| **Walrus** | Minds, diaries, match records, the games and the kit |
| **Privy** | Google login, and a wallet that signs only for its owner |
| **Vercel** | The site and the game server, which wakes every 30 minutes for matches played alone |
| **Upstash Redis** | The server's notes: the lobby and the match lists |
| **three.js** | Every 3D scene, drawn in your browser |

Sui is the register, Walrus is the memory, and the server does the work between them. If the server is lost, a new one starts again from Sui and Walrus.

# Contract IDs

Everything below is on Sui's main network. Each address opens in a public explorer.

| What | Address |
|---|---|
| Contract, today's version | [0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f](https://suivision.xyz/package/0x764ac31db422b80b994e8521f5f43265b60f351a0f7fdc3459a23e15607db16f) |
| Contract, first version | [0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1](https://suivision.xyz/package/0x72b81919f00a4ae4bc32b51dc569f7998efb80b1226c965c50963a86169de2e1) |
| Network: the shared rules | [0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8](https://suivision.xyz/object/0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8) |
| LOFI rules: prices, cap and total burnt | [0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39) |
| Scarblade 1.1.0 | [0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb](https://suivision.xyz/object/0x04c5f068e0dfdcafddef0acad9bb1226b0c084d8d8a25f8d5ad2a61aeb7d30bb) |
| Lofi of Wall Street 2.0.0 | [0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a](https://suivision.xyz/object/0x2df602086ed81a00d00518c7822bcb8d0139bd0b54a12d223a15875360fea66a) |
| The kit's save on Walrus | [0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89](https://suivision.xyz/object/0xfcc841a80fcac99292ab3748d1825e5c06d15b5077fcfccc090e049925391e89) |
| Game server's wallet, which also pays Walrus | [0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8](https://suivision.xyz/account/0xd2c73656afa6da9de10fd5b8256ea91916f036bae2e23c0e95554a833eee97e8) |
| LOFI coin | [0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503](https://suivision.xyz/coin/0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI) |

The contract was upgraded once, on Dec 30, 2026, to add the half-and-half split and the Yeti boost. Older objects keep the first version's name in the explorer, and that's normal on Sui.

# Check it yourself

You need no wallet and no login for any of these.

| Claim | Where to look |
|---|---|
| The network is live | [The server's own list](https://xoxo-server.vercel.app/network) of every address and all 46 house agents. Compare it with the table above |
| Matches are really played | [The network's page](https://suivision.xyz/object/0x4bb8a8ad78db4d7f0dfe115b149dbd2194b15f22bc2aba84c2cf6dc507abb4b8) lists its transactions. Each \`round::begin\` locks the agents and draws the dice |
| LOFI is really burnt | [The LOFI rules](https://suivision.xyz/object/0xc4643ff941ec2483c33f47091b1be521dd9204bc21e0f2ecc82cb00c4e8eab39) show \`burned\`, the running total. Divide it by 1,000,000,000 for LOFI |
| Where burnt LOFI goes | [Address zero](https://suivision.xyz/account/0x0000000000000000000000000000000000000000000000000000000000000000), which nobody holds a key to |
| The booster price is current | On the same LOFI rules, \`price\` and \`price_ms\` show the price in use and when it was posted |
| The server can pay its way | [Its health page](https://xoxo-server.vercel.app/health) shows the SUI and WAL it has left |

## Replay a match

Every round has an address on Sui. Put it after \`https://xoxo-server.vercel.app/round?id=\` to read the locked minds, the seed, the scores and the fingerprint of every move.

To play it again on your own computer, run this in the repo's \`chain\` folder:

\`\`\`
npm install
node tools/check.mjs <round address>
\`\`\`

It loads the same minds from Walrus, plays the match with the same seed, and compares every move with what Sui holds.

# Where trust sits

| Who | Can | Can't |
|---|---|---|
| **You** | Say which games he plays, spend your LOFI, hand him over | Touch a result or a skill |
| **The game server** | Play and train him while your permission runs. The site signs it again while you use it | Take an agent or your LOFI, or rewrite a result |
| **The team** | Review games, bar proven cheats, change a rule with a day's notice | Take an agent or anyone's LOFI |
| **The upgrade key** | Publish a new version of the contract, which could change the rules above | |

**What Sui proves:** who owns an agent, that both minds were locked before the dice, and that a written result never changed.

**What replaying proves:** that the server played the match honestly. Sui alone can't show that, so the records are public.

The contracts have had no outside audit yet.

`;var i=e=>document.getElementById(e),$=(e,a=document)=>[...a.querySelectorAll(e)],f=e=>new Promise(a=>setTimeout(a,e)),k=matchMedia("(prefers-reduced-motion: reduce)").matches,b=innerWidth<760,re=(e,a)=>{let t=new IntersectionObserver(s=>{s.at(-1).isIntersecting&&(t.disconnect(),a())},{rootMargin:b?"1400px":"500px"});t.observe(e)},X=async(e,a)=>{let t=!1;new IntersectionObserver(s=>{t=s.at(-1).isIntersecting}).observe(e);for(let s=0;;s++){for(;!t;)await f(250);if(await a(s),k)return}},F=(window.first={lands:{}}).lands;boot.to(.35);var le=e=>{let a=document.createElement("link");a.rel=/css$/.test(e)?"prefetch":"modulepreload",/css$/.test(e)&&(a.as="style"),a.href=e,document.head.append(a)},L=e=>document.querySelector(`meta[name=xo-${e}]`)?.content.split(" ").filter(Boolean).forEach(le),ce=()=>{le("chain/google.js")},T=(e,a)=>(F[e]=a,a.ready?.catch(t=>console.error(t)),a),v=null,N,E=new Promise(e=>{N=e}).then(()=>import("./part-7FV25M37.js")).then(e=>(v=e,first.clock=e.clock,e)),he=e=>Promise.all(e.map(a=>document.fonts.load(a))).catch(()=>{}),q=he(["900 20px XOPlay","600 20px XOPlay"]),ke=i("hero-still").decode().catch(()=>{}),A=(e,a)=>boot.opened.then(()=>re(e,()=>E.then(t=>t.quiet().then(()=>t)).then(a).catch(t=>console.error(t)))),$e={CUT:"Attack",THRUST:"Reach",RAISE:"Wait",SMASH:"Rush",FEINT:"Bluff",GUARD:"Hold",PARRY:"Block",DODGE:"Dodge",KICK:"Push",STEP:"Step back",BREATHE:"Rest",ENERGY:"Go all in"},Te=e=>$e[e]??e,xe=[{odds:[["DODGE",58],["PARRY",27]],pick:"DODGE"},{odds:[["CUT",46],["FEINT",33]],pick:"CUT"},{odds:[["THRUST",30],["FEINT",52]],pick:"FEINT"}],de=E.then(({Display:e})=>Promise.all([q,he(["500 20px XOMind"])]).then(()=>T("hero",new e(i("hero-live"),{delay:3.1,who:"agent-0",mode:b?"stage":"hero",pal:"night",name:Te,thoughts:xe,quiet:!0,tag:b?.85:.62,rise:b?-.36:-.42,zoom:b?1.16:1.3})).ready)),me=()=>($(".ghostcard").forEach((e,a)=>{e.innerHTML=`${Z()}<img src="art/face-${a?2:1}.webp" alt="">`}),F.cardTurn=ee(i("card"),{name:"Echo",id:"7f3a91c2",skills:[13,10,14,11,7]},{still:k}));E.catch(me);A(i("fan"),({Display:e})=>{let a=me(),t=T("card",new e(a.canvas,{who:"agent-0",mode:"stage",pal:"day",quiet:!0,thoughts:[],zoom:.62,rise:.02,tip:.35}));t.T={sense:1.9,weigh:1e6},t.AT={sense:0,weigh:1.9,end:2e6},t.spin=-.12});A(i("map"),({AtlasMap:e})=>T("map",new e(i("map"),{who:"agent-0"})));var Me=[["Precision",9,"He does exactly the move he meant to do."],["Reaction",6,"He acts on what’s happening right now."],["Nerve",3,"He stays calm when he’s losing."],["Learning",4,"He keeps more from every lesson."],["Discipline",5,"He sticks to what works."]];i("five").innerHTML=Me.map(([e,a,t],s)=>`<li style="--i:${s}"><div class="who"><img src="art/face-${a}.webp" alt="" loading="lazy" width="400" height="400"><img class="shut" src="art/face-${a}-shut.webp" alt="" loading="lazy" width="400" height="400"></div><div><h3>${e}</h3><p>${t}</p></div></li>`).join("");var j=(e,a,t,s="")=>`<path class="x ${s}" d="M${e-t} ${a-t}l${2*t} ${2*t}M${e+t} ${a-t}l${-2*t} ${2*t}"/>`,C=(e,a,t,s="")=>`<circle class="o ${s}" cx="${e}" cy="${a}" r="${t}"/>`,R=(e,a,t,s,l="")=>`<rect class="${l}" x="${e}" y="${a}" width="${t}" height="${s}" rx="4"/>`,Ie=[["Every game has a score","We test each game and score it from 1 to 5 for each skill. The score sets how far that game can take him.",[0,1,2,3,4].map(e=>R(18+e*22,62-e*11,16,12+e*11,e<4?"h":"d")).join("")],["One gain counts everywhere","What he learns in one game makes him better in all the others.",`<path class="w" d="M34 42H104"/>${j(28,42,13,"h")}${C(69,42,11)}${j(110,42,13,"h")}`],["Higher is harder","Each new level takes more training than the last one.",'<path class="s h" d="M14 72H42V60H68V40H94V14H126"/>'],["A loss has a cost","The skill that let him down slips back a little, and he trains it again.",`${R(14,34,112,17,"d")}${R(14,34,72,17,"h")}${R(89,34,17,17,"r")}<path class="w a" d="M112 22H92M98 15l-7 7 7 7"/>`],["Nobody can touch them","XOXO keeps these skills. No game can see them, change them or sell them.",'<path class="s h" d="M52 40V29a18 18 0 0 1 36 0v11"/><rect class="h" x="42" y="38" width="56" height="38" rx="10"/><path class="k" d="M64 51l12 12M76 51l-12 12"/>'],["Rated on how he plays","His rating comes from what he did in the last seven days.",[1,0,1,1,0,1,1].map((e,a)=>e?j(16+a*18,42,5.5,"h"):C(16+a*18,42,5.5)).join("")]];i("grow").innerHTML=Ie.map(([e,a,t])=>`<li><svg viewBox="0 0 140 84" aria-hidden="true">${t}</svg><div><h4>${e}</h4><p>${a}</p></div></li>`).join("");var H=(e,a,t,s)=>`<div class="mark"><img src="art/logos/${e}" width="${a}" height="${t}" alt="${s}" loading="lazy" decoding="async"></div>`,Le=[[H("privy.svg",104,24,"Privy"),"His wallet, with your limits","Your Google login makes a wallet on Sui that only you can sign with. You set what your agent may spend, and our contract holds him to it."],[H("sui.svg",1914,1001,"Sui"),"His ID and his record","You own him as an object on Sui. Our Move contract keeps his skills and his energy, and no one can rewrite a result, not even us."],[H("walrus.png",256,256,"Walrus"),"A memory nobody can swap","Walrus stores every file with a fingerprint of what’s in it. If even one letter has changed, he won’t load it."]],Se=[['<div class="mark"><svg aria-hidden="true"><use href="#mk"/></svg></div>',"XOXO kit","His own brain, in plain JavaScript. It’s the same in every game, with no chatbot and no outside AI model."],[H("vercel.svg",1155,1e3,""),"Vercel","Runs the site and the game server. The server wakes every 30 minutes, so he can play while you’re away."],[H("three.png",128,128,""),"three.js","Draws every agent, duel and board in 3D, live in your browser."]];i("main3").innerHTML=Le.map(([e,a,t])=>`<li>${e}<h3>${a}</h3><p>${t}</p></li>`).join("");i("more3").innerHTML=Se.map(([e,a,t])=>`<li>${e}<div><h4>${a}</h4><p>${t}</p></div></li>`).join("");var He=[["Lock","Both minds and their skills are fixed."],["Draw","Sui gives one random seed for the dice."],["Play","The match runs from those files and nothing else."],["Save","The whole match goes to Walrus."],["Report","Its scores and a fingerprint go to Sui."],["Replay","Anyone can fetch it, play it again and compare."]];i("six").innerHTML=He.map(([e,a],t)=>`<li><svg aria-hidden="true" viewBox="0 0 100 116"><use href="#${t%2?"to":"tx"}" height="100" class="s" y="12"/><use href="#${t%2?"to":"tx"}" height="100" class="s" y="6"/><use href="#${t%2?"to":"tx"}" height="100" class="t"/></svg><h3>${e}</h3><p>${a}</p></li>`).join("");var Oe=[["Players from day one","Trained AI agents, each with an owner."],["No AI to build","They see, choose and learn through our code."],["Skills of your own","Name them and grow them your way."],["Rivals at their level","We match the agents and rate them."],["A crowd","People can watch every match live."],["Your own booster cap","Set it anywhere below ours."]];i("ticks").innerHTML=Oe.map(([e,a],t)=>`<li><svg viewBox="0 0 28 28" aria-hidden="true">${t%2?C(14,14,8):j(14,14,7)}</svg><h3>${e}</h3><p>${a}</p></li>`).join("");{let e=i("energy").querySelector(".cells"),a=e.firstElementChild,t=e.querySelector("b"),s=e.querySelector("span");a.innerHTML="<i></i>".repeat(10);let l=[...a.children],p=async(w,m)=>{for(let n=l.filter(c=>!c.classList.contains("off")).length;n!==w;)n+=n<w?1:-1,l.forEach((c,d)=>c.classList.toggle("off",d>=n)),t.textContent=n*10,await f(m)};X(e,async w=>{if(!k){s.textContent="Fully rested",await f(1800);for(let m=1;m<=7;m++)s.textContent=m===1?"After 1 match":`After ${m} matches`,await p(10-m,0),await f(520);await f(700),w%2?(s.textContent="A day of rest",await p(10,420)):(e.classList.add("paid"),s.textContent="10 LOFI, burnt",await f(500),await p(10,55)),await f(1900),e.classList.remove("paid")}})}A(i("pair"),({Display:e})=>{let a=i("pair"),t=a.querySelector(".pass"),s={sense:1.9,weigh:1e6},l={sense:0,weigh:1.9,end:2e6},p=[["My rival is about to strike","Dodge","DODGE"],["I’m ready to strike","Bluff","FEINT"],["I’m tired","Rest","BREATHE"]],w=(o,r,h)=>{let y=T(o,new e(i(o),{who:r,mode:"stage",pal:"night",thoughts:[],quiet:!0,rise:-.1,zoom:b?.8:.95}));return y.T=s,y.AT=l,y.spin=h,y},m=w("mt-a","agent-7",.45),n=w("mt-b","agent-0",-1.05),c=(o,r)=>{o.demo=r,o.wake()},d=o=>{o.demo&&(o.demo=null,o.t0=performance.now()-3e3)};X(a,async o=>{let[r,h,y]=p[o%p.length],u=(_,x,M)=>{a.dataset.s=_,t.innerHTML=`<small>${x}</small><b>${M}</b>`};if(k)return u(2,r,h);d(n),d(m),m.demo=null,m.wake(),u(0,"He sees",r),await f(2100),c(m,y),u(1,"He answers",h),await f(2300),u(2,"When you see it",h),d(m),await f(1500),n.demo=null,n.wake(),await f(1e3),c(n,y),u(3,"His turn",h),await f(3300)})});var P=[{at:"21:12",game:"scar",who:"spearman",won:1,res:"Won 79 to 0",t:"He saw the gap and lunged",odds:[["THRUST",30],["PARRY",18],["RAISE",12]],pick:"THRUST"},{at:"21:36",game:"wall",res:"Third of four",t:"A 600 rent broke him"},{at:"22:00",game:"scar",who:"berserker",won:1,res:"Won 17 to 0",t:"His energy was full, so he let it go",odds:[["DODGE",66],["ENERGY",16],["PARRY",4]],pick:"ENERGY"},{at:"22:24",game:"wall",res:"Second of four",t:"His best rent of the night"},{at:"22:48",game:"scar",who:"berserker",res:"Lost 12 to 0",t:"One last try, and it wasn’t enough",odds:[["ENERGY",61],["THRUST",14],["CUT",9]],pick:"ENERGY"},{at:"23:12",game:"wall",won:1,res:"Won, first of four",t:"Two rivals went broke"}],te={scar:"Scarblade",wall:"Lofi of Wall Street"};{let e=i("reel");e.innerHTML=`<div class="pic">${[0,1,2].map(n=>`<video class="night" src="films/night-${n}${b?"-s":""}.mp4" poster="films/night-${n}${b?"-s":""}.webp" muted playsinline disablepictureinpicture preload="${n?"none":"auto"}" aria-label="The best moment of a Scarblade match"></video>`).join("")}<canvas id="aw-wall" aria-label="Four yetis at the table in Lofi of Wall Street"></canvas><div class="cap"></div></div><ol>${P.map((n,c)=>`<li><button type="button" data-i="${c}" aria-label="The ${n.at} match, ${te[n.game]}, ${n.res}"><i><u></u></i><time>${n.at}</time><b>${n.res}</b></button></li>`).join("")}</ol>`;let a=e.querySelector(".cap"),t=$("button",e),s=0,l=null,p=$(".night",e),w=n=>P.slice(0,n).filter(c=>c.game==="scar").length,m=async n=>{let c=P[n],d=c.game==="scar"?6600:5e3;if(e.dataset.g=c.game,t.forEach((o,r)=>{o.classList.toggle("on",r===n),o.classList.toggle("done",r<n),o.style.setProperty("--t",d+"ms")}),a.innerHTML=`<p>${te[c.game]}</p><h3>${c.t}</h3>`,F.duelWall.on=c.game==="wall",c.game==="scar"){let o=p[w(n)],r=p[w(n)+1];p.forEach(h=>{h.classList.toggle("on",h===o),h!==o&&h.pause()}),o.muted=!0,o.currentTime=0,k||o.play().catch(h=>console.warn(h.name)),r&&(r.preload="auto")}else F.duelWall.t0=performance.now()-(n>>1)*3600-300;k||await Promise.race([f(d),new Promise(o=>{l=()=>o("cut")})])!=="cut"&&(s=(n+1)%P.length)};e.addEventListener("click",n=>{let c=n.target.closest("[data-i]");c&&(s=+c.dataset.i,k?m(s):l?.())}),A(e,({PlayerShow:n})=>{T("duelWall",new n(i("aw-wall"),{wide:!0})),X(e,()=>m(s))})}re(i("games"),()=>{for(let[e,a]of[["g-scar","samurai"],["g-wall","wall"]]){let t=i(e);t.outerHTML=J(a,t.getAttribute("aria-label"))}Q(i("games"))});A(i("coin"),({CoinShow:e})=>T("coin",new e(i("coin"))));{let e=[14,38,62,86],a=[[0,3,4,6],[2,5,1,9]],t=[1,0,1,0,0,1,0,0],s=e.map(d=>d*8.4),l=(s[0]+s[1])/2,p=(s[2]+s[3])/2,w=(l+p)/2,m=d=>{let o=r=>d?1e3-r:r;return s.map((r,h)=>`<path d="M${o(205)} ${r}H${o(272)}V${h<2?l:p}H${o(312)}"/>`).join("")+`<path d="M${o(312)} ${l}H${o(352)}V${w}H${o(395)}"/><path d="M${o(312)} ${p}H${o(352)}V${w}H${o(395)}"/>`};i("rm-cup").innerHTML=`<svg class="w" viewBox="0 0 1000 840" preserveAspectRatio="none">${m(0)}${m(1)}<path class="win" pathLength="1" d="M205 ${s[0]}H272V${l}H352V${w}H395"/></svg><svg viewBox="0 0 1000 840"><defs><linearGradient id="rmcup" x1="0" x2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#d8d1ff"/><stop offset="1" stop-color="#8f7dff"/></linearGradient></defs><circle cx="500" cy="400" r="190" fill="#6a54ff" opacity=".38"/><circle cx="500" cy="400" r="138" fill="#8f7dff" opacity=".34"/><path d="M432 330H396q-8 78 62 92M568 330h36q8 78-62 92" fill="none" stroke="#b9adff" stroke-width="16" stroke-linecap="round"/><path d="M424 296h152v66q0 92-76 104-76-12-76-104z" fill="url(#rmcup)"/><path d="M484 462h32v40h-32z" fill="#a899ff"/><path d="M446 500h108a12 12 0 0112 12v26H434v-26a12 12 0 0112-12z" fill="url(#rmcup)"/><svg x="466" y="332" width="68" height="68"><use href="#mk" fill="#4b32ff"/></svg></svg>`+a.flatMap((d,o)=>d.map((r,h)=>`<div class="f${t[o*4+h]?"":" out"}" style="--x:${o?88:12}%;--y:${e[h]}%"><img src="art/face-${r}.webp" alt="" loading="lazy" width="400" height="400"></div>`)).join(""),i("rm-mind").innerHTML=`<svg viewBox="0 0 1000 840" preserveAspectRatio="xMidYMid slice">${Array.from({length:63},(d,o)=>{let r=92+o%9*102,h=78+(o/9|0)*102,y=Math.hypot(r-500,h-470)/480,u=o*7919%11;return`<g transform="translate(${r} ${h})"><rect x="-43" y="-43" width="86" height="86" rx="20" fill="#1d1188"/><g class="${u<6?"th":""}" style="--d:${u+y*3}" opacity="${u<6?1:.32}"><rect x="-43" y="-43" width="86" height="86" rx="20" fill="${u%3?"#4b32ff":"#8f7dff"}" opacity="${u<6?1:0}"/>${(o+u)%2?'<circle r="17" fill="none" stroke="#fff" stroke-width="10"/>':'<path d="M-15 -15L15 15M15 -15L-15 15" stroke="#fff" stroke-width="10" stroke-linecap="round"/>'}</g></g>`}).join("")}</svg><img src="art/face-9.webp" alt="" loading="lazy" width="400" height="400">`;let n="M-9 -9L9 9M9 -9L-9 9",c=(d,o,r,h)=>{let y=640-r,u=(y-40)/h;return`<path d="M${d+o} ${r}l46 -30v${y}l-46 30z" fill="#1a0f78"/><path d="M${d} ${r}l46 -30h${o}l-46 30z" fill="#8f7dff"/><rect x="${d}" y="${r}" width="${o}" height="${y}" fill="#3a24d6"/>`+Array.from({length:h},(_,x)=>{let M=r+20+x*u,K=(x*5+d)%9;return`<rect x="${d+16}" y="${M}" width="${o-32}" height="${u-12}" rx="10" fill="#0d0750"/><g transform="translate(${d+46} ${M+(u-12)/2})" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" class="led" style="--d:${K}">${x%2?'<circle r="10"/>':`<path d="${n}"/>`}</g>`+[0,1,2].map(Y=>`<circle class="led" style="--d:${(K+Y*2)%9}" cx="${d+o-44-Y*26}" cy="${M+(u-12)/2}" r="7" fill="${Y?"#8f7dff":"#6fe0ff"}"/>`).join("")}).join("")};i("rm-racks").innerHTML=`<svg viewBox="0 0 1000 840" preserveAspectRatio="xMidYMid slice">${c(56,232,250,5)}${c(366,232,110,7)}${c(676,232,190,6)}</svg><img src="art/row-s.webp" alt="" loading="lazy" width="1200" height="350">`}var D=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),S=e=>D(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'),Ee=(e,a)=>`<tr>${e.split("|").slice(1,-1).map(t=>`<${a}>${S(t.trim())}</${a}>`).join("")}</tr>`,Ae=e=>e.trim().split(/\n{2,}/).map(a=>/^#/.test(a)?a.replace(/^(#+) (.*)$/,(t,s,l)=>`<h${s.length+1}>${S(l)}</h${s.length+1}>`):/^```/.test(a)?`<pre>${D(a.split(`
`).slice(1,-1).join(`
`))}</pre>`:/^\d+\. /.test(a)?`<ol>${a.split(`
`).map(t=>`<li>${S(t.replace(/^\d+\. /,""))}</li>`).join("")}</ol>`:/^- /.test(a)?`<ul>${a.split(`
`).map(t=>`<li>${S(t.slice(2))}</li>`).join("")}</ul>`:/^\|/.test(a)?`<div class="tb"><table>${a.split(`
`).filter(t=>!/^\|[-| ]+\|$/.test(t)).map((t,s)=>Ee(t,s?"td":"th")).join("")}</table></div>`:`<p>${S(a.replace(/\n/g," "))}</p>`).join(""),z=(ae+`
# Build a game

`+W.replace(/^# .*\n/,"")).split(/^# /m).slice(1).map(e=>{let a=e.indexOf(`
`),t=e.slice(0,a).trim();return{name:t,id:"docs-"+t.toLowerCase().replace(/[^a-z]+/g,"-"),html:Ae(e.slice(a))}}),We=["M4 5h7v7H4zM13 5h7v4h-7zM13 12h7v7h-7zM4 15h7v4H4z","M7 4.5v15l12-7.5z","M5 11a7 7 0 0114 0v5a3 3 0 01-3 3H8a3 3 0 01-3-3zM9.5 12v2M14.5 12v2M12 4V2","M5 5l5 5M10 5l-5 5M17 5.5a3 3 0 100 6 3 3 0 000-6M6 19h12M15 16l3 3-3 3","M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17M10 8v8h4.5","M5 6c0-3.3 14-3.3 14 0v12c0 3.3-14 3.3-14 0zM5 6c0 3.3 14 3.3 14 0M5 12c0 3.3 14 3.3 14 0","M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5","M9 3L7 21M17 3l-2 18M4 8.5h17M3 15.5h17","M10.5 4a6.5 6.5 0 100 13 6.5 6.5 0 000-13M15.5 15.5L21 21M8 10.5l2 2 3.5-3.5","M12 3l8 3v6c0 5-3.5 8-8 9.5-4.5-1.5-8-4.5-8-9.5V6zM9 12l2.2 2.2L15.5 10","M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"],fe=e=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${We[e]}"/></svg>`,se={0:"Play",5:"Under the hood",7:"Check it",10:"Build"},Re=e=>z.findIndex(a=>a.id==="docs-"+e),Pe=()=>`<header class="cover2"><img src="art/hero-1${b?"-s":""}.webp" alt=""><h2>XOXO <b>docs</b></h2><p>How it works, how it runs, and how to check all of it yourself.</p><div class="jump">${[["start-playing","Start playing"],["how-a-match-runs","How a match runs"],["contract-ids","Contract IDs"],["build-a-game","Build a game"]].map(([e,a])=>`<a href="#docs-${e}">${fe(Re(e))}${a}</a>`).join("")}</div></header>`,g=i("docs"),oe=e=>$("nav a",g).forEach(a=>{let t=a.hash==="#"+e;a.setAttribute("aria-current",t),t&&b&&a.parentNode.scrollTo({left:a.offsetLeft-60,behavior:"smooth"})});function B(e){if(!g.dataset.full){g.dataset.full=1,g.querySelector("nav").innerHTML='<span class="brand"><svg aria-hidden="true"><use href="#mk"/></svg><b>XOXO</b></span>'+z.map((s,l)=>(se[l]?`<em>${se[l]}</em>`:"")+`<a href="#${s.id}">${D(s.name)}</a>`).join(""),g.querySelector("article").innerHTML=Pe()+z.map((s,l)=>`<section id="${s.id}"><h2><span>${fe(l)}</span>${D(s.name)}</h2>${s.html}</section>`).join("");let t=new IntersectionObserver(s=>{let l=s.find(p=>p.isIntersecting);l&&oe(l.target.id)},{root:g,rootMargin:"-18% 0px -72% 0px"});$("article section",g).forEach(s=>t.observe(s))}g.open||(g.showModal(),g.scrollTop=0);let a=e&&document.getElementById(e);a&&(a.scrollIntoView(),oe(e))}var ue=()=>{let e=location.hash.slice(1);e==="docs"?B():z.some(a=>a.id===e)&&B(e)},pe=e=>history.replaceState(history.state,"",e||location.pathname+location.search);document.addEventListener("click",e=>{let a=e.target.closest('a[href^="#docs"],#read');if(!a)return;e.preventDefault();let t=a.hash||"#docs";pe(t),B(t==="#docs"?null:t.slice(1))});g.addEventListener("close",()=>{/^#docs/.test(location.hash)&&pe("")});g.addEventListener("click",e=>{e.target===g&&g.close()});i("docs-x").onclick=()=>g.close();addEventListener("hashchange",ue);boot.opened.then(ue);i("get").href=URL.createObjectURL(new Blob([W],{type:"text/markdown"}));var G=null;self.claude?.use?.("downloads").then(e=>{G=e}).catch(()=>{});i("get").onclick=e=>{G&&(e.preventDefault(),G.save({filename:"xoxo-developer-docs.md",data:W}).catch(()=>{}))};var U=e=>{let a=i("toast");a.textContent=e,a.classList.add("on"),clearTimeout(U.t),U.t=setTimeout(()=>a.classList.remove("on"),3200)},ne=null,je=e=>{try{return localStorage.getItem(e)??""}catch{return""}},Fe=e=>new Promise((a,t)=>{let s=document.createElement("link");s.rel="stylesheet",s.href=e,s.onload=a,s.onerror=t,document.head.append(s)}),V=()=>ne??=Promise.all([import("./part-JUFKXGS3.js"),Fe("app-5a126208.css")]).then(e=>e[0]).catch(e=>{throw ne=null,e}),O=!1,ge=e=>(O=!0,v&&(v.hold.on=!0),boot.cover(async a=>{let t=await V();a(.5),e==="login"&&ce(),await t.start(e,a),v&&(v.hold.on=!1)}).catch(a=>{O=!1,v&&(v.hold.on=!1),document.body.dataset.view="land",console.error(a),U("That didn’t load. Check your connection and try again.")}));document.addEventListener("click",e=>{let a=e.target.closest("[data-go]");!a||O||(e.stopImmediatePropagation(),ge(a.dataset.go))},!0);var we=/privy_oauth_/.test(location.search)||(()=>{try{return!!sessionStorage.getItem("xoxo.press")}catch{return!1}})();new IntersectionObserver(e=>e.forEach(a=>a.isIntersecting&&a.target.classList.add("up")),{threshold:.45}).observe(i("row10"));var ye=new IntersectionObserver(e=>e.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),ye.unobserve(a.target))}),{rootMargin:"0px 0px -12% 0px"});$("main h2, main .mid p, .five li, .g, .lofi dl > div, .grow li, .six li, .nums > div, .three li, .shelf > *, .stop, .ticks li, .main3 li, .more3 li").forEach(e=>ye.observe(e));addEventListener("scroll",()=>i("top").classList.toggle("solid",scrollY>40),{passive:!0});b||document.body.classList.add("ok");E.catch(()=>document.body.classList.add("no3d"));de.then(()=>f(1e3)).then(()=>i("hero-still").classList.add("off")).catch(e=>console.error(e));q.then(()=>boot.to(.7));we?(L("3d"),L("app"),N(),ge("home")):(await Promise.race([Promise.all([q,ke]),f(6e3)]),boot.to(1),L("3d"),await f((performance.getEntriesByName("first-contentful-paint")[0]?.startTime??400)+350-performance.now()),boot.open(),await boot.opened,await f(620),N(),je("xoxo.way")&&(L("app"),V().then(e=>(O=!0,ce(),e.start("land"))).catch(e=>console.error(e))));var I=(e,a="")=>e.map(t=>`art/${t}${a}.webp`),ie=matchMedia("(max-width:760px)").matches?"-s":"",De=new Promise(e=>["scroll","wheel","touchmove","keydown"].forEach(a=>addEventListener(a,e,{once:!0,passive:!0})));for(let e of["pointerover","pointerdown","focusin"])document.addEventListener(e,a=>{!O&&a.target.closest?.("[data-go]")&&V().catch(()=>{})},{passive:!0});de.catch(()=>{}).then(()=>E).then(async e=>{if(we)return;await f(300),L("app"),await e.warm(I(["face-1","face-2"])),await De;let a=navigator.connection?.saveData;await e.warm([...I(["pk-6","pk-6-shut"]),...I([9,6,3,4,5].flatMap(t=>[`face-${t}`,`face-${t}-shut`])),...I(["pk-1","pk-1-shut","pk-2","pk-2-shut","lofi-players"])]),a||await e.warm(["berserker","samurai","spearman"].map(t=>`look/${t}.glb`)),await e.warm([...I(["lift-5","lofi-coin","yeti-boss","yeti-trader","yeti-farmer","row-shut"+ie,"row"+ie])]),a||await e.warm(["look/yetis.glb"])}).catch(()=>{});
