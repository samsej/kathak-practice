// The tabla (recorded strokes, tabla.wav), footwork, cymbal and click sounds (synthesised), plus the beat clock.
// Beats are scheduled on the audio clock ahead of time, so screen work can never move them.
window.Sound = (() => {
  let ctx, bank, bus;
  const TAU = Math.PI * 2, F = 293;                      // dayan tuned near D4
  function render(sec, fn) {
    const r = ctx.sampleRate, b = ctx.createBuffer(1, Math.ceil(sec * r), r), d = b.getChannelData(0);
    fn(d, r);
    let m = 0; for (const x of d) m = Math.max(m, Math.abs(x));
    const n = d.length, tail = n * .35;                   // every stroke dies away to nothing, so no end is ever cut
    for (let i = 0; i < n; i++) d[i] = d[i] / m * (.5 - .5 * Math.cos(Math.PI * Math.min(1, (n - i) / tail)));
    return b;
  }
  // The strokes of a real tabla, one after the other in one file: 16 bits, one channel. name: [first sample, how many]. Made by tools/tabla_strokes.py
  const CUTS = {na:[0,22400], tin:[22400,35200], tu:[57600,41600], te:[99200,4480], re:[103680,4480], ke:[108160,2496], ge:[110656,41600]}, WAV = 44;
  let real = null;                                         // the samples, once they are here. Without them (a first visit that lost its connection) the strokes below are used
  const tabla = fetch(document.querySelector('link[href^="tabla.wav"]')?.href || 'tabla.wav').then(r => { if (!r.ok) throw Error('tabla ' + r.status); return r.arrayBuffer(); }).then(a => { real = {x:new Int16Array(a, WAV), r:new DataView(a).getUint32(24, true)}; if (bank) strokes(); }).catch(e => console.warn(e));
  function strokes() {
    for (const [k, [from, n]] of Object.entries(CUTS)) { const b = ctx.createBuffer(1, n, real.r), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = real.x[from + i] / 32768; bank[k] = b; }
    LEVEL = {...LEVEL, ...REAL};
  }
  // A struck head is a set of ringing tones and nothing else: noise in a stroke is heard as hiss or scratch.
  // parts: [multiple of f, loudness, seconds to fade]. The black patch makes the dayan's open tones true harmonics;
  // the damped strokes (te, re, ke) use the uneven tones of a head that is held still, each a few hundredths long.
  const head = (f, parts) => (d, r) => {
    for (let i = 0; i < d.length; i++) {
      const t = i / r; let s = 0;
      for (const [h, a, dec] of parts) s += a * Math.sin(TAU * f * h * t) * Math.exp(-t / dec);
      d[i] = s * Math.min(1, t / .001);
    }
  };
  // a foot on the floor: a thud made of tones, then the ghungroo, many small brass bells that each start a moment apart
  const step = (thud, count, loud) => (d, r) => {
    const bells = Array.from({length:count}, () => [2300 + Math.random() * 4200, .002 + Math.random() * .04, loud * (.4 + Math.random() * .8), .03 + Math.random() * .07]);
    for (let i = 0; i < d.length; i++) {
      const t = i / r; let s = 0;
      for (const [f, a, dec] of thud) s += a * Math.sin(TAU * f * t) * Math.exp(-t / dec);
      for (const [f, at, a, dec] of bells) if (t > at) s += a * Math.sin(TAU * f * (t - at)) * Math.exp(-(t - at) / dec);
      d[i] = s * Math.min(1, t / .001);
    }
  };
  function build() {
    bank = {
      na: render(.8, head(F, [[1,.12,.14],[2,.8,.17],[3,.75,.14],[4,.42,.085],[5,.3,.05],[6,.22,.03],[7,.18,.018],[9,.24,.012],[11.2,.22,.008],[14.3,.18,.006],[18,.12,.004]])),
      tin: render(1.1, head(F, [[1,.35,.28],[2,.9,.26],[3,.28,.14],[4,.1,.06],[5,.07,.025],[7,.07,.009],[9.3,.05,.005]])),
      tu: render(1.2, head(F, [[1,1,.3],[2,.25,.14],[3,.09,.08],[4.1,.06,.02],[6.2,.05,.008]])),
      te: render(.16, head(400, [[1,.55,.03],[1.59,.6,.024],[2.14,.55,.019],[2.92,.5,.014],[3.9,.42,.01],[5.3,.32,.007],[7.1,.28,.006],[9.7,.18,.004]])),
      re: render(.17, head(330, [[1,.65,.034],[1.59,.6,.027],[2.14,.5,.021],[2.92,.42,.015],[3.9,.34,.01],[5.3,.24,.007],[7.1,.18,.006],[9.7,.1,.004]])),
      ke: render(.22, head(135, [[1,.8,.045],[1.59,.65,.034],[2.14,.55,.027],[3.2,.45,.02],[4.8,.35,.014],[7.3,.26,.009],[11,.18,.006],[16.5,.1,.004]])),
      ge: render(1.3, (d, r) => { let p = 0; for (let i = 0; i < d.length; i++) {
        const t = i / r, f = 78 + 26 * Math.exp(-t / .03) + 14 * Math.exp(-(((t - .16) / .09) ** 2));
        p += TAU * f / r;
        d[i] = ((Math.sin(p) + .38 * Math.sin(2 * p) + .14 * Math.sin(3 * p)) * Math.exp(-t / .27) + .16 * Math.sin(TAU * 610 * t) * Math.exp(-t / .008) + .1 * Math.sin(TAU * 1130 * t) * Math.exp(-t / .005)) * Math.min(1, t / .002);
      } }),
      foot: render(.5, step([[72,1,.05],[128,.8,.04],[215,.5,.022],[390,.32,.012],[640,.2,.007]], 30, .13)),      // the whole sole, with ghungroo
      heel: render(.4, step([[165,.8,.03],[310,.75,.02],[560,.5,.012],[930,.35,.008],[1500,.2,.005]], 18, .07)),     // the heel alone: higher and lighter
      // the small cymbals of the nattuvanar: struck open they ring, closed they only tick
      ring: render(1.6, head(1870, [[1,.5,.42],[1.006,.4,.4],[1.52,.32,.26],[2.09,.26,.17],[2.76,.16,.1],[3.5,.1,.06]])),
      tick: render(.2, head(1870, [[1,.5,.03],[1.52,.4,.022],[2.09,.3,.015],[2.76,.2,.01]])),
      click: render(.06, (d, r) => { for (let i = 0; i < d.length; i++) d[i] = Math.sin(TAU * 1100 * i / r) * Math.exp(-i / r / .012); })
    };
    if (real) strokes();
  }
  const STROKES = {D:['ge','na'], H:['ge','tin'], N:['na'], I:['tin'], U:['tu'], G:['ge'], K:['ke'], T:['te'], R:['re'], _:[], C:['ring'], c:['ring'], w:['tick'], t:['tick']};
  const REAL = {ge:.62, na:.6, tin:.48, tu:.52, te:.88, re:.62, ke:.54};      // the recorded strokes, balanced by measured loudness
  let LEVEL = {ge:.75, na:.5, tin:.5, tu:.55, te:.3, re:.28, ke:.4, foot:.42, heel:.34, click:.4, ring:.2, tick:.13};
  const DRUM = {na:0, tin:0, tu:0, te:0, re:0, ge:1, ke:1};   // right drum, left drum
  let kit, out, ring = [];                                         // the stroke still sounding on each
  // Which strokes of one bol are played: a hand cannot place them closer than about a twentieth of a second, and closer strokes are heard as a buzz.
  // So a very fast TiRaKiTa keeps Ti and Ki, as a player would. The open, ringing strokes come first. gap: seconds from one place to the next
  const NEAR = .05;
  function played(a, gap) {
    const keep = [], shut = c => 'TRK'.includes(c);
    a.map((c, k) => k).filter(k => a[k] !== '_').sort((p, q) => shut(a[p]) - shut(a[q]) || p - q).forEach(k => { if (keep.every(j => Math.abs(j - k) * gap >= NEAR - 1e-6)) keep.push(k); });
    return keep.sort((p, q) => p - q);
  }
  // hold: the ringing of the left drum is stopped after this long, so that fast bols stay apart
  function hit(name, t, g = 1, rate = 1, hold = 0) {
    const s = ctx.createBufferSource(), v = ctx.createGain(), drum = DRUM[name];
    if (drum !== undefined) { ring[drum]?.setTargetAtTime(0, t, .006); ring[drum] = v.gain; }   // the hand that strikes stills the last stroke
    s.buffer = bank[name]; s.playbackRate.value = rate; v.gain.value = LEVEL[name] * g;
    if (hold && name === 'ge') v.gain.setTargetAtTime(0, t + hold, .05);
    s.connect(v).connect(kit); s.start(t);
  }
  // Strokes, steps and clicks have their own way out, so they never touch the recording. When many land together the
  // loudest peaks are rounded off, because a peak cut flat at full scale is heard as a scratch.
  function drums(out) {
    const g = ctx.createGain(), comp = ctx.createDynamicsCompressor(), half = ctx.createGain(), round = ctx.createWaveShaper(), n = 4097, c = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 2, a = Math.abs(x), k = .7, top = .97; c[i] = a < k ? x : Math.sign(x) * (k + (top - k) * Math.tanh((a - k) / (top - k))); }
    g.gain.value = .85; comp.threshold.value = -12; comp.ratio.value = 6; comp.attack.value = .001; half.gain.value = .5; round.curve = c;
    g.connect(comp).connect(half).connect(round).connect(out);
    return g;
  }

  // Recordings. One beat at a time is cut out and stretched to the length the metronome gives it, without changing
  // the pitch (WSOLA), so a recorded beat always starts on the same sample as the clicks and the hands.
  const recs = {};
  function load(url) {
    make(); ctx.resume();                                   // Safari only lets sound start from inside the tap itself
    return recs[url] ||= fetch(url).then(r => { if (!r.ok) throw Error(url + ' ' + r.status); return r.arrayBuffer(); })
      .then(a => new Promise((ok, no) => ctx.decodeAudioData(a, ok, no))).then(b => {
        const x = b.getChannelData(0), r = b.sampleRate; let p = 0;
        for (let i = 0; i < .4 * r; i++) if (Math.abs(x[i]) > Math.abs(x[p])) p = i;     // decoders add different delays, the pulse does not lie
        return {x, sam: p + r};
      }).catch(e => { delete recs[url]; throw e; });
  }
  // len samples out of x, from sample `from` to `to`; run.at is where the sound just played would carry on
  function stretch(x, from, to, len, run) {
    const r = ctx.sampleRate, out = new Float32Array(len), n = Math.max(1, Math.round(len / (.02 * r))), reach = Math.round(.01 * r), near = .002 * r;
    const get = i => x[i] || 0, slow = Math.max(0, 1 - (to - from) / len);
    for (let k = 0, a = 0; k < n; k++) {
      const z = Math.round(len * (k + 1) / n), h = z - a, last = slow > .01 ? Math.round(to) - 2 * h : Infinity;     // slowed down, never let the next beat slip out early
      const want = Math.min(last, Math.round(from + (to - from) * a / len - (k ? slow * h : 0)));
      let pos = want;
      if (run.at === null) run.at = want;
      if (Math.abs(run.at - want) <= near) pos = run.at;
      else {
        const m = k ? reach : Math.round(near); let best = -Infinity;                   // the first piece of a beat stays put
        const score = (p, step) => { let c = 0, e = 1e-6; for (let j = 0; j < h; j += step) { const v = get(p + j); c += v * get(run.at + j); e += v * v; } return c / Math.sqrt(e); };
        let top = want;
        for (let p = want - m; p <= Math.min(last, want + m); p += 4) { const c = score(p, 4); if (c > best) { best = c; top = p; } }
        best = -Infinity;
        for (let p = top - 3; p <= top + 3; p++) { const c = score(p, 2); if (c > best) { best = c; pos = p; } }
      }
      const w = k ? h : Math.min(h, Math.round(.006 * r));                               // and it comes in quickly, to keep the stroke sharp
      for (let j = 0; j < h; j++) { const f = j < w ? .5 - .5 * Math.cos(Math.PI * (j + .5) / w) : 1; out[a + j] = get(run.at + j) * (1 - f) + get(pos + j) * f; }
      run.at = pos + h; a = z;
    }
    return out;
  }
  function voice(rec, beat, t, dur, run, size = 1) {       // beat counts from the start of the recording; size is how much of one it takes
    const r = ctx.sampleRate, a = Math.round(t * r), len = Math.round((t + dur) * r) - a, one = 60 / rec.bpm * r;
    const d = stretch(rec.x, rec.sam + beat * one, rec.sam + (beat + size) * one, len, run);
    const b = ctx.createBuffer(1, len, r), s = ctx.createBufferSource(), v = ctx.createGain();
    b.copyToChannel(d, 0); s.buffer = b; v.gain.value = 1.6; s.connect(v).connect(bus); s.start(a / r);
  }

  let ticker, timer;
  function every(fn) {                                     // a worker's timer keeps going in a background tab
    try {
      ticker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),25)'], {type:'text/javascript'})));
      ticker.onmessage = fn;
      ticker.onerror = () => { ticker = null; clearInterval(timer); timer = setInterval(fn, 25); };
    } catch { timer = setInterval(fn, 25); }
  }
  function halt() { ring = []; ticker?.terminate(); ticker = null; clearInterval(timer); if (bus) { const b = bus; b.gain.setTargetAtTime(0, ctx.currentTime, .015); out.gain.setTargetAtTime(0, ctx.currentTime, .015); const k = out; setTimeout(() => { b.disconnect(); k.disconnect(); }, 150); bus = null; } }

  // what falls inside beat number `all` at this speed (bols or steps a beat): [which one, where it starts in the beat, how long it lasts], in beats
  function parts(all, speed) {
    if (speed < 1) { const w = Math.floor(all * speed + 1e-6); return [[w, w / speed - all, 1 / speed]]; }
    return Array.from({length:speed}, (_, k) => [all * speed + k, k / speed, 1 / speed]);
  }

  function make() { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)({latencyHint:'interactive'}); build(); } }

  return {
    load, parts, played,
    get ctx() { make(); return ctx; },                      // listen.js hears on the same clock
    get running() { return !!bus; },
    // what the ear hears now, on the audio clock
    now() { return ctx ? ctx.currentTime - Math.min(.3, ctx.outputLatency || ctx.baseLatency || 0) : 0; },
    stop: halt,
    // o: taal, from, cycle, countIn, get() -> live settings (hush: no tabla and no recording), onBeat({i,t,dur,cycle}), onTempo(bpm)
    // rec: a loaded recording {x, sam, bpm, cycles, music} to play along, which starts again after its last cycle.
    // rec.double: from this cycle on the taal is counted twice as fast (a cycle takes half the time)
    start(o) {
      halt();
      make();
      const ready = Promise.all([ctx.resume(), real ? 0 : Promise.race([tabla, new Promise(ok => setTimeout(ok, 1500))])]);
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4;
      bus = ctx.createGain(); bus.gain.value = .9; bus.connect(comp).connect(ctx.destination);
      out = ctx.createGain(); kit = drums(out); out.connect(ctx.destination); if (o.rec) out.gain.value = .7;
      const mine = bus;
      let next = 0, i = o.from || 0, cycle = o.cycle || 0, round = 0, left = o.countIn, run = {at:null};
      const rec = o.rec;
      const pump = () => {
        if (bus !== mine || ctx.state !== 'running') return;
        if (!next) next = ctx.currentTime + .12;
        if (next < ctx.currentTime - .5) { next = ctx.currentTime + .05; run.at = null; }   // the computer slept: rejoin cleanly
        while (next < ctx.currentTime + .25) {
          const s = o.get(), fast = rec && left <= 0 && cycle >= (rec.double || Infinity), dur = 60 / s.bpm / (fast ? 2 : 1);
          if (left > 0) { hit('click', next, 1); o.onBeat({i:-left, t:next, dur, cycle}); left--; next += dur; continue; }
          const b = o.taal.beats[i], quiet = s.test && round % 2 === 1;
          const all = cycle * o.taal.n + i, slow = fast ? rec.double * o.taal.n : 0, beat = fast ? slow + (all - slow) / 2 : all, over = rec && all >= (rec.music || rec.cycles * o.taal.n);
          const acc = i === 0 ? 1.15 : b.j === 0 ? 1 : .82;
          if (!quiet) {
            if (rec && !over && !s.hush) voice(rec, beat, next, dur, run, fast ? .5 : 1);
            if ((s.tabla || over) && !s.hush) for (const [w, at, len] of parts(all, rec ? 1 : s.speed)) {
              const q = o.taal.beats[w % o.taal.n], loud = w % o.taal.n === 0 ? (i || at ? 1 : 1.15) : q.j === 0 ? 1 : .82, a = [...q.bol[2]];
              for (const k of played(a, len * dur / a.length)) { const x = at + k * len / a.length; if (x > -1e-6 && x < 1 - 1e-6) STROKES[a[k]].forEach(n => hit(n, next + x * dur, loud * (k ? .85 : 1), 1, len * dur < .4 ? Math.max(.1, len * dur * 1.1) : 0)); }
            }
            if (s.feet) for (const [w, at] of parts(all, s.steps)) {
              const f = o.taal.steps[w % o.taal.n]; if (f !== '-' && at > -1e-6) hit(f[1] ? 'heel' : 'foot', next + at * dur, w % o.taal.n === 0 ? 1.1 : at ? .7 : .85, f[0] === 'R' ? 1 : 1.05);
            }
            if (s.click) hit('click', next, acc, i === 0 ? 1.6 : b.j === 0 ? 1.25 : 1);
          }
          if (quiet || over || s.hush) run.at = null;
          o.onBeat({i, t:next, dur, cycle, quiet});
          next += dur;
          if (++i === o.taal.n) { i = 0; round++; cycle++; if (rec) cycle %= rec.cycles; if (s.ramp) o.onTempo(s.bpm + s.ramp); }
        }
      };
      ready.then(pump, () => {}); every(pump);
    }
  };
})();
