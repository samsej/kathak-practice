// The student's picture at the end of the top bar, and the menu that opens from it. The look is in top.css.
// Around the picture hang seven bells: one for each of the last seven days, golden when there was practice that day.
// The picture is a hand gesture of the student's choice, or the first letter of the name. It is kept with the library marks
// ('face': {v:{i, t}}), so cloud.js carries it to the student's other devices.
(() => {
  const me = document.querySelector('#me'), bar = document.querySelector('#top'); if (!me) return;
  const DAY = 864e5, HERE = /(^|\/)(index(\.html)?)?$/.test(location.pathname), TO = HERE ? '' : './';
  const FACES = [['mayura', 'Mayura', 'peacock'], ['alapadma', 'Alapadma', 'full lotus'], ['hamsasya', 'Hamsasya', 'swan'], ['mrigashirsha', 'Mrigashirsha', 'deer'], ['simhamukha', 'Simhamukha', 'lion'], ['pataka', 'Pataka', 'flag'], ['chandrakala', 'Chandrakala', 'moon']];
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    all:'<rect x="3.500" y="4" width="17" height="5" rx="1.500"/><path d="M5 9v9.500A1.500 1.500 0 0 0 6.500 20h11a1.500 1.500 0 0 0 1.500-1.500V9M9.500 13h5"/>',
    dance:'<path d="M4 8.500h14M14.500 5l3.500 3.500-3.500 3.500M20 15.500H6M9.500 12 6 15.500 9.500 19"/>',
    who:'<circle cx="12" cy="8.2" r="3.9"/><path d="M4.6 20.2c.6-4 3.6-6 7.4-6s6.8 2 7.4 6"/>', go:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.500z"/>', up:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    set:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.7"/><circle cx="8" cy="17" r="2.7"/>', app:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11.500l3 3 3-3M10.5 18.500h3"/>', safe:'<path d="M12 3 5 5.800v5.500c0 4.5 3 7.8 7 9.7 4-1.9 7-5.2 7-9.700V5.800z"/><path d="m9 11.8 2.2 2.2 4-4.2"/>',
    out:'<path d="M14 4H6a1.5 1.5 0 0 0-1.5 1.500v13A1.5 1.5 0 0 0 6 20h8M10 12h10.500M17 8.500l3.5 3.5-3.5 3.5"/>', pen:'<path d="m4 20 1-4L16.5 4.500l3 3L8 19z"/>', ask:'<path d="M4 5.500h16v11H11L6.500 20v-3.500H4z"/><path d="m9 11 2.2 2.200L15.500 9"/>', home:'<path d="m3.5 11 8.5-7 8.5 7M6 9.500V20h12V9.5"/>', group:'<circle cx="8.5" cy="8.500" r="3.2"/><path d="M2.500 19.500c.4-3.6 2.8-5.300 6-5.300s5.600 1.700 6 5.300M15.500 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2.300.5 3.700 2.100 4 4.900"/>', guide:'<path d="M6 3.500h12.500v17H6.500A1.800 1.800 0 0 1 4.700 18.700V5A1.500 1.500 0 0 1 6 3.500zM4.700 18.700a1.800 1.800 0 0 1 1.800-1.700h12M9 8h6M9 11.500h4"/>', list:'<path d="M9 6h11M9 12h11M9 18h11M4 6l.8.8L6 5.300M4 12l.8.8L6 11.300M4 18l.8.8L6 17.3"/>'};
  const BELL = '<svg viewBox="0 0 23 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M9.3 4.500a2.2 2.2 0 1 1 4.4 0"/><circle class="bell" cx="11.5" cy="14.5" r="9.5"/><path d="M6 15.500h11M11.5 15.500v5"/><circle cx="6" cy="15.5" r=".6"/><circle cx="17" cy="15.5" r=".6"/></svg>';
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, shelf = () => Log.key('kathak-library');
  const start = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }, signed = () => !!window.Cloud?.on && Log.who(), login = () => !!window.Cloud?.on;

  const mine = document.createElement('div'); mine.id = 'mymenu'; mine.hidden = true; mine.className = bar.className; mine.setAttribute('role', 'dialog'); mine.setAttribute('aria-label', 'Your menu'); bar.after(mine);
  const chosen = () => { const i = get(shelf())?.face?.v?.i; return FACES.some(f => f[0] === i) ? i : ''; };
  const inside = i => i ? `<img src="img/${i}.webp?v=2" alt="" width="300" height="330">` : signed()?.first ? '<b-l></b-l>' : svg(I.who);
  // the letter comes from the student's own name, so it is put in as text
  const letter = box => box.querySelectorAll('b-l').forEach(x => x.replaceWith([...signed().first.trim()][0]?.toLocaleUpperCase() || '♪'));
  function week() {                                          // the last seven days, today last
    const had = new Set(Log.all().map(e => start(e.t))), out = []; let d = start(Date.now());
    for (let i = 0; i < 7; i++) { out.unshift({on:had.has(d), d}); d = start(d - DAY / 2); } return out;
  }
  function paint() {
    const w = week(), n = w.filter(x => x.on).length, who = signed();
    me.innerHTML = `<span class="face"><b>${inside(chosen())}</b>${w.map((x, i) => { const a = (165 - i * 25) * Math.PI / 180; return `<i${x.on ? ' class="on"' : ''} style="translate:${(20.5 * Math.cos(a)).toFixed(1)}px ${(20.5 * Math.sin(a)).toFixed(1)}px"></i>`; }).join('')}</span>${login() && !who ? '<span>Sign in</span>' : ''}`; letter(me);
    me.className = login() && !who ? 'out' : ''; me.setAttribute('aria-label', `${who ? `Your menu, ${who.first}` : login() ? 'Sign in, and your menu' : 'Your menu'}. Practised on ${n} of the last 7 days`);
  }

  // where the student was last, unless that is the page already open
  function next() {
    const now = location.pathname.replace(/\.html$/, '') + location.hash;
    for (const e of Log.all().slice(-40).reverse()) {
      const to = (e.k === 'recite' || e.k === 'play') && e.taal ? `taal.html#${e.taal}${e.pad ? '--' + e.pad : ''}` : (e.k === 'chapter' || e.k === 'read' || e.k === 'quiz') && e.key ? `./#${e.key}` : '';
      if (!to || !/^(\.\/|taal\.html)#[\w-]+$/.test(to)) continue;
      const u = new URL(to, location.href); if (u.pathname.replace(/\.html$/, '') + u.hash === now || e.taal && /taal/.test(location.pathname) && location.hash.startsWith('#' + e.taal)) continue;
      return {to, name:e.name, how:/recite|play/.test(e.k) ? 'Practise again' : e.k === 'chapter' ? 'Go on reading' : 'Look again'};
    }
  }
  const row = (icon, name, more, at) => `<${at.startsWith('href') ? 'a' : 'button'} ${at}>${svg(I[icon])}<span>${name}${more ? `<small>${more}</small>` : ''}</span></${at.startsWith('href') ? 'a' : 'button'}>`;
  // a row for each class, taught or attended; anyone else with an account may start one
  const plain = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const news = c => [Cloud.news?.().classes?.[c.id] && c.role === 'student' && 'something to sign', c.role !== 'student' && Cloud.news?.().teach?.[c.id]?.regs && 'a registration', c.role !== 'student' && Cloud.news?.().teach?.[c.id]?.asks && 'someone asks to perform', c.todo && `${c.todo} to do`, c.unread && `${c.unread} new ${c.unread === 1 ? 'message' : 'messages'}`, c.videos && (c.role === 'student' ? `${c.videos === 1 ? 'an answer' : c.videos + ' answers'} to your ${c.videos === 1 ? 'video' : 'videos'}` : `${c.videos} ${c.videos === 1 ? 'video' : 'videos'} to look at`)].filter(Boolean).join(', ');
  const looking = () => !!Who.as() || Who.guest() || Who.role() === 'student';      // with a student's or a visitor's eyes: nothing of a teacher in the menu
  const classes = () => Who.guest() ? '' : (Who.as() ? [Who.as()] : Who.mine()).map(c => row('group', plain(c.name), c.role === 'student' ? news(c) || 'To do, learning, schedule, report cards' : news(c) || 'Teach, attendance, progress, students', `href="${TO}#class--${c.id}"`)).join('') || (Who.roles().length || Who.role() === 'student' ? '' : row('group', 'Start a class', 'For gurus: students, lessons, report cards', `href="${TO}#class"`));
  // a super admin is one of three people. Student: the own place in a class of another guru; without one, a student's view of the own class
  const ROLES = [['site', 'Super User'], ['class', 'Guru'], ['student', 'Student']];
  const roles = () => { const r = Who.guest() ? '' : Who.as() ? 'student' : Who.role(); return `<div class="roles" role="group" aria-label="Your role"><b>Your role</b><div>${ROLES.map(([k, n]) => `<button data-role="${k}" aria-pressed="${k === r}">${n}</button>`).join('')}</div></div>`; };
  function turn(r) {
    const l = Cloud.groups(), last = m => m.find(c => c.id === localStorage.getItem('kathak-class-on')) || m[0], t = last(l.filter(c => c.role !== 'student')), s = last(l.filter(c => c.role === 'student'));
    if (r === 'class' && t) return see('guru:' + t.id); if (r === 'student' && !s && t) return see(`as:${t.id}:${t.batches?.[0]?.name || ''}`);
    if (r === 'student' && s) localStorage.setItem('kathak-class-on', s.id); sessionStorage.removeItem('kathak-as'); Who.be(r); front(r === 'class' ? '#class' : '');
  }
  const front = (hash = '') => { if (HERE) { history.replaceState(null, '', location.pathname + hash); location.reload(); } else location.href = './' + hash; };
  // with whose eyes the site is seen. An admin who also teaches is the owner of the site or the guru of a class; every teacher can look as a batch or a visitor does
  const OWNER = () => Cloud.owner?.() ? 'Site owner' : 'Admin';
  function eyes() {
    const admin = !!Cloud.admin?.(), taught = Cloud.groups().filter(c => c.role !== 'student'); if (!admin && !taught.length && !Who.role()) return '';
    const a = Who.as(), t = Who.teacher(), now = Who.guest() ? 'visitor' : a ? `as:${a.id}:${a.batch}` : t ? 'guru:' + t.id : 'site', opt = (v, n) => `<option value="${plain(v)}"${v === now ? ' selected' : ''}>${plain(n)}</option>`, sets = taught.flatMap(c => (c.batches || []).map(b => opt(`as:${c.id}:${b.name}`, taught.length > 1 ? `${b.name}, ${c.name}` : b.name)));
    if (Who.role()) return `${roles()}<label class="eyes">Look at the site as<select data-eyes>${opt(now === 'visitor' || a ? 'own' : now, 'Myself, in this role')}${sets.length ? `<optgroup label="A student of the batch">${sets.join('')}</optgroup>` : ''}${opt('visitor', 'A visitor without an account')}</select></label><hr>`;
    return `<label class="eyes">See the site as<select data-eyes>${admin ? opt('site', OWNER()) : ''}${taught.map(c => opt('guru:' + c.id, (c.role === 'guru' ? 'Guru of ' : 'Teacher of ') + c.name)).join('')}${sets.length ? `<optgroup label="A student of the batch">${sets.join('')}</optgroup>` : ''}${opt('visitor', 'A visitor without an account')}</select></label><hr>`;
  }
  function see(v) {
    const [k, id, ...b] = v.split(':');
    if (k === 'visitor' || k === 'as') { sessionStorage.setItem('kathak-as', JSON.stringify(k === 'visitor' ? 'visitor' : {c:id, b:b.join(':')})); return front(); }
    const was = Who.guest() || Who.as(); sessionStorage.removeItem('kathak-as');
    if (k === 'own') return front(); if (k === 'site') { Who.be('site'); return front(); }
    if (HERE) { location.hash = '#class--' + id; if (was) location.reload(); } else location.href = './#class--' + id;
  }
  // the other dance, for everyone who chooses for themselves; a student of a class has the dance of the class
  const dances = () => Dance.fixed() ? '' : Object.entries(Dance.all).filter(([k]) => k !== Dance.id).map(([k, d]) => row('dance', 'Go to ' + d.name, `You are in ${Dance.name}`, `data-dance="${k}"`)).join('');
  function fill() {
    const who = signed(), w = week(), l = Log.all(), run = Log.streak(l), min = Math.round(l.filter(e => e.t >= w[0].d && (e.k === 'play' || e.k === 'recite')).reduce((n, e) => n + (e.s || 0), 0) / 60), n = w.filter(x => x.on).length, go = next();
    const line = run > 1 ? `${run} days in a row${min ? `, ${min} min this week` : ''}` : n ? `${n} ${n === 1 ? 'day' : 'days'} this week${min ? `, ${min} min` : ''}` : 'Practise today and ring the first bell';
    mine.innerHTML = `<div class="hello"><div><button class="big-face" aria-expanded="false" aria-label="Choose your picture"><span class="face"><b>${inside(chosen())}</b></span><u>${svg(I.pen)}</u></button><div><strong></strong><span>${line}</span></div></div>
<ul class="bells" aria-label="The last seven days">${w.map((x, i) => { const d = new Date(x.d); return `<li${x.on ? ' class="on"' : ''}>${BELL}<span aria-hidden="true">${i === 6 ? 'Today' : d.toLocaleDateString('en', {weekday:'short'})}</span><span hidden>${d.toLocaleDateString('en', {weekday:'long'})}, ${x.on ? 'practised' : 'no practice'}</span></li>`; }).join('')}</ul>
${login() && !who ? '<div class="join"><a class="yes" href="account.html?new">Create account</a><a href="account.html">Sign in</a></div>' : ''}</div>
<div class="faces" role="group" aria-label="Your picture" hidden>${[['', who ? 'My letter' : 'Plain', ''], ...FACES].map(([i, name, what]) => `<button data-face="${i}" aria-pressed="${i === chosen()}"><span class="face"><b>${inside(i)}</b></span><span>${name}${what ? `<small>${what}</small>` : ''}</span></button>`).join('')}</div>
<div class="list">${who && Cloud.groups ? eyes() : ''}${go ? row('go', go.how, ' ', `href="${go.to}" class="next"`) : ''}
<div class="phone">${row('home', Who.student() ? 'Today' : 'Home', '', 'href="./"')}${Who.student()?.level ? row('list', 'Syllabus', '', `href="./#syllabus--${Who.student().level}"`) : row('list', 'Syllabus', '', 'href="./#syllabus"')}${dances()}<hr></div>
${row('up', 'My progress', 'Recitations, scores, chapters, day by day', `href="${TO}#progress"`)}
${who ? row('set', 'My account', 'Name, email and password', 'href="account.html"') : ''}
${who && Cloud.news && !Who.as() && !Who.guest() && (Cloud.news().children || Cloud.news().waiting) ? row('group', 'My children', Cloud.news().todo ? `${Cloud.news().todo} to sign or read` : 'Lessons, forms, messages, report cards', `href="${TO}#family"`) : ''}
${who && Cloud.groups ? classes() : ''}
${who && Cloud.groups && !looking() && (Cloud.owner?.() || Cloud.groups().some(c => c.role !== 'student')) ? row('all', 'Sangrah', Cloud.owner?.() && !Who.teacher() ? 'All content of the portal, to search and manage' : 'All your content, to search and manage', `href="${TO}#sangrah"`) : ''}
${who && Cloud.admin?.() && !looking() ? row('ask', 'Questions and answers', 'For teachers: confirm, correct, add', `href="${TO}#admin"`) : ''}
${who && Cloud.owner?.() && Who.site() && !looking() ? row('guide', 'Site guide', 'For you as super admin', `href="${TO}#guide"`) : ''}
${matchMedia('(display-mode: standalone)').matches || navigator.standalone ? '' : row('app', 'Install as an app', 'Also works without internet', 'data-install')}
${row('safe', 'Privacy', '', 'href="privacy.html"')}
${who ? '<hr>' + row('out', 'Sign out', '', 'href="account.html?out"') : ''}</div>`;
    letter(mine); mine.querySelector('strong').textContent = who ? `Namaste, ${who.first}` : 'Namaste'; if (go) mine.querySelector('.next small').textContent = go.name;
  }
  function place() {
    const r = me.getBoundingClientRect(), wide = document.documentElement.clientWidth, top = Math.max(8, r.bottom + 8);
    Object.assign(mine.style, {top:top + 'px', right:Math.max(8, wide - r.right) + 'px', maxHeight:`calc(100dvh - ${top + 8}px)`});
  }
  const shown = () => !mine.hidden;
  function open(on) { if (on === shown()) return; if (on) { fill(); mine.hidden = false; place(); mine.scrollTop = 0; } else mine.hidden = true; me.setAttribute('aria-expanded', on); }
  me.setAttribute('aria-haspopup', 'dialog'); me.setAttribute('aria-expanded', 'false');
  me.onclick = e => { open(!shown()); if (shown() && !e.detail) mine.querySelector('a,.list button').focus(); };        // from the keyboard, go into the menu
  mine.addEventListener('click', e => {
    const r = e.target.closest('[data-role]'); if (r) { open(false); return turn(r.dataset.role); }
    const f = e.target.closest('[data-face]'), big = e.target.closest('.big-face');
    const other = e.target.closest('button[data-dance]'); if (other) return Dance.choose(other.dataset.dance, './');
    if (big) { const box = mine.querySelector('.faces'); box.hidden = !box.hidden; big.setAttribute('aria-expanded', !box.hidden); }
    else if (f) {
      localStorage.setItem(shelf(), JSON.stringify({...get(shelf()), face:{v:{i:f.dataset.face, t:Date.now()}}})); dispatchEvent(new Event('kathak-synced')); dispatchEvent(new Event('kathak-log'));
      mine.querySelectorAll('[data-face]').forEach(b => b.setAttribute('aria-pressed', b === f)); const b = mine.querySelector('.big-face b'); b.innerHTML = inside(f.dataset.face); letter(mine);
    } else if (e.target.closest('a,[data-install]')) open(false);
  });
  mine.addEventListener('change', e => { if (e.target.matches('[data-eyes]')) { open(false); see(e.target.value); } });
  document.addEventListener('pointerdown', e => { if (shown() && !mine.contains(e.target) && !me.contains(e.target)) open(false); });
  for (const el of [mine, me]) el.addEventListener('keydown', e => { if (e.key === 'Escape' && shown()) { open(false); me.focus(); } e.stopPropagation(); });      // the taal page has keys of its own
  mine.addEventListener('focusout', e => { if (e.relatedTarget && !mine.contains(e.relatedTarget) && e.relatedTarget !== me) open(false); });
  addEventListener('resize', () => shown() && place()); addEventListener('hashchange', () => open(false));
  addEventListener('scroll', () => { if (shown() && getComputedStyle(bar).position !== 'sticky') { const r = me.getBoundingClientRect(); r.bottom < 0 ? open(false) : place(); } }, {passive:true});
  addEventListener('kathak-synced', paint); addEventListener('kathak-log', paint); addEventListener('kathak-class', () => shown() && fill()); addEventListener('pageshow', e => e.persisted && paint()); paint();
})();
