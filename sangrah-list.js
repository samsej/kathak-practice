// The list of everything the portal itself holds, for the page Sangrah (sangrah.js). It runs beside the page as a worker, once for each dance,
// and reads the site's own files (taals, padhants, videos, chapters, verses ...). So whatever is added to those files is in the list by itself.
// In: {dance, shelves, src: {file: address}}. Out: a list of
//   {id, kind: audio, video, read, picture, taal or quiz, type, name, sub, dance, taal, versions: [{voice, sound, file}] of an audio, secs, pic, file, yt, href, used: [[name, address]], facts: [[what, value]], text, body}
// name, sub, facts and body are plain text. id is also the name under which labels and hiding are stored: never change how it is made.
self.window = self;
const FILES = ['library1', 'library2', 'videos', 'mudras', 'sanskrit', 'verses', 'steps', 'pictures', 'more', 'clips', 'library3', 'reading1', 'reading2', 'reading3', 'syllabus1', 'syllabus2', 'syllabus3', 'hub1', 'hub2', 'hub3', 'taals', 'topics1', 'topics2', 'topics3', 'topics4', 'bharata', 'bharata2', 'hub', 'course', 'papers', 'padhants', 'notation'];
onmessage = e => { try { postMessage({list:make(e.data)}); } catch (x) { postMessage({error:String(x?.stack || x)}); } };

