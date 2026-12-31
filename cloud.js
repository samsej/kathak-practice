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
    o.tick = {...b?.tick}; for (const k in a?.tick) if (Math.abs(a.tick[k]) > Math.abs(o.tick[k] || 0)) o.tick[k] = a.tick[k];      // syllabus ticks: the later change wins, also when it took a tick away
    const f = [a?.face?.v, b?.face?.v].filter(Boolean).sort((x, y) => (+y.t || 0) - (+x.t || 0))[0]; if (f) o.face = {v:f}; return o; };      // the student's picture (me.js): the later choice
  const same = (a, b) => { const f = o => (o?.face?.v?.t || 0) + JSON.stringify(['read', 'best', 'seen', 'tick'].map(k => Object.entries(o?.[k] || {}).sort(([x], [y]) => x < y ? -1 : 1))); return f(a) === f(b); };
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
      set(shelf, mark); at = Date.now(); says('ok'); if (news) tell(); content().catch(() => {}); classes().catch(() => {}); plan().catch(() => {}); return true;
    } catch (e) { says(/fetch|network|offline|load failed/i.test(e.message || '') || !navigator.onLine ? 'offline' : 'error', e.message || ''); return false; }
  }

  // --- what teachers changed or added in the quizzes (admin.js), and whether this account may do so. The database decides; this copy only shows the right menu ---
  const CONTENT = 'kathak-content', ADMIN = 'kathak-admin', SUPER = 'kathak-super'; let asked = 0;
  async function content(now) {
    if (!who() || !now && Date.now() - asked < 6e5) return; asked = Date.now();
    const c = await client(), may = need(await c.rpc('is_admin')) === true, id = who()?.id; if (!id) return;
    if (may !== admin()) { if (may) localStorage.setItem(ADMIN, id); else localStorage.removeItem(ADMIN); dispatchEvent(new Event('kathak-synced')); }
    if (may) await c.rpc('is_super').then(r => { if (r.error || who()?.id !== id || (r.data === true) === owner()) return; if (r.data === true) localStorage.setItem(SUPER, id); else localStorage.removeItem(SUPER); dispatchEvent(new Event('kathak-synced')); }, () => {}); else localStorage.removeItem(SUPER);
    if (who()?.id !== id) return;
    const had = get(CONTENT) || {rows:{}, at:''}, rows = had.rows; let from = had.at, some = false;
    for (let n = 0; n < 50; n++) {                           // a page of 500 at a time, by the time of the change
      let q = c.from('content').select('id,d,at').order('at').order('id').limit(500); if (from) q = q.gte('at', n ? from : new Date(new Date(from) - 12e4).toISOString());
      const l = need(await q); for (const r of l) if (JSON.stringify(rows[r.id]) !== JSON.stringify(r.d)) { rows[r.id] = r.d; some = true; }
      if (l.length) from = l.at(-1).at; if (l.length < 500) break;
    }
    set(CONTENT, {rows, at:from}); if (some) dispatchEvent(new Event('kathak-content'));
  }
  const admin = () => !!who() && localStorage.getItem(ADMIN) === who().id;
  const owner = () => !!who() && localStorage.getItem(SUPER) === who().id;      // the super admin, who also sees the guide (guide.js, tools/guide.sql)
  async function teach(id, d) {                              // one change of a teacher; the row stays, so that every device hears of it
    const c = await client(); need(await c.from('content').upsert({id, d}, {onConflict:'id'}));
    const had = get(CONTENT) || {rows:{}, at:''}; had.rows[id] = d; set(CONTENT, had); dispatchEvent(new Event('kathak-content'));
  }

  // --- the classes this account teaches or attends (class.js, tools/class.sql). This copy is for the bar and the menu; the database decides what each may see ---
  const CLASS = 'kathak-class', NEWS = 'kathak-forms', CHOSEN = 'kathak-class-on', VISIT = 'kathak-visit'; let looked = 0;
  const groups = () => who() ? Who.groups() : [], group = () => who() ? Who.group() : undefined;      // bar.js reads the copy
  async function classes(now) {
    if (!who() || !now && Date.now() - looked < 12e4) return groups(); looked = Date.now();
    const c = await client(), id = who().id, [l, f, t] = await Promise.all([c.rpc('my_classes').then(need), ...['forms_news', 'together_news'].map(f => c.rpc(f).then(r => r.error ? r.error.code === 'PGRST202' ? {} : null : r.data, () => null))]); if (who()?.id !== id) return [];
    const day = new Date(), d = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;      // the daily visit, once a day, for the class
    if (l.some(x => x.role === 'student') && localStorage.getItem(VISIT) !== id + d) c.rpc('here_today', {d}).then(r => { if (!r.error) localStorage.setItem(VISIT, id + d); }, () => {});
    const old = JSON.stringify(news()), was = news(), fresh = {...(f || was), ...(t ? t.classes ? {together:t} : {} : was.together ? {together:was.together} : {})}; set(NEWS, {id, n:fresh}); if (JSON.stringify(fresh) !== old && JSON.stringify(l) === JSON.stringify(groups())) dispatchEvent(new Event('kathak-class'));
    if (JSON.stringify(l) !== JSON.stringify(groups())) { set(CLASS, {id, l}); dispatchEvent(new Event('kathak-class')); }
    return l;
  }
  // what waits in the forms: for a parent, a student and a teacher (forms_news in tools/forms.sql). Empty until that script has run
  const news = () => { const n = get(NEWS); return who() && n?.id === who().id && n.n || {}; };
  const choose = id => { localStorage.setItem(CHOSEN, id); const g = groups().find(x => x.id === id); if (g && g.role !== 'student') localStorage.setItem('kathak-dance', g.dance || 'kathak'); dispatchEvent(new Event('kathak-class')); };

  // --- the videos of a class (video.js). A file goes before its row does, because a file without a row belongs to nobody.
  // by: {student_id} or {class_id}. Before a student, a class or an account is deleted ---
  const reel = v => `${v.class_id}/${v.student_id}/${v.id}.${v.kind}`;
  const thing = f => `${f.class_id}/shelf/${f.id}.${f.ext}`, voice = m => `${m.class_id}/${m.student_id}/${m.id}.${m.voice}`, sound = f => `${f.class_id}/rachna/${f.id}.${f.ext}`, GONE = /^(PGRST205|42P01|42703)$/;
  // the shelf of a class and the spoken messages, which lie in a store of their own (shelf.js, voice.js)
  async function unfile(by) {
    const c = await client(), [col, id] = Object.entries(by)[0], away = async (table, cols, name) => {
      let q = c.from(table).select(cols).eq(col, id); q = table === 'class_talk' ? q.neq('voice', '') : q.neq('ext', ''); const r = await q.limit(1000); if (r.error && GONE.test(r.error.code)) return;
      const l = need(r); for (let i = 0; i < l.length; i += 100) need(await c.storage.from('class-files').remove(l.slice(i, i + 100).map(name))); if (l.length === 1000) throw new Error('more');
    };
    await pictures(c, col, id);
    if (col === 'class_id') { await away('class_files', 'id,class_id,ext', thing); await away('class_sounds', 'id,class_id,ext', sound); } await away('class_talk', 'id,class_id,student_id,voice', voice);
  }
  // the pictures of performances and of the journeys (together.js). Nothing to do before tools/together.sql has run
  async function pictures(c, col, id) {
    const of = async (table, cols, name, only) => { let q = c.from(table).select(cols).eq(col, id); if (only) q = q.eq(only, true); const r = await q.limit(1000); if (r.error && GONE.test(r.error.code)) return; const l = need(r); for (let i = 0; i < l.length; i += 100) need(await c.storage.from('class-moments').remove(l.slice(i, i + 100).map(name))); if (l.length === 1000) throw new Error('more'); };
    if (col === 'class_id') await of('class_show_photos', 'id,show_id,class_id', p => `${p.class_id}/show/${p.show_id}/${p.id}.jpg`);
    await of('class_journey', 'id,student_id,class_id', e => `${e.class_id}/journey/${e.student_id}/${e.id}.jpg`, 'photo');
  }
  async function unfilm(by) {
    await unfile(by);
    const c = await client(), [col, id] = Object.entries(by)[0], r = await c.from('class_videos').select('id,class_id,student_id,kind').eq(col, id).eq('kept', true).limit(1000);
    if (r.error && /^(PGRST205|42P01)$/.test(r.error.code)) return; const l = need(r);      // the tables are not there yet
    for (let i = 0; i < l.length; i += 100) need(await c.storage.from('class-videos').remove(l.slice(i, i + 100).map(reel)));
  }
  // everything that would lose its owner with this account: the own videos, and those of a class without another teacher
  async function unfilmAll() {
    const c = await client(); for (const k of await classes(true)) { if (k.role === 'student') { await unfilm({student_id:k.seat}); continue; } const t = need(await c.from('class_teachers').select('user_id').eq('class_id', k.id)); if (t.length < 2) await unfilm({class_id:k.id}); }
  }

  // --- the paid plan, for the day when Gate.SUBSCRIPTION is true. Only the server writes the table plans ---
  const PLAN = 'kathak-plan', paid = () => { const p = get(PLAN); return !!p && p.id === who()?.id && p.plan !== 'free' && (!p.until || new Date(p.until) > Date.now()); };
  async function plan() { const c = await client(), id = who()?.id, p = need(await c.from('plans').select('plan,until').maybeSingle()); if (id && who()?.id === id) set(PLAN, {id, ...(p || {plan:'free'})}); }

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
    localStorage.removeItem('kathak-library:' + me.id); localStorage.removeItem('kathak-sync:' + me.id); localStorage.removeItem('kathak-who'); localStorage.removeItem(ADMIN); localStorage.removeItem(SUPER); localStorage.removeItem(CLASS); localStorage.removeItem(NEWS); localStorage.removeItem(CHOSEN); localStorage.removeItem('kathak-given'); localStorage.removeItem('kathak-role'); localStorage.removeItem(PLAN); sessionStorage.removeItem('kathak-as'); tell(); dispatchEvent(new Event('kathak-class')); says('idle');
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
    const foot = document.querySelector('[data-acc]'); if (foot) { const a = document.createElement('a'); a.href = 'account.html'; a.textContent = 'an account'; foot.replaceChildren(', or in ', a, ' if you make one'); }
    let soon; const later = ms => { if (!who()) return; clearTimeout(soon); soon = setTimeout(sync, ms); };
    addEventListener('kathak-log', () => later(4000)); addEventListener('online', () => later(1000));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - at > 3e5) later(500); });
    addEventListener('storage', e => { if (e.key === 'kathak-who' && JSON.parse(e.oldValue || 'null')?.id !== JSON.parse(e.newValue || 'null')?.id) location.reload(); });      // another tab signed in or out
    if (!/account(\.html)?$/.test(location.pathname)) later(1500);
  }
  return {on, CAPTCHA, client, who, sync, enter, bring, before, leave, waiting, clear, line, content, admin, owner, teach, need, groups, group, classes, news, choose, reel, thing, voice, sound, unfilm, unfilmAll, store:{url:URL_ + '/storage/v1/object/class-videos/', files:URL_ + '/storage/v1/object/class-files/', key:KEY}, paid, get state() { return state; }, get note() { return note; }, get at() { return at; }};
})();
