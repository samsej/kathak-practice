// The account: keeps the log and the library marks of a signed-in student on Supabase, so that every device shows the same.
// Both values below are public by design. What each person may read or write is decided in the database (tools/accounts.sql).
// Without a login nothing here talks to anyone. account.html holds the forms; this file holds the copying.
window.Cloud = (() => {
  const URL_ = 'https://zhjcthxzotyzanqownid.supabase.co', KEY = 'sb_publishable_kt58c7OOs7Y_8ORIIJ3zFg_V93BIOP5';
  const CAPTCHA = '0x4AAAAAAHCCtpq-XzabgT9w';                                      // the public site key of Cloudflare Turnstile; empty: no captcha
  const on = !/\.github\.io$/.test(location.hostname) && location.protocol === 'https:';      // GitHub Pages may not take passwords
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const who = () => on ? Log.who() : null, tell = () => dispatchEvent(new Event('kathak-synced'));

  let made;                                                  // the library of Supabase is fetched only when an account is in use
  const client = () => made ||= new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'supabase.js?v=2121'; s.onload = ok; s.onerror = () => { s.remove(); made = null; no(new Error('offline')); }; document.head.append(s);
  }).then(() => {
    const c = supabase.createClient(URL_, KEY, {auth:{storageKey:'kathak-login', flowType:'implicit', detectSessionInUrl:/account(\.html)?$/.test(location.pathname)}});
    c.auth.onAuthStateChange(e => { if (e === 'SIGNED_OUT') leave(); });
    return c;
  });
  const need = r => { if (r.error) throw r.error; return r.data; };

  // --- one device and one account come to the same log ---
  const NUM = ['s', 'score', 'bols', 'beat', 'right', 'bpm', 'of'];
  const pack = ({id, t, u, k, n, ...d}) => ({id, t, u, k, d});
  const unpack = r => { const e = {id:r.id, t:+r.t, u:+r.u, k:r.k, ...r.d}; for (const k of NUM) if (k in e) e[k] = +e[k] || 0; if ('weak' in e && !Array.isArray(e.weak)) delete e.weak; return e; };
  const join = (a, b) => { const o = {read:{...b?.read, ...a?.read}, best:{...b?.best}, seen:{...b?.seen, ...a?.seen}}; for (const k in a?.best) o.best[k] = Math.max(o.best[k] ?? 0, a.best[k]);
    o.tick = {...b?.tick}; for (const k in a?.tick) if (Math.abs(a.tick[k]) > Math.abs(o.tick[k] || 0)) o.tick[k] = a.tick[k]; return o; };      // syllabus ticks: the later change wins, also when it took a tick away
  const same = (a, b) => { const f = o => JSON.stringify(['read', 'best', 'seen', 'tick'].map(k => Object.entries(o?.[k] || {}).sort(([x], [y]) => x < y ? -1 : 1))); return f(a) === f(b); };
  let state = 'idle', note = '', at = 0, busy = null;
  const says = (s, n = '') => { state = s; note = n; dispatchEvent(new Event('kathak-cloud')); };
  const sync = () => busy ||= (navigator.locks ? navigator.locks.request('kathak-sync', once) : once()).finally(() => busy = null);
  async function once() {
    const me = who(); if (!me) return false; let news = false;
    says('busy');
    try {
      const c = await client(), {data:{session}, error} = await c.auth.getSession(); if (error) throw error;
      if (!session || session.user.id !== me.id) { if (!session) leave(); return false; }
      const shelf = 'kathak-sync:' + me.id, mark = get(shelf) || {got:'', cleared:0}, gone = () => who()?.id !== me.id;
      const [pro, lib] = await Promise.all([c.from('profiles').select('first_name,cleared').single(), c.from('library').select('d').maybeSingle()]).then(l => l.map(need));
      if (gone()) return false;
      if (pro.first_name !== me.first) set('kathak-who', {id:me.id, first:pro.first_name});
      if (+pro.cleared > mark.cleared) { Log.store(Log.all().filter(e => e.t >= +pro.cleared)); mark.cleared = +pro.cleared; news = true; }
      // out: what the account does not have
      for (;;) {
        const out = Log.all().filter(e => e.n).slice(0, 200); if (!out.length) break;
        need(await c.from('entries').upsert(out.map(pack), {onConflict:'user_id,id'})); if (gone()) return false;
        const sent = new Map(out.map(e => [e.id, e.u])); Log.store(Log.all().map(e => { if (e.n && sent.get(e.id) === e.u) delete e.n; return e; }));
      }
      // in: what other devices added; a little overlap, in case two of them wrote at the same moment
      let from = mark.got ? new Date(new Date(mark.got) - 12e4).toISOString() : '', last = '';
      for (;;) {
        let q = c.from('entries').select('id,t,u,k,d,got').order('got').order('id').limit(500); if (from) q = q.or(last ? `got.gt."${from}",and(got.eq."${from}",id.gt."${last}")` : `got.gte."${from}"`);
        const l = need(await q); if (gone()) return false; if (!l.length) break;
        const mine = new Map(Log.all().map(e => [e.id, e])); let some = false;
        for (const r of l) { const old = mine.get(r.id); if (!old || +r.u > old.u) { mine.set(r.id, unpack(r)); some = true; } }
        if (some) { Log.store([...mine.values()].sort((a, b) => a.t - b.t)); news = true; }
        ({got:from, id:last} = l.at(-1)); mark.got = from; if (l.length < 500) break;
      }
      // chapters read and best scores: both sides together
      const k = Log.key('kathak-library'), mine = get(k), all = join(mine, lib?.d);
      if (!same(all, mine)) { set(k, all); news = true; }
      if (!same(all, lib?.d)) need(await c.from('library').upsert({d:all}, {onConflict:'user_id'}));
      if (gone()) return false;
      set(shelf, mark); at = Date.now(); says('ok'); if (news) tell(); return true;
    } catch (e) { says(/fetch|network|offline|load failed/i.test(e.message || '') || !navigator.onLine ? 'offline' : 'error', e.message || ''); return false; }
  }

  // --- coming and going ---
  // what was done here before signing in
  const before = () => ({log:Log.all('').length, read:Object.keys(get('kathak-library')?.read || {}).length + Object.keys(get('kathak-library')?.best || {}).length + Object.keys(get('kathak-library')?.tick || {}).length});
  function enter(user, first) { const old = Log.who(); if (old && old.id !== user.id) leave(old); set('kathak-who', {id:user.id, first}); tell(); }
  function bring() {                                         // moves it into the account
    const mine = new Map(Log.all().map(e => [e.id, e])); for (const e of Log.all('')) if (!mine.has(e.id)) mine.set(e.id, {...e, n:1});
    Log.store([...mine.values()].sort((a, b) => a.t - b.t)); set(Log.key('kathak-library'), join(get('kathak-library'), get(Log.key('kathak-library'))));
    localStorage.removeItem('kathak-log'); localStorage.removeItem('kathak-library');
  }
  // the account's copy leaves this device; what has not reached the account waits here for the next sign-in
  function leave(me = Log.who(), all = false) {
    if (!me) return; const wait = all ? [] : Log.all(me.id).filter(e => e.n);
    if (wait.length) Log.store(wait, me.id); else localStorage.removeItem('kathak-log:' + me.id);
    localStorage.removeItem('kathak-library:' + me.id); localStorage.removeItem('kathak-sync:' + me.id); localStorage.removeItem('kathak-who'); tell(); says('idle');
  }
  const waiting = () => Log.all().filter(e => e.n).length;
  async function clear() { try { const c = await client(); need(await c.rpc('clear_history')); return true; } catch { return false; } }

  // one line about the account, for My progress
  function line(p) {
    const me = who(); p.textContent = '';
    const a = document.createElement('a'); a.href = 'account.html'; a.textContent = me ? 'Your account' : 'Sign in or create an account';
    if (me) p.append(`Saved to ${me.first}’s account, on every device where you sign in. `, a); else p.append('It is kept in this browser only. ', a, ' to keep it safe and see it on all your devices.');
  }

  if (on) {
    const nav = document.querySelector('#top a[href$="#progress"]');       // the taal page has no room for one more link: there My progress leads on
    const link = () => {
      const me = who(); let a = document.querySelector('#acc'); if (!nav) return;
      if (!a) { a = document.createElement('a'); a.id = 'acc'; a.href = 'account.html'; a.className = 'pg'; nav.after(a); const s = document.createElement('style'); s.textContent = '@media(max-width:899px){#acc{display:none!important}}'; document.head.append(s); }
      a.textContent = me ? 'Account' : 'Sign in';
    };
    link(); addEventListener('kathak-synced', link);
    const foot = document.querySelector('[data-acc]'); if (foot) { const a = document.createElement('a'); a.href = 'account.html'; a.textContent = 'an account'; foot.replaceChildren(', or in ', a, ' if you make one'); }
    let soon; const later = ms => { if (!who()) return; clearTimeout(soon); soon = setTimeout(sync, ms); };
    addEventListener('kathak-log', () => later(4000)); addEventListener('online', () => later(1000));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - at > 3e5) later(500); });
    addEventListener('storage', e => { if (e.key === 'kathak-who' && JSON.parse(e.oldValue || 'null')?.id !== JSON.parse(e.newValue || 'null')?.id) location.reload(); });      // another tab signed in or out
    if (!/account(\.html)?$/.test(location.pathname)) later(1500);
  }
  return {on, CAPTCHA, client, who, sync, enter, bring, before, leave, waiting, clear, line, get state() { return state; }, get note() { return note; }, get at() { return at; }};
})();
