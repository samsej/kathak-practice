// Hears a recording and sets it beside bols: finds where each bol falls (a guru's own recording), proposes the bols when none are written, and compares a
// student with the master. All of it on this device, with the ear of listen.js; nothing is sent. Rules and numbers only, no AI service.
window.Hear = (() => {
  const R = 16000, FIT = .15;
  async function samples(blob) { const c = new OfflineAudioContext(1, 1, R); const b = await c.decodeAudioData(await blob.arrayBuffer()), o = new Float32Array(b.length); for (let k = 0; k < b.numberOfChannels; k++) { const d = b.getChannelData(k); for (let i = 0; i < o.length; i++) o[i] += d[i] / b.numberOfChannels; } return o; }
  // every syllable in it: [{t, p, on}]. tell(0..1) for a progress bar; gives the page a chance to breathe
  async function syllables(x, tell) {
    const out = [], e = Listen.ear(R, h => out.push(h)), pad = new Float32Array(R * .8); for (let i = 0; i < pad.length; i++) pad[i] = (Math.random() - .5) * 2e-4; e.feed(pad, -.8);
    for (let i = 0, k = 0; i < x.length; i += 4096, k++) { e.feed(x.subarray(i, i + 4096), i / R); if (k % 8 === 7) { tell?.(i / x.length); await new Promise(r => setTimeout(r)); } } e.feed(pad, x.length / R); return out;
  }
  const sound = dev => { const s = Rehearse.syllables(Vani.roman(dev)).filter(Boolean)[0]; return s ? {on:s.on, vo:s.vo} : null; }, memo = new Map(), want = d => { if (!memo.has(d)) memo.set(d, sound(d)); return memo.get(d); };
  // how unlikely it is that this sound was that bol. The vowel is heard far better than the consonant, so it weighs more
  const cost = (p, w) => { const q = Listen.parts(p), v = Listen.VO.split('').reduce((s, c, i) => s + q.v[i] * (c === w.vo ? 1 : {ao:.5, ae:.3, ie:.7, ei:.7, uo:.8, ou:.8, oa:.5}[w.vo + c] || 0), 0), o = q.o[Listen.ON.indexOf(w.on)] + .35 * (q.o[{T:2, D:0, K:3, G:1, N:2, X:5}['TKDGNX'.includes(w.on) ? w.on : 'X']] || 0); return -Math.log(.04 + .96 * v) - .35 * Math.log(.08 + .92 * Math.min(1, o)); };

  // the written bols against what was heard, in order, without knowing the tempo: ev from Vani.single. -> for each bol the time it was heard, or null
  function align(ev, heard) {
    const n = ev.length, m = heard.length, W = ev.map(e => want(e.dev) || {on:'X', vo:'a'}), MISS = 2.1, MORE = 1.3, C = Array.from({length:n + 1}, () => new Float32Array(m + 1)), H = Array.from({length:n + 1}, () => new Uint8Array(m + 1));
    // the recording may begin with a theka or a count, and go on after the end: what is before the first and after the last bol costs less
    for (let j = 1; j <= m; j++) { C[0][j] = j * .25; H[0][j] = 2; } for (let i = 1; i <= n; i++) { C[i][0] = i * MISS; H[i][0] = 1; }
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) { let c = C[i - 1][j - 1] + cost(heard[j - 1].p, W[i - 1]) + (heard[j - 1].on < .55 ? .15 : 0), h = 3; const a = C[i - 1][j] + MISS, b = C[i][j - 1] + (i === n ? .25 : MORE); if (a < c) { c = a; h = 1; } if (b < c) { c = b; h = 2; } C[i][j] = c; H[i][j] = h; }
    const at = Array(n).fill(null); for (let i = n, j = m; i || j;) { const h = H[i][j]; if (h === 3) at[--i] = heard[--j]; else if (h === 1) i--; else j--; } return at;
  }
  // Where in the recording do the bols lie, and how fast? Tries every speed and every start with the first bols, then follows the best few through the whole
  // piece, a few beats at a time, because nobody keeps one speed exactly. -> {t: a time for every bol, q: seconds a beat for every bol, gain}
  function place(ev, heard) {
    const W = ev.map(e => want(e.dev) || {on:'X', vo:'a'}), n = ev.length, m = heard.length, H = heard.map(h => h.t), kinds = new Map(), K = W.map(w => { const k = w.on + w.vo; if (!kinds.has(k)) kinds.set(k, {w, c:Float32Array.from(heard, h => Math.max(-1, 2 - cost(h.p, w)))}); return kinds.get(k).c; });
    const gap = ev.map((e, i) => Math.min(i ? e.t - ev[i - 1].t : 9, i < n - 1 ? ev[i + 1].t - e.t : 9)), last = H[m - 1], tops = [];
    // one speed and one start: what the bols i0 to i1 gain
    const near = (t, j) => { while (j < m && H[j] < t) j++; return j; };
    const gain = (a, q, i0, i1) => { let j = near(a + ev[i0].t * q - .1, 0), s = 0, used = -1, hit = 0; const j0 = j; for (let i = i0; i < i1; i++) { const t = a + ev[i].t * q; j = near(t, j); const r = Math.min(.12, gap[i] * q * .45); let k = -1, b = -.9; for (const x of [j - 1, j]) if (x > used && x >= 0 && x < m) { const d = Math.abs(H[x] - t); if (d < r) { const g = K[i][x] - .5 * d / r; if (g > b) { b = g; k = x; } } } if (k >= 0) { used = k; hit++; } s += b; } return s - .45 * Math.max(0, near(a + ev[i1 - 1].t * q + .1, j) - j0 - hit); };
    const span = Math.min(n, 44), x0 = ev[0].t, wide = ev[n - 1].t - x0;
    for (const i0 of n > 90 ? [0, Math.min(n - span, 44)] : [0]) for (let q = 2; q > .2; q *= .992) { const len = (ev[i0 + span - 1].t - ev[i0].t) * q; if (len > last * 1.15 || wide * q < (last - H[0]) * .12) continue;
      for (let s = H[0] - .2 + (ev[i0].t - x0) * q; s < last - len * .8; s += Math.min(.05, q * .08)) { const a = s - ev[i0].t * q, g = gain(a, q, i0, i0 + span) / span; if (tops.length < 14 || g > tops.at(-1).g) { const twin = tops.findIndex(o => Math.abs(o.s - s) < .09 && Math.abs(o.q / q - 1) < .03); if (twin >= 0) { if (tops[twin].g >= g) continue; tops.splice(twin, 1); } tops.push({a, q, g, i0, s}); tops.sort((x, y) => y.g - x.g); tops.length = Math.min(14, tops.length); } } }
    if (!tops.length) return null;
    const follow = o => { const T = new Float64Array(n), Q = new Float64Array(n), hits = []; for (const dir of [1, -1]) { let {a, q} = o, i = dir > 0 ? o.i0 : o.i0 - 1; const P = dir > 0 ? [] : hits.slice(0, 40);
        while (i >= 0 && i < n) { let e = i; while (e + dir >= 0 && e + dir < n && Math.abs(ev[e + dir].t - ev[i].t) < 4) e += dir; const lo = Math.min(i, e), hi = Math.max(i, e);
          for (let turn = 0; turn < 2; turn++) { const found = []; let j = 0; for (let k = lo; k <= hi; k++) { const t = a + ev[k].t * q; j = near(t, j); const r = Math.min(.13, gap[k] * q * .5); let b = .2, z = -1; for (const x of [j - 1, j]) if (x >= 0 && x < m) { const d = Math.abs(H[x] - t); if (d < r) { const g = K[k][x] + 1 - .6 * d / r; if (g > b) { b = g; z = x; } } } if (z >= 0) found.push([ev[k].t, H[z], b]); }
            const near8 = P.filter(p => Math.abs(p[0] - ev[i].t) < 14).concat(found); if (near8.length > 5) { let w = 0, mx = 0, my = 0; for (const [x, y, g] of near8) { w += g; mx += g * x; my += g * y; } mx /= w; my /= w; let u = 0, v = 0; for (const [x, y, g] of near8) { u += g * (x - mx) * (y - my); v += g * (x - mx) ** 2; } if (v > 1) { const nq = Math.min(q * 1.04, Math.max(q * .96, u / v)); q = nq; a = my - mx * q; } }
            if (turn) { P.push(...found); if (dir > 0) hits.push(...found); } }
          for (let k = lo; k <= hi; k++) { T[k] = a + ev[k].t * q; Q[k] = q; } i = e + dir; } }
      let s = 0, used = -1; for (let i = 0; i < n; i++) { const j = near(T[i], Math.max(0, used)), r = Math.min(.12, gap[i] * Q[i] * .45); let b = -.9, k = -1; for (const x of [j - 1, j]) if (x > used && x >= 0 && x < m) { const d = Math.abs(H[x] - T[i]); if (d < r) { const g = K[i][x] - .5 * d / r; if (g > b) { b = g; k = x; } } } if (k >= 0) used = k; s += b; }
      const in_ = H.filter(t => t > T[0] - .1 && t < T[n - 1] + .1).length; return {t:T, q:Q, gain:(s - .3 * Math.max(0, in_ - n)) / n}; };
    return tops.map(follow).sort((x, y) => y.gain - x.gain)[0];
  }

  // a student's recording against the master. ev: the bols, Vani.single.
  // -> {score, bpm, bpms: [at the start, at the end], start, swing, list:[{...bol, kind, dt}], of, said}, or {none} too little was heard, or {lost} it is something else
  // cycle: beats, for something that is said round and round, such as a theka: then ev is one round, and the number of rounds is found.
  // unsure: it may be this one, but it was not heard clearly enough to be certain; the score is lower for that reason alone
  async function compare(ev, x, tell, {cycle = 0} = {}) {
    const heard = await syllables(x, tell); if (heard.length < Math.max(3, ev.length * .25)) return {score:0, none:true, heard:heard.length};
    if (cycle) { const one = ev, turns = (k, from = 0) => Array.from({length:k}, (_, c) => one.map(e => ({...e, t:e.t + (c + from) * cycle, round:c}))).flat(); let k = Math.max(1, Math.min(Math.ceil(24 / one.length), Math.floor(heard.length / one.length * 1.2))), p = place(turns(k), heard);
      if (p) { const q = p.q[0], a = p.t[0] - one[0].t * q, before = Math.max(0, Math.round((a - heard[0].t) / q / cycle)), all = before + Math.max(k, Math.round((heard.at(-1).t - a) / q / cycle + .25)); k = Math.min(200, all); } ev = turns(k); }
    const l = place(ev, heard); if (!l || l.gain < FIT) return {score:0, lost:true, heard:heard.length, gain:l?.gain};
    const wants = ev.map((e, i) => { const w = want(e.dev) || {on:'X', vo:'a'}, nx = ev[i + 1]?.t, pv = ev[i - 1]?.t; return {...w, t:l.t[i], gap:Math.min(nx === undefined ? 1 : nx - e.t, pv === undefined ? 1 : e.t - pv) * l.q[i], soft:e.t % 1 > 1e-6, i}; });
    const got = Rehearse.pair(wants, heard, 0); wants.forEach((w, i) => w.m = Rehearse.mark(w, got[i], 0)); const said = wants.filter(w => w.m.kind !== 'miss'), firm = said.filter(w => Math.abs(w.m.dt) < .3).map(w => Math.abs(w.m.dt)).sort((a, b) => a - b), n = ev.length, mid = [...l.q].sort((a, b) => a - b)[n >> 1];
    return {score:Math.round(Rehearse.total(wants) * Math.min(1, .45 + .55 * (l.gain - FIT) / .3)), unsure:l.gain < .35, bpm:60 / mid, bpms:[60 / l.q[0], 60 / l.q[n - 1]], start:l.t[0] - ev[0].t * l.q[0], swing:firm.length ? firm[firm.length >> 1] : 0, list:ev.map((e, i) => ({...e, kind:wants[i].m.kind, dt:wants[i].m.dt, heard:wants[i].m.heard})), of:n, said:said.length, gain:l.gain};
  }

  // a recording whose bols are written without notation: where in the beat does each fall? bpm may be 0 (unknown); units: the bols laid evenly (Vani.lay).
  // -> the same bols with the times that were really said, on a grid of quarters (or thirds), in beats from the first sam
  function timing(ev, at, bpm, sam, grid = 4) {
    const q = 60 / bpm, out = ev.map((e, i) => ({...e, t:at[i] ? Math.round((at[i].t - sam) / q * grid) / grid : null})); let sure = out.filter(e => e.t !== null).length;
    for (let i = 0; i < out.length; i++) if (out[i].t === null) { let j = i; while (j < out.length && out[j].t === null) j++; const a = i ? out[i - 1].t : (out[j]?.t ?? 0) - (j - i + 1) / grid, b = out[j]?.t ?? a + (j - i + 1) / grid; for (let k = i; k < j; k++) out[k].t = Math.round((a + (b - a) * (k - i + 1) / (j - i + 1)) * grid) / grid; i = j; }
    for (let i = 1; i < out.length; i++) if (out[i].t <= out[i - 1].t) out[i].t = out[i - 1].t + 1 / grid; return {ev:out, sure:sure / ev.length};
  }
  // the tempo and the place of the beat from the attacks alone. near: a tempo to look around, when it is known roughly
  function tempo(heard, near = 0) {
    const t = heard.map(h => h.t); let best = null; if (t.length < 6) return null; for (let bpm = near ? near * .94 : 50; bpm <= (near ? near * 1.06 : 130); bpm += .25) { const s = 60 / bpm / 4; for (let a = 0; a < 4; a++) { let re = 0, im = 0; for (const x of t) { const w = 2 * Math.PI * x / s; re += Math.cos(w); im += Math.sin(w); } const by = Math.hypot(re, im) / t.length - (near ? 0 : Math.abs(Math.log2(bpm / 85)) * .06); if (!best || by > best.by) best = {bpm, by, off:Math.atan2(im, re) / 2 / Math.PI * s}; break; } } return best;
  }
  // bols out of sound alone: the words of the master data that fit best. A draft, to be corrected. grid positions in quarters of a beat
  function guess(heard, bpm, sam, words) {
    const q = 60 / bpm / 4, W = words.map(w => ({dev:w.dev, parts:w.parts, w:w.parts.map(want), pay:w.pay ?? 1})).filter(w => w.w.every(Boolean)), n = heard.length, best = Array(n + 1).fill(null); best[0] = {c:0}; const slot = heard.map(h => Math.round((h.t - sam) / q));
    for (let i = 0; i < n; i++) { if (!best[i]) continue; const put = (j, c, w) => { if (!best[j] || best[i].c + c < best[j].c) best[j] = {c:best[i].c + c, from:i, w}; }; put(i + 1, 3.2, null);
      for (const w of W) { const m = w.w.length; if (i + m > n) continue; let c = .55 + w.pay * .5; for (let k = 0; k < m && c < 40; k++) { c += cost(heard[i + k].p, w.w[k]); if (k > 1) { const g = slot[i + k] - slot[i + k - 1], f = slot[i + 1] - slot[i]; if (g !== f) c += .8; } } put(i + m, c, w); } }
    const out = []; for (let j = n; j;) { const b = best[j]; if (b.w) out.unshift(...b.w.parts.map((p, k) => ({dev:p, t:slot[b.from + k] / 4, word:b.w.dev, first:!k}))); j = b.from; } return out;
  }
  // timed bols -> the rows of a notation: beats, commas and rests
  function rows(taal, list, title = '') {
    const T = Vani.T, ev = list.filter(e => e.t >= 0).map((e, i, l) => ({dev:e.dev, parts:[e.dev], t:Math.round(e.t * T), len:Math.round(((l[i + 1]?.t ?? Math.floor(e.t) + 1) - e.t) * T), line:0})); return Vani.write(taal, {events:ev, end:ev.length ? (Math.floor(ev.at(-1).t / T) + 1) * T : 0, notes:[]});
  }
  return {R, samples, syllables, align, place, compare, timing, tempo, guess, rows, cost, want};
})();
