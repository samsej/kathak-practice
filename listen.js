// The ear of "Rehearse": hears bols through the microphone, on this device only. Nothing is recorded, kept or sent.
// Every hundredth of a second a small net (listen-net.js) looks at a quarter second of sound and says whether a syllable
// starts there, with which sound (T K D G N, or X for any other) and on which vowel. It was trained on 46 computer
// voices saying bols in rooms, noise and over tabla; handover/listen has the scripts and the test results.
window.Listen = (() => {
  const BANDS = 32, HOP = .01, WIN = .025, BEFORE = 8, AFTER = 16, SPAN = BEFORE + AFTER + 1, ON = 'TKDGNX', VO = 'aiueo';
  const mel = f => 1127 * Math.log(1 + f / 700);

  // sound in, loudness of 32 bands out, 100 times a second. The same sums as handover/listen/feat.py: change both or neither
  function bands(rate) {
    const w = Math.round(WIN * rate); let n = 512; while (n < w || rate / n > 32) n *= 2;
    const win = new Float32Array(w); let sum = 0; for (let i = 0; i < w; i++) sum += win[i] = .5 - .5 * Math.cos(2 * Math.PI * i / w); for (let i = 0; i < w; i++) win[i] /= sum;
    const edge = Array.from({length:BANDS + 2}, (_, i) => mel(100) + (mel(7000) - mel(100)) * i / (BANDS + 1)), bank = [];
    for (let b = 0; b < BANDS; b++) {
      const row = []; let s = 0;
      for (let k = 0; k <= n / 2; k++) { const m = mel(k * rate / n), v = Math.max(0, Math.min((m - edge[b]) / (edge[b + 1] - edge[b]), (edge[b + 2] - m) / (edge[b + 2] - edge[b + 1]))); if (v) { row.push([k, v]); s += v; } }
      bank.push(row.map(([k, v]) => [k, v / s]));
    }
    const re = new Float32Array(n), im = new Float32Array(n), cos = new Float32Array(n / 2), sin = new Float32Array(n / 2), pow = new Float32Array(n / 2 + 1), rev = new Uint32Array(n), bits = Math.log2(n);
    for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = -Math.sin(2 * Math.PI * i / n); }
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= (i >> b & 1) << (bits - 1 - b); rev[i] = r; }
    return {w, of(x) {
      im.fill(0); for (let i = 0; i < n; i++) re[rev[i]] = i < w ? x[i] * win[i] : 0;
      for (let size = 2; size <= n; size *= 2) { const h = size / 2, step = n / size; for (let i = 0; i < n; i += size) for (let j = 0; j < h; j++) {
        const a = i + j, b = a + h, c = cos[j * step], s = sin[j * step], x = re[b] * c - im[b] * s, y = re[b] * s + im[b] * c; re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y;
      } }
      for (let k = 0; k <= n / 2; k++) pow[k] = re[k] * re[k] + im[k] * im[k];
      return Float32Array.from(bank, row => { let s = 0; for (const [k, v] of row) s += pow[k] * v; return s; });
    }};
  }

  // the net, its weights packed as whole numbers from -127 to 127. First a row of little detectors, six frames wide,
  // slides over the window in steps of two; then two full layers
  let net; const WIDE = 6, STEP = 2;
  function unpack() {
    if (net) return net; const read = (s, k) => Float32Array.from(atob(s), c => (c.charCodeAt(0) << 24 >> 24) * k);
    return net = window.LISTEN_NET.map(l => ({w:read(l.w, l.k), b:Float32Array.from(l.b)}));
  }
  function layer({w, b}, x, from, n, out, to) {            // out[to...] = b + x[from...] * w
    const m = b.length; for (let j = 0; j < m; j++) out[to + j] = b[j];
    for (let i = 0; i < n; i++) { const a = x[from + i]; if (a) for (let j = 0, p = i * m; j < m; j++) out[to + j] += a * w[p + j]; }
  }
  const cutoff = v => { for (let i = 0; i < v.length; i++) if (v[i] < 0) v[i] = 0; return v; };
  function judge(x) {
    const [A, B, C] = unpack(), places = (SPAN - WIDE) / STEP + 1 | 0, c = A.b.length, u = new Float32Array(places * c), h = new Float32Array(B.b.length), v = new Float32Array(C.b.length);
    for (let q = 0; q < places; q++) layer(A, x, q * STEP * BANDS, WIDE * BANDS, u, q * c);
    layer(B, cutoff(u), 0, u.length, h, 0); layer(C, cutoff(h), 0, h.length, v, 0);
    let m = Math.max(...v), s = 0; for (let i = 0; i < v.length; i++) s += v[i] = Math.exp(v[i] - m); for (let i = 0; i < v.length; i++) v[i] /= s;
    return v;                                               // [no syllable starts here, then Ta Ti Tu Te To, Ka Ki ... Xo]
  }

  // feed(samples, time of the first one) as sound comes in; heard({t, p}) for each syllable, about 0.2 s after it began
  function ear(rate, heard) {
    const B = bands(rate), hop = HOP * rate; let buf = new Float32Array(0), t0 = null, at = 0, k = 0;   // buf starts at sample `at`; k: number of the next frame
    const rows = [], times = [], floor = new Float32Array(BANDS), sure = []; let last = -1, low = 0;
    const settle = () => { const n = Math.min(rows.length, 1200), from = rows.length - n; for (let b = 0; b < BANDS; b++) { const v = []; for (let i = from; i < rows.length; i += 3) v.push(rows[i][b]); v.sort((a, b) => a - b); floor[b] = Math.max(1e-10, v[Math.floor(v.length * .1)] * 1.5); } low = rows.length; };
    function step(c) {                                      // is there a syllable at frame c?
      const x = new Float32Array(SPAN * BANDS); let m = 0, top = -99;
      for (let i = 0, j = 0; i < SPAN; i++) { const r = rows[c - BEFORE + i]; for (let b = 0; b < BANDS; b++) top = Math.max(top, x[j++] = Math.log(r[b] + floor[b])); }
      for (let j = 0; j < x.length; j++) m += x[j] = Math.max(x[j], top - 10);
      m /= x.length; for (let j = 0; j < x.length; j++) x[j] = (x[j] - m) / 2.6;
      return judge(x);
    }
    return {
      get level() { const r = rows.at(-1); if (!r) return 0; let s = 0; for (let b = 3; b < 20; b++) s += r[b]; return s; },
      rows, times,
      feed(d, t) {
        t0 ??= t; const j = new Float32Array(buf.length + d.length); j.set(buf); j.set(d, buf.length); buf = j;
        for (;;) {
          const i = Math.round(k * hop) - at; if (i + B.w > buf.length) { const cut = Math.max(0, Math.min(i, buf.length)); buf = buf.slice(cut); at += cut; break; }
          rows.push(B.of(buf.subarray(i, i + B.w))); times.push(t0 + (k * hop + B.w / 2) / rate); k++;
          if (rows.length >= 60 && rows.length - low >= (rows.length < 300 ? 20 : 100)) settle();
          const c = rows.length - 1 - AFTER; if (c < BEFORE || !low) { sure.push(null); continue; }
          sure.push(step(c));                               // sure[s] belongs to frame s - AFTER, once there are enough frames
          const mid = sure.length - 4, on = q => sure[q] ? 1 - sure[q][0] : 0;     // a peak: no frame near it is surer
          const sum = q => on(q - 1) + 2 * on(q) + on(q + 1);
          if (mid > last + 5 && on(mid) > .4 && [1, 2, 3].every(z => sum(mid) >= sum(mid - z) && (z > 2 || sum(mid) > sum(mid + z) - 1e-9))) {
            last = mid; const p = new Float32Array(31); let w = 0; for (const q of [mid - 1, mid, mid + 1]) if (sure[q]) { const g = on(q); w += g; for (let i = 1; i < 31; i++) p[i] += sure[q][i]; }
            for (let i = 1; i < 31; i++) p[i] /= w; const z = [-1, 0, 1].map(d => on(mid + d)), shift = (z[2] - z[0]) / (z[0] + z[1] + z[2]);
            heard({t:times[mid - AFTER] + shift * HOP, on:on(mid), p});
          }
        }
      }
    };
  }
  // how well a heard syllable fits an expected one: chance of its vowel, of its first sound, and of its voice (t k against d g n)
  const parts = p => { const v = [0, 0, 0, 0, 0], o = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < 30; i++) { v[i % 5] += p[i + 1]; o[i / 5 | 0] += p[i + 1]; } return {v, o}; };

  // --- the microphone ---
  let stream, node, src, own, mine;
  const code = `registerProcessor('ear', class extends AudioWorkletProcessor { constructor() { super(); this.b = new Float32Array(1024); this.n = 0; }
    process(i) { const x = i[0][0]; if (x) { if (!this.n) this.t = currentFrame; this.b.set(x, this.n); this.n += x.length; if (this.n >= 1024) { this.port.postMessage([this.b.slice(), this.t / sampleRate]); this.n = 0; } } return true; } })`;
  // ctx: the clock of the beats. id: which microphone, '' for the browser's own choice. plain: let the browser clean the sound
  // as it likes, and listen in a sound system of its own, which helps where the first way gives only silence
  async function open(ctx, got, id = '', plain = false) {
    if (!navigator.mediaDevices?.getUserMedia || !ctx.audioWorklet) throw Object.assign(Error('no microphone here'), {name:'NotSupportedError'});
    close(); const me = mine = {};
    if (navigator.audioSession) navigator.audioSession.type = 'play-and-record';
    const s = await navigator.mediaDevices.getUserMedia({audio:{...(plain ? {} : {echoCancellation:false, noiseSuppression:false, autoGainControl:false, channelCount:1}), ...(id && {deviceId:{exact:id}})}});
    const still = () => { if (me !== mine) { s.getTracks().forEach(t => t.stop()); throw Error('closed'); } };
    still(); stream = s; const c = plain ? own = new AudioContext() : ctx;
    if (plain) await c.resume(); still();
    const url = URL.createObjectURL(new Blob([code], {type:'text/javascript'})); try { if (!c.earReady) { await c.audioWorklet.addModule(url); c.earReady = true; } } finally { URL.revokeObjectURL(url); }
    still(); let off = ctx.currentTime - c.currentTime;     // from the clock of c to the clock of the beats
    src = c.createMediaStreamSource(s); node = new AudioWorkletNode(c, 'ear', {numberOfInputs:1, numberOfOutputs:1});
    node.port.onmessage = e => { if (plain) off += .05 * (ctx.currentTime - c.currentTime - off); got(e.data[0], e.data[1] + off, c.sampleRate); };
    src.connect(node); node.connect(c.destination);         // it plays silence; Safari runs only what leads to the speakers
    const track = s.getAudioTracks()[0], set = track?.getSettings?.() || {}; return {delay:set.latency > 0 && set.latency < .3 ? set.latency : .02, track, rate:c.sampleRate, id:id || set.deviceId || '', name:track?.label || ''};
  }
  // A microphone that is open can still give pure silence: an unused one set up by a meeting app, a closed laptop, a muted
  // headset. So try the chosen one, then a plainer way, then every other one, until real sound comes. dead: none gave any
  async function find(ctx, got, id = '') {
    let alive, first, wake; const hear = (d, t, r) => { if (!alive && d.some(x => Math.abs(x) > 1e-6)) { alive = true; wake?.(); } got(d, t, r); };
    const attempt = async (...how) => { alive = false; const m = await open(ctx, hear, ...how), me = mine; await new Promise(ok => { wake = ok; if (alive) ok(); setTimeout(ok, 1800); }); if (me !== mine) throw Error('closed'); return m; };
    const soft = f => f.catch(e => { if (e.message === 'closed' || e.name === 'NotAllowedError') throw e; return null; });
    let m = await (id ? soft(attempt(id)) : attempt()); if (!m) m = await attempt(id = ''); if (alive) return m; first = m;
    m = await soft(attempt(id, true)); if (m && alive) return m;
    for (const d of await list()) if (d.id !== first.id && d.id !== 'default' && d.id !== 'communications') { m = await soft(attempt(d.id)); if (m && alive) return m; }
    close(); return {...first, dead:true};
  }
  const list = async () => (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.deviceId).map(d => ({id:d.deviceId, name:d.label || 'Microphone'}));
  function close() {
    mine = null; src?.disconnect(); if (node) { node.port.onmessage = null; node.disconnect(); } stream?.getTracks().forEach(t => t.stop()); own?.close(); stream = node = src = own = null;
    if (navigator.audioSession) navigator.audioSession.type = 'auto';
  }
  return {ear, bands, judge, parts, open, find, list, close, ON, VO, get isOpen() { return !!stream; }};
})();
