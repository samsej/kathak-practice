// AI review, #class--<class>--check: the guru writes what must be right for a taal, a nritta, a gesture and so on, and chooses how it is checked; a
// student records or chooses a sound or video, and learns point by point what is right and what to correct. The recording never leaves the device:
// hear.js compares the bols with the master piece, measure.js looks at the beat, the body and the poses. What no device can judge is for the teacher.
// class.js fetches this file when it is needed and hands over what it uses (x).
window.Check = (() => {
  const CSS = `#ck fieldset{border:0;padding:0;margin:0 0 14px}#ck legend{font-weight:700;padding:0;margin-bottom:4px}#ck .pt{border-top:1px solid var(--line);padding:12px 0 2px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1.2fr) minmax(0,1fr) auto;gap:0 14px;align-items:start}#ck .pt .text{align-self:center}#ck .res .you{border-color:var(--accent)}#ck .pts{margin:0 0 14px;padding-left:22px}#ck .pts li{margin:4px 0}#ck .res{list-style:none;margin:14px 0;padding:0;display:grid;gap:10px;max-width:760px}#ck .res li{border-left:6px solid var(--edge);background:var(--card);border-radius:0 14px 14px 0;padding:11px 16px}#ck .res b{display:block}#ck .res .yes{border-color:var(--right)}#ck .res .partly{border-color:var(--read)}#ck .res .no{border-color:var(--wrong)}#ck .res p{margin:4px 0 0;overflow-wrap:anywhere}#ck .res em{font-style:normal;font-weight:700;font-size:15px;color:var(--soft)}
#ck video.see{display:block;max-width:100%;max-height:52vh;border-radius:14px;background:#1d1026;margin:0 0 12px}#ck audio.see{display:block;width:min(420px,100%);margin:0 0 12px}#ck progress{width:100%;height:14px;accent-color:var(--accent)}#ck .hide{display:none!important}#ck input[type=range]{padding:0;border:0}#ck .rec{font:700 34px/1.2 var(--big);margin:0 0 8px}#ck .part{max-width:900px}#ck .part ol,#ck .part ul{padding-left:22px;margin-top:0}#ck .part li{margin:7px 0;max-width:72ch}#ck .part{padding-bottom:14px}#ck .part:not([open]){padding-bottom:0}#ck .part h3{margin-top:14px;margin-bottom:2px}@media(max-width:699px){#ck .pt{grid-template-columns:minmax(0,1fr)}}`;
  const MOST = 120, clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, wait = ms => new Promise(ok => setTimeout(ok, ms));
  // the kinds of guidance, and what is looked at when the teacher has written nothing: plain points that hold for any school. [what is right, what to say if not, the test of measure.js]
  const STEADY = ['The beat stays even, without rushing or dragging.', 'Practise it slower, with the tabla, until the beat stays even.', 'steady'];
  const KIND = {
    taal:['Taal', 'Taals', [STEADY, ['The first beat of each cycle can be told clearly from the others.', 'Give the first beat more weight each time it comes.'], ['The right bols are said.', 'Say it with the page of this taal open, one vibhag at a time.', 'bols'], ['Every cycle is complete, with no beat left out.', 'Count the beats aloud, one cycle at a time.', 'whole']]],
    bols:['Bols, padhant', 'Bols and padhant', [['The right bols are said, in the right order.', 'Say the bols slowly, and open each vowel fully.', 'bols'], ['Each bol falls on its beat.', 'Clap the beats and say it slower, until each bol lands with its beat.', 'timing'], ['No bol is left out.', 'Learn the place where it breaks off by itself, then join it to the rest.', 'whole'], ['The voice stays strong to the end.', 'Breathe at the breaks, and keep the last bols as strong as the first.', 'strong']]],
    feet:['Footwork', 'Footwork', [['Each stroke of the foot sounds clear and separate.', 'Lift the foot a little and set the whole sole down, one stroke at a time.'], ['Both feet sound equally strong.', 'Practise the weaker foot alone, slowly.'], STEADY, ['The upper body stays upright and calm.', 'Keep shoulders and hips still while the feet work.', 'still']]],
    nritta:['Nritta piece', 'Nritta', [['The body is upright.', 'Lengthen the back, as if a thread pulled the top of your head up.', 'upright'], ['The shoulders are level.', 'Let both shoulders drop, and look in a mirror whether one is higher.', 'shoulders'], ['The arms finish each line, with no loose hands.', 'Carry each movement through to the fingertips.'], STEADY, ['The piece ends in a clear, still pose.', 'Hold the last pose until you have counted to four.', 'end']]],
    hands:['Hand gesture', 'Hand gestures', [['The fingers hold one clear shape.', 'Compare each finger with the picture in the library, then hold the shape.'], ['The wrists are held with control and do not hang.', 'Lift the wrist and feel the line from the elbow to the fingertips.'], ['The eyes go with the hand.', 'Let your eyes follow the hand.']]],
    say:['Pronunciation', 'Pronunciation', [['Every word can be understood.', 'Say it slowly, word by word.'], ['Long and short vowels sound different.', 'Listen to the recording in the library and hold the long vowels longer.'], ['The words flow without stumbling.', 'Repeat the hard place alone, then the whole line.']]],
    chapter:['Chapter', 'Chapters', [['The speaker keeps to the topic.', 'Read the chapter once more and name its main points first.'], ['The main terms of the topic are named.', 'Name the terms of the chapter and say what each one means.'], ['The words are clear and unhurried.', 'Take your time, and end each sentence before the next.']]],
    face:['Expression', 'Expression', [['The face shows the named feeling clearly.', 'Practise before a mirror until the feeling can be read without words.'], ['Eyes and brows take part, not only the mouth.', 'Begin with the eyes, then let the rest of the face follow.'], ['The expression is held long enough to be seen.', 'Hold it for a slow count of four.']]],
    other:['Something else', 'Other', [['What is done is clear and controlled.', 'Do it more slowly, with full attention.'], STEADY]]};
  const VERDICT = {no:'To correct', partly:'Nearly', yes:'Right', unsure:'Could not tell'}, ORDER = ['no', 'partly', 'yes', 'unsure', 'you'];
  const COLS = 'id,student_id,who,kind,name,points,media,secs,marks,at,say,by_name,seen,guide_id';
  let x, stop = () => {}; addEventListener('hashchange', () => stop()); addEventListener('pagehide', () => stop());
  const $ = s => x.box()?.querySelector(s), guru = () => x.k.role !== 'student', put = h => { stop(); stop = () => {}; x.box().innerHTML = `<div id="ck">${h}</div>`; };
  const home = () => `<p><a href="${x.at('check')}">← All reviews</a></p>`;
  // the file that measures, fetched when it is needed
  const tools = () => x.part('Measure', 'measure.js?v=2');
  const general = k => KIND[k][2].map(([p, fix, test]) => ({p, fix, ...(test && {test})}));
  const some = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

  // --- help: what to enter and what to expect ---
  const ROUNDS = 'Recite the theka two or three times round, without stopping between the rounds. Once is too short to be recognised.';
  const means = () => `<h3>What the answers mean</h3><ul><li><b>Right:</b> the device found nothing to correct.</li><li><b>Nearly</b> or <b>To correct:</b> it says what it noticed, and what to practise.</li><li><b>Could not tell:</b> it was too soft, too short, or not recognised.</li><li><b>${guru() ? 'For you to judge' : 'For your teacher'}:</b> no device can judge this point.</li></ul><p>It can be wrong. Bols that sound alike, such as Dha and Ta, are often mixed up without being noticed.</p>`;
  const help = open => `<details class="part"${open ? ' open' : ''}><summary>How it works</summary>${guru() ? `<p>You write what must be right. The device listens to a recording, or looks at a video, and answers each point.</p><h3>What to enter</h3><ol><li>Press <b>Write guidance</b>. Under “About” choose Taal, and under “Which one?” type Teentaal.</li><li>Some points are filled in already. Keep them, change them or add your own. For each, choose what the device checks, or judge it yourself.</li><li>Press <b>Save</b>, then <b>Try it</b> beside its name, and record yourself without tabla or music.</li><li>${ROUNDS}</li></ol><p>Students do the same with “Check a recording”. You see their results, but never the recording. Where you wrote nothing, a few general points are used.</p>`
    : `<ol><li>Press <b>Check a recording</b> and choose what it is.</li><li>Record sound for bols, or video for movement, in a quiet room and without tabla or music.</li><li>For a taal: ${ROUNDS[0].toLowerCase() + ROUNDS.slice(1)}</li><li>Listen to it once more, then press <b>Check it</b>.</li></ol>`}${means()}</details>`;
  // a ready-made recording: the theka of Teentaal three times round in the voice of the site, with four beats left out on purpose. It is checked like any other
  async function example() {
    const me = x; put(`${home()}<p role="status">Preparing the example…</p>`); try { await Promise.all([x.part('Vani', 'vani.js?v=3'), x.part('Awaaz', 'awaaz.js?v=1')]);
      const taal = TAALS.find(t => t.id === 'teentaal'), one = Vani.single(Vani.theka(taal)), ev = [0, 1, 2].flatMap(r => one.map(b => ({...b, t:b.t + r * taal.n}))), y = Awaaz.speak(await Awaaz.home(), ev, 80, 3 * taal.n), at = b => Math.round((1.1 + b * .75 - .08) * Awaaz.RATE); if (!me.here()) return; y.fill(0, at(20), at(24));
      const job = {g:null, kind:'taal', points:general('taal'), name:'Teentaal, example', u:'taal.html#teentaal'}; look(job, Awaaz.wav(y), y.length / Awaaz.RATE, false, () => { location.hash = x.at('check'); });
      $('form h2').insertAdjacentHTML('afterend', '<p>This is a ready-made recording: the theka of Teentaal, three times round. In the second round, beats 5 to 8 are left out on purpose. Listen to it, then press “Check it” and see whether the device finds the gap.</p>'); $('[data-c=no]').textContent = 'Back'; $('.soft').textContent = 'It is checked on this device. Only teachers see the result, and you can delete it afterwards.';
    } catch (e) { console.warn(e); if (me.here()) put(`${home()}<p>The example could not be loaded. Please check the internet and try again.</p>`); }
  }

  async function open(ctx, id = '') {
    stop(); stop = () => {}; x = ctx; if (!document.querySelector('#ckcss')) { const s = document.createElement('style'); s.id = 'ckcss'; s.textContent = CSS; document.head.append(s); }
    if (/^[0-9a-f-]{36}$/.test(id)) return one(id); if (guru() && id === 'example') return example(); const me = x, guides = x.need(await x.c.from('class_guides').select('id,kind,name,u,points,by_name,at').eq('class_id', x.k.id).order('name').limit(200)); if (!me.here()) return;
    if (id.startsWith('new')) return fresh(guides, id.slice(4)); if (guru() && id.startsWith('edit')) return write(guides.find(g => g.id === id.slice(5)));
    return list(guides);
  }

  // --- the first page: for the student what was checked, for the teacher the guidance and what the AI said ---
  const own = c => c.points.filter(p => !p.test).length, count = c => { const n = c.marks.filter(m => m.v === 'yes').length, w = c.marks.filter(m => m.v === 'no' || m.v === 'partly').length; return [n && `${n} right`, w && `${w} to correct`].filter(Boolean).join(', ') || (own(c) === c.points.length ? 'For the teacher' : 'Could not tell'); };
  async function list(guides) {
    const me = x, l = x.need(await x.c.from('class_checks').select(COLS).eq('class_id', x.k.id).order('at', {ascending:false}).limit(150)); if (!me.here()) return;
    const rows = l.map(c => `<li><span><a href="${x.at('check', c.id)}">${x.esc(c.name)}</a><small>${x.esc([guru() ? c.student_id ? x.name(c.student_id) : 'Tried by a teacher' : '', x.date(c.at), count(c)].filter(Boolean).join(', '))}</small></span>${c.say ? `<span class="tag">${guru() ? 'You added a word' : c.seen ? 'With a word from your teacher' : 'New from your teacher'}</span>` : ''}</li>`).join('');
    const pose = guru() || x.k.coach ? `<h2>Held poses and mudras, live</h2><p>${guru() ? 'Show a pose or mudra to the camera once. Students hold it, and are corrected while they stand there.' : 'Hold what your teacher showed, and be corrected while you stand there.'}</p><p><a href="${x.at('coach')}">${guru() ? 'Open poses and mudras' : 'Practise a pose or mudra'}</a></p>` : '';
    if (!guru()) return put(`<p>Record yourself, or choose a sound or video. Your device checks it by your teacher’s guidance and tells you what is right and what to correct. The recording stays on this device.</p><div class="o" style="margin-bottom:20px"><a class="go" href="${x.at('check', 'new')}">Check a recording</a></div>${help(!l.length)}${l.length ? `<h2>Checked before</h2><ul class="reg">${rows}</ul>` : ''}${pose}<p class="soft">The AI can be wrong. Your teacher’s word counts. Your teachers see these results, but never the recording. Other students see nothing.</p>`);
    const kinds = Object.keys(KIND).filter(k => guides.some(g => g.kind === k));
    put(`<p>Students record themselves, and the AI on their own device checks it point by point. It goes by what you write here. Where you wrote nothing, it goes by a few general points. You see the results, but the recording never leaves their device.</p><div class="o" style="margin-bottom:20px"><a class="go" href="${x.at('check', 'edit')}">Write guidance</a><a class="go" style="background:none" href="${x.at('check', 'new')}">Try it yourself</a><a class="go" style="background:none" href="${x.at('check', 'example')}">See an example</a></div>${help(!guides.length && !l.length)}
      <h2>Your guidance</h2>${kinds.length ? kinds.map(k => `<h3>${KIND[k][1]}</h3><ul class="reg" style="margin-bottom:16px">${guides.filter(g => g.kind === k).map(g => `<li><span><a href="${x.at('check', 'edit-' + g.id)}">${x.esc(g.name)}</a><small>${some(g.points.length, 'point')}${g.points.some(p => !p.test) ? `, ${g.points.filter(p => !p.test).length} for you to judge` : ''}, ${x.esc(g.by_name)}</small></span><a href="${x.at('check', 'new-' + g.id)}">Try it</a></li>`).join('')}</ul>`).join('') : '<p class="soft">Nothing yet. Begin with the one thing your students practise most.</p>'}
      <h2>What the AI told your students</h2>${l.length ? `<ul class="reg">${rows}</ul>` : '<p class="soft">No checks so far.</p>'}${pose}`);
  }

  // --- the teacher writes what must be right ---
  // names that fit a kind, each with its page on the site
  function names(kind) {
    const g = x.pages(), of = re => g.filter(([n]) => re.test(n)).flatMap(([, l]) => l), lib = () => LIBRARY.flatMap(s => s.chapters.map(c => [`#${s.id}--${c.id}`, c.name]));
    return kind === 'taal' ? of(/^Taals$/) : kind === 'feet' ? of(/^Tatkar/) : kind === 'bols' || kind === 'nritta' ? [...of(/^Padhant/), ...of(/^Taals$/)] : kind === 'hands' ? [...(window.MUDRAS || []).map(m => ['', m.name]), ...lib().filter(c => /hast|mudra|hand/i.test(c[1]))] : /chapter|say|face/.test(kind) ? lib() : [];
  }
  async function write(g) {
    const me = x, M = await tools(), poses = x.need(await x.c.from('class_poses').select('id,kind,name').eq('class_id', x.k.id).order('at')); if (!me.here()) return;
    const ways = Object.entries(M.TESTS), group = (n, l) => l.length ? [[n, l]] : [], sets = [...group('By the sound', ways.filter(([, t]) => t[1] === 'sound').map(([v, t]) => [v, t[0]])), ...group('By the picture', ways.filter(([, t]) => t[1] === 'body').map(([v, t]) => [v, t[0]])), ...group('Like what you showed', poses.map(p => [`${p.kind}:${p.id}`, p.name]))];
    const how = (p = {}) => { const v = p.ref ? `${p.test}:${p.ref}` : p.test || ''; return `<option value="">I judge this myself</option>${sets.map(([n, l]) => `<optgroup label="${n}">${x.options(l, v)}</optgroup>`).join('')}`; };
    const kind = g?.kind || 'taal', line = (p = {}) => `<div class="pt"><label>What must be right<textarea name="p" maxlength="240" rows="2">${x.esc(p.p)}</textarea></label><label>If it is not, tell the student<textarea name="fix" maxlength="300" rows="2">${x.esc(p.fix)}</textarea></label><label>The device checks<select name="how"${g && p.p ? ' data-own="1"' : ''}>${how(p)}</select></label><button type="button" class="text" data-c="less">Remove</button></div>`;
    put(`${home()}<form class="box form" style="max-width:900px"><h2>${g ? 'Change your guidance' : 'Your guidance'}</h2><div class="cols"><label>About<select name="kind">${x.options(Object.entries(KIND).map(([v, k]) => [v, k[0]]), kind)}</select></label><label>Which one?<input name="name" maxlength="100" required list="cknames" autocomplete="off" value="${x.esc(g?.name)}" placeholder="for example Teentaal"></label></div><datalist id="cknames"></datalist>
      <h3>The points</h3><p class="soft">One thing in each. For every point, choose what the device should check. It can follow the bols, the beat, the posture and poses you have shown it. Leave the finer things, such as expression, to yourself: the student then sees that you look at them.</p><div id="pts">${(g?.points || general(kind)).map(line).join('')}</div><button type="button" class="text" data-c="more">Add a point</button><div class="o"><button class="go">Save</button>${g ? '<button type="button" data-c="gone">Delete</button>' : ''}</div></form>`);
    const f = $('form'), fill = () => { $('#cknames').innerHTML = names(f.kind.value).map(([, n]) => `<option value="${x.esc(n)}">`).join(''); }; let touched = !!g; fill();
    // until the teacher has chosen a test, the words suggest one
    $('#pts').addEventListener('change', e => { const d = e.target.closest('.pt'), w = d?.querySelector('[name=how]'); if (e.target === w) w.dataset.own = 1; else if (e.target.name === 'p' && !w.dataset.own) w.value = M.guess(e.target.value); });
    f.kind.onchange = () => { fill(); if (!touched) $('#pts').innerHTML = general(f.kind.value).map(line).join(''); }; $('#pts').oninput = () => touched = true;
    f.onclick = async e => { const b = e.target.closest('[data-c]'); if (!b) return; const a = b.dataset.c, all = f.querySelectorAll('.pt');
      if (a === 'less') { if (all.length < 2) return x.say('One point has to stay.', true); touched = true; b.closest('.pt').remove(); } if (a === 'more') { if (all.length > 9) return x.say('Ten points are the most.', true); touched = true; $('#pts').insertAdjacentHTML('beforeend', line()); f.querySelector('.pt:last-child textarea').focus(); }
      if (a === 'gone' && x.twice(b, 'Yes, delete') && await x.change(() => x.c.from('class_guides').delete().eq('id', g.id), 'Deleted.')) location.hash = x.at('check'); };
    f.onsubmit = async e => { e.preventDefault(); const me = x, name = f.elements.name.value.trim(), points = [...f.querySelectorAll('.pt')].map(d => ({p:d.querySelector('[name=p]').value.trim(), fix:d.querySelector('[name=fix]').value.trim(), ...(([test, ref]) => test && {test, ...(ref && {ref})})(d.querySelector('[name=how]').value.split(':'))})).filter(p => p.p); if (!name) return; if (!points.length) return x.say('Write at least one point.', true);
      const row = {kind:f.kind.value, name, u:(names(f.kind.value).find(([, n]) => n.toLowerCase() === name.toLowerCase()) || [''])[0], points}, b = f.querySelector('.go'); b.disabled = true;
      if (await x.change(() => g ? x.c.from('class_guides').update(row).eq('id', g.id) : x.c.from('class_guides').insert({class_id:x.k.id, ...row}), 'Saved. The reviews go by it from now on.')) { if (me.here()) location.hash = x.at('check'); } else b.disabled = false; };
  }

  // --- a new check: what, then the recording ---
  async function fresh(guides, chosen) {
    const me = x, M = await tools(); if (!me.here()) return;
    const groups = Object.entries(KIND).map(([v, k]) => [k[1], guides.filter(g => g.kind === v)]).filter(k => k[1].length);
    put(`${home()}<div class="box form"><h2>Check a recording</h2><label>What is it?<select id="what">${groups.map(([n, l]) => `<optgroup label="${n}">${x.options(l.map(g => ['g:' + g.id, g.name]), 'g:' + chosen)}</optgroup>`).join('')}<optgroup label="${groups.length ? 'Something your teacher wrote nothing about' : 'About'}">${x.options(Object.entries(KIND).map(([v, k]) => ['k:' + v, k[0]]))}</optgroup></select></label><label id="wh">Which one?<input id="name" maxlength="100" list="cknames" autocomplete="off"></label><datalist id="cknames"></datalist>
      <h3>What is looked at</h3><ul class="pts" id="look"></ul><p id="rounds" class="hide">${ROUNDS}</p><div class="o"><button class="go" data-c="sound">Record sound</button><button class="go" data-c="film">Record video</button><button data-c="pick">Choose a file</button></div><p class="soft" style="margin:12px 0 0">Sound for bols, video for movement, up to ${MOST / 60} minutes. For a video, stand so that head to feet are in the picture, facing the camera. The recording stays on this device.</p><input type="file" id="file" accept="audio/*,video/*" class="hide"></div>`);
    const w = $('#what'), n = $('#name'); let job;
    const see = () => { const g = guides.find(g => 'g:' + g.id === w.value), kind = g ? g.kind : w.value.slice(2); $('#wh').classList.toggle('hide', !!g); $('#cknames').innerHTML = g ? '' : names(kind).map(([, n]) => `<option value="${x.esc(n)}">`).join('');
      job = {g, kind, points:g ? g.points : general(kind)}; $('#rounds').classList.toggle('hide', kind !== 'taal'); $('#look').innerHTML = job.points.map(p => `<li>${x.esc(p.p)}${p.test ? M.TESTS[p.test]?.[1] === 'sound' ? '' : ' <small class="soft">Needs a video.</small>' : ' <small class="soft">Your teacher looks at this.</small>'}</li>`).join(''); }; w.onchange = see; see();
    const named = () => { if (job.g) { job.name = job.g.name; job.u = job.g.u; return true; } job.name = n.value.trim(); if (!job.name) { n.focus(); x.say('Please say which one it is.', true); return false; } job.u = (names(job.kind).find(([, y]) => y.toLowerCase() === job.name.toLowerCase()) || [''])[0]; return true; };
    const again = () => { fresh(guides, chosen); };
    $('[data-c=sound]').onclick = () => named() && sound(job, again);
    $('[data-c=film]').onclick = async () => { if (!named()) return; try { const F = await x.part('Films', 'video.js?v=3'); if (me.here()) F.film(x, {most:MOST, size:[1280, 720, 30], bits:25e5, back:again, done:(blob, secs) => look(job, blob, secs, true, again)}); } catch (e) { x.say(x.why(e), true); } };
    $('[data-c=pick]').onclick = () => named() && $('#file').click(); $('#file').onchange = e => e.target.files[0] && named() && chosenFile(job, e.target.files[0], again);
  }
  async function sound(job, again) {
    const me = x; let s; try { s = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}}); } catch (e) { console.warn(e); return x.say(e.name === 'NotAllowedError' ? 'The microphone is not allowed for this site. Allow it in the settings of your browser.' : 'No microphone found.', true); }
    const free = () => s.getTracks().forEach(t => t.stop()); if (!me.here()) return free(); put(`<div class="box form"><h2>${x.esc(job.name)}</h2><p class="rec" role="timer">0:00</p><div class="o"><button class="go" data-c="end">Stop</button><button data-c="no">Cancel</button></div></div>`);
    const parts = [], r = new MediaRecorder(s), t0 = performance.now(); let gone = false; const tick = setInterval(() => { const n = (performance.now() - t0) / 1000; $('.rec').textContent = `${clock(n)} of ${clock(MOST)}`; if (n >= MOST) end(); }, 250), end = () => r.state !== 'inactive' && r.stop();
    stop = () => { gone = true; clearInterval(tick); end(); free(); }; r.ondataavailable = e => e.data.size && parts.push(e.data);
    r.onstop = () => { clearInterval(tick); free(); if (gone || !me.here()) return; const secs = (performance.now() - t0) / 1000; if (secs < 2) { x.say('That was too short.', true); return again(); } look(job, new Blob(parts, {type:r.mimeType}), Math.min(MOST, secs), false, again); };
    r.start(1000); $('[data-c=end]').onclick = end; $('[data-c=no]').onclick = again;
  }
  async function chosenFile(job, file, again) {
    const me = x, F = await x.part('Films', 'video.js?v=3').catch(e => (x.say(x.why(e), true), null)); if (!F || !me.here()) return; const u = URL.createObjectURL(file), v = document.createElement('video'); v.preload = 'auto'; v.playsInline = true; v.src = u; x.say('Opening it…');
    try { const secs = await Promise.race([F.tools.length(v), wait(15000).then(() => { throw Error('slow'); })]); if (!me.here()) return; if (secs < 2) return x.say('That is too short.', true); look(job, file, secs, v.videoWidth > 0, again); } catch (e) { console.warn(e); x.say('This browser cannot open that file. Try another one, or record it here.', true); } finally { v.removeAttribute('src'); URL.revokeObjectURL(u); }
  }

  // look or listen once more, choose the part, check
  function look(job, blob, secs, film, again) {
    const u = URL.createObjectURL(blob);
    put(`<form class="box form"><h2>${x.esc(job.name)}</h2>${film ? '<video class="see" controls playsinline></video>' : '<audio class="see" controls></audio>'}${secs > MOST + 1 ? `<label>It is ${clock(secs)} long. Check two minutes, beginning at <output id="fr">0:00</output><input type="range" name="from" min="0" max="${Math.floor(secs - MOST)}" step="1" value="0"></label>` : ''}
      <p class="soft">It is checked on this device and is not sent anywhere. Your teachers see the result.</p><div id="run" class="hide"><p id="runs" role="status"></p><progress max="1" value="0"></progress></div><div class="o"><button class="go">Check it</button><button type="button" data-c="no">Take another one</button></div></form>`);
    const f = $('form'), v = $('.see'), me = x; let halt = null; v.src = u; stop = () => { halt?.(); halt = null; URL.revokeObjectURL(u); }; $('[data-c=no]').onclick = again; if (f.from) f.from.oninput = () => { $('#fr').textContent = clock(f.from.value); v.currentTime = +f.from.value; };
    f.onsubmit = async e => {
      e.preventDefault(); v.pause(); const from = f.from ? +f.from.value : 0, len = Math.min(MOST, secs - from), bar = $('progress'); f.querySelectorAll('button,input').forEach(b => b.disabled = b.dataset.c !== 'no'); $('#run').classList.remove('hide');
      try {
        const marks = await judge(job, {blob, u, from, len, film}, (t, n) => { if (!me.here() || !$('#runs')) return; $('#runs').textContent = t; if (n === undefined) bar.removeAttribute('value'); else bar.value = n; }, h => halt = h); if (!me.here()) return;
        const id = me.need(await me.c.rpc('check_save', {c:me.k.id, g:job.g?.id || null, what:job.kind, title:job.name, pts:job.points, med:film ? 'video' : 'audio', len:Math.max(1, Math.min(MOST, Math.round(len))), l:marks})); if (me.here()) location.hash = me.at('check', id);
      } catch (z) {
        if (z.message === 'left' || !me.here()) return; console.warn(z); f.querySelectorAll('button,input').forEach(b => b.disabled = false); $('#run').classList.add('hide'); bar.value = 0;
        x.say({open:'This browser cannot open that recording. Try another file, or record it here.', load:'A part of the page could not be loaded. Please check the internet and try again.'}[z.message] || x.why(z), true);
      }
    };
  }

  // every point by its test. An answer for each: {v, say}
  async function judge(job, r, says, halts) {
    const me = x, M = await tools(), need = t => M.TESTS[t]?.[1], has = n => job.points.some(p => need(p.test) === n), still = () => { if (!me.here()) throw Error('left'); }; let pcm = null, bols = null, seen = null, poses = [];
    if (has('sound')) {
      says('Listening…'); pcm = await M.hear(r.blob, r.from, r.len).catch(z => { if (!r.film) throw Error('open'); console.warn(z); return null; }); still();
      if (pcm && job.points.some(p => M.NEEDS_MASTER.includes(p.test))) { const list = await master(job.u); still(); if (list) bols = await compare(list, pcm, (n, more) => says(more ? 'This did not fit well. Listening whether it is another taal…' : 'Listening to the bols…', n)); still(); }
    }
    if (r.film && (has('body') || has('pose') || has('hand'))) {
      says('Getting ready to look. The first time this loads about 25 MB.'); await me.part('Coach', 'coach.js?v=3').catch(() => { throw Error('load'); }); if (has('pose') || has('hand')) poses = me.need(await me.c.from('class_poses').select('id,kind,name,marks,parts,strict').eq('class_id', me.k.id)); still();
      seen = await M.watch(r.u, r.from, r.len, [...(has('body') || has('pose') ? ['pose'] : []), ...(has('hand') ? ['hand'] : [])], (n, left) => says(`Looking at the video. About ${clock(left)} left. Please keep this page open.`, n), halts); still();
    }
    const one = p => {
      if (!p.test) return {v:'unsure'}; const n = need(p.test); if (!n) return {v:'unsure', say:'This page is too old for this point. Please reload it.'};
      if (n === 'sound') { if (!pcm) return {v:'unsure', say:'There was no sound to listen to.'}; if (p.test === 'steady') return M.steady(M.pulse(pcm, 16000) ?? (bols?.list && !bols.unsure && !bols.other && bols.list.length > 15 ? Math.round(100 * (bols.bpms[1] / bols.bpms[0] - 1)) : null)); if (p.test === 'strong') return M.strong(pcm, 16000); return bols ? M.bols(p.test, bols, pcm) : {v:'unsure', say:'There is no master piece for this on the site yet.'}; }
      if (!r.film) return {v:'unsure', say:'This needs a video.'}; if (n === 'body') return M.body(p.test, seen.pose, seen.seen);
      const q = poses.find(q => q.id === p.ref); return q ? M.held(q, q.kind === 'hand' ? seen.hand : seen.pose) : {v:'unsure', say:'Your teacher has taken this pose away.'};
    };
    return job.points.map(one);
  }
  // the master piece behind a page of this site: the theka of a taal, which goes round and round, or the written bols of a padhant. t is in beats
  async function master(u) {
    const [, id, more] = (u || '').match(/^taal\.html#([a-z]+(?:-[a-z]+)*?)(?:--([\w-]+))?$/) || [], taal = window.TAALS?.find(q => q.id === id); if (!taal || more === 'tatkar') return null;
    const load = l => Promise.all(l.map(([n, f]) => x.part(n, f))).catch(() => { throw Error('load'); }); await load([['Vani', 'vani.js?v=3']]); if (!more) { const L = Vani.theka(taal); return {taal, name:taal.name, cycle:taal.n, ev:Vani.single(L)}; }
    await load([['PADHANTS', 'padhants.js?v=11'], ['NOTATION', 'notation.js?v=18']]); const p = PADHANTS[id]?.find(q => q.id === more), rows = NOTATION[more]; if (!p || !rows) return null;
    let ev = Vani.single(Vani.padhant(taal, rows)); const double = (p.double || 0) * taal.n; if (double) ev = ev.map(e => e.t < double ? e : {...e, t:double + (e.t - double) / 2});
    // many begin with a round of theka, or of music alone: a student may leave that out
    const intro = rows.findIndex(r => r.trim() !== 'theka' && !/^[^:]*:\s*$/.test(r)) * taal.n; return {taal, name:p.name, cycle:0, ev, intro};
  }
  async function compare(m, pcm, tell) {
    try { if (!window.Listen) await x.part('Listen', 'listen.js?v=3'); await Promise.all([x.part('LISTEN_NET', 'listen-net.js?v=1'), x.part('Rehearse', 'rehearse.js?v=7'), x.part('Hear', 'hear.js?v=3')]); } catch { throw Error('load'); }
    let h = await Hear.compare(m.ev, pcm, tell, {cycle:m.cycle}); const first = m.ev.filter(e => e.t < m.intro);
    if (first.length && !h.none && (h.lost || h.list.slice(0, first.length).filter(b => b.kind === 'miss').length > first.length / 2)) { const q = await Hear.compare(m.ev.slice(first.length).map(e => ({...e, t:e.t - m.intro})), pcm, tell); if (q.list && (h.lost || q.gain > h.gain)) h = q; }
    const r = {...h, n:m.taal.n, name:m.name, round:!!m.cycle}; if (!m.cycle || r.none || r.gain > .6 || pcm.length < 160000) return r;
    // the thekas share their bols, so when it does not fit well, see whether it is another one of the common taals
    let best = Math.max(.45, (r.gain || 0) + .15); const others = ['raas', 'teentaal', 'jhaptaal', 'ektaal', 'rupak', 'dadra', 'kaharwa', 'dhamaar', 'chautaal']; for (const [i, id] of others.entries()) { const q = TAALS.find(z => z.id === id); if (!q || q === m.taal) continue; const o = await Hear.compare(Vani.single(Vani.theka(q)), pcm, n => tell((i + n) / others.length, true), {cycle:q.n}); if (o.list && !o.unsure && o.gain > best) { best = o.gain; r.other = q.name; } }
    return r;
  }

  // --- the answer ---
  async function one(id) {
    const me = x, c = x.need(await x.c.from('class_checks').select(COLS).eq('id', id).maybeSingle()); if (!me.here()) return; if (!c?.marks) return location.replace(x.at('check'));
    const l = c.points.map((p, i) => ({...p, v:p.test ? c.marks[i].v : 'you', saw:c.marks[i].say || ''})).sort((a, b) => ORDER.indexOf(a.v) - ORDER.indexOf(b.v)), wrong = l.filter(p => p.v === 'no' || p.v === 'partly').length, right = l.filter(p => p.v === 'yes').length, t = guru();
    const asked = l.filter(p => p.test).length, sum = wrong ? `${right ? `${some(right, 'point')} right, ` : ''}${wrong} to correct.` : right ? right === asked ? 'Everything the device looked at was right.' : `${some(right, 'point')} right. The rest it could not tell.` : asked ? 'The device could not tell from this recording.' : `${t ? 'You look' : 'Your teacher looks'} at these points.`;
    put(`${home()}<h2>${x.esc(c.name)}</h2><p class="soft">${x.esc([KIND[c.kind]?.[0], t ? c.student_id ? x.name(c.student_id) : 'tried by a teacher' : '', x.date(c.at), (c.media === 'video' ? 'video' : 'sound') + ' of ' + clock(c.secs)].filter(Boolean).join(', '))}</p>${c.say && !t ? `<div class="box form"><h3>${x.esc(c.by_name)} says</h3><p style="white-space:pre-line;overflow-wrap:anywhere;margin:6px 0 0">${x.esc(c.say)}</p></div>` : ''}<p><b>${sum}</b></p>
      <ul class="res">${l.map(p => `<li class="${p.v}"><em>${p.v === 'you' ? t ? 'For you to judge' : 'For your teacher' : VERDICT[p.v]}</em><b>${x.esc(p.p)}</b>${p.saw ? `<p>${x.esc(p.saw)}</p>` : ''}${p.v === 'no' || p.v === 'partly' ? `<p>${x.esc(p.fix || 'Look at this point again.')}</p>` : ''}</li>`).join('')}</ul>${l.some(p => p.v === 'you') && !t ? '<p>To hear about the points for your teacher, send them a video.</p>' : ''}
      <p class="soft">The points are ${c.guide_id ? t ? 'from your guidance' : 'your teacher’s' : 'general ones, because there was no guidance for this'}. The AI can be wrong, and a teacher’s word counts.</p>
      ${t ? c.student_id ? `<form class="box form"><h3>Your own word on it</h3><label>If the AI was wrong, or you want to add something<textarea name="say" maxlength="2000">${x.esc(c.say)}</textarea></label><div class="o"><button class="go">Send to the student</button></div></form>` : `<div class="o">${c.guide_id ? `<a class="go" href="${x.at('check', 'edit-' + c.guide_id)}">Change the guidance</a>` : ''}<a class="go" style="background:none" href="${x.at('check', 'new' + (c.guide_id ? '-' + c.guide_id : ''))}">Try again</a></div>` : `<div class="o"><a class="go" href="${x.at('check', 'new' + (c.guide_id ? '-' + c.guide_id : ''))}">Check it again</a>${'videos' in x.k ? `<a class="go" style="background:none" href="${x.at('videos', 'new')}">Send a video to your teacher</a>` : ''}</div>`}<div class="o"><button class="text" data-c="gone">Delete this</button></div>`);
    $('[data-c=gone]').onclick = async e => { if (x.twice(e.target, 'Yes, delete') && await x.change(() => x.c.from('class_checks').delete().eq('id', c.id), 'Deleted.')) location.hash = x.at('check'); };
    const f = $('form'); if (f) f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('.go'); b.disabled = true; await x.change(() => x.c.rpc('check_say', {k:c.id, words:f.say.value}), 'Sent. The student sees it now.'); b.disabled = false; };
    if (!t && c.say && !c.seen) x.c.rpc('check_seen', {k:c.id}).then(() => Cloud.classes(true)).catch(() => {});
  }
  return {open, KIND};
})();
