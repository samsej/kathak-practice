// Who may open what. The lists and the rules are here; everything else on the site asks Gate.
//   visitor      no login: every taal with its theka, but no nrutya (recording and notation), and the few chapters below
//   free         a login without a subscription. Until SUBSCRIPTION is true this is the same as a member
//   member       a paid plan (table plans, by way of cloud.js): everything of the dance they chose
//   student      of a class: covered by the class. The own level comes first, and what the batch may see beyond it is the teachers' choice
//   teacher      everything
// It only guides people: the site's files are public, so this is not a lock on the content.
window.Gate = (() => {
  const SUBSCRIPTION = false;                                // true: a login alone opens no more than a visitor sees
  const CHAPTERS_OPEN = 2;                                   // this many chapters from the start of the library
  const NOTE = `Every ${Dance.kathak ? 'taal with its theka' : 'tala'} and the first two chapters of the library are open to everyone.`;      // say here what a visitor may open

  const tier = () => !window.Cloud?.on ? 'member' : Who.student() ? 'student' : !Log.who() || Who.guest?.() ? 'visitor' : Who.teacher() || Cloud.admin?.() ? 'teacher' : !SUBSCRIPTION || Cloud.paid?.() ? 'member' : 'free';       // no gate where there is no login; offline the copies of this browser count
  const shut = () => /visitor|free/.test(tier());

  // --- a student of a class: what belongs to the level, and to every level before it ---
  let made, key;
  const GIVEN = 'kathak-given', given = () => { try { return JSON.parse(localStorage.getItem(GIVEN)) || []; } catch { return []; } };      // what a teacher linked to; opening it from there keeps it open
  const give = h => { const x = String(h).replace(/^[^#]*#/, ''); if (/^[\w-]+$/.test(x)) try { localStorage.setItem(GIVEN, JSON.stringify([x, ...given().filter(y => y !== x)].slice(0, 200))); } catch {} };
  // the first level that asks for a taal or a page, for all of them
  function mapped(L) {
    const taals = new Map(), pages = new Map(), put = (m, x, n) => { if (!m.has(x) || m.get(x) > n) m.set(x, n); };
    const add = (t, n) => { if (t.startsWith('taal:')) return put(taals, t.slice(5).split('--')[0], n); const [a, b] = t.split('--'), f = window.HUB?.find?.(a, b); put(pages, f?.c ? f.s.id + '--' + f.c.id : b ? a + '--' + b : a, n); };
    L.forEach((l, n) => l.papers.forEach(p => p.lines.forEach(x => x.to.forEach(t => add(t, n))))); return {taals, pages, add};
  }
  // the usual contents of a level, before a teacher changes them: which('madhyama-purna')('taal:teentaal'), or ('nayika--ashtanayika')
  const which = id => { const L = COURSE.levels, i = L.findIndex(l => l.id === id), {taals, pages} = mapped(L); return t => t.startsWith('taal:') ? taals.get(t.slice(5)) <= i : pages.get(t.split('--')[0]) <= i || pages.get(t) <= i; };
  function scope() {                                         // null: nothing to hold back
    const s = Who.student(), L = window.COURSE?.levels, i = s?.level && s.reach !== 'all' && L ? L.findIndex(l => l.id === s.level) : -1; if (i < 0) return null;
    const k = JSON.stringify([s.id, s.batch, s.level, s.reach, s.plan, given()]); if (k === key) return made; key = k;
    const {taals, pages, add} = mapped(L), set = tuned(s), less = new Set(set.less);
    for (const x of [...(s.plan || []).filter(p => p?.u).map(p => String(p.u)), ...set.more.map(t => t.replace(/^taal:/, 'taal.html#').replace(/^(?!taal\.html)/, '#')), ...given().map(g => '#' + g)]) { const h = x.replace(/^[^#]*#/, ''); add(/^taal/.test(x) || window.TAALS?.some(t => t.id === h.split('--')[0]) ? 'taal:' + h : h, 0); const [p, q] = h.split('--'); less.delete(p + '--' + q); less.delete('taal:' + p); }
    return made = {i, level:L[i], closed:s.reach === 'level', taals, pages, less};
  }
  // what the teachers changed for a batch (class.js). It travels in the plan of the batch as one entry {set:{more, less, say}}: more and less are
  // 'taal:teentaal', 'nayika--ashtanayika' or a line of the syllabus, '.prarambhik.teental'; say is a word from the teacher for each part of the site
  const tuned = s => { const t = (Array.isArray(s?.plan) ? s.plan : []).find(p => p?.set)?.set || {}, l = x => (Array.isArray(x) ? x : []).filter(y => typeof y === 'string'); return {more:l(t.more), less:l(t.less), say:t.say || {}}; };
  const line = key => !scope()?.less.has('.' + key);         // false: the teachers took this line of the syllabus away
  const say = part => { const t = String(tuned(Who.student()).say[part] || '').trim(), i = document.createElement('i'); i.textContent = t; return t ? `<p class="later said"><span><b>From your teacher:</b> ${i.innerHTML}</span></p>` : ''; };
  // 0: belongs to the level or one before it. 1 and more: so many levels ahead. Infinity: not part of any level
  const ahead = n => { const s = scope(); return !s ? 0 : n === undefined ? Infinity : Math.max(0, n - s.i); };
  const taalAhead = id => { const s = scope(); return !s ? 0 : ahead(s.less.has('taal:' + id) ? undefined : s.taals.get(id)); };
  const chapterAhead = (a, b) => { const s = scope(); return s ? s.less.has(a + '--' + b) ? Infinity : ahead(Math.min(s.pages.get(a) ?? 99, s.pages.get(a + '--' + b) ?? 99) === 99 ? undefined : Math.min(s.pages.get(a) ?? 99, s.pages.get(a + '--' + b) ?? 99)) : 0; };
  const levelAhead = id => { const s = scope(); return s ? Math.max(0, COURSE.levels.findIndex(l => l.id === id) - s.i) : 0; };
  const held = n => n > 0 && !!scope()?.closed;              // the teachers keep it closed
  const first = () => LIBRARY.flatMap(s => s.chapters.map(c => s.id + '--' + c.id)).slice(0, CHAPTERS_OPEN);
  const taal = id => shut() || !held(taalAhead(id));
  const padhant = () => !shut();                             // the nrutyas: recordings with their written bols
  const chapter = (s, c) => shut() ? first().includes(s + '--' + c) : !held(chapterAhead(s, c));
  const level = id => !held(levelAhead(id));
  const quiz = () => !shut();
  // the same for an address: taal.html#raas--aamad, #nayika--ashtanayika--khandita. Sections and menus are open to all
  const link = h => { const [p, x = ''] = h.split('#'), [a, b] = x.split('--'); return !a || (a === 'syllabus' ? !b ? true : level(b) && (!/--(practice|paper(-2)?)$/.test(x) || quiz()) : /taal/.test(p) || window.TAALS?.some(t => t.id === a) ? taal(a) && (!b || !Dance.kathak || padhant()) : !b || !LIBRARY.some(s => s.id === a) || chapter(a, b)); };

  const LOCK = '<svg class="lock" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Closed"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.8a4 4 0 0 1 8 0V11"/></svg>';
  const css = document.createElement('style');
  css.textContent = `
.lock{flex:none;vertical-align:-2px;color:var(--soft)}
.gate{background:var(--panel);border-radius:18px;padding:22px 24px;margin:22px 0;max-width:640px}.gate h2{font:600 25px/1.2 var(--big);color:var(--title);margin:0 0 8px}.gate p{margin:0 0 10px;line-height:1.5}.gate small{display:block;color:var(--soft);font-size:15px}
.gate .o{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}.gate .o a,.gate .o button{font:inherit;font-weight:700;min-height:48px;padding:8px 22px;box-sizing:border-box;border:1.5px solid var(--edge);border-radius:26px;background:var(--card);color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}.gate .o a.yes{background:var(--fill);border-color:var(--fill);color:var(--on)}
.later{display:flex;flex-wrap:wrap;gap:2px 14px;background:var(--panel);border-radius:12px;padding:10px 16px;margin:0 0 16px;font-size:16px;line-height:1.45}.later a{font-weight:700}
dialog.gate{border:0;margin:auto;width:min(520px,calc(100vw - 32px));background:var(--bg);color:var(--ink)}dialog.gate::backdrop{background:var(--mist)}`;
  document.head.append(css);

  // where the visitor was going, so that the account page can lead on to it, also from the link in the letter
  const keep = (at, name) => { try { localStorage.setItem('kathak-next', JSON.stringify({at, name, t:Date.now()})); } catch {} };
  const fill = (box, name, at, no) => {
    if (Who.student()) {                                     // the teachers keep it for later; there is nothing to sign up for
      box.classList.add('gate'); box.innerHTML = `<h2></h2><p>Your teacher opens this when it is time. It is not part of your level yet, so your own practice comes first.</p><div class="o"><a class="yes" href="./#home">Go to Today</a>${no ? '<button>Close</button>' : ''}</div>`;
      box.querySelector('h2').textContent = name + ' comes later'; return box;
    }
    box.classList.add('gate'); box.innerHTML = `<h2></h2><p>Make an account to open ${Dance.kathak ? 'the nrutyas with their recordings and notation, ' : ''}all chapters and the quizzes. It is free, and it keeps your progress on all your devices.</p><small>${NOTE}</small><div class="o"><a class="yes" href="account.html?new">Create an account</a><a href="account.html">Sign in</a>${no ? '<button>Not now</button>' : ''}</div>`;
    box.querySelector('h2').textContent = name + ' opens with an account'; box.querySelectorAll('.o a').forEach(a => a.addEventListener('click', () => keep(at, name))); return box;
  };
  // a window over the page, for the taal page
  let box;
  function ask(name, at) {
    box ||= document.body.appendChild(document.createElement('dialog')); fill(box, name, at, true); box.setAttribute('aria-label', box.querySelector('h2').textContent);
    box.querySelector('button').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.onkeydown = e => e.stopPropagation();
    if (!box.open) box.showModal();
  }
  // a quiet line over a page that lies ahead of the student's level
  const LATER = n => n === Infinity ? 'This is not part of your syllabus. Have a look, and then come back to your own work.' : `This belongs to ${COURSE.levels[scope().i + n]?.name || 'a later level'}, ${n === 1 ? 'the next level' : n + ' levels ahead'}. Have a look, and then come back to your own work.`;
  const later = n => n > 0 && scope() ? `<p class="later"><span>${LATER(n)}</span> <a href="./#home">Today</a></p>` : '';
  return {tier, shut, taal, padhant, chapter, level, quiz, link, fill, ask, give, scope, taalAhead, chapterAhead, levelAhead, later, which, line, say, tuned, LOCK, NOTE};
})();
