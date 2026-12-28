// Checked by AI, #class--<class>--check: the guru writes what must be right for a taal, a nritta, a gesture and so on; a student records or chooses
// a sound or video, and learns point by point what is right and what to correct. The recording is made small here, goes to /api/check
// (functions/api/check.js) and is not kept. The AI only chooses between met, partly, not and not sure; the words are the teacher's own.
// class.js fetches this file when it is needed and hands over what it uses (x). Check.pulse and Check.wav are open to the tests.
window.Check = (() => {
  const CSS = `#ck fieldset{border:0;padding:0;margin:0 0 14px}#ck legend{font-weight:700;padding:0;margin-bottom:4px}#ck .pt{border-top:1px solid var(--line);padding:12px 0 2px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:0 14px;align-items:end}#ck .pts{margin:0 0 14px;padding-left:22px}#ck .pts li{margin:4px 0}#ck .res{list-style:none;margin:14px 0;padding:0;display:grid;gap:10px;max-width:760px}#ck .res li{border-left:6px solid var(--edge);background:var(--card);border-radius:0 14px 14px 0;padding:11px 16px}#ck .res b{display:block}#ck .res .yes{border-color:var(--right)}#ck .res .partly{border-color:var(--read)}#ck .res .no{border-color:var(--wrong)}#ck .res p{margin:4px 0 0;overflow-wrap:anywhere}#ck .res em{font-style:normal;font-weight:700;font-size:15px;color:var(--soft)}
#ck video.see{display:block;max-width:100%;max-height:52vh;border-radius:14px;background:#1d1026;margin:0 0 12px}#ck audio.see{display:block;width:min(420px,100%);margin:0 0 12px}#ck progress{width:100%;height:14px;accent-color:var(--accent)}#ck .hide{display:none!important}#ck input[type=range]{padding:0;border:0}#ck .rec{font:700 34px/1.2 var(--big);margin:0 0 8px}@media(max-width:699px){#ck .pt{grid-template-columns:minmax(0,1fr)}}`;
  const VIDEO = 58, AUDIO = 120, OK = 'kathak-check-ok', clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, wait = ms => new Promise(ok => setTimeout(ok, ms));
  // the kinds of guidance, and what is looked at when the teacher has written nothing: plain points that hold for any school. [what is right, what to say if not]
  const STEADY = ['The beat stays even, without rushing or dragging.', 'Practise it slower, with the tabla, until the beat stays even.'];
  const KIND = {
    taal:['Taal', 'Taals', [STEADY, ['The first beat of each cycle can be told clearly from the others.', 'Give the first beat more weight each time it comes.'], ['Every cycle is complete, with no beat left out.', 'Count the beats aloud, one cycle at a time.']]],
    bols:['Bols, padhant', 'Bols and padhant', [['Each bol is spoken clearly and fully.', 'Say the bols slowly, and open each vowel fully.'], STEADY, ['The voice stays strong to the end.', 'Breathe at the breaks, and keep the last bols as strong as the first.']]],
    feet:['Footwork', 'Footwork', [['Each stroke of the foot sounds clear and separate.', 'Lift the foot a little and set the whole sole down, one stroke at a time.'], ['Both feet sound equally strong.', 'Practise the weaker foot alone, slowly.'], STEADY, ['The upper body stays upright and calm.', 'Keep shoulders and hips still while the feet work.']]],
    nritta:['Nritta piece', 'Nritta', [['The body is upright, with level shoulders.', 'Lengthen the back and let the shoulders drop.'], ['The arms finish each line, with no loose hands.', 'Carry each movement through to the fingertips.'], STEADY, ['The piece ends in a clear, still pose.', 'Hold the last pose until you have counted to four.']]],
    hands:['Hand gesture', 'Hand gestures', [['The fingers hold one clear shape.', 'Compare each finger with the picture in the library, then hold the shape.'], ['The wrists are held with control and do not hang.', 'Lift the wrist and feel the line from the elbow to the fingertips.'], ['The eyes go with the hand.', 'Let your eyes follow the hand.']]],
    say:['Pronunciation', 'Pronunciation', [['Every word can be understood.', 'Say it slowly, word by word.'], ['Long and short vowels sound different.', 'Listen to the recording in the library and hold the long vowels longer.'], ['The words flow without stumbling.', 'Repeat the hard place alone, then the whole line.']]],
    chapter:['Chapter', 'Chapters', [['The speaker keeps to the topic.', 'Read the chapter once more and name its main points first.'], ['The main terms of the topic are named.', 'Name the terms of the chapter and say what each one means.'], ['The words are clear and unhurried.', 'Take your time, and end each sentence before the next.']]],
    face:['Expression', 'Expression', [['The face shows the named feeling clearly.', 'Practise before a mirror until the feeling can be read without words.'], ['Eyes and brows take part, not only the mouth.', 'Begin with the eyes, then let the rest of the face follow.'], ['The expression is held long enough to be seen.', 'Hold it for a slow count of four.']]],
    other:['Something else', 'Other', [['What is done is clear and controlled.', 'Do it more slowly, with full attention.'], STEADY]]};
  const VERDICT = {no:'To correct', partly:'Nearly', yes:'Right', unsure:'Could not tell'}, ORDER = ['no', 'partly', 'yes', 'unsure'];
  const COLS = 'id,student_id,who,kind,name,points,media,secs,fit,marks,beat,at,say,by_name,seen,guide_id';
  let x, stop = () => {}, isOn = null; addEventListener('hashchange', () => stop()); addEventListener('pagehide', () => stop());
  const $ = s => x.box()?.querySelector(s), guru = () => x.k.role !== 'student', put = h => { stop(); stop = () => {}; x.box().innerHTML = `<div id="ck">${h}</div>`; };
  const on = async () => { if (isOn) return true; try { const r = await fetch('api/check'); isOn = r.ok && (await r.json()).on === true; } catch { isOn = false; } return isOn; };
  const home = () => `<p><a href="${x.at('check')}">← All reviews</a></p>`;
  const some = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

  async function open(ctx, id = '') {
    stop(); stop = () => {}; x = ctx; if (!document.querySelector('#ckcss')) { const s = document.createElement('style'); s.id = 'ckcss'; s.textContent = CSS; document.head.append(s); }
    if (/^[0-9a-f-]{36}$/.test(id)) return one(id); const me = x, guides = x.need(await x.c.from('class_guides').select('id,kind,name,u,points,by_name,at').eq('class_id', x.k.id).order('name').limit(200)); if (!me.here()) return;
    if (id.startsWith('new')) return fresh(guides, id.slice(4)); if (guru() && id.startsWith('edit')) return write(guides.find(g => g.id === id.slice(5)));
    return list(guides);
  }

  // --- the first page: for the student what was checked, for the teacher the guidance and what the AI said ---
  const count = c => { const n = c.marks.filter(m => m.v === 'yes').length, w = c.marks.filter(m => m.v === 'no' || m.v === 'partly').length; return c.fit < .5 ? 'Could not be judged' : [n && `${n} right`, w && `${w} to correct`].filter(Boolean).join(', ') || 'Could not tell'; };
  async function list(guides) {
    const me = x, l = x.need(await x.c.from('class_checks').select(COLS).eq('class_id', x.k.id).order('at', {ascending:false}).limit(150)).filter(c => c.marks); const live = await on(); if (!me.here()) return;
    const off = live ? '' : `<p class="box"><b>The AI itself is not switched on yet.</b> ${guru() ? 'You can write your guidance already.' : 'Your teacher is preparing it.'}</p>`;
    const rows = l.map(c => `<li><span><a href="${x.at('check', c.id)}">${x.esc(c.name)}</a><small>${x.esc([guru() ? c.student_id ? x.name(c.student_id) : 'Tried by a teacher' : '', x.date(c.at), count(c)].filter(Boolean).join(', '))}</small></span>${c.say ? `<span class="tag">${guru() ? 'You added a word' : c.seen ? 'With a word from your teacher' : 'New from your teacher'}</span>` : ''}</li>`).join('');
    const pose = guru() || x.k.coach ? `<h2>Held poses and mudras, live</h2><p>${guru() ? 'Show a pose or mudra to the camera once. Students hold it, and are corrected while they stand there.' : 'Hold what your teacher showed, and be corrected while you stand there.'}</p><p><a href="${x.at('coach')}">${guru() ? 'Open poses and mudras' : 'Practise a pose or mudra'}</a></p>` : '';
    if (!guru()) return put(`${off}<p>Record yourself, or choose a sound or video. The AI checks it by your teacher’s guidance and tells you what is right and what to correct.</p>${live ? `<div class="o" style="margin-bottom:20px"><a class="go" href="${x.at('check', 'new')}">Check a recording</a></div>` : ''}${l.length ? `<h2>Checked before</h2><ul class="reg">${rows}</ul>` : ''}${pose}<p class="soft">The AI can be wrong. Your teacher’s word counts. Your teachers see what the AI said, other students do not. The recording itself is not kept.</p>`);
    const kinds = Object.keys(KIND).filter(k => guides.some(g => g.kind === k));
    put(`${off}<p>Students send a recording, and the AI checks it in your place, point by point. It goes by what you write here. Where you wrote nothing, it goes by a few general points.</p><div class="o" style="margin-bottom:20px"><a class="go" href="${x.at('check', 'edit')}">Write guidance</a>${live ? `<a class="go" style="background:none" href="${x.at('check', 'new')}">Try it yourself</a>` : ''}</div>
      <h2>Your guidance</h2>${kinds.length ? kinds.map(k => `<h3>${KIND[k][1]}</h3><ul class="reg" style="margin-bottom:16px">${guides.filter(g => g.kind === k).map(g => `<li><span><a href="${x.at('check', 'edit-' + g.id)}">${x.esc(g.name)}</a><small>${some(g.points.length, 'point')}, ${x.esc(g.by_name)}</small></span>${live ? `<a href="${x.at('check', 'new-' + g.id)}">Try it</a>` : ''}</li>`).join('')}</ul>`).join('') : '<p class="soft">Nothing yet. Begin with the one thing your students practise most.</p>'}
      <h2>What the AI told your students</h2>${l.length ? `<ul class="reg">${rows}</ul>` : '<p class="soft">No checks so far.</p>'}${pose}`);
  }

  // --- the teacher writes what must be right ---
  // names that fit a kind, each with its page on the site
  function names(kind) {
    const g = x.pages(), of = re => g.filter(([n]) => re.test(n)).flatMap(([, l]) => l), lib = () => LIBRARY.flatMap(s => s.chapters.map(c => [`#${s.id}--${c.id}`, c.name]));
    return kind === 'taal' ? of(/^Taals$/) : kind === 'feet' ? of(/^Tatkar/) : kind === 'bols' || kind === 'nritta' ? [...of(/^Padhant/), ...of(/^Taals$/)] : kind === 'hands' ? [...(window.MUDRAS || []).map(m => ['', m.name]), ...lib().filter(c => /hast|mudra|hand/i.test(c[1]))] : /chapter|say|face/.test(kind) ? lib() : [];
  }
  function write(g) {
    const kind = g?.kind || 'taal', line = (p = {}) => `<div class="pt"><label>What must be right<textarea name="p" maxlength="240" rows="2">${x.esc(p.p)}</textarea></label><label>If it is not, tell the student<textarea name="fix" maxlength="300" rows="2">${x.esc(p.fix)}</textarea></label><button type="button" class="text" data-c="less">Remove</button></div>`;
    const general = k => KIND[k][2].map(([p, fix]) => ({p, fix}));
    put(`${home()}<form class="box form" style="max-width:900px"><h2>${g ? 'Change your guidance' : 'Your guidance'}</h2><div class="cols"><label>About<select name="kind">${x.options(Object.entries(KIND).map(([v, k]) => [v, k[0]]), kind)}</select></label><label>Which one?<input name="name" maxlength="100" required list="cknames" autocomplete="off" value="${x.esc(g?.name)}" placeholder="for example Teentaal"></label></div><datalist id="cknames"></datalist>
      <h3>The points</h3><p class="soft">One thing in each, as it can be heard or seen: “Both heels stay on the floor in the pose” works, “dance with feeling” does not. The AI sees two pictures a second, so it misses what is very fast.</p><div id="pts">${(g?.points || general(kind)).map(line).join('')}</div><button type="button" class="text" data-c="more">Add a point</button><div class="o"><button class="go">Save</button>${g ? '<button type="button" data-c="gone">Delete</button>' : ''}</div></form>`);
    const f = $('form'), fill = () => { $('#cknames').innerHTML = names(f.kind.value).map(([, n]) => `<option value="${x.esc(n)}">`).join(''); }; let touched = !!g; fill();
    f.kind.onchange = () => { fill(); if (!touched) $('#pts').innerHTML = general(f.kind.value).map(line).join(''); }; $('#pts').oninput = () => touched = true;
    f.onclick = async e => { const b = e.target.closest('[data-c]'); if (!b) return; const a = b.dataset.c, all = f.querySelectorAll('.pt');
      if (a === 'less') { if (all.length < 2) return x.say('One point has to stay.', true); touched = true; b.closest('.pt').remove(); } if (a === 'more') { if (all.length > 9) return x.say('Ten points are the most.', true); touched = true; $('#pts').insertAdjacentHTML('beforeend', line()); f.querySelector('.pt:last-child textarea').focus(); }
      if (a === 'gone' && x.twice(b, 'Yes, delete') && await x.change(() => x.c.from('class_guides').delete().eq('id', g.id), 'Deleted.')) location.hash = x.at('check'); };
    f.onsubmit = async e => { e.preventDefault(); const me = x, name = f.elements.name.value.trim(), points = [...f.querySelectorAll('.pt')].map(d => ({p:d.querySelector('[name=p]').value.trim(), fix:d.querySelector('[name=fix]').value.trim()})).filter(p => p.p); if (!name) return; if (!points.length) return x.say('Write at least one point.', true);
      const row = {kind:f.kind.value, name, u:(names(f.kind.value).find(([, n]) => n.toLowerCase() === name.toLowerCase()) || [''])[0], points}, b = f.querySelector('.go'); b.disabled = true;
      if (await x.change(() => g ? x.c.from('class_guides').update(row).eq('id', g.id) : x.c.from('class_guides').insert({class_id:x.k.id, ...row}), 'Saved. The AI goes by it from now on.')) { if (me.here()) location.hash = x.at('check'); } else b.disabled = false; };
  }

  // --- a new check: what, then the recording ---
  async function fresh(guides, chosen) {
    const me = x; if (!await on()) { if (me.here()) put(`${home()}<p>The AI is not switched on yet.</p>`); return; } if (!me.here()) return;
    const groups = Object.entries(KIND).map(([v, k]) => [k[1], guides.filter(g => g.kind === v)]).filter(k => k[1].length);
    put(`${home()}<div class="box form"><h2>Check a recording</h2><label>What is it?<select id="what">${groups.map(([n, l]) => `<optgroup label="${n}">${x.options(l.map(g => ['g:' + g.id, g.name]), 'g:' + chosen)}</optgroup>`).join('')}<optgroup label="${groups.length ? 'Something your teacher wrote nothing about' : 'About'}">${x.options(Object.entries(KIND).map(([v, k]) => ['k:' + v, k[0]]))}</optgroup></select></label><label id="wh">Which one?<input id="name" maxlength="100" list="cknames" autocomplete="off"></label><datalist id="cknames"></datalist>
      <h3>What the AI looks at</h3><ul class="pts" id="look"></ul><div class="o"><button class="go" data-c="sound">Record sound</button><button class="go" data-c="film">Record video</button><button data-c="pick">Choose a file</button></div><p class="soft" style="margin:12px 0 0">Sound for bols and pronunciation, up to ${AUDIO / 60} minutes. Video for movement, up to one minute, with your whole body in the picture.</p><input type="file" id="file" accept="audio/*,video/*" class="hide"></div>`);
    const w = $('#what'), n = $('#name'); let job;
    const see = () => { const g = guides.find(g => 'g:' + g.id === w.value), kind = g ? g.kind : w.value.slice(2); $('#wh').classList.toggle('hide', !!g); $('#cknames').innerHTML = g ? '' : names(kind).map(([, n]) => `<option value="${x.esc(n)}">`).join('');
      job = {g, kind, points:g ? g.points : KIND[kind][2].map(([p, fix]) => ({p, fix}))}; $('#look').innerHTML = job.points.map(p => `<li>${x.esc(p.p)}</li>`).join(''); }; w.onchange = see; see();
    const named = () => { if (job.g) { job.name = job.g.name; job.u = job.g.u; return true; } job.name = n.value.trim(); if (!job.name) { n.focus(); x.say('Please say which one it is.', true); return false; } job.u = (names(job.kind).find(([, y]) => y.toLowerCase() === job.name.toLowerCase()) || [''])[0]; return true; };
    const again = () => { fresh(guides, chosen); };
    $('[data-c=sound]').onclick = () => named() && sound(job, again);
    $('[data-c=film]').onclick = async () => { if (!named()) return; try { const F = await x.part('Films', 'video.js?v=3'); if (me.here()) F.film(x, {most:VIDEO, size:[640, 480, 15], bits:6e5, back:again, done:(blob, secs) => look(job, blob, secs, true, again, true)}); } catch (e) { x.say(x.why(e), true); } };
    $('[data-c=pick]').onclick = () => named() && $('#file').click(); $('#file').onchange = e => e.target.files[0] && named() && chosenFile(job, e.target.files[0], again);
  }
  async function sound(job, again) {
    const me = x; let s; try { s = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:true}}); } catch (e) { console.warn(e); return x.say(e.name === 'NotAllowedError' ? 'The microphone is not allowed for this site. Allow it in the settings of your browser.' : 'No microphone found.', true); }
    const free = () => s.getTracks().forEach(t => t.stop()); if (!me.here()) return free(); put(`<div class="box form"><h2>${x.esc(job.name)}</h2><p class="rec" role="timer">0:00</p><div class="o"><button class="go" data-c="end">Stop</button><button data-c="no">Cancel</button></div></div>`);
    const parts = [], r = new MediaRecorder(s), t0 = performance.now(); let gone = false; const tick = setInterval(() => { const n = (performance.now() - t0) / 1000; $('.rec').textContent = `${clock(n)} of ${clock(AUDIO)}`; if (n >= AUDIO) end(); }, 250), end = () => r.state !== 'inactive' && r.stop();
    stop = () => { gone = true; clearInterval(tick); end(); free(); }; r.ondataavailable = e => e.data.size && parts.push(e.data);
    r.onstop = () => { clearInterval(tick); free(); if (gone || !me.here()) return; const secs = (performance.now() - t0) / 1000; if (secs < 2) { x.say('That was too short.', true); return again(); } look(job, new Blob(parts, {type:r.mimeType}), Math.min(AUDIO, secs), false, again); };
    r.start(1000); $('[data-c=end]').onclick = end; $('[data-c=no]').onclick = again;
  }
  async function chosenFile(job, file, again) {
    const me = x, F = await x.part('Films', 'video.js?v=3').catch(e => (x.say(x.why(e), true), null)); if (!F || !me.here()) return; const u = URL.createObjectURL(file), v = document.createElement('video'); v.preload = 'auto'; v.playsInline = true; v.src = u; x.say('Opening it…');
    try { const secs = await Promise.race([F.tools.length(v), wait(15000).then(() => { throw Error('slow'); })]); if (!me.here()) return; if (secs < 2) return x.say('That is too short.', true); look(job, file, secs, v.videoWidth > 0, again); } catch (e) { console.warn(e); x.say('This browser cannot open that file. Try another one, or record it here.', true); } finally { v.removeAttribute('src'); URL.revokeObjectURL(u); }
  }

  // look or listen once more, choose the part, agree, send. small: the recording is already small enough
  function look(job, blob, secs, film, again, small) {
    const most = film ? VIDEO : AUDIO, u = URL.createObjectURL(blob); let agreed = false; try { agreed = localStorage.getItem(OK) === (Cloud.who()?.id || ''); } catch {}
    put(`<form class="box form"><h2>${x.esc(job.name)}</h2>${film ? '<video class="see" controls playsinline></video>' : '<audio class="see" controls></audio>'}${secs > most + 1 ? `<label>It is ${clock(secs)} long. Check ${film ? 'one minute' : 'two minutes'}, beginning at <output id="fr">0:00</output><input type="range" name="from" min="0" max="${Math.floor(secs - most)}" step="1" value="0"></label>` : ''}
      ${agreed ? '' : '<label class="tick"><input type="checkbox" name="ok" required><span>I agree that this recording is sent to the AI of Cloudflare to be checked. It is not kept there or here. For a child, a parent agrees.</span></label>'}<div id="run" class="hide"><p id="runs" role="status"></p><progress max="1" value="0"></progress></div><div class="o"><button class="go">Check it</button><button type="button" data-c="no">Take another one</button></div></form>`);
    const f = $('form'), v = $('.see'), me = x; let halt = null; v.src = u; stop = () => { halt?.(); halt = null; URL.revokeObjectURL(u); }; $('[data-c=no]').onclick = again; if (f.from) f.from.oninput = () => { $('#fr').textContent = clock(f.from.value); v.currentTime = +f.from.value; };
    f.onsubmit = async e => {
      e.preventDefault(); if (!agreed) try { localStorage.setItem(OK, Cloud.who()?.id || ''); } catch {} v.pause(); const from = f.from ? +f.from.value : 0, len = Math.min(most, secs - from), says = t => { if (me.here() && $('#runs')) $('#runs').textContent = t; }, bar = $('progress'); f.querySelectorAll('button,input').forEach(b => b.disabled = b.dataset.c !== 'no'); $('#run').classList.remove('hide'); let id;
      try {
        says('Preparing it…'); const pcm = await hear(blob, from, len).catch(z => { if (!film) throw Error('open'); console.warn(z); return null; }); if (!me.here()) return; let send;
        if (film) { if (small) send = blob; else { says(`Preparing the video. This takes as long as the part itself, ${clock(len)}. Please keep this page open.`); const F = await me.part('Films', 'video.js?v=3'); send = await F.tools.copy(u, len, n => bar.value = n, h => halt = h, {side:640, bits:6e5, fps:15, from}); halt = null; } }
        else send = wav(pcm, 16000);
        if (!me.here()) return; if (send.size > 10e6) throw Error('size'); bar.removeAttribute('value'); says('The AI is checking it…');
        const t = TAALS.find(t => t.id === (job.u.match(/^taal\.html#([a-z-]+?)(--|$)/) || [])[1]), fact = t ? `${t.name} is a cycle of ${t.theka.replace(/\|/g, ' ').trim().split(/\s+/).length} beats. Its basic bols are: ${t.theka}` : '';
        id = me.need(await me.c.rpc('check_begin', {c:me.k.id, g:job.g?.id || null, what:job.kind, title:job.name, pts:job.points, fact, med:film ? 'video' : 'audio', len:Math.max(1, Math.floor(len))}));
        const body = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.replace(/^data:([^;,]+)[^,]*,/, 'data:$1;base64,')); r.onerror = no; r.readAsDataURL(send); }), {data:{session}} = await me.c.auth.getSession();
        const r = await fetch('api/check?k=' + id, {method:'POST', headers:{authorization:'Bearer ' + session.access_token, 'content-type':'text/plain'}, body}); if (!r.ok) { const z = await r.json().catch(() => ({})); console.warn(r.status, z); throw Error(z.error || 'ai'); }
        const beat = pcm && pulse(pcm, 16000); if (beat) await me.c.rpc('check_beat', {k:id, words:beat}); if (me.here()) location.hash = me.at('check', id);
      } catch (z) {
        if (z.message === 'left' || !me.here()) return; console.warn(z); f.querySelectorAll('button,input').forEach(b => b.disabled = false); $('#run').classList.add('hide'); bar.value = 0;
        x.say({open:'This browser cannot open that sound. Try another file, or record it here.', prepare:'This video could not be prepared here. Record it on this page instead.', size:'This recording is too large. Please take a shorter one.', rests:'The AI has done enough for today. It goes on tomorrow.', ai:'The AI could not check this one. Please try again, or send it to your teacher.', save:'The answer got lost on the way. Please try again.', off:'The AI is not switched on yet.', who:'That took too long. Please press Check it again.'}[z.message] || x.why(z), true);
      }
    };
  }

  // --- the sound, one voice at 16,000 numbers a second ---
  async function hear(blob, from, len) {
    const a = new (window.AudioContext || window.webkitAudioContext)(); let b; try { b = await a.decodeAudioData(await blob.arrayBuffer()); } finally { a.close().catch(() => {}); }
    len = Math.min(len, b.duration - from); const o = new OfflineAudioContext(1, Math.max(1, Math.floor(len * 16000)), 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start(0, from, len); return (await o.startRendering()).getChannelData(0);
  }
  function wav(d, rate) {
    const v = new DataView(new ArrayBuffer(44 + d.length * 2)), s = (at, t) => [...t].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0))); let top = .05; for (const n of d) top = Math.max(top, Math.abs(n)); const g = Math.min(8, .9 / top);
    s(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, d.length * 2, true);
    d.forEach((n, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, n * g)) * 32767, true)); return new Blob([v], {type:'audio/wav'});
  }
  // did the beat stay even? Finds the distance at which the strokes repeat, then follows it through the recording. Says nothing when it is not sure
  function pulse(d, rate) {
    const F = 100, hop = rate / F | 0, n = d.length / hop | 0; if (n < 16 * F) return ''; const e = new Float32Array(n), o = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let j = i * hop; j < (i + 1) * hop; j++) s += d[j] * d[j]; e[i] = Math.log10(1e-7 + s / hop); } if (e.reduce((a, b) => Math.max(a, b)) < -5) return ''; for (let i = 2; i < n; i++) o[i] = Math.max(0, e[i] - Math.max(e[i - 1], e[i - 2])); for (let i = 1; i < n - 1; i++) e[i] = o[i - 1] * .6 + o[i] + o[i + 1] * .6; const m = e.reduce((a, b) => a + b, 0) / n; for (let i = 0; i < n; i++) e[i] -= m;
    const like = (a, b, k) => { let s = 0, p = 0, q = 0; for (let i = a; i + k < b; i++) { s += e[i] * e[i + k]; p += e[i] * e[i]; q += e[i + k] * e[i + k]; } return s / (Math.sqrt(p * q) || 1); };
    const best = (a, b, lo, hi) => { let k = 0, v = -1; for (let i = lo; i <= hi; i++) { const s = like(a, b, i); if (s > v) { v = s; k = i; } } if (k > lo && k < hi) { const l = like(a, b, k - 1), r = like(a, b, k + 1), z = l - 2 * v + r; if (z < 0) k += (l - r) / (2 * z); } return {k, v}; };
    const w = 10 * F, mid = best((n - w) >> 1, (n + w) >> 1, 25, 150); if (mid.v < .3) return ''; const l = []; for (let a = 0; a + w <= n; a += 2 * F) { const q = best(a, a + w, Math.floor(mid.k * .8), Math.ceil(mid.k * 1.25)); if (q.v > .25) l.push([a, q.k]); } if (l.length < 4 || l.length < .7 * ((n - w) / (2 * F) + 1)) return '';
    // a straight line through the distances: how much they changed from the first window to the last
    const xs = l.reduce((s, q) => s + q[0], 0) / l.length, ys = l.reduce((s, q) => s + q[1], 0) / l.length, b = l.reduce((s, q) => s + (q[0] - xs) * (q[1] - ys), 0) / l.reduce((s, q) => s + (q[0] - xs) ** 2, 0), from = ys + b * (l[0][0] - xs), to = ys + b * (l.at(-1)[0] - xs), c = Math.round(100 * (from / to - 1)), off = Math.max(...l.map(q => Math.abs(q[1] - ys - b * (q[0] - xs)))) / ys;
    if (off > .08 || Math.abs(c) > 25) return ''; return Math.abs(c) < 4 ? 'The beat stayed even from beginning to end.' : `The beat got about ${Math.abs(c)}% ${c > 0 ? 'faster' : 'slower'} on the way.`;
  }

  // --- the answer ---
  async function one(id) {
    const me = x, c = x.need(await x.c.from('class_checks').select(COLS).eq('id', id).maybeSingle()); if (!me.here()) return; if (!c?.marks) return location.replace(x.at('check'));
    const l = c.points.map((p, i) => ({...p, v:c.marks[i].v})).sort((a, b) => ORDER.indexOf(a.v) - ORDER.indexOf(b.v)), bad = c.fit < .5, wrong = l.filter(p => p.v === 'no' || p.v === 'partly').length, right = l.filter(p => p.v === 'yes').length, t = guru();
    const sum = bad ? `The AI could not make out ${x.esc(c.name)} in this recording. Try again with more light, a plain wall behind you, or closer to the microphone.` : wrong ? `${right ? `${some(right, 'point')} right, ` : ''}${wrong} to correct.` : right ? right === l.length ? 'Everything the AI looked at was right.' : `${some(right, 'point')} right. The rest it could not tell.` : 'The AI could not tell from this recording.';
    put(`${home()}<h2>${x.esc(c.name)}</h2><p class="soft">${x.esc([KIND[c.kind]?.[0], t ? c.student_id ? x.name(c.student_id) : 'tried by a teacher' : '', x.date(c.at), (c.media === 'video' ? 'video' : 'sound') + ' of ' + clock(c.secs)].filter(Boolean).join(', '))}</p>${c.say && !t ? `<div class="box form"><h3>${x.esc(c.by_name)} says</h3><p style="white-space:pre-line;overflow-wrap:anywhere;margin:6px 0 0">${x.esc(c.say)}</p></div>` : ''}<p><b>${sum}</b></p>
      ${bad ? '' : `<ul class="res">${l.map(p => `<li class="${p.v}"><em>${VERDICT[p.v]}</em><b>${x.esc(p.p)}</b>${p.v === 'no' || p.v === 'partly' ? `<p>${x.esc(p.fix || 'Look at this point again.')}</p>` : ''}</li>`).join('')}</ul>`}${c.beat ? `<p>Measured on ${t ? 'the' : 'your'} device: ${x.esc(c.beat[0].toLowerCase() + c.beat.slice(1))}</p>` : ''}
      <p class="soft">The points are ${c.guide_id ? t ? 'from your guidance' : 'your teacher’s' : 'general ones, because there was no guidance for this'}. The AI can be wrong, and a teacher’s word counts.</p>
      ${t ? c.student_id ? `<form class="box form"><h3>Your own word on it</h3><label>If the AI was wrong, or you want to add something<textarea name="say" maxlength="2000">${x.esc(c.say)}</textarea></label><div class="o"><button class="go">Send to the student</button></div></form>` : `<div class="o">${c.guide_id ? `<a class="go" href="${x.at('check', 'edit-' + c.guide_id)}">Change the guidance</a>` : ''}<a class="go" style="background:none" href="${x.at('check', 'new' + (c.guide_id ? '-' + c.guide_id : ''))}">Try again</a></div>` : `<div class="o"><a class="go" href="${x.at('check', 'new' + (c.guide_id ? '-' + c.guide_id : ''))}">Check it again</a>${'videos' in x.k ? `<a class="go" style="background:none" href="${x.at('videos', 'new')}">Send a video to your teacher</a>` : ''}</div>`}<div class="o"><button class="text" data-c="gone">Delete this</button></div>`);
    $('[data-c=gone]').onclick = async e => { if (x.twice(e.target, 'Yes, delete') && await x.change(() => x.c.from('class_checks').delete().eq('id', c.id), 'Deleted.')) location.hash = x.at('check'); };
    const f = $('form'); if (f) f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('.go'); b.disabled = true; await x.change(() => x.c.rpc('check_say', {k:c.id, words:f.say.value}), 'Sent. The student sees it now.'); b.disabled = false; };
    if (!t && c.say && !c.seen) x.c.rpc('check_seen', {k:c.id}).then(() => Cloud.classes(true)).catch(() => {});
  }
  return {open, pulse, wav, KIND};
})();
