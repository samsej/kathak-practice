// Rachna Studio, writing down a recitation: the guru chooses a recording or recites now, likh.js makes a draft of the notation, and the guru corrects it beat by
// beat. studio.js fetches this file and hands over its side (s): {x, taal(), bpm(), text(), write(text), rows(), kept(blob, bpm), again()}.
// Nothing leaves this device here. A recording is stored for the class only when the guru saves the composition with "My whole recitation" as its voice.
// What it learns of a guru's voice stays in this browser too (IndexedDB kathak-ear, one entry for each account).
window.Lekha = (() => {
  let s, j = null, on = -1, free = () => {}, turn = 0;            // j: the recording in hand. on: the beat that is open. turn: only the latest work may write
  const $ = q => s?.x.box()?.querySelector(q), all = q => [...(s?.x.box()?.querySelectorAll(q) || [])], stop = () => { free(); free = () => {}; hush(); }; addEventListener('hashchange', stop); addEventListener('pagehide', stop);
  const need = () => Rachna.need('PADHANTS', 'Listen', 'Rehearse', 'Hear', 'Likh', 'LIKH_NET'), REST = 'ऽ', nap = ms => new Promise(r => setTimeout(r, ms));
  const open = side => { if (!s || s.key !== side.key) { stop(); j = null; on = -1; } s = side; };

  // --- what it has learned of this voice ---
  const base = () => new Promise((ok, no) => { const r = indexedDB.open('kathak-ear', 1); r.onupgradeneeded = () => r.result.createObjectStore('ear'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const store = async (mode, f) => { const d = await base(); try { return await new Promise((ok, no) => { const r = f(d.transaction('ear', mode).objectStore('ear')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); } finally { d.close(); } }, who = () => Log.who?.()?.id || 'me';
  const ear = async () => { try { const v = await store('readonly', o => o.get(who())); return v?.v === Likh.weights().v ? v : null; } catch { return null; } };
  async function teach(more, tell) {
    const old = await ear(), MOST = 9000, n = more.h[0].length; let y = [...(old ? old.y : []), ...more.y], h = new Float32Array(y.length * n); if (old) h.set(old.h); more.h.forEach((a, i) => h.set(a, (y.length - more.y.length + i) * n)); if (y.length > MOST) { h = h.slice((y.length - MOST) * n); y = y.slice(-MOST); }
    const head = await Likh.learn({h:y.map((_, i) => h.subarray(i * n, (i + 1) * n)), y}, {steps:1500, rate:.004, tell}); await store('readwrite', o => o.put({v:Likh.weights().v, y, h, head, bols:(old?.bols || 0) + more.bols, at:Date.now()}, who())); return head;
  }
  const knows = async () => { const b = $('#lkear'); if (!b) return; await need().catch(() => {}); const v = window.Likh && await ear(); if (!b.isConnected) return; b.innerHTML = v ? `<p class="soft" style="margin:0">It has learned your voice from ${v.bols} bols. This is kept on this device only.</p><div class="o"><button type="button" data-l="read">Read to it again</button><button type="button" data-l="forget">Forget my voice</button></div>`
    : '<p class="soft" style="margin:0"><b>Let it learn your voice first.</b> You read twenty short lines aloud, about two minutes, once on each device. Without this, more than half of the bols of a new voice come out wrong.</p><div class="o"><button type="button" data-l="read">Teach it my voice</button></div>'; };

  // --- the microphone. begin(time in the recording) once it runs; -> blob, or null when it was given up ---
  async function mic() {
    if (!window.MediaRecorder || !navigator.mediaDevices) { s.x.say('This browser cannot record. Choose a recording instead.', true); return null; } let m; const me = s.x;
    try { m = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}}); } catch (e) { me.say(e.name === 'NotAllowedError' ? 'The microphone is not allowed for this site. Allow it in the settings of your browser.' : 'No microphone found.', true); return null; }
    const off = () => m.getTracks().forEach(t => t.stop()); if (!me.here()) { off(); return null; } const type = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported(t)), r = new MediaRecorder(m, {mimeType:type, audioBitsPerSecond:160e3}), parts = [], ctx = new AudioContext(); let t0 = 0, gone = false; ctx.resume().catch(() => {});
    r.ondataavailable = e => e.data.size && parts.push(e.data); const over = new Promise(ok => r.onstop = ok), began = new Promise(ok => r.onstart = () => { t0 = performance.now(); ok(); }), shut = () => { off(); ctx.close().catch(() => {}); }, end = async () => { if (r.state !== 'inactive') r.stop(); await over; shut(); free = () => {}; return gone ? null : new Blob(parts, {type:type.split(';')[0]}); };
    free = () => { gone = true; if (r.state !== 'inactive') r.stop(); shut(); }; r.start(500); await began;
    const now = () => (performance.now() - t0) / 1000, tick = (at, high) => { const t = Math.max(ctx.currentTime, ctx.currentTime + at - now()), o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = high ? 1500 : 1000; g.gain.setValueAtTime(.4, t); g.gain.exponentialRampToValueAtTime(.001, t + .04); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .05); };
    return {now, tick, end, get off() { return gone; }, until:async t => { while (!gone && now() < t) await nap(Math.max(4, Math.min(60, (t - now()) * 1000))); return !gone; }};
  }

  // --- reciting now ---
  function recite() {
    const b = $('#lkmic'); if (!b) return; stop(); const t = s.taal();
    b.innerHTML = `<div class="lkbox"><h3>Recite now</h3><p class="soft">Say the whole of it, from the first bol to the last, near the microphone, in a quiet room and without tabla or music. The taal is ${s.x.esc(t.name)}; change it in part 2 if it is another.</p><div class="pickv"><label><input type="radio" name="lkhow" value="count" checked><span><b>Count me in</b><br><small>Four beats, then you begin on sam. The speed is known, so the draft is better.</small></span></label><label><input type="radio" name="lkhow" value="free"><span><b>I begin when I like</b><br><small>The speed is found from your voice.</small></span></label></div><div class="cols" id="lkset"><label>Beats a minute<input name="lkbpm" type="number" min="20" max="300" value="${s.bpm()}"></label><label class="lktick"><input type="checkbox" name="lkclick"> Keep clicking while I recite (only with headphones)</label></div><div id="lkear"></div><p class="big" id="lknow" aria-live="off"></p><div class="o"><button type="button" class="go" data-l="go">Start</button><button type="button" data-l="shut">Close</button></div></div>`; knows(); b.scrollIntoView({block:'nearest'});
  }
  async function go(b) {
    if (b.dataset.on) return b.stop?.(); const counted = $('[name=lkhow]:checked').value === 'count', bpm = Math.max(20, Math.min(300, +$('[name=lkbpm]').value || 80)), click = $('[name=lkclick]').checked, n = s.taal().n, big = $('#lknow'); b.dataset.on = 1; b.disabled = true; const m = await mic(); if (!b.isConnected) return m?.end(); b.disabled = false; if (!m) { delete b.dataset.on; return; }
    let done = false; b.textContent = 'Stop'; b.stop = () => { done = true; }; const q = 60 / bpm, sam = counted ? .5 + 4 * q : 0, hint = {};
    if (counted) { hint.bpm = bpm; hint.sam = sam; for (let i = 0; i < 4; i++) m.tick(.5 + i * q, !i); for (let i = 0; i < 4 && !done; i++) { if (!await m.until(.5 + i * q)) return; if (!big.isConnected) return m.end(); big.className = 'big'; big.textContent = 4 - i; } }
    for (let i = 0; !done && i < 3000; i++) { const t = sam + i * (counted ? q : .5); if (counted && click) m.tick(t, i % n === 0); if (!await m.until(t)) return; if (!big.isConnected) return m.end(); big.className = 'big now'; big.textContent = counted ? `Beat ${i % n + 1}` : `Listening, ${Math.floor(m.now() / 60)}:${String(Math.floor(m.now() % 60)).padStart(2, '0')}`; if (m.now() > 600) done = true; }
    const blob = await m.end(); if (!blob || !b.isConnected) return; $('#lkmic').innerHTML = ''; await start(blob, hint);
  }

  // --- reading to it, so that it learns the voice. Four beats a line, chosen so that every sound of the net comes several times ---
  const LINES = ['ता थै, थै तत्, आ थै, थै तत्', 'धा धिं, धिं धा, ना तिं, तिं ना', 'तिग् दा, दिग दिग, थै तत्, थै', 'ति र कि ट, त क ता, धा, ना', 'एक दो, तीन चार, पाँच छह, सात आठ', 'धि कि ट, धि कि ट, धा गे, ति ट', 'कत्, धे ता, त क थुं, गा', 'ग दि, ग न, ना गे, ति ट', 'नौ, त्राम, तू ना, कत्', 'धेत् धेत्, त्राम, थुं थुं, ता', 'धुम कि ट, त कि ट, त का, धा', 'तू ना, क ता, धा गे, तिं ना', 'आ थै, तिग् दा, दिग दिग, आ', 'एक दो, तीन चार, पाँच छह, सात आठ', 'नौ, धुम धुम, त्राम, गि ना', 'धे ता, गि न, रा धा, गा', 'थुं गा, त्राम, तू ना, धुम कि ट', 'तिग् दा, दिग, तत् तत्, आ', 'नौ, रा गि, कत्, धे ता', 'क ता, ग दि, ग न, धुम', 'धिं धिं, धा गे, तिं तिं, त्राम', 'आठ सात, छह पाँच, चार तीन, दो एक'];
  async function read(b) {
    if (b.dataset.on) return b.stop?.(); const box = $('#lkear'), me = ++turn, x = s.x; stop(); try { await need(); } catch { return x.say('This could not load. Please check the connection.', true); } if (!box.isConnected) return;
    box.innerHTML = '<h3>Read these lines aloud</h3><p class="soft">Each line has four beats. You hear two clicks, then read it on the beat, as you would recite it.</p><p class="big" lang="hi" id="lkline"></p><p class="soft" id="lkrom"></p><progress max="1" value="0"></progress><div class="o"><button type="button" data-l="unread">Stop</button></div>'; const line = $('#lkline'), rom = $('#lkrom'), bar = box.querySelector('progress'), q = .85, m = await mic(); if (!m) return knows(); box.scrollIntoView({block:'center'});
    const bols = []; try { for (let i = 0, t = 1; i < LINES.length; i++, t += 6.5 * q) {
      const cells = LINES[i].split(',').map(c => c.trim().split(' ')); line.className = 'big'; line.innerHTML = cells.map(c => `<span>${c.join('')}</span>`).join(' '); rom.textContent = cells.map(c => c.map(d => (Vani.word(d)?.parts || [d]).map(Vani.roman).join('')).join('')).join('  '); bar.value = i / LINES.length;
      m.tick(t, false); m.tick(t + q, false); if (!await m.until(t + 2 * q - .1)) return; if (!line.isConnected) return m.end(); line.className = 'big now'; cells.forEach((c, k) => { const p = c.flatMap(d => Vani.word(d)?.parts || [d]); p.forEach((d, h) => bols.push({t:t + (2 + k + h / p.length) * q, dev:d, say:Vani.roman(d)})); });
      for (let k = 0; k < 4; k++) { if (!await m.until(t + (2 + k) * q)) return; [...line.children].forEach((c, z) => c.classList.toggle('at', z === k)); } if (!await m.until(t + 6 * q)) return;
    }
    await m.until(m.now() + .4); const blob = await m.end(); if (!blob || !box.isConnected) return; line.textContent = ''; rom.textContent = 'Learning. This takes a moment…'; const got = await lesson(blob, bols, p => { bar.value = p; }); if (!box.isConnected || me !== turn) return; await knows(); x.say(got ? `Learned from ${got} bols.` : 'Too little was heard to learn from. Go closer to the microphone and read on the beat.', !got);
    } catch (e) { console.warn(e); await m.end().catch(() => {}); if (box.isConnected) { knows(); x.say('That did not work. Please try again.', true); } }
  }
  // a reading, every bol about where it should be -> learned. How many bols were found
  async function lesson(blob, bols, tell = () => {}) {
    const y = await Hear.samples(blob), H = await Likh.hear(y, {tell:p => tell(p * .5)}), P = H.peaks, near = t => { let b = null; for (const p of P) if (!b || Math.abs(p.t - t) < Math.abs(b.t - t)) b = p; return b; }; if (P.length < bols.length * .4) return 0; let best = -1, off = 0;
    for (let d = -.2; d < .5; d += .01) { let v = 0; for (const b of bols) v += Math.max(0, 1 - Math.abs(near(b.t + d).t - b.t - d) / .07); v -= Math.abs(d - .1) * bols.length * .1; if (v > best) { best = v; off = d; } }     // the way through loudspeaker and microphone takes a little time
    const used = new Set(), found = []; for (const b of bols) { const p = near(b.t + off); if (Math.abs(p.t - b.t - off) < .1 && !used.has(p)) { used.add(p); found.push({...b, t:p.t}); } } if (found.length < bols.length * .5) return 0;
    const e = await Likh.many(y, found); e.bols = found.length; await teach(e, p => tell(.5 + p * .5)); return found.length;
  }

  // --- from a recording to a draft ---
  // hint: {bpm, sam} when they are known
  async function start(blob, hint = {}) {
    const me = ++turn, x = s.x; stop(); const p = $('#lk'); if (!p) return; on = -1; p.innerHTML = '<div class="lkbox"><p role="status">Listening to the recitation…</p><progress max="1"></progress></div>'; p.scrollIntoView({block:'center'}); const bar = p.querySelector('progress');
    try {
      await need(); const y = await Hear.samples(blob); if (y.length > Likh.R * 600) throw Error('long'); const known = await ear(), H = await Likh.hear(y, {head:known?.head, tell:v => { bar.value = v * .85; }}); if (me !== turn || !x.here()) return;
      if (H.peaks.length < 4) throw Error('none'); const guess = Likh.speeds(H).map(v => v.bpm); if (j?.url) URL.revokeObjectURL(j.url); j = {blob, y, H, url:URL.createObjectURL(blob), hint, bpm:hint.bpm || guess[0] || 80, known:!!known, M:await phrases()}; await lay(me, v => { bar.value = .85 + v * .15; });
    } catch (e) { console.warn(e); if (me !== turn || !x.here()) return; j = null; p.innerHTML = `<div class="lkbox"><p>${e.message === 'long' ? 'This is longer than 10 minutes. Please send only the recitation.' : e.message === 'none' ? 'Hardly any bols were heard. Go closer to the microphone, or choose another recording.' : 'This recording could not be opened here. Try MP3, M4A or WAV, or recite now.'}</p></div>`; }
  }
  // what the site and this class have written so far
  async function phrases() {
    const l = []; for (const t of TAALS) for (const p of PADHANTS[t.id] || []) if (NOTATION[p.id] && !/^r-/.test(p.id)) try { const d = (p.double || 0) * t.n; l.push({ev:Vani.single(Vani.padhant(t, NOTATION[p.id])).map(e => d && e.t >= d ? {...e, t:d + (e.t - d) / 2} : e)}); } catch (e) { console.warn(p.id, e); }
    try { const o = s.x.need(await s.x.c.from('class_rachna').select('id,taal,d').eq('class_id', s.x.k.id).limit(80)); for (const r of o) { const t = TAALS.find(v => v.id === r.taal); if (t && Array.isArray(r.d?.rows)) l.push({ev:Vani.single(Rachna.layout(r)), by:3}); } } catch (e) { console.warn(e); } return Likh.phrases(l);
  }
  async function lay(me = ++turn, tell) {
    const {H, hint} = j; j.at = Likh.grid(H, {bpm:j.bpm, sam:hint.sam !== undefined && Math.abs(H.peaks[0].t - hint.sam) < .3 * 60 / j.bpm ? H.peaks[0].t : null}); const out = await Likh.write(H, j.at, j.M, {tell}); if (me !== turn || !s.x.here()) return; j.out = out; j.touched = false; j.taught = false;
    // the first sound is taken for sam, unless the count says that some beats were left out, or that it began before sam
    let gap = hint.sam === undefined ? 0 : Math.round((j.at[0] - hint.sam) * j.bpm / 60), from = 0; if (gap < 0) { from = -gap; gap = 0; } if (gap > 64) gap = 0; j.cells = [...Array.from({length:gap}, rest), ...out.map((o, i) => ({i, text:o.text, was:o.text, ok:false})).slice(from)]; j.real = 60 / mid(j.at.slice(1).map((t, i) => t - j.at[i])); send(); s.kept(j.blob, Math.round(j.real));
  }
  const mid = l => [...l].sort((a, b) => a - b)[l.length >> 1] || .75, rest = () => ({i:-1, text:REST, was:REST, ok:true}), read1 = rows => rows.flatMap(r => String(r).replace(/^[^:]*:/, '').split(/[,|]/).map(c => c.trim()).filter(Boolean));
  // the beats into the text of the studio, an avartan on each line
  function send() {
    const t = s.taal(), g = Vani.groups(t), l = [...j.cells]; while (l.length % t.n) l.push(rest()); j.cells = l; const rows = []; for (let a = 0; a < l.length; a += t.n) { let i = a; rows.push(g.map(n => Array.from({length:n}, () => l[i++].text).join(', ')).join(' | ')); }
    for (const c of l) for (const w of c.text.split(' ')) if (w !== REST && !Vani.word(w)) Vani.learn(w, w); j.quiet = true; s.write(rows.join('\n')); j.quiet = false; show();
  }
  // studio.js has drawn the sheet anew. The guru may have changed the text by hand: beats that are still the same keep their sound
  function drawn() {
    if (!j?.cells) return; const now = read1(s.rows()), old = j.cells; if (!j.quiet && now.join() !== (j.last || []).join()) {
      const same = (a, b) => a === b; let a = 0, z = 0; const was = j.last || []; while (a < Math.min(now.length, was.length) && same(now[a], was[a])) a++; while (z < Math.min(now.length, was.length) - a && same(now[now.length - 1 - z], was[was.length - 1 - z])) z++;
      j.cells = now.map((t, k) => k < a ? old[k] : k >= now.length - z ? old[k - now.length + was.length] : now.length === was.length ? {...old[k], text:t, ok:true} : {i:-1, text:t, was:t, ok:true}).map(c => c || rest()); j.touched = true;
    }
    j.last = now; now.forEach((t, k) => { if (j.cells[k]) j.cells[k].text = t; }); on = -1; paint(); if (!j.quiet) show();
  }
  const doubt = c => c.i >= 0 && !c.ok && j.out[c.i].sure < Likh.DOUBT, left = () => j.cells.filter(doubt).length;
  function paint() { all('#sheet .c').forEach((el, k) => { const c = j.cells[k]; if (!c) return; el.dataset.beat = k; el.tabIndex = 0; el.setAttribute('role', 'button'); el.classList.toggle('doubt', doubt(c)); el.classList.toggle('open', k === on); el.setAttribute('aria-label', `Beat ${k % s.taal().n + 1}, ${c.text}${doubt(c) ? ', doubtful' : ''}. Correct it`); }); }
  function show() {
    const p = $('#lk'); if (!p || !j?.cells) return; const n = left(), of = j.cells.filter(c => c.i >= 0).length, keepOpen = p.querySelector('details')?.open, a = p.querySelector('audio'), playing = a && !a.paused;
    const words = `<p role="status" style="margin:0"><b>A first draft, ${of} beats at about ${Math.round(j.real)} a minute.</b> ${n ? `${n} ${n === 1 ? 'beat is' : 'beats are'} doubtful and marked with a question mark. Tap a beat to hear it and correct it.` : 'No beat is marked doubtful any more. Compare it once more with the recording.'}</p>`;
    if (p.querySelector('.lkdraft')) { p.querySelector('.lkdraft').innerHTML = words; p.querySelector('[data-l=next]').disabled = !n; p.querySelector('[data-l=learn]').disabled = !!j.taught; return; } if (playing) return;
    p.innerHTML = `<div class="lkbox"><div class="lkdraft">${words}</div><audio controls src="${j.url}"></audio><p class="soft" style="margin:0"><b>The site mishears</b>, also where no mark stands.${j.known ? '' : ' It does not know your voice yet; teach it once with “Recite now”, and drafts get better.'} Check every beat before students see it.</p><div class="o"><button type="button" class="go" data-l="next"${n ? '' : ' disabled'}>Next doubtful beat</button><a class="go" style="background:none" href="${j.url}" download="recitation.${/mp4|m4a/.test(j.blob.type) ? 'm4a' : /webm/.test(j.blob.type) ? 'webm' : /wav/.test(j.blob.type) ? 'wav' : /mpeg|mp3/.test(j.blob.type) ? 'mp3' : 'audio'}">Keep the sound file</a></div>
      <details${keepOpen ? ' open' : ''}><summary>The beats are wrong, or all is right</summary><p><b>Speed.</b> Twice as many beats as there should be, or only half? This writes the draft again, and your corrections to it are lost.</p><div class="o"><button type="button" data-l="half">Half as many beats</button><button type="button" data-l="twice">Twice as many</button><label style="margin:0">Beats a minute<input name="lkspeed" type="number" min="20" max="300" value="${Math.round(j.real)}"></label><button type="button" data-l="anew">Write it again</button></div><p><b>Sam.</b> The first bol is taken for sam. If another beat is sam, tap it and press “Sam is here”.</p><p><b>All is right now?</b> Then the site can learn your voice from this piece, on this device only. Press it only when every beat is right, and only for your own voice.</p><div class="o"><button type="button" data-l="learn">Learn my voice from this</button></div></details></div>`;
  }

  // --- one beat ---
  let ctx = null, src = null; function hush() { try { src?.stop(); } catch {} src = null; }
  async function sound(k, wide = 0) {
    const c = j.cells[k]; if (!c || c.i < 0) return; hush(); const a = Math.max(0, j.at[Math.max(0, c.i - wide)] - .04), z = j.at[Math.min(j.at.length - 1, c.i + 1 + wide)] + .03, x = j.y.slice(Math.round(a * Likh.R), Math.round(z * Likh.R)); if (!x.length) return; let m = .05; for (const v of x) m = Math.max(m, Math.abs(v)); const f = 200; for (let i = 0; i < x.length; i++) x[i] *= .8 / m * Math.min(1, i / f, (x.length - i) / f);
    ctx ||= new AudioContext(); await ctx.resume().catch(() => {}); const b = ctx.createBuffer(1, x.length, Likh.R); b.copyToChannel(x, 0); src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start();
  }
  function look(k, play = true, focus = false) {
    const c = j?.cells[k], el = $(`#sheet .c[data-beat="${k}"]`); if (!c || !el) return; $('#lkbeat')?.remove(); on = k; paint(); const n = s.taal().n, o = c.i >= 0 ? j.out[c.i] : null, x = s.x, d = document.createElement('div'); d.id = 'lkbeat'; d.className = 'lkbox';
    const say = t => t === REST ? 'silence' : t.split(' ').map(w => w === REST ? '–' : (Vani.word(w)?.parts || [w]).map(Vani.roman).join('')).join(' '), choices = [...new Set([...(o ? [o.text, ...o.other] : []), REST])].filter(t => t !== c.text).slice(0, 6);
    d.innerHTML = `<h3>Avartan ${Math.floor(k / n) + 1}, beat ${k % n + 1}: <span lang="hi">${x.esc(c.text === REST ? '' : c.text)}</span> ${x.esc(say(c.text))}</h3>${o ? '<div class="o"><button type="button" data-l="play">Hear this beat</button><button type="button" data-l="wide">With the beats beside it</button></div>' : '<p class="soft">No sound belongs to this beat.</p>'}${choices.length ? `<p style="margin:10px 0 4px">${o ? 'Or was it one of these?' : 'Change it to'}</p><div class="keys">${choices.map(t => `<button type="button" data-l="pick" data-t="${x.esc(t)}">${t === REST ? 'Silence' : `<span lang="hi">${x.esc(t)}</span> ${x.esc(say(t))}`}</button>`).join('')}</div>` : ''}<div class="o"><label style="margin:0;flex:1 1 200px">Write what is said<input name="lkw" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="for example ti ta or tirakita"></label><button type="button" data-l="set">Use this</button></div><div class="o"><button type="button" class="go" data-l="right">It is right</button><button type="button" data-l="next">Next doubtful beat</button></div><div class="o lkmore"><button type="button" class="text" data-l="sam">Sam is here</button><button type="button" class="text" data-l="from">It begins here</button><button type="button" class="text" data-l="to">It ends here</button><button type="button" class="text" data-l="shutbeat">Close</button></div>`;
    el.closest('.av').after(d); d.scrollIntoView({block:'nearest'}); if (focus) d.querySelector('button').focus({preventScroll:true}); if (play) sound(k);
  }
  const next = () => { const l = j.cells, n = l.length; for (let i = 1; i <= n; i++) if (doubt(l[(on + i + n) % n])) return look((on + i + n) % n, true, true); on = -1; $('#lkbeat')?.remove(); paint(); s.x.say('No doubtful beat is left.'); };
  // t is what this beat is. The same mistake elsewhere is offered, never changed silently
  function set(k, t) {
    const c = j.cells[k], was = c.text; c.text = t; c.ok = true; j.touched = true; j.taught = false; const twins = j.cells.filter(o => o !== c && !o.ok && o.i >= 0 && o.text === was && j.out[o.i].other.includes(t)); send(); if (!twins.length || t === was) return next(); look(k, false); const p = document.createElement('p'); p.innerHTML = `<b>Changed.</b> ${twins.length === 1 ? 'One other beat was' : twins.length + ' other beats were'} written the same way. <button type="button" class="text" data-l="twins">Change ${twins.length === 1 ? 'it' : 'them'} too</button>`; $('#lkbeat h3').after(p); j.twins = {l:twins, t};
  }
  // what is typed, as the notation writes it: 'ti ta' -> 'ति ट'. null when it is not a bol
  function typed(v) { v = v.replace(/[,|:\n]/g, ' ').trim(); if (!v) return null; if (/^[-–ऽ\s]+$/.test(v)) return REST; const L = Vani.lay({taal:s.taal(), text:v + ','}), r = L.events.length && !L.unknown.length ? read1(Vani.write(s.taal(), L)) : []; return r[0] || null; }

  async function act(b) {
    const a = b.dataset.l, k = on; if (a === 'go') return go(b); if (a === 'shut') { stop(); $('#lkmic').innerHTML = ''; return; } if (a === 'read') return read(b); if (a === 'unread') { stop(); return knows(); } if (a === 'forget') { if (!s.x.twice(b, 'Yes, forget it')) return; await store('readwrite', o => o.delete(who())).catch(() => {}); return knows(); }
    if (!j?.cells) return; if (a === 'next') return next(); if (a === 'play') return sound(k); if (a === 'wide') return sound(k, 1); if (a === 'shutbeat') { on = -1; $('#lkbeat').remove(); return paint(); } if (a === 'pick') return set(k, b.dataset.t); if (a === 'right') { j.cells[k].ok = true; show(); return next(); }
    if (a === 'set') { const i = $('[name=lkw]'), t = typed(i.value); if (!t) { i.focus(); return s.x.say(i.value.trim() ? 'This is not a bol the site knows. Write it in part 1, and it asks how it is counted.' : 'Write the bol first.', true); } return set(k, t); }
    if (a === 'twins') { for (const c of j.twins.l) { c.text = j.twins.t; c.ok = true; } send(); return next(); }
    if (a === 'from' || a === 'to') { j.cells = a === 'from' ? j.cells.slice(k) : j.cells.slice(0, k + 1); j.touched = true; return send(); }
    if (a === 'sam') { const n = s.taal().n, l = j.cells.findIndex(c => c.text !== REST); let c = j.cells.slice(Math.max(0, l)), at = k - Math.max(0, l); if (at < 0) return; const gap = (n - at % n) % n; j.cells = [...Array.from({length:gap}, rest), ...c]; while (j.cells.length > n && j.cells.slice(-n).every(c => c.i < 0)) j.cells.length -= n; j.touched = true; return send(); }
    if (a === 'half' || a === 'twice' || a === 'anew') { if (j.touched && !s.x.twice(b, 'Yes, lose my corrections')) return; const v = a === 'half' ? j.real / 2 : a === 'twice' ? j.real * 2 : +$('[name=lkspeed]').value; if (!(v >= 20 && v <= 300)) return s.x.say('A speed between 20 and 300, please.', true); j.bpm = v; b.disabled = true; try { await lay(); $('#lk').innerHTML = ''; show(); } finally { b.disabled = false; } return; }
    if (a === 'learn') {
      if (j.busy) return; const l = j.cells, bols = []; l.forEach((c, i) => { if (c.i < 0 || c.text === REST) return; const w = c.text.split(' ').flatMap(d => d === REST ? [d] : Vani.word(d)?.parts || [d]), t = j.at[c.i], q = j.at[c.i + 1] - t; w.forEach((d, h) => { if (d !== REST) bols.push({t:t + h / w.length * q, dev:d, say:Vani.roman(d)}); }); }); if (bols.length < 20) return s.x.say('That is too short to learn from.', true); j.busy = true; b.textContent = 'Learning…'; const me = s.x;
      try { const e = await Likh.examples(j.y, bols); e.bols = bols.length; await teach(e); if (j) j.taught = j.known = true; if (me.here()) me.say(`Learned from ${bols.length} bols. The next draft will know your voice better.`); } catch (e) { console.warn(e); me.say('That did not work. Please try again.', true); } finally { if (j) j.busy = false; if (b.isConnected) { b.textContent = 'Learn my voice from this'; b.disabled = !!j?.taught; } }
    }
  }
  // the second of every beat of the notation in the recording, for setting it exactly on the beat; null when beats in between were put in or taken out by hand
  function times(blob, beats) {
    if (!j?.cells || j.blob !== blob || j.cells.length < beats) return null; const l = j.cells.slice(0, beats), a = l.findIndex(c => c.i >= 0); let z = a; if (a < 0) return null; while (l[z + 1]?.i === l[z].i + 1) z++; if (l.slice(z + 1).some(c => c.i >= 0)) return null; const q = 60 / j.real, t = Array.from({length:beats + 1}, (_, k) => k < a ? j.at[l[a].i] - (a - k) * q : k <= z + 1 ? j.at[l[a].i + k - a] : j.at[l[z].i + 1] + (k - z - 1) * q); return {at:t, bpm:Math.round(j.real)};
  }
  return {open, recite, start, act, drawn, look, times, again:() => j?.cells && send(), drop:() => { turn++; stop(); if (j?.url) URL.revokeObjectURL(j.url); j = null; }, get on() { return !!j?.cells; }, LINES, lesson, get j() { return j; }};
})();
