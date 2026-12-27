// The live class, #class--<class>--live. The guru sees a tile for each student, and each student sees the guru alone. Picture and sound go
// straight from device to device; the database (the live_ functions of tools/class.sql) only passes the letters with which two devices
// find each other, and says who may come in. Once connected, the devices talk over a small channel of their own (tell). Nothing is recorded.
// class.js fetches this file when it is needed and hands over what it uses (x).
window.Live = (() => {
  const CSS = `#lv .set{display:grid;gap:14px;max-width:680px}#lv video{display:block;width:100%;background:#1d1026;object-fit:contain}#lv .me{position:relative;border-radius:14px;overflow:hidden;max-width:420px}#lv .me video{transform:scaleX(-1)}
#lv .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}#lv .bar button,#lv .bar select,#lv .bar input{min-height:46px!important;width:auto!important;margin:0!important}#lv .bar input{width:92px!important}#lv button[aria-pressed=false].dev{background:var(--no);color:var(--on)}#lv .bar label{margin:0;display:flex;gap:8px;align-items:center}
#lv .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:12px}#lv .tile{position:relative;border-radius:14px;overflow:hidden;background:#1d1026;border:3px solid transparent}#lv .tile video{aspect-ratio:4/3;cursor:pointer}#lv .tile.big{grid-column:1/-1;order:-1;border-color:var(--deep)}#lv .tile.big video{aspect-ratio:auto;height:min(66vh,680px)}#lv .tile.hand{border-color:#ffd257}
#lv .tile .n{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:7px 9px;background:#1d1026c9;color:#fff}#lv .tile .n b{flex:1;min-width:90px;overflow-wrap:anywhere}#lv .tile .n button{min-height:38px;padding:0 11px;font-size:15px}#lv .tile .wait{position:absolute;inset:0;display:grid;place-items:center;color:#fff;text-align:center;padding:16px 16px 60px;pointer-events:none}#lv .tile:not(.big) .far{display:none}
#lv .room{position:relative;border-radius:16px;overflow:hidden;background:#1d1026}#lv .room>video{height:min(64vh,680px);min-height:240px}#lv .room .me{position:absolute;right:10px;bottom:10px;width:26%;max-width:220px;border:2px solid #fff}#lv .room .wait{position:absolute;inset:0;display:grid;place-items:center;color:#fff;text-align:center;padding:20px;font-size:19px}#lv .beat{font:600 24px/1.2 var(--big);color:var(--title);min-height:30px;margin:10px 0}#lv .off video{visibility:hidden}#lv .hide{display:none!important}
@media(max-width:699px){#lv .tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#lv .tile:not(.big) .n button{display:none}#lv .tile.big video{height:52vh}#lv .room>video{height:56vh}}`;
  const wait = ms => new Promise(ok => setTimeout(ok, ms)), UP = 32e5;      // UP: what the guru's line should carry upwards at most, bits a second
  let x, close = () => {};
  addEventListener('hashchange', () => close()); addEventListener('pagehide', () => close());
  const $ = s => x.box()?.querySelector(s), put = h => { x.box().innerHTML = `<div id="lv">${h}</div>`; }, call = async (f, o) => x.need(await x.c.rpc(f, o));

  async function open(ctx) {
    x = ctx; close(); close = () => {}; if (!document.querySelector('#lvcss')) { const s = document.createElement('style'); s.id = 'lvcss'; s.textContent = CSS; document.head.append(s); }
    if (!window.RTCPeerConnection || !navigator.mediaDevices) return put('<p>This browser has no camera connection. Please use a newer Safari, Chrome, Edge or Firefox.</p>');
    x.k.role === 'student' ? door() : hall();
  }
  const WHY = e => e?.name === 'NotAllowedError' ? 'The camera or microphone is not allowed for this site. Allow both in the settings of your browser, and try again.' : 'No camera and microphone found, or another program is using them.';
  const devices = () => navigator.mediaDevices.getUserMedia({video:{facingMode:'user', width:{ideal:1280}, height:{ideal:720}, frameRate:{ideal:30}}, audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}});
  // how two devices may reach each other: the plain way, and Cloudflare's relay when the site has a key for it
  async function ways(live) {
    const l = [{urls:'stun:stun.cloudflare.com:3478'}];
    try { const {data:{session}} = await x.c.auth.getSession(), r = await fetch('/api/turn', {method:'POST', headers:{authorization:'Bearer ' + session.access_token, 'content-type':'application/json'}, body:JSON.stringify({live}), signal:AbortSignal.timeout(4000)}), j = r.ok ? await r.json() : {}; if (Array.isArray(j.iceServers) && j.iceServers.length) return j.iceServers; } catch {}
    return l;
  }
  // the whole letter at once, with every address that was found within three seconds
  const whole = pc => new Promise(ok => { const end = () => ok(JSON.stringify({type:pc.localDescription.type, sdp:pc.localDescription.sdp})); if (pc.iceGatheringState === 'complete') return end(); const t = setTimeout(end, 3000); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); end(); } }); });
  const channel = (pc, hear) => { const d = pc.createDataChannel('say', {negotiated:true, id:0}); d.onmessage = e => { try { const m = JSON.parse(e.data); if (m && typeof m.k === 'string') hear(m); } catch (z) { console.warn(z); } }; return d; };
  const tell = (d, m) => { if (d?.readyState === 'open') d.send(JSON.stringify(m)); };
  // one after the other for each sender: a browser refuses two changes at once
  const sizing = new WeakMap(), size = (sender, bits, down) => { if (!sender) return; const next = (sizing.get(sender) || Promise.resolve()).then(async () => { const p = sender.getParameters(); if (!sender.track || !p.encodings?.length) return; p.encodings[0].maxBitrate = Math.round(bits); p.encodings[0].scaleResolutionDownBy = down; await sender.setParameters(p); }).catch(e => console.warn(e)); sizing.set(sender, next); };
  const awake = () => { let lock, on = true; const get = () => navigator.wakeLock?.request('screen').then(w => on ? lock = w : w.release(), () => {}), see = () => { if (!document.hidden) get(); }; get(); document.addEventListener('visibilitychange', see); return () => { on = false; lock?.release().catch(() => {}); document.removeEventListener('visibilitychange', see); }; };

  // --- the theka, played on every device by itself: over the line it would come late ---
  let beats; const sound = () => window.Sound ? Promise.resolve() : beats ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'sound.js?v=7'; s.onload = ok; s.onerror = () => { beats = null; no(new Error('offline')); }; document.head.append(s); });
  const theka = {on:null, async play(id, bpm) {
    const t = TAALS.find(t => t.id === id), n = Math.max(20, Math.min(320, +bpm || 0)); if (!t || !n) return; await sound(); theka.stop(); const mine = theka.on = {id, bpm:n}, q = [];
    Sound.start({taal:t, countIn:4, get:() => ({bpm:n, tabla:true, speed:1, steps:1, ramp:0}), onTempo() {}, onBeat:b => q.push(b)});
    const show = () => { if (theka.on !== mine) return; while (q.length > 1 && q[1].t <= Sound.now()) q.shift(); const el = $('.beat'), b = q[0]; if (el && b && b.t <= Sound.now()) el.textContent = `${t.name}, ${n} beats a minute. ${b.i < 0 ? 'Starts in ' + -b.i : 'Beat ' + (b.i + 1)}`; requestAnimationFrame(show); }; show();
  }, stop() { theka.on = null; if (window.Sound) Sound.stop(); const el = x?.box() && $('.beat'); if (el) el.textContent = ''; }};

  // --- the guru: choose for whom, then the room ---
  function hall() {
    const on = x.k.live;
    put(`<p><a href="${x.at('register')}">← Lessons</a></p><div class="box form"><h2>Live class</h2><p>Your students get a Join button on Today. You see each of them in a tile and can speak to all, or to one alone. They see and hear only you.</p>${on ? '' : `<label>For<select id="who">${x.options(x.batches().map(b => [b, b]), '', 'Everyone')}</select></label>`}<ul style="padding-left:20px"><li>Up to 12 students at once. With more than 8, use a computer and a fast line.</li><li>Whoever comes in is marked present in the register.</li><li>Nothing is recorded.</li></ul><div class="o"><button class="go" id="start">${on ? 'Go back in' : 'Start'}</button>${on ? '<button id="over">End this class</button>' : ''}</div></div>`);
    if (on) $('#over').onclick = async () => { if (await x.change(() => x.c.rpc('live_end', {l:on.id}), 'The live class is over.')) { await Cloud.classes(true); x.again(); } };
    $('#start').onclick = async e => {
      const me = x, b = e.target, batch = $('#who')?.value || ''; b.disabled = true; let mine; sound().then(() => Sound.ctx.resume()).catch(() => {});
      try { mine = await devices(); } catch (z) { console.warn(z); b.disabled = false; return x.say(WHY(z), true); }
      const off = () => mine.getTracks().forEach(t => t.stop()); if (!me.here()) return off();
      try { const id = on ? on.id : await call('live_start', {c:x.k.id, b:batch, d:x.today()}); if (!me.here()) return off(); room(id, mine); Cloud.classes(true).catch(() => {}); } catch (z) { off(); console.warn(z); b.disabled = false; x.say(x.why(z), true); }
    };
  }
  async function room(id, mine) {
    const me = x, peers = new Map(), cam = mine.getVideoTracks()[0], mic = mine.getAudioTracks()[0], rest = awake(); let on = true, ice = null, big = null, only = null, all = true, timer, miss = 0;
    put(`<p id="say" role="status">Waiting for the students. They see Join on their page Today.</p><div class="tiles"></div><div class="beat" aria-live="off"></div><div class="bar"><button class="dev" id="mic" aria-pressed="true">Microphone on</button><button class="dev" id="cam" aria-pressed="true">Camera on</button><button id="hear" aria-pressed="true">Hearing everyone</button><button id="end">End the class</button></div>
      <div class="bar"><label>${x.esc(Dance.taal)}<select id="tl">${x.options(TAALS.map(t => [t.id, t.name]), TAALS[0].id)}</select></label><label>Beats a minute<input id="bpm" type="number" min="20" max="320" value="${TAALS[0].bpm || 80}"></label><button class="go" id="play">Play for everyone</button></div><p class="soft">Each device plays the ${x.esc(Dance.taal.toLowerCase())} itself, so students dance to it in time. Their picture reaches you a moment later than your own sound. While it plays you hear only the student you make larger.</p><div class="me" style="max-width:240px"><video muted autoplay playsinline></video></div>`);
    $('.me video').srcObject = mine; const guard = e => e.preventDefault(); addEventListener('beforeunload', guard);
    close = () => { if (!on) return; on = false; clearTimeout(timer); removeEventListener('beforeunload', guard); for (const p of peers.values()) p.pc.close(); mine.getTracks().forEach(t => t.stop()); theka.stop(); rest(); Cloud.classes(true).catch(() => {}); };
    const each = m => { for (const p of peers.values()) tell(p.dc, m); }, live = () => [...peers.values()].filter(p => p.up);
    const fit = () => { const n = Math.max(1, live().length), bits = Math.min(9e5, UP / n); for (const p of live()) { size(p.video, bits, n > 6 ? 3 : n > 2 ? 2 : 1); tell(p.dc, {k:'size', big:p.s === big || n === 1}); } };
    // who hears the guru, and whom the guru hears
    const voices = () => { for (const p of peers.values()) { const mayHear = !only || only === p.s; p.audio?.replaceTrack(mayHear ? mic : null).catch(() => {}); tell(p.dc, {k:'only', on:only === p.s, others:!!only && only !== p.s}); p.film.muted = !(p.hear ?? (all && !theka.on || p.s === big)); } paint(); };
    const words = () => { const n = live().length; $('#say').textContent = n ? `${n === 1 ? 'One student is' : n + ' students are'} here.${only ? ` Only ${peers.get(only)?.name} hears you.` : ''}` : 'Waiting for the students. They see Join on their page Today.'; };
    const paint = () => { if (!on || !me.here()) return; words(); for (const p of peers.values()) { const t = p.tile, b = p.s === big, q = c => t.querySelector(c); t.classList.toggle('big', b); t.classList.toggle('hand', !!p.hand); q('b').textContent = p.name + (p.hand ? ' ✋' : ''); q('.wait').textContent = p.up ? (p.dark ? 'Camera off' : '') : 'Connecting…'; q('[data-l=hear]').textContent = p.film.muted ? 'Hear' : 'Do not hear'; q('[data-l=only]').textContent = only === p.s ? 'Speak to everyone' : 'Speak only to them'; q('[data-l=big]').textContent = b ? 'Smaller' : 'Larger'; } };
    const drop = p => { p.pc.close(); p.tile.remove(); if (peers.get(p.s) === p) peers.delete(p.s); if (big === p.s) big = null; if (only === p.s) { only = null; voices(); } fit(); paint(); };
    async function admit(q) {
      const old = peers.get(q.s), pc = new RTCPeerConnection({iceServers:ice}), tile = document.createElement('div'), p = {s:q.s, name:q.name, key:q.key, pc, tile, hear:old?.hear, up:false};
      tile.className = 'tile'; tile.innerHTML = `<video autoplay playsinline></video><div class="wait"></div><div class="n"><b></b><button data-l="big"></button><button class="far" data-l="hear"></button><button class="far" data-l="only"></button><button class="far" data-l="out">Send out</button></div>`;
      p.film = tile.querySelector('video'); p.film.muted = !(p.hear ?? (all && !theka.on || p.s === big)); if (old) { old.pc.close(); old.tile.replaceWith(tile); } else $('.tiles').append(tile); peers.set(q.s, p);
      tile.onclick = e => { const l = e.target.closest('button')?.dataset.l || (e.target === p.film && 'big'); if (!l) return;
        if (l === 'big') { big = big === p.s ? null : p.s; if (!big) only = null; if (p.hand) { p.hand = false; tell(p.dc, {k:'hand'}); } fit(); return voices(); }
        if (l === 'hear') { p.hear = p.film.muted; return voices(); } if (l === 'only') { only = only === p.s ? null : p.s; return voices(); }
        if (l === 'out' && x.twice(e.target, 'Yes, send out')) { tell(p.dc, {k:'out'}); x.c.rpc('live_out', {l:id, s:p.s}).then(() => drop(p), () => {}); } };
      pc.ontrack = e => { if (p.film.srcObject !== e.streams[0]) p.film.srcObject = e.streams[0]; p.film.play().catch(() => { p.film.muted = true; p.film.play().catch(() => {}); paint(); }); };
      p.dc = channel(pc, m => { if (m.k === 'hand') p.hand = !!m.on; if (m.k === 'cam') p.dark = !m.on; if (m.k === 'bye') return drop(p); paint(); });
      p.dc.onopen = () => { fit(); voices(); if (theka.on) tell(p.dc, {k:'taal', id:theka.on.id, bpm:theka.on.bpm}); if (!cam.enabled) tell(p.dc, {k:'cam', on:false}); };
      pc.onconnectionstatechange = () => { if (!on) return; p.up = pc.connectionState === 'connected'; if (p.up) fit(); if (pc.connectionState === 'failed') p.lost = Date.now(); if (pc.connectionState === 'disconnected') p.lost ||= Date.now(); if (p.up) p.lost = 0; paint(); }; p.lost = 0; p.since = Date.now(); paint();
      try { await pc.setRemoteDescription(JSON.parse(q.offer)); p.video = pc.addTrack(cam, mine); p.audio = pc.addTrack(mic, mine); await pc.setLocalDescription(await pc.createAnswer()); const words = await whole(pc); if (on && peers.get(q.s) === p && !await call('live_answer', {l:id, s:q.s, k:q.key, words})) p.lost = 1; } catch (e) { console.warn(e); p.lost = 1; }
    }
    async function look() {
      if (!on || !me.here()) return close();
      try { const l = await call('live_room', {l:id}); if (!on) return; miss = 0; for (const q of l) if (q.offer && peers.get(q.s)?.key !== q.key) admit(q);
        const here = new Set(l.map(q => q.s)); for (const p of [...peers.values()]) if (p.lost && Date.now() - p.lost > 2e4 || !p.up && !here.has(p.s) && Date.now() - p.since > 2e4) drop(p);
      } catch (e) { console.warn(e); if (/not open/.test(e.message || '')) { close(); x.say('The live class was ended.'); return x.again(); } if (++miss === 4) $('#say').textContent = 'The internet is weak. Those who are here stay here, new ones wait.'; }
      timer = setTimeout(look, 2000);
    }
    const flip = (b, t, n) => { t.enabled = !t.enabled; b.setAttribute('aria-pressed', t.enabled); b.textContent = `${n} ${t.enabled ? 'on' : 'off'}`; };
    $('#mic').onclick = e => flip(e.target, mic, 'Microphone'); $('#cam').onclick = e => { flip(e.target, cam, 'Camera'); each({k:'cam', on:cam.enabled}); };
    $('#hear').onclick = e => { all = !all; for (const p of peers.values()) p.hear = undefined; e.target.setAttribute('aria-pressed', all); e.target.textContent = all ? 'Hearing everyone' : 'Hearing no one'; voices(); };
    $('#tl').onchange = e => { $('#bpm').value = TAALS.find(t => t.id === e.target.value)?.bpm || 80; };
    $('#play').onclick = async e => { const b = e.target; if (theka.on) { theka.stop(); each({k:'still'}); b.textContent = 'Play for everyone'; return voices(); } const n = Math.max(20, Math.min(320, +$('#bpm').value || 80)); $('#bpm').value = n; each({k:'taal', id:$('#tl').value, bpm:n}); b.textContent = 'Stop for everyone'; await theka.play($('#tl').value, n).catch(z => { b.textContent = 'Play for everyone'; x.say(x.why(z), true); }); voices(); };
    $('#end').onclick = async e => { if (!x.twice(e.target, 'Yes, end it for everyone')) return; if (await x.change(() => x.c.rpc('live_end', {l:id}), 'The live class is over.')) { each({k:'end'}); await wait(300); close(); await Cloud.classes(true).catch(() => {}); if (me.here()) location.hash = x.at('register'); } };
    ice = await ways(id); look();
  }

  // --- the student: look into the mirror, come in, dance ---
  async function door() {
    const me = x, on = x.k.live;
    if (!on) { put(`<p><a href="${x.at('days')}">← Lessons</a></p><p>No live class is open just now. This page looks again by itself.</p>`); let t; const ask = async () => { if (!me.here()) return; await Cloud.classes(true).catch(() => {}); if (!me.here()) return; if (Cloud.groups().find(g => g.id === me.k.id)?.live) return x.again(); t = setTimeout(ask, 10000); }; t = setTimeout(ask, 6000); close = () => clearTimeout(t); return; }
    put(`<div class="box form"><h2>Your class is live</h2><p>${x.esc(on.by)} will see and hear you. Other students will not, and nothing is recorded.</p><ul style="padding-left:20px"><li>Stand the device so that your whole body is in the picture.</li><li>Light from the front.</li></ul><div class="o"><button class="go" id="join">Join with camera and microphone</button></div></div>`);
    $('#join').onclick = async e => { const b = e.target; b.disabled = true; sound().then(() => Sound.ctx.resume()).catch(() => {}); let mine; try { mine = await devices(); } catch (z) { console.warn(z); b.disabled = false; return x.say(WHY(z), true); } if (!me.here()) return mine.getTracks().forEach(t => t.stop()); dance(on.id, mine, on.by); };
  }
  async function dance(id, mine, by) {
    const me = x, cam = mine.getVideoTracks()[0], mic = mine.getAudioTracks()[0], rest = awake(); let on = true, now = null, tries = 0, hand = false, watch;
    put(`<div class="room"><video autoplay playsinline></video><div class="wait" role="status"></div><div class="me"><video muted autoplay playsinline></video></div></div><p id="say" role="status"></p><div class="beat" aria-live="off"></div><div class="bar"><button class="dev" id="mic" aria-pressed="true">Microphone on</button><button class="dev" id="cam" aria-pressed="true">Camera on</button><button id="hand" aria-pressed="false">Raise hand</button><button id="loud" class="hide">Turn the sound on</button><button id="bye">Leave</button></div>`);
    const film = $('.room>video'), note = t => { const w = $('.wait'); if (w) w.textContent = t; }; $('.me video').srcObject = mine;
    const shut = () => { if (now) { now.pc.close(); now = null; } };
    close = () => { if (!on) return; on = false; clearInterval(watch); if (now) { tell(now.dc, {k:'bye'}); const {pc, key} = now; me.c.rpc('live_leave', {l:id, k:key}).then(() => {}, () => {}); setTimeout(() => pc.close(), 150); now = null; } mine.getTracks().forEach(t => t.stop()); theka.stop(); rest(); };
    const over = async t => { close(); await Cloud.classes(true).catch(() => {}); if (!me.here()) return; put(`<div class="box form"><h2>${t}</h2><div class="o"><a class="go" href="${x.at('days')}">To my lessons</a></div></div>`); };
    const hear = m => {
      if (m.k === 'taal') theka.play(String(m.id), m.bpm).catch(() => {}); if (m.k === 'still') theka.stop(); if (m.k === 'end') return over('The live class is over.'); if (m.k === 'out') return over('Your teacher has ended the class for you.');
      if (m.k === 'only') $('#say').textContent = m.on ? 'Your teacher speaks to you alone.' : m.others ? 'Your teacher is speaking to another student. Go on practising.' : '';
      if (m.k === 'size' && now) size(now.video, m.big ? 15e5 : 35e4, m.big ? 1 : 2.5); if (m.k === 'cam') note(m.on ? '' : 'Your teacher’s camera is off.'); if (m.k === 'hand') { hand = false; hands(); }
    };
    const hands = () => { const b = $('#hand'); b.setAttribute('aria-pressed', hand); b.textContent = hand ? 'Hand is up' : 'Raise hand'; };
    async function knock() {
      if (!on || !me.here()) return close(); const old = now;
      // the line broke because another device of this student took over, or the class ended: then this one does not knock again
      if (old?.knocked) { old.lost = Date.now(); try { const r = await call('live_look', {l:id, k:old.key}); if (!on || now !== old) return; if (!r.open) return over('The live class is over.'); if (!r.mine) return over('This device is no longer in the live class.'); } catch (e) { console.warn(e); return; } }
      shut(); tries++; note(tries > 1 ? 'Connecting again…' : `Knocking at ${by}’s door…`); const key = crypto.randomUUID(), pc = new RTCPeerConnection({iceServers:await ways(id)}); if (!on) return pc.close();
      const p = now = {pc, key, answered:0, lost:0, up:false}; p.dc = channel(pc, hear); p.dc.onopen = () => { if (!cam.enabled) tell(p.dc, {k:'cam', on:false}); if (hand) tell(p.dc, {k:'hand', on:true}); }; p.dc.onclose = () => { p.lost ||= Date.now() - 4000; };
      p.audio = pc.addTrack(mic, mine); p.video = pc.addTrack(cam, mine); pc.ontrack = e => { if (film.srcObject !== e.streams[0]) film.srcObject = e.streams[0]; film.play().catch(() => { film.muted = true; film.play().catch(() => {}); $('#loud').classList.remove('hide'); }); };
      pc.onconnectionstatechange = () => { if (now !== p) return; const s = pc.connectionState; if (s === 'connected') { p.up = true; p.lost = 0; tries = 0; note(''); } else if (s === 'failed') p.lost = 1; else if (s === 'disconnected') p.lost = Date.now(); };
      try { await pc.setLocalDescription(await pc.createOffer()); const words = await whole(pc); if (now !== p) return; await call('live_knock', {l:id, k:key, words}); p.knocked = true; }
      catch (e) { console.warn(e); if (now !== p) return; const w = e.message || ''; if (/sent out/.test(w)) return over('Your teacher has ended the class for you.'); if (/class full/.test(w)) return over('The live class is full.'); if (/not open/.test(w)) return over('The live class is over.'); p.lost = Date.now() + 4000; }
    }
    // looks after the connection: takes the answer, sees when the class ends, and knocks again when the line broke
    let busy = false, last = 0;
    watch = setInterval(async () => {
      if (!on) return; if (!me.here()) return close(); const p = now; if (busy || !p) return;
      if (p.lost && Date.now() - p.lost > 6000) return knock(); if (p.answered && !p.up && Date.now() - p.answered > 2e4) { if (tries >= 3) note('The two devices do not find each other. Please try another network, for example mobile data. Trying again…'); return knock(); }
      if (Date.now() - last < (p.answered ? 9000 : 900)) return; busy = true; last = Date.now();
      try { const r = await call('live_look', {l:id, k:p.key}); if (on && now === p) { if (!r.open) { busy = false; return over('The live class is over.'); } if (p.knocked && !r.mine) { busy = false; return over('This device is no longer in the live class.'); } if (r.answer && !p.answered) { p.answered = Date.now(); note('Coming in…'); await p.pc.setRemoteDescription(JSON.parse(r.answer)); } else if (!r.answer && !p.up) note(r.here ? `Knocking at ${by}’s door…` : 'Your teacher’s line is broken. Please wait a moment.'); } } catch (e) { console.warn(e); }
      busy = false;
    }, 500);
    const flip = (b, t, n) => { t.enabled = !t.enabled; b.setAttribute('aria-pressed', t.enabled); b.textContent = `${n} ${t.enabled ? 'on' : 'off'}`; };
    $('#mic').onclick = e => flip(e.target, mic, 'Microphone'); $('#cam').onclick = e => { flip(e.target, cam, 'Camera'); tell(now?.dc, {k:'cam', on:cam.enabled}); }; $('#hand').onclick = () => { hand = !hand; tell(now?.dc, {k:'hand', on:hand}); hands(); };
    $('#loud').onclick = e => { film.muted = false; film.play().catch(() => {}); e.target.classList.add('hide'); }; $('#bye').onclick = () => { close(); location.hash = x.at('days'); };
    knock();
  }
  return {open};
})();