function make({dance, shelves, src}) {
  const kathak = dance.id === 'kathak'; self.Dance = {...dance, kathak}; self.SHELVES = shelves;
  importScripts(...FILES.filter(f => kathak || !/^(padhants|notation)$/.test(f)).filter(f => !kathak || !/^bharata/.test(f)).map(f => src[f]));
  const out = [], put = x => (out.push({dance:dance.id, used:[], facts:[], text:'', ...x}), out.at(-1)), id = (s, c) => s.id + '--' + c.id;
  const plain = h => String(h ?? '').replace(/<(br|\/p|\/li|\/h\d|\/t[dr]|\/div)[^>]*>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const taalName = t => TAALS.find(x => x.id === t)?.name || '', mins = t => { const [, n, u] = /^([\d.]+)\s*(min|h|s)/.exec(t) || []; return n ? n * {s:1, min:60, h:3600}[u] : 0; };
  const commons = (k, w) => { const [h, f,,, fw] = PICTURES[k], n = encodeURIComponent(f.replace(/ /g, '_')), b = 'https://upload.wikimedia.org/wikipedia/commons/'; return fw <= w ? b + h + '/' + n : `${b}thumb/${h}/${n}/${w}px-${n}`; };
  const levels = COURSE.levels, asked = to => levels.filter(l => l.papers.some(p => p.lines.some(x => x.to.some(to)))).map(l => ['Syllabus: ' + l.name, '#syllabus--' + l.id]);

  // --- taals and recordings ---
  for (const t of TAALS) {
    const bols = [...new Set(t.beats.flatMap(b => [].concat(b.bol).slice(0, 2)))].join(' ');
    put({id:'taal:' + t.id, kind:'taal', type:dance.taal, name:t.name, sub:`${t.n} ${kathak ? 'beats' : 'counts'}`, taal:t.id, href:'taal.html#' + t.id, used:asked(x => x === 'taal:' + t.id), text:`${t.hi || ''} theka ${plain(t.note)} ${bols}`, body:plain(t.note), facts:kathak ? [['Recordings', String((PADHANTS[t.id] || []).length || 'none yet')]] : []});
    if (!kathak) continue;
    for (const p of PADHANTS[t.id] || []) {
      const rows = NOTATION[p.id], n = t.n * p.cycles, half = p.double ? t.n * (p.cycles - p.double) / 2 : 0, secs = Math.round((p.music || n - half) * 60 / p.bpm), said = rows ? rows.join(' ').split(/[\s,|:]+/).filter(Boolean) : [];
      const base = {kind:'audio', type:'Padhant', taal:t.id, secs, href:`taal.html#${t.id}--${p.id}`, used:asked(x => x === `taal:${t.id}--${p.id}`), facts:[['Tempo', p.bpm + ' beats a minute'], ['Length', `${p.cycles} avartans`], ['Notation', rows ? 'yes, moves with the sound' : 'missing'], ...(p.built ? [['Made', 'built from written notation']] : [])], noNotation:!rows, text:`nrutya nritya padhant padhanth bol recitation ${p.built ? 'built from notation' : ''} ${said.join(' ')} ${[...new Set(said)].map(w => SAY[w] || '').join(' ')}`};
      // one entry for a padhant, with every voice it can be heard in (VOICES in padhants.js), with music and as voice only
      const take = p.take ? '?v=' + p.take : '', at = f => f.replaceAll('<id>', p.id), all = self.VOICES || [{id:'', name:'Original', music:'padhants/<id>.mp3'}];
      put({...base, id:'padhant:' + p.id, name:p.name, sub:t.name, versions:all.flatMap(v => [v.music && {voice:v.name, sound:'With music', file:at(v.music) + (v.id ? '' : take)}, v.only && {voice:v.name, sound:'Voice only', file:at(v.only)}]).filter(Boolean)});
    }
  }
  if (kathak) {
    put({id:'portal:tabla', kind:'audio', type:'Tabla strokes', name:'Tabla strokes of the theka', sub:'All strokes, one after the other', versions:[{voice:'', sound:'Tabla only', file:src.tabla}], href:'taal.html', text:'tabla theka bol stroke sound', facts:[['Source', 'dio_333, freesound.org, CC0']]});
    put({id:'portal:house', kind:'audio', type:'Voice for Rachna Studio', name:'Voices of the site, bol by bol', sub:'Cut from the padhants', versions:[{voice:'Young woman', sound:'Voice only', file:'awaaz/young.mp3'}, {voice:'Original', sound:'Voice only', file:'awaaz/house.mp3'}], href:'', text:'rachna studio voice bank bols', facts:[['Used for', 'compositions in Rachna Studio that have no voice of their own']]});
  }

  // --- the library: chapters, and what hangs in them ---
  const films = new Map(), scenes = new Map(), pics = new Map(), verses = new Map(), add = (m, k, at, more) => { const x = m.get(k) || {used:[], ...more}; if (!x.used.some(u => u[1] === at[1])) x.used.push(at); m.set(k, x); };
  const image = p => p.trim().replace(/^:/, '');
  for (const s of LIBRARY) for (const c of s.chapters) {
    const at = [`${c.name}, ${s.name}`, '#' + id(s, c)], words = [c.line]; let first = '';
    const see = (n, name, text) => { if (!/^[\w-]+$/.test(n)) return; add(pics, 'img:' + n, at, {name, text}); first ||= `img/${n}.webp`; };
    for (const b of HUB.parse(c)) {
      words.push(b.html || b.name || b.cap || (b.t === 'def' ? SYLLABUS[b.id]?.def : b.t === 'html-of' ? SYLLABUS[b.id]?.html : '') || '');
      if (b.t === 'pic') see(b.id, plain(b.cap).split(/[.:]/)[0], plain(b.cap));
      if (b.t === 'photo') { add(pics, 'photo:' + b.id, at, {name:plain(b.cap).split(/[.:]/)[0], text:plain(b.cap), photo:b.id}); first ||= commons(b.id, 500); }
      if (b.t === 'verse') { add(verses, b.id, at); words.push(...VERSES[b.id].map(v => v.title + ' ' + v.en)); }
      if (b.t === 'slides') for (const x of b.items) { words.push(x.name, x.hi, x.means, x.html); for (const p of x.pic ? x.pic.split(',') : []) see(image(p), x.pic[0] === ':' ? image(p).replace(/^./, m => m.toUpperCase()).replace(/-/g, ' ') : x.name, `${x.name} ${x.hi} ${x.means}`); }
      if (b.t === 'items') for (const x of STEPS[b.id].items) if (!b.only || b.only.includes(x[0])) { words.push(...x.flat().filter(y => typeof y === 'string')); if (STEPS[b.id].kind === 'hand' && MUDRAS.some(m => m.id === x[0])) see(x[0], plain(x[1]), `hasta mudra gesture ${x[2]} ${plain(x[3])}`); }
    }
    if (CLIPS[c.media]) add(scenes, c.media, at);
    for (const v of c.videos) add(films, v[0], at, {v});
    const deep = c.read ? READING[c.read] || '' : '', all = plain(words.join(' ')); if (deep) words.push(deep.replace(/[#*]/g, ''));
    put({id:'page:' + id(s, c), kind:'read', type:'Chapter', name:c.name, sub:s.name, pic:first || `img/${s.cover || 'cover-' + (s.extra ? 'performance' : s.id)}.webp`, href:'#' + id(s, c), used:asked(t => t === id(s, c) || t.startsWith(id(s, c) + '--')), noVideo:!c.videos.length && !CLIPS[c.media], text:`${c.hi} ${plain(words.join(' '))}`, body:c.line, facts:[['Length', `about ${Math.max(1, Math.round((all.split(' ').length + deep.split(/\s+/).length) / 100) * 100)} words`]]});
  }
  for (const s of LIBRARY) put({id:'quiz:' + s.id, kind:'quiz', type:'Quiz', name:'Quiz: ' + s.name, sub:'Easy, medium and hard sets', section:s.id, href:`#${s.id}--knowledge-check`, text:s.hi + ' knowledge check questions test'});
  for (const [k, x] of scenes) put({id:'clip:' + k, kind:'video', type:'AI scene', name:CLIPS[k].split(/[:.]/)[0], sub:'10 second scene, made with Google Flow', secs:10, pic:`clips/${k}.jpg`, file:`clips/${k}.mp4`, href:x.used[0][1], used:x.used, text:CLIPS[k] + ' clip flow ai generated', body:CLIPS[k]});
  for (const k in CLIPS) if (kathak && !scenes.has(k)) put({id:'clip:' + k, kind:'video', type:'AI scene', name:CLIPS[k].split(/[:.]/)[0], sub:'Not used on any page', secs:10, pic:`clips/${k}.jpg`, file:`clips/${k}.mp4`, href:'', text:CLIPS[k], body:CLIPS[k]});
  for (const [k, {v, used}] of films) put({id:'yt:' + k, kind:'video', type:'YouTube', name:v[1], sub:v[2], secs:mins(v[3]), pic:`https://i.ytimg.com/vi/${k}/hqdefault.jpg`, yt:k, href:used[0][1], used, text:v[4] + ' youtube', body:v[4]});
  for (const [k, x] of pics) put(x.photo ? {id:k, kind:'picture', type:'Photograph or painting', name:x.name, sub:`${PICTURES[x.photo][2]}, ${PICTURES[x.photo][3]}`, pic:commons(x.photo, 500), big:commons(x.photo, 1280), href:x.used[0][1], used:x.used, text:x.text + ' wikimedia', body:x.text, facts:[['Source', 'Wikimedia Commons']]} : {id:k, kind:'picture', type:'Our picture', name:x.name, sub:'Made for this portal', pic:`img/${k.slice(4)}.webp`, big:`img/${k.slice(4)}.webp`, href:x.used[0][1], used:x.used, text:x.text, body:''});
  for (const [k, {used}] of verses) VERSES[k].forEach((v, i) => put({id:`verse:${k}:${i}`, kind:'read', type:'Shloka', name:v.title, sub:v.from, href:used[0][1], used, text:`${v.sa.join(' ')} ${v.en} verse sanskrit`, body:v.sa.join('\n') + '\n\n' + v.en}));

  // --- the syllabus ---
  for (const l of levels) {
    put({id:'level:' + l.id, kind:'read', type:'Syllabus', name:l.name, sub:`${l.papers.reduce((n, p) => n + p.lines.length, 0)} lines to learn`, pic:`img/${l.image}.webp`, href:'#syllabus--' + l.id, text:`${l.hi} exam level ${plain(l.papers.flatMap(p => p.lines.map(x => x.text)).join('. '))}`, body:plain(l.blurb)});
    put({id:'practice:' + l.id, kind:'quiz', type:'Exam practice', name:'Exam practice: ' + l.name, sub:'Questions, definitions, notation', href:`#syllabus--${l.id}--practice`, text:'questions exam practice'});
    (PAPERS[l.id] || []).forEach((p, i, a) => put({id:`paper:${l.id}:${i}`, kind:'quiz', type:'Question paper', name:`Question paper${a.length > 1 ? ' ' + (i + 1) : ''}: ${l.name}`, sub:`${p.minutes} minutes`, href:`#syllabus--${l.id}--paper${i ? '-2' : ''}`, text:'exam practice paper ' + p.parts.map(x => x.name).join(' ')}));
  }
  return out;
}
