// Sanskrit helpers: transliteration worked out from the Devanagari, and reading a verse aloud with the device's own voice.
window.Sanskrit = (() => {
  const V = {'अ':'a','आ':'ā','इ':'i','ई':'ī','उ':'u','ऊ':'ū','ऋ':'ṛ','ॠ':'ṝ','ऌ':'ḷ','ए':'e','ऐ':'ai','ओ':'o','औ':'au'};
  const M = {'ा':'ā','ि':'i','ी':'ī','ु':'u','ू':'ū','ृ':'ṛ','ॄ':'ṝ','ॢ':'ḷ','े':'e','ै':'ai','ो':'o','ौ':'au'};
  const C = {'क':'k','ख':'kh','ग':'g','घ':'gh','ङ':'ṅ','च':'c','छ':'ch','ज':'j','झ':'jh','ञ':'ñ','ट':'ṭ','ठ':'ṭh','ड':'ḍ','ढ':'ḍh','ण':'ṇ','त':'t','थ':'th','द':'d','ध':'dh','न':'n','प':'p','फ':'ph','ब':'b','भ':'bh','म':'m','य':'y','र':'r','ल':'l','ळ':'ḷ','व':'v','श':'ś','ष':'ṣ','स':'s','ह':'h'};
  const X = {'ं':'ṃ','ः':'ḥ','ँ':'m̐','ऽ':'’','।':'|','॥':'||'};
  function roman(s) {
    let o = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], n = s[i + 1];
      if (C[c]) { o += C[c]; if (n === '्') i++; else if (M[n]) { o += M[n]; i++; } else o += 'a'; }
      else o += V[c] ?? X[c] ?? c;
    }
    return o;
  }
  // Hindi voices drop the short a at the end of words, which Sanskrit keeps. Kannada and Telugu voices keep it,
  // and their letters sit at a fixed distance from Devanagari, so the verse can be handed to them unchanged.
  const VOICES = [['sa', 0], ['kn', 0x380], ['te', 0x300], ['mr', 0], ['hi', 0], ['ne', 0]];
  const synth = window.speechSynthesis;
  const pick = () => { const all = synth?.getVoices() || []; for (const [l, by] of VOICES) { const v = all.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(l + '-') || v.lang === l); if (v) return {v, by}; } return null; };
  const script = (s, by) => by ? [...s].map(c => { const n = c.charCodeAt(0); return n >= 0x900 && n < 0x964 ? String.fromCharCode(n + by) : c; }).join('') : s;
  let run = 0, off = null;
  function stop() { run++; synth?.cancel(); off?.(); off = null; }
  // one line, ready to be spoken; null when the device has no voice for it
  function utter(line) {
    const p = pick(); if (!p) return null;
    const u = new SpeechSynthesisUtterance(script(line.replace(/[।॥]/g, '').trim(), p.by)); u.voice = p.v; u.lang = p.v.lang; u.rate = .68; u.pitch = 1; return u;
  }
  // lines are read one by one; onLine(i) marks the line, onEnd clears it
  function say(lines, onLine, onEnd) {
    stop(); const me = run; if (!pick()) return false; off = onEnd;
    const next = i => {
      if (me !== run) return; if (i >= lines.length) { stop(); return; }
      const u = utter(lines[i]);
      u.onend = () => setTimeout(() => next(i + 1), 320); u.onerror = () => { if (me === run) stop(); };
      onLine?.(i); say.now = u; synth.speak(u);                    // kept on say.now, or some browsers drop it before it ends
    };
    next(0); return true;
  }
  return {roman, say, utter, stop, ready:() => !!pick(), onVoices:f => synth?.addEventListener?.('voiceschanged', f)};
})();
