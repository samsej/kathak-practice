// Makes the sets of the quizzes and of the exam practice from questions.js. A set has ten questions of one grade; a pass, or a wish
// for the next set, leads to the next grade. Questions about hands, movements, taals and terms are also made here from the site's own lists.
// What a teacher corrected or added (admin.js) comes from the account's database by way of cloud.js and is laid over that list.
// A question: {g: 1 to 3, q, o: [right, wrong, wrong], why, to: [places], kind, tf: true or false, past: asked by past papers, doubt: the answer waits for a teacher}. Of one kind, a set takes three at most while there are others.
window.Asks = (() => {
  const SIZE = 10, PASS = 7, GRADES = ['Easy', 'Medium', 'Hard'];
  const mix = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  // others of the same list as wrong answers, always the same ones for one question
  const wrong = (l, i, n = 2) => { const o = [], own = l[i]; for (let k = 1; k < l.length && o.length < n; k++) { const x = l[(i + k * 5 + (l.length % 5 ? 0 : k)) % l.length]; if (x !== own && !o.includes(x)) o.push(x); } for (const x of l) if (o.length < n && x !== own && !o.includes(x)) o.push(x); return o; };

  const mark = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
  let own, bank;
  // the questions of the site itself, each with the name by which a teacher's change finds it
  const base = () => own ||= [...Dance.kathak ? [...written(QUESTIONS), ...hands(), ...moods(), ...taals()] : [...written(BHARATA.questions), ...BHARATA.asks([...written(QUESTIONS), ...hands(), ...moods()]), ...BHARATA.talas(numbers)]].filter((q, i, l) => l.findIndex(x => x.q === q.q) === i).map(q => ({...q, id:'q:' + mark(q.q)}));
  const all = () => bank ||= taught(base());

  // --- what teachers changed: {id: {q, o, why, g, to, ok, doubt, hide}}. It is put into pages as HTML later, so every sign that HTML reads is made harmless here ---
  const CONTENT = 'kathak-content', content = () => { try { return JSON.parse(localStorage.getItem(CONTENT))?.rows || {}; } catch { return {}; } };
  const safe = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), text = t => typeof t === 'string' && t.trim();
  const full = d => text(d.q) && Array.isArray(d.o) && d.o.length > 1 && d.o.length < 4 && d.o.every(text);
  const changed = d => { const tf = d.o.length === 2; return {q:(tf ? 'True or false? ' : '') + safe(d.q), tf, o:d.o.map(safe), why:safe(d.why || ''), g:[1, 2, 3].includes(d.g) ? d.g : 2}; };
  function taught(l) {
    const c = content(), out = [];
    for (const q of l) { const d = c[q.id]; if (d?.hide) continue; out.push(!d ? q : {...q, ...(full(d) ? changed(d) : {}), doubt:d.doubt ?? (q.doubt && !d.ok)}); }
    for (const id in c) { const d = c[id]; if (id.startsWith('n:') && !d.hide && full(d) && Array.isArray(d.to)) { const to = d.to.filter(text); out.push({id, ...changed(d), to, doubt:!!d.doubt, past:to.some(x => x[0] === '%')}); } }
    return out;
  }
  addEventListener('kathak-content', () => { bank = null; sections.clear(); levels.clear(); });
  const written = text => {
    const out = []; let at = [];
    for (const l of text.trim().split('\n')) {
      if (l[0] === '#') { at = l.slice(2).trim().split(' '); continue; }
      const [g, q, r, a, b = '', why, more = ''] = l.replace(' | | ', ' |  | ').split(' | '); const tf = !b; out.push({g:+g[0], doubt:g[1] === '*', q:tf ? 'True or false? ' + q : q, tf, past:at.some(x => x[0] === '%'), o:[r, a, b].filter(Boolean), why, to:[...at, ...more.split(' ').filter(Boolean)]});
    }
    return out;
  };

  // --- from the lists of hands and movements: the meaning (easy), how it is done (medium), what it is for (hard) ---
  const low = t => t.replace(/<[^>]+>/g, '').replace(/\.$/, '');
  const LISTS = [['single-hand', 'mudras--asamyukta-hasta', 'hand'], ['two-hands', 'mudras--samyukta-hasta', 'joined hand'], ['head', 'anga--shiro-bheda', 'head movement'], ['eyes', 'anga--drishti-bheda', 'glance'], ['neck', 'anga--greeva-bheda', 'neck movement'],
    ['brows', 'anga--bhru-bheda', 'brow movement'], ['turns', 'anga--bhramari-bheda', 'turn'], ['walks', 'anga--gati-bheda', 'walk']];
  function hands() {
    const out = [];
    for (const [k, at, what] of LISTS) {
      const l = STEPS[k].items, names = l.map(x => x[1]);
      l.forEach(([id, name, , means, form, use], i) => {
        const to = [at + '--' + id], o = [name, ...wrong(names, i)], uses = Array.isArray(use) ? use.slice(0, 3).join('; ') : low(use), tells = t => t.includes(name.split(' ')[0]);
        const add = (g, q, why) => out.push({g, q, o, why, to, kind:what + g});
        if (!tells(means)) add(1, `Which ${what} is called “${means}”?`, low(form) + '.');
        if (!tells(form)) add(2, `Which ${what} is this? ${low(form)}.`, `${name}: ${means.toLowerCase()}.`);
        if (!tells(uses) && (Array.isArray(use) || uses.length > 24)) add(3, `Which ${what} is used for these? ${uses}.`, `${name}: ${means.toLowerCase()}. ${low(form)}.`);
      });
    }
    for (const [k, at, what] of [['deities', 'mudras', 'deity'], ['gods', 'mudras--dashavatara-hasta', 'avatar'], ['planets', 'mudras--navagraha-hasta', 'heavenly body']]) {
      const chap = id => at !== 'mudras' ? at : HUB.items(LIBRARY.find(s => s.id === 'mudras').chapters.find(c => c.id === 'dikpala-hasta')).includes(id) ? 'mudras--dikpala-hasta' : 'mudras--deva-hasta';
      const l = STEPS[k].items, names = l.map(x => x[1]);
      l.forEach(([id, name, , means, form], i) => {
        const to = [chap(id) + '--' + id], o = [name, ...wrong(names, i)];
        out.push({g:k === 'planets' ? 1 : 2, q:`Which ${what} is “${means}”?`, o, why:low(form) + '.', to, kind:what});
        if (!form.includes(name)) out.push({g:3, q:`Which ${what} is shown like this? ${low(form)}.`, o, why:`${name}: ${means}.`, to, kind:what + 3});
      });
    }
    return out;
  }
  // --- the names of the feelings ---
  function moods() {
    const out = [];
    for (const [k, at, what, g] of [['passing-moods', 'rasa--vyabhichari-bhava', 'passing mood', 2], ['sattvika', 'rasa--sattvika-bhava', 'sattvika bhava', 1], ['nine-rasas', 'rasa--rasa', 'rasa', 1]]) {
      const l = STEPS[k].items, names = l.map(x => x[1]);
      l.forEach(([id, name, , means, form], i) => out.push({g, q:`Which ${what} means “${means}”?`, o:[name, ...wrong(names, i)], why:low(form) + '.', to:[at], kind:what}));
    }
    return out;
  }

  // --- from the taals: how many, how divided, which bol, dugun, tihaai ---
  const numbers = (n, ...l) => { const o = [n]; for (const x of [...l, n + 1, n - 1, n + 2, n + 3]) if (o.length < 3 && x > 0 && !o.includes(x)) o.push(x); return o.map(String); };
  const say = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : String(l[0]);
  const COMMON = ['teentaal', 'jhaptaal', 'ektaal', 'rupak', 'dadra', 'kaharwa'];
  function taals() {
    const out = [], lines = t => t.vib.map(v => v.length).join(' + '), bols = t => t.beats.map(b => b.bol[0]), theka = t => t.theka.replace(/(^| )S(?=[A-Z ]|$)/g, '$1–').replace(/ \| /g, ', ');
    TAALS.forEach((t, i) => {
      const {n, name} = t, to = ['taal:' + t.id], add = (g, kind, q, o, why) => out.push({g, q, o, why, to, kind}), at = f => t.beats.flatMap((b, j) => b.j === 0 && f(b.mark) ? [j + 1] : []);
      const claps = at(m => m !== '0'), khali = at(m => m === '0'), near = TAALS.filter(x => x !== t && lines(x) !== lines(t)).sort((a, b) => Math.abs(a.n - n) - Math.abs(b.n - n) || TAALS.indexOf(a) - TAALS.indexOf(b)), b = bols(t);
      add(1, 'count', `How many matras has ${name}?`, numbers(n, near.find(x => x.n !== n).n, n + 2), `Its vibhags are ${lines(t)}.`);
      add(1, 'vibhag', `How many vibhags has ${name}?`, numbers(t.vib.length), `They have ${lines(t)} matras.`);
      add(2, 'divide', `How are the vibhags of ${name} divided?`, [lines(t), ...near.slice(0, 2).map(lines)].filter((x, j, l) => l.indexOf(x) === j).concat('2 + 2', '3 + 4').slice(0, 3), `Together they make ${n} matras.`);
      if (khali.length) add(2, 'khali', `Where is the khaali of ${name}?`, ['On ' + say(khali), 'On ' + say(khali.map(x => x === 1 ? 4 : x - 1)), 'On ' + say(khali.map(x => x < n ? x + 1 : x - 2))], `The claps fall on ${say(claps)}.`);
      add(3, 'claps', `On which matras is ${name} clapped?`, ['On ' + say(claps), 'On ' + say(claps.map((x, j) => j || claps.length === 1 ? x + (x < n ? 1 : -1) : x)), 'On ' + say(claps.map((x, j) => j || claps.length === 1 ? x + (x + 2 <= n ? 2 : -2) : x))], khali.length ? `Khaali falls on ${say(khali)}.` : 'It has no khaali.');
      add(3, 'theka', `Which taal has this theka? ${theka(t)}`, [name, ...near.slice(0, 2).map(x => x.name)], `It has ${n} matras.`);
      // the bol of a beat, where two other bols of the taal can be told from it
      for (const k of [Math.floor(n / 2) + 1, n - 1]) { const o = [...new Set(b.filter(x => x !== b[k]))]; if (o.length > 1) add(3, 'bol', `Which bol falls on matra ${k + 1} of ${name}?`, [b[k], o[k % o.length], o[(k + 1) % o.length]], `The theka is ${theka(t)}.`); }
      // two matras of the theka in a faster laya: which taal, which laya
      for (const [k, laya] of [[2, 'dugun'], [3, 'tigun'], [4, 'chaugun']]) if (COMMON.includes(t.id) && 2 * k <= n + 2) {
        const says = [0, 1].map(m => Array.from({length:k}, (_, j) => b[(m * k + j) % n]).join(' ')).join(', '), x = near.find(y => COMMON.includes(y.id));
        add(3, 'solve', `A comma ends a matra. Which taal and laya is “${says}”?`, [`${name}, ${laya}`, `${name}, ${laya === 'tigun' ? 'dugun' : 'tigun'}`, `${x.name}, ${laya}`], `The theka of ${name} begins ${b.slice(0, 4).join(' ')}, and ${k} of its bols stand in one matra.`);
      }
      if (COMMON.includes(t.id)) { const m = 1 + Math.floor(n / 3) , three = m => [0, 1, 2].map(j => b[(3 * m + j) % n]).join(' '), o = [...new Set(b.map((_, j) => three(j)))].filter(x => x !== three(m)); if (o.length > 1) add(3, 'solve', `In tigun of ${name}, which bols stand in matra ${m + 1}?`, [three(m), o[0], o[1]], `They are the bols ${3 * m + 1} to ${3 * m + 3}, counted through the theka again and again.`); }
      const two = k => `${b[(2 * k) % n]} ${b[(2 * k + 1) % n]}`;
      if (n % 2 === 0) add(2, 'dugun', `In dugun of ${name}, on which matra does the second theka begin?`, numbers(n / 2 + 1, n / 2, n / 2 + 2), `${n} bols fill ${n / 2} matras.`);
      add(3, 'dugun', `How many bols do you write for one avartan of ${name} in dugun?`, numbers(2 * n, n, n + 4), `Two bols in each of the ${n} matras.`);
      for (const k of [2, Math.ceil(n / 2) - 1]) { const o = [...new Set(b.map((_, j) => two(j)))].filter(x => x !== two(k)); if (o.length > 1) add(3, 'dugun', `Which two bols stand in matra ${k + 1} of ${name} in dugun?`, [two(k), o[k % o.length], o[(k + 1) % o.length]], `They are bols ${2 * k % n + 1} and ${(2 * k + 1) % n + 1} of the theka.`); }
      for (const [p, g] of [[3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [2, 1], [4, 2]]) { const len = 3 * p + 2 * g, from = n + 2 - len; if (len > n / 2 && from > 0) add(3, 'tihaai', `A tihaai in ${name}: a phrase of ${p} matras${g ? `, with a pause of ${g}` : ', without a pause'}. On which matra does it start so that its last beat falls on sam?`, numbers(from, from + 1, from - 1), `It is ${len} matras long. Matras ${from} to ${n} and the sam make ${n - from + 2}.`); }
    });
    return out;
  }

  // --- the pools ---
  const RHYTHM = {taal:'teentaal jhaptaal ektaal rupak dhamaar dadra kaharwa', padhati:'gajjhampa shikhar matta raas pancham-sawari', more:'teentaal', 'bn-tala':'bn-adi bn-rupaka bn-eka'};
  const sections = new Map(), levels = new Map();
  const of = s => { if (!sections.has(s.id)) { const t = (RHYTHM[s.id] || '').split(' ').map(x => 'taal:' + x); sections.set(s.id, all().filter(q => q.to.some(x => x.split('--')[0] === s.id || t.includes(x)))); } return sections.get(s.id); };
  // all that one level of the syllabus asks: the pages it links to, its taals and its terms
  function level(l) {
    if (levels.has(l.id)) return levels.get(l.id);
    const lines = l.papers.flatMap(p => p.lines), late = COURSE.levels.indexOf(l) > 3, links = [...new Set(lines.flatMap(x => x.to))], tihaai = lines.some(x => /tihaai/i.test(x.text)), double = l.taal.filter(x => x[1] === 'dugun').map(x => 'taal:' + x[0]);
    const mine = q => q.to.some(t => t === '@' + l.id || t.startsWith('%' + l.id) || links.some(k => k.startsWith('taal:') ? t === k.split('--')[0] : t === k || t.startsWith(k + '--')));
    const pool = all().filter(q => mine(q) && (q.kind !== 'tihaai' || tihaai) && (q.kind !== 'solve' || late) && (q.kind !== 'dugun' || double.some(t => q.to.includes(t))));
    const terms = l.ask.split(' ').map(k => COURSE.terms[k]), names = terms.map(t => t.name), says = terms.map(t => t.say);
    const blank = t => t.name.split(/[ ,]+/).filter(w => w.length > 3 && !/^(laya|hasta|bheda|bhava|abhinaya|nritya|paran|tihaai)$/i.test(w)).reduce((s, w) => s.replace(new RegExp(w, 'gi'), '…'), t.say);
    terms.forEach((t, i) => {
      pool.push({g:1, q:`Which term is this? ${blank(t)}`, o:[t.name, ...wrong(names, i)], why:t.say, to:[], kind:'term1'});
      pool.push({g:2, q:`What does ${t.name} mean?`, o:[t.say, ...wrong(says, i)], why:`${t.name}: this is the definition to learn.`, to:[], kind:'term2'});
    });
    for (const [k, up, down] of [['aadhi', 1, 2], ['pauni', 3, 4], ['kuadi', 5, 4], ['aadi', 3, 2], ['biadi', 7, 4]]) if (l.ask.split(' ').includes(k)) for (const m of [8, 16]) {
      const n = m * up / down; pool.push({g:3, q:`How many bols do you speak in ${m} matras of ${COURSE.terms[k].name.split(',')[0]}?`, o:numbers(n, n + 2, n - 2), why:`${up} ${up > 1 ? 'bols' : 'bol'} in ${down} matras.`, to:[], kind:'layakari'});
    }
    levels.set(l.id, pool); return pool;
  }

  // --- a set: first what was never asked, then what went wrong, then what was asked longest ago ---
  const SEEN = () => Log.key('kathak-asked');
  const past = () => { try { return JSON.parse(localStorage.getItem(SEEN())) || {}; } catch { return {}; } };
  const told = (q, ok) => { const p = past(); p[mark(q.q)] = ok ? Date.now() : 1; try { localStorage.setItem(SEEN(), JSON.stringify(p)); } catch {} };
  const pick = (l, n, name = x => x.q) => { const p = past(); return mix(l).sort((a, b) => (p[mark(name(a))] || 0) - (p[mark(name(b))] || 0)).slice(0, n); };
  function set(pool, g) {
    const l = pick(pool.filter(q => q.g === g), Infinity), out = [], kinds = {};
    for (const q of l) if (out.length < SIZE && (!q.kind || (kinds[q.kind] ||= 0) < 3)) { out.push(q); if (q.kind) kinds[q.kind]++; }
    for (const q of l) if (out.length < SIZE && !out.includes(q)) out.push(q);
    return mix(out).map(shown);
  }
  // the same questions again, by their text, for a page that was loaded anew
  const again = (pool, l) => { const m = new Map(pool.map(q => [q.q, q])), out = l.map(t => m.get(t)); return out.every(Boolean) ? out.map(shown) : null; };
  const shown = q => ({...q, o:q.tf ? ['True', 'False'].map(t => ({t, ok:t === q.o[0]})) : mix(q.o.map((t, i) => ({t, ok:!i})))});

  // --- a paper: every part takes its own questions, those that follow past papers first ---
  const SOLVE = ['solve', 'layakari', 'dugun', 'tihaai', 'bol'];
  function paper(l, n, parts) {
    const used = new Set(), all = level(l), part = `%${l.id}` + (PAPERS[l.id].length > 1 ? `:${n + 1}` : ''), other = q => q.past && !q.to.includes(part);
    return parts.map(({kind, ask}) => {
      if (!['choose', 'tf', 'solve'].includes(kind)) return null;
      const fits = q => !used.has(q) && !other(q) && (kind === 'tf' ? q.tf : kind === 'solve' ? SOLVE.includes(q.kind) : !q.tf && !SOLVE.includes(q.kind) && !/^term/.test(q.kind || '')), pool = all.filter(fits);
      const first = pick(pool.filter(q => q.past), kind === 'tf' ? ask : Math.ceil(ask * .6)), out = [...first, ...pick(pool.filter(q => !first.includes(q) && q.g > 1), ask - first.length)];
      out.forEach(q => used.add(q)); return mix(out).map(shown);
    });
  }

  // --- how far a student is: best[key:1], best[key:2] and best[key:3] hold the best result of each grade ---
  const passed = (best, key, g) => (best[key + ':' + g] ?? 0) >= PASS;
  const next = (best, key) => Math.min(3, 1 + ([3, 2, 1].find(g => passed(best, key, g)) || 0));      // one above the hardest that was passed
  const status = (best, key) => {
    const p = [1, 2, 3].filter(g => passed(best, key, g)), tried = [3, 2, 1].find(g => best[key + ':' + g] != null);
    return p.length ? 'Passed: ' + p.map(g => GRADES[g - 1].toLowerCase()).join(', ') : tried ? `Best score ${best[key + ':' + tried]} of ${SIZE}, ${GRADES[tried - 1].toLowerCase()}` : best[key] != null ? `Best score ${best[key]} of ${SIZE}` : '';
  };
  return {SIZE, PASS, GRADES, CONTENT, content, base, again, all, of, level, set, paper, pick, told, passed, next, status};
})();
