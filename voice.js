// A spoken message, under the messages of #class--<class>--talk: press, speak, listen, send. class.js fetches this file and hands over what it
// uses (x). The entry goes first, then the recording into the private store 'class-files', then voice_ready lets the other side see it (tools/class.sql).
window.Voice = (() => {
  const MOST = 180; let x, stop = () => {}; addEventListener('hashchange', () => stop()); addEventListener('pagehide', () => stop());
  const type = () => ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => window.MediaRecorder?.isTypeSupported?.(t)), clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function open(ctx) { stop(); stop = () => {}; x = ctx; const b = x.box(); if (!b || !type() || !navigator.mediaDevices) return; b.innerHTML = '<button type="button" data-v="rec">Speak a message</button><small>Up to 3 minutes. Good for bols and padhant.</small>'; b.querySelector('button').onclick = record; }
  async function record() {
    const me = x, b = x.box(); let s; try { s = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false, noiseSuppression:false, autoGainControl:true}}); } catch (e) { console.warn(e); return x.say(e.name === 'NotAllowedError' ? 'The microphone is not allowed for this site. Allow it in the settings of your browser.' : 'No microphone found.', true); }
    const free = () => s.getTracks().forEach(t => t.stop()); if (!me.here() || !b.isConnected) return free();
    const t = type(), parts = [], r = new MediaRecorder(s, {mimeType:t, audioBitsPerSecond:64e3}), t0 = performance.now(); let gone = false, tick;
    b.innerHTML = '<button type="button" class="go" data-v="end">Stop</button><button type="button" data-v="no">Cancel</button><span role="timer">0:00</span>';
    stop = () => { gone = true; clearInterval(tick); if (r.state !== 'inactive') r.stop(); free(); };
    r.ondataavailable = e => e.data.size && parts.push(e.data); let secs = 0;
    r.onstop = () => { clearInterval(tick); free(); if (gone || !me.here() || !b.isConnected) return; if (secs < 1) { x.say('That was too short.', true); return open(me); } heard(me, new Blob(parts, {type:t.split(';')[0]}), Math.min(MOST, Math.round(secs))); };
    const end = () => { secs = (performance.now() - t0) / 1000; if (r.state !== 'inactive') r.stop(); }; r.start(1000);
    tick = setInterval(() => { const n = (performance.now() - t0) / 1000; b.querySelector('[role=timer]').textContent = clock(n); if (n >= MOST) end(); }, 250);
    b.querySelector('[data-v=end]').onclick = end; b.querySelector('[data-v=no]').onclick = () => { stop(); open(me); };
  }
  function heard(me, blob, secs) {
    const b = me.box(), u = URL.createObjectURL(blob); b.innerHTML = `<audio controls src="${u}" style="width:min(320px,100%)"></audio><button type="button" class="go" data-v="send">Send it</button><button type="button" data-v="no">Discard</button>`; stop = () => URL.revokeObjectURL(u);
    b.querySelector('[data-v=no]').onclick = () => { stop(); open(me); };
    b.querySelector('[data-v=send]').onclick = async e => {
      const go = e.target, m = {id:crypto.randomUUID(), class_id:me.k.id, student_id:me.id, body:'', voice:/mp4/.test(blob.type) ? 'm4a' : 'webm', secs, bytes:blob.size}; go.disabled = true; go.textContent = 'Sending…'; let row = false;
      try { me.need(await me.c.from('class_talk').insert(m)); row = true; me.need(await me.c.storage.from('class-files').upload(Cloud.voice(m), blob, {contentType:blob.type})); me.need(await me.c.rpc('voice_ready', {m:m.id})); me.say('Sent.'); stop(); if (me.here()) me.again(); }
      catch (z) { console.warn(z); if (row) { await me.c.storage.from('class-files').remove([Cloud.voice(m)]).catch(() => {}); await me.c.rpc('voice_drop', {m:m.id}).then(() => {}, () => {}); } me.say(me.why(z), true); if (go.isConnected) { go.disabled = false; go.textContent = 'Send it'; } }
    };
  }
  return {open};
})();
