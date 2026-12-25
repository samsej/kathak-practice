// Tabla, footwork and click sounds, all synthesised, plus the beat clock.
// Beats are scheduled on the audio clock ahead of time, so screen work can never move them.
window.Sound = (() => {
  let ctx, bank, bus;
  const TAU = Math.PI * 2, F = 293;                      // dayan tuned near D4
  const noise = () => Math.random() * 2 - 1;
  function render(sec, fn) {
    const r = ctx.sampleRate, b = ctx.createBuffer(1, Math.ceil(sec * r), r), d = b.getChannelData(0);
    fn(d, r);
    let m = 0; for (const x of d) m = Math.max(m, Math.abs(x));
    const fade = Math.floor(.01 * r);
    for (let i = 0; i < d.length; i++) d[i] = d[i] / m * Math.min(1, (d.length - i) / fade);
    return b;
  }
  // struck head: harmonic partials (the tabla's black patch makes them harmonic) plus a short finger tick
  const head = (parts, tick, tone) => (d, r) => {
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / r; let s = 0;
      for (const [h, a, dec] of parts) s += a * Math.sin(TAU * F * h * t) * Math.exp(-t / dec);
      lp += (noise() - lp) * tone;
      d[i] = s * Math.min(1, t / .0008) + lp * tick * Math.exp(-t / .006);
    }
  };
  const slap = (tone, dec, body, f) => (d, r) => {
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / r; lp += (noise() - lp) * tone;
      d[i] = lp * Math.exp(-t / dec) + body * Math.sin(TAU * f * t) * Math.exp(-t / (dec * 1.6));
    }
  };
  function build() {
    bank = {
      na: render(.6, head([[1,.12,.12],[2,.8,.16],[3,.7,.13],[4,.3,.08],[5,.18,.05]], 1.1, .7)),
      tin: render(.9, head([[1,.35,.28],[2,.9,.26],[3,.28,.14],[4,.08,.06]], .35, .5)),
      tu: render(.9, head([[1,1,.3],[2,.25,.14],[3,.08,.08]], .25, .4)),
      te: render(.14, slap(.45, .018, .35, 420)),
      re: render(.14, slap(.35, .02, .4, 330)),
      ke: render(.16, slap(.16, .028, .3, 150)),
      ge: render(1, (d, r) => { let p = 0; for (let i = 0; i < d.length; i++) {
        const t = i / r, f = 78 + 26 * Math.exp(-t / .03) + 14 * Math.exp(-(((t - .16) / .09) ** 2));
        p += TAU * f / r;
        d[i] = (Math.sin(p) + .38 * Math.sin(2 * p) + .14 * Math.sin(3 * p)) * Math.exp(-t / .27) * Math.min(1, t / .002) + noise() * .12 * Math.exp(-t / .005);
      } }),
      foot: render(.4, (d, r) => {                        // flat foot plus ghungroo
        const bells = Array.from({length: 26}, () => [3200 + Math.random() * 5200, Math.random() * .045, .1 + Math.random() * .16]);
        let lp = 0;
        for (let i = 0; i < d.length; i++) {
          const t = i / r; lp += (noise() - lp) * .12;
          let s = lp * 2.2 * Math.exp(-t / .016) + .9 * Math.sin(TAU * 105 * t) * Math.exp(-t / .035);
          for (const [f, at, a] of bells) if (t > at) s += a * Math.sin(TAU * f * (t - at)) * Math.exp(-(t - at) / .06);
          d[i] = s;
        }
      }),
      click: render(.06, (d, r) => { for (let i = 0; i < d.length; i++) d[i] = Math.sin(TAU * 1100 * i / r) * Math.exp(-i / r / .012); })
    };
  }
  const STROKES = {D:['ge','na'], H:['ge','tin'], N:['na'], I:['tin'], U:['tu'], G:['ge'], K:['ke'], T:['te'], R:['re'], _:[]};
  const LEVEL = {ge:.75, na:.5, tin:.5, tu:.55, te:.3, re:.28, ke:.4, foot:.6, click:.4};
  function hit(name, t, g = 1, rate = 1) {
    const s = ctx.createBufferSource(), v = ctx.createGain();
    s.buffer = bank[name]; s.playbackRate.value = rate; v.gain.value = LEVEL[name] * g;
    s.connect(v).connect(bus); s.start(t);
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
  function voice(rec, beat, t, dur, run) {                 // beat counts from the start of the recording
    const r = ctx.sampleRate, a = Math.round(t * r), len = Math.round((t + dur) * r) - a, one = 60 / rec.bpm * r;
    const d = stretch(rec.x, rec.sam + beat * one, rec.sam + (beat + 1) * one, len, run);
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
  function halt() { ticker?.terminate(); ticker = null; clearInterval(timer); if (bus) { const b = bus; b.gain.setTargetAtTime(0, ctx.currentTime, .015); setTimeout(() => b.disconnect(), 150); bus = null; } }

  function make() { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)({latencyHint:'interactive'}); build(); } }

  return {
    load,
    get running() { return !!bus; },
    // what the ear hears now, on the audio clock
    now() { return ctx ? ctx.currentTime - Math.min(.3, ctx.outputLatency || ctx.baseLatency || 0) : 0; },
    stop: halt,
    // o: taal, from, cycle, countIn, get() -> live settings, onBeat({i,t,dur,cycle}), onTempo(bpm)
    // rec: a loaded recording {x, sam, bpm, cycles, music} to play along, which starts again after its last cycle
    start(o) {
      halt();
      make();
      const ready = ctx.resume();
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 4;
      bus = ctx.createGain(); bus.gain.value = .9; bus.connect(comp).connect(ctx.destination);
      const mine = bus;
      let next = 0, i = o.from || 0, cycle = o.cycle || 0, round = 0, left = o.countIn, run = {at:null};
      const rec = o.rec;
      const pump = () => {
        if (bus !== mine || ctx.state !== 'running') return;
        if (!next) next = ctx.currentTime + .12;
        if (next < ctx.currentTime - .5) { next = ctx.currentTime + .05; run.at = null; }   // the computer slept: rejoin cleanly
        while (next < ctx.currentTime + .25) {
          const s = o.get(), dur = 60 / s.bpm;
          if (left > 0) { hit('click', next, 1); o.onBeat({i:-left, t:next, dur, cycle}); left--; next += dur; continue; }
          const b = o.taal.beats[i], quiet = s.test && round % 2 === 1;
          const beat = cycle * o.taal.n + i, over = rec && beat >= (rec.music || rec.cycles * o.taal.n);
          const acc = i === 0 ? 1.15 : b.j === 0 ? 1 : .82;
          if (!quiet) {
            if (rec && !over) voice(rec, beat, next, dur, run);
            if (s.tabla || over) [...b.bol[2]].forEach((c, k, a) => STROKES[c].forEach(n => hit(n, next + k * dur / a.length, acc * (k ? .8 : 1))));
            if (s.feet) for (let k = 0; k < s.laya; k++) hit('foot', next + k * dur / s.laya, k ? .55 : acc, 1 + ((i * s.laya + k) % 2 ? .05 : 0));
            if (s.click) hit('click', next, acc, i === 0 ? 1.6 : b.j === 0 ? 1.25 : 1);
          }
          if (quiet || over) run.at = null;
          o.onBeat({i, t:next, dur, cycle, quiet});
          next += dur;
          if (++i === o.taal.n) { i = 0; round++; cycle++; if (rec) cycle %= rec.cycles; if (s.ramp) o.onTempo(s.bpm + s.ramp); }
        }
      };
      ready.then(pump, () => {}); every(pump);
    }
  };
})();
