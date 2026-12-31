// Performances, the journey of each student with the guru, and kind words about the class.
//   #class--<class>--stage[--new | --<performance>]     everybody of the class; the teachers also add and change
//   #class--<class>--journey[--<student>]               a teacher: who waits longest for a word, then one student. A student: the own journey
//   #family--<child>--journey | --stage                 the same for a parent (forms.js fetches this file)
// Who may see and write what is decided in the database (tools/together.sql), not here.
window.Together = (() => {
  const CSS = `#tg .pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:12px 0}#tg .pics figure{margin:0}#tg .pics img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:var(--panel)}#tg .pics a{display:block}#tg .txt{white-space:pre-line;overflow-wrap:anywhere;margin:6px 0}#tg .moments{list-style:none;margin:0;padding:0}#tg .moments>li{border-left:3px solid var(--edge);padding:2px 0 14px 16px;margin:0 0 4px}#tg .moments>li.word{border-color:var(--alta)}#tg .moments img{display:block;max-width:min(100%,320px);border-radius:12px;margin:8px 0}#tg .notes{list-style:none;margin:8px 0 0;padding:0}#tg .notes li{padding:5px 0;border-top:1px solid var(--line);overflow-wrap:anywhere}#tg blockquote{margin:0 0 4px;white-space:pre-line;overflow-wrap:anywhere;font-size:18px}#tg form.cheer{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#tg form.cheer input{flex:1;min-width:180px;width:auto}#tg .checks{columns:2 220px}`;
  const SAYS = {'twelve pictures':'A performance holds 12 pictures.', 'five already':'You have written five already. Delete one to write another.', 'too many notes':'That is enough for one day.', 'too many shows':'The class holds 300 performances at most.'};
  const TOPICS = ['What I enjoyed', 'What is hard for me', 'What I would love to learn', 'Something to tell'];
  const STARTS = ['I saw you today: ', 'What has grown in your dance: ', 'One thing to practise with love: ', 'I am proud of you for '];
  let x, box, asParent = false, editing = null;      // asParent: on the parents' page; editing: the performance a teacher is about to change
  const esc = t => x.esc(t), $ = s => box.querySelector(s), why = e => SAYS[e?.message] || x.why(e);
  const change = async (f, ok = 'Saved.') => { try { const r = await f(); if (r?.error) throw r.error; if (ok) x.say(ok); return true; } catch (e) { console.warn(e); x.say(why(e), true); return false; } };
  const off = e => e?.code === 'PGRST205' || e?.code === '42P01' || e?.code === 'PGRST202';
  const need = r => { if (r.error) throw r.error; return r.data; };
  const day = s => s ? new Date(s.length === 10 ? s + 'T12:00' : s).toLocaleDateString(undefined, {day:'numeric', month:'long', year:'numeric'}) : '';
  const put = h => { box.innerHTML = `<div id="tg">${h}</div>`; return $('#tg'); };
  const web = u => { try { const y = new URL(u); return y.protocol === 'https:' ? y.href : ''; } catch { return ''; } };
  const style = () => { if (!document.querySelector('#tgcss')) { const s = document.createElement('style'); s.id = 'tgcss'; s.textContent = CSS; document.head.append(s); } };
  const store = () => x.c.storage.from('class-moments');
  const showPath = (s, p) => `${s.class_id}/show/${s.id}/${p.id}.jpg`, notePath = e => `${e.class_id}/journey/${e.student_id}/${e.id}.jpg`;
  async function urls(paths) { const m = new Map(); if (paths.length) try { need(await store().createSignedUrls(paths, 7200)).forEach((u, i) => u.signedUrl && m.set(paths[i], u.signedUrl)); } catch (e) { console.warn(e); } return m; }
  // a picture from a phone is several MB: it is made small here, which also leaves out where and when it was taken
  async function shrink(file) {
    const img = await createImageBitmap(file).catch(() => { throw Error('picture'); }), c = document.createElement('canvas');
    for (const [side, q] of [[1600, .8], [1600, .65], [1200, .65], [900, .6]]) { const k = Math.min(1, side / Math.max(img.width, img.height)); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); const b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', q)); if (b && b.size <= 600000) return b; }
    throw Error('picture');
  }
  SAYS.picture = 'This picture could not be read. Please choose a JPG or PNG.';
  const upload = async (path, file) => need(await store().upload(path, await shrink(file), {contentType:'image/jpeg'}));

  async function open(ctx, sub = '', tab) {
    x = ctx; asParent = !!ctx.parent; box = ctx.box(); style();
    try {
      if (tab === 'stage') return await stage(sub);
      if (x.teacher) return sub ? await journey(sub) : await everyone();
      return await journey(x.seat);
    } catch (e) { if (!off(e)) throw e; put('<p>This part is not switched on yet.</p>'); }
  }

  // === the journey ========================================================================================================
  async function everyone() {
    const rows = need(await x.c.from('class_journey').select('student_id,teacher,seen,kind,at').eq('class_id', x.k.id).order('at', {ascending:false}).limit(5000)); if (!x.here()) return;
    const DAY = 864e5, l = x.students().map(s => { const m = rows.filter(r => r.student_id === s.id), word = m.find(r => r.teacher); return {s, fresh:m.filter(r => !r.teacher && !r.seen).length, last:word ? Date.parse(word.at) : 0}; })
      .sort((a, b) => !!b.fresh - !!a.fresh || a.last - b.last || a.s.name.localeCompare(b.s.name));
    const since = t => { if (!t) return 'No word from you yet'; const d = Math.floor((Date.now() - t) / DAY); return d < 1 ? 'You wrote today' : `Your last word was ${x.n1(d, 'day')} ago`; };
    put(`<p>A private page between you and each student: your blessings and corrections, their goals and what they find hard. Those who have waited longest stand first.</p>${l.length ? `<div class="box"><ul class="ways">${l.map(r => `<li><a href="${x.at('journey', r.s.id)}"><span><b>${esc(r.s.name)}</b><small>${since(r.last)}</small></span>${r.fresh ? `<span class="tag">${r.fresh} new</span>` : ''}<i aria-hidden="true">›</i></a></li>`).join('')}</ul></div>` : '<p class="soft">Students show here once you add them or accept a registration.</p>'}`);
  }
  async function journey(id) {
    const name = x.teacher ? x.students().find(s => s.id === id)?.name : x.name;
    if (!id || x.teacher && !name) return put('<p>This page could not be opened.</p>');
    const l = need(await x.c.from('class_journey').select('id,class_id,student_id,kind,topic,body,photo,reached,user_id,by_name,teacher,seen,at').eq('student_id', id).order('at', {ascending:false}).limit(600)); if (!x.here()) return;
    const url = await urls(l.filter(e => e.photo).map(notePath)); if (!x.here()) return;
    if (l.some(e => !e.seen && e.teacher !== x.teacher)) x.c.rpc('journey_seen', {s:id}).then(() => window.Cloud?.classes(true)).catch(() => {});
    const goals = l.filter(e => e.kind === 'goal' && !e.reached), me = window.Cloud?.who()?.id;
    const label = e => e.kind === 'goal' ? (e.reached ? 'Goal reached' : 'A goal') : e.kind === 'word' ? 'From your guru' : e.topic || 'From the student';
    const item = e => `<li class="${e.kind}"><b>${x.teacher && e.kind === 'word' ? 'Your word' : label(e)}</b>${!e.seen && e.teacher !== x.teacher ? ' <span class="tag">New</span>' : ''}<p class="txt">${esc(e.body)}</p>${e.photo && url.get(notePath(e)) ? `<img src="${esc(url.get(notePath(e)))}" alt="Picture with this note" loading="lazy">` : ''}<small>${esc(e.by_name)}, ${day(e.at)}${e.reached ? `, reached on ${day(e.reached)}` : ''}</small>${x.teacher && e.kind === 'goal' ? `<button class="text" data-x="reach" data-id="${e.id}" data-yes="${e.reached ? '' : '1'}">${e.reached ? 'Not yet after all' : 'Mark as reached'}</button> ` : ''}${x.teacher || e.user_id === me ? `<button class="text" data-x="drop" data-id="${e.id}">Delete</button>` : ''}</li>`;
    const form = x.teacher ? `<form class="box form" data-add><h2>A word for ${esc(name)}</h2><div class="o" style="margin:0 0 10px">${STARTS.map((s, i) => `<button type="button" class="text" data-start="${i}">${esc(s.replace(/[:\s]+$/, ''))}…</button>`).join('')}</div><label>Your words<textarea name="body" required maxlength="2000"></textarea></label><label class="tick"><input type="checkbox" name="goal"><span>This is a goal to work towards</span></label><label>A picture, if you like<small>For example a pose done well. Only this family and the teachers see it.</small><input type="file" name="pic" accept="image/*"></label><div class="o"><button class="go">Send</button></div></form>`
      : `<form class="box form" data-add><h2>${asParent ? `Tell the guru about ${esc(name)}` : 'Tell your guru'}</h2><label>About<select name="topic">${x.options([...TOPICS, 'A goal of mine'].map(t => [t, t]), TOPICS[0])}</select></label><label>Your words<textarea name="body" required maxlength="2000"></textarea></label><div class="o"><button class="go">Send</button></div></form>`;
    const el = put(`${x.teacher ? `<p class="noprint"><a href="${x.at('journey')}">← All journeys</a></p>` : ''}<p>${x.teacher ? `Only you, the other teachers, ${esc(name)} and ${esc(name)}’s parents see this page.` : `Only ${asParent ? `${esc(name)}, you` : 'you, your parents'} and the teachers see this page.`}</p>${goals.length ? `<div class="linkbox"><b>Working towards</b><ul>${goals.slice(0, 3).map(g => `<li>${esc(g.body)}</li>`).join('')}</ul></div>` : ''}${form}${l.length ? `<ul class="moments">${l.map(item).join('')}</ul>` : '<p class="soft">Nothing here yet. The first word starts the journey.</p>'}`);
    const f = $('form');
    el.onclick = async e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.start !== undefined) { const t = f.elements.body; t.value += (t.value ? '\n' : '') + STARTS[+b.dataset.start]; return t.focus(); }
      const n = l.find(n => n.id === b.dataset.id); if (!n) return;
      if (b.dataset.x === 'reach') { if (await change(() => x.c.rpc('journey_reached', {e:n.id, yes:!!b.dataset.yes}), b.dataset.yes ? 'Well done, both of you.' : 'Saved.')) x.again(); }
      if (b.dataset.x === 'drop' && x.twice(b, 'Yes, delete') && await change(async () => { if (n.photo && x.teacher) need(await store().remove([notePath(n)])); return x.c.from('class_journey').delete().eq('id', n.id); }, 'Deleted.')) x.again();
    };
    f.onsubmit = async e => { e.preventDefault(); const q = f.elements, go = f.querySelector('.go'), pic = q.pic?.files[0], topic = q.topic?.value || '', k = x.teacher ? (q.goal.checked ? 'goal' : 'word') : topic === 'A goal of mine' ? 'goal' : 'reflect', nid = crypto.randomUUID(); go.disabled = true;
      const ok = await change(async () => {
        need(await x.c.rpc('journey_add', {id:nid, s:id, k, t:topic, words:q.body.value, photo:!!pic}));
        if (pic) try { await upload(notePath({class_id:x.k.id, student_id:id, id:nid}), pic); } catch (z) { await x.c.from('class_journey').delete().eq('id', nid); throw z; }
      }, 'Sent.');
      if (ok) x.again(); else go.disabled = false; };
  }

  // === performances and kind words ==========================================================================================
  async function stage(sub) {
    const cols = 'id,class_id,title,day,place,words,link,by_name,at', shows = need(await x.c.from('class_shows').select(cols).eq('class_id', x.k.id).order('day', {ascending:false, nullsFirst:true}).limit(300)); if (!x.here()) return;
    if (x.teacher && sub === 'new') return edit({}, [], []);
    const one = sub && shows.find(s => s.id === sub); const ids = (one ? [one] : shows.slice(0, 20)).map(s => s.id);
    const some = async (t, c) => ids.length ? need(await x.c.from(t).select(c).in('show_id', ids).limit(3000)) : [];
    const [who, photos, notes, praise] = await Promise.all([some('class_show_who', 'show_id,student_id,name,part'), some('class_show_photos', 'id,show_id,at'), some('class_show_notes', 'id,show_id,user_id,name,body,at'), one ? [] : x.c.from('class_praise').select('id,user_id,name,body,public_ok,state,at').eq('class_id', x.k.id).order('at', {ascending:false}).limit(200).then(need)]); if (!x.here()) return;
    const mine = s => photos.filter(p => p.show_id === s.id).sort((a, b) => a.at > b.at ? 1 : -1);
    const url = await urls((one ? [one] : shows.slice(0, 20)).flatMap(s => mine(s).slice(0, one ? 12 : 4).map(p => showPath(s, p)))); if (!x.here()) return;
    if (one && x.teacher && editing === one.id) { editing = null; return edit(one, who, mine(one), url); }
    const me = window.Cloud?.who()?.id, soon = s => !s.day || s.day >= x.today();
    const card = s => { const p = mine(s), w = who.filter(w => w.show_id === s.id), n = notes.filter(n => n.show_id === s.id).sort((a, b) => a.at > b.at ? 1 : -1), link = web(s.link);
      return `<article class="box" data-show="${s.id}"><h2>${esc(s.title)}</h2><p>${soon(s) ? '<span class="tag">Coming up</span>' : ''}${[day(s.day), s.place].filter(Boolean).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</p>${s.words ? `<p class="txt">${esc(s.words)}</p>` : ''}${w.length ? `<p><b>On stage:</b> ${w.map(w => esc(w.name + (w.part ? ` (${w.part})` : ''))).join(', ')}</p>` : ''}
        ${p.length ? `<div class="pics">${p.slice(0, one ? 12 : 4).map((p, i) => url.get(showPath(s, p)) ? `<figure><a href="${esc(url.get(showPath(s, p)))}" target="_blank" rel="noopener noreferrer"><img src="${esc(url.get(showPath(s, p)))}" alt="${esc(s.title)}, picture ${i + 1}" loading="lazy"></a></figure>` : '').join('')}</div>` : ''}${link ? `<p><a href="${esc(link)}" target="_blank" rel="noopener noreferrer">Watch the video</a></p>` : ''}
        <ul class="notes">${n.slice(one ? 0 : -3).map(n => `<li><b>${esc(n.name)}</b>: ${esc(n.body)}${x.teacher || n.user_id === me ? ` <button class="text" data-x="unsay" data-id="${n.id}" aria-label="Delete the words of ${esc(n.name)}">Delete</button>` : ''}</li>`).join('')}</ul>
        <form class="cheer" data-cheer="${s.id}"><input name="words" required maxlength="300" placeholder="Shabaash! Say a few words" aria-label="A few words about ${esc(s.title)}"><button>Say it</button></form>
        <div class="o">${!one && (p.length > 4 || n.length > 3) ? `<a href="${x.at('stage', s.id)}">All ${p.length > 4 ? x.n1(p.length, 'picture') : 'words'}</a>` : ''}${x.teacher ? `<button data-x="edit" data-id="${s.id}">Change or add pictures</button><button data-x="tell" data-id="${s.id}">Copy a message for families</button>` : ''}</div></article>`; };
    const quote = p => `<li class="box"><blockquote>${esc(p.body)}</blockquote><small>${esc(p.name)}, ${day(p.at)}</small>${x.teacher || p.user_id === me ? `<p class="soft" style="margin:4px 0">${p.state === 'new' ? 'Waiting for the teacher.' : p.state === 'public' ? 'Shown in the class and on the registration page.' : 'Shown in the class.'}${x.teacher && p.public_ok && p.state !== 'public' ? ' The family agrees to the registration page too.' : ''}</p><div class="o">${x.teacher && p.state !== 'class' ? `<button data-x="show" data-id="${p.id}" data-to="class">${p.state === 'new' ? 'Show in the class' : 'Only in the class'}</button>` : ''}${x.teacher && p.public_ok && p.state !== 'public' ? `<button data-x="show" data-id="${p.id}" data-to="public">Also on the registration page</button>` : ''}<button class="text" data-x="unpraise" data-id="${p.id}">Delete</button></div>` : ''}</li>`;
    const words = one ? '' : `<h2>Kind words</h2>${x.teacher ? '<p class="soft">What students and parents write shows only after you agree.</p>' : ''}${praise.length ? `<ul class="moments">${praise.map(quote).join('')}</ul>` : '<p class="soft">Nothing yet.</p>'}${x.teacher ? '' : `<details><summary>Write about the class or your guru</summary><form class="box form" data-praise style="margin-top:8px"><label>Your words<textarea name="body" required maxlength="600"></textarea></label><label>Signed as<input name="signed" required maxlength="80" placeholder="for example Anu’s mother"></label><label class="tick"><input type="checkbox" name="public"><span>The class may also show these words to new families, on its registration page<small>Parents and students of 18 or older can agree to this.</small></span></label><p class="soft">Please do not put a child’s full name in words you allow to be shown there.</p><div class="o"><button class="go">Send to the teacher</button></div></form></details>`}`;
    const el = put(`${one ? `<p><a href="${x.at('stage')}">← All performances</a></p>` : ''}${x.teacher && !one ? `<div class="o" style="margin:0 0 18px"><a class="go" href="${x.at('stage', 'new')}">Add a performance</a></div>` : ''}${(one ? [one] : shows.slice(0, 20)).map(card).join('') || '<p class="soft">No performance yet. Coming ones and past ones show here, with pictures.</p>'}${!one && shows.length > 20 ? `<details><summary>Earlier (${shows.length - 20})</summary><ul class="hl">${shows.slice(20).map(s => `<li><a href="${x.at('stage', s.id)}">${esc(s.title)}</a><small>${day(s.day)}</small></li>`).join('')}</ul></details>` : ''}${words}`);
    el.onclick = async e => { const b = e.target.closest('button[data-x]'); if (!b) return; const id = b.dataset.id, s = shows.find(s => s.id === id);
      if (b.dataset.x === 'edit') { editing = id; const at = x.at('stage', id); if (location.hash === at) x.again(); else location.hash = at; }
      if (b.dataset.x === 'tell') x.copy(`Namaste! ${s.title}${s.day ? `, ${day(s.day)}` : ''}${s.place ? `, ${s.place}` : ''}. Details and pictures are on our class page. Parents: ${x.home}#family\nStudents: ${x.home}${x.at('stage', s.id)}`, 'Copied. Send it to the families.');
      if (b.dataset.x === 'unsay' && x.twice(b, 'Yes, delete') && await change(() => x.c.from('class_show_notes').delete().eq('id', id), 'Deleted.')) x.again();
      if (b.dataset.x === 'show' && await change(() => x.c.from('class_praise').update({state:b.dataset.to}).eq('id', id))) { window.Cloud?.classes(true).catch(() => {}); x.again(); }
      if (b.dataset.x === 'unpraise' && x.twice(b, 'Yes, delete') && await change(() => x.c.from('class_praise').delete().eq('id', id), 'Deleted.')) x.again(); };
    el.onsubmit = async e => { e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true;
      const ok = f.dataset.cheer ? await change(() => x.c.rpc('show_cheer', {s:f.dataset.cheer, words:f.elements.words.value}), 'Shared with the class.')
        : await change(() => x.c.rpc('praise_send', {c:x.k.id, signed:f.elements.signed.value, words:f.elements.body.value, may_public:f.elements.public.checked}), 'Thank you. The teacher sees it now.');
      if (ok) x.again(); else b.disabled = false; };
  }
  // --- a teacher adds or changes a performance ---
  async function edit(s, who, photos, url) {
    const students = x.students(), regs = need(await x.c.from('class_regs').select('student_id,d').eq('class_id', x.k.id).eq('state', 'in').limit(2000)); if (!x.here()) return;
    const may = new Map(regs.map(r => [r.student_id, r.d.photos])), on = new Map(who.filter(w => w.show_id === s.id).map(w => [w.student_id, w.part]));
    // no answer counts as no (forms.sql)
    const noPic = id => !['class', 'public'].includes(may.get(id));
    const el = put(`<p><a href="${x.at('stage')}">← All performances</a></p><form class="box form"><h2>${s.id ? 'Change: ' + esc(s.title) : 'Add a performance'}</h2>
      <label>Title<input name="title" required maxlength="120" value="${esc(s.title || '')}" placeholder="for example Holi show"></label><div class="cols"><label>Date<input name="day" type="date" value="${esc(s.day || '')}"></label><label>Place<input name="place" maxlength="160" value="${esc(s.place || '')}"></label></div>
      <label>Words for the families<textarea name="words" maxlength="3000" placeholder="Coming up: when to arrive and what to wear. Afterwards: how it went.">${esc(s.words || '')}</textarea></label>
      <label>A video, if you have one<small>A web address, for example an unlisted video on YouTube.</small><input name="link" type="url" maxlength="500" pattern="https://.*" value="${esc(s.link || '')}"></label>
      <fieldset><legend>Who performs</legend>${students.length ? `<div class="checks">${students.map(t => `<label class="tick"><input type="checkbox" name="who" value="${t.id}"${on.has(t.id) ? ' checked' : ''}><span>${esc(t.name)}${noPic(t.id) ? '<small>No yes to photos</small>' : ''}</span></label><input name="part-${t.id}" maxlength="120" value="${esc(on.get(t.id) || '')}" placeholder="What they perform" aria-label="What ${esc(t.name)} performs"${on.has(t.id) ? '' : ' hidden'}>`).join('')}</div>` : '<p class="soft">No students yet.</p>'}</fieldset>
      ${photos.length ? `<div class="pics">${photos.map((p, i) => `<figure><img src="${esc(url.get(showPath(s, p)) || '')}" alt="Picture ${i + 1}"><button type="button" class="text" data-gone="${p.id}">Remove</button></figure>`).join('')}</div>` : ''}
      <label>Pictures<small>Up to 12. They are made smaller on your device. Only this class and its families see them.</small><input type="file" name="pics" accept="image/*" multiple></label>
      ${students.some(t => noPic(t.id)) ? `<label class="tick" data-sure hidden><input type="checkbox" name="sure"><span>No picture shows a student without a yes to photos: <b>${esc(students.filter(t => noPic(t.id)).map(t => t.name).join(', '))}</b></span></label>` : ''}
      <div class="o"><button class="go">${s.id ? 'Save' : 'Share with the class'}</button>${s.id ? '<button type="button" data-drop>Delete the performance</button>' : ''}</div></form>`), f = $('form');
    f.onchange = e => { if (e.target.name === 'who') f.elements['part-' + e.target.value].hidden = !e.target.checked; if (e.target.name === 'pics') { const c = f.querySelector('[data-sure]'); if (c) { c.hidden = !e.target.files.length; f.elements.sure.required = !!e.target.files.length; } } };
    el.onclick = async e => { const b = e.target.closest('button[data-gone],button[data-drop]'); if (!b) return;
      if (b.dataset.gone) { const p = photos.find(p => p.id === b.dataset.gone); if (x.twice(b, 'Yes, remove') && await change(async () => { need(await store().remove([showPath(s, p)])); return x.c.from('class_show_photos').delete().eq('id', p.id); }, 'Removed.')) { b.closest('figure').remove(); photos.splice(photos.indexOf(p), 1); } }
      else if (x.twice(b, 'Yes, delete it with its pictures') && await change(async () => { if (photos.length) need(await store().remove(photos.map(p => showPath(s, p)))); return x.c.from('class_shows').delete().eq('id', s.id); }, 'Deleted.')) location.hash = x.at('stage'); };
    f.onsubmit = async e => { e.preventDefault(); const q = f.elements, go = f.querySelector('.go'), g = n => q[n].value.trim(), files = [...q.pics.files];
      if (files.length + photos.length > 12) return x.say(SAYS['twelve pictures'], true); if (g('link') && !web(g('link'))) return x.say('The address must begin with https://', true);
      const id = s.id || crypto.randomUUID(), row = {title:g('title'), day:g('day') || null, place:g('place'), words:g('words'), link:g('link')}, chosen = [...f.querySelectorAll('[name=who]:checked')].map(b => b.value); go.disabled = true;
      const ok = await change(async () => {
        need(s.id ? await x.c.from('class_shows').update(row).eq('id', id) : await x.c.from('class_shows').insert({id, class_id:x.k.id, ...row})); s.id = id; s.class_id = x.k.id;
        const gone = [...on.keys()].filter(i => !chosen.includes(i)); if (gone.length) need(await x.c.from('class_show_who').delete().eq('show_id', id).in('student_id', gone));
        for (const i of chosen) { const part = q['part-' + i].value.trim(); need(on.has(i) ? await x.c.from('class_show_who').update({part}).eq('show_id', id).eq('student_id', i) : await x.c.from('class_show_who').insert({show_id:id, class_id:x.k.id, student_id:i, part})); on.set(i, part); }
        let n = 0; for (const file of files) { go.textContent = `Picture ${++n} of ${files.length}…`; const p = {id:crypto.randomUUID()}; need(await x.c.from('class_show_photos').insert({id:p.id, show_id:id, class_id:x.k.id})); try { await upload(showPath(s, p), file); } catch (z) { await x.c.from('class_show_photos').delete().eq('id', p.id); throw z; } photos.push(p); }
      }, 'Saved. The class sees it.');
      if (ok) { const at = x.at('stage', id); if (location.hash === at) x.again(); else location.hash = at; } else { go.disabled = false; go.textContent = 'Save'; q.pics.value = ''; } };
  }

  // kind words on the registration page, for whoever holds the link
  async function words(c, code) {
    const r = await c.rpc('praise_public', {k:code}); if (r.error || !r.data?.length) return '';
    const e = t => t.replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
    return `<details><summary>What families say (${r.data.length})</summary><ul class="hl">${r.data.map(p => `<li><span style="white-space:pre-line">${e(p.body)}</span><small>${e(p.name)}</small></li>`).join('')}</ul></details>`;
  }
  return {open, words};
})();
