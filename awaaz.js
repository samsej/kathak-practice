// Awaaz: gives a composition a voice, out of real recorded bols. Nothing is synthesised: the bols of one voice are cut from its recordings and laid on the
// beat, whole words where the voice has said that word, else bol by bol. A word said a little slower or quicker is stretched without changing its pitch.
// A voice is a sound file and a list of clips: [[bols], [where each begins, in seconds after the pulse], begin, end]. The voices of the site are
// awaaz/young.mp3, the Young woman, which everyone hears first, and awaaz/house.mp3, the reciter (both cut from the padhants of the site, handover/studio); a guru's own voice is made in Rachna Studio, one bol at a time.
window.Awaaz = (() => {
  const RATE = 24000, LEAD = .06;
  // sounds that a listener takes for the same bol, tried in this order when the voice has never said the one that is written
  const LIKE = {'त':['ता', 'ट'], 'ता':['त'], 'ट':['त', 'ता'], 'तत्':['तत'], 'थई':['थै'], 'थै':['थई'], 'धि':['धी'], 'धी':['धि'], 'धिन':['धिं'], 'धिं':['धिन'], 'दि':['दी'], 'दी':['दि'], 'द':['दा'], 'दा':['द'], 'ना':['न'], 'न':['ना'], 'ती':['ति'], 'ति':['ती', 'टी'], 'टी':['ति', 'ती'], 'तीं':['तिं'], 'तिन':['तिं'], 'दीं':['दी'], 'टि':['टी', 'ति'], 'घि':['गि', 'गी'], 'ड़':['ड'], 'धुम':['धु'], 'तू':['तु'], 'का':['क'], 'क':['का'], 'गा':['ग'], 'ग':['गा'], 'गि':['गी'], 'गी':['गि'], 'धेत्':['धेत'], 'धेत':['धेत्'], 'कत':['कत्'], 'कत्':['कत'], 'घे':['गे'], 'के':['कि'],
    '१':['एक'], '२':['दो'], '३':['तीन'], '४':['चार'], '५':['पाँच'], '६':['छह'], '७':['सात'], '८':['आठ'], '९':['नौ'], 'एक':['१'], 'दो':['२'], 'तीन':['३'], 'चार':['४'], 'पाँच':['५'], 'छह':['६'], 'सात':['७'], 'आठ':['८'], 'नौ':['९']};
  // sound file and list -> a voice. The pulse at the start says where the file begins, because every browser adds its own delay
  async function decode(data) { const c = new OfflineAudioContext(1, 1, RATE); return (await new Promise((ok, no) => c.decodeAudioData(data, ok, no))).getChannelData(0); }
  function make(x, list, zero = null) { let p = 0; if (zero === null) { for (let i = 0; i < .4 * RATE; i++) if (Math.abs(x[i]) > Math.abs(x[p])) p = i; p += RATE; } else p = zero; return {x, zero:p, list:list.map(([p, t, a, z], i) => ({p, t, a, z, i}))}; }
  const homes = {}, home = (name = 'young') => homes[name] ||= Promise.all([fetch(`awaaz/${name}.mp3?v=1`).then(r => { if (!r.ok) throw Error('voice ' + r.status); return r.arrayBuffer(); }).then(decode), fetch(`awaaz/${name}.json?v=1`).then(r => r.json())]).then(([x, l]) => make(x, l)).catch(e => { delete homes[name]; throw e; });
  const has = (v, d) => v.list.some(c => c.p.includes(d)), stand = (v, d) => has(v, d) ? d : (LIKE[d] || []).find(o => has(v, o)) || null;
  // the bols of a composition that this voice cannot say
  const missing = (v, ev) => [...new Set(ev.map(e => e.dev))].filter(d => !stand(v, d));

  // len samples out of x between two places, the pitch kept: short overlapping pieces, each moved to where it fits the last one best
  function stretch(x, from, to, len) {
    const out = new Float32Array(len), src = to - from; if (Math.abs(src - len) < 8) { for (let i = 0; i < len; i++) out[i] = x[from + i] || 0; return out; }
    const W = Math.round(.03 * RATE), H = W >> 1, R = Math.round(.008 * RATE); let last = from;
    for (let a = 0, k = 0; a < len; a += H, k++) {
      let want = Math.round(from + a * src / len), best = want; if (k) { let top = -Infinity; const n = last + H; for (let p = want - R; p <= want + R; p++) { let c = 0, e = 1e-9; for (let j = 0; j < H; j += 3) { const v = x[p + j] || 0; c += v * (x[n + j] || 0); e += v * v; } c /= Math.sqrt(e); if (c > top) { top = c; best = p; } } }
      for (let j = 0; j < W && a + j < len; j++) { const w = j < H ? k ? .5 - .5 * Math.cos(Math.PI * j / H) : 1 : .5 + .5 * Math.cos(Math.PI * (j - H) / H); out[a + j] += w * (x[best + j] || 0); } last = best;
    }
    return out;
  }
  // which clips say it: ev as from Vani.single, q seconds in a beat. [{c clip, from, n, k}]. Long pieces first, then the nearest speed, then one not just used
  function plan(v, ev, q) {
    const say = ev.map(e => stand(v, e.dev)), gap = ev.map((e, i) => ev[i + 1] ? (ev[i + 1].t - e.t) * q : 1), out = [], used = new Map(); let turn = 0;
    for (let k = 0; k < ev.length;) {
      if (!say[k]) { k++; continue; } let best = null;
      for (const c of v.list) for (let f = 0; f < c.p.length; f++) {
        let n = 0, worst = 0; while (f + n < c.p.length && k + n < ev.length && c.p[f + n] === say[k + n]) { if (n) { const r = Math.log(gap[k + n - 1] / (c.t[f + n] - c.t[f + n - 1])); if (r > .3 || r < -.42) break; worst = Math.max(worst, Math.abs(r)); } n++; }
        if (!n) continue; const open = (c.t[f + n] ?? c.z) - c.t[f + n - 1], room = gap[k + n - 1];      // a bol cut out of the middle of a word sounds clipped, and one far longer than its place has to be cut short
        const by = n * 1.2 - worst * 1.5 - (f ? .5 : 0) - (f + n < c.p.length ? .5 : 0) - Math.max(0, open - room - .03) * 2.2 - Math.max(0, Math.min(room, .4) - open) * 1.6 - (used.has(c.i) ? Math.max(0, .5 - (turn - used.get(c.i)) * .08) : 0);
        if (!best || by > best.by) best = {by, c, from:f, n, k};
      }
      used.set(best.c.i, ++turn); out.push(best); k += best.n;
    }
    return out;
  }
  // -> samples at RATE: a pulse, then sam exactly one second after it, as in the recordings of the site, so sound.js plays it like any padhant. beats: how long it is in all
  function speak(v, ev, bpm, beats) {
    const q = 60 / bpm, sam = Math.round(1.1 * RATE), out = new Float32Array(sam + Math.ceil((beats * q + .4) * RATE)), P = plan(v, ev, q); out.fill(0);
    for (const {c, from, n, k} of P) {
      const x = v.x, z = v.zero, at = i => Math.round(z + c.t[from + i] * RATE), before = from ? .03 : Math.min(LEAD, c.t[from] - c.a), left = k ? (ev[k].t - ev[k - 1].t) * q : 1, lead = Math.min(before, left * .35);
      const put = (d, t, fin, fout) => { const s = sam + Math.round(t * RATE), a = Math.round(fin * RATE), b = Math.min(d.length, Math.round(fout * RATE)); for (let i = 0; i < d.length; i++) { const j = s + i; if (j < 0 || j >= out.length) continue; let g = 1; if (i < a) g = i / a; if (i >= d.length - b) g *= .5 + .5 * Math.cos(Math.PI * (i - d.length + b) / b); out[j] += d[i] * g; } };
      // the word up to its last bol is stretched into place in one go; the last bol then rings as long as there is room
      const t0 = ev[k].t * q, end = k + n < ev.length ? (ev[k + n].t - ev[k + n - 1].t) * q : 1.2, rest = Math.min((c.t[from + n] !== undefined ? c.t[from + n] - .02 : c.z) - c.t[from + n - 1], end - Math.min(.03, end * .2));
      const parts = []; let a = at(0) - Math.round(lead * RATE), len = Math.round(lead * RATE); const head = x.slice(a, a + len); parts.push(head);
      for (let i = 0; i + 1 < n; i++) { const w = Math.round((ev[k + i + 1].t - ev[k].t) * q * RATE) - Math.round((ev[k + i].t - ev[k].t) * q * RATE); parts.push(stretch(x, at(i), at(i + 1), w)); }
      parts.push(x.slice(at(n - 1), at(n - 1) + Math.round(rest * RATE))); const whole = new Float32Array(parts.reduce((s, p) => s + p.length, 0)); let o = 0; for (const p of parts) { whole.set(p, o); o += p.length; }
      put(whole, t0 - lead, .006, Math.min(.05, rest * .4));
    }
    let m = 0; for (const y of out) m = Math.max(m, Math.abs(y)); const g = m > .85 ? .85 / m : 1; for (let i = 0; i < out.length; i++) out[i] *= g;
    const p = Math.round(.1 * RATE); for (let i = -20; i <= 20; i++) out[p + i] = .95 * Math.exp(-((i / 3) ** 2)); return out;
  }
  // a guru's own recitation made to stand exactly on the beat, like every recording of the site: at[i] = the second in x of the beat from + i * step.
  // Each piece between two of them is stretched to its right length, so a voice that hurries a little does not run away from the hands
  function steady(x, at, step, bpm, beats, rate = RATE) {
    const q = 60 / bpm * step * rate, sam = Math.round(1.1 * rate), out = new Float32Array(sam + Math.ceil((beats * 60 / bpm + .4) * rate)), X = Math.round(.008 * rate); let m = 0;
    for (let i = 0; i + 1 < at.length; i++) { const to = sam + Math.round(i * q), len = Math.min(sam + Math.round((i + 1) * q), out.length) - to; if (len <= 0) break; const y = stretch(x, Math.round(at[i] * rate), Math.round(at[i + 1] * rate), len + X); for (let j = 0; j < y.length && to + j < out.length; j++) { const w = i && j < X ? j / X : j >= len ? 1 - (j - len) / X : 1; out[to + j] += y[j] * w; } }
    for (const y of out) m = Math.max(m, Math.abs(y)); const g = m > 0 ? .8 / m : 1; for (let i = 0; i < out.length; i++) out[i] *= g; pulse(out, rate); return out;
  }
  const pulse = (out, rate = RATE) => { const p = Math.round(.1 * rate); for (let i = -20; i <= 20; i++) out[p + i] = .95 * Math.exp(-((i / 3) ** 2)); };
  // the bols of one guru, cut out of what was recorded: takes [{x, p:[bols], t:[seconds in x], a, z}] -> {x: samples with the pulse, list: clips}
  function bank(takes) {
    const list = []; let at = 0, m = 0; for (const c of takes) { list.push([c.p, c.t.map(t => +(at + t - c.a).toFixed(4)), +at.toFixed(4), +(at + c.z - c.a).toFixed(4)]); at += c.z - c.a + .05; } const x = new Float32Array(Math.ceil((1.1 + at + .2) * RATE)); 
    takes.forEach((c, i) => { const s = Math.round((1.1 + list[i][2]) * RATE), a = Math.round(c.a * RATE), n = Math.round((c.z - c.a) * RATE); for (let j = 0; j < n; j++) x[s + j] = (c.x[a + j] || 0) * Math.min(1, j / 120, (n - j) / 480); });
    for (const y of x) m = Math.max(m, Math.abs(y)); if (m) for (let i = 0; i < x.length; i++) x[i] *= .8 / m; pulse(x); return {x, list};
  }
  function wav(x, rate = RATE) {
    const b = new DataView(new ArrayBuffer(44 + x.length * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); b.setUint32(4, 36 + x.length * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return new Blob([b.buffer], {type:'audio/wav'});
  }
  return {RATE, home, make, decode, missing, plan, speak, steady, bank, stretch, wav, stand};
})();
