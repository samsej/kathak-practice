// The page of the teachers and admins, #admin: questions whose answer waits for a teacher, every question to look through and correct,
// and a form for new ones. index.html fetches this file only when the page is opened. What is saved goes to the table 'content' of the
// account's database (cloud.js, tools/accounts.sql) and from there to every student. The questions of the site in questions.js stay as they
// are; asks.js lays the changes over them. The database lets only admins write, so hiding this page is no lock and need not be one.
window.Admin = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), MORE = 25, bare = q => q.q.replace('True or false? ', '');
  const CSS = `.adm{max-width:900px}.adm .find{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 14px;margin:14px 0}.adm label{display:block;font-weight:700;margin:0 0 12px}.adm label small{font-weight:400;color:var(--soft);display:block;font-size:15px;line-height:1.35}
.adm input,.adm select,.adm textarea{font:inherit;font-weight:400;display:block;width:100%;min-height:48px;padding:8px 14px;margin-top:4px;border:1.5px solid var(--edge);border-radius:10px;background:var(--card);color:var(--ink)}.adm textarea{min-height:84px;resize:vertical}
.adm .q{border:1px solid var(--edge);background:var(--card);border-radius:18px;padding:16px 20px;margin:0 0 14px}.adm .q h3{font:700 18.5px/1.35 Mukta,sans-serif;margin:0 0 6px;color:var(--ink)}.adm .q ul{margin:0 0 6px;padding:0;list-style:none}.adm .q li{padding:1px 0 1px 24px;position:relative}.adm .q li::before{content:"✕";position:absolute;left:2px;color:var(--soft)}.adm .q li.yes{font-weight:700}.adm .q li.yes::before{content:"✓";color:var(--ok)}.adm .q p{margin:0 0 6px}
.adm .at{font-size:15px;color:var(--soft)}.adm .tag{display:inline-block;background:var(--panel);border-radius:12px;padding:1px 11px;margin-right:6px;color:var(--ink);font-weight:500}.adm .tag.wait{background:var(--read)}.adm .tag.own{background:var(--right)}.adm .acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.adm .acts button{min-height:44px;padding:4px 18px}.adm .acts .go{background:var(--fill)}
.adm .err{background:var(--no);color:var(--on);border-radius:12px;padding:10px 14px}.adm .err:empty,.adm .said:empty{display:none}.adm .said{background:var(--right);color:var(--on);border-radius:12px;padding:10px 14px}.adm .two{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}@media(max-width:599px){.adm .find,.adm .two{grid-template-columns:minmax(0,1fr)}.adm .q{padding:14px}}`;
  let tab = 'wait', word = '', where = '', many = MORE, edit = null, box, said = '';

  // the places a question can belong to: the quiz of a section, the practice of a level, a paper of the examination
  const quizzes = () => LIBRARY.map(s => [s.id, s.name]), exams = () => COURSE.levels.flatMap(l => [['@' + l.id, l.name + ', exam practice'], ...(PAPERS[l.id] || []).map((_, i, a) => [`%${l.id}${a.length > 1 ? ':' + (i + 1) : ''}`, `${l.name}, question paper${a.length > 1 ? ' ' + (i + 1) : ''}`])]);
  const place = t => { if (t.startsWith('taal:')) return TAALS.find(x => x.id === t.slice(5))?.name || ''; const e = exams().find(x => x[0] === t); if (e) return e[1]; const [s, c] = t.split('--'), sec = LIBRARY.find(x => x.id === s); return sec ? sec.name + (c && sec.chapters.find(x => x.id === c) ? ', ' + sec.chapters.find(x => x.id === c).name : '') : ''; };

  // every question as it stands now, hidden ones too
  function list() {
    const c = Asks.content(), now = new Map(Asks.all().map(q => [q.id, q])), out = [];
    for (const q of Asks.base()) { const d = c[q.id] || {}; out.push({...(now.get(q.id) || q), id:q.id, first:q, d, hide:!!d.hide, moved:!!d.q, sure:!!d.ok && !d.q}); }
    for (const [id, q] of now) if (id.startsWith('n:')) out.push({...q, d:c[id], added:true});
    for (const id in c) if (id.startsWith('n:') && c[id].hide && c[id].q) out.push({id, q:esc(c[id].q), o:c[id].o.map(esc), why:esc(c[id].why), g:c[id].g, to:c[id].to || [], tf:c[id].o.length === 2, d:c[id], added:true, hide:true});
    return out;
  }
  const waiting = l => l.filter(q => q.doubt && !q.hide);
  const inPlace = (q, w) => !w || (w[0] === '@' ? Asks.level(COURSE.levels.find(l => '@' + l.id === w)).some(x => x.id === q.id) : q.to.some(t => t === w || t.split('--')[0] === w));

  const act = (k, name, main) => `<button data-do="${k}"${main ? ' class="go"' : ''}>${name}</button>`;
  const card = q => edit === q.id ? form(q) : `<div class="q" data-id="${q.id}"><h3>${bare(q)}</h3><ul>${q.o.map((o, i) => `<li${i ? '' : ' class="yes"'}>${o}</li>`).join('')}</ul>${q.why ? `<p>${q.why}</p>` : ''}
    <p class="at">${q.hide ? '<span class="tag">Hidden from students</span>' : ''}${q.doubt ? '<span class="tag wait">* Waiting for a teacher</span>' : ''}${q.added ? '<span class="tag own">Added by a teacher</span>' : q.moved ? '<span class="tag own">Corrected by a teacher</span>' : q.sure ? '<span class="tag own">Confirmed by a teacher</span>' : ''}${Asks.GRADES[q.g - 1]}. ${[...new Set(q.to.map(place).filter(Boolean))].slice(0, 4).join('; ')}</p>
    <div class="acts">${q.hide ? act('show', 'Show it again', 1) : `${q.doubt ? act('ok', 'This answer is right', 1) : ''}${act('edit', q.doubt ? 'Correct it' : 'Edit')}${q.doubt ? '' : act('doubt', 'Mark with *')}${act('hide', 'Hide')}`}${q.moved ? act('back', 'Back to the first wording') : ''}</div></div>`;
  const pickFrom = (l, on, none) => `<option value="">${none}</option>${l.map(([v, n]) => `<option value="${v}"${v === on ? ' selected' : ''}>${n}</option>`).join('')}`;
  const plain = h => new DOMParser().parseFromString(h, 'text/html').body.textContent;
  function form(q) {
    const tf = q?.tf, o = (q?.o || []).map(plain), v = t => esc(plain(t || ''));
    return `<form class="q" data-id="${q?.id || ''}"><label>Question or statement<textarea name="q" required maxlength="400">${q ? v(bare(q)) : ''}</textarea></label>
      ${q ? '' : `<label>Kind<select name="kind"><option value="choose">Choose the right answer</option><option value="tf">True or false</option></select></label>`}
      <div data-tf${tf ? '' : ' hidden'}><label>The statement is<select name="truth"><option${o[0] === 'True' ? ' selected' : ''}>True</option><option${o[0] === 'False' ? ' selected' : ''}>False</option></select></label></div>
      <div data-ch${tf ? ' hidden' : ''}><label>Right answer<input name="a" maxlength="300" value="${tf ? '' : esc(o[0])}"></label><div class="two"><label>Wrong answer<input name="b" maxlength="300" value="${tf ? '' : esc(o[1])}"></label><label>Another wrong answer<input name="c" maxlength="300" value="${tf ? '' : esc(o[2])}"></label></div></div>
      <label>Why<small>One sentence, shown after the right answer.</small><textarea name="why" maxlength="600">${q ? v(q.why) : ''}</textarea></label>
      <label>Difficulty<select name="g">${Asks.GRADES.map((x, i) => `<option value="${i + 1}"${(q?.g || 2) === i + 1 ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
      ${q ? '' : `<div class="two"><label>Quiz<select name="quiz">${pickFrom(quizzes(), '', 'None')}</select></label><label>Examination<select name="exam">${pickFrom(exams(), '', 'None')}</select></label></div>`}
      <p class="err" role="alert"></p><div class="acts"><button class="go">Save for all students</button>${q ? '<button type="button" data-do="stop">Cancel</button>' : ''}</div></form>`;
  }

  function draw() {
    const l = list(), w = waiting(l), has = q => !word || (bare(q) + ' ' + q.o.join(' ') + ' ' + q.why).toLowerCase().includes(word.toLowerCase());
    const see = tab === 'wait' ? w : tab === 'mine' ? l.filter(q => q.added || q.moved || q.hide || q.sure) : l.filter(q => has(q) && inPlace(q, where));
    const tabs = [['wait', `To confirm (${w.length})`], ['all', `All questions (${l.length})`], ['mine', 'Changed by teachers'], ['new', 'Add a question']];
    box.innerHTML = `<div class="grades" role="group" aria-label="What to see" style="flex-wrap:wrap">${tabs.map(([k, n]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${n}</button>`).join('')}</div><p class="said" role="status">${said}</p>
      ${tab === 'all' ? `<div class="find"><label>Search<input id="aw" type="search" value="${esc(word)}" autocomplete="off"></label><label>Where it is asked<select id="ap">${pickFrom([...quizzes().map(([v, n]) => [v, 'Quiz: ' + n]), ...exams()], where, 'Everywhere')}</select></label></div>` : ''}
      ${tab === 'wait' ? `<p>${w.length ? 'Students see a * at these questions, with a note that the teacher has the last word. The bold answer is the one we have. Confirm it, or put in yours.' : 'Nothing is waiting. Every answer is confirmed.'}</p>` : tab === 'new' ? '<p>It joins the quiz and the examination you choose here.</p>' : ''}
      <div id="ql">${tab === 'new' ? form() : see.length ? cards(see) : tab === 'wait' ? '' : '<p>No question fits.</p>'}</div>`;
    said = ''; now = see;
  }
  let now = [];
  const cards = l => l.slice(0, many).map(card).join('') + (l.length > many ? `<button data-do="more">Show more (${l.length - many} left)</button>` : '');
  const refill = () => { const l = list().filter(q => (!word || (bare(q) + ' ' + q.o.join(' ') + ' ' + q.why).toLowerCase().includes(word.toLowerCase())) && inPlace(q, where)); now = l; box.querySelector('#ql').innerHTML = l.length ? cards(l) : '<p>No question fits.</p>'; };

  // what is kept of a question: the whole of it once it was corrected, otherwise only the sign
  const keep = async (id, d, words, err) => { try { await Cloud.teach(id, d); edit = null; said = words; draw(); } catch (e) { const t = /fetch|network|load failed/i.test(e.message || '') ? 'Not saved: there is no connection. Please try again.' : 'Not saved: the database refused it. Your login may have ended, or it is no longer an admin.'; if (err) err.textContent = t; else { said = t; draw(); } } };
  function click(e) {
    const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; edit = null; many = MORE; return draw(); }
    const b = e.target.closest('[data-do]'); if (!b) return; const id = b.closest('[data-id]')?.dataset.id, q = now.find(x => x.id === id), k = b.dataset.do;
    if (k === 'more') { many += MORE; return box.querySelector('#aw') ? refill() : draw(); }
    if (k === 'edit' || k === 'stop') { edit = k === 'edit' ? id : null; const el = b.closest('.q'); el.outerHTML = card(q); if (edit) box.querySelector(`form[data-id="${id}"] textarea`).focus(); return; }
    b.disabled = true; const d = {...q.d};
    if (k === 'ok') { d.ok = 1; delete d.doubt; keep(id, d, 'Confirmed. The * is gone for every student.'); }
    if (k === 'doubt') { d.doubt = true; delete d.ok; keep(id, d, 'Marked with *. It is in the list To confirm now.'); }
    if (k === 'hide') { d.hide = true; keep(id, d, 'Hidden. Students are not asked this any more.'); }
    if (k === 'show') { delete d.hide; keep(id, d, 'Students are asked this again.'); }
    if (k === 'back') keep(id, {}, 'The first wording is back.');
  }
  function save(e) {
    e.preventDefault(); const f = e.target, id = f.dataset.id, q = now.find(x => x.id === id), v = n => f.elements[n]?.value.trim() || '', err = f.querySelector('.err'), tf = q ? q.tf : v('kind') === 'tf';
    const o = tf ? (v('truth') === 'True' ? ['True', 'False'] : ['False', 'True']) : [v('a'), v('b'), v('c')].filter(Boolean), to = q ? q.to : [v('quiz'), v('exam')].filter(Boolean);
    const bad = !v('q') ? 'Write the question first.' : !tf && !v('a') ? 'Write the right answer.' : !tf && o.length < 3 ? 'Write two wrong answers, so that there is something to choose.' : new Set(o.map(x => x.toLowerCase())).size < o.length ? 'Two answers are the same.' : !to.length ? 'Choose a quiz or an examination, so that students meet it.' : '';
    if (bad) { err.textContent = bad; return; }
    const d = {q:v('q'), o, why:v('why'), g:+v('g'), ok:1}; if (!q || q.added) d.to = to;
    f.querySelector('.go').disabled = true; keep(id || 'n:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), d, id ? 'Saved. Students see it the next time they open the site.' : 'Added. Students meet it the next time they open the site.', err).finally(() => { const g = f.querySelector('.go'); if (g) g.disabled = false; });
  }

  async function page(app) {
    if (!document.querySelector('#admcss')) { const s = document.createElement('style'); s.id = 'admcss'; s.textContent = CSS; document.head.append(s); }
    const show = html => { app.innerHTML = `<section id="sec" class="band"><article class="adm"><h1>Questions and answers</h1>${html}</article></section>`; };
    if (!window.Cloud?.on || !Cloud.who()) return show(`<p>This page is for teachers. <a href="account.html">Sign in</a> first.</p>`);
    let lost = false; try { await Cloud.content(true); } catch { lost = true; }
    if (location.hash !== '#admin') return;
    if (!Cloud.admin()) return show(`<p>${lost ? 'The questions could not be loaded. Check the internet and try again.' : 'This page is for teachers. Your account is not one of theirs yet.'}</p>`);
    show(`<p>What you save here is shown to every student with an account.${lost ? ' There is no connection just now, so nothing can be saved.' : ''}</p><div id="adm"></div>`);
    box = app.querySelector('#adm'); edit = null; many = MORE; box.onclick = click; box.onsubmit = save;
    box.oninput = e => { if (e.target.id === 'aw') { word = e.target.value.trim(); many = MORE; refill(); } };
    box.onchange = e => { if (e.target.id === 'ap') { where = e.target.value; many = MORE; refill(); } if (e.target.name === 'kind') { const tf = e.target.value === 'tf'; box.querySelector('[data-tf]').hidden = !tf; box.querySelector('[data-ch]').hidden = tf; } };
    draw();
  }
  return {page};
})();
