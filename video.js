// Videos in a class, #class--<class>--videos--<video>: a student records or chooses one and sends it; a teacher stops it at a moment,
// puts a ring on the picture, says what to correct, and sends the answer. class.js fetches this file when the tab is opened and
// hands over what it needs (x). Who may see what is decided in the database and its private store (tools/class.sql), not here.
window.Films = (() => {
  const MOST = 180, ROOM = 47e6, DAY = 864e5, KEEP = 30;      // seconds, bytes, days after the answer
  const TAGS = [['pose', 'Pose'], ['hands', Dance.kathak ? 'Hands, mudra' : 'Hastas'], ['feet', 'Footwork'], ['taal', Dance.taal], ['face', 'Expression'], ['good', 'Well done'], ['other', 'Other']], tag = v => TAGS.find(t => t[0] === v)?.[1] || '';
  const CSS = `#fm .stage{position:relative;background:#1d1026;border-radius:16px;overflow:hidden;width:fit-content;max-width:100%;margin:0 auto}#fm .stage video{display:block;max-width:100%;max-height:min(68vh,640px)}#fm .stage.cam video{width:min(100%,900px);min-height:200px}#fm .flip video{transform:scaleX(-1)}#fm .tap{position:absolute;inset:0;width:100%;height:100%;min-height:0;padding:0;border:0;border-radius:0;background:none;cursor:pointer}#fm .aim .tap{cursor:crosshair}
#fm .ring{position:absolute;width:19%;aspect-ratio:1;translate:-50% -50%;border:4px solid #ffd257;border-radius:50%;box-shadow:0 0 0 2px #1d1026,inset 0 0 0 2px #1d1026;pointer-events:none;box-sizing:border-box}#fm .big{position:absolute;inset:0;display:grid;place-items:center;font:700 110px/1 Mukta,sans-serif;color:#fff;text-shadow:0 2px 18px #000;pointer-events:none}#fm .rec{position:absolute;left:12px;top:12px;background:#1d1026cc;color:#fff;border-radius:12px;padding:3px 12px;font-weight:700}#fm .rec::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;background:#ff5a5a;margin-right:8px}
#fm .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0 4px}#fm .bar button{min-height:44px;padding:0 14px}#fm .bar output{font-variant-numeric:tabular-nums;margin-left:auto}#fm .bar [aria-pressed=true]{background:var(--deep);color:var(--on);border-color:var(--deep)}#fm .line{position:relative;height:44px}#fm .line input{position:absolute;inset:0;width:100%;height:44px;min-height:0;margin:0;padding:0;border:0;background:none;accent-color:var(--accent)}#fm .line i{position:absolute;top:1px;width:4px;height:11px;margin-left:-2px;border-radius:2px;background:var(--alta);pointer-events:none}#fm .line i.good{background:var(--ok)}
#fm .two{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px;align-items:start}#fm .marks{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}#fm .marks li{display:flex;gap:6px;align-items:start}#fm .marks li>button:first-child{flex:1;display:block;text-align:left;font-weight:400;line-height:1.35;padding:9px 13px;border-radius:14px;background:var(--row);color:var(--ink);overflow-wrap:anywhere}#fm .marks [aria-current]{border-color:var(--ink);background:var(--panel)}#fm .marks b{display:block}
#fm .kinds{display:flex;flex-wrap:wrap;gap:7px;border:0;margin:0 0 12px;padding:0}#fm .kinds legend{font-weight:700;padding:0;margin-bottom:5px}#fm .kinds label{margin:0;font-weight:500;position:relative}#fm .kinds input{position:absolute;opacity:0;width:100%;height:100%;min-height:0;margin:0;cursor:pointer}#fm .kinds span{display:flex;align-items:center;min-height:42px;padding:0 13px;border:1.5px solid var(--edge);border-radius:21px;background:var(--card)}#fm .kinds :checked+span{background:var(--deep);color:var(--on);border-color:var(--deep);font-weight:700}#fm .kinds :focus-visible+span{outline:3px solid var(--accent);outline-offset:2px}
#fm progress{width:100%;height:14px;accent-color:var(--accent)}#fm .answer{white-space:pre-line;overflow-wrap:anywhere}#fm .tips{margin:0 0 14px;padding-left:20px}#fm .hide{display:none!important}
@media(max-width:899px){#fm .two{grid-template-columns:minmax(0,1fr)}#fm .stage video{max-height:52vh}}`;
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, wait = ms => new Promise(ok => setTimeout(ok, ms));
  const COLS = 'id,class_id,student_id,title,u,note,secs,kind,at,ready,kept,say,again,by_name,reviewed,seen';
  let x, stop = () => {}, kept = null;                        // stop: lets go of the camera, a player or a recorder. kept: the last video that was fetched
  addEventListener('hashchange', () => stop()); addEventListener('pagehide', () => stop());
  const $ = s => x.box()?.querySelector(s), put = h => { stop(); stop = () => {}; x.box().innerHTML = `<div id="fm">${h}</div>`; };
  const teacher = () => x.k.role !== 'student', store = () => x.c.storage.from('class-videos');

  const dress = () => { if (!document.querySelector('#fmcss')) { const s = document.createElement('style'); s.id = 'fmcss'; s.textContent = CSS; document.head.append(s); } };
  // another page may borrow the camera (check.js): {most: seconds, size: [width, height, pictures a second], bits, back(), done(blob, seconds)}
  let way = null; const film = (ctx, how) => { x = ctx; way = how; dress(); if (!type()) { x.say('This browser cannot record a video. Choose a file instead.', true); return; } camera('user'); };
  async function open(ctx) {
    x = ctx; way = null; stop(); stop = () => {}; dress();
    return x.id === 'new' ? (teacher() ? list() : fresh()) : x.id ? one() : list();
  }

  // --- the list ---
  async function list() {
    const me = x; let q = x.c.from('class_videos').select(COLS).eq('class_id', x.k.id); if (!teacher()) q = q.eq('student_id', x.k.seat);
    let l = x.need(await q.order('at', {ascending:false}).limit(300)); if (!me.here()) return;
    if (!teacher()) await tidy(l.filter(v => !v.ready)); if (!me.here()) return;
    if (teacher()) sweep(l.filter(v => v.kept && v.reviewed && Date.now() - new Date(v.reviewed) > KEEP * DAY));
    l = l.filter(v => v.ready && (!teacher() || x.shown(v.student_id)));
    const row = v => `<li><span><a href="${x.at('videos', v.id)}">${x.esc(v.title)}</a><small>${x.esc([teacher() ? x.name(v.student_id) : '', x.date(v.at), clock(v.secs), v.kept ? '' : 'video deleted, words kept'].filter(Boolean).join(', '))}</small></span><span class="tag">${v.reviewed ? (teacher() ? 'Answered' : v.seen ? 'Answered' : 'New answer') + (v.again ? ', once more' : '') : teacher() ? 'New' : 'Waiting for your teacher'}</span></li>`, rows = l => `<ul class="reg">${l.map(row).join('')}</ul>`;
    const open_ = l.filter(v => !v.reviewed), done = l.filter(v => v.reviewed);
    put(teacher() ? `<div class="pick">${x.pick()}</div><h2>Waiting for you</h2>${open_.length ? rows(open_.reverse()) : '<p class="soft">Nothing new. Students send a video from Learning, under Coaching.</p>'}${done.length ? `<h2>Answered</h2>${rows(done)}<p class="soft">A video is deleted ${KEEP} days after the answer, to make room. Your words stay.</p>` : ''}`
      : `<p>Film yourself, and your teacher shows you, moment by moment, what to correct.</p><div class="o" style="margin-bottom:20px"><a class="go" href="${x.at('videos', 'new')}">Send a video</a></div>${l.length ? rows(l) : ''}<p class="soft">Only you and the teachers of your class can watch your videos. They are deleted ${KEEP} days after the answer, the words stay.</p>`);
  }
  // a sending that broke off: when the file did arrive it counts, else the entry goes
  async function tidy(l) { for (const v of l) if (Date.now() - new Date(v.at) > 36e5) { const r = await x.c.rpc('video_ready', {v:v.id}); if (!r.error) v.ready = true; else if (r.error.message === 'no file') await x.c.from('class_videos').delete().eq('id', v.id); } }
  async function sweep(l) { for (const v of l) { const r = await store().remove([Cloud.reel(v)]); if (!r.error) await x.c.rpc('video_gone', {v:v.id}); } }

  // --- a new video ---
  const type = () => ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(t => window.MediaRecorder?.isTypeSupported?.(t));
  const rate = secs => Math.min(25e5, Math.floor(ROOM * .9 * 8 / secs) - 96e3);
  // records a stream until end() is called; gives the finished video
  function tape(stream, bits) {
    const parts = [], t = type(), r = new MediaRecorder(stream, {mimeType:t, videoBitsPerSecond:bits, audioBitsPerSecond:96e3}), done = new Promise((ok, no) => { r.ondataavailable = e => e.data.size && parts.push(e.data); r.onstop = () => ok(new Blob(parts, {type:t.split(';')[0]})); r.onerror = e => no(e.error || new Error('recorder')); });
    r.start(1000); return {r, end:() => { if (r.state !== 'inactive') r.stop(); return done; }};
  }
  function fresh() {
    if (!type()) return put(`<h2>Send a video</h2><p>This browser cannot record or prepare a video. Please use a newer version of Safari, Chrome, Edge or Firefox.</p>`);
    put(`<p><a href="${x.at('videos')}">← All videos</a></p><div class="box form"><h2>Send a video</h2><ul class="tips"><li>Your whole body in the picture, feet and raised hands too.</li><li>Light from the front, a plain wall behind you.</li><li>Say or play the ${x.esc(Dance.taal.toLowerCase())} loud enough to be heard.</li><li>At most ${MOST / 60} minutes. One piece in each video.</li></ul><div class="o"><button class="go" data-v="cam">Record now</button><button data-v="pick">Choose a video</button></div><input type="file" accept="video/*" class="hide" id="file"></div>`);
    $('[data-v=cam]').onclick = () => camera('user'); $('[data-v=pick]').onclick = () => $('#file').click();
    $('#file').onchange = e => e.target.files[0] && chosen(e.target.files[0]);
  }
  async function camera(face) {
    const me = x, most = way?.most || MOST, home = way?.back || fresh; let s; put('<p>Your browser asks whether this site may use the camera and the microphone. Please allow both.</p>');
    try { s = await navigator.mediaDevices.getUserMedia({video:{facingMode:face, width:{ideal:way?.size[0] || 1280}, height:{ideal:way?.size[1] || 720}, frameRate:{ideal:way?.size[2] || 30}}, audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:false}}); }
    catch (e) { console.warn(e); if (!me.here()) return; home(); return x.say(e.name === 'NotAllowedError' ? 'The camera is not allowed for this site. Allow it in the settings of your browser, or choose a video.' : 'No camera and microphone found. You can choose a video instead.', true); }
    if (!me.here()) return s.getTracks().forEach(t => t.stop());
    const phone = matchMedia('(pointer:coarse)').matches;
    put(`<div class="stage cam${face === 'user' ? ' flip' : ''}"><video muted autoplay playsinline></video><span class="big" aria-live="assertive"></span><span class="rec hide"></span></div><div class="bar"><button class="go" data-v="go">Start</button>${phone ? '<button data-v="turn">Other camera</button>' : ''}<button data-v="no">Cancel</button><span class="soft">There are five seconds to step back.</span></div>`);
    const v = $('video'), big = $('.big'), rec = $('.rec'), go = $('[data-v=go]'); v.srcObject = s; let on = true, tp, lock, begun = 0, tick;
    const off = () => { on = false; clearInterval(tick); s.getTracks().forEach(t => t.stop()); lock?.release?.().catch(() => {}); if (tp?.r.state === 'recording') tp.end(); }; stop = off;
    $('[data-v=no]').onclick = home; if (phone) $('[data-v=turn]').onclick = () => camera(face === 'user' ? 'environment' : 'user');
    const end = async () => { if (!tp || go.disabled) return; go.disabled = true; clearInterval(tick); const secs = Math.min(most, (performance.now() - begun) / 1000), blob = await tp.end(); if (on && me.here()) way ? way.done(blob, secs) : ready(blob, secs); };
    go.onclick = async () => {
      if (tp) return end(); go.disabled = true; phone && $('[data-v=turn]').remove(); navigator.wakeLock?.request('screen').then(w => on ? lock = w : w.release(), () => {});
      for (let n = 5; n; n--) { big.textContent = n; await wait(1000); if (!on) return; } big.textContent = '';
      try { tp = tape(s, way?.bits || 2e6); } catch (e) { console.warn(e); home(); return x.say('Recording does not work in this browser. Choose a video instead.', true); }
      begun = performance.now(); go.textContent = 'Stop'; go.disabled = false; rec.classList.remove('hide');
      tick = setInterval(() => { const n = (performance.now() - begun) / 1000; rec.textContent = `${clock(n)} of ${clock(most)}`; if (n >= most) end(); }, 250); rec.textContent = clock(0);
    };
  }
  // the length of a file; some recordings name none until one jumps to their end
  const length = v => new Promise((ok, no) => { const see = () => { if (Number.isFinite(v.duration)) return ok(v.duration); v.ondurationchange = () => { if (Number.isFinite(v.duration)) { v.ondurationchange = null; v.currentTime = 0; ok(v.duration); } }; v.currentTime = 1e7; }; v.onerror = () => no(new Error('unreadable')); if (v.readyState) see(); else v.onloadedmetadata = see; });
  async function chosen(file) {
    const me = x, url = URL.createObjectURL(file), v = document.createElement('video'); v.playsInline = true; v.preload = 'auto'; v.src = url; x.say('Opening the video…'); let secs;
    try { secs = await Promise.race([length(v), wait(15000).then(() => { throw Error('slow'); })]); if (!v.videoWidth) throw Error('no picture'); } catch (e) { console.warn(e); URL.revokeObjectURL(url); return x.say('This browser cannot open that video. Try another one, or record it here.', true); }
    if (!me.here()) return URL.revokeObjectURL(url);
    if (secs > MOST + 1) { URL.revokeObjectURL(url); return x.say(`This video is ${clock(secs)} long. Please cut it to ${MOST / 60} minutes at most, or send it in parts.`, true); }
    ready(file, secs, true);
  }
  // look at it once more, name it, send it. raw: a file from the device, which is made smaller and rid of its place and date first
  function ready(blob, secs, raw) {
    const url = URL.createObjectURL(blob), plan = (Array.isArray(x.k.plan) ? x.k.plan : []).filter(p => p && typeof p.u === 'string' && x.INSIDE.test(p.u)); let done = null, going = false;
    put(`<form id="vf"><div class="two"><div><div class="stage"><video controls playsinline></video></div></div><div class="box"><h2>Send it to your teacher</h2><label>What is it?<input name="title" required maxlength="120" placeholder="for example Tatkar in Teentaal"></label><label>Page of this site<select name="u"><option value="">None</option>${plan.length ? `<optgroup label="Your practice">${x.options(plan.map(p => [p.u, p.n || p.u]))}</optgroup>` : ''}${x.pages().map(([g, l]) => `<optgroup label="${x.esc(g)}">${x.options(l)}</optgroup>`).join('')}</select></label><label>What should your teacher look at?<small>You can leave this empty.</small><textarea name="note" maxlength="1000"></textarea></label><div class="o"><button class="go">Send</button><button type="button" data-v="no">Start again</button></div><div class="hide" id="run"><p id="runs" role="status"></p><progress max="1" value="0" aria-labelledby="runs"></progress></div></div></div></form>`);
    const v = $('video'), form = $('#vf'), go = $('.go'); v.src = url; let halt = null; length(v).catch(() => {});
    const away = e => e.preventDefault(); stop = () => { halt?.(); URL.revokeObjectURL(url); removeEventListener('beforeunload', away); };
    $('[data-v=no]').onclick = fresh; form.u.onchange = () => { if (!form.title.value.trim() && form.u.value) form.title.value = form.u.selectedOptions[0].textContent.slice(0, 120); };
    form.onsubmit = async e => {
      e.preventDefault(); if (going || !form.title.value.trim()) return; going = true; go.disabled = $('[data-v=no]').disabled = true; v.pause(); addEventListener('beforeunload', away); const me = x, bar = $('progress'), says = $('#runs'); $('#run').classList.remove('hide'); let off = false, id = null;
      try {
        if (raw && !done) { says.textContent = `Preparing the video. This takes as long as the video itself, ${clock(secs)}. Please keep this page open.`; done = await copy(url, secs, n => bar.value = n, h => halt = h); }
        const film = done || blob; halt = null; if (film.size > ROOM) throw Error('size');
        says.textContent = 'Sending. Please keep this page open.'; bar.value = 0; id = crypto.randomUUID(); const row = {id, class_id:x.k.id, student_id:x.k.seat, title:form.title.value.trim(), u:form.u.value, note:form.note.value.trim(), secs:Math.max(.1, Math.min(200, Math.round(secs * 10) / 10)), bytes:film.size, kind:/mp4/.test(film.type) ? 'mp4' : 'webm'};
        x.need(await x.c.from('class_videos').insert(row)); await send(Cloud.reel(row), film, n => bar.value = n, h => halt = h); x.need(await x.c.rpc('video_ready', {v:id})); id = null;
        removeEventListener('beforeunload', away); if (me.here()) { x.say('Sent. Your teacher sees it now.'); location.hash = x.at('videos'); }
      } catch (z) {
        console.warn(z); off = z.message === 'left'; if (id) me.c.from('class_videos').delete().eq('id', id).then(() => {}, () => {}); removeEventListener('beforeunload', away); if (off || !me.here()) return;
        says.textContent = ''; $('#run').classList.add('hide'); x.say({size:'This video is too large. Please send a shorter one.', prepare:'This video could not be prepared here. Try another browser, or record it on this page.'}[z.message] || (z.message === 'send' ? 'Sending broke off. The video is still here: press Send again.' : x.why(z)), true);
        going = false; go.disabled = $('[data-v=no]').disabled = false;
      }
    };
  }
  // plays the file once, unheard, and records it anew: at most 1280 pixels, small enough to travel, with nothing in it but picture and sound
  async function copy(url, secs, tell, halts, {side = 1280, bits = rate(secs), fps = 30, from = 0} = {}) {
    const v = document.createElement('video'), draw = document.createElement('canvas'), a = new AudioContext(); let tp, gone = false, raf = 0, watch; v.playsInline = true; v.src = url;
    halts(() => { gone = true; v.pause(); });
    try {
      await a.resume(); await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(Error('prepare')); }); if (from) await new Promise(ok => { v.onseeked = ok; v.currentTime = from; }); const f = Math.min(1, side / Math.max(v.videoWidth, v.videoHeight)), even = n => Math.max(2, Math.round(n * f / 2) * 2); draw.width = even(v.videoWidth); draw.height = even(v.videoHeight);
      const g = draw.getContext('2d', {alpha:false}), out = a.createMediaStreamDestination(), paint = () => g.drawImage(v, 0, 0, draw.width, draw.height); a.createMediaElementSource(v).connect(out); paint();
      const next = () => { paint(); tell(Math.min(1, (v.currentTime - from) / secs)); raf = v.requestVideoFrameCallback ? v.requestVideoFrameCallback(next) : requestAnimationFrame(next); };
      tp = tape(new MediaStream([...draw.captureStream(fps).getVideoTracks(), ...out.stream.getAudioTracks()]), bits);
      const ended = new Promise((ok, no) => { v.onended = ok; v.onerror = () => no(Error('prepare')); watch = setInterval(() => { if (gone) no(Error('left')); if (v.currentTime >= from + secs) ok(); }, 200); });
      // another tab in front would stop the picture, so the copying waits
      const hide = () => { if (document.hidden) { v.pause(); if (tp.r.state === 'recording') tp.r.pause(); } else { if (tp.r.state === 'paused') tp.r.resume(); if (!v.ended) v.play().catch(() => {}); } }; document.addEventListener('visibilitychange', hide);
      let lock; navigator.wakeLock?.request('screen').then(w => lock = w, () => {});
      try { next(); await v.play(); if (document.hidden) hide(); await ended; await wait(120); return await tp.end(); } finally { document.removeEventListener('visibilitychange', hide); lock?.release().catch(() => {}); }
    } catch (e) { if (gone) throw Error('left'); console.warn(e); throw Error('prepare'); }
    finally { clearInterval(watch); if (!v.requestVideoFrameCallback) cancelAnimationFrame(raf); if (tp && tp.r.state !== 'inactive') tp.r.stop(); v.onerror = null; v.pause(); v.removeAttribute('src'); a.close().catch(() => {}); }
  }
  // a plain request instead of the library's, because only this one tells how far it is
  async function send(path, blob, tell, halts) {
    const {data:{session}} = await x.c.auth.getSession(); if (!session) throw Error('send');
    await new Promise((ok, no) => { const r = new XMLHttpRequest(); r.open('POST', Cloud.store.url + path); for (const [k, v] of [['authorization', 'Bearer ' + session.access_token], ['apikey', Cloud.store.key], ['content-type', blob.type], ['cache-control', 'max-age=3600'], ['x-upsert', 'false']]) r.setRequestHeader(k, v);
      r.upload.onprogress = e => e.lengthComputable && tell(e.loaded / e.total); r.onload = () => r.status < 300 ? ok() : (console.warn(r.status, r.responseText), no(Error('send'))); r.onerror = r.ontimeout = () => no(Error('send')); r.onabort = () => no(Error('left')); halts(() => r.abort()); r.send(blob); });
  }

  // --- one video: the player, the marked moments and the answer ---
  async function one() {
    const me = x, t = teacher(), v = x.need(await x.c.from('class_videos').select(COLS).eq('id', x.id).maybeSingle()); if (!me.here()) return; if (!v || !v.ready || v.class_id !== x.k.id) return location.replace(x.at('videos'));
    let notes = x.need(await x.c.from('class_video_notes').select('id,t,tag,body,x,y,by_name').eq('video_id', v.id).order('t').order('at')); if (!me.here()) return;
    const link = v.u && x.INSIDE.test(v.u) ? ` <a href="${x.esc(v.u)}">Open the page it belongs to</a>` : '', draft = 'kathak-answer:' + v.id; let old = v.say; try { old = sessionStorage.getItem(draft) ?? v.say; } catch {}
    put(`<p><a href="${x.at('videos')}">← All videos</a></p><h2>${x.esc(v.title)}</h2><p class="soft">${x.esc([t ? x.name(v.student_id) : '', x.date(v.at)].filter(Boolean).join(', '))}.${link}</p>${v.note ? `<p class="answer"><b>${t ? 'The student asks' : 'You asked'}:</b> ${x.esc(v.note)}</p>` : ''}
      ${!t && v.reviewed ? `<div class="box"><h3>${x.esc(v.by_name)}, ${x.date(v.reviewed)}</h3>${v.say ? `<p class="answer">${x.esc(v.say)}</p>` : ''}<p><b>${v.again ? 'Practise this, and send a new video.' : 'Good. You can go on.'}</b></p>${v.again ? `<div class="o"><a class="go" href="${x.at('videos', 'new')}">Send a new video</a></div>` : ''}</div>` : !t ? '<p><span class="tag">Waiting for your teacher</span></p>' : ''}
      <div class="two"><div id="play">${v.kept ? '<p id="load" role="status">Fetching the video…</p>' : '<p class="soft">The video was deleted. The words are still here.</p>'}</div>
      <div><h3>${t ? 'Moments you marked' : 'Moments your teacher marked'}</h3><ol class="marks" id="marks"></ol>
      ${t && v.kept ? `<form class="box hide" id="add"><h3>Mark this moment <output id="now"></output></h3><p class="soft" id="aim">Tap the picture to put a ring where you look.</p><fieldset class="kinds"><legend>About</legend>${TAGS.map(([a, n], i) => `<label><input type="radio" name="tag" value="${a}"${i ? '' : ' checked'}><span>${x.esc(n)}</span></label>`).join('')}</fieldset><label>What to correct<textarea name="body" maxlength="1000"></textarea></label><div class="o"><button class="go">Add this moment</button><button type="button" class="text" data-v="noring">Take the ring away</button></div></form>` : ''}
      ${t ? `<form class="box" id="ans"><h3>Your answer</h3><label>In a few words<textarea name="say" maxlength="4000">${x.esc(old)}</textarea></label><label class="tick"><input type="radio" name="again" value=""${v.again ? '' : ' checked'}>Good, go on</label><label class="tick"><input type="radio" name="again" value="1"${v.again ? ' checked' : ''}>Practise this and send a new video</label><div class="o"><button class="go">${v.reviewed ? 'Send the changed answer' : 'Send the answer'}</button></div><p class="soft" style="margin:10px 0 0">${v.reviewed ? `${x.esc(v.by_name)} answered on ${x.date(v.reviewed)}${v.seen ? ', and the student has read it' : ''}. New moments show to the student at once.` : 'The student sees the moments and your words when you send the answer.'}</p></form>` : ''}
      <div class="o"><button data-v="del">Delete this video</button></div></div></div>`);
    let seek = () => {}, ring = null, show = () => {}, lit = null;
    const marks = () => { $('#marks').innerHTML = notes.map((n, i) => `<li><button type="button" data-n="${i}"${n.id === lit ? ' aria-current="true"' : ''}><b>${clock(n.t)} · ${x.esc(tag(n.tag))}</b>${x.esc(n.body)}</button>${t ? `<button type="button" class="text" data-gone="${n.id}">Remove</button>` : ''}</li>`).join('') || `<li class="soft">${t ? 'None yet. Stop the video where something should change.' : v.reviewed ? 'None.' : 'They show here with the answer.'}</li>`; show(); };
    $('#marks').onclick = async e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) { const n = notes[+b.dataset.n]; lit = n.id; ring = n.x == null ? null : [n.x, n.y]; marks(); return seek(+n.t); } if (x.twice(b, 'Yes, remove') && await x.change(() => x.c.from('class_video_notes').delete().eq('id', b.dataset.gone), 'Removed.')) { notes = notes.filter(n => n.id !== b.dataset.gone); ring = null; marks(); } };
    $('[data-v=del]').onclick = async e => { if (x.twice(e.target, 'Yes, delete the video and the words') && await x.change(async () => { if (v.kept) x.need(await store().remove([Cloud.reel(v)])); return x.c.from('class_videos').delete().eq('id', v.id); }, 'Deleted.')) { kept = null; await Cloud.classes(true).catch(() => {}); location.hash = x.at('videos'); } };
    if (t) { const f = $('#ans'); f.say.oninput = () => { try { sessionStorage.setItem(draft, f.say.value); } catch {} };
      f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('.go'); if (!f.say.value.trim() && !notes.length) return x.say('Mark a moment or write a few words first.', true); b.disabled = true; if (await x.change(() => x.c.rpc('video_answer', {v:v.id, words:f.say.value, once_more:!!f.elements.again.value}), 'Sent. The student sees it now.')) { try { sessionStorage.removeItem(draft); } catch {} await Cloud.classes(true).catch(() => {}); if (me.here()) location.hash = x.at('videos'); } b.disabled = false; }; }
    marks(); if (!t && v.reviewed && !v.seen) x.c.rpc('video_seen', {v:v.id}).then(() => Cloud.classes(true)).catch(() => {});
    if (!v.kept) return;

    if (kept?.id !== v.id) { const r = await store().download(Cloud.reel(v)); if (!me.here()) return; if (r.error) { console.warn(r.error); $('#load').textContent = 'The video could not be fetched. Check the internet and open this page again.'; return; } kept = {id:v.id, blob:new Blob([r.data], {type:'video/' + v.kind})}; }
    $('#play').innerHTML = `<div class="stage${t ? ' aim' : ''}"><video playsinline preload="auto"></video><button type="button" class="tap" aria-label="${t ? 'Put a ring on the picture' : 'Play or stop'}"></button><span class="ring hide"></span></div><div class="line"><input type="range" min="0" max="${+v.secs}" step="0.05" value="0" aria-label="Place in the video"><span id="dots"></span></div><div class="bar"><button type="button" class="go" data-v="play">Play</button><button type="button" data-v="back" aria-label="A little back">−0.1 s</button><button type="button" data-v="on" aria-label="A little on">+0.1 s</button>${[.25, .5, 1].map(n => `<button type="button" data-r="${n}" aria-pressed="${n === 1}">${n === 1 ? 'Full speed' : n === .5 ? 'Half' : 'Quarter'}</button>`).join('')}<button type="button" data-v="flip" aria-pressed="false">Mirror</button><output id="at"></output></div>`;
    const film = $('#play video'), line = $('.line input'), circle = $('.ring'), stage = $('.stage'), play = $('[data-v=play]'), add = $('#add'), url = URL.createObjectURL(kept.blob), flipped = () => stage.classList.contains('flip'); let raf = 0, end = +v.secs; stop = () => { cancelAnimationFrame(raf); film.pause(); film.removeAttribute('src'); URL.revokeObjectURL(url); };
    film.onerror = () => { if (film.getAttribute('src')) $('#play').innerHTML = '<p>This browser cannot play the video. Please try Chrome or Safari.</p>'; }; film.src = url; length(film).then(n => { end = Math.min(n, 200); line.max = end; show(); }).catch(() => {});
    show = () => { if (!circle.isConnected) return; line.value = film.currentTime; const now = clock(film.currentTime); $('#at').textContent = `${now} of ${clock(end)}`; if (add) $('#now').textContent = now; circle.classList.toggle('hide', !ring); if (ring) { circle.style.left = (flipped() ? 1 - ring[0] : ring[0]) * 100 + '%'; circle.style.top = ring[1] * 100 + '%'; } play.textContent = film.paused ? 'Play' : 'Stop'; $('#dots').innerHTML = notes.map(n => `<i${n.tag === 'good' ? ' class="good"' : ''} style="left:${Math.min(100, n.t / end * 100)}%"></i>`).join(''); };
    const run = () => { show(); if (!film.paused) raf = requestAnimationFrame(run); }, clear = () => { ring = null; if (lit) { lit = null; marks(); } };
    film.onplay = () => { clear(); add?.classList.add('hide'); run(); }; film.onpause = film.onseeked = () => { show(); if (film.paused) add?.classList.remove('hide'); }; film.onended = show;
    const toggle = () => film.paused ? film.play().catch(() => {}) : film.pause(); seek = s => { film.pause(); film.currentTime = Math.max(0, Math.min(end, s)); $('#play').scrollIntoView({block:'nearest', behavior:'smooth'}); };
    play.onclick = toggle; line.oninput = () => { clear(); film.pause(); film.currentTime = +line.value; }; $('[data-v=back]').onclick = () => { clear(); seek(film.currentTime - .1); }; $('[data-v=on]').onclick = () => { clear(); seek(film.currentTime + .1); };
    $('[data-v=flip]').onclick = e => { stage.classList.toggle('flip'); e.target.setAttribute('aria-pressed', flipped()); show(); };
    x.box().querySelectorAll('[data-r]').forEach(b => b.onclick = () => { film.playbackRate = +b.dataset.r; x.box().querySelectorAll('[data-r]').forEach(y => y.setAttribute('aria-pressed', y === b)); });
    $('.tap').onclick = e => { if (!t || !film.paused) return toggle(); const r = stage.getBoundingClientRect(), px = e.detail ? (e.clientX - r.left) / r.width : .5, py = e.detail ? (e.clientY - r.top) / r.height : .5; lit = null; ring = [flipped() ? 1 - px : px, py].map(n => Math.max(0, Math.min(1, Math.round(n * 1000) / 1000))); marks(); add.classList.remove('hide'); };
    if (add) { add.classList.remove('hide'); $('[data-v=noring]').onclick = () => { ring = null; show(); };
      add.onsubmit = async e => { e.preventDefault(); const kind = add.elements.tag.value, body = add.body.value.trim(), b = add.querySelector('.go'); if (!body && !ring && kind !== 'good') return x.say('Write what to correct, or tap the picture.', true); film.pause(); b.disabled = true; const at_ = Math.min(200, Math.round(film.currentTime * 10) / 10);
        if (await x.change(async () => { x.need(await x.c.from('class_video_notes').insert({video_id:v.id, t:at_, tag:kind, body, x:ring && !lit ? ring[0] : null, y:ring && !lit ? ring[1] : null})); notes = x.need(await x.c.from('class_video_notes').select('id,t,tag,body,x,y,by_name').eq('video_id', v.id).order('t').order('at')); }, 'Added.') && me.here()) { add.reset(); ring = null; lit = null; marks(); } b.disabled = false; }; }
    show();
  }
  return {film, tools:{length, copy}, open};
})();
