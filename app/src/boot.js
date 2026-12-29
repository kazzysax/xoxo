// The opening: X O X O fills as the first screen arrives, then the last O opens onto the page. It waits for the page and for nothing else.
(() => { const b = document.getElementById('boot'), t = [...b.querySelectorAll('svg')], html = document.documentElement; html.classList.add('booting'); let p = 0, open = false, going = null, end = 0;
  const show = () => t.forEach((s, i) => s.classList.toggle('on', p > i / 4 + .02));
  window.boot = { opened: new Promise(r => { going = r; }), to(v) { p = Math.max(p, v); show(); },
    open() { if (open) return; open = true; performance.mark('open'); p = 1; show(); const e = t[3].getBoundingClientRect(); b.style.setProperty('--x', e.x + e.width / 2 + 'px'); b.style.setProperty('--y', e.y + e.height * .44 + 'px'); requestAnimationFrame(() => requestAnimationFrame(() => { b.classList.add('go'); html.classList.remove('booting'); going(); end = setTimeout(() => b.classList.add('gone'), 800); })); },
    /** The same X O X O between two screens: it closes, does the work, and opens when the work is done. */
    async cover(work) { clearTimeout(end); b.classList.remove('gone', 'go'); html.classList.add('booting'); open = false; p = 0; this.to(.3); try { return await work(v => this.to(v)); } finally { this.open(); } } };
  boot.to(.1); setTimeout(() => { if (!window.first) boot.open(); }, 15000); // the page's own code never came: show the words anyway
})();
