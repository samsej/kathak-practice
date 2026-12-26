// Rehearse: the student says the bols into the microphone while the taal plays. Every bol is marked on its beat, and a
// score follows. listen.js hears, this file compares and shows, taal.html says which bols fall in a beat.
window.Rehearse = (() => {
  // --- which sounds a written bol is made of: 'TiRaKiTa' is Ta..., four syllables, each with a first sound and a vowel ---
  const FIRST = {t:'T', k:'K', d:'D', g:'G', n:'N', m:'N'}, VOWEL = {aa:'a', ai:'e', ei:'e', au:'o', ee:'i', oo:'u'};
  function syllables(roman) {                               // '–Ka' is a rest and Ka; [{say, on, vo} or null for a rest]
    const out = [], NUMBERS = ['', 'Ek', 'Do', 'Teen', 'Chaar', 'Paanch', 'Chhah', 'Saat', 'Aath', 'Nau'];
    const text = roman.replace(/[1-9]/g, d => NUMBERS[d]).replace(/[–-]/g, ' – ');
    for (const m of text.matchAll(/–|([bcdfghjklmnpqrstvwyz]*)(aa|ai|ei|au|ee|oo|[aeiou])/gi)) {
      if (m[0] === '–') { out.push(null); continue; }
      let c = m[1].toLowerCase(); if (c.length > 1) c = c.replace(/(?<=.)h/g, '').replace(/(?<=.)[rlyvw]+$/, '');
      const inside = m.index && /[a-z]/i.test(text[m.index - 1]), said = (inside ? m[1].match(/(ch|sh|[bcdfghjklmnpqrstvwyz])h?[ry]?$/i)?.[0] || '' : m[1]) + m[2];     // the end of the last syllable is not part of this one
      out.push({say:said[0].toUpperCase() + said.slice(1).toLowerCase(), on:FIRST[c.at(-1)] || 'X', vo:VOWEL[m[2].toLowerCase()] || m[2].toLowerCase()});
    }
    return out;
  }
  // a bol of the theka: [roman, devanagari, strokes]; the strokes say where in the beat each syllable falls
  const ODD = {Tikda:[0, .75], NaTrak:[0, .5], TrakDhi:[0, .5]};
  function spoken([roman, , strokes]) {
    const s = syllables(roman).filter(Boolean), at = [...strokes].map((c, i) => c === '_' ? -1 : i / strokes.length).filter(x => x >= 0);
    return s.map((x, i) => ({...x, at:ODD[roman]?.[i] ?? (at.length === s.length ? at[i] : i / s.length)}));
  }
  // a beat of a written nrutya: its syllables share the beat evenly. Only the first can be placed for sure, the rest are judged gently
  function written(roman) { const s = syllables(roman), n = s.length; return s.flatMap((x, i) => x ? [{...x, at:i / n, soft:i > 0}] : []); }

  // --- comparing ---
  const fit = (p, s) => {                                   // 1: the right bol, 0: surely another one
    const {v, o} = Listen.parts(p), vi = Listen.VO.indexOf(s.vo), near = {u:'o', o:'u', e:'i', i:'e'}[s.vo];
    const vowel = v[vi] + (near ? NEAR[s.vo] * v[Listen.VO.indexOf(near)] : 0), hard = o[0] + o[1], soft = o[2] + o[3] + o[4];
    const voice = s.on === 'X' ? 1 : 'TK'.includes(s.on) ? hard / (hard + soft + 1e-6) : soft / (hard + soft + 1e-6);
    return {right:vowel > .15 && voice > .04, vowel, voice, heard:name(p)};
  };
  const NEAR = {u:.7, o:.7, e:.35, i:.35};
  const name = p => { let b = 1; for (let i = 2; i <= 30; i++) if (p[i] > p[b]) b = i; const o = Listen.ON[(b - 1) / 5 | 0], v = Listen.VO[(b - 1) % 5]; return o === 'X' ? '' : ({T:'T', K:'K', D:'Dh', G:'G', N:'N'}[o] + ({a:'a', i:'i', u:'u', e:'e', o:'o'}[v])); };
  // wants: [{t, gap, on, vo, soft}], heard: [{t, p}], shift: how late the microphone hears a bol said exactly on the beat
  const reach = w => Math.min(.24, Math.max(.07, w.gap * .5)), good = w => Math.max(.05, Math.min(.085, w.gap * .13));
  function mark(w, e, shift) {
    if (!e) return {kind:'miss', pts:0};
    const dt = e.t - w.t - shift, a = Math.abs(dt), g = good(w), f = fit(e.p, w), time = w.soft ? 1 : a <= g ? 1 : Math.max(.1, 1 - .9 * (a - g) / Math.max(.03, reach(w) - g));
    return {dt, heard:f.heard, right:f.right, vowel:f.vowel, pts:f.right ? time : .4 * time, kind:!f.right ? 'off' : w.soft || a <= g ? 'ok' : dt < 0 ? 'early' : 'late'};
  }
  // the best pairing of what was wanted with what was heard, in order
  function pair(wants, heard, shift) {
    const n = wants.length, m = heard.length, cost = Array.from({length:n + 1}, () => new Float64Array(m + 1)), how = Array.from({length:n + 1}, () => new Uint8Array(m + 1));
    for (let j = 1; j <= m; j++) { cost[0][j] = j * .12; how[0][j] = 2; }
    for (let i = 1; i <= n; i++) { cost[i][0] = i; how[i][0] = 1; const w = wants[i - 1], r = reach(w); for (let j = 1; j <= m; j++) {
      let c = cost[i - 1][j] + 1, h = 1; const s = cost[i][j - 1] + .12; if (s < c) { c = s; h = 2; }
      const d = Math.abs(heard[j - 1].t - w.t - shift); if (d < r) { const k = cost[i - 1][j - 1] + .55 * d / r + ((heard[j - 1].fits ||= new Map()).get(w.on + w.vo) ?? (heard[j - 1].fits.set(w.on + w.vo, fit(heard[j - 1].p, w).right ? 0 : .3), heard[j - 1].fits.get(w.on + w.vo))); if (k < c) { c = k; h = 3; } }
      cost[i][j] = c; how[i][j] = h;
    } }
    const got = Array(n).fill(null); for (let i = n, j = m; i || j;) { const h = how[i][j]; if (h === 3) got[--i] = heard[--j]; else if (h === 1) i--; else j--; }
    return got;
  }
  // the shift that lines most bols up, near a first guess: the delay of the headphones, which no browser tells exactly
  function lineUp(wants, heard, guess) {
    const firm = wants.filter(w => !w.soft); if (firm.length < 6 || heard.length < 6) return guess;
    const gap = Math.min(...firm.map(w => w.gap)), wide = Math.min(.2, gap * .45); let best = guess, top = -1;
    for (let s = -wide; s <= wide + 1e-9; s += .01) { let c = 0; for (const w of firm) { let m = 0; for (const e of heard) { const d = (e.t - w.t - guess - s) / .05; if (Math.abs(d) < 3) m = Math.max(m, Math.exp(-d * d)); } c += m; } c *= 1 - .15 * Math.abs(s) / wide; if (c > top) { top = c; best = guess + s; } }
    return best;
  }
  // where in x (rate samples a second) the count-in click starts, or null when it is not there
  function findClick(x, rate) {
    const n = Math.round(.024 * rate), c = new Float32Array(n), s = new Float32Array(n); for (let i = 0; i < n; i++) { const e = Math.exp(-i / rate / .012), a = 2 * Math.PI * 1100 * i / rate; c[i] = e * Math.cos(a); s[i] = e * Math.sin(a); }
    const hop = Math.max(1, Math.round(rate / 4000)), v = []; for (let p = 0; p + n < x.length; p += hop) { let a = 0, b = 0; for (let i = 0; i < n; i += 2) { a += x[p + i] * c[i]; b += x[p + i] * s[i]; } v.push(a * a + b * b); }
    if (!v.length) return null; let k = 0; v.forEach((q, i) => { if (q > v[k]) k = i; }); const mid = [...v].sort((a, b) => a - b)[v.length >> 1];
    return v[k] > 40 * mid && v[k] > 1e-9 ? k * hop / rate : null;
  }
  // The score. One bol alone is hard to be sure of, but over many bols it shows clearly whether the right ones were said:
  // the trained ear gives the expected vowel .6 to .9 on average then, and .1 to .3 when other bols are said in the same rhythm.
  function total(list) {
    let s = 0, n = 0, v = 0, said = 0; for (const w of list) { const k = w.soft ? .6 : 1; s += k * w.m.pts; n += k; if (w.m.kind !== 'miss') { v += w.m.vowel; said++; } }
    if (!n) return 0; const same = Math.min(1, Math.max(0, (v / said - .15) / .4)), sure = Math.min(1, said / 8);
    return Math.round(100 * s / n * (said ? 1 - .7 * sure * (1 - same) : 0));
  }
  const middle = a => [...a].sort((x, y) => x - y)[a.length >> 1];

  // --- on the page ---
  const css = document.createElement('style');
  css.textContent = `
#mic{display:inline-flex;align-items:center;gap:8px;font-weight:500;background:var(--panel)}#mic svg{width:20px;height:20px;flex:none}#mic[aria-pressed=true]{background:var(--deep);color:var(--on)}
#reh{background:var(--card);border:1.5px solid var(--edge);border-radius:14px;padding:14px 18px;margin:0 0 16px;scroll-margin:16px}#reh[hidden]{display:none}
#reh .top{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}#reh .say{flex:1 1 240px;margin:0;font-weight:500}#reh .fine{font-size:15px;color:var(--soft);margin-top:8px;max-width:80ch}
#reh .lvl{width:90px;height:10px;border-radius:5px;background:var(--panel);overflow:hidden;border:1px solid var(--edge)}#reh .lvl i{display:block;height:100%;width:0;background:var(--accent)}
#reh label{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}#reh input{width:20px;height:20px;accent-color:var(--accent)}
#reh .res{display:grid;grid-template-columns:auto 1fr;gap:4px 22px;align-items:center;margin-top:10px}#reh .num{font:400 60px/1 var(--big);color:var(--title)}#reh .num small{font:500 16px Mukta,sans-serif;color:var(--soft)}#reh .res p{margin:0}#reh .res h3{font-size:20px;margin:0}
#reh dl{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0 4px}#reh dl div{background:var(--row);border-radius:10px;padding:8px 12px}#reh dt{font-size:14px;color:var(--soft)}#reh dd{margin:0;font-weight:700;font-size:19px}
#reh .work{grid-column:1/-1}#reh ul{margin:4px 0 0;padding-left:20px}
#live{position:absolute;right:max(16px,calc((100vw - 1240px)/2));top:16px;z-index:2;text-align:right;background:var(--card);color:var(--ink);border-radius:12px;padding:8px 14px;min-width:112px}#live[hidden]{display:none}#live b{display:block;font:400 38px/1 var(--big);color:var(--title)}#live span{font-size:15px;font-weight:500;white-space:nowrap}
.b{position:relative}.b[data-r]::after{position:absolute;top:3px;right:3px;min-width:18px;height:18px;border-radius:9px;font:700 13px/18px Mukta,sans-serif;text-align:center;color:var(--on)}
.b[data-r=ok]::after{content:"✓";background:var(--right)}.b[data-r=early]::after{content:"‹";background:var(--read)}.b[data-r=late]::after{content:"›";background:var(--read)}.b[data-r=off]::after{content:"≠";background:var(--wrong)}.b[data-r=miss]::after{content:"–";background:var(--wrong)}
@media(max-width:699px),(max-height:500px) and (orientation:landscape){#live{top:8px;right:8px;padding:4px 10px;min-width:84px}#live b{font-size:26px}#live span{font-size:13px}#reh{padding:12px}#reh .num{font-size:46px}.b[data-r]::after{top:1px;right:1px;min-width:15px;height:15px;font-size:11px;line-height:15px}}`;
  document.head.append(css);
  const $ = s => document.querySelector(s), KEY = 'kathak-rehearse'; let mem = {phones:false, best:{}, shift:{}}; try { Object.assign(mem, JSON.parse(localStorage.getItem(KEY))); } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };
  let page, on = false, run = null, ear = null, delay = .02, peak = 1e-7, raw = [];
  const button = document.createElement('button'), panel = document.createElement('div'), live = document.createElement('div');
  button.id = 'mic'; button.setAttribute('aria-pressed', false); button.setAttribute('aria-label', 'Rehearse with the microphone');
  button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg><span>Rehearse with the mic</span>';
  panel.id = 'reh'; panel.hidden = true; live.id = 'live'; live.hidden = true;
  panel.innerHTML = '<div class="top"><p class="say" role="status"></p><span class="lvl" aria-hidden="true"><i></i></span><label><input type="checkbox"> I am wearing headphones</label></div><div class="res" hidden></div><p class="fine"></p>';
  live.innerHTML = '<b></b><span></span>'; live.setAttribute('aria-hidden', true);
  const tell = t => { panel.querySelector('.say').textContent = t; };
  const fine = () => { panel.querySelector('.fine').textContent = (mem.phones ? 'With headphones you hear everything as usual, and only your voice reaches the microphone.' : 'Without headphones you hear only a soft click, so that the microphone hears you and not the tabla or the recording. With headphones you can recite along with them.') + ' It judges your timing and the vowels of the bols. It cannot reliably tell close pairs such as Dha and Ta apart. Your voice is checked on this device and is not recorded or sent anywhere.'; };
  // bring the panel into view, below the picture where that stays pinned on a phone
  const look = () => { const s = $('#stage'); panel.style.scrollMarginTop = (getComputedStyle(s).position === 'sticky' ? s.offsetHeight + (parseFloat(getComputedStyle(s).top) || 0) : 0) + 16 + 'px'; panel.scrollIntoView({block:innerWidth < 700 ? 'start' : 'nearest', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); };
  const ready = () => tell(`Press Play. After four clicks, say the bols aloud with the beat.`);
  const why = e => ({NotAllowedError:'The microphone is blocked. Allow it for this site in the browser, then press the button again.', NotFoundError:'No microphone was found on this device.', NotReadableError:'Another app is using the microphone. Close it, then try again.', NotSupportedError:'This browser cannot use the microphone here. Open the page in Chrome, Edge or Safari.'}[e.name] || 'The microphone could not start. Press the button to try again.');

  function off() { on = false; run = null; ear = null; Listen.close(); button.setAttribute('aria-pressed', false); panel.hidden = live.hidden = true; clear(); }
  const clear = () => document.querySelectorAll('.b[data-r]').forEach(b => b.removeAttribute('data-r'));
  button.onclick = async () => {
    if (on) { page.stop(); return off(); }
    page.stop(); on = true; button.setAttribute('aria-pressed', true); panel.hidden = false; panel.querySelector('.res').hidden = true; panel.querySelector('input').checked = mem.phones; fine(); tell('Your browser will ask to use the microphone. Choose Allow.');
    try {
      const ctx = Sound.ctx; await Promise.all([ctx.resume(), net()]);
      const got = await Listen.open(ctx, take); delay = got.delay; got.track.onended = () => { if (on) { page.stop(); off(); } }; ready();
    } catch (e) { if (e.message === 'closed') return; console.error(e); on = false; Listen.close(); button.setAttribute('aria-pressed', false); tell(why(e)); }
  };
  let coming;                                               // the trained ear is fetched the first time the button is pressed
  const net = () => coming ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = page.net; s.onload = ok; s.onerror = () => { coming = null; no(Error('net')); }; document.head.append(s); });
  panel.querySelector('input').onchange = e => { mem.phones = e.target.checked; keep(); fine(); if (run) page.stop(); };

  function take(d, t) {                                     // sound from the microphone, with the time of its first sample
    let s = 0; for (let i = 0; i < d.length; i += 4) s = Math.max(s, Math.abs(d[i])); peak = Math.max(s, peak * .85); panel.querySelector('.lvl i').style.width = Math.min(100, Math.max(0, 100 + 28 * Math.log10(peak + 1e-6))) + '%';
    if (!run) return;
    if (run.clicks) { run.raw.push([t, d]); }
    run.ear.feed(d, t); judge(t);
  }
  // the beat clock calls this for every beat it plans. words: the syllables of that beat, from taal.html
  function beat(b, words) {
    if (!run) return;
    if (b.i < 0) { run.clicks?.push(b.t); return; }
    if (run.clicks && !run.zero) run.zero = b.t;
    for (const w of words) { const x = {...w, t:b.t + w.at * b.dur, i:b.i, c:b.cycle}, p = run.wants.at(-1); x.gap = p ? x.t - p.t : b.dur; if (p) p.gap = Math.min(p.gap, x.gap); run.wants.push(x); }
    if (page.last(b.cycle, b.i)) run.end = true;
  }
  function judge(now) {
    if (run.clicks && run.zero && now > run.zero - .02) {   // the four clicks are over: how late did they reach the microphone?
      if (!mem.phones) {
        const rate = Sound.ctx.sampleRate, t0 = run.raw[0]?.[0], all = new Float32Array(run.raw.reduce((n, r) => n + r[1].length, 0)); let k = 0; for (const [, d] of run.raw) { all.set(d, k); k += d.length; }
        const found = run.clicks.map(t => { const a = Math.max(0, Math.round((t - t0) * rate)), x = findClick(all.subarray(a, a + Math.round(.38 * rate)), rate); return x === null ? null : x; }).filter(x => x !== null);
        if (found.length >= 3) { const m = middle(found), close = d => found.filter(x => Math.abs(x - m) < d).length >= 3; if (close(.04)) { run.shift = m; run.sure = close(.012); } }
      }
      run.clicks = run.raw = null;
    }
    const wait = run.shift + .3; let next;
    while ((next = run.wants[run.done]) && now > next.t + wait + reach(next)) {
      const same = run.wants.filter(w => w.t > next.t - 1.5 && w.t < now), got = pair(same, run.heard.filter(e => e.t > next.t - 1.8 + run.shift), run.shift);
      const w = next, m = mark(w, got[same.indexOf(w)], run.shift); w.m = m; run.done++; show(w);
      if (!run.sure && run.done >= 8 && run.done % 4 === 0) run.shift = lineUp(run.wants.slice(0, run.done).slice(-24), run.heard.slice(-60), run.shift);
    }
    if (run.end && run.done === run.wants.length) page.stop();
  }
  const WORD = {ok:'On the beat', early:'Early', late:'Late', off:'Another bol', miss:'Not heard'}, ORDER = ['miss', 'off', 'early', 'late', 'ok'];
  function show(w) {
    const beat = run.wants.slice(Math.max(0, run.done - 9), run.done).filter(x => x.i === w.i && x.c === w.c), worst = ORDER.find(k => beat.some(x => x.m.kind === k));
    const cell = page.cell(w.c, w.i); if (cell) cell.dataset.r = worst;
    live.hidden = false; live.children[0].textContent = total(run.wants.slice(0, run.done)); live.children[1].textContent = WORD[w.m.kind] + (w.m.kind === 'off' && w.m.heard ? `, ${w.m.heard}` : '');
  }
  // before the sound starts
  function begin() {
    if (!on || !Listen.isOpen) return false;
    clear(); fine(); live.hidden = true; panel.querySelector('.res').hidden = true; const out = Sound.ctx.outputLatency || Sound.ctx.baseLatency || .02;
    run = {wants:[], heard:[], done:0, clicks:[], raw:[], shift:mem.phones && mem.shift.phones || out + delay, sure:false, id:page.id(), name:page.name()};
    const me = run; run.ear = Listen.ear(Sound.ctx.sampleRate, e => me.heard.push(e)); tell('Listening. Say each bol as its box lights up.'); return true;
  }
  function finish() {
    if (!run) return; const r = run; run = null; live.hidden = true; const list = r.wants.slice(0, r.done);
    if (list.length < 4) { tell('Stopped before there was enough to score. Press Play to try again.'); return; }
    if (!r.sure) r.shift = lineUp(list, r.heard, r.shift); if (mem.phones && !r.sure) mem.shift.phones = r.shift;
    const got = pair(list, r.heard, r.shift); list.forEach((w, k) => { w.m = mark(w, got[k], r.shift); });
    const said = list.filter(w => w.m.kind !== 'miss'), score = total(list), pc = (a, b) => b ? Math.round(100 * a / b) + '%' : '–', firm = said.filter(w => !w.soft), lean = firm.length ? middle(firm.map(w => w.m.dt)) * 1000 : 0;
    const res = panel.querySelector('.res'), before = mem.best[r.id] || 0; res.hidden = false;
    if (said.length < list.length * .15) { tell('I could hardly hear any bols. Come closer to the microphone, speak up, and try again.'); res.hidden = true; look(); return; }
    mem.best[r.id] = Math.max(before, score); keep();
    const groups = new Map(); for (const w of list) { const k = page.place(w.c, w.i); if (!groups.has(k)) groups.set(k, {k, say:page.bol(w.c, w.i), all:[]}); groups.get(k).all.push(w); }
    const weak = [...groups.values()].map(g => ({...g, s:total(g.all), kind:ORDER.map(k => [k, g.all.filter(w => w.m.kind === k).length]).filter(([k]) => k !== 'ok').sort((a, b) => b[1] - a[1])[0]})).filter(g => g.s < 80).sort((a, b) => a.s - b.s).slice(0, 4);
    const DID = {miss:'was not heard', off:'may have been another bol', early:'came early', late:'came late'}, esc = t => t.replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'})[c]);
    tell(`${r.name}: ${list.length} bols checked.`);
    res.innerHTML = `<p class="num">${score}<small> of 100</small></p><div><h3>${score >= 90 ? 'Spot on' : score >= 75 ? 'Very good' : score >= 55 ? 'Getting there' : 'Keep practising'}</h3><p>${before && score > before ? `Your best so far. It was ${before}.` : before ? `Your best is ${before}.` : 'Your first score here.'}</p></div>
<dl><div><dt>On the beat</dt><dd>${pc(firm.filter(w => Math.abs(w.m.dt) <= good(w)).length, list.filter(w => !w.soft).length)}</dd></div><div><dt>Right bol</dt><dd>${pc(said.filter(w => w.m.right).length, list.length)}</dd></div><div><dt>Not heard</dt><dd>${list.length - said.length}</dd></div>${r.sure ? `<div><dt>You lean</dt><dd>${Math.abs(lean) < 20 ? 'Neither way' : `${Math.round(Math.abs(lean))} ms ${lean < 0 ? 'early' : 'late'}`}</dd></div>` : ''}</dl>
<div class="work">${weak.length ? `<b>Practise these</b><ul>${weak.map(g => `<li>${esc(g.k)}, ${esc(g.say)}: ${DID[g.kind[0]]}${g.kind[1] > 1 ? ` ${g.kind[1]} times` : ''}</li>`).join('')}</ul>` : '<p>No weak spots this time. Try it a little faster.</p>'}</div>`;
    panel.querySelector('.fine').textContent = ''; look();
  }
  function start(p) { page = p; document.querySelector('#info').append(button); document.querySelector('#info').after(panel); $('#stage').append(live); }
  addEventListener('pagehide', () => { if (on) { page.stop(); off(); } });
  return {start, begin, beat, finish, clear, get on() { return on && !!run; }, get phones() { return mem.phones; }, get wants() { return run; },
    syllables, spoken, written, fit, mark, pair, lineUp, findClick, middle, good, reach, total};
})();
