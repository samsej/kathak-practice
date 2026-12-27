// Read page: reads the open page aloud with the device's own voice, one part at a time, and marks the part being read.
// Library pages: the definition, the verse and each item in turn. Menus, credits, videos, quizzes, and family trees are left out.
// A page that is a tool, not a text, tells its own story: window.pageStory() returns the parts (taal.html).
// A part is {el: what to mark, say: [text or {sa: Devanagari, or: text for a device without such a voice}], act: done first; true when it turned a slide}.
// Slides are read from the first to the last: each is turned to, shown for a moment and read, and then the page goes on below them.
(() => {
const synth = window.speechSynthesis, opener = document.querySelector('[data-read]');
if (!opener) return;
if (!synth || !window.SpeechSynthesisUtterance) { opener.remove(); return; }
const css = document.createElement('style');
css.textContent = `
[data-read]{font:inherit;font-weight:500;color:var(--soft);background:var(--panel);border:1.5px solid var(--line);border-radius:8px;min-height:44px;padding:0 14px;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;cursor:pointer}
[data-read]:hover{border-color:var(--ink)}[data-read] svg,#reader svg{flex:none;width:20px;height:20px}[data-read][aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:var(--on)}
#reader{position:fixed;z-index:8;right:16px;bottom:16px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:8px;border-radius:12px;background:var(--stage);color:var(--on);box-shadow:0 4px 18px rgb(var(--shade)/.25);font-size:16px}
#reader button,#reader select{font:inherit;font-weight:500;color:var(--on);background:var(--card);border:1.5px solid var(--edge);border-radius:8px;min-height:44px;min-width:44px;padding:0 10px;margin:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;width:auto}
#reader button:hover,#reader select:hover{border-color:var(--on)}#reader .go1{min-width:84px;background:var(--fill);color:var(--on);border-color:var(--fill);font-weight:700}
#reader p{margin:0;padding:0 6px;min-width:64px;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
.reading:not(.b){background:var(--read)!important;color:var(--on)!important;box-shadow:0 0 0 6px var(--read);border-radius:2px}
.reading b,.reading i,.reading small{color:inherit!important}tr.reading{box-shadow:none}#hero .reading{background:var(--read)!important;color:var(--on)!important;box-shadow:0 0 0 6px var(--read)}#cards a.reading,.b.reading{box-shadow:0 0 0 4px var(--focus)}
@media(max-width:799px){[data-read]{padding:0;width:44px}[data-read] span{display:none}#reader{left:0;right:0;bottom:0;border-radius:0;padding:8px 10px calc(8px + env(safe-area-inset-bottom))}#reader p{flex:1;min-width:0;padding:0}#reader .go1{min-width:72px;padding:0 4px}#reader select{appearance:none;padding:0;width:54px;min-width:0;text-align:center;text-align-last:center}#info:has([data-read]){position:relative;padding-right:54px}#info [data-read]{position:absolute;right:0;top:0}}
@media(max-width:345px){#reader p{visibility:hidden}}
@media(max-height:500px) and (orientation:landscape){[data-read]{padding:0;width:44px}[data-read] span{display:none}}`;
document.head.append(css);

// The voice is an Indian woman's: Marathi first, for the accent, then Indian English, then Hindi. Voices do not say who speaks,
// so the men are known by name (list: github.com/readium/speech). A voice that needs the internet is no use without it.
const MEN = /rishi|aman|neel\b|manohar|madhur|hemant|ravi\b|prabhat|-x-(hid|hie|end|ene)-|Google हिन्दी [34]|Chrome OS हिन्दी [45]/i;
const voice = () => { const all = synth.getVoices().filter(v => v.localService || navigator.onLine), is = l => all.filter(v => v.lang.replace('_', '-').toLowerCase() === l);
  const best = l => l.find(v => /natural|premium|enhanced|google/i.test(v.name)) || l.find(v => v.default) || l[0], mine = (navigator.language || 'en-US').toLowerCase();
  for (const l of ['mr-in', 'en-in', 'hi-in']) { const v = best(is(l).filter(v => !MEN.test(v.name))); if (v) return v; }
  const en = all.filter(v => /^en\b/i.test(v.lang));
  return best(is('en-in')) || en.find(v => v.default) || best(en.filter(v => is(mine).includes(v))) || best(is('en-us')) || en[0] || null; };
// Marathi and Hindi voices would say figures in their own language in the middle of an English sentence, so they get them as English words
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TENS = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const count = n => n < 20 ? ONES[n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? ' ' + ONES[n % 10] : '') : n < 1000 ? `${ONES[n / 100 | 0]} hundred${n % 100 ? ' and ' + count(n % 100) : ''}` : `${count(n / 1000 | 0)} thousand${n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + count(n % 1000) : ''}`;
const year = n => n % 100 ? `${count(n / 100 | 0)} ${n % 100 < 10 ? 'oh ' : ''}${count(n % 100)}` : `${count(n / 100 | 0)} hundred`;
const spell = s => s.replace(/(\d),(?=\d{3}\b)/g, '$1').replace(/\b(\d{1,6})(?:\.(\d+))?(s\b|(?:st|nd|rd|th)\b)?/g, (m, n, dec, tail) => {
  const w = !dec && n > 1099 && n < 2000 ? year(+n) : count(+n) + (dec ? ' point ' + [...dec].map(d => ONES[d]).join(' ') : '');
  return !tail ? w : tail === 's' ? w.replace(/y$/, 'ie') + 's' : w.replace(/\w+$/, x => ({one:'first', two:'second', three:'third', five:'fifth', eight:'eighth', nine:'ninth', twelve:'twelfth'})[x] || x.replace(/y$/, 'ie') + 'th'); });
synth.getVoices();

const HINDI = /[\u0900-\u097f]+/g;
// the words of an element as they would be read: no Devanagari beside its own spelling, no signs
const tidy = s => s.replace(HINDI, ' ').replace(/\(\s*[,;]?\s*\)/g, ' ').replace(/[×✕]/g, ' times ').replace(/\s*\+\s*/g, ' plus ').replace(/\s=\s/g, ' makes ').replace(/[·|/]/g, ', ').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/([,;:])(?:\s*[,;:])+/g, '$1').replace(/^[\s,;:.]+/, '').trim();
const words = (el, skip = 'small,button,svg,script') => { const c = el.cloneNode(true); c.querySelectorAll(skip).forEach(x => x.remove()); c.querySelectorAll('br').forEach(x => x.replaceWith(', ')); return tidy(c.textContent); };
const end = s => /[.!?:]$/.test(s) ? s : s + '.';

function lesson(root) {
  const out = [], put = (el, ...say) => { say = say.filter(x => x && (x.sa || x.length > 1)); if (say.length) out.push({el, say, act:() => !!window.openSlide?.(el)}); };
  for (const el of root.querySelectorAll('h1,h2,h3,h4,p,li,dt,tr,blockquote,figcaption,.lines')) {
    if (el.closest('.crumb,.nth,.src,.who,.from,.tabs,.turn,#watch,#quiz,#prog,details:not([open]),.tree,.key,.see,nav,button,thead') || el.parentElement.closest('blockquote,.lines,li,dt,tr')) continue;
    if (el.matches('figcaption')) { if (!el.parentElement.querySelector('video')) { const t = words(el); if (t) put(el, 'Picture: ' + end(t)); } continue; }
    if (el.matches('.lines')) { const sa = [...el.querySelectorAll('.sa span')]; if (Sanskrit.ready()) out.push({el, say:sa.map(x => ({sa:x.textContent}))}); continue; }
    if (el.matches('dt')) { const dd = el.nextElementSibling; put(el, end(words(el)), dd?.matches('dd') && end(words(dd))); continue; }
    if (el.matches('tr')) {
      const head = [...(el.closest('table').querySelectorAll('thead th') || [])].map(x => words(x));
      put(el, [...el.cells].map((c, i) => { const t = words(c); return t && end(i && head[i] ? `${head[i]}: ${t}` : t); }).filter(Boolean).join(' ')); continue;
    }
    put(el, end(words(el)));
  }
  return out;
}
const front = root => [...root.querySelectorAll('#hero h1,#hero p:not([data-app]),#lib>h1,#lib>p,#home2>h2,#home2>p,#open h1,#open p:not(.over),#cards a,#chap a')].map(el => ({el, say:el.matches('a') ? [end(words(el.querySelector('h2,h3,b'))), words(el.querySelector('p,span span'))] : [end(words(el))]}));
const parts = () => { const app = document.querySelector('#app'), art = app?.querySelector('article'); return window.pageStory ? pageStory() : art ? lesson(art) : front(app); };

// long texts are handed over in sentences: some browsers fall silent in the middle of a long one
const cut = s => ((s = tidy(s)).match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)|[^.!?]*[.!?]+\S+[^.!?]*/g) || [s]).flatMap(x => x.length < 220 ? [x] : x.match(/.{1,200}(?:[,;:]?\s|$)/g) || [x]).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x));

