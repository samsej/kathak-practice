// Today, the first page of a student of a class (index.html fetches it only then): the next lesson, what to practise now, what the
// teacher left, one question a day and the way through the own level. All of it comes from the copy that cloud.js keeps
// of my_classes(), so the page opens at once and without the internet too. Only what the student needs today stands here; everything else is one step away.
window.Today = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const CSS = `#td{padding-block:24px 60px}#td .hi{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:4px 20px;margin-bottom:20px}#td .hi p{margin:4px 0 0;color:var(--soft)}
#td .g{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:18px;align-items:start}#td .g>div{display:grid;gap:18px}#td .box{padding:20px 22px;border-radius:18px}#td .box h2{font-size:23px;margin:0 0 10px;padding:0}#td .soft,#td small{color:var(--soft)}#td .box>p:last-child{margin-bottom:0}
#td .do{list-style:none;margin:0;padding:0;display:grid;gap:9px}#td .do a{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:0 12px;align-items:center;min-height:62px;padding:9px 14px;border-radius:14px;background:var(--row);color:var(--ink);text-decoration:none;line-height:1.3}#td .do a:hover{background:var(--panel)}#td .do b{display:block}#td .do small{font-size:15px}#td .do i{width:32px;height:32px;border:2px solid var(--edge);border-radius:50%;box-sizing:border-box;display:grid;place-items:center;font:700 17px/1 Mukta,sans-serif;color:transparent}#td .do .ok i{background:var(--ok);border-color:var(--ok);color:var(--card)}#td .do em{font-style:normal;font-weight:700;color:var(--alta)}
#td .next{background:var(--deep);color:var(--on);border-color:var(--deep)}#td .next h2,#td .next small{color:var(--on)}#td .next .when{font:600 22px/1.25 var(--big);margin:0 0 6px}#td .next .chip{background:var(--card)}#td .plan{white-space:pre-line;margin:0 0 6px}
#td .o{display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:14px}#td .o .go{min-height:44px;padding:4px 18px}#td .q button{display:flex;width:100%;text-align:left;font-weight:500;margin-bottom:8px;border-radius:14px;padding:8px 16px;background:var(--row);border-color:var(--line)}#td .q .right{background:var(--right);border-color:var(--right);color:var(--on);opacity:1}#td .q .wrong{background:var(--no);border-color:var(--no);color:var(--on);opacity:1}#td .q>p{font-weight:700;margin-bottom:10px}#td .q [role=status]{font-weight:400;margin:4px 0 0}
#td .list{list-style:none;margin:12px 0 0;padding:0}#td .list li{padding:8px 0;border-top:1px solid var(--line);line-height:1.4}
@media(max-width:839px){#td .g{grid-template-columns:minmax(0,1fr)}#td .box{padding:16px}}`;
  const plain = t => new DOMParser().parseFromString(t, 'text/html').body.textContent, words = t => plain(t).trim();
  const INSIDE = /^(taal\.html)?#[\w-]+$/, web = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x : null; } catch { return null; } };
  const day = s => { const d = new Date(s + 'T12:00'), n = Math.round((d - new Date(iso(new Date()) + 'T12:00')) / 864e5); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : d.toLocaleDateString(undefined, {weekday:'long', day:'numeric', month:'long'}); };
  const clock = t => t ? new Date('2026-01-01T' + t).toLocaleTimeString(undefined, {hour:'numeric', minute:'2-digit'}) : '';
  const links = l => { const x = (Array.isArray(l) ? l : []).filter(x => x && typeof x.u === 'string' && (INSIDE.test(x.u) || web(x.u))); return x.length ? `<div class="chips">${x.map(x => `<a class="chip" data-given href="${esc(x.u)}"${INSIDE.test(x.u) ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(x.n || x.u)}</a>`).join('')}</div>` : ''; };
  let app, box;

  // what the teacher chose for the batch; without that, the next open lines of the level and the taal that was practised last
  function work(s, L) {
    const plan = (Array.isArray(s.plan) ? s.plan : []).filter(x => x && typeof x.u === 'string' && INSIDE.test(x.u)).map(x => ({u:x.u, n:x.n || x.u, m:+x.m || 0, bpm:+x.bpm || 0}));
    if (plan.length || !L) return {plan, own:false};
    const out = [], had = new Set(), add = (u, n, m) => { if (!had.has(u) && out.length < 3) { had.add(u); out.push({u, n:words(n), m}); } };
    const open = Levels.all(L).filter(x => !Levels.done(L, x)), taals = open.flatMap(x => x.to).filter(t => t.startsWith('taal:')), last = Log.all().filter(e => (e.k === 'play' || e.k === 'recite') && TAALS.some(t => t.id === e.taal)).at(-1);
    if (last) add(`taal.html#${last.taal}`, TAALS.find(t => t.id === last.taal).name, 10); else if (taals[0]) { const t = Levels.target(taals[0]); add(t.href, t.name, 10); }
    for (const x of open) for (const t of x.to) if (!t.startsWith('taal:')) { const y = Levels.target(t); if (!y.had && t.includes('--')) add(y.href, y.name, 0); }
    return {plan:out, own:true};
  }
  // done today? Practice counts from a minute on, or from half of the minutes that were asked for
  function did(x) {
    const h = x.u.split('#')[1].split('--'), from = new Date().setHours(0, 0, 0, 0), l = Log.all().filter(e => e.t >= from); let s = 0;
    if (/^taal/.test(x.u)) { for (const e of l) if (e.taal === h[0] && (!h[1] || (h[1] === 'tatkar' ? e.feet : e.pad === h.slice(1).join('--'))) && /play|recite/.test(e.k)) s += e.s || (e.k === 'recite' ? 60 : 0); return {ok:s >= Math.max(60, x.m * 30), s}; }
    const at = h.slice(0, 2).join('--'); return {ok:l.some(e => (e.k === 'read' || e.k === 'quiz' || e.k === 'chapter' && e.s >= 60) && e.key && (e.key === at || at.startsWith(e.key + '--knowledge') || x.u.slice(1).startsWith(e.key))), s:0};
  }
  const tasks = l => `<ul class="do">${l.map(x => { const d = did(x), min = Math.round(d.s / 60); return `<li><a data-given href="${esc(x.u)}"${d.ok ? ' class="ok"' : ''}><i aria-hidden="true">✓</i><span><b>${esc(x.n)}</b><small>${[x.m ? `${x.m} minutes` : '', x.bpm ? `at ${x.bpm} beats a minute` : '', d.ok ? 'done today' : min ? `${min} min so far` : ''].filter(Boolean).join(', ')}</small></span><em aria-hidden="true">${d.ok ? '' : 'Start'}</em></a></li>`; }).join('')}</ul>`;

  // the same question all day, another one tomorrow, from the easy and medium ones of the level
  function question(L) {
    if (!L) return null; const pool = Asks.level(L).filter(q => q.g < 3 && !q.doubt && q.o.every(o => o.length < 120)), n = Math.floor(new Date().setHours(12) / 864e5); if (!pool.length) return null;
    const l = [...pool].sort((a, b) => a.q < b.q ? -1 : 1), q = l[(n * 7919) % l.length], o = q.tf ? ['True', 'False'] : q.o.map((t, i) => [(n * (i + 3) * 31) % 7 + i / 10, t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return {q, o};
  }

  function page(el) {
    app = el; box = Who.student(); if (!box) return; const s = box, L = COURSE.levels.find(l => l.id === s.level), w = work(s, L), who = Log.who(), ask = question(L);
    if (!document.querySelector('#tdcss')) { const c = document.createElement('style'); c.id = 'tdcss'; c.textContent = CSS; document.head.append(c); }
    document.title = 'Today · ' + Dance.site; app.onclick = app.onchange = app.onsubmit = null;
    const [n, ...rest] = s.lessons || [], had = w.plan.filter(x => did(x).ok).length, at = (t = '') => `#class--${s.id}${t ? '--' + t : ''}`, left = L ? Levels.all(L).filter(x => !Levels.done(L, x)) : [];
    app.innerHTML = `<section id="td" class="band"><div class="hi"><div><h1>Namaste${s.preview ? '' : ', ' + esc(who?.first || s.student)}</h1><p>${esc([new Date().toLocaleDateString(undefined, {weekday:'long', day:'numeric', month:'long'}), s.batch, L?.name].filter(Boolean).join(' · '))}</p></div></div>
      <div class="g"><div>
        ${s.live ? `<div class="box next"><h2>Your class is live</h2><p class="when">${esc(s.live.by)} is waiting for you.</p><div class="o"><a class="go" href="${at('live')}">Join now</a></div></div>` : ''}
        ${n ? `<div class="box next"><h2>Next lesson</h2><p class="when">${esc([day(n.day), clock(n.starts)].filter(Boolean).join(', '))}</p>${n.plan ? `<p class="plan">${esc(n.plan)}</p>` : ''}${links(n.links)}${rest.length ? `<small>After that: ${rest.map(x => esc([day(x.day), clock(x.starts)].filter(Boolean).join(', '))).join('; ')}</small>` : ''}</div>` : s.meets ? `<div class="box next"><h2>Your lessons</h2><p class="when">${esc(s.meets)}</p></div>` : ''}
        <div class="box"><h2>Practise now${w.plan.length ? ` <small>${had} of ${w.plan.length} today</small>` : ''}</h2>${w.plan.length ? tasks(w.plan) + (had === w.plan.length ? '<p style="margin-top:12px"><b>All done for today. Well practised.</b></p>' : w.own ? '<p class="soft" style="margin-top:12px">Picked from your level, until your teacher chooses.</p>' : '') : `<p class="soft">Your teacher has not chosen anything yet. <a href="taal.html">Practise a ${Dance.taal.toLowerCase()}</a> meanwhile.</p>`}${'check' in s ? `<div class="o"><a class="go" style="background:none" href="${at('check')}">${s.check ? 'Your teacher on your AI review' : 'Let the AI check a recording'}</a></div>` : s.coach ? `<div class="o"><a class="go" style="background:none" href="${at('coach')}">Practise a pose or mudra with AI</a></div>` : ''}</div>
        ${ask ? `<div class="box q"><h2>Question of the day</h2><p>${ask.q.q}</p>${ask.o.map((t, i) => `<button data-a="${i}">${t}</button>`).join('')}<p role="status"></p></div>` : ''}
      </div><div>
        <div class="box"><h2>From your teacher</h2><p>${s.todo ? `<b>${s.todo} ${s.todo === 1 ? 'thing' : 'things'} to do.</b>` : 'Nothing new to do.'}${Cloud.news?.().classes?.[s.id] && !s.preview ? ` <b><a href="${at('forms')}">Something about forms or performing waits for you.</a></b>` : ''}${s.unread ? ` <b>${s.unread} new ${s.unread === 1 ? 'message' : 'messages'}.</b>` : ''}${s.videos ? ` <b>${s.videos === 1 ? 'An answer' : s.videos + ' answers'} to your ${s.videos === 1 ? 'video' : 'videos'}.</b>` : ''}${s.owed ? `<br>${s.owed === 1 ? 'One fee is' : s.owed + ' fees are'} open.` : ''}</p><div class="o"><a class="go" href="${at()}">${s.todo ? 'See what to do' : 'Open my class'}</a><a class="go" style="background:none" href="${at('talk')}">Write to your teacher</a>${s.shelf ? `<a class="go" style="background:none" href="${at('shelf')}">Documents and videos</a>` : ''}${'videos' in s ? `<a class="go" style="background:none" href="${at('videos')}">${s.videos ? 'See the answer' : 'Send a video'}</a>` : ''}</div></div>
        ${L ? `<div class="box"><h2>${L.name}</h2><p class="soft">${Levels.share(L).say}</p>${Levels.meter(L)}${left.length ? `<ul class="list">${left.slice(0, 3).map(x => `<li>${x.text}</li>`).join('')}</ul>` : ''}<div class="o"><a class="go" href="#syllabus--${L.id}">Open my level</a><a class="go" style="background:none" href="#syllabus--${L.id}--practice">Exam practice</a></div></div>` : ''}
      </div></div></section>`;
    scrollTo({top:0, behavior:'instant'});
    app.querySelector('#td').onclick = e => {
      const g = e.target.closest('[data-given]'); if (g) return Gate.give(g.getAttribute('href'));
      const b = e.target.closest('[data-a]'); if (!b) return; const f = b.parentNode, ok = ask.o[b.dataset.a] === ask.q.o[0], first = !f.dataset.tried, says = f.querySelector('[role=status]');
      b.classList.add(ok ? 'right' : 'wrong'); if (ok) f.querySelectorAll('button').forEach(x => x.disabled = true); else b.disabled = true;
      says.textContent = ok ? (first ? 'Correct. ' : 'Yes, now it is right. ') + plain(ask.q.why || '') : 'Not this one. Try again.'; if (first) Asks.told(ask.q, ok); f.dataset.tried = 1;
    };
  }
  // a live class shows here within half a minute, while the page is in view
  setInterval(() => { const s = Who.student(); if (s && 'live' in s && !s.preview && !document.hidden && document.querySelector('#td')) Cloud.classes(true).catch(() => {}); }, 25e3);
  return {page, links};
})();
