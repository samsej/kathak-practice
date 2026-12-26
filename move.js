// The site lives at HOME. Its earlier addresses lead there, and hand over the history that a browser holds for them, once.
// First script of every page. The history travels behind the # of the address, which browsers never send to a server.
(() => {
const HOME = 'https://kathak.samsej.com', OLD = ['samsej.github.io', 'kathak-practice.pages.dev'];
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const squeeze = async (b, C) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(C)).arrayBuffer());

if (OLD.includes(location.hostname)) {
  const path = location.pathname.replace(/^\/kathak-practice\//, '/'), to = HOME + path + location.search;
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {      // the installed app cannot move by itself
    addEventListener('DOMContentLoaded', () => { const p = document.createElement('p'), a = document.createElement('a'); a.href = to + location.hash; a.textContent = 'kathak.samsej.com'; p.style.cssText = 'margin:0;padding:10px 16px;background:var(--panel);color:var(--ink);font-size:16px'; p.append('Kathak practice has a new home: ', a, '. Open it in your browser and install it again from there.'); document.body.prepend(p); });
    return;
  }
  (async () => {
    await fetch(HOME + '/theme.css', {mode:'no-cors', cache:'no-store'});                       // without internet the saved copy here goes on working
    let bag = ''; const log = get('kathak-log') || [], library = get('kathak-library');
    if (!get('kathak-moved') && typeof CompressionStream === 'function' && (log.length || library)) for (const n of [3000, 500, 50]) {
      const b = await squeeze(JSON.stringify({log:log.slice(-n), library}), new CompressionStream('gzip')); bag = ''; for (const x of b) bag += String.fromCharCode(x);
      bag = btoa(bag).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, ''); if (bag.length < 4e5) break;
    }
    if (bag) { try { localStorage.setItem('kathak-moved', '1'); } catch {} }
    location.replace(to + (bag && !/access_token|error_code/.test(location.hash) ? `#from=${bag}&to=${encodeURIComponent(location.hash.slice(1))}` : location.hash));
  })().catch(() => {});
  return;
}

// at home: take the bag, but only from the earlier addresses, and only the kinds of things a history holds
const m = location.hash.match(/^#from=([\w-]+)&to=(.*)$/); if (!m) return;
let to = ''; try { to = decodeURIComponent(m[2]); } catch {}
history.replaceState(null, '', location.pathname + location.search + (to ? '#' + to : ''));
let from = ''; try { from = new URL(document.referrer).hostname; } catch {}
if (!OLD.includes(from)) return;
(async () => {
  const s = atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), o = JSON.parse(new TextDecoder().decode(await squeeze(Uint8Array.from(s, c => c.charCodeAt(0)), new DecompressionStream('gzip'))));
  const KIND = ['recite', 'play', 'chapter', 'read', 'quiz', 'watch', 'verse'], TEXT = ['taal', 'pad', 'name', 'key', 'in'], NUM = ['s', 'score', 'bols', 'beat', 'right', 'bpm', 'of'];
  const log = new Map((get('kathak-log') || []).map(e => [e.id, e]));
  for (const e of Array.isArray(o.log) ? o.log.slice(-3000) : []) {
    if (!e || typeof e.id !== 'string' || e.id.length > 80 || !KIND.includes(e.k) || !(e.t > 0) || log.has(e.id)) continue;
    const c = {id:e.id, t:+e.t, u:+e.u || +e.t, n:1, k:e.k}; for (const k of TEXT) if (typeof e[k] === 'string') c[k] = e[k].slice(0, 200); for (const k of NUM) if (e[k] != null) c[k] = +e[k] || 0;
    if (e.feet) c.feet = true; if (Array.isArray(e.weak)) c.weak = e.weak.slice(0, 8).map(x => String(x).slice(0, 80)); log.set(c.id, c);
  }
  localStorage.setItem('kathak-log', JSON.stringify([...log.values()].sort((a, b) => a.t - b.t).slice(-3000)));
  const l = get('kathak-library') || {}, r = {read:{...l.read}, best:{...l.best}, seen:{...l.seen}}, ok = k => /^[\w-]{1,80}$/.test(k);
  for (const k of Object.keys(o.library?.read || {})) if (ok(k)) r.read[k] = 1; for (const [k, v] of Object.entries(o.library?.best || {})) if (ok(k)) r.best[k] = Math.max(r.best[k] ?? 0, +v || 0);
  localStorage.setItem('kathak-library', JSON.stringify(r)); dispatchEvent(new Event('kathak-synced'));
})().catch(e => console.error(e));
})();
