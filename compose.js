// Compositions, #class--<class>--compose: the guru's own pieces. Feet, hands and words are set beat by beat on a taal, with notes and with photos, documents,
// audio and video. Both dances. class.js fetches this file and hands over what it uses (x). No new tables: a piece is a row of class_rachna with kind 'choreo'
// (beside the compositions of Rachna Studio, which are listed here too), and its files are files of the shelf, shared with the same batches as the piece.
// d = {rows:[] (the table asks for it), v:1, type: 'Alarippu', notes, s: one entry for each beat {w: words, f: feet, g: gesture, h: hands in words, n: note, t: name of the part}, files: [id]}
window.Compose = (() => {
  const CSS = `#cm form.form{max-width:none}#cm .things{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:14px;margin:0 0 22px}#cm .things .box{margin:0;overflow-wrap:anywhere}#cm h3{margin:0 0 4px}#cm section{margin:0 0 14px}#cm section>h2{margin:0 0 6px}#cm .txt{white-space:pre-line;overflow-wrap:anywhere}
#cm .av{margin:0 0 14px}#cm .av>h3{font-size:14px;color:var(--muted)}#cm .av>.r{display:flex;flex-wrap:wrap;gap:6px 0;border-right:3px double currentColor}#cm .v{display:flex;border-left:1.5px solid currentColor}
#cm .c{flex:1 1 0;min-width:54px;min-height:76px;height:auto;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:1px;padding:3px 2px;border:0;border-radius:8px;background:none;box-shadow:none;color:inherit;font:inherit;line-height:1.3;text-align:center;overflow-wrap:anywhere}#cm button.c{cursor:pointer}#cm button.c:hover{outline:2px solid var(--line);outline-offset:-2px}#cm .c small{font-size:12px;color:var(--muted)}#cm .c b{font-size:15px}#cm .c em{font-style:normal;font-size:13px}#cm .c i{font-style:normal;font-size:12px;color:var(--soft)}#cm .c img{width:40px;height:40px;object-fit:cover;border-radius:8px}#cm .c.open{outline:3px solid var(--accent)!important;outline-offset:-3px}#cm .c.now{background:var(--fill);color:var(--on)}#cm .c.now :is(small,i){color:inherit}
#cm .ed{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;padding:12px 14px;margin:8px 0 0}#cm .keys{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}#cm .keys button{min-height:40px;padding:4px 11px}#cm .hand{display:flex;gap:10px;align-items:end}#cm .hand label{flex:1}#cm .hand img{width:56px;height:56px;object-fit:cover;border-radius:10px;margin:0 0 14px}
#cm .files{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:12px;margin:0 0 10px;padding:0;list-style:none}#cm .files li{overflow-wrap:anywhere}#cm .files :is(video,img){display:block;width:100%;max-height:320px;object-fit:contain;background:#1d1026;border-radius:12px;margin:0 0 4px}#cm .files audio{display:block;width:100%}
#cm .now-big{display:flex;gap:14px;align-items:center;min-height:84px;margin:8px 0}#cm .now-big img{width:80px;height:80px;object-fit:cover;border-radius:12px}#cm .now-big b{font:700 30px/1.2 var(--big);color:var(--title)}#cm progress{width:100%;height:14px;accent-color:var(--accent)}#cm .hide{display:none!important}`;
  const FEET = Dance.kathak ? ['R', 'L', 'R heel', 'L heel', 'Both', 'Rest'] : ['Tatta R', 'Tatta L', 'Natta R', 'Natta L', 'Jump', 'Rest'];
  const HINT = Dance.kathak ? 'for example Toda, Paran, Gat bhav, Vandana' : 'for example Alarippu, Jatiswaram, Kauthuvam';
  // ending: kind on the shelf, how the store calls it
  const TYPE = {pdf:['doc', 'application/pdf'], jpg:['picture', 'image/jpeg'], png:['picture', 'image/png'], webp:['picture', 'image/webp'], mp3:['audio', 'audio/mpeg'], m4a:['audio', 'audio/mp4'], mp4:['video', 'video/mp4'], webm:['video', 'video/webm'],
    docx:['doc', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'], pptx:['doc', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'], xlsx:['doc', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']};
  const ACCEPT = Object.keys(TYPE).map(k => '.' + k).join(',') + ',.jpeg,.m4v,image/*,audio/*,video/mp4', MOST = 50e6;
  let x, e, free = () => {}, busy = false; addEventListener('hashchange', () => free()); addEventListener('pagehide', () => free());
  const $ = s => x.box()?.querySelector(s), all = s => [...(x.box()?.querySelectorAll(s) || [])], put = h => { x.box().innerHTML = `<div id="cm">${h}</div>`; }, guru = () => x.k.role !== 'student', store = () => x.c.storage.from('class-files');
  const link = (id = '') => x.at('compose', id), T = id => TAALS.find(t => t.id === id), web = u => { try { const y = new URL(u); return y.protocol === 'https:' ? y : null; } catch { return null; } };
  const hands = () => !window.MUDRAS ? [] : [...MUDRAS, ...(window.EXTRA_HANDS || [])].map(m => Array.isArray(m) ? [m[0], m[1]] : [m.id, m.name]), handName = id => hands().find(h => h[0] === id)?.[1], pic = id => `img/${id}.webp`;
  const COLS = 'id,class_id,title,kind,taal,bpm,whom,d,by_name,at', safe = d => ({type:d?.type || '', notes:d?.notes || '', s:Array.isArray(d?.s) ? d.s : [], files:Array.isArray(d?.files) ? d.files : []});

  async function open(ctx, id = '') {
    free(); free = () => {}; x = ctx; const me = x; if (!document.querySelector('#cmcss')) { const s = document.createElement('style'); s.id = 'cmcss'; s.textContent = CSS; document.head.append(s); }
    if (!window.MUDRAS) await new Promise(ok => { const s = document.createElement('script'); s.src = 'mudras.js?v=17'; s.onload = s.onerror = ok; document.head.append(s); }); if (!me.here()) return;
    if (guru() && id === 'new') return edit(null);
    const m = /^(edit-|copy-)?(.+)$/.exec(id || '');
    if (m) { const r = x.need(await x.c.from('class_rachna').select(COLS).eq('id', m[2]).eq('kind', 'choreo').maybeSingle()); if (!me.here()) return; if (r) return guru() && m[1] ? edit(r, m[1] === 'copy-') : one(r); }
    const l = x.need(await x.c.from('class_rachna').select('id,class_id,title,kind,taal,bpm,whom,by_name,at,type:d->>type').eq('class_id', x.k.id).order('at', {ascending:false}).limit(500)); if (me.here()) list(l);
  }

  // --- the list ---
  const tags = r => !r.whom.length ? ['Draft, only teachers see it'] : r.whom.includes('') ? ['Everyone'] : r.whom;
  function list(l) {
    const card = r => { const own = r.kind === 'choreo', taal = T(r.taal), at = own ? link(r.id) : x.at('studio', r.id);
      return `<article class="box"><h3><a href="${at}">${x.esc(r.title)}</a></h3><p class="soft" style="margin:0">${x.esc([own ? r.type : 'Bols and voice', taal?.name, r.by_name].filter(Boolean).join(', '))}</p>${guru() ? `<p style="margin:8px 0 0">${tags(r).map(w => `<span class="tag">${x.esc(w)}</span>`).join('')}</p>` : ''}<div class="o">${own ? `<a class="go" href="${at}">Open</a>` : taal ? `<a class="go" href="taal.html#${r.taal}--r-${r.id}">Practise</a>` : ''}${guru() ? `<a class="go" style="background:none" href="${own ? link('edit-' + r.id) : x.at('studio', 'edit-' + r.id)}">Change</a>` : own ? '' : `<a class="go" style="background:none" href="${at}">Check myself</a>`}</div></article>`; };
    put(`${guru() ? `<p>Your own compositions: feet, hands and words set on a ${Dance.taal.toLowerCase()}, with your notes, photos, audio and video.</p><div class="o" style="margin:0 0 20px"><a class="go" href="${link('new')}">New composition</a>${Dance.kathak ? `<a class="go" style="background:none" href="${x.at('studio')}">From bols, with voice (Rachna Studio)</a>` : ''}</div>` : ''}${l.length ? `<div class="things">${l.map(card).join('')}</div>` : `<p>${guru() ? 'Nothing here yet. A title is enough to begin: add a video or a photo of your notes, or set it beat by beat.' : 'Nothing yet. The compositions of your teacher show here.'}</p>`}`);
  }

  // --- the beats: rounds of the taal, vibhag by vibhag ---
  const groups = t => t.beats.reduce((g, b, i) => { if (!i || b.j === 0) g.push(1); else g[g.length - 1]++; return g; }, []);
  const inner = (s, i, taal) => { const b = taal.beats[i % taal.n], sign = i % taal.n === 0 ? b.mark === '0' ? '0' : '×' : b.j === 0 ? b.mark : '', h = s.g && handName(s.g);
    return `<small>${i % taal.n + 1}${sign ? ' ' + x.esc(sign) : ''}</small>${s.w ? `<b>${x.esc(s.w)}</b>` : ''}${s.f ? `<em>${x.esc(s.f)}</em>` : ''}${h ? `<img src="${pic(s.g)}" alt="${x.esc(h)}" title="${x.esc(h)}" loading="lazy">` : ''}${s.h ? `<i>${x.esc(s.h)}</i>` : ''}${s.n ? `<i title="${x.esc(s.n)}">✎</i>` : ''}`; };
  const round = (steps, a, taal, tag) => { let i = a * taal.n; return `<div class="r">${groups(taal).map(g => `<div class="v" style="flex:${g} 1 ${g * 54}px">${Array.from({length:g}, () => { const k = i++; return `<${tag}${tag === 'button' ? ' type="button"' : ''} class="c" data-beat="${k}">${inner(steps[k] || {}, k, taal)}</${tag}>`; }).join('')}</div>`).join('')}</div>`; };
  const partName = (steps, a, n) => steps.slice(a * n, (a + 1) * n).find(s => s?.t)?.t || '';
  const rounds = (steps, n) => Math.ceil(steps.length / n);

  // --- files ---
  async function filesOf(ids) {
    if (!ids.length) return [];
    const l = x.need(await x.c.from('class_files').select('id,class_id,title,kind,u,ext,ready').in('id', ids)).filter(f => f.ready), mine = l.filter(f => f.ext);
    if (mine.length) try { const got = x.need(await store().createSignedUrls(mine.map(Cloud.thing), 7200)); mine.forEach((f, i) => { f.url = got[i]?.signedUrl || ''; }); } catch (z) { console.warn(z); }
    return ids.map(id => l.find(f => f.id === id)).filter(Boolean);
  }
  const show = f => { const u = f.u ? web(f.u)?.href : f.url, a = x.esc(u || ''), name = x.esc(f.title);
    if (!a) return `<span class="soft">${name}: cannot be opened just now.</span>`;
    const see = f.u || f.kind === 'doc' ? '' : f.kind === 'picture' ? `<a href="${a}" target="_blank" rel="noopener noreferrer"><img src="${a}" alt="${name}" loading="lazy"></a>` : f.kind === 'audio' || /^Spoken note/.test(f.title) ? `<audio controls preload="none" src="${a}"></audio>` : `<video controls preload="metadata" playsinline src="${a}"></video>`;
    return `${see}<a href="${a}" target="_blank" rel="noopener noreferrer">${name}</a>`; };

  // --- one composition, to learn from ---
  async function one(r) {
    const me = x, d = safe(r.d), taal = T(r.taal), files = await filesOf(d.files).catch(() => []); if (!me.here()) return;
    const n = taal ? rounds(d.s, taal.n) : 0;
    put(`<p><a href="${link()}">← All compositions</a></p><h2 style="margin:0">${x.esc(r.title)}</h2><p class="soft">${x.esc([d.type, taal && `${taal.name}, ${taal.n} beats`, r.by_name].filter(Boolean).join(', '))}</p>${guru() ? `<div class="o"><a class="go" href="${link('edit-' + r.id)}">Change</a><a class="go" style="background:none" href="${link('copy-' + r.id)}">Make a copy</a></div>` : ''}
      ${d.notes ? `<section class="box" style="margin-top:16px"><h2>From your teacher</h2><p class="txt">${x.esc(d.notes)}</p></section>` : ''}
      ${files.length ? `<section class="box" style="margin-top:16px"><h2>To see and hear</h2><ul class="files">${files.map(f => `<li>${show(f)}</li>`).join('')}</ul></section>` : ''}
      ${n ? `<section class="box" style="margin-top:16px"><h2>Beat by beat</h2><div class="o"><button type="button" class="go" data-a="play">Play with the beat</button><label style="margin:0">Beats a minute <input name="bpm" type="number" min="20" max="300" value="${Math.round(r.bpm)}" style="width:90px"></label><a href="taal.html#${taal.id}">Practise ${x.esc(taal.name)} with tabla and claps</a></div><div class="now-big" aria-live="off"></div>${Array.from({length:n}, (_, a) => `<div class="av"><h3>${x.esc([n > 1 ? 'Round ' + (a + 1) : '', partName(d.s, a, taal.n)].filter(Boolean).join(', '))}</h3>${round(d.s, a, taal, 'div')}</div>`).join('')}</section>` : ''}`);
    const b = $('[data-a=play]'); if (b) b.onclick = () => b.dataset.on ? free() : play(b, d.s, taal);
  }
  // a tick on every beat, a higher one on sam; the beat that is on is lit and shown large
  function play(b, steps, taal) {
    const A = new (window.AudioContext || window.webkitAudioContext)(), cells = all('.c[data-beat]'), big = $('.now-big'); let i = 0, next = A.currentTime + .15, timer, was;
    const tick = (at, k) => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = k % taal.n ? taal.beats[k % taal.n].j ? 620 : 880 : 1320; g.gain.setValueAtTime(.25, at); g.gain.exponentialRampToValueAtTime(.001, at + .09); o.connect(g).connect(A.destination); o.start(at); o.stop(at + .1); };
    const step = () => { const k = i % cells.length, s = steps[k] || {}, gap = 60 / Math.max(20, Math.min(300, +$('[name=bpm]')?.value || 60)); tick(next, k);
      was?.classList.remove('now'); was = cells[k]; was.classList.add('now'); const r = was.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) was.scrollIntoView({block:'center'});
      big.innerHTML = `${s.g && handName(s.g) ? `<img src="${pic(s.g)}" alt="">` : ''}<div><b>${k % taal.n + 1}  ${x.esc(s.w || '')}</b><br>${x.esc([s.f, s.g && handName(s.g), s.h, s.n].filter(Boolean).join(', '))}</div>`;
      i++; next += gap; timer = setTimeout(step, Math.max(0, (next - A.currentTime) * 1000)); };
    free = () => { clearTimeout(timer); A.close().catch(() => {}); was?.classList.remove('now'); delete b.dataset.on; b.textContent = 'Play with the beat'; if (big) big.innerHTML = ''; free = () => {}; };
    b.dataset.on = 1; b.textContent = 'Stop'; timer = setTimeout(step, 100);
  }

  // --- making one ---
  const KEEP = () => `kathak-compose-${x.k.id}-${e.id || e.from || 'new'}`, TEXT = ['title', 'type', 'taal', 'bpm', 'notes', 's', 'whom'];
  const keep = () => { try { localStorage.setItem(KEEP(), JSON.stringify(Object.fromEntries(TEXT.map(k => [k, e[k]])))); } catch {} };
  async function edit(r, copy = false) {
    const me = x, d = safe(r?.d);
    e = {id:copy ? '' : r?.id || '', from:copy ? r.id : '', title:r ? r.title + (copy ? ', my version' : '') : '', type:d.type, taal:r?.taal || TAALS[0].id, bpm:r ? Math.round(r.bpm) : 60, notes:d.notes, s:d.s.map(s => ({...s})), whom:copy ? [] : r?.whom || [], files:[], fresh:[], gone:[], at:-1};
    let back = false; try { const s = JSON.parse(localStorage.getItem(KEEP())); if (s && Array.isArray(s.s) && TEXT.some(k => JSON.stringify(s[k]) !== JSON.stringify(e[k]))) { Object.assign(e, s); back = true; } } catch {}
    e.files = await filesOf(d.files).catch(() => null); if (!me.here()) return; if (!e.files) return put('<p>The files of this composition could not be fetched. Check the connection and open it again.</p>');
    const tick = (v, n) => `<label class="tick"><input type="checkbox" name="to" value="${x.esc(v)}"${e.whom.includes(v) ? ' checked' : ''}><span>${x.esc(n)}</span></label>`;
    put(`<p><a href="${link(e.id)}">← ${e.id ? 'Back' : 'All compositions'}</a></p><h2 style="margin:0 0 8px">${e.id ? 'Change this composition' : 'New composition'}</h2>${back ? '<p class="soft">What you began on this device is here again. <button class="text" data-a="fresh">Start afresh</button></p>' : ''}
      <form class="form" autocomplete="off"><section class="box"><div class="cols"><label>Title<input name="title" maxlength="100" placeholder="for example Alarippu in Tisra Eka"></label><label>What it is<input name="type" maxlength="60" placeholder="${HINT}"></label><label>${Dance.taal}<select name="taal">${x.options([...TAALS.map(t => [t.id, `${t.name}, ${t.n} beats`]), ['free', `No ${Dance.taal.toLowerCase()}: notes and files only`]], e.taal)}</select></label><label>Beats a minute<input name="bpm" type="number" min="20" max="300"></label></div>
        <label>Instructions and notes<textarea name="notes" maxlength="6000" placeholder="How it should look and feel, where the eyes go, what to take care of"></textarea></label></section>
      <section class="box"><h2>Photos, documents, audio and video</h2><ul class="files" id="fl"></ul><div class="o"><label class="go" style="cursor:pointer">Add files<input type="file" class="hid" multiple accept="${ACCEPT}" data-a="files"></label><button type="button" data-a="rec">Record a spoken note</button></div><label>or a web address, such as a YouTube video<span style="display:flex;gap:8px"><input name="u" type="url" maxlength="1000" placeholder="https://"><button type="button" data-a="url">Add</button></span></label><p class="soft">Each file up to 50 MB (about 3 minutes of phone video). Share only what is yours or what you may pass on.</p></section>
      <section class="box" id="beats"></section>
      <section class="box"><h2>Who sees it</h2><p class="soft">Nobody but the teachers sees it until you tick someone here and save.</p><fieldset style="border:0;padding:0;margin:0">${tick('', 'Everyone')}${x.batches().map(b => tick(b, b)).join('')}</fieldset><progress class="hide" max="1"></progress><div class="o"><button class="go" data-a="save">Save</button><a class="go" style="background:none" href="${link(e.id)}">Cancel</a>${e.id ? '<button type="button" data-a="del">Delete</button>' : ''}</div></section></form>`);
    const f = $('form').elements; for (const k of ['title', 'type', 'bpm', 'notes']) f[k].value = e[k];
    $('form').oninput = typed; $('form').onchange = typed; $('form').onclick = act; $('form').onsubmit = ev => { ev.preventDefault(); save(); };
    $('form').onkeydown = ev => { if (ev.key !== 'Enter' || ev.target.tagName !== 'INPUT') return; ev.preventDefault(); if (/^b[wfhn]$/.test(ev.target.name)) go(e.at + 1); else if (ev.target.name === 'u') addUrl(); };
    everyone(); drawFiles(); drawBeats();
  }
  const everyone = () => { const l = all('[name=to]'), on = l[0].checked; l.slice(1).forEach(b => { b.disabled = on; if (on) b.checked = false; }); e.whom = l.filter(b => b.checked).map(b => b.value); };
  function drawBeats() {
    const box = $('#beats'), taal = T(e.taal); box.classList.toggle('hide', !taal); if (!taal) return;
    const n = Math.max(1, rounds(e.s, taal.n)); while (e.s.length < n * taal.n) e.s.push({});
    box.innerHTML = `<h2>Beat by beat</h2><p class="soft">Tap a beat and set its words, feet and hands. Leave empty what you do not need. If you change the ${Dance.taal.toLowerCase()}, your beats are laid on the new one in the same order.</p>${Array.from({length:n}, (_, a) => `<div class="av"><h3>Round ${a + 1} <input name="part" data-a="${a}" maxlength="60" value="${x.esc(partName(e.s, a, taal.n))}" placeholder="name of this part, if you like" aria-label="Name of round ${a + 1}" style="width:min(260px,70%);display:inline-block;margin:0 0 0 8px"></h3>${round(e.s, a, taal, 'button')}${e.at >= a * taal.n && e.at < (a + 1) * taal.n ? editor() : ''}</div>`).join('')}<div class="o"><button type="button" data-a="more">Add a round</button><button type="button" data-a="again">Repeat the last round</button>${n > 1 ? '<button type="button" data-a="less">Remove the last round</button>' : ''}</div>`;
    $(`.c[data-beat="${e.at}"]`)?.classList.add('open');
  }
  function editor() {
    const s = e.s[e.at] || {}, n = T(e.taal).n;
    return `<div class="ed"><h3>Round ${Math.floor(e.at / n) + 1}, beat ${e.at % n + 1}</h3><div class="cols"><label>Words or bols<input name="bw" maxlength="60" value="${x.esc(s.w || '')}"></label><label>Feet<input name="bf" maxlength="60" value="${x.esc(s.f || '')}"></label></div><div class="keys" aria-label="Feet">${FEET.map(f => `<button type="button" data-feet="${f}">${f}</button>`).join('')}</div>
      <div class="cols"><div class="hand"><label>Hand gesture<select name="bg">${x.options([['', 'None'], ...hands()], s.g || '')}</select></label><img${s.g ? ` src="${pic(s.g)}"` : ' class="hide"'} alt=""></div><label>Hands and arms in your words<input name="bh" maxlength="120" value="${x.esc(s.h || '')}"></label></div><label>Note<input name="bn" maxlength="240" value="${x.esc(s.n || '')}" placeholder="eyes, head, direction, feeling"></label><div class="o"><button type="button" data-a="prev">← Back</button><button type="button" class="go" data-a="next">Next beat →</button><button type="button" data-a="shut">Done</button></div></div>`;
  }
  function go(i, type = true) {
    const taal = T(e.taal); if (i >= 0 && i >= Math.max(taal.n, rounds(e.s, taal.n) * taal.n)) e.s.push(...Array.from({length:taal.n}, () => ({}))); e.at = Math.max(-1, i); drawBeats(); const f = $('[name=bw]'); if (!f) return; if (type) f.focus({preventScroll:true}); $('.ed').scrollIntoView({block:'nearest'});
  }
  const set = (k, v) => { const s = e.s[e.at] ||= {}; if (v) s[k] = v; else delete s[k]; const c = $(`.c[data-beat="${e.at}"]`); if (c) c.innerHTML = inner(s, e.at, T(e.taal)); if (k === 'g') { const m = $('.hand img'); m.classList.toggle('hide', !v); if (v) m.src = pic(v); } keep(); };
  function typed(ev) {
    const t = ev.target, n = t.name; if (!n || t.type === 'file' || n === 'u') return;
    if (ev.type === 'change' && t.tagName !== 'SELECT' && t.type !== 'checkbox') return;      // typing was taken already; a field that is redrawn under the cursor says it changed once more
    if (/^b[wfghn]$/.test(n)) return set(n[1], t.value);
    if (n === 'part') { const size = T(e.taal).n, a = +t.dataset.a * size; while (e.s.length < a + size) e.s.push({}); for (let i = a; i < a + size; i++) delete e.s[i].t; if (t.value.trim()) e.s[a].t = t.value; return keep(); }
    if (n === 'to') everyone(); else if (n === 'bpm') e.bpm = Math.max(20, Math.min(300, +t.value || 60)); else if (n in e) e[n] = t.value;
    keep(); if (n === 'taal' && ev.type === 'change') { e.at = -1; while (e.s.length && !Object.keys(e.s.at(-1)).length) e.s.pop(); drawBeats(); }
  }
  const drawFiles = () => { const l = $('#fl'); if (l) l.innerHTML = e.files.map(f => `<li>${show(f)}<br><button type="button" class="text" data-drop="${f.id}">Remove</button></li>`).join('') + e.fresh.map((f, i) => `<li><b>${x.esc(f.title)}</b><br><span class="soft">${f.u ? 'Web address' : 'Sent when you save'}</span>${f.url ? `<audio controls src="${f.url}"></audio>` : ''}<br><button type="button" class="text" data-unfresh="${i}">Remove</button></li>`).join(''); };
  function add(files) {
    const bad = [];
    for (const file of files) { let ext = file.name.split('.').pop().toLowerCase(); ext = {jpeg:'jpg', m4v:'mp4'}[ext] || ext;
      if (!TYPE[ext]) bad.push(`${file.name}: ${/^(mov|avi|hevc)$/.test(ext) ? 'please send it as MP4' : /^(doc|ppt|xls|odt|pages|key|txt|rtf)$/.test(ext) ? 'please save it as PDF first' : 'this kind of file cannot be shown'}`); else if (file.size > MOST) bad.push(`${file.name}: larger than 50 MB. Put it on YouTube as “Unlisted” and add its link`); else e.fresh.push({file, ext, title:file.name.replace(/\.\w+$/, '').replace(/[_-]+/g, ' ').slice(0, 110) || 'File'}); }
    drawFiles(); if (bad.length) x.say(bad.join('. ') + '.', true);
  }
  function addUrl() { const f = $('[name=u]'), u = f.value.trim(); if (!u) return f.focus(); if (!web(u)) return x.say('The address must begin with https://', true); e.fresh.push({u, title:web(u).hostname.replace(/^www\./, '')}); f.value = ''; drawFiles(); }
  async function record(b) {
    if (b.dataset.on) return b.stop(); if (!window.MediaRecorder || !navigator.mediaDevices) return x.say('This browser cannot record. Add an audio file instead.', true);
    const me = x; let s; try { s = await navigator.mediaDevices.getUserMedia({audio:true}); } catch { return x.say('The microphone is not allowed or not found. Check the settings of your browser.', true); } const shut = () => s.getTracks().forEach(t => t.stop()); if (!me.here()) return shut();
    const mp4 = MediaRecorder.isTypeSupported('audio/mp4'), r = new MediaRecorder(s, {mimeType:mp4 ? 'audio/mp4' : 'audio/webm', audioBitsPerSecond:96e3}), parts = [], mine = e; let gone = false; const t0 = Date.now(), tm = setInterval(() => { const n = (Date.now() - t0) / 1000; b.textContent = `Stop (${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')})`; if (n > 600) b.stop(); }, 250);
    b.stop = () => r.state !== 'inactive' && r.stop(); free = () => { gone = true; b.stop(); shut(); clearInterval(tm); free = () => {}; }; r.ondataavailable = z => z.data.size && parts.push(z.data);
    r.onstop = () => { clearInterval(tm); shut(); delete b.dataset.on; b.textContent = 'Record a spoken note'; free = () => {}; if (gone || !me.here()) return; const ext = mp4 ? 'm4a' : 'webm', file = new Blob(parts, {type:mp4 ? 'audio/mp4' : 'audio/webm'}); mine.fresh.push({file, ext, kind:'audio', title:`Spoken note ${mine.files.length + mine.fresh.length + 1}`, url:URL.createObjectURL(file)}); drawFiles(); };
    b.dataset.on = 1; b.textContent = 'Stop (0:00)'; r.start(1000);
  }

  // --- keeping it ---
  async function send(f) {
    const [kind, type] = f.u ? ['video', ''] : TYPE[f.ext], row = {id:crypto.randomUUID(), class_id:x.k.id, title:`${e.title.trim()}: ${f.title}`.slice(0, 120), note:'', kind:f.kind || kind, u:f.u || '', ext:f.u ? '' : f.ext, bytes:f.file?.size || 0};
    x.need(await x.c.from('class_files').insert(row));
    if (f.file) try { x.need(await store().upload(Cloud.thing(row), f.file, {contentType:type && f.kind !== 'audio' ? type : f.ext === 'webm' ? 'audio/webm' : 'audio/mp4'})); x.need(await x.c.rpc('file_ready', {f:row.id})); } catch (z) { await store().remove([Cloud.thing(row)]).catch(() => {}); await x.c.from('class_files').delete().eq('id', row.id).then(() => {}, () => {}); throw z; }
    return {...row, ready:true};
  }
  // who may open a file follows the compositions that show it (a copy shows the same files): every batch of each of them. A file that none shows any more goes
  async function settle(ids) {
    if (!ids.length) return; const rows = x.need(await x.c.from('class_rachna').select('whom,files:d->files').eq('class_id', x.k.id).eq('kind', 'choreo'));
    for (const f of x.need(await x.c.from('class_files').select('id,class_id,ext').in('id', ids)).filter(f => f.class_id === x.k.id)) {
      const by = rows.filter(r => r.files?.includes(f.id)), w = [...new Set(by.flatMap(r => r.whom))];
      if (by.length) x.need(await x.c.rpc('file_share', {f:f.id, whom:(w.includes('') ? [''] : w).map(b => ({c:x.k.id, b}))}));
      else { if (f.ext) x.need(await store().remove([Cloud.thing(f)])); x.need(await x.c.from('class_files').delete().eq('id', f.id)); }
    }
  }
  async function save() {
    if (busy) return; const me = x, b = $('[data-a=save]'), bar = $('progress'), title = e.title.trim(); if (!title) { $('[name=title]').focus(); return x.say('Give it a title.', true); }
    if ($('[name=u]').value.trim()) { addUrl(); if ($('[name=u]').value) return; }
    busy = true; free(); b.disabled = true; b.textContent = 'Saving…'; const key = KEEP(), mine = e;
    const ok = await x.change(async () => {
      const total = mine.fresh.length; if (total) bar.classList.remove('hide');
      while (mine.fresh.length) { bar.value = (total - mine.fresh.length + .5) / total; const f = await send(mine.fresh[0]); mine.files.push(f); mine.fresh.shift(); }
      const steps = T(mine.taal) || mine.s.some(s => Object.keys(s).length) ? [...mine.s] : []; while (steps.length && !Object.keys(steps.at(-1) || {}).length) steps.pop();
      const r = {title, kind:'choreo', taal:mine.taal, bpm:mine.bpm, whom:mine.whom, d:{rows:[], v:1, type:mine.type.trim(), notes:mine.notes.trim(), s:steps.map(s => s || {}), files:mine.files.map(f => f.id)}};
      let z; if (mine.id) z = await x.c.from('class_rachna').update(r).eq('id', mine.id); else { const id = crypto.randomUUID(); z = await x.c.from('class_rachna').insert({...r, id, class_id:x.k.id}); if (!z.error) mine.id = id; } x.need(z);
      await settle([...mine.files.map(f => f.id), ...mine.gone]); mine.gone = []; return z;
    }, mine.whom.length ? 'Saved. Your students see it now.' : 'Saved as a draft. Only teachers see it.'); busy = false;
    if (ok) { try { localStorage.removeItem(key); localStorage.removeItem(KEEP()); } catch {} Cloud.classes(true).catch(() => {}); if (me.here()) location.hash = link(mine.id); } else if (b.isConnected) { bar.classList.add('hide'); b.disabled = false; b.textContent = 'Save'; drawFiles(); }
  }
  async function act(ev) {
    const cell = ev.target.closest('button.c'); if (cell) return go(+cell.dataset.beat, matchMedia('(pointer: fine)').matches);
    const b = ev.target.closest('button'); if (!b || b.dataset.a === 'save') return; const a = b.dataset.a, n = T(e.taal)?.n;
    if (b.dataset.feet) { $('[name=bf]').value = b.dataset.feet; return set('f', b.dataset.feet); }
    if (b.dataset.drop) { e.files = e.files.filter(f => f.id !== b.dataset.drop); e.gone.push(b.dataset.drop); return drawFiles(); }
    if (b.dataset.unfresh) { e.fresh.splice(+b.dataset.unfresh, 1); return drawFiles(); }
    if (a === 'next') go(e.at + 1, matchMedia('(pointer: fine)').matches); if (a === 'prev') go(Math.max(0, e.at - 1), false); if (a === 'shut') go(-1);
    if (a === 'more' || a === 'again' || a === 'less') { const have = Math.max(1, rounds(e.s, n)) * n; while (e.s.length < have) e.s.push({}); if (a === 'more') e.s.push(...Array.from({length:n}, () => ({}))); if (a === 'again') e.s.push(...e.s.slice(-n).map(s => { const c = {...s}; delete c.t; return c; })); if (a === 'less') { if (e.s.slice(-n).some(s => Object.keys(s).length) && !x.twice(b, 'Yes, remove that round')) return; e.s.length = have - n; } e.at = -1; keep(); drawBeats(); }
    if (a === 'url') addUrl(); if (a === 'rec') record(b);
    if (a === 'fresh') { localStorage.removeItem(KEEP()); x.again(); }
    if (a === 'del' && x.twice(b, 'Yes, delete for everyone')) { const ids = [...e.files.map(f => f.id), ...e.gone]; if (await x.change(() => x.c.from('class_rachna').delete().eq('id', e.id), 'Deleted.')) { localStorage.removeItem(KEEP()); await settle(ids).catch(z => console.warn(z)); Cloud.classes(true).catch(() => {}); location.hash = link(); } }
  }
  document.addEventListener('change', ev => { if (ev.target.matches?.('#cm [data-a=files]')) { add([...ev.target.files]); ev.target.value = ''; } });
  return {open};
})();
