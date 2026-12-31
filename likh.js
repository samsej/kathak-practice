// Writes down what is heard: a recitation -> notation on the taal, for Rachna Studio. A first draft for the guru, never the last word. All of it on this
// device: a small net that hears bols (likh-net.js, trained by handover/listen/draft/), the phrases of the notation the site and the class already have, and
// arithmetic. No AI service. How often it is right: HANDOVER.md, "Notation from a recording".
// The way: hear() looks for a bol every hundredth of a second; grid() lays the beats; write() finds for every beat the phrase that fits both the
// sound and what usually follows; learn() teaches it the voice of one guru from bols whose place is known.
window.Likh = (() => {
  const R = 16000, HOP = .01, BANDS = 32, B = 10, A = 20, SPAN = B + A + 1, PW = 6, ST = 2, PLACES = (SPAN - PW) / ST + 1 | 0, LEAD = .3, SHIFT = LEAD - .0125, TICK = 24;
  // the sounds it tells apart, and how each is spelt. The order is that of the net: '-' (nothing begins here), these, then 30 rough ones (consonant and vowel)
  const SAME = {aa:'आ अ', aath:'आठ ८', chaar:'चार ४', chhah:'छह ६', da:'दा द ड', dha:'धा धाऽ ध', dhe:'धेत धे धेत्', dhi:'धि धी दि दी', dhin:'धिं धिन दीं', dhum:'धुम', dig:'दिग', do:'दो २', ek:'एक १', ga:'ग गा ऽग', ge:'गे घे', gi:'गि गी घि', ka:'क का ऽक', kat:'कत् कत', ki:'कि', na:'ना न ण नऽ णा ऽन नन', nau:'नौ ९', paanch:'पाँच ५', ra:'र रा', saat:'सात ७', ta:'ता त ट त्ता ताऽ ऽत', tat:'तत तत् तऽत', thei:'थै थई', thun:'थुं', ti:'ति टि ती टी', tig:'तिग्', tin:'तिं तिन तीं तीन ३', tra:'त्र त्राम', tu:'तू'};
  const FINE = Object.keys(SAME), ON = 'TKDGNX', VO = 'aiueo', ROUGH = [...ON].flatMap(a => [...VO].map(b => a + b)), CLASSES = 1 + FINE.length + 30, OF = new Map(FINE.flatMap((f, i) => SAME[f].split(' ').map(d => [d, i + 1])));
  const NEAR = 'Xa Xa Xa Xe Da Da De Di Di Du Di Do Xe Ga Ge Gi Ka Ka Ki Na No Xa Xa Xa Ta Ta Te Tu Ti Ti Ti Ta Tu'.split(' '), UP = Int16Array.from({length:CLASSES}, (_, k) => k === 0 ? -1 : k <= FINE.length ? ROUGH.indexOf(NEAR[k - 1]) : k - 1 - FINE.length);
  const rough = say => { const s = say.toLowerCase().replace(/^[–\- ]+/, ''); let v = [...s].find(c => VO.includes(c)) || 'a'; if (/ai|ei/.test(s)) v = 'e'; const c = s[0]; return (c === 'k' ? 'K' : c === 'g' ? 'G' : c === 'd' ? 'D' : c === 'n' || c === 'm' ? 'N' : c === 't' ? 'T' : 'X') + v; };
  const bare = d => d.replace(/ऽ/g, '') || d, idOf = (dev, say) => OF.get(dev) || OF.get(bare(dev)) || 1 + FINE.length + ROUGH.indexOf(rough(say || Vani.roman(dev))), dev0 = k => SAME[FINE[k - 1]]?.split(' ')[0];
  const rest = () => new Promise(r => setTimeout(r));

  // --- the ear ---
  let net; function weights() {
    if (net) return net; const read = (s, k) => Float32Array.from(atob(s), c => (c.charCodeAt(0) << 24 >> 24) * k); net = LIKH_NET.layers.map(l => ({w:read(l.w, l.k), b:Float32Array.from(l.b)})); net.prior = LIKH_NET.prior; net.v = LIKH_NET.v; return net;
  }
  const times = (x, n, w, m, out, from = 0, to = 0) => { for (let i = 0; i < n; i++) { const a = x[from + i]; if (a) for (let j = 0, p = i * m; j < m; j++) out[to + j] += a * w[p + j]; } };
  // a recording as loudness in 32 bands, its own quiet taken as zero
  function look(x) {
    const f = Listen.bands(R), n = x.length + Math.round((LEAD + .4) * R), y = new Float32Array(n); let s = 7; for (let i = 0; i < n; i++) { s = s * 16807 % 2147483647; y[i] = (s / 2147483647 - .5) * 3.4e-5; } for (let i = 0; i < x.length; i++) y[Math.round(LEAD * R) + i] += x[i];
    const F = Math.floor((n - f.w) / (HOP * R)) + 1, L = new Float32Array(F * BANDS), at = i => Math.round(i * HOP * R); for (let i = 0; i < F; i++) L.set(f.of(y.subarray(at(i), at(i) + f.w)), i * BANDS);
    for (let b = 0; b < BANDS; b++) { const v = new Float32Array(F); for (let i = 0; i < F; i++) v[i] = L[i * BANDS + b]; v.sort(); const p = .08 * (F - 1), k = Math.floor(p), low = 2 * (v[k] + (p - k) * ((v[k + 1] ?? v[k]) - v[k])) + 1e-10; for (let i = 0; i < F; i++) L[i * BANDS + b] = Math.log(L[i * BANDS + b] + low); }
    return {L, F};
  }
  // what the net makes of the moment i, before its last layer
  const u = new Float32Array(SPAN * BANDS); let mid;
  function deep(L, i, out) {
    const [a, b] = weights(), c = a.b.length; mid ||= new Float32Array(PLACES * c); let top = -Infinity, m = 0; const from = (i - B) * BANDS; for (let j = 0; j < u.length; j++) if (L[from + j] > top) top = L[from + j]; for (let j = 0; j < u.length; j++) m += u[j] = Math.max(-10, L[from + j] - top); m /= u.length; for (let j = 0; j < u.length; j++) u[j] = (u[j] - m) / 2.6;
    for (let p = 0; p < PLACES; p++) { for (let j = 0; j < c; j++) mid[p * c + j] = a.b[j]; times(u, PW * BANDS, a.w, c, mid, p * ST * BANDS, p * c); } for (let j = 0; j < mid.length; j++) if (mid[j] < 0) mid[j] = 0;
    out.set(b.b); times(mid, mid.length, b.w, b.b.length, out); for (let j = 0; j < out.length; j++) if (out[j] < 0) out[j] = 0; return out;
  }
  const soft = (z, o = 0) => { let t = -Infinity, s = 0; for (let k = 0; k < CLASSES; k++) t = Math.max(t, z[o + k]); for (let k = 0; k < CLASSES; k++) s += z[o + k] = Math.exp(z[o + k] - t); for (let k = 0; k < CLASSES; k++) z[o + k] /= s; };
  const loud = (x, t) => { let s = 0; const a = Math.max(0, Math.round(t * R)); for (let i = a; i < a + 1600 && i < x.length; i++) s += x[i] * x[i]; return 10 * Math.log10(s / 1600 + 1e-9); };
  // x: samples at 16000. head: the last layer as learn() left it, or none. tell(0..1). -> {Q: a chance for every sound, F, L, peaks: [{t, on}], secs}
  async function hear(x, {head, tell} = {}) {
    const {L, F} = look(x), last = head || weights()[2], n = weights()[1].b.length, h = new Float32Array(n), Q = new Float32Array(F * CLASSES); let t0 = performance.now();
    for (let i = 0; i < F; i++) { if (i < B || i >= F - A) { Q[i * CLASSES] = 1; continue; } deep(L, i, h); const z = Q.subarray(i * CLASSES, (i + 1) * CLASSES); z.set(last.b); times(h, n, last.w, CLASSES, z); soft(z); if (performance.now() - t0 > 40) { tell?.(i / F); await rest(); t0 = performance.now(); } }
    const on = i => 1 - Q[i * CLASSES], peaks = []; for (let i = 2; i < F - 2; i++) if (on(i) > .45 && on(i) >= Math.max(on(i - 2), on(i - 1), on(i + 1), on(i + 2))) { const p = peaks.at(-1), z = {i, t:i * HOP - SHIFT, on:on(i)}; z.db = loud(x, z.t); if (!p || i - p.i > 4) peaks.push(z); else if (z.on > p.on) peaks[peaks.length - 1] = z; }
    // a breath, a chair, the hall after the last bol: far below the usual loudness of this recitation, so no bol
    const usual = peaks.map(p => p.db).sort((a, b) => a - b)[Math.floor(peaks.length * .6)]; return {Q, F, L, peaks:peaks.filter(p => p.db > usual - 24), secs:x.length / R};
  }

  // --- the beats ---
  // How well a steady beat of q seconds fits what was heard, whatever its start: most sounds lie on the beat, its half or its quarters
  const PARTS = [[0, 1], [.5, .55], [.25, .25], [.75, .25], [1 / 3, .12], [2 / 3, .12]];
  const fit = (P, q, a) => { let s = 0; for (const p of P) { const f = (((p.t - a) / q) % 1 + 1) % 1; let b = -.25; for (const [c, w] of PARTS) { const d = Math.min(Math.abs(f - c), Math.abs(f - c - 1), Math.abs(f - c + 1)) * q; if (d < .055) b = Math.max(b, w * (1 - d / .09)); } s += b * p.on; } return s / P.length; };
  // the speed, when nobody knows it: likely ones, best first. Half and double fit nearly as well, so the guru has to be able to change it
  function speeds(H) {
    const P = H.peaks, all = []; if (P.length < 4) return [];
    // looked at piece by piece, because hardly anybody keeps one speed to the end
    const parts = []; for (let i = 0; i < P.length && parts.length < 8; ) { let j = i; while (j < P.length && P[j].t < P[i].t + 7) j++; if (j - i > 5 || !parts.length) parts.push(P.slice(i, j)); i = Math.max(j, i + 1); }
    for (let q = 1.6; q > .3; q *= .99) { let sum = 0; for (const w of parts) { let best = -9; for (const k of [.96, .98, 1, 1.02, 1.04]) for (let s = 0; s < 1; s += .05) { const v = fit(w, q * k, w[0].t + s * q) - Math.abs(k - 1) * .5; if (v > best) best = v; } sum += best; } const slots = (P.at(-1).t - P[0].t) / q / P.length; all.push({q, by:sum / parts.length - .34 * Math.abs(Math.log2(60 / q / 88)) - .1 * Math.max(0, slots - 1.5)}); }
    all.sort((x, y) => y.by - x.by); const out = []; for (const c of all) if (!out.some(o => Math.abs(Math.log(o.q / c.q)) < .06)) { out.push(c); if (out.length === 4) break; } return out.map(o => ({bpm:60 / o.q, by:o.by}));
  }
  // The time of every beat. bpm: about how fast; sam: about when the first beat falls (none: the first sound); steady: it was said to a click, so only the start is looked for.
  // The beat may drift, as it does when nobody plays along: each beat is moved a little towards the sounds near it.
  function grid(H, {bpm, sam = null, steady = false, late = .35}) {
    const P = H.peaks; if (!P.length) return null; let q = 60 / bpm, a = sam ?? P[0].t;
    if (steady) { let best = -9, b = a; for (let d = -.08; d < late; d += .01) { const v = fit(P, q, a + d) - Math.abs(d) * .15; if (v > best) { best = v; b = a + d; } } const at = []; for (let t = b; t < Math.max(H.secs, P.at(-1).t + q) + q; t += q) at.push(t); return trim(at, H); }
    // every way of walking through the sounds, a step being a beat that may be a little shorter or longer than the last one; the best way wins
    const C = .01, t0 = a - .15, N = Math.ceil((P.at(-1).t - t0 + 2 * q) / C) + 60, on = new Float32Array(N + 400), mid = P.map(p => p.db).sort((a, b) => a - b)[P.length >> 1]; for (const p of P) { const c = (p.t - t0) / C, w = p.on * Math.max(.4, Math.min(1.3, 1 + .04 * (p.db - mid))); for (let k = Math.max(0, Math.ceil(c - 8)); k <= c + 8; k++) on[k] = Math.max(on[k], w * (1 - Math.abs(k - c) / 11)); }
    const S = Array.from({length:19}, (_, k) => q * Math.exp((k - 9) * .025) / C), K = S.length, V = new Float64Array(N * K).fill(-1e9), from = new Int32Array(N * K).fill(-1);
    for (let t = 0; t <= Math.min(N - 1, 30); t++) for (let k = 5; k < 14; k++) V[t * K + k] = -.03 * Math.abs(t - 15) - .02 * (k - 9) ** 2;
    const last = Math.ceil((P.at(-1).t - t0) / C) - 8; let end = -1, top = -1e9;
    for (let t = 0; t < N; t++) for (let k = 0; k < K; k++) { const v = V[t * K + k]; if (v < -1e8) continue; if (t > last) { if (v > top) { top = v; end = t * K + k; } continue; }
      const s = S[k], g = v + on[t] + .4 * on[Math.round(t + s / 2)] + .12 * (on[Math.round(t + s / 4)] + on[Math.round(t + s * .75)]) - .75 - .004 * (k - 9) ** 2; for (let d = -2; d < 3; d++) { const k2 = k + d; if (k2 < 0 || k2 >= K) continue; const n = Math.round(t + S[k2]); if (n >= N) continue; const w = g - .06 * d * d; if (w > V[n * K + k2]) { V[n * K + k2] = w; from[n * K + k2] = t * K + k; } } }
    const at = []; for (let z = end; z >= 0; z = from[z]) at.push(Math.floor(z / K) * C + t0); at.reverse(); at.push(at.at(-1) + q); return trim(at, H);
  }
  // beats after the last sound are not beats of the piece. at holds one more time than there are beats
  const trim = (at, H) => { const z = H.peaks.at(-1).t; let n = at.findIndex(t => t > z + .06); if (n < 1) n = at.length - 1; const out = at.slice(0, n + 1); if (out.length <= n) out.push(out.at(-1) + (out.at(-1) - (out.at(-2) ?? out.at(-1) - .7))); return out; };

  // --- what usually follows what ---
  // a beat is a list of [place in it, sound, spelling], its key what tells it from others
  const key = c => c.map(([o, k, d]) => o + (k > FINE.length ? d : '.' + k)).join(' ');
  // layouts of whole pieces -> what is known of phrases. own: pieces of this guru, which count more
  function phrases(pieces) {
    const M = {one:new Map(), two:new Map(), next:new Map(), bol:new Map(), n:0, bols:0, word:new Map(), words:0, cell:new Map()}, add = (m, k, v = 1) => m.set(k, (m.get(k) || 0) + v), pair = (m, a, b, v) => { let x = m.get(a); if (!x) m.set(a, x = {n:0, of:new Map()}); x.n += v; add(x.of, b, v); };
    const keep = (k, c) => { const s = spell(c), x = M.cell.get(k); if (!x) M.cell.set(k, {c, s:new Map([[s, 1]])}); else x.s.set(s, (x.s.get(s) || 0) + 1); };
    for (const {ev, by = 1} of pieces) { const cs = []; for (const e of ev) { const b = Math.floor(e.t + 1e-6), o = Math.round((e.t - b) * TICK); (cs[b] ||= []).push([o, idOf(e.dev, e.say), bare(e.dev)]); } let p = '^', q = 0;
      for (let i = 0; i < cs.length; i++) { const c = cs[i] || [], k = key(c); add(M.one, k, by); M.n += by; pair(M.two, p, k, by); keep(k, c); p = k; for (const [, d] of c) { add(M.bol, d, by); M.bols += by; pair(M.next, q, d, by); q = d; } } }
    // the words of the table, spread evenly over a beat, alone and by twos
    const W = Vani.WORDS.map(w => w.parts.map(d => [OF.get(d) || 0, d])).filter(w => w.every(x => x[0])), even = l => l.map(([k, d], j) => [Math.round(j / l.length * TICK), k, d]), put = (l, v) => { const c = even(l), k = key(c); add(M.word, k, v); M.words += v; if (!M.cell.has(k)) keep(k, c); };
    for (const w of W) { for (let i = 1; i < w.length; i++) pair(M.next, w[i - 1][0], w[i][0], 3); put(w, 1); if (w.length > 1) for (const v of W) if (v.length > 1 && w.length + v.length <= 8) put([...w, ...v], .03); }
    return M;
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  function spell(c) { if (!c.length) return 'ऽ'; for (const n of [5, 7]) { const at = c.map(([o]) => Math.round(o * n / TICK)); if (c.length > 2 && c.every(([o], i) => Math.round(at[i] * TICK / n) === o) && !c.every(([o]) => o % 3 === 0 || o % 4 === 0)) { const out = Array(n).fill('ऽ'); c.forEach(([, , d], i) => { out[at[i]] = d; }); return out.join(' '); } } const g = c.reduce((g, [o]) => gcd(g, o), TICK), out = Array(TICK / g).fill('ऽ'); for (const [o, , d] of c) out[o / g] = d; return out.length > 1 && c.length === 1 && !c[0][0] ? c[0][2] : out.join(' '); }
  // a bol as it is mostly written where the table does not say: a ta after ki or dhi is ट
  const loose = l => l.map(([o, k], i) => [o, k, FINE[k - 1] === 'ta' && i && /^(ki|dhi|ti)$/.test(FINE[l[i - 1][1] - 1]) ? 'ट' : dev0(k)]);

  // --- writing it down ---
  // weights of what tells a good guess from a bad one, fitted on 1,506 beats whose notation is known: of the beats it gives 0.6 or less it is wrong in most, of the others right in 5 of 6
  const SURE = [.1727, .7802, .3827, .3394, .3727, -.1963, -1.5921, 1.5797], DOUBT = .6;
  // H from hear(), at from grid(), M from phrases(). -> for every beat {text, sure: 0..1, other: [text, ...]}
  async function write(H, at, M, {tell, lam = .5, more = 1.2, pri = .3} = {}) {
    const {Q, F, peaks} = H, prior = weights().prior, nb = at.length - 1, fr = t => Math.round((t + SHIFT) / HOP), S = new Map(), co = new Float32Array(F * 30); for (let i = 0; i < F; i++) for (let k = 1; k < CLASSES; k++) co[i * 30 + UP[k]] += Q[i * CLASSES + k];
    // how well each moment suits a sound; a bol may fall a little beside its place
    const suits = k => { let m = S.get(k); if (m) return m; const v = new Float32Array(F); m = new Float32Array(F); for (let i = 0; i < F; i++) { const q = i * CLASSES, on = 1 - Q[q]; v[i] = k > FINE.length ? Math.log(.5 * co[i * 30 + UP[k]] + .5 * Q[q + k] + .003 * on + 1e-5) - pri * Math.log(.031) : Math.log(.75 * Q[q + k] + .06 * co[i * 30 + UP[k]] + .03 * on + 1e-5) - pri * Math.log(prior[k] + 1e-3); }
      for (let i = 0; i < F; i++) { let b = v[i]; for (let d = 1; d < 6; d++) { if (i >= d) b = Math.max(b, v[i - d] - .05 * d * d); if (i + d < F) b = Math.max(b, v[i + d] - .05 * d * d); } m[i] = b; } S.set(k, m); return m; };
    const known = new Set([...M.one.keys(), ...M.word.keys()]), cellOf = new Map([...known].map(k => [k, M.cell.get(k).c])), FREE = Math.log(.12), us = d => ((M.bol.get(d) || 0) + .1) / (M.bols + 20);
    const free = c => { let v = FREE, q = 0; for (const [, d] of c) { if (!q) v += Math.log(us(d)); else { const x = M.next.get(q); v += Math.log(.8 * (x ? (x.of.get(d) || 0) / Math.max(x.n, 1) : 0) + .2 * us(d)); } q = d; } return v; }, singles = new Map(), single = (k, c) => { let v = singles.get(k); if (v === undefined) singles.set(k, v = .75 * (M.one.get(k) || 0) / M.n + .1 * (M.word.get(k) || 0) / M.words + .15 * Math.exp(free(c))); return v; };
    let beats = [], t0 = performance.now();
    for (let b = 0; b < nb; b++) {
      if (performance.now() - t0 > 40) { tell?.(b / nb); await rest(); t0 = performance.now(); }
      const a = at[b], q = at[b + 1] - a, mine = peaks.filter(p => p.t >= a - .12 * q && p.t < a + .88 * q).map(p => [p.t, more * (1.2 + Math.log(p.on / (1.02 - p.on)))]);
      const score = c => { let s = 0; for (const [o, k] of c) { const f = fr(a + o / TICK * q); if (f < 0 || f >= F) return -99; s += suits(k)[f]; } for (const [t, w] of mine) { let hit = false; for (const [o] of c) if (Math.abs(a + o / TICK * q - t) <= .075) { hit = true; break; } if (!hit) s -= w; } return s; }, L = [];
      for (const [k, c] of cellOf) { if (c.length > 1 && q / c.length < .06) continue; L.push({k, c, s:score(c)}); }
      // what nobody has written yet: the best sounds in each even division
      const seen = new Set(); for (const d of [1, 2, 3, 4, 5, 6, 8]) { if (q / d < .09) continue; let H = [[0, []]], ok = true; for (let j = 0; j < d; j++) { const f = fr(a + j * q / d); if (f < 0 || f >= F) { ok = false; break; } let quiet = 1; for (let i = Math.max(0, f - 3); i < Math.min(F, f + 4); i++) quiet = Math.min(quiet, Q[i * CLASSES]); const o = FINE.map((_, i) => [suits(i + 1)[f], i + 1]).sort((x, y) => y[0] - x[0]).slice(0, 3).concat([[Math.log(quiet + 1e-3), 0]]); H = H.flatMap(([s, c]) => o.map(([v, k]) => [s + v, k ? [...c, [Math.round(j / d * TICK), k]] : c])).sort((x, y) => y[0] - x[0]).slice(0, 8); }
        if (ok) for (const [, l] of H) { const c = loose(l), k = key(c); if (!cellOf.has(k) && !seen.has(k)) { seen.add(k); L.push({k, c, s:score(c)}); } } }
      for (const z of L) { z.u = single(z.k, z.c); z.by = z.s + lam * Math.log(z.u + 1e-12); } beats.push(L.sort((x, y) => y.by - x.by).slice(0, 60));
    }
    // the best way through, three times: from the second time on, what this piece itself has said counts too, because padhants repeat
    let mem = null, path = [], sum;
    for (let turn = 0; turn < 3; turn++) {
      const go = (p, z) => { const x = M.two.get(p), n = x?.n || 0, w = n / (n + 4); let v = (n ? w * (x.of.get(z.k) || 0) / n : 0) + (1 - w) * z.u; if (mem) { const y = mem.two.get(p), m = y?.n || 0, g = .5 * m / (m + 1); v = (.9 - g) * v + (m ? g * (y.of.get(z.k) || 0) / m : 0) + .1 * (mem.one.get(z.k) || 0) / nb; } return lam * Math.log(v + 1e-12); };
      const fw = [], bw = Array(nb), from = []; for (let b = 0; b < nb; b++) { const L = beats[b], P = beats[b - 1], v = new Float64Array(L.length), h = new Int16Array(L.length); L.forEach((z, i) => { if (!b) { v[i] = z.s + go('^', z); return; } let m = -Infinity, w = 0; for (let j = 0; j < P.length; j++) { const x = fw[b - 1][j] + go(P[j].k, z); if (x > m) { m = x; w = j; } } v[i] = m + z.s; h[i] = w; }); fw.push(v); from.push(h); }
      let i = fw[nb - 1].indexOf(Math.max(...fw[nb - 1])); path = Array(nb); for (let b = nb - 1; b >= 0; b--) { path[b] = i; i = from[b][i]; }
      if (turn < 2) { mem = {one:new Map(), two:new Map()}; let p = '^'; for (let b = 0; b < nb; b++) { const k = beats[b][path[b]].k; mem.one.set(k, (mem.one.get(k) || 0) + 1); let x = mem.two.get(p); if (!x) mem.two.set(p, x = {n:0, of:new Map()}); x.n++; x.of.set(k, (x.of.get(k) || 0) + 1); p = k; } continue; }
      bw[nb - 1] = new Float64Array(beats[nb - 1].length); for (let b = nb - 2; b >= 0; b--) { const L = beats[b], N = beats[b + 1]; bw[b] = Float64Array.from(L, z => { let m = -Infinity; for (let j = 0; j < N.length; j++) m = Math.max(m, bw[b + 1][j] + N[j].s + go(z.k, N[j])); return m; }); }
      sum = beats.map((L, b) => L.map((z, i) => [fw[b][i] + bw[b][i], z]).sort((x, y) => y[0] - x[0]));
    }
    const text = z => { const s = M.cell.get(z.k)?.s; return s ? [...s].sort((x, y) => y[1] - x[1])[0][0] : spell(z.c); };
    return sum.map((l, b) => { const z = beats[b][path[b]], top = l.find(x => x[1] === z)[0], o = l.filter(x => x[1] !== z), gap = o.length ? top - o[0][0] : 9, seen = new Set([text(z)]), other = []; for (const [, y] of o) { const t = text(y); if (!seen.has(t) && t.split(' ').length < 9) { seen.add(t); other.push(t); } if (other.length > 4) break; } // what tells a good guess from a bad one: is each sound really there, is it far ahead of the next guess, is it a known phrase, does the piece say it again
      const q = at[b + 1] - at[b], ear = z.c.map(([o, k]) => { const f = fr(at[b] + o / TICK * q); let m = 0; for (let i = Math.max(0, f - 5); i < Math.min(F, f + 6); i++) m = Math.max(m, Q[i * CLASSES + k] + .3 * co[i * 30 + UP[k]]); return Math.log(m + .01); });
      const w = [Math.min(8, gap), ear.length ? ear.reduce((a, c) => a + c, 0) / ear.length : 0, ear.length ? Math.min(...ear) : 0, Math.log(z.u + 1e-9), Math.min(4, mem.one.get(z.k) || 0), ear.length, ear.length ? 0 : 1]; return {text:text(z), sure:1 / (1 + Math.exp(-w.reduce((s, v, i) => s + v * SURE[i], SURE[7]))), other, c:z.c}; });
  }

  // --- learning a voice ---
  // bols: [{t: seconds, dev, say}] known to be in this recording -> what the net sees at them, to be kept: {h, y}
  async function examples(x, bols) {
    const {L, F} = look(x), n = weights()[1].b.length, h = [], y = [], put = (i, k) => { if (i < B || i >= F - A) return; h.push(deep(L, i, new Float32Array(n)).slice()); y.push(k); }, fr = t => Math.round((t + SHIFT) / HOP), on = new Uint8Array(F), at = bols.map(b => fr(begins(x, b.t))); let t0 = performance.now(), c = 0;
    for (const f of at) for (let d = -3; d < 4; d++) if (f + d >= 0 && f + d < F) on[f + d] = 1; const quiet = []; for (const f of at) for (let d = -14; d < 26; d++) if (f + d >= B && f + d < F - A && !on[f + d]) quiet.push(f + d);
    for (const [i, b] of bols.entries()) { const f = at[i], k = idOf(b.dev, b.say); for (const d of [0, 1, -1, 2, -2]) put(f + d, k); if (quiet.length) for (let j = 0; j < 3; j++) put(quiet[(c++ * 7919) % quiet.length], 0); if (performance.now() - t0 > 40) { await rest(); t0 = performance.now(); } } return {h, y};
  }
  // the same reading a little quicker and higher, and slower and lower: one voice is never twice the same
  async function many(x, bols) { const h = [], y = []; for (const v of [1, .93, 1.07]) { const z = v === 1 ? x : Float32Array.from({length:Math.floor(x.length / v) - 1}, (_, i) => { const p = i * v, a = Math.floor(p); return x[a] + (x[a + 1] - x[a]) * (p - a); }), e = await examples(z, bols.map(b => ({...b, t:b.t / v}))); h.push(...e.h); y.push(...e.y); } return {h, y}; }
  // where the sound really begins near a time: the steepest rise within a few hundredths of a second
  function begins(x, t) {
    const a = Math.max(0, Math.round((t - .12) * R)), e = [], S = 80; for (let i = a; i + 240 < Math.min(x.length, a + .3 * R); i += S) { let s = 0; for (let j = 0; j < 240; j++) { const d = x[i + j] - (x[i + j - 1] || 0); s += d * d; } e.push(Math.log(1e-9 + s / 240)); } if (e.length < 12) return t;
    let best = -Infinity, w = 0, up = 0; for (let i = 3; i < e.length - 3; i++) { const d = e[i + 1] + e[i + 2] + e[i + 3] - e[i - 1] - e[i - 2] - e[i - 3], u = (a + i * S + 120) / R, g = d - 60 * Math.max(0, Math.abs(u - t) - .01) - 30 * Math.abs(u - t); if (g > best) { best = g; w = u; up = d; } } return up > 2 && Math.abs(w - t) < .075 ? w : t;
  }
  // all examples of one voice -> a last layer of its own. It starts from the common one and is held near it, so a few examples do no harm
  async function learn({h, y}, {steps = 500, rate = 2e-3, tell} = {}) {
    const o = weights()[2], n = weights()[1].b.length, w = o.w.slice(), b = o.b.slice(), m = new Float32Array(w.length + CLASSES), v = new Float32Array(w.length + CLASSES), g = new Float32Array(w.length + CLASSES), z = new Float32Array(CLASSES), a = new Float32Array(n), S = 64; if (!y.length) return null; let t0 = performance.now(), seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let t = 1; t <= steps; t++) {
      g.fill(0); for (let s = 0; s < S; s++) { const i = Math.floor(rnd() * y.length); for (let j = 0; j < n; j++) a[j] = h[i][j] && rnd() < .65 ? h[i][j] / .65 : 0; z.set(b); times(a, n, w, CLASSES, z); soft(z); for (let k = 0; k < CLASSES; k++) z[k] = (z[k] - (k === y[i] ? .93 : 0) - .07 / CLASSES) / S; for (let j = 0; j < n; j++) if (a[j]) for (let k = 0, p = j * CLASSES; k < CLASSES; k++) g[p + k] += a[j] * z[k]; for (let k = 0; k < CLASSES; k++) g[w.length + k] += z[k]; }
      const r = rate * Math.max(.05, 1 - t / steps) / (1 - .9 ** t), c = 1 / (1 - .999 ** t); for (let p = 0; p < g.length; p++) { const d = g[p] + (p < w.length ? 6e-3 * (w[p] - o.w[p]) : 0); m[p] = .9 * m[p] + .1 * d; v[p] = .999 * v[p] + .001 * d * d; const e = r * m[p] / (Math.sqrt(v[p] * c) + 1e-8); if (p < w.length) w[p] -= e; else b[p - w.length] -= e; }
      if (performance.now() - t0 > 40) { tell?.(t / steps); await rest(); t0 = performance.now(); }
    }
    return {w, b};
  }
  return {R, DOUBT, CLASSES, FINE, SAME, idOf, hear, speeds, grid, phrases, write, spell, examples, many, learn, weights, fit, key};
})();
