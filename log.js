// What the student did: recitations, playing, reading, quizzes, videos and verses. Kept in this browser (localStorage,
// 'kathak-log', or 'kathak-log:<account>' when signed in), newest last. cloud.js copies it to and from the account.
// An entry: {id, t: when it began, u: last changed, n: 1 while the account does not have it yet, k: kind, ...}
//   recite {taal, pad, name, score, bols, beat, right, bpm, weak}   play {taal, pad, name, s, bpm, feet}
//   chapter {key, name, in, s}   read {key, name, in}   quiz {key, name, right, of}   watch {name, in}   verse {name, in}
window.Log = (() => {
  const MOST = 3000, DAY = 864e5;
  const who = () => { try { return JSON.parse(localStorage.getItem('kathak-who')); } catch { return null; } };      // {id, first} while signed in
  const key = (k, id = who()?.id) => id ? k + ':' + id : k;                                                        // every account has its own shelf in this browser
  const read = k => { try { const l = JSON.parse(localStorage.getItem(k)); return Array.isArray(l) ? l : []; } catch { return []; } };
  const all = (id) => read(key('kathak-log', id));
  const store = (l, id) => { const k = key('kathak-log', id); try { localStorage.setItem(k, JSON.stringify(l.slice(-MOST))); } catch { try { localStorage.setItem(k, JSON.stringify(l.slice(-MOST / 2))); } catch {} } };
  const name = () => crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
  function put(e) { const l = all(), i = l.findLastIndex(x => x.id === e.id); e.u = Math.max(Date.now(), (l[i]?.u || 0) + 1); e.n = 1; if (i < 0) l.push(e); else l[i] = e; store(l); dispatchEvent(new Event('kathak-log')); return e; }
  const add = (k, d) => put({id:name(), t:Date.now(), k, ...d});
  // something that takes time. least: seconds before it counts. seen: count only while the page is in view. stop() ends it
  function timed(k, d, least = 5, seen = true) {
    const e = {id:name(), t:Date.now(), k, ...d}; let ms = 0, from = seen && document.hidden ? null : performance.now();
    const keep = () => { if (from !== null) { const n = performance.now(); ms += n - from; from = n; } if (ms >= least * 1000) { e.s = Math.round(ms / 1000); put(e); } };
    const turn = () => { keep(); if (seen) from = document.hidden ? null : performance.now(); };
    document.addEventListener('visibilitychange', turn); addEventListener('pagehide', keep);
    return {stop() { keep(); from = null; document.removeEventListener('visibilitychange', turn); removeEventListener('pagehide', keep); }};
  }

  // --- the page: My progress ---
  const css = document.createElement('style');
  css.textContent = `
#mine-is{padding-block:30px 40px}#mine-is h1{font-size:clamp(34px,5vw,48px);margin:0 0 6px}#mine-is h2{font-size:26px;margin:34px 0 10px}#mine-is>p{max-width:75ch}
#mine-is .sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:20px 0 0}#mine-is .sum div{background:var(--card);border:1px solid var(--edge);border-radius:14px;padding:12px 16px}#mine-is dt{font-size:15px;color:var(--soft)}#mine-is dd{margin:0;font:400 34px/1.15 var(--big);color:var(--title)}#mine-is dd small{font:500 15px Mukta,sans-serif;color:var(--soft)}
#mine-is ul{list-style:none;margin:0;padding:0}#mine-is .pieces li,#mine-is .books li{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.6fr) auto;gap:4px 18px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}#mine-is li a{color:inherit;font-weight:700}#mine-is li span{font-size:16px;color:var(--soft)}#mine-is li b{white-space:nowrap}
#mine-is .bar{height:10px;border-radius:5px;background:var(--panel);border:1px solid var(--edge);overflow:hidden}#mine-is .bar i{display:block;height:100%;background:var(--accent)}
#mine-is .days h3{font:700 16px Mukta,sans-serif;margin:18px 0 2px;color:var(--alta)}#mine-is .days li{display:grid;grid-template-columns:76px minmax(0,1fr);gap:12px;padding:5px 0;line-height:1.4}#mine-is time{color:var(--soft);font-size:15px;line-height:1.6}
#mine-is .o{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}#mine-is .o button,#mine-is .go{font:inherit;min-height:44px;padding:6px 16px;border:1.5px solid var(--line);border-radius:8px;background:var(--panel);color:var(--on);cursor:pointer}#mine-is .none{background:var(--panel);border-radius:14px;padding:16px 20px;margin-top:20px}
@media(max-width:699px){#mine-is{padding-block:18px 30px}#mine-is .sum{grid-template-columns:1fr 1fr}#mine-is dd{font-size:28px}#mine-is .pieces li,#mine-is .books li{grid-template-columns:minmax(0,1fr) auto}#mine-is .pieces li>span,#mine-is .books li>.bar{grid-column:1/-1;grid-row:2}}`;
  document.head.append(css);
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[c]);
  const day = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }, date = t => new Date(t).toLocaleDateString(undefined, {weekday:'long', day:'numeric', month:'long'});
  const near = t => { const n = Math.round((day(Date.now()) - day(t)) / DAY); return n === 0 ? 'Today' : n === 1 ? 'Yesterday' : date(t); };
  const long = s => s < 60 ? `${s} s` : `${Math.round(s / 60)} min`;
  const link = e => `<a href="${e.taal ? `taal.html#${esc(e.taal)}${e.pad ? '--' + esc(e.pad) : ''}` : `#${esc(e.key)}`}">${esc(e.name)}</a>`;
  const TELL = {
    recite:e => `Recited ${link(e)}: <b>${e.score} of 100</b>${e.weak?.length ? `, to practise: ${e.weak.map(esc).join(', ')}` : ''}`,
    play:e => `Practised ${link(e)}${e.feet ? ', tatkar' : ''} for ${long(e.s)} at ${e.bpm} beats a minute`,
    chapter:e => `Opened ${link(e)} in ${esc(e.in)} for ${long(e.s)}`, read:e => `Finished reading ${link(e)} in ${esc(e.in)}`,
    quiz:e => `Quiz on ${link(e)}: <b>${e.right} of ${e.of}</b>`, watch:e => `Watched “${esc(e.name)}”`, verse:e => `Listened to a verse in ${esc(e.in)}`};
  // days in a row up to today, or up to yesterday when today is still empty
  function streak(l) { const on = new Set(l.map(e => day(e.t))); let d = day(Date.now()), n = 0; if (!on.has(d)) d = day(d - DAY / 2); while (on.has(d)) { n++; d = day(d - DAY / 2); } return n; }
  function page(box, books, levels = []) {
    const l = all(), week = l.filter(e => e.t > day(Date.now()) - 6 * DAY), sum = (l, f) => l.reduce((n, e) => n + (f(e) || 0), 0), said = l.filter(e => e.k === 'recite'), ago = said.filter(e => e.t > day(Date.now()) - 6 * DAY);
    const chapters = sum(books, b => b.of), had = sum(books, b => b.read), run = streak(l), pieces = new Map(); for (const e of said) { const k = e.taal + '--' + (e.pad || ''); pieces.set(k, [...pieces.get(k) || [], e]); }
    const days = new Map(); for (const e of [...l].sort((a, b) => b.t - a.t).slice(0, 120)) { const d = day(e.t); if (!days.has(d)) days.set(d, []); if (TELL[e.k]) days.get(d).push(e); }
    box.innerHTML = `<section id="mine-is" class="band"><h1>My progress</h1><p>What you practised, recited, read and answered. ${window.Cloud?.on ? '' : 'It is kept in this browser on this device only, so another device has its own.'}</p>${window.Cloud?.on ? '<p id="lga"></p>' : ''}
<dl class="sum"><div><dt>Days in a row</dt><dd>${run}</dd></div><div><dt>Practice in 7 days</dt><dd>${Math.round(sum(week, e => e.k === 'play' || e.k === 'recite' ? e.s : 0) / 60)} <small>min</small></dd></div><div><dt>Recitations in 7 days</dt><dd>${ago.length}${ago.length ? ` <small>average ${Math.round(sum(ago, e => e.score) / ago.length)}</small>` : ''}</dd></div><div><dt>Chapters read</dt><dd>${had} <small>of ${chapters}</small></dd></div></dl>
${l.length ? '' : '<p class="none">Nothing here yet. Play a taal, rehearse with the mic, or read a chapter, and it will show up.</p>'}
<h2>Recitations</h2>${pieces.size ? `<ul class="pieces">${[...pieces.values()].sort((a, b) => b.at(-1).t - a.at(-1).t).map(v => { const e = v.at(-1), best = Math.max(...v.map(x => x.score)); return `<li>${link(e)}<span>${v.length === 1 ? 'Once' : `${v.length} times, last scores ${v.slice(-5).map(x => x.score).join(', ')}`}. ${near(e.t)}${e.weak?.length ? `. To practise: ${e.weak.map(esc).join(', ')}` : ''}</span><b>Best ${best}</b></li>`; }).join('')}</ul>` : '<p>No recitation yet. On the <a href="taal.html">taal page</a>, press Rehearse with the mic.</p>'}
${[['Syllabus', levels, 'done'], ['Library', books, 'read']].filter(x => x[1].length).map(([head, l, word]) => `<h2>${head}</h2><ul class="books">${l.map(b => `<li><a href="#${b.id}">${esc(b.name)}</a><div class="bar" role="img" aria-label="${b.read} of ${b.of} ${word}"><i style="width:${100 * b.read / b.of}%"></i></div><span>${b.read} of ${b.of} ${word}${b.quiz ? `, quiz ${b.quiz[0].toLowerCase() + b.quiz.slice(1)}` : ''}</span></li>`).join('')}</ul>`).join('')}
${days.size ? `<h2>Day by day</h2><div class="days">${[...days].map(([d, v]) => `<h3>${near(d)}</h3><ul>${v.map(e => `<li><time>${new Date(e.t).toLocaleTimeString(undefined, {hour:'numeric', minute:'2-digit'})}</time><div>${TELL[e.k](e)}</div></li>`).join('')}</ul>`).join('')}</div>` : ''}
<div class="o"${l.length ? '' : ' hidden'}><button id="lgs">Save as a file</button><button id="lgc">Clear this history</button></div><p id="lgn" role="status"></p></section>`;
    const at = s => box.querySelector(s); let sure = false; if (at('#lga')) Cloud.line(at('#lga'));
    at('#lgs').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([sheet(all())], {type:'text/csv'})); a.download = 'kathak-practice-log.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
    at('#lgc').onclick = async () => { if (!sure) { sure = true; at('#lgc').textContent = 'Yes, clear it'; at('#lgn').textContent = `This removes the day by day history and the recitations${who() ? ' from your account and all your devices' : ''}. It cannot be undone. Chapters read and quiz scores stay.`; return; }
      at('#lgc').disabled = true; if (who() && !await Cloud.clear()) { at('#lgc').disabled = false; at('#lgn').textContent = 'The account could not be reached, so nothing was cleared. Try again when you are online.'; return; } store([]); page(box, books, levels); };
  }
  // for a spreadsheet; a cell never begins with a sign that a spreadsheet would take for a formula
  const cell = v => { v = String(v ?? ''); if (/^[=+\-@]/.test(v)) v = "'" + v; return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
  const KIND = {recite:'Recitation', play:'Practice', chapter:'Chapter opened', read:'Chapter finished', quiz:'Quiz', watch:'Video', verse:'Verse'};
  const sheet = l => '\ufeff' + [['When', 'What', 'Name', 'Section', 'Seconds', 'Tempo', 'Score', 'Out of', 'To practise'], ...l.map(e => [new Date(e.t).toLocaleString(), KIND[e.k] || e.k, e.name, e.in, e.s, e.bpm, e.score ?? e.right, e.k === 'recite' ? 100 : e.of, e.weak?.join('; ')])].map(r => r.map(cell).join(',')).join('\r\n');
  return {add, timed, all, store, who, key, page, sheet, streak, cell};
})();
