// A composition of the guru (Rachna Studio) made ready to be used: its bols, its sound, and its place among the padhants of the taal page.
// studio.js writes compositions, taal.html practises them. Stored in class_rachna (tools/class.sql); d holds:
//   rows   the notation, one line for each avartan, as in notation.js      feet   steps in the same form ('R L, Rh -'), or [] for none
//   hands  [{t, id}] gestures of mudras.js, t in beats from the first sam   voice  'house' (the voice of the site: Young woman), 'first' (the original reciter), 'own' (the guru's bols, sound_id) or 'take' (a recitation, sound_id)
//   words  {word: parts} that vani.js does not know                        guide  [{p: what must be right, say: what to tell, test}]
//   text   what the guru typed, for changing it later
window.Rachna = (() => {
  const got = {}, part = src => got[src] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = () => ok(); s.onerror = () => { delete got[src]; s.remove(); no(new Error('offline')); }; document.head.append(s); });
  const FILE = {Vani:'vani.js?v=3', Awaaz:'awaaz.js?v=2', Listen:'listen.js?v=3', LISTEN_NET:'listen-net.js?v=1', Rehearse:'rehearse.js?v=7', Hear:'hear.js?v=4', MUDRAS:'mudras.js?v=17', NOTATION:'notation.js?v=18', Likh:'likh.js?v=1', LIKH_NET:'likh-net.js?v=1', Lekha:'lekha.js?v=1', PADHANTS:'padhants.js?v=13', Coach:'coach.js?v=3', Hasta:'hasta.js?v=1', Tesseract:'reader/tesseract.min.js?v=1', EXTRA_HANDS:'mudras.js?v=17'};
  const need = async (...l) => { for (const n of l) if (!window[n]) await part(FILE[n]); }, ear = () => need('NOTATION', 'Vani', 'Listen', 'LISTEN_NET', 'Rehearse', 'Hear');
  const COLS = 'id,class_id,title,kind,taal,bpm,whom,d,sound_id,by_name,at';
  const clean = t => String(t).replace(/[<>&"'`]/g, '');               // these go into the page of a student as they are
  const taalOf = r => TAALS.find(t => t.id === r.taal);
  function layout(r) { for (const [w, p] of Object.entries(r.d.words || {})) Vani.learn(w, String(p)); return Vani.again(taalOf(r), r.d.rows.map(String)); }
  const store = async () => (await Cloud.client()).storage.from('class-files');
  async function bytes(s) { const u = Cloud.need(await (await store()).createSignedUrls([Cloud.sound(s)], 3600))[0]?.signedUrl, r = await fetch(u); if (!r.ok) throw Error('sound ' + r.status); return r.blob(); }
  const kept = new Map(), sound = async id => { const c = await Cloud.client(); return Cloud.need(await c.from('class_sounds').select('id,class_id,kind,d,ext,by_name').eq('id', id).single()); };
  // the voice a composition is said in, for Awaaz
  async function voice(r) { await need('Awaaz'); if (r.d.voice !== 'own' || !r.sound_id) return Awaaz.home(r.d.voice === 'first' ? 'house' : 'young'); if (!kept.has(r.sound_id)) { const s = await sound(r.sound_id), b = await bytes(s); kept.set(r.sound_id, Awaaz.make(await Awaaz.decode(await b.arrayBuffer()), s.d.clips)); } return kept.get(r.sound_id); }
  // the whole composition as sound: a file like those in padhants/, with the pulse and sam one second after it
  async function render(r, L = layout(r), own) {
    if (r.d.voice === 'take' && r.sound_id && !own) return bytes(await sound(r.sound_id));
    const v = own || await voice(r), n = r.d.rows.length * taalOf(r).n, x = Awaaz.speak(v, Vani.single(L), r.bpm, n), miss = Awaaz.missing(v, Vani.single(L)); return Object.assign(Awaaz.wav(x), {miss});
  }
  // among the padhants of its taal, so the taal page plays, shows and rehearses it like any other
  function pad(r) {
    const list = PADHANTS[r.taal] ||= [], id = 'r-' + r.id, old = list.findIndex(p => p.id === id); let url; NOTATION[id] = r.d.rows.map(clean); const L = layout(r);
    const p = {id, name:clean(r.title), bpm:Math.round(r.bpm), cycles:r.d.rows.length, own:r.by_name || true, steps:Vani.steps(taalOf(r), r.d.feet || []) || [], hands:(r.d.hands || []).filter(h => Number.isFinite(h.t)).sort((a, b) => a.t - b.t), voice:r.d.voice, back:`index.html#class--${r.class_id}--studio--${r.id}`, url:() => url ||= render(r, L).then(b => URL.createObjectURL(b)).catch(e => { url = null; throw e; })};
    for (const w of NOTATION[id].join(' ').split(/[\s,|]+/)) if (w && !SAY[w]) SAY[w] = clean((Vani.word(w)?.parts || [w]).map(Vani.roman).join('')); if (old >= 0) list[old] = p; else list.push(p); return p;
  }
  async function fetchOne(id) { const c = await Cloud.client(); return Cloud.need(await c.from('class_rachna').select(COLS).eq('id', id).maybeSingle()); }
  // for taal.html: by the end of a link, r-<id>. null when it is not there or not for this person
  async function open(id) { await need('Vani', 'Awaaz'); const r = await fetchOne(id.replace(/^r-/, '')); if (!r || !taalOf(r)) return null; if (r.d.hands?.length) await need('MUDRAS').catch(() => {}); return pad(r); }
  return {need, ear, COLS, layout, taalOf, render, voice, sound, bytes, pad, open, fetchOne, forget:id => kept.delete(id)};
})();
