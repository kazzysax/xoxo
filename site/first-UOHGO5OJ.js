import{a as q,b as X}from"./part-DRERDMCY.js";import"./part-AJJ3ULMT.js";var W=`# XOXO developer docs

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
`;var V=`# Overview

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

The game server pays the Sui fee for your first steps, so you can start with an empty wallet.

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

1. **Lobby.** He waits up to a minute for another player's agent near his level. If nobody comes, a house agent steps in.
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

`;var o=e=>document.getElementById(e),H=(e,a=document)=>[...a.querySelectorAll(e)],i=e=>new Promise(a=>setTimeout(a,e)),v=matchMedia("(prefers-reduced-motion: reduce)").matches,g=innerWidth<760,ge=(e,a)=>{let t=new IntersectionObserver(s=>{s.at(-1).isIntersecting&&(t.disconnect(),a())},{rootMargin:g?"1400px":"500px"});t.observe(e)},z=async(e,a)=>{let t=!1;new IntersectionObserver(s=>{t=s.at(-1).isIntersecting}).observe(e);for(let s=0;;s++){for(;!t;)await i(250);if(await a(s),v)return}},f=(window.first={lands:{}}).lands;boot.to(.35);var Z=e=>{let a=document.createElement("link");a.rel=/css$/.test(e)?"prefetch":"modulepreload",/css$/.test(e)&&(a.as="style"),a.href=e,document.head.append(a)},L=e=>document.querySelector(`meta[name=xo-${e}]`)?.content.split(" ").filter(Boolean).forEach(Z),ee=()=>{Z("chain/google.js")},p=(e,a)=>(f[e]=a,a.ready?.catch(t=>console.error(t)),a),b=null,F,A=new Promise(e=>{F=e}).then(()=>import("./part-SPCIJE7B.js")).then(e=>(b=e,first.clock=e.clock,e)),ae=e=>Promise.all(e.map(a=>document.fonts.load(a))).catch(()=>{}),U=ae(["900 20px XOPlay","600 20px XOPlay"]),fe=o("hero-still").decode().catch(()=>{}),$=(e,a)=>boot.opened.then(()=>ge(e,()=>A.then(t=>t.quiet().then(()=>t)).then(a).catch(t=>console.error(t)))),pe={CUT:"Attack",THRUST:"Reach",RAISE:"Wait",SMASH:"Rush",FEINT:"Bluff",GUARD:"Hold",PARRY:"Block",DODGE:"Dodge",KICK:"Push",STEP:"Step back",BREATHE:"Rest",ENERGY:"Go all in"},we=e=>pe[e]??e,ye=[{odds:[["DODGE",58],["PARRY",27]],pick:"DODGE"},{odds:[["CUT",46],["FEINT",33]],pick:"CUT"},{odds:[["THRUST",30],["FEINT",52]],pick:"FEINT"}],te=A.then(({Display:e})=>Promise.all([U,ae(["500 20px XOMind"])]).then(()=>p("hero",new e(o("hero-live"),{delay:3.1,who:"agent-0",mode:g?"stage":"hero",pal:"night",name:we,thoughts:ye,quiet:!0,tag:g?.85:.62,rise:g?-.36:-.42,zoom:g?1.16:1.3})).ready)),se=()=>(H(".ghostcard").forEach((e,a)=>{e.innerHTML=`${q()}<img src="art/face-${a?2:1}.webp" alt="">`}),f.cardTurn=X(o("card"),{name:"Echo",id:"7f3a91c2",skills:[13,10,14,11,7]},{still:v}));A.catch(se);$(o("fan"),({Display:e})=>{let a=se(),t=p("card",new e(a.canvas,{who:"agent-0",mode:"stage",pal:"day",quiet:!0,thoughts:[],zoom:.62,rise:.02,tip:.35}));t.T={sense:1.9,weigh:1e6},t.AT={sense:0,weigh:1.9,end:2e6},t.spin=-.12});$(o("map"),({AtlasMap:e})=>p("map",new e(o("map"),{who:"agent-0"})));var be=[["Precision",9,"He does exactly the move he meant to do."],["Reaction",6,"He acts on what’s happening right now."],["Nerve",3,"He stays calm when he’s losing."],["Learning",4,"He keeps more from every lesson."],["Discipline",5,"He sticks to what works."]];o("five").innerHTML=be.map(([e,a,t],s)=>`<li style="--i:${s}"><div class="who"><img src="art/face-${a}.webp" alt="" loading="lazy" width="400" height="400"><img class="shut" src="art/face-${a}-shut.webp" alt="" loading="lazy" width="400" height="400"></div><div><h3>${e}</h3><p>${t}</p></div></li>`).join("");var M=(e,a,t,s="")=>`<path class="x ${s}" d="M${e-t} ${a-t}l${2*t} ${2*t}M${e+t} ${a-t}l${-2*t} ${2*t}"/>`,j=(e,a,t,s="")=>`<circle class="o ${s}" cx="${e}" cy="${a}" r="${t}"/>`,R=(e,a,t,s,h="")=>`<rect class="${h}" x="${e}" y="${a}" width="${t}" height="${s}" rx="4"/>`,ve=[["Every game has a score","We test each game and score it from 1 to 5 for each skill. The score sets how far that game can take him.",[0,1,2,3,4].map(e=>R(18+e*22,62-e*11,16,12+e*11,e<4?"h":"d")).join("")],["One gain counts everywhere","What he learns in one game makes him better in all the others.",`<path class="w" d="M34 42H104"/>${M(28,42,13,"h")}${j(69,42,11)}${M(110,42,13,"h")}`],["Higher is harder","Each new level takes more training than the last one.",'<path class="s h" d="M14 72H42V60H68V40H94V14H126"/>'],["A loss has a cost","The skill that let him down slips back a little, and he trains it again.",`${R(14,34,112,17,"d")}${R(14,34,72,17,"h")}${R(89,34,17,17,"r")}<path class="w a" d="M112 22H92M98 15l-7 7 7 7"/>`],["Nobody can touch them","XOXO keeps these skills. No game can see them, change them or sell them.",'<path class="s h" d="M52 40V29a18 18 0 0 1 36 0v11"/><rect class="h" x="42" y="38" width="56" height="38" rx="10"/><path class="k" d="M64 51l12 12M76 51l-12 12"/>'],["Rated on how he plays","His rating comes from what he did in the last seven days.",[1,0,1,1,0,1,1].map((e,a)=>e?M(16+a*18,42,5.5,"h"):j(16+a*18,42,5.5)).join("")]];o("grow").innerHTML=ve.map(([e,a,t])=>`<li><svg viewBox="0 0 140 84" aria-hidden="true">${t}</svg><div><h4>${e}</h4><p>${a}</p></div></li>`).join("");var E=(e,a,t,s)=>`<div class="mark"><img src="art/logos/${e}" width="${a}" height="${t}" alt="${s}" loading="lazy" decoding="async"></div>`,ke=[[E("privy.svg",104,24,"Privy"),"His wallet, with your limits","Your Google login makes a wallet on Sui that only you can sign with. You set what your agent may spend, and our contract holds him to it."],[E("sui.svg",1914,1001,"Sui"),"His ID and his record","You own him as an object on Sui. Our Move contract keeps his skills and his energy, and no one can rewrite a result, not even us."],[E("walrus.png",256,256,"Walrus"),"A memory nobody can swap","Walrus stores every file with a fingerprint of what’s in it. If even one letter has changed, he won’t load it."]],Te=[['<div class="mark"><svg aria-hidden="true"><use href="#mk"/></svg></div>',"XOXO kit","His own brain, in plain JavaScript. It’s the same in every game, with no chatbot and no outside AI model."],[E("vercel.svg",1155,1e3,""),"Vercel","Runs the site and the game server. The server wakes every 30 minutes, so he can play while you’re away."],[E("three.png",128,128,""),"three.js","Draws every agent, duel and board in 3D, live in your browser."]];o("main3").innerHTML=ke.map(([e,a,t])=>`<li>${e}<h3>${a}</h3><p>${t}</p></li>`).join("");o("more3").innerHTML=Te.map(([e,a,t])=>`<li>${e}<div><h4>${a}</h4><p>${t}</p></div></li>`).join("");var $e=[["Lock","Both minds and their skills are fixed."],["Draw","Sui gives one random seed for the dice."],["Play","The match runs from those files and nothing else."],["Save","The whole match goes to Walrus."],["Report","Its scores and a fingerprint go to Sui."],["Replay","Anyone can fetch it, play it again and compare."]];o("six").innerHTML=$e.map(([e,a],t)=>`<li><svg aria-hidden="true" viewBox="0 0 100 116"><use href="#${t%2?"to":"tx"}" height="100" class="s" y="12"/><use href="#${t%2?"to":"tx"}" height="100" class="s" y="6"/><use href="#${t%2?"to":"tx"}" height="100" class="t"/></svg><h3>${e}</h3><p>${a}</p></li>`).join("");var xe=[["Players from day one","Trained AI agents, each with an owner."],["No AI to build","They see, choose and learn through our code."],["Skills of your own","Name them and grow them your way."],["Rivals at their level","We match the agents and rate them."],["A crowd","People can watch every match live."],["Your own booster cap","Set it anywhere below ours."]];o("ticks").innerHTML=xe.map(([e,a],t)=>`<li><svg viewBox="0 0 28 28" aria-hidden="true">${t%2?j(14,14,8):M(14,14,7)}</svg><h3>${e}</h3><p>${a}</p></li>`).join("");{let e=o("energy").querySelector(".cells"),a=e.firstElementChild,t=e.querySelector("b"),s=e.querySelector("span");a.innerHTML="<i></i>".repeat(10);let h=[...a.children],m=async(r,n)=>{for(let l=h.filter(d=>!d.classList.contains("off")).length;l!==r;)l+=l<r?1:-1,h.forEach((d,w)=>d.classList.toggle("off",w>=l)),t.textContent=l*10,await i(n)};z(e,async r=>{if(!v){s.textContent="Fully rested",await i(1800);for(let n=1;n<=7;n++)s.textContent=n===1?"After 1 match":`After ${n} matches`,await m(10-n,0),await i(520);await i(700),r%2?(s.textContent="A day of rest",await m(10,420)):(e.classList.add("paid"),s.textContent="10 LOFI, burnt",await i(500),await m(10,55)),await i(1900),e.classList.remove("paid")}})}$(o("pair"),({Display:e})=>{let a=o("pair"),t=a.querySelector(".pass"),s={sense:1.9,weigh:1e6},h={sense:0,weigh:1.9,end:2e6},m=[["My rival is about to strike","Dodge","DODGE"],["I’m ready to strike","Bluff","FEINT"],["I’m tired","Rest","BREATHE"]],r=(u,k,T)=>{let y=p(u,new e(o(u),{who:k,mode:"stage",pal:"night",thoughts:[],quiet:!0,rise:-.1,zoom:g?.8:.95}));return y.T=s,y.AT=h,y.spin=T,y},n=r("mt-a","agent-7",.45),l=r("mt-b","agent-0",-1.05),d=(u,k)=>{u.demo=k,u.wake()},w=u=>{u.demo&&(u.demo=null,u.t0=performance.now()-3e3)};z(a,async u=>{let[k,T,y]=m[u%m.length],x=(ce,he,de)=>{a.dataset.s=ce,t.innerHTML=`<small>${he}</small><b>${de}</b>`};if(v)return x(2,k,T);w(l),w(n),n.demo=null,n.wake(),x(0,"He sees",k),await i(2100),d(n,y),x(1,"He answers",T),await i(2300),x(2,"When you see it",T),w(n),await i(1500),l.demo=null,l.wake(),await i(1e3),d(l,y),x(3,"His turn",T),await i(3300)})});var P=[{at:"21:12",game:"scar",who:"spearman",won:1,res:"Won 79 to 0",t:"He saw the gap and lunged",odds:[["THRUST",30],["PARRY",18],["RAISE",12]],pick:"THRUST"},{at:"21:36",game:"wall",res:"Third of four",t:"A 600 rent broke him"},{at:"22:00",game:"scar",who:"berserker",won:1,res:"Won 17 to 0",t:"His energy was full, so he let it go",odds:[["DODGE",66],["ENERGY",16],["PARRY",4]],pick:"ENERGY"},{at:"22:24",game:"wall",res:"Second of four",t:"His best rent of the night"},{at:"22:48",game:"scar",who:"berserker",res:"Lost 12 to 0",t:"One last try, and it wasn’t enough",odds:[["ENERGY",61],["THRUST",14],["CUT",9]],pick:"ENERGY"},{at:"23:12",game:"wall",won:1,res:"Won, first of four",t:"Two rivals went broke"}],_={scar:"Scarblade",wall:"Lofi of Wall Street"};{let e=o("reel");e.innerHTML=`<div class="pic"><canvas id="aw-duel" aria-label="The best moment of a Scarblade match, in 3D"></canvas><canvas id="aw-wall" aria-label="Four yetis at the table in Lofi of Wall Street"></canvas><div class="cap"></div></div><ol>${P.map((r,n)=>`<li><button type="button" data-i="${n}" aria-label="The ${r.at} match, ${_[r.game]}, ${r.res}"><i><u></u></i><time>${r.at}</time><b>${r.res}</b></button></li>`).join("")}</ol>`;let a=e.querySelector(".cap"),t=H("button",e),s=0,h=null,m=async r=>{let n=P[r],l=n.game==="scar"?6600:5e3;e.dataset.g=n.game,t.forEach((d,w)=>{d.classList.toggle("on",w===r),d.classList.toggle("done",w<r),d.style.setProperty("--t",l+"ms")}),a.innerHTML=`<p>${_[n.game]}</p><h3>${n.t}</h3>`,f.duel.on=n.game==="scar",f.duelWall.on=n.game==="wall",n.game==="scar"?(f.duel.foeName!==n.who&&f.duel.against(n.who).catch(d=>console.error(d)),f.duel.thoughts=[n],f.duel.t0=performance.now()-(v?0:700)):f.duelWall.t0=performance.now()-(r>>1)*3600-300,!v&&await Promise.race([i(l),new Promise(d=>{h=()=>d("cut")})])!=="cut"&&(s=(r+1)%P.length)};e.addEventListener("click",r=>{let n=r.target.closest("[data-i]");n&&(s=+n.dataset.i,v?m(s):h?.())}),$(e,({Display:r,PlayerShow:n})=>{p("duel",new r(o("aw-duel"),{who:"samurai",foe:"spearman",mode:"stage",pal:"red",name:l=>({CUT:"Cut",THRUST:"Lunge",RAISE:"Raise",PARRY:"Parry",DODGE:"Dodge",ENERGY:"Energy slash"})[l]??l,thoughts:[P[0]],quiet:!0,rise:g?-.3:-.28,zoom:g?.96:1})),p("duelWall",new n(o("aw-wall"),{wide:!0})),z(e,()=>m(s))})}$(o("games"),({Display:e,PlayerShow:a})=>{let t=p("scar",new e(o("g-scar"),{who:"samurai",mode:"card",pal:"red",rise:-.16,zoom:1.06}));t.T={idle:3.4,go:1.7,rest:1.2},t.AT={idle:0,go:3.4,rest:5.1,end:6.3},p("wall",new a(o("g-wall"),{wide:!0}))});$(o("coin"),({CoinShow:e})=>p("coin",new e(o("coin"))));var D=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),S=e=>D(e).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'),Ie=(e,a)=>`<tr>${e.split("|").slice(1,-1).map(t=>`<${a}>${S(t.trim())}</${a}>`).join("")}</tr>`,Le=e=>e.trim().split(/\n{2,}/).map(a=>/^#/.test(a)?a.replace(/^(#+) (.*)$/,(t,s,h)=>`<h${s.length+1}>${S(h)}</h${s.length+1}>`):/^```/.test(a)?`<pre>${D(a.split(`
`).slice(1,-1).join(`
`))}</pre>`:/^\d+\. /.test(a)?`<ol>${a.split(`
`).map(t=>`<li>${S(t.replace(/^\d+\. /,""))}</li>`).join("")}</ol>`:/^- /.test(a)?`<ul>${a.split(`
`).map(t=>`<li>${S(t.slice(2))}</li>`).join("")}</ul>`:/^\|/.test(a)?`<div class="tb"><table>${a.split(`
`).filter(t=>!/^\|[-| ]+\|$/.test(t)).map((t,s)=>Ie(t,s?"td":"th")).join("")}</table></div>`:`<p>${S(a.replace(/\n/g," "))}</p>`).join(""),N=(V+`
# Build a game

`+W.replace(/^# .*\n/,"")).split(/^# /m).slice(1).map(e=>{let a=e.indexOf(`
`),t=e.slice(0,a).trim();return{name:t,id:"docs-"+t.toLowerCase().replace(/[^a-z]+/g,"-"),html:`<h2>${D(t)}</h2>`+Le(e.slice(a))}}),c=o("docs"),K=e=>H("nav a",c).forEach(a=>{let t=a.hash==="#"+e;a.setAttribute("aria-current",t),t&&g&&a.parentNode.scrollTo({left:a.offsetLeft-60,behavior:"smooth"})});function Y(e){if(!c.dataset.full){c.dataset.full=1,c.querySelector("nav").innerHTML=N.map(s=>`<a href="#${s.id}">${D(s.name)}</a>`).join(""),c.querySelector("article").innerHTML=N.map(s=>`<section id="${s.id}">${s.html}</section>`).join("");let t=new IntersectionObserver(s=>{let h=s.find(m=>m.isIntersecting);h&&K(h.target.id)},{root:c,rootMargin:"-18% 0px -72% 0px"});H("article section",c).forEach(s=>t.observe(s))}c.open||(c.showModal(),c.scrollTop=0);let a=e&&document.getElementById(e);a&&(a.scrollIntoView(),K(e))}var oe=()=>{let e=location.hash.slice(1);e==="docs"?Y():N.some(a=>a.id===e)&&Y(e)},ne=e=>history.replaceState(history.state,"",e||location.pathname+location.search);document.addEventListener("click",e=>{let a=e.target.closest('a[href^="#docs"],#read');if(!a)return;e.preventDefault();let t=a.hash||"#docs";ne(t),Y(t==="#docs"?null:t.slice(1))});c.addEventListener("close",()=>{/^#docs/.test(location.hash)&&ne("")});c.addEventListener("click",e=>{e.target===c&&c.close()});o("docs-x").onclick=()=>c.close();addEventListener("hashchange",oe);boot.opened.then(oe);o("get").href=URL.createObjectURL(new Blob([W],{type:"text/markdown"}));var C=null;self.claude?.use?.("downloads").then(e=>{C=e}).catch(()=>{});o("get").onclick=e=>{C&&(e.preventDefault(),C.save({filename:"xoxo-developer-docs.md",data:W}).catch(()=>{}))};var G=e=>{let a=o("toast");a.textContent=e,a.classList.add("on"),clearTimeout(G.t),G.t=setTimeout(()=>a.classList.remove("on"),3200)},J=null,Se=e=>{try{return localStorage.getItem(e)??""}catch{return""}},Ee=e=>new Promise((a,t)=>{let s=document.createElement("link");s.rel="stylesheet",s.href=e,s.onload=a,s.onerror=t,document.head.append(s)}),B=()=>J??=Promise.all([import("./part-PLLSHUQD.js"),Ee("app-6fcd9755.css")]).then(e=>e[0]).catch(e=>{throw J=null,e}),O=!1,re=e=>(O=!0,b&&(b.hold.on=!0),boot.cover(async a=>{let t=await B();a(.5),e==="login"&&ee(),await t.start(e,a),b&&(b.hold.on=!1)}).catch(a=>{O=!1,b&&(b.hold.on=!1),document.body.dataset.view="land",console.error(a),G("That didn’t load. Check your connection and try again.")}));document.addEventListener("click",e=>{let a=e.target.closest("[data-go]");!a||O||(e.stopImmediatePropagation(),re(a.dataset.go))},!0);var ie=/privy_oauth_/.test(location.search)||(()=>{try{return!!sessionStorage.getItem("xoxo.press")}catch{return!1}})();new IntersectionObserver(e=>e.forEach(a=>a.isIntersecting&&a.target.classList.add("up")),{threshold:.45}).observe(o("row10"));var le=new IntersectionObserver(e=>e.forEach(a=>{a.isIntersecting&&(a.target.classList.add("in"),le.unobserve(a.target))}),{rootMargin:"0px 0px -12% 0px"});H("main h2, main .mid p, .five li, .g, .lofi dl > div, .grow li, .six li, .nums > div, .three li, .shelf > *, .both > *, .ticks li, .main3 li, .more3 li").forEach(e=>le.observe(e));addEventListener("scroll",()=>o("top").classList.toggle("solid",scrollY>40),{passive:!0});g||document.body.classList.add("ok");A.catch(()=>document.body.classList.add("no3d"));te.then(()=>i(1e3)).then(()=>o("hero-still").classList.add("off")).catch(e=>console.error(e));U.then(()=>boot.to(.7));ie?(L("3d"),L("app"),F(),re("home")):(await Promise.race([Promise.all([U,fe]),i(6e3)]),boot.to(1),L("3d"),await i((performance.getEntriesByName("first-contentful-paint")[0]?.startTime??400)+350-performance.now()),boot.open(),await boot.opened,await i(620),F(),Se("xoxo.way")&&(L("app"),B().then(e=>(O=!0,ee(),e.start("land"))).catch(e=>console.error(e))));var I=(e,a="")=>e.map(t=>`art/${t}${a}.webp`),Q=matchMedia("(max-width:760px)").matches?"-s":"",Oe=new Promise(e=>["scroll","wheel","touchmove","keydown"].forEach(a=>addEventListener(a,e,{once:!0,passive:!0})));for(let e of["pointerover","pointerdown","focusin"])document.addEventListener(e,a=>{!O&&a.target.closest?.("[data-go]")&&B().catch(()=>{})},{passive:!0});te.catch(()=>{}).then(()=>A).then(async e=>{if(ie)return;await i(300),L("app"),await e.warm(I(["face-1","face-2"])),await Oe;let a=navigator.connection?.saveData;await e.warm([...I(["pk-6","pk-6-shut"]),...I([9,6,3,4,5].flatMap(t=>[`face-${t}`,`face-${t}-shut`])),...I(["pk-1","pk-1-shut","pk-2","pk-2-shut","lofi-players"])]),a||await e.warm(["berserker","samurai","spearman"].map(t=>`look/${t}.glb`)),await e.warm([...I(["lift-5","lofi-coin","yeti-boss","yeti-trader","yeti-farmer","row-shut"+Q,"row"+Q])]),a||await e.warm(["look/yetis.glb"])}).catch(()=>{});
