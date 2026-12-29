// The master data of the bols, and the rules that turn them into notation, footwork and a check of the count. No AI and no internet in here:
// a table, and arithmetic. studio.js shows it (Rachna Studio), taal.html plays what it makes, awaaz.js gives it a voice, tests/vani.js tests it.
// To add a bol: one line in WORDS. dev: how it is written; roman: the spellings people use, ours first; parts: its counts, one bol each.
// A word of four parts (tigda digdig) fills four counts. In plain text every part is one count; inside a beat of written notation a word shares the beat evenly.
window.Vani = (() => {
  const WORDS = `ता|ta taa|ता
त|ta.|त
थै|thei thai tei thayi thaiya|थै
थई|thei|थई
तत|tat|तत
तत्|tat|तत्
आ|aa a|आ
तिग्|tig|तिग्
दा|da|दा
दिग|dig|दिग
तिग्दा|tigda tigdha|तिग् दा
दिगदिग|digdig digadiga digadig|दिग दिग
तिग्दादिगदिग|tigdadigdig tigdadigadiga tigdhadigdig tigdadigadig tigadadigadiga|तिग् दा दिग दिग
तकिट|takita|त कि ट
ताकिट|taakita|ता कि ट
धिकिट|dhikita|धि कि ट
तकधिकिट|takadhikita takdhikita|त क धि कि ट
तकदिमी|takadimi|त क दि मी
तकधिमी|takadhimi|त क धि मी
तकजोनु|takajonu takajuno|त क जो नु
तक|tak taka|त क
धिमी|dhimi|धि मी
थोम|thom|थोम
त्राम|tram traam|त्राम
धा|dha dhaa|धा
दीं|deen|दीं
तीं|teen|तीं
तिन||तिन
तींतीं|tinteen|तीं तीं
घि|ghi|घि
तिटि|titi|ति टि
ड़|rda|ड़
धिं|dhin|धिं
धिन|dhin|धिन
धी|dhi dhee|धी
धि|dhi|धि
दी|dii dee|दी
दि|di|दि
ना|naa na|ना
न|na.|न
तिं|tin|तिं
ती|tii tee|ती
ति|ti|ति
तू|too tu|तू
गे|ge|गे
घे|ghe|घे
के|ke|के
क|ka|क
का|kaa|का
कि|ki|कि
ट|ta..|ट
टी|ttee|टी
ग|ga|ग
गा|gaa|गा
गी|gi gee|गी
कत|kat|कत
कत्|kat|कत्
थुं|thun thoon|थुं
धुम|dhum|धुम
धेत|dhet|धेत
धेत्|dhet|धेत्
धे|dhe|धे
धागे|dhage dhaage|धा गे
तिट|tita tete|ति ट
धिट|dhita|धि ट
किट|kita|कि ट
कता|kata|क ता
गदि|gadi|ग दि
गन|gana gan|ग न
गदिगन|gadigana gadigan|ग दि ग न
गदगिन|gadagina gadagin|ग द गि न
गिन|gina gin|गि न
गद|gada gad|ग द
तिटकता|titakata tetekata|ति ट क ता
तिटकतागदिगन|titakatagadigana tetekatagadigana|ति ट क ता ग दि ग न
तिटीकता||ति टी क ता
तिटी||ति टी
गदगीन||ग द गी न
टधा|tadha|ट धा
नधा||न धा
तिगदादिगदिग||तिग् दा दिग दिग
तिरकिट|tirakita tirkit tirakit|ति र कि ट
धिरकिट|dhirakita dhirkit|धि र कि ट
धिरधिर|dhiradhira dhirdhir|धि र धि र
तिरकिटतक|tirakitataka tirkittak|ति र कि ट त क
धुमकिट|dhumakita dhumkit|धु म कि ट
किड|kida|कि ड
किडधा|kidadha|कि ड धा
धिलांग|dhilang dhilaang|धि लां ग
थुंगा|thunga|थुं गा
धेत्ता|dhetta|धेत् ता
क्डान|kdan kadan kradhan|क्डान
धान|dhan dhaan|धा न
छूम|chhoom chum chhum|छूम
छननन|chhanana chananana|छ न न न
त्रक|trak|त्र क
एक|ek|एक
दो|do|दो
तीन|teen|तीन
चार|char chaar|चार
पाँच|panch paanch|पाँच
छह|chhah che chhe|छह
सात|saat sat|सात
आठ|aath ath|आठ
नौ|nau|नौ`.split('\n').map(l => { const [dev, roman, parts] = l.split('|'); return {dev, roman:roman.split(' ').filter(x => x && !x.endsWith('.')), parts:parts.split(' ')}; });
  // how one part is read in Roman letters. What is not here is spelt out letter by letter
  const ROMAN = {'ता':'Ta', 'त':'Ta', 'थै':'Thei', 'थई':'Thei', 'तत':'Tat', 'तत्':'Tat', 'आ':'Aa', 'तिग्':'Tig', 'दा':'Da', 'दिग':'Dig', 'थोम':'Thom', 'त्राम':'Traam', 'धा':'Dha', 'धिं':'Dhin', 'धिन':'Dhin', 'धी':'Dhi', 'दी':'Di', 'ना':'Na', 'तिं':'Tin', 'तिन':'Tin', 'ती':'Ti', 'तू':'Tu', 'का':'Ka', 'गा':'Ga', 'गी':'Gi', 'टी':'Ti', 'मी':'Mi', 'कत':'Kat', 'कत्':'Kat', 'थुं':'Thun', 'धुम':'Dhum', 'धेत':'Dhet', 'धेत्':'Dhet', 'छूम':'Chhoom', 'लां':'Laan', 'क्डान':'Kdaan', 'धान':'Dhaan', 'त्र':'Tra', 'र':'Ra', 'ड':'Da', 'एक':'Ek', 'दो':'Do', 'तीन':'Teen', 'चार':'Chaar', 'पाँच':'Paanch', 'छह':'Chhah', 'सात':'Saat', 'आठ':'Aath', 'नौ':'Nau', 'ऽ':'–', '१':'1', '२':'2', '३':'3', '४':'4', '५':'5', '६':'6', '७':'7', '८':'8', '९':'9'};
  const CON = {'क':'k', 'ख':'kh', 'ग':'g', 'घ':'gh', 'ङ':'n', 'च':'ch', 'छ':'chh', 'ज':'j', 'झ':'jh', 'ञ':'n', 'ट':'t', 'ठ':'th', 'ड':'d', 'ढ':'dh', 'ण':'n', 'त':'t', 'थ':'th', 'द':'d', 'ध':'dh', 'न':'n', 'प':'p', 'फ':'ph', 'ब':'b', 'भ':'bh', 'म':'m', 'य':'y', 'र':'r', 'ल':'l', 'व':'v', 'श':'sh', 'ष':'sh', 'स':'s', 'ह':'h', 'ळ':'l'}, VOW = {'ा':'aa', 'ि':'i', 'ी':'ee', 'ु':'u', 'ू':'oo', 'ृ':'ri', 'े':'e', 'ै':'ai', 'ो':'o', 'ौ':'au', 'ॉ':'o'}, INI = {'अ':'a', 'आ':'aa', 'इ':'i', 'ई':'ee', 'उ':'u', 'ऊ':'oo', 'ऋ':'ri', 'ए':'e', 'ऐ':'ai', 'ओ':'o', 'औ':'au'};
  function spell(dev) {                                     // letter by letter; the last bare consonant of a longer word keeps no a
    const s = [...dev.normalize('NFC').replace(/़/g, '')]; let o = '', sounds = 0;
    s.forEach((c, i) => { if (CON[c]) { o += CON[c]; const n = s[i + 1]; if (!VOW[n] && n !== '्') { const last = i === s.length - 1 && sounds > 0; if (!last) { o += 'a'; sounds++; } } } else if (VOW[c] || INI[c]) { o += VOW[c] || INI[c]; sounds++; } else if (c === 'ं' || c === 'ँ') o += 'n'; else if (c === 'ऽ') o += '–'; else if (/[a-z]/i.test(c)) o += c; });
    return o[0] ? o[0].toUpperCase() + o.slice(1) : '';
  }
  const known = p => ROMAN[p] || window.SAY?.[p], roman = p => known(p) || spell(p);
  const byDev = new Map(), byRoman = new Map(), plain = r => r.toLowerCase().replace(/[^a-z]/g, '');
  for (const w of WORDS) { byDev.set(w.dev, w); for (const r of w.roman) if (!byRoman.has(plain(r))) byRoman.set(plain(r), w); }
  const PARTS = new Set(WORDS.flatMap(w => w.parts)), LONG = Math.max(...WORDS.map(w => w.dev.length));

  // a word that a guru teaches: learn('नवतक', 'न व त क'). For this page only; studio.js keeps it with the class and with each composition
  function learn(dev, parts, roman = []) { parts = parts.split(/\s+/).filter(Boolean).flatMap(p => word(p)?.parts || []); if (!parts.length) return null; const w = {dev, parts, roman}; if (/[ऀ-ॿ]/.test(dev)) byDev.set(dev, w); else { const d = parts.join('').replace(/्(?=$)/, '्'); byRoman.set(plain(dev), {dev:d, parts, roman}); byDev.set(d, {dev:d, parts, roman}); } for (const p of parts) PARTS.add(p); return parts; }

  // --- reading ---
  const REST = /^(?:ऽ|s|–|—|-|~|\.|_)$/i;
  // one written word: the parts it is made of, and whether the table knows them. Words run together are taken apart, longest first
  function word(t) {
    const dev = /[ऀ-ॿ]/.test(t);
    if (dev) {
      t = t.replace(/[^ऀ-ॿ]/g, ''); if (byDev.has(t)) return {dev:t, parts:byDev.get(t).parts, sure:true}; if (known(t)) return {dev:t, parts:[t], sure:true};
      const l = cut(t, (s, i, n) => { const x = s.slice(i, i + n), after = s[i + n]; if (after && /[ऀ-ः़ा-्]/.test(after)) return null; return x === 'ऽ' ? {dev:'ऽ', parts:['ऽ']} : byDev.get(x) || null; }, LONG); if (l) return {dev:t, parts:l.flatMap(w => w.parts), sure:true};
      return {dev:t, parts:[t], sure:false};
    }
    const r = plain(t); if (!r) return null; if (byRoman.has(r)) { const w = byRoman.get(r); return {dev:w.dev, parts:w.parts, sure:true}; }
    const l = cut(r, (s, i, n) => byRoman.get(s.slice(i, i + n)) || null, 30); if (l) return {dev:l.map(w => w.dev).join(''), parts:l.flatMap(w => w.parts), sure:true};
    return {dev:t, parts:[t], sure:false};
  }
  function cut(s, get, most) {                              // the fewest known words that make up s
    const best = Array(s.length + 1).fill(null); best[0] = [];
    for (let i = 0; i < s.length; i++) if (best[i]) for (let n = Math.min(most, s.length - i); n; n--) { const w = get(s, i, n); if (w && (!best[i + n] || best[i + n].length > best[i].length + 1)) best[i + n] = [...best[i], w]; }
    return best[s.length];
  }
  const TIMES = /(?:[x×]\s*(\d{1,2})\b|\b(\d{1,2})\s*(?:times|x|×)(?![a-z])|(\d{1,2})\s*बार)/i, BEATS = /(\d{1,3}(?:\.\d+)?|½)\s*(?:beats?|matras?|मात्रा)(?:\s*each)?/i;
  // text as a guru writes it: a line for each phrase. 'x4' or '4 times' repeats it, '10 beats' says how long it is, a name and a colon is its title,
  // ऽ, S or - is a rest. A comma ends a beat, brackets hold the bols of one beat, | closes a vibhag: with any of these it is notation, without them only bols
  function read(text) {
    text = String(text || '').normalize('NFC').replace(/[।॥‖]/g, '|').replace(/\r/g, ''); const noted = /[,|()]/.test(text.replace(/\([^)]*\d[^)]*\)/g, '')), lines = [], unknown = new Set();
    for (let raw of text.split('\n')) {
      let title = '', repeat = 1, beats = 0, m; raw = raw.replace(/^\s*(?:line\s*)?[\d०-९]{1,2}\s*[.):](?=\s)/i, ' ');
      if (m = raw.match(/^\s*([^:|\n]{1,60}):/)) { title = m[1].trim(); raw = raw.slice(m[0].length); }
      raw = raw.replace(/\(([^)]*\d[^)]*)\)/g, ' $1 ').replace(/\b\d+\s*cycles?\s*in\s*\d+\s*avartans?/i, ' ');
      if (m = raw.match(BEATS)) { beats = m[1] === '½' ? .5 : +m[1]; raw = raw.replace(m[0], ' '); } if (m = raw.match(TIMES)) { repeat = Math.max(1, Math.min(32, +(m[1] || m[2] || m[3]))); raw = raw.replace(m[0], ' '); }
      raw = raw.replace(/\b(repeat|each)\b/gi, ' '); const put = t => { if (REST.test(t)) return {rest:true, dev:'ऽ', parts:['ऽ'], sure:true}; const w = word(t.replace(/^[१-९]$/, d => d)); if (w && !w.sure) unknown.add(w.dev); return w; };
      if (!raw.trim()) { if (title) lines.push({title, cells:[], words:[], repeat:1, beats:0}); continue; }
      if (!noted) { lines.push({title, repeat, beats, words:raw.split(/\s+/).filter(Boolean).map(put).filter(Boolean)}); continue; }
      // notation: what stands between commas or in brackets is one beat
      const cells = [], bars = []; let now = [], open = false; const end = () => { if (now.length) cells.push(now); now = []; }, loose = !/,/.test(raw);
      for (const t of raw.match(/[,|()]|[^\s,|()]+/g)) { if (t === ',') end(); else if (t === '|') { end(); if (cells.length) bars.push(cells.length); } else if (t === '(') { end(); open = true; } else if (t === ')') { end(); open = false; } else { const w = put(t); if (w) now.push(w); if (loose && !open && /\(/.test(raw)) end(); } }
      end(); lines.push({title, repeat, beats, cells, bars, words:cells.flat()});
    }
    return {noted, lines, unknown:[...unknown]};
  }

  // --- laying it on the taal. Time is counted in ticks, 120 to a beat, so halves, thirds, quarters and fifths are all whole numbers ---
  const T = 120, DENSE = [1, 2, 3, 4, 6, 8];
  // {taal, text, dense: counts in a beat (0: find it), start: beats of silence before the first bol} -> {events, dense, marks, ...}
  function lay({taal, text, dense = 0, start = 0}) {
    const r = read(text), n = taal.n, events = [], notes = []; let at = Math.round(start * T);
    const add = (w, len, line) => { if (w.rest) { const p = events.at(-1); if (p && !p.shut) p.len += len; } else events.push({dev:w.dev, parts:w.parts, t:at, len, line}); at += len; };
    const size = l => l.words.reduce((s, w) => s + w.parts.length, 0), said = r.lines.filter(l => l.words.length);
    if (r.noted) {
      r.lines.forEach((l, li) => { for (let k = 0; k < l.repeat; k++) { const from = at; if (l.title && !k) notes.push({t:at, title:l.title}); l.cells.forEach((c, i) => { const len = T / c.length; c.forEach((w, j) => { const a = at; add(w, Math.round((j + 1) * len) - Math.round(j * len), li); if (events.at(-1)?.t === a) events.at(-1).whole = true; }); });
        for (const b of l.bars || []) { const p = (from / T + b) % n; if (Number.isInteger(p) && !closes(taal).includes(p)) { notes.push({bar:p, line:li}); break; } } } });
    } else {
      const total = said.reduce((s, l) => s + size(l) * l.repeat, 0), quick = said.some(l => l.words.some(w => w.parts.length > 2)), like = quick ? 4 : 2; let every = dense;
      const free = said.filter(l => !l.beats).reduce((s, l) => s + size(l) * l.repeat, 0), fixed = said.filter(l => l.beats).reduce((s, l) => s + l.beats * l.repeat, 0);
      if (!every && total) every = DENSE.map(j => { const b = start + fixed + free / j, last = said.at(-1).words.at(-1), land = start + fixed + (free - (last?.parts.length || 1)) / j; return {j, by:(b % n === 0 ? 3 : land % n === 0 ? 3 : Number.isInteger(b) ? 1 : 0) - Math.abs(Math.log2(j / like)) * .9}; }).sort((a, b) => b.by - a.by)[0].j;
      dense = every || 4;
      r.lines.forEach((l, li) => { const u = size(l), step = l.beats && u ? l.beats * T / u : T / dense; for (let k = 0; k < l.repeat; k++) { if (l.title && !k) notes.push({t:at, title:l.title}); const from = at; let c = 0; for (const w of l.words) { for (const p of w.parts) { const a = Math.round(from + c * step), z = Math.round(from + ++c * step); at = a; add(p === 'ऽ' ? {rest:true} : {dev:p, parts:[p]}, z - a, li); } } } });
    }
    return {events, dense:r.noted ? 0 : dense, end:at, noted:r.noted, notes, unknown:r.unknown, start, lines:r.lines.length, marks:check(taal, events, at, notes, start)};
  }
  const closes = taal => { const o = [0]; taal.beats.forEach((b, i) => { if (i && (b.j === 0 || b.v !== taal.beats[i - 1].v)) o.push(i); }); return o; };
  // the groups the notation draws its lines between: the vibhags, or for a taal whose claps also fall inside them (Raas) each clap and khali
  const groups = taal => { const c = closes(taal).filter(i => !taal.signs || taal.beats[i].j === 0); return c.map((x, i) => (c[i + 1] ?? taal.n) - x); };
  const part = t => { const w = Math.floor(t / T), f = t % T, F = {0:'', 60:'½', 30:'¼', 90:'¾', 40:'⅓', 80:'⅔'}[f]; return F === undefined ? (t / T).toFixed(2) : (w || !F ? w : '') + F; };
  const beats = t => `${part(t)} ${t === T ? 'beat' : t > 0 && t < T ? 'of a beat' : 'beats'}`;

  // three equal rounds at the end: {round, gap, from} in ticks, or null
  function tihaai(ev) {
    const key = e => e.dev; let best = null;
    for (let L = 1; L * 3 <= ev.length; L++) {
      const n = ev.length, a = ev.slice(n - 3 * L, n - 2 * L), b = ev.slice(n - 2 * L, n - L), c = ev.slice(n - L), d = b[0].t - a[0].t; if (c[0].t - b[0].t !== d) continue;
      if (a.every((e, i) => key(e) === key(b[i]) && key(e) === key(c[i]) && b[i].t - e.t === d && c[i].t - e.t === 2 * d) && d >= T && !(n >= 4 * L && ev.slice(n - 4 * L, n - 3 * L).every((e, i) => key(e) === key(a[i])))) best = {round:d, from:a[0].t, size:L};
    }
    return best;
  }
  // what a guru would count on the fingers. {ok, say, fix?: {start} beats of silence that make it land}
  function check(taal, ev, end, notes, start) {
    const out = [], n = taal.n * T; if (!ev.length) return out; const last = ev.at(-1), pos = last.t % n, whole = end % n === 0;
    if (pos === 0) out.push({ok:true, say:`The last bol lands on sam, after ${count(last.t / n, 'avartan')}.`});
    else if (whole) out.push({ok:true, say:`It fills ${count(end / n, 'avartan')} exactly. The next sam is free for the landing.`});
    else {
      const over = end % n, short = n - over, late = (n - pos) / T; out.push({ok:false, say:`The count does not close: ${end > n ? `after ${count(Math.floor(end / n), 'full avartan')} there ${over === T ? 'is' : 'are'} ${beats(over)} more` : `it is ${beats(over)} long`}, so ${beats(short)} ${short === T ? 'is' : 'are'} missing to the next sam.`});
      if (Number.isInteger(late * 2)) { const s = (start + late) % taal.n; if (s !== start) out.push({ok:null, say:s ? `If it starts on beat ${part(s * T + T)} instead, the last bol lands on sam.` : 'If it starts on sam, the last bol lands on sam.', fix:{start:s}}); }
    }
    const t = tihaai(ev); if (t) out.push({ok:true, say:`Tihaai found: three rounds, ${beats(t.round)} apart, from beat ${part(t.from % n + T)}${pos === 0 ? ' to sam' : ''}.`});
    for (const b of notes.filter(x => 'bar' in x)) out.push({ok:false, say:`Line ${b.line + 1} has a | after beat ${b.bar || taal.n}. ${taal.name} closes a group after ${list(closes(taal).map(x => x || taal.n).sort((p, q) => p - q))}.`});
    return out;
  }
  const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, list = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l.at(-1);

  // --- writing it down, one line for each avartan, as notation.js has it ---
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  // the beats that hold something: [{bols, at}] for each beat; at: where in the beat each stands, as ticks
  function cells(taal, L) {
    const many = Math.max(1, Math.ceil(Math.max(L.end, 1) / T)), out = Array.from({length:many}, () => []); for (const e of L.events) out[Math.floor(e.t / T)]?.push(e); return out;
  }
  function write(taal, L) {
    const cs = cells(taal, L), rows = [], heads = new Map(L.notes.filter(x => x.title).map(x => [Math.floor(x.t / T / taal.n), x.title.replace(/[,|:']/g, ' ')]));
    const cell = (c, i) => { if (!c.length) return 'ऽ'; let g = T; for (const e of c) g = gcd(g, e.t - i * T); for (const e of c) if (!e.whole && e.t + e.len <= (i + 1) * T) g = gcd(g, e.t + e.len - i * T); const o = []; for (let t = 0; t < T; t += g) o.push(c.find(e => e.t - i * T === t)?.dev || 'ऽ');
      return o.length > 1 && o.slice(1).every(x => x === 'ऽ') && c[0].t === i * T ? o[0] : o.length > 16 ? c.map(e => e.dev).join(' ') : o.join(' '); };
    for (let a = 0; a * taal.n < cs.length; a++) { let i = a * taal.n; const row = groups(taal).map(v => Array.from({length:v}, () => { const s = i < cs.length ? cell(cs[i], i) : ''; i++; return s; }).filter(Boolean).join(', ')).filter(Boolean).join(' | '); rows.push((heads.has(a) ? heads.get(a) + ': ' : '') + row); }
    return rows;
  }
  // --- the feet: right and left by turns, a new phrase of the text begins on the right, tat is the heel. A first proposal; the guru corrects it ---
  // rows as in write(): 'R L, R Lh | ...', - is a rest
  function feet(taal, L) {
    let k = 0, line = -1; const cs = cells(taal, L), step = new Map(); for (const e of L.events) { if (e.line !== line) { line = e.line; k = 0; } step.set(e, e.parts.map(p => { const c = (k++ % 2 ? 'L' : 'R'); return /^तत्?$/.test(p) ? c + 'h' : c; })); }
    const rows = []; for (let a = 0; a * taal.n < cs.length; a++) { let i = a * taal.n; rows.push(groups(taal).map(v => Array.from({length:v}, () => { const c = cs[i++]; if (!c) return ''; if (!c.length) return '-'; const o = [], from = (i - 1) * T; let g = T; for (const e of c) for (let q = 0; q < e.parts.length; q++) g = gcd(g, Math.round(e.t - from + q * e.len / e.parts.length)); if (T / g > 16) return c.flatMap(e => step.get(e)).join(' ');
      for (let t = 0; t < T; t += g) { let s = '-'; for (const e of c) for (let q = 0; q < e.parts.length; q++) if (Math.round(e.t - from + q * e.len / e.parts.length) === t) s = step.get(e)[q]; o.push(s); } while (o.length > 1 && o.slice(1).every(x => x === '-')) o.length = 1; return o.join(' '); }).filter(Boolean).join(', ')).filter(Boolean).join(' | ')); }
    return rows;
  }
  // rows of steps -> [{t: beats from the start, code}]. false when a sign is not a step
  function steps(taal, rows) {
    const out = []; for (let a = 0; a < rows.length; a++) { const l = String(rows[a]).split(/[,|]/).map(x => x.trim()).filter(Boolean); if (l.length > taal.n) return false; for (let i = 0; i < l.length; i++) { const w = l[i].split(/\s+/); for (let j = 0; j < w.length; j++) { const c = w[j].replace(/^r/, 'R').replace(/^l/, 'L').replace(/H$/, 'h'); if (!/^([RL]h?|-|–|ऽ)$/.test(c)) return false; if (/[RL]/.test(c)) out.push({t:a * taal.n + i + j / w.length, code:c}); } } } return out;
  }
  // every single bol with its place in beats, for the voice and for comparing: [{dev, say, t, len}]
  // the theka of a taal as a layout: in taals.js each word of it is one beat
  const theka = (taal, which = 'theka') => lay({taal, text:taal[which].split('|').map(g => g.trim().split(/\s+/).map(w => window.BOLS?.[w]?.[1].replace(/–/g, 'ऽ') || w).join(', ')).join(' | ')});
  // a padhant of notation.js as a layout, every avartan in its place: 'theka' becomes the bols of the theka, a line without bols (only music) becomes rests
  const padhant = (taal, rows) => { const T_ = write(taal, theka(taal))[0], rest = Array(taal.n).fill('ऽ').join(', '); return lay({taal, text:rows.map(r => r.trim() === 'theka' ? T_ : r.replace(/^[^:]*:/, '').trim() || rest).join('\n')}); };
  const single = L => L.events.flatMap(e => e.parts.map((p, i) => ({dev:p, say:roman(p), t:(e.t + i * e.len / e.parts.length) / T, len:e.len / e.parts.length / T, first:!i, line:e.line}))).filter(x => x.dev !== 'ऽ');
  // the notation rows back into a layout, so that what was corrected in the notation counts
  const again = (taal, rows) => lay({taal, text:rows.join('\n')});
  return {WORDS, PARTS, read, lay, write, feet, steps, theka, padhant, single, again, tihaai, closes, groups, roman, spell, word, learn, T, part};
})();
