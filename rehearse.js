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
  // A bol is only called another one when the ear is sure of it. Short vowels run into each other in quick speech (the a of
  // tirakita, te and ti, tu and to), so a near vowel counts for a part. Dha and Ta are not told apart at all.
  const NEAR = {a:{o:.6, e:.5, u:.3}, i:{e:.8}, e:{i:.8, a:.5}, u:{o:.9}, o:{u:.9, a:.6}};
  const fit = (p, s) => {                                   // vowel: 1 the right bol, 0 surely another one
    const {v} = Listen.parts(p); let vowel = 0, other = 0, own = 0;
    Listen.VO.split('').forEach((q, i) => { const k = q === s.vo ? 1 : NEAR[s.vo][q] || 0; vowel += k * v[i]; own += (k === 1 ? 1 : .6 * k) * v[i]; other = Math.max(other, (1 - k) * v[i]); });
    return {right:vowel > .12 || other < .75, vowel, own, heard:name(p)};
  };
  const name = p => { let b = 1; for (let i = 2; i <= 30; i++) if (p[i] > p[b]) b = i; const o = Listen.ON[(b - 1) / 5 | 0], v = Listen.VO[(b - 1) % 5]; return o === 'X' ? '' : ({T:'T', K:'K', D:'Dh', G:'G', N:'N'}[o] + ({a:'a', i:'i', u:'u', e:'e', o:'o'}[v])); };
  // wants: [{t, gap, on, vo, soft}], heard: [{t, p}], shift: how late the microphone hears a bol said exactly on the beat
  const reach = w => Math.min(.24, Math.max(.07, w.gap * .5)), good = w => Math.max(.05, Math.min(.085, w.gap * .13));
  function mark(w, e, shift) {
    if (!e) return {kind:'miss', pts:0};
    const dt = e.t - w.t - shift, a = Math.abs(dt), g = good(w), f = fit(e.p, w), time = w.soft ? 1 : a <= g ? 1 : Math.max(.1, 1 - .9 * (a - g) / Math.max(.03, reach(w) - g));
    return {dt, heard:f.heard, right:f.right, own:f.own, pts:f.right ? time : .4 * time, kind:!f.right ? 'off' : w.soft || a <= g ? 'ok' : dt < 0 ? 'early' : 'late'};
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
    let s = 0, n = 0, v = 0, said = 0; for (const w of list) { const k = w.soft ? .6 : 1; s += k * w.m.pts; n += k; if (w.m.kind !== 'miss') { v += w.m.own; said++; } }
    if (!n) return 0; const same = Math.min(1, Math.max(0, (v / said - .2) / .38)), sure = Math.min(1, said / 8);
    return Math.round(100 * s / n * (said ? 1 - .7 * sure * (1 - same) : 0));
  }
  const middle = a => [...a].sort((x, y) => x - y)[a.length >> 1];

  // --- on the page ---
  const css = document.createElement('style');
  css.textContent = `
#mic{display:inline-flex;align-items:center;gap:8px;font-weight:500;background:var(--panel)}#mic svg{width:20px;height:20px;flex:none}#mic[aria-expanded=true]{background:var(--deep);color:var(--on)}
#reh{background:var(--card);border:1.5px solid var(--edge);border-radius:14px;padding:14px 18px;margin:0 0 16px;scroll-margin:16px}#reh [hidden],#reh[hidden]{display:none!important}#reh p{margin:0}
#reh .set,#reh .now{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}#reh .say{font-weight:500;margin-bottom:8px;max-width:80ch}#reh .fine{font-size:15px;color:var(--soft);margin-top:8px;max-width:80ch}
#reh label{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}#reh input{width:20px;height:20px;accent-color:var(--accent)}#reh .go{background:var(--fill);border-color:var(--fill);color:var(--on);font-weight:700;padding-inline:22px}#reh .go:hover{background:var(--fill-over)}
#reh .num{font:400 60px/1 var(--big);color:var(--title);min-width:1.6em}#reh .num small{font:500 16px Mukta,sans-serif;color:var(--soft)}
#reh .mid{flex:1 1 200px}#reh .last{font-size:22px;font-weight:700;line-height:1.3}#reh .far{display:flex;flex-wrap:wrap;gap:2px 16px;justify-content:space-between;font-size:16px}#reh .track{height:12px;border-radius:6px;background:var(--panel);border:1px solid var(--edge);overflow:hidden;margin-top:4px}#reh .track i,#reh .lvl i{display:block;height:100%;width:0;background:var(--accent)}
#reh .hear{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--soft)}#reh .lvl{width:90px;height:10px;border-radius:5px;background:var(--panel);overflow:hidden;border:1px solid var(--edge)}#reh .warn{flex-basis:100%;font-weight:500;background:var(--wrong);color:var(--on);border-radius:8px;padding:6px 12px}
#reh .mic{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;margin:4px 0}#reh .mic select{max-width:100%}
#reh .res{display:grid;grid-template-columns:auto 1fr;gap:4px 22px;align-items:center;margin-bottom:12px}#reh .res h3{font-size:20px;margin:0}
#reh dl{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:10px 0 4px}#reh dl div{background:var(--row);border-radius:10px;padding:8px 12px}#reh dt{font-size:14px;color:var(--soft)}#reh dd{margin:0;font-weight:700;font-size:19px}
body.reciting #reh{position:sticky;top:8px;z-index:4}body.reh #play{display:none}.b[data-p]{outline:3px solid var(--accent);outline-offset:-1px}.b[data-p] *{opacity:1}
#reh .own{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin:8px 0}#reh .own a{margin-left:auto;color:inherit}#reh .own .all{font-weight:700;background:var(--deep);border-color:var(--deep);color:var(--on)}#reh li button{min-height:36px;padding:2px 12px;margin:2px 0 2px 8px;font-size:15px}
#reh .work{grid-column:1/-1}#reh ul{margin:4px 0 0;padding-left:20px}
#live{position:absolute;right:max(16px,calc((100vw - 1240px)/2));top:16px;z-index:2;text-align:right;background:var(--card);color:var(--ink);border-radius:12px;padding:8px 14px;min-width:112px}#live[hidden]{display:none}#live b{display:block;font:400 38px/1 var(--big);color:var(--title)}#live span{display:block;font-size:15px;font-weight:500;white-space:nowrap}
.b{position:relative}.b[data-r]::after{position:absolute;top:3px;right:3px;min-width:18px;height:18px;border-radius:9px;font:700 13px/18px Mukta,sans-serif;text-align:center;color:var(--on)}
.b[data-r=ok]::after{content:"✓";background:var(--right)}.b[data-r=early]::after{content:"‹";background:var(--read)}.b[data-r=late]::after{content:"›";background:var(--read)}.b[data-r=off]::after{content:"≠";background:var(--wrong)}.b[data-r=miss]::after{content:"–";background:var(--wrong)}
@media(max-width:699px),(max-height:500px) and (orientation:landscape){#live{display:none}#reh{padding:12px}
 body.reciting #bar{display:none}body.reciting #reh{border:0;padding:0;margin:0;background:none}body.reciting #reh .say{display:none}
 #reh .now{position:fixed;inset:auto 0 0;z-index:7;background:var(--card);border-top:1.5px solid var(--edge);box-shadow:0 -2px 10px rgb(var(--shade)/.19);padding:8px 12px calc(8px + env(safe-area-inset-bottom));gap:4px 12px;flex-wrap:wrap;min-height:112px}
 #reh .now .hear{display:none}#reh .now .num{font-size:44px;min-width:1.5em;text-align:center}#reh .now .mid{flex:1 1 0;min-width:0}#reh .now .last{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#reh .now .far{font-size:13px;gap:0 8px}#reh .now .go{min-height:56px;padding:4px 16px}#reh .now .go span{display:none}#reh .warn{font-size:14px;order:-1}#reh .num{font-size:46px}.b[data-r]::after{top:1px;right:1px;min-width:15px;height:15px;font-size:11px;line-height:15px}}
@media(max-height:500px) and (orientation:landscape){#reh .now{inset:auto 56vw 0 0}#reh .now .num{font-size:34px}#reh .now .go{padding:4px 10px}}`;
  document.head.append(css);
  const $ = s => document.querySelector(s), KEY = 'kathak-rehearse'; let mem = {phones:false, rounds:2, mic:'', best:{}, shift:{}}; try { Object.assign(mem, JSON.parse(localStorage.getItem(KEY))); } catch {}
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };
  // on: the microphone is open for a rehearsal. run: the rehearsal itself, from the first click to the score
  let page, on = false, run = null, delay = .02, peak = 1e-7, clock = 0, ended = -1e4;
  const button = document.createElement('button'), panel = document.createElement('div'), live = document.createElement('div');
  button.id = 'mic'; button.setAttribute('aria-controls', 'reh');
  const label = t => { button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg><span></span>'; button.lastChild.textContent = t; };
  panel.id = 'reh'; panel.hidden = true; live.id = 'live'; live.hidden = true;
  panel.innerHTML = `<div class="res" hidden></div><p class="say" role="status"></p>
<div class="now" hidden><p class="num"></p><div class="mid"><p class="last"></p><p class="far"><span></span><span></span></p><div class="track"><i></i></div></div><span class="hear">Microphone <span class="lvl"><i></i></span></span><button class="go">Stop<span> and see my score</span></button><p class="warn" role="alert" hidden></p></div>
<div class="set"><button class="go">Start reciting</button><label class="len">Length <select><option value="1">1 round</option><option value="2">2 rounds</option><option value="4">4 rounds</option><option value="8">8 rounds</option></select></label><label><input type="checkbox"> I am wearing headphones</label><button class="shut">Close</button></div><div class="mic"><span class="hear"><span class="lvl"><i></i></span></span><span class="which" role="status"></span><select aria-label="Which microphone" hidden></select><button class="check" hidden>Check again</button></div><p class="fine"></p>`;
  live.innerHTML = '<b></b><span></span><span></span>'; live.setAttribute('aria-hidden', true);
  const q = s => panel.querySelector(s), tell = t => { q('.say').textContent = t; q('.say').hidden = !t; };
  const fine = () => { q('.fine').textContent = (mem.phones ? 'With headphones you hear everything as usual, and only your voice reaches the microphone.' : 'Without headphones you hear only a soft click, so that the microphone hears you and not the tabla or the recording. With headphones you can recite along with them.') + ' It judges your timing and the vowels of the bols. It cannot reliably tell close pairs such as Dha and Ta apart. Your voice never leaves this device. It is kept only so that you can hear yourself, until you recite again or close this box.'; };
  const long = () => { const s = page.beats(mem.rounds) * 60 / page.bpm(); return s < 100 ? `about ${Math.max(5, Math.round(s / 5) * 5)} seconds` : `about ${Math.round(s / 60)} minutes`; };
  const ready = () => { q('.len').hidden = page.whole(); q('.len select').value = mem.rounds; q('input').checked = mem.phones; tell(`Press Start reciting. After a count of four, say each bol as its box lights up. ${page.whole() ? 'It ends with the nrutya' : `It ends by itself after ${mem.rounds === 1 ? '1 round' : mem.rounds + ' rounds'}`}, ${long()}. Your score shows as you go and at the end.`); };
  const why = e => ({NotAllowedError:/ Claude\//.test(navigator.userAgent) ? 'The browser window inside the Claude app cannot use the microphone. Open this page in Chrome or Safari to rehearse.' : 'The microphone is blocked. Allow it for this site in the browser, then press Start reciting again. On a Mac, also check System Settings, Privacy & Security, Microphone.', NotFoundError:'No microphone was found on this device.', NotReadableError:'Another app is using the microphone. Close it, then try again.', NotSupportedError:'This browser cannot use the microphone here. Open the page in Chrome, Edge or Safari.'}[e.name] || 'The microphone could not start. Press Start to try again.');
  // three faces of the panel: 'set' before a rehearsal, 'now' during one, 'done' with the score
  function face(f) {
    panel.hidden = false; document.body.classList.add('reh'); document.body.classList.toggle('reciting', f === 'now'); button.setAttribute('aria-expanded', true); q('.now').hidden = f !== 'now'; q('.set').hidden = f === 'now'; q('.fine').hidden = f !== 'set'; q('.mic').hidden = f !== 'set'; if (f !== 'done') q('.res').hidden = true;
    q('.set .go').textContent = f === 'done' ? 'Recite again' : 'Start reciting'; label(f === 'now' ? 'Stop and see my score' : 'Rehearse with the mic'); live.hidden = f !== 'now';
  }
  const clear = () => document.querySelectorAll('.b[data-r]').forEach(b => b.removeAttribute('data-r'));
  const rest = () => { on = false; run = null; clearInterval(clock); Listen.close(); mic = null; };
  function shut() { rest(); clear(); hush(); tape = null; document.body.classList.remove('reh', 'reciting'); panel.hidden = live.hidden = true; label('Rehearse with the mic'); button.setAttribute('aria-expanded', false); }
  // bring the panel into view, below the picture where that stays pinned on a phone
  const look = () => { panel.style.scrollMarginTop = [document.querySelector('#stage'), document.querySelector('#bar')].filter(x => x && getComputedStyle(x).position === 'sticky').reduce((n, x) => n + x.offsetHeight, 0) + 16 + 'px'; panel.scrollIntoView({block:innerWidth < 700 ? 'start' : 'nearest', behavior:matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); };
  button.onclick = () => { if (on) return page.stop(); if (performance.now() - ended < 1500) return; page.stop();   // a press meant as Stop, just after the end, must not hide the score
    clear(); hush(); tape = null; shown = page.id(); face('set'); fine(); ready(); look(); ensure().catch(() => {}); };
  q('.shut').onclick = () => { shut(); button.focus(); };
  q('.now .go').onclick = () => page.stop();
  q('.set .go').onclick = async () => {
    if (on) return; page.stop(); hush(); on = true; q('.res').hidden = true;
    try { const m = await ensure(); if (!on) return; if (m.dead) { on = false; return; } delay = m.delay; page.play(); }
    catch (e) { if (e.message !== 'closed') on = false; }
  };
  // open the microphone and make sure that it really gives sound, before anyone starts to recite
  let mic = null, trying = null;
  const which = t => { q('.which').textContent = t; };
  function ensure(id = mem.mic) {
    if (mic) return Promise.resolve(mic); if (trying) return trying;
    if (q('.set').hidden || !q('.res').hidden || q('.mic').hidden) face('set');
    which('Checking the microphone. Your browser may ask to use it: choose Allow.'); q('.check').hidden = q('.mic select').hidden = true;
    return trying = (async () => {
      try {
        const ctx = Sound.ctx; await Promise.all([ctx.resume(), net()]); const m = await Listen.find(ctx, take, id), all = await Listen.list().catch(() => []), pick = q('.mic select');
        pick.replaceChildren(...all.map(d => new Option(d.name, d.id))); pick.hidden = all.length < 2; pick.value = m.id;
        if (m.dead) { which(`${m.name ? `“${m.name}”` : 'The microphone'} is open but gives only silence${all.length > 1 ? ', and so do the others here' : ''}. In System Settings, Sound, Input, check that the level bar moves when you speak. If it does, close and reopen this browser, or try another one.`); q('.check').hidden = false; return m; }
        mem.mic = m.id; keep(); m.track.onended = () => { mic = null; if (on) page.stop(); }; which(`${pick.hidden && m.name ? m.name + ' is' : 'The microphone is'} working. Say a bol: the bar moves.`); return mic = m;
      } catch (e) { if (e.message !== 'closed') { console.error(e); which(why(e)); q('.check').hidden = false; Listen.close(); } throw e; }
      finally { trying = null; }
    })();
  }
  q('.check').onclick = () => ensure().catch(() => {});
  q('.mic select').onchange = e => { const id = e.target.value; Listen.close(); mic = trying = null; ensure(id).catch(() => {}); };
  let coming;                                               // the trained ear is fetched at the first rehearsal
  const net = () => coming ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = page.net; s.onload = ok; s.onerror = () => { coming = null; no(Error('net')); }; document.head.append(s); });
  q('input').onchange = e => { mem.phones = e.target.checked; keep(); fine(); };
  q('.len select').onchange = e => { mem.rounds = +e.target.value; keep(); ready(); };

  function take(d, t) {                                     // sound from the microphone, with the time of its first sample
    let s = 0; for (let i = 0; i < d.length; i += 4) s = Math.max(s, Math.abs(d[i])); peak = Math.max(s, peak * .85); panel.querySelectorAll('.lvl i').forEach(i => i.style.width = Math.min(100, Math.max(0, 100 + 28 * Math.log10(peak + 1e-6))) + '%');
    if (!run) return;
    run.came = t; run.top = Math.max(run.top, s);
    run.tape.push([t, d]); if (run.clicks) { run.raw.push([t, d]); }
    run.ear.feed(d, t); judge(t);
  }
  // the beat clock calls this for every beat it plans. words: the syllables of that beat, from taal.html
  function beat(b, words) {
    if (!run || run.end) return;
    run.beats.push(b);
    if (b.i < 0) { run.clicks?.push(b.t); return; }
    if (!run.zero) run.zero = b.t; run.n++;
    for (const w of words) { const x = {...w, t:b.t + w.at * b.dur, i:b.i, c:b.cycle}, p = run.wants.at(-1); x.gap = p ? x.t - p.t : b.dur; if (p) p.gap = Math.min(p.gap, x.gap); run.wants.push(x); }
    if (run.n >= run.all) run.end = b.t + b.dur;
  }
  // several times a second: the count-in, how far along, and whether the microphone hears anything
  function tick() {
    if (!run) return; const now = Sound.now(), b = run.beats.findLast(b => b.t <= now), [far, left] = q('.far').children;
    if (!b || b.i < 0) { q('.num').textContent = b ? -b.i : '4'; q('.last').textContent = 'Get ready'; far.textContent = 'Start after 4, 3, 2, 1'; live.children[0].textContent = q('.num').textContent; live.children[1].textContent = 'Get ready'; }
    else {
      const n = run.beats.filter(x => x.i >= 0 && x.t <= now).length; if (!run.done) { q('.num').textContent = live.children[0].textContent = '…'; q('.last').textContent = live.children[1].textContent = 'Say it now'; }
      far.textContent = page.where(b.cycle, b.i, run.from, mem.rounds); left.textContent = `${Math.max(0, Math.round((run.all - n) * b.dur))} s left`; live.children[2].textContent = `${n} of ${run.all} beats`; q('.track i').style.width = 100 * n / run.all + '%';
    }
    const late = run.zero && now - run.zero > 3.5, deaf = now - (run.came || run.begun) > 2 || run.top < 1e-6 && now - run.begun > 3, w = q('.warn');
    const say = deaf ? 'The microphone has gone silent. Press Stop, then choose another one.' : late && !run.heard.some(e => e.t > now - 6) ? 'I cannot hear your bols. Speak louder, or come closer to the microphone.' : '';
    if (w.textContent !== say) { w.textContent = say; w.hidden = !say; }
    if (now - (run.came || run.begun) > 1) judge(now);      // the microphone went quiet for good: the marks still have to move on
    if (run && run.end && now > run.end + 1.5) page.stop();
  }
  function judge(now) {
    if (run.clicks && run.zero && now > run.zero - .02) {   // the four clicks are over: how late did they reach the microphone?
      if (!mem.phones) {
        const rate = run.rate, t0 = run.raw[0]?.[0] ?? 0, all = new Float32Array(run.raw.reduce((n, r) => n + r[1].length, 0)); let k = 0; for (const [, d] of run.raw) { all.set(d, k); k += d.length; }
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
    if (run.end && now > run.end - .2 && run.done === run.wants.length) page.stop();
  }
  const WORD = {ok:'On the beat', early:'Early', late:'Late', off:'Another bol?', miss:'Not heard'}, ORDER = ['miss', 'off', 'early', 'late', 'ok'];
  const say = w => `${page.bol(w.c, w.i)}: ${WORD[w.m.kind][0].toLowerCase() + WORD[w.m.kind].slice(1)}`;
  function show(w) {
    const beat = run.wants.slice(Math.max(0, run.done - 9), run.done).filter(x => x.i === w.i && x.c === w.c), worst = ORDER.find(k => beat.some(x => x.m.kind === k));
    const cell = page.cell(w.c, w.i); if (cell) cell.dataset.r = worst;
    const what = WORD[w.m.kind]; q('.num').textContent = live.children[0].textContent = total(run.wants.slice(0, run.done)); live.children[1].textContent = what; q('.last').textContent = say(w);
  }
  // --- hear yourself: the last recitation, kept in memory only ---
  let tape = null, sounding = null, moving = 0;
  function hush() { clearInterval(moving); if (sounding) { sounding.onended = null; try { sounding.stop(); } catch {} sounding = null; } document.querySelectorAll('.b[data-p]').forEach(b => b.removeAttribute('data-p')); const b = q('.own .all'); if (b) { b.textContent = '▶ Hear myself'; q('.own span').textContent = 'Tap any marked bol to hear just that one.'; } }
  function keepTape(r, list) {
    const n = r.tape.reduce((n, [, d]) => n + d.length, 0); if (!n) return null; const b = Sound.ctx.createBuffer(1, n, r.rate), x = b.getChannelData(0); let k = 0, top = 1e-4;
    for (const [, d] of r.tape) { x.set(d, k); k += d.length; }
    const from = Math.max(0, Math.round((r.zero - r.tape[0][0]) * r.rate)), tops = []; for (let i = from; i < n; i += 480) { let m = 0; for (let j = i; j < Math.min(n, i + 480); j += 3) m = Math.max(m, Math.abs(x[j])); tops.push(m); }
    top = Math.max(top, tops.sort((a, b) => a - b)[Math.floor(tops.length * .98)] || 0);
    return {id:r.id, buffer:b, t0:r.tape[0][0], end:r.tape.at(-1)[0] + r.tape.at(-1)[1].length / r.rate, shift:r.shift, list, gain:Math.min(60, .5 / top)};
  }
  // from one moment of the recitation to another
  async function hear(a, b, all) {
    page.stop(); hush(); const T = tape, ctx = Sound.ctx; if (!T) return; await ctx.resume();
    a = Math.max(T.t0, a); b = Math.min(T.end, b); if (b - a < .05) return; const s = ctx.createBufferSource(), g = ctx.createGain(), soft = ctx.createDynamicsCompressor(), t = ctx.currentTime + .05;
    s.buffer = T.buffer; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(T.gain, t + .01); g.gain.setValueAtTime(T.gain, t + b - a - .02); g.gain.linearRampToValueAtTime(0, t + b - a); s.connect(g).connect(soft).connect(ctx.destination); s.start(t, a - T.t0, b - a); sounding = s; s.onended = hush;
    if (all) q('.own .all').textContent = '■ Stop'; let was = null;
    const move = () => { const now = a + Sound.now() - t, w = T.list.findLast(w => w.t + T.shift - .03 <= now && w.t + T.shift >= a - .1); if (!w || w === was) return; was = w; document.querySelectorAll('.b[data-p]').forEach(b => b.removeAttribute('data-p')); const cell = page.cell(w.c, w.i); if (cell) cell.dataset.p = ''; q('.own span').textContent = say(w); };
    moving = setInterval(move, 40); move();
  }
  const hearBol = w => { const k = tape.list.indexOf(w), n = tape.list.find((x, j) => j > k && x.t > w.t + .3), at = w.t + tape.shift; hear(at - .12, Math.max(at + .45, n ? n.t + tape.shift - .05 : at + .9)); };
  addEventListener('click', e => {                          // after a recitation a tap on a marked box plays that bol, and does not move the taal
    const c = tape && !on && !q('.res').hidden && !panel.hidden && e.target.closest?.('.b[data-r]'); if (!c || tape.id !== page.id()) return;
    const w = tape.list.findLast(w => page.cell(w.c, w.i) === c); if (w) { e.stopPropagation(); e.preventDefault(); hearBol(w); }
  }, true);
  // before the sound starts. from: the first cycle, at: the first beat
  function begin(from, at) {
    if (!on || !mic) return false;
    clear(); hush(); tape = null; face('now'); tell(''); q('.track i').style.width = 0; q('.far').lastChild.textContent = live.children[2].textContent = ''; q('.warn').hidden = true; q('.warn').textContent = ''; if (innerWidth >= 700) look();
    const out = Sound.ctx.outputLatency || Sound.ctx.baseLatency || .02;
    run = {wants:[], heard:[], beats:[], n:0, all:page.beats(mem.rounds) - at, from, done:0, clicks:[], raw:[], tape:[], begun:Sound.now(), came:0, top:0, shift:mem.phones && mem.shift.phones || out + delay, sure:false, id:page.id(), name:page.name(), rate:mic.rate, mic:mic.name};
    const me = run; run.ear = Listen.ear(mic.rate, e => me.heard.push(e)); clearInterval(clock); clock = setInterval(tick, 80); tick(); return true;
  }
  function finish() {
    if (!run) { if (on) { rest(); face('set'); ready(); ensure().catch(() => {}); } return; }
    const r = run, list = r.wants.slice(0, r.done); rest(); ended = performance.now(); face('done'); setTimeout(look);
    if (list.length < 4) { tell('It stopped before there was enough to score. Press Recite again, and keep saying the bols until it ends or for at least 4 bols.'); return; }
    if (!r.sure) r.shift = lineUp(list, r.heard, r.shift); if (mem.phones && !r.sure) mem.shift.phones = r.shift;
    const got = pair(list, r.heard, r.shift); list.forEach((w, k) => { w.m = mark(w, got[k], r.shift); });
    const said = list.filter(w => w.m.kind !== 'miss');
    if (said.length < list.length * .15) { clear(); tell(`No score: I heard only ${said.length} of ${list.length} bols. ` + (r.top < 1e-6 ? `No sound came from ${r.mic ? `“${r.mic}”` : 'the microphone'}. Press Close, then Rehearse with the mic, to check it.` : 'Come closer to the microphone, speak up, and press Recite again.')); return; }
    const score = total(list), pc = (a, b) => b ? Math.round(100 * a / b) + '%' : '–', firm = said.filter(w => !w.soft), lean = firm.length ? middle(firm.map(w => w.m.dt)) * 1000 : 0, res = q('.res'), before = mem.best[r.id] || 0; res.hidden = false;
    mem.best[r.id] = Math.max(before, score); keep();
    const groups = new Map(); for (const w of list) { const k = page.place(w.c, w.i); if (!groups.has(k)) groups.set(k, {k, say:page.bol(w.c, w.i), all:[]}); groups.get(k).all.push(w); }
    const weak = [...groups.values()].map(g => ({...g, s:total(g.all), kind:ORDER.map(k => [k, g.all.filter(w => w.m.kind === k).length]).filter(([k]) => k !== 'ok').sort((a, b) => b[1] - a[1])[0]})).filter(g => g.s < 80).sort((a, b) => a.s - b.s).slice(0, 4);
    const DID = {miss:'was not heard', off:'sounded like another bol', early:'came early', late:'came late'}, esc = t => t.replace(/[&<>]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'})[c]);
    tell('');
    res.innerHTML = `<p class="num">${score}<small> of 100</small></p><div><h3>${score >= 90 ? 'Spot on' : score >= 75 ? 'Very good' : score >= 55 ? 'Getting there' : 'Keep practising'}</h3><p>${esc(r.name)}, ${list.length} bols checked. ${before && score > before ? `Your best so far. It was ${before}.` : before ? `Your best is ${before}.` : 'Your first score here.'}</p></div>
<dl><div><dt>On the beat</dt><dd>${pc(firm.filter(w => Math.abs(w.m.dt) <= good(w)).length, list.filter(w => !w.soft).length)}</dd></div><div><dt>Right bol</dt><dd>${pc(said.filter(w => w.m.right).length, list.length)}</dd></div><div><dt>Not heard</dt><dd>${list.length - said.length}</dd></div>${r.sure ? `<div><dt>You lean</dt><dd>${Math.abs(lean) < 20 ? 'Neither way' : `${Math.round(Math.abs(lean))} ms ${lean < 0 ? 'early' : 'late'}`}</dd></div>` : ''}</dl>
<div class="own"><button class="all">▶ Hear myself</button><span>Tap any marked bol to hear just that one.</span><a href="./#progress">My progress</a></div>
<div class="work">${weak.length ? `<b>Practise these</b><ul>${weak.map(g => `<li>${esc(g.k)}, ${esc(g.say)}: ${DID[g.kind[0]]}${g.kind[1] > 1 ? ` ${g.kind[1]} times` : ''}${g.kind[0] === 'miss' ? '' : `<button aria-label="Hear my ${esc(g.say)}">▶ Hear it</button>`}</li>`).join('')}</ul>` : '<p>No weak spots this time. Try it a little faster.</p>'}</div>`;
    page.log({score, bols:list.length, s:Math.round(list.at(-1).t - r.zero), beat:Math.round(100 * firm.filter(w => Math.abs(w.m.dt) <= good(w)).length / Math.max(1, list.filter(w => !w.soft).length)), right:Math.round(100 * said.filter(w => w.m.right).length / list.length), weak:weak.map(g => `${g.say} (${g.k.toLowerCase()})`)});
    tape = keepTape(r, list); q('.own').hidden = !tape; q('.own .all').onclick = () => sounding ? hush() : hear(r.zero + r.shift - .25, list.at(-1).t + r.shift + 1, true);
    q('.work').onclick = e => { const b = e.target.closest('button'); if (!b || !tape) return; const g = weak[[...q('.work ul').children].indexOf(b.closest('li'))]; hearBol(g.all.find(w => w.m.kind === g.kind[0])); };
  }
  // another taal, nrutya or tempo was chosen while the panel is open
  let shown = '';
  function fresh() {
    if (page && !on) { button.hidden = !page.can(); if (button.hidden && !panel.hidden) shut(); }       // a recording without written bols cannot be marked
    if (!page || panel.hidden || on) return; const id = page.id();
    if (id !== shown) { shown = id; hush(); tape = null; clear(); face('set'); fine(); ready(); ensure().catch(() => {}); } else if (q('.res').hidden && !q('.say').textContent.startsWith('No score')) ready();
  }
  function start(p) { page = p; label('Rehearse with the mic'); button.setAttribute('aria-expanded', false); document.querySelector('#info').append(button); document.querySelector('#info').after(panel); $('#stage').append(live); }
  addEventListener('pagehide', () => { hush(); if (on) { page.stop(); rest(); } });
  return {start, fresh, begin, beat, finish, clear, get on() { return on && !!run; }, get phones() { return mem.phones; }, get run() { return run; }, get open() { return !panel.hidden; }, press() { q(on ? '.now .go' : '.set .go').click(); }, get tape() { return tape; },
    syllables, spoken, written, fit, mark, pair, lineUp, findClick, middle, good, reach, total};
})();
