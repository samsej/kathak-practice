// Practice with AI, #class--<class>--coach. A teacher holds a pose or mudra before the camera once. The student holds the same, and this
// page says what to change, one thing at a time, until it is right. MediaPipe (folder coach/) finds the joints; everything after that is plain
// geometry below, so each correction can be explained. All of it happens on the device: no picture leaves it but the small one a teacher keeps.
// class.js fetches this file when it is needed and hands over what it uses (x). Coach.judge is open to the tests.
window.Coach = (() => {
  const CSS = `#co .stage{position:relative;max-width:900px;border-radius:16px;overflow:hidden;background:#1d1026}#co .stage video,#co .stage canvas{display:block;width:100%;max-height:68vh;object-fit:contain;transform:scaleX(-1)}#co .stage canvas{position:absolute;inset:0;height:100%}#co .count{position:absolute;inset:0;display:grid;place-items:center;font:700 96px/1 var(--big);color:#fff;text-shadow:0 2px 18px #000;pointer-events:none}
#co .stage .pic{position:absolute;left:10px;top:10px;width:24%;max-width:190px;border-radius:10px;border:2px solid #fff;transform:scaleX(-1)}#co .tell{font:600 26px/1.25 var(--big);color:var(--title);min-height:66px;margin:12px 0 4px}#co .tell.ok{color:var(--ok)}#co .bar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
#co .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:14px;margin:0 0 20px}#co .cards .box{margin:0}#co .cards img{display:block;width:100%;height:170px;object-fit:contain;background:var(--row);border-radius:10px;margin-bottom:10px;transform:scaleX(-1)}#co fieldset{border:0;padding:0;margin:0 0 14px}#co legend{font-weight:700;padding:0;margin-bottom:6px}#co fieldset label{display:inline-flex;gap:8px;align-items:center;margin:0 16px 6px 0;min-height:40px;font-weight:500}#co input[type=checkbox],#co input[type=radio]{width:20px;height:20px;min-height:0;margin:0}#co .hide{display:none!important}`;
  const KIND = {pose:'pose', hand:'mudra'}, FINGER = ['index finger', 'middle finger', 'ring finger', 'little finger'], ROOT = [5, 9, 13, 17], SIDE = {L:'left', R:'right'};
  // the bones that are compared: name, from, to, side, part of the body. MediaPipe's left is the dancer's own left
  const BONES = [['Lelbow', 11, 13, 'L', 'arms'], ['Lhand', 13, 15, 'L', 'arms'], ['Relbow', 12, 14, 'R', 'arms'], ['Rhand', 14, 16, 'R', 'arms'], ['Lknee', 23, 25, 'L', 'legs'], ['Lfoot', 25, 27, 'L', 'legs'], ['Rknee', 24, 26, 'R', 'legs'], ['Rfoot', 26, 28, 'R', 'legs']];
  const sub = (a, b) => a.map((v, i) => b[i] - v), len = v => Math.hypot(...v), angle = (u, v) => Math.acos(Math.max(-1, Math.min(1, u.reduce((s, a, i) => s + a * v[i], 0) / (len(u) * len(v) || 1)))) * 180 / Math.PI, near = (a, b) => a.map((v, i) => (v + b[i]) / 2);

  // --- what is measured. A pose: every bone as a line measured in lengths of the trunk, seen from the camera. A mudra: how far each finger is bent, how
  // far the thumb is from each finger, and how far neighbouring fingers stand apart. So size, distance and, for a mudra, the side of the hand do not matter ---
  function measure(kind, r, wide) {
    if (kind === 'hand') {
      const w = r.worldLandmarks?.[0]?.map(p => [p.x, p.y, p.z]); if (!w) return null; const palm = len(sub(w[0], w[9])) || 1, bone = (a, b) => sub(w[a], w[b]), v = {};
      ROOT.forEach((i, f) => { v['bend' + f] = angle(bone(0, i), bone(i, i + 1)) + angle(bone(i, i + 1), bone(i + 1, i + 2)); v['gap' + f] = len(bone(4, i + 3)) / palm; if (f < 3) v['fan' + f] = angle(bone(i, i + 1), bone(ROOT[f + 1], ROOT[f + 1] + 1)); }); v.out = len(bone(4, 5)) / palm; return v;
    }
    const l = r.landmarks?.[0]; if (!l) return null; const at = i => [l[i].x * wide, l[i].y], seen = i => l[i].visibility ?? 1, v = {}; if (Math.min(seen(11), seen(12), seen(23), seen(24)) < .5) return null;
    const neck = near(at(11), at(12)), hip = near(at(23), at(24)), trunk = len(sub(neck, hip)); if (trunk < .06) return null;
    for (const [n, a, b] of BONES) if (seen(a) > .55 && seen(b) > .55) { const d = sub(at(a), at(b)); v[n + 'X'] = d[0] / trunk; v[n + 'Y'] = d[1] / trunk; }
    const up = sub(hip, neck), sh = sub(at(12), at(11)); v.lean = Math.atan2(up[0], -up[1]) * 180 / Math.PI; v.level = sh[0] > .3 * trunk ? Math.atan2(sh[1], sh[0]) * 180 / Math.PI : 0;
    if (seen(7) > .5 && seen(8) > .5) { const e = sub(at(8), at(7)); if (e[0] > .12 * trunk) v.head = Math.atan2(e[1], e[0]) * 180 / Math.PI; } return v;
  }
  // many pictures of one held pose: the middle value of each number, and how much it trembled
  function gather(l) {
    const v = {}, by = {}, mid = a => [...a].sort((p, q) => p - q)[a.length >> 1]; for (const k of new Set(l.flatMap(Object.keys))) { const a = l.map(m => m[k]).filter(Number.isFinite); if (a.length < l.length * .7) continue; v[k] = +mid(a).toFixed(3); by[k] = mid(a.map(z => Math.abs(z - v[k]))); }
    return {v, shake:Math.max(0, ...Object.keys(by).map(k => /X|Y|gap|out/.test(k) ? by[k] / .12 : by[k] / 14))};
  }
  // the same pose to the other side
  const turn = m => { const o = {}; for (const [k, n] of Object.entries(m)) { if (/^[LR]/.test(k)) o[(k[0] === 'L' ? 'R' : 'L') + k.slice(1)] = k.endsWith('X') ? -n : n; else o[k] = -n; } return o; };

  // --- what to change: everything beyond the tolerance, the largest first. How: {k, by: times the tolerance, say} ---
  function judge(kind, want, is, {parts = ['arms', 'legs', 'body'], strict = 2} = {}) {
    const t = [1.45, 1, .72][strict - 1] || 1, out = [], add = (k, by, say) => { if (by > 1) out.push({k, by, say}); };
    if (kind === 'hand') {
      for (let f = 0; f < 4; f++) { const d = is['bend' + f] - want['bend' + f]; add('bend' + f, Math.abs(d) / (48 * t), `${d < 0 ? 'Bend' : 'Straighten'} your ${FINGER[f]}${d < 0 && want['bend' + f] < 110 ? ' a little' : ''}.`); }
      const touch = [0, 1, 2, 3].filter(f => want['gap' + f] < .42).sort((a, b) => want['gap' + a] - want['gap' + b])[0];
      if (touch !== undefined) add('thumb', (is['gap' + touch] - want['gap' + touch]) / (.3 * t), `Bring your thumb to your ${FINGER[touch]}.`);
      else { const d = is.out - want.out; add('thumb', Math.abs(d) / (.34 * t), d < 0 ? 'Stretch your thumb further out.' : 'Bring your thumb closer to the hand.'); }
      for (let f = 0; f < 3; f++) if (Math.max(want['bend' + f], want['bend' + (f + 1)], is['bend' + f], is['bend' + (f + 1)]) < 60) { const d = is['fan' + f] - want['fan' + f]; add('fan' + f, Math.abs(d) / (17 * t), `${d > 0 ? 'Close' : 'Open'} the gap between your ${FINGER[f]} and ${FINGER[f + 1]}.`); }
    } else {
      for (const [n, , , s, part] of BONES) {
        if (!parts.includes(part) || !(n + 'X' in want)) continue; const what = `your ${SIDE[s]} ${n.slice(1)}`; if (!(n + 'X' in is)) { out.push({k:n, by:9, say:`Step back until the camera sees ${what}.`}); continue; }
        const dx = is[n + 'X'] - want[n + 'X'], dy = is[n + 'Y'] - want[n + 'Y'], by = Math.hypot(dx, dy) / ((part === 'arms' ? .24 : .2) * t), knee = n.endsWith('knee');
        // the picture is seen from the camera: larger x is towards the dancer's own left
        add(n, by, Math.abs(dx) >= Math.abs(dy) ? `Move ${what} to your ${dx > 0 ? 'right' : 'left'}.` : knee ? `${dy < 0 ? 'Straighten' : 'Bend'} ${what} ${dy < 0 ? '' : 'more'}`.trim() + '.' : `${dy > 0 ? 'Raise' : 'Lower'} ${what}.`);
      }
      if (parts.includes('body')) {
        const d = is.lean - want.lean; add('lean', Math.abs(d) / (9 * t), `Lean your body more to your ${d > 0 ? 'right' : 'left'}.`);
        const e = is.level - want.level; add('level', Math.abs(e) / (9 * t), `${e > 0 ? 'Raise your left' : 'Raise your right'} shoulder a little, or lower the other.`);
        if ('head' in want && 'head' in is) { const h = is.head - want.head; add('head', Math.abs(h) / (11 * t), `Tilt your head more to your ${h > 0 ? 'right' : 'left'}.`); }
      }
    }
    return out.sort((a, b) => b.by - a.by);
  }

  // --- the eye: MediaPipe, fetched once it is needed ---
  const eyes = {}; let lib;
  const eye = kind => eyes[kind] ||= (async () => {
    lib ||= import(new URL('coach/vision_bundle.js', document.baseURI).href); const m = await lib, C = kind === 'hand' ? m.HandLandmarker : m.PoseLandmarker, files = {wasmLoaderPath:new URL('coach/vision_wasm_internal.js', document.baseURI).href, wasmBinaryPath:new URL('coach/vision_wasm_internal.wasm', document.baseURI).href};
    const make = delegate => C.createFromOptions(files, {baseOptions:{modelAssetPath:new URL(`coach/${kind}.task`, document.baseURI).href, delegate}, runningMode:'VIDEO', ...(kind === 'hand' ? {numHands:1, minHandDetectionConfidence:.25, minHandPresenceConfidence:.25} : {numPoses:1})});
    // iPhones and iPads are known for wrong answers of the graphics chip here, so they count on the processor
    const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform); try { return await make(apple ? 'CPU' : 'GPU'); } catch (e) { if (apple) throw e; console.warn(e); return make('CPU'); }
  })().catch(e => { delete eyes[kind]; lib = null; throw e; });

  // the joints in the picture a video shows now. MediaPipe measures well only on a square, so the picture is laid into one, and the joints are put back into the picture
  function joints(e, film, sq) {
    const w = film.videoWidth, h = film.videoHeight, m = Math.max(w, h), k = Math.min(1, 640 / m); sq.width = sq.height = Math.round(m * k); sq.getContext('2d').drawImage(film, (m - w) / 2 * k, (m - h) / 2 * k, w * k, h * k);
    try { const r = e.detectForVideo(sq, performance.now()); for (const p of r.landmarks[0] || []) { p.x = (p.x * m - (m - w) / 2) / w; p.y = (p.y * m - (m - h) / 2) / h; } return r; } catch (z) { console.warn(z); return null; }
  }

  let x, close = () => {}; addEventListener('hashchange', () => close()); addEventListener('pagehide', () => close());
  const $ = s => x.box()?.querySelector(s), put = h => { x.box().innerHTML = `<div id="co">${h}</div>`; };
  const camera = kind => navigator.mediaDevices.getUserMedia({video:{facingMode:'user', width:{ideal:kind === 'hand' ? 640 : 960}, height:{ideal:kind === 'hand' ? 480 : 720}}, audio:false});
  const WHY = e => e?.name === 'NotAllowedError' ? 'The camera is not allowed for this site. Allow it in the settings of your browser, and try again.' : e?.name === 'NotFoundError' || e?.name === 'NotReadableError' ? 'No camera found, or another program is using it.' : 'The AI could not be loaded. Please check the internet and try again.';
  const stage = more => `<div class="stage"><video muted autoplay playsinline></video><canvas></canvas>${more || ''}<div class="count" aria-live="assertive"></div></div>`;
  const JOIN = {hand:[[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]], pose:[[11, 13, 15], [12, 14, 16], [11, 12, 24, 23, 11], [23, 25, 27], [24, 26, 28]]};
  // which joints a correction is about
  const SPOT = {bend0:[8], bend1:[12], bend2:[16], bend3:[20], thumb:[4], fan0:[8, 12], fan1:[12, 16], fan2:[16, 20], lean:[11, 12], level:[11, 12], head:[0]}; for (const [n, , b] of BONES) SPOT[n] = [b];

  // looks at the camera until closed; see(v) gets the numbers of each picture, or null when nobody is there, and answers with the joints to mark
  async function watch(kind, see) {
    const me = x, film = $('video'); let on = true, cam, timer; const stop = close = () => { on = false; clearTimeout(timer); cam?.getTracks().forEach(t => t.stop()); try { speechSynthesis.cancel(); } catch {} };
    try { cam = await camera(kind); if (!on || !me.here()) { stop(); return null; } film.srcObject = cam; const e = await eye(kind); if (!on || !me.here()) { stop(); return null; } let last = -1; const sq = document.createElement('canvas');
      const look = () => {
        if (!on) return; if (!me.here()) return stop(); const t0 = performance.now();
        if (film.readyState >= 2 && !document.hidden && film.currentTime !== last) {
          last = film.currentTime; const c = $('canvas'), w = film.videoWidth, h = film.videoHeight, r = joints(e, film, sq);
          const l = r?.landmarks?.[0], bad = see(r && measure(kind, r, w / h)) || []; if (!on) return;
          if (c.width !== w) { c.width = w; c.height = h; } const g = c.getContext('2d'), u = Math.max(w, h) / 320; g.clearRect(0, 0, w, h);
          if (l) { g.lineWidth = u; g.strokeStyle = '#ffffffb0'; g.lineJoin = 'round'; for (const path of JOIN[kind]) { g.beginPath(); path.forEach((i, n) => g[n ? 'lineTo' : 'moveTo'](l[i].x * w, l[i].y * h)); g.stroke(); } g.lineWidth = 2 * u; g.strokeStyle = '#ffd257'; for (const i of bad) if (l[i]) { g.beginPath(); g.arc(l[i].x * w, l[i].y * h, 9 * u, 0, 7); g.stroke(); } }
        }
        timer = setTimeout(look, Math.max(20, 90 - (performance.now() - t0)));
      }; look(); return {stop, film};
    } catch (e) { console.warn(e); stop(); if (me.here()) x.say(WHY(e), true); return null; }
  }

  async function open(ctx, id) {
    close(); x = ctx; if (!document.querySelector('#cocss')) { const s = document.createElement('style'); s.id = 'cocss'; s.textContent = CSS; document.head.append(s); }
    const me = x, l = x.need(await x.c.from('class_poses').select('id,kind,name,note,marks,parts,strict,pic,by_name').eq('class_id', x.k.id).order('at')); if (!me.here()) return;
    if (id === 'new-pose' || id === 'new-hand') return x.k.role === 'student' ? list(l) : teach(id.slice(4)); const one = l.find(p => p.id === id); one ? practise(one) : list(l);
  }
  function list(l) {
    const guru = x.k.role !== 'student', part = kind => { const m = l.filter(p => p.kind === kind); if (!m.length && !guru) return ''; return `<h2>${kind === 'pose' ? 'Poses' : 'Mudras'}</h2>${m.length ? `<div class="cards">${m.map(p => `<div class="box">${p.pic ? `<img src="${x.esc(p.pic)}" alt="${x.esc(p.name)}">` : ''}<h3>${x.esc(p.name)}</h3>${p.note ? `<p>${x.esc(p.note)}</p>` : ''}<div class="o"><a class="go" href="${x.at('coach', p.id)}">${guru ? 'Try it' : 'Practise'}</a>${guru ? `<button data-gone="${p.id}">Delete</button>` : ''}</div></div>`).join('')}</div>` : ''}${guru ? m.length < 5 ? `<p><a class="go" href="${x.at('coach', 'new-' + kind)}">Show a ${KIND[kind]}</a></p>` : `<p class="soft">Five ${KIND[kind]}s are the most during the trial.</p>` : ''}`; };
    put(`<div class="box"><h2>Practise with AI</h2><p>${guru ? 'Hold a pose or mudra before the camera once. The AI remembers where your joints are, and compares your students with you.' : 'Hold what your teacher showed. The AI tells you what to change, one thing at a time.'}</p><p class="soft">This is a trial. It sees held poses and hand shapes from the front. It does not see footwork, turns or expression, and it can be wrong. Your teacher’s word counts.${guru ? '' : ' Your picture stays on this device.'}</p></div>${part('pose')}${part('hand')}${!guru && !l.length ? '<p>Your teacher has not shown anything yet.</p>' : ''}`);
    $('#co').onclick = async e => { const b = e.target.closest('[data-gone]'); if (!b || !x.twice(b, 'Yes, delete')) return; if (await x.change(() => x.c.from('class_poses').delete().eq('id', b.dataset.gone), 'Deleted.')) { Cloud.classes(true).catch(() => {}); x.again(); } };
  }

  // --- the teacher shows it ---
  async function teach(kind) {
    const names = kind === 'hand' ? (window.MUDRAS || []).map(m => m.name) : [], tick = (n, v, t, on, type = 'checkbox') => `<label><input type="${type}" name="${n}" value="${v}"${on ? ' checked' : ''}>${t}</label>`;
    put(`<p><a href="${x.at('coach')}">← All poses and mudras</a></p><h2>Show a ${KIND[kind]}</h2><p>${kind === 'pose' ? 'Stand so that everything you want to correct is in the picture, facing the camera. A long skirt hides the legs, so wear practice clothes if the legs matter.' : 'Hold one hand up so that it fills about half of the picture, with the fingers towards the camera and not hidden behind each other.'}</p>${stage()}<p class="tell" role="status">Starting. The first time this loads about 25 MB.</p><div class="bar"><button class="go" id="take" disabled>Take it in 5 seconds</button></div>
      <form class="box form hide"><label>Name<input name="name" maxlength="60" required list="con" autocomplete="off"></label><datalist id="con">${names.map(n => `<option value="${x.esc(n)}">`).join('')}</datalist><label>What should they look out for? <small>They read it while they practise.</small><textarea name="note" maxlength="300" rows="3"></textarea></label>${kind === 'pose' ? `<fieldset><legend>Correct</legend>${tick('parts', 'arms', 'Arms', true)}${tick('parts', 'legs', 'Legs', true)}${tick('parts', 'body', 'Body and head', true)}</fieldset>` : ''}<fieldset><legend>How strict</legend>${tick('strict', 1, 'Gentle, for beginners', false, 'radio')}${tick('strict', 2, 'Normal', true, 'radio')}${tick('strict', 3, 'Strict', false, 'radio')}</fieldset><fieldset>${tick('pic', 1, 'Show my students this small picture of me', true)}</fieldset><div class="o"><button class="go">Save</button></div></form>`);
    let got = null, taken = null, pic = '', busy = false; const tell = t => { const p = $('.tell'); if (p) p.textContent = t; }, form = $('form'), b = $('#take');
    const w = await watch(kind, v => { if (got && v) got.push(v); if (!busy && !taken) tell(v ? 'I can see you. Press the button, then hold it still.' : kind === 'pose' ? 'I cannot see you yet. Shoulders and hips must be in the picture.' : 'I cannot see a hand yet.'); }); if (!w) { tell('The camera did not start. Reload the page to try again.'); return; } b.disabled = false; const me = x;
    b.onclick = async () => {
      busy = true; b.disabled = true; form.classList.add('hide'); tell('Take your place and hold it.'); for (let n = 5; n; n--) { if (!me.here() || !$('.count')) return; $('.count').textContent = n; await new Promise(ok => setTimeout(ok, 1000)); } if (!me.here() || !$('.count')) return; $('.count').textContent = ''; tell('Hold it…');
      got = []; const until = Date.now() + 5000; while (Date.now() < until && got.length < 12) await new Promise(ok => setTimeout(ok, 100)); const l = got; got = null; if (!me.here() || !$('video')) return; b.disabled = false; b.textContent = 'Take it again in 5 seconds'; busy = false;
      if (l.length < 6) { taken = null; return x.say('I did not see it well enough. More light, or a little further away, may help.', true); } const g = gather(l); if (g.shake > 1) { taken = null; return x.say('That was not still enough. Please hold it and take it again.', true); }
      const c = document.createElement('canvas'), f = w.film; c.width = Math.round(Math.min(360, f.videoWidth)); c.height = Math.round(c.width * f.videoHeight / f.videoWidth); c.getContext('2d').drawImage(f, 0, 0, c.width, c.height); pic = c.toDataURL('image/jpeg', .72); if (pic.length > 79000) pic = c.toDataURL('image/jpeg', .4); if (pic.length > 79000) pic = '';
      taken = g.v; const legs = form.querySelector('[value=legs]'), has = 'LkneeX' in taken || 'RkneeX' in taken; if (legs) { legs.checked = has; legs.disabled = !has; } tell(kind === 'pose' && !has ? 'Taken, without the legs, because they were not in the picture. Give it a name below.' : 'Taken. Give it a name below.'); form.classList.remove('hide'); form.name.focus({preventScroll:true}); form.scrollIntoView({block:'nearest', behavior:'smooth'});
    };
    form.onsubmit = async e => {
      e.preventDefault(); if (!taken) return x.say('Please take it again first.', true); const d = new FormData(form), s = form.querySelector('.go'), name = d.get('name').trim(); if (!name) return; if (kind === 'pose' && !d.getAll('parts').length) return x.say('Please tick what to correct.', true); s.disabled = true;
      const ok = await x.change(() => x.c.from('class_poses').insert({class_id:x.k.id, kind, name, note:d.get('note').trim(), marks:taken, parts:d.getAll('parts'), strict:+d.get('strict'), pic:d.get('pic') ? pic : ''}), 'Saved. Your students can practise it now.'); if (!me.here()) return; if (!ok) { s.disabled = false; return; } close(); Cloud.classes(true).catch(() => {}); location.hash = x.at('coach');
    };
  }

  // --- the student holds it ---
  async function practise(p) {
    let other = false, voice = true, smooth = null, now = '', since = 0, good = 0, times = 0, said = 0, lost = 0, done = false; const VOICE = 'speechSynthesis' in window;
    put(`<p><a href="${x.at('coach')}">← All poses and mudras</a></p><h2>${x.esc(p.name)}</h2>${p.note ? `<p>${x.esc(p.note)}</p>` : ''}${stage(p.pic ? `<img class="pic" src="${x.esc(p.pic)}" alt="As your teacher shows it">` : '')}<p class="tell" role="status">Starting. The first time this loads about 25 MB.</p><p class="soft" id="times"></p><div class="bar">${VOICE ? '<button id="voice" aria-pressed="true">Voice on</button>' : ''}${p.kind === 'pose' ? '<button id="other" aria-pressed="false">Other side</button>' : ''}</div><p class="soft">You see yourself as in a mirror. ${p.kind === 'pose' ? 'Stand facing the camera, at the same distance as in the picture.' : 'Either hand will do. Turn it as in the picture.'} The AI can be wrong; ask your teacher when in doubt.</p>`);
    const talk = t => { if (!voice || !VOICE || document.hidden) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en'; speechSynthesis.speak(u); } catch {} };
    const tell = (t, ok, aloud) => { const e = $('.tell'); if (!e) return; if (e.textContent !== t) { e.textContent = t; e.classList.toggle('ok', !!ok); } if (aloud) { said = Date.now(); talk(t); } };
    if (VOICE) $('#voice').onclick = e => { voice = !voice; e.target.setAttribute('aria-pressed', voice); e.target.textContent = voice ? 'Voice on' : 'Voice off'; if (!voice) speechSynthesis.cancel(); };
    if ($('#other')) $('#other').onclick = e => { other = !other; e.target.setAttribute('aria-pressed', other); $('.pic')?.style.setProperty('transform', other ? 'none' : 'scaleX(-1)'); smooth = null; now = ''; done = false; good = 0; };
    const w = await watch(p.kind, v => {
      const t = Date.now(); if (!v) { if (++lost > 8) { smooth = null; good = 0; now = ''; done = false; tell(p.kind === 'pose' ? 'I cannot see you. Shoulders and hips must be in the picture.' : 'I cannot see your hand. Hold it up, with light on it.'); } return []; } lost = 0;
      smooth ||= {}; for (const k of Object.keys(smooth)) if (!(k in v)) delete smooth[k]; for (const k in v) smooth[k] = k in smooth ? smooth[k] * .6 + v[k] * .4 : v[k];
      const l = judge(p.kind, other ? turn(p.marks) : p.marks, smooth, p), top = l[0];
      if (!top) { good ||= t; now = ''; if (done) return []; if (t - good > 1800) { done = true; times++; $('#times').textContent = `Right ${times} ${times === 1 ? 'time' : 'times'} so far.`; tell('Yes, that is it. Relax, and take it again.', true, true); } else tell('Good. Hold it…', true); return []; }
      good = 0; if (done) { if (l.reduce((s, z) => s + z.by, 0) < 3) return []; done = false; said = t; }        // a small tremble after it was right is no fault
      // the same correction must stand for a moment before it is said, and it stays until something else is clearly worse
      const same = l.find(z => z.k === now), pick = same && same.by > top.by * .7 ? same : top; if (pick.k !== now) { now = pick.k; since = t; } if (t - since > 700) tell(pick.say, false, $('.tell').textContent !== pick.say && t - said > 2500 || t - said > 7000); return SPOT[pick.k] || [];
    }); if (!w) tell('The camera did not start. Reload the page to try again.');
  }
  return {open, judge, measure, turn, gather, eye, joints, BONES};
})();