let list = [], at = 0, bit = 0, run = 0, on = false, bar = null, timer, awake = null, hold = 0, speed = 1;
try { speed = +localStorage.getItem('kathak-read') || 1; } catch {}
for (const e of ['touchmove', 'wheel']) addEventListener(e, () => hold = performance.now() + 5000, {passive:true});
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function mark(el, turned) {
  document.querySelector('.reading')?.classList.remove('reading'); if (!el) return;
  el.classList.add('reading'); if (performance.now() < hold) return;
  const r = (turned ? el.closest('.deck') : el).getBoundingClientRect(), low = (bar ? bar.getBoundingClientRect().top : innerHeight) - 14, pin = [document.querySelector('#stage'), document.querySelector('#bar')].filter(x => x && getComputedStyle(x).position === 'sticky').reduce((n, x) => n + x.offsetHeight, 0), top = pin ? pin + 14 : 70;
  if (r.top < top || r.bottom > low) scrollTo({top:scrollY + r.top - (r.height > low - top - 80 ? top + 10 : top + (low - top - r.height) / 3), behavior:calm.matches ? 'auto' : 'smooth'});
}
const hush = () => { run++; clearTimeout(timer); const busy = synth.speaking || synth.pending; if (busy) { window.Sanskrit?.stop(); synth.cancel(); } return busy; };
function read(i, from = 0) {
  const busy = hush(), me = run; at = Math.max(0, Math.min(list.length - 1, i)); bit = from; on = true; show();
  const p = list[at], turned = p.act?.() === true; mark(p.el, turned);
  const say = (typeof p.say === 'function' ? p.say() : p.say).flatMap(x => x.sa ? (Sanskrit.ready() ? [x] : x.or ? cut(x.or) : []) : cut(x));
  const next = k => {
    if (me !== run) return; clearTimeout(timer); bit = k;
    if (k >= say.length) { bit = 0; if (at + 1 < list.length) { at++; timer = setTimeout(() => me === run && read(at), 350); } else shut(); return; }
    const x = say[k], u = x.sa ? Sanskrit.utter(x.sa) : new SpeechSynthesisUtterance(x);
    if (!x.sa) { const v = voice(); if (v) { u.voice = v; u.lang = v.lang; if (!/^en/i.test(v.lang)) u.text = spell(x); } else u.lang = 'en-IN'; u.rate = speed; }
    const t0 = performance.now(), long = (x.sa || x).length > 12;
    let gone = false; const done = () => { if (gone || me !== run) return; gone = true;
      if (long && performance.now() - t0 < 40) { pause(); return note('No voice here'); }    // some built-in browsers stay silent and say at once that they have finished
      next(k + 1); };
    u.onend = done;
    u.onerror = e => { if (me !== run || gone) return; gone = true; pause(); note(e.error === 'network' ? 'Needs internet' : 'No voice here'); };
    timer = setTimeout(done, 8000 + (x.sa || x).length * 220 / (x.sa ? .5 : speed));         // a browser that forgets to say it has finished
    read.now = u; synth.speak(u);
  };
  const start = () => next(Math.min(from, Math.max(0, say.length - 1)));
  if (busy || turned) timer = setTimeout(start, turned ? 700 : 80); else start();     // the first words must come within the tap itself; words sent right after a cancel can get lost
}
function pause() { hush(); on = false; show(); }
function resume() { hold = 0; read(at, bit); }      // from the sentence where it was paused
function note(t) { if (bar) bar.querySelector('p').textContent = t; }
// the button at the top starts the reading, then pauses it and goes on; only the cross in the reader ends it
const idle = {text:opener.querySelector('span').textContent, label:opener.getAttribute('aria-label'), icon:opener.querySelector('svg').innerHTML}, PAUSE = '<path d="M8 5v14M16 5v14"/>';
function face(text, label, icon) { opener.querySelector('span').textContent = text; opener.setAttribute('aria-label', label); opener.title = label; opener.querySelector('svg').innerHTML = icon; opener.setAttribute('aria-pressed', !!bar && on); }
function show() {
  if (!bar) {
    bar = document.createElement('div'); bar.id = 'reader'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Page reader');
    bar.innerHTML = `<button class="go1"></button><button data-by="-1" aria-label="Previous part">‹</button><button data-by="1" aria-label="Next part">›</button><p></p>
      <select aria-label="Reading speed">${[.75, 1, 1.25, 1.5].map(x => `<option value="${x}">${x}×</option>`).join('')}</select><button data-x aria-label="Stop reading"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    bar.querySelector('select').value = speed;
    bar.querySelector('select').onchange = e => { speed = +e.target.value; try { localStorage.setItem('kathak-read', speed); } catch {} if (on) read(at, bit); };
    bar.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.by) read(at + +b.dataset.by); else if ('x' in b.dataset) shut(); else if (on) pause(); else resume(); };
    document.body.append(bar); place();
  }
  const b = bar.querySelector('.go1'); b.textContent = on ? 'Pause' : 'Go on'; note(`${at + 1} / ${list.length}`); face(on ? 'Pause' : 'Go on', on ? 'Pause reading' : 'Go on reading', on ? PAUSE : idle.icon);
  if (on) navigator.wakeLock?.request('screen').then(l => { if (awake || !on) l.release(); else { awake = l; l.onrelease = () => { if (awake === l) awake = null; }; } }).catch(() => {});
  else { awake?.release(); awake = null; }
}
// on a phone the taal player keeps the bottom edge, so the reader sits on top of it
function place() { if (!bar) return; bar.style.bottom = bar.style.left = ''; const f = document.querySelector('#bar'); if (!f || getComputedStyle(f).position !== 'fixed') return; const r = f.getBoundingClientRect(); if (r.width > innerWidth * .9) bar.style.bottom = r.height + 'px'; else bar.style.left = r.right + 'px'; }
addEventListener('resize', place);
function shut() { hush(); on = false; mark(null); bar?.remove(); bar = null; awake?.release(); awake = null; face(idle.text, idle.label, idle.icon); }

// on a phone the taal page has no room for one more button at the top, so it stands beside the taal's name
const small = matchMedia('(max-width:699px)'), info = document.querySelector('#info'), before = opener.nextElementSibling;
const settle = () => info && small.matches ? info.append(opener) : before.before(opener);
settle(); small.addEventListener('change', settle);
opener.setAttribute('aria-pressed', 'false');
opener.onclick = () => { if (bar) return on ? pause() : resume(); hold = 0; list = parts(); if (list.length) read(0); };
addEventListener('hashchange', () => bar && shut()); addEventListener('pagehide', () => bar && shut());
// the page's own voice, its player and its choices come before the reader
document.addEventListener('click', e => { if (on && e.target.closest('.ear')) pause(); if (bar && e.target.closest('#play,#mode button')) shut(); }, true);
// a slide turned by hand while reading: the reading goes on from that slide
document.addEventListener('click', e => {
  const d = bar && e.target.closest('.turn button,.dots a')?.closest('.deck'); if (!d) return;
  const i = list.findIndex(p => d.contains(p.el) && p.el.closest('.it') && !p.el.closest('.it').hidden); if (i < 0) return;
  if (on) read(i); else { at = i; bit = 0; mark(list[i].el); note(`${at + 1} / ${list.length}`); }
});
document.addEventListener('change', e => { if (bar && e.target.closest('#taal,#pad,#which,#order,#speed,#steps')) shut(); }, true);
})();
