// The films of the games: they play by themselves, without sound, in any browser and on a small phone. Real videos, so nothing here draws 3D.
// One sharp file for every screen, and the picture that stands there before it moves is that film's own first one, so nothing is hazy and nothing jumps.
// A browser may refuse to start a video on its own (a phone that saves battery, a tab that was hidden). Then it starts at the first touch, and until then its picture stands there.
const waiting = new Set(), known = new WeakSet();
export const first = file => `films/${file}.webp`;
export const film = (file, label = '') => `<video class="loop" src="films/${file}.mp4" poster="${first(file)}" autoplay muted loop playsinline disablepictureinpicture disableremoteplayback preload="auto" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}></video>`;
const start = v => { if (!v.isConnected || v.dataset.off || document.hidden) return; v.muted = true; v.play()?.then(() => waiting.delete(v), e => { if (e.name !== 'AbortError') waiting.add(v); }); };
const look = new IntersectionObserver(es => { for (const e of es) { const v = e.target; if (!v.isConnected) { look.unobserve(v); continue; } if (e.isIntersecting) { delete v.dataset.off; start(v); } else { v.dataset.off = 1; v.pause(); } } }, { rootMargin: '120px' });
/** Looks after every film on the page that isn't looked after yet: plays it while it's in sight, and fetches it once more when the line dropped. */
export function films(root = document) {
  for (const v of root.querySelectorAll('video.loop')) {
    if (known.has(v)) continue; known.add(v); v.muted = v.defaultMuted = true; look.observe(v);
    let tries = 0; const again = () => { if (v.readyState >= 2 || tries++ > 3 || !v.isConnected) return; setTimeout(() => { if (v.isConnected && v.readyState < 2) { v.load(); start(v); } }, 1500 * tries); };
    v.addEventListener('error', again); v.addEventListener('canplay', () => { if (v.paused) start(v); });
    v.addEventListener('pause', () => setTimeout(() => start(v), 300)); // the browser paused it, not we
  }
}
for (const e of ['pointerdown', 'touchend', 'keydown']) addEventListener(e, () => { for (const v of waiting) v.isConnected ? start(v) : waiting.delete(v); }, { passive: true, capture: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) document.querySelectorAll('video.loop').forEach(start); });
