// Search and contents for the whole site, in one panel that both pages share.
// A button with data-find="search" or data-find="menu" opens it. Nothing is loaded until then.
{
const css = document.createElement('style');
css.textContent = `
[data-find]{font:inherit;font-weight:500;color:inherit;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;white-space:nowrap}
[data-find=menu]{background:none;border:0;padding:0 2px}[data-find=menu]:hover{text-decoration:underline}
[data-find=menu]::after{content:"";flex:none;box-sizing:border-box;width:10px;height:10px;border:solid;border-width:0 2px 2px 0;rotate:45deg;translate:0 -3px}
[data-find=search]{background:var(--panel);border:1.5px solid var(--line);border-radius:8px;padding:0 14px;color:var(--soft)}[data-find=search]:hover{border-color:var(--ink)}
[data-find=search] svg{flex:none;width:20px;height:20px}
html:has(#find[open]){overflow:hidden}
#find{border:0;padding:0;margin:24px auto auto;width:min(1040px,calc(100vw - 48px));max-width:none;height:fit-content;max-height:calc(100dvh - 48px);border-radius:12px;background:var(--bg);color:var(--ink);overflow:hidden;overscroll-behavior:contain}
#find[open]{display:flex;flex-direction:column}#find::backdrop{background:var(--mist)}
#find form{display:flex;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line);margin:0}
#find input{flex:1;min-width:0;font:inherit;font-size:18px;min-height:44px;padding:0 14px;border:1.5px solid var(--line);border-radius:8px;background:var(--panel);color:inherit}
#find form button{font:inherit;font-weight:500;min-height:44px;padding:0 14px;border:0;border-radius:8px;background:none;color:inherit;cursor:pointer}#find form button:hover{background:var(--panel)}
#find .out{overflow-y:auto;overscroll-behavior:contain;padding:12px 24px 24px}
#find a{color:inherit;text-decoration:none;display:block;border-radius:8px}#find a:hover,#find a:focus-visible{background:var(--panel)}
#find .toc{columns:3 260px;column-gap:28px}#find details{break-inside:avoid;margin-bottom:14px}
#find summary{font:600 20px/1.2 var(--big);color:var(--title);padding:8px;list-style:none}#find summary::-webkit-details-marker{display:none}
#find .toc a{padding:4px 10px;margin-left:8px;font-size:16px;line-height:1.35;color:var(--soft)}#find .toc a:hover,#find .toc a:focus-visible{color:var(--ink)}
#find .in{background:var(--panel);border-radius:10px;overflow:hidden;padding-bottom:8px}#find .in summary{background:var(--deep);color:var(--on);padding:10px 14px;margin-bottom:6px}#find .in a{margin-inline:8px;color:var(--ink)}#find .in a:hover,#find .in a:focus-visible{background:var(--line)}
#find .toc a b{color:var(--ink);font-weight:700}#find .toc a[aria-current] b{color:var(--on)}#find .toc a[aria-current]:has(b){font-weight:400}
#find .toc a[aria-current]{background:var(--fill);color:var(--on);font-weight:700;font-size:17px}
#find .you{display:flex;flex-wrap:wrap;align-items:center;gap:0 20px;margin:0 -24px 8px;padding:6px 24px;position:sticky;top:-12px;z-index:1;background:var(--bg);border-bottom:1px solid var(--line)}#find .you p{margin:0;padding:4px 8px;color:var(--soft)}#find .you b{color:var(--ink)}
#find .all{font-weight:700;padding:8px;width:fit-content;text-decoration:underline;text-underline-offset:4px}
#find .hit{padding:9px 12px;line-height:1.35}#find .hit b{font-size:18px}#find .hit small{font-size:14px;color:var(--soft);margin-left:8px}#find .hit p{margin:1px 0 0;font-size:15px;color:var(--soft)}
#find mark{background:none;color:var(--alta);font-weight:700}
#find .none{padding:16px 12px;margin:0}
@media(max-width:799px){
 #find{margin:0;width:100vw;height:100dvh;max-height:none;border-radius:0}#find .out{padding:4px 8px 24px}#find form{padding:6px 8px}
 #find .toc{columns:auto}#find details{margin:0;border-bottom:1px solid var(--line)}
 #find summary{min-height:48px;display:flex;align-items:center;cursor:pointer}#find summary::after{content:"";width:9px;height:9px;border:solid;border-width:0 2px 2px 0;rotate:45deg;margin:-4px 6px 0 auto}#find details[open] summary::after{rotate:225deg;margin-top:4px}
 #find .toc a{min-height:44px;display:flex;align-items:center;padding-left:14px}#find details[open]{padding-bottom:8px}#find .in{margin-block:8px;border:0}#find .you{gap:0;margin:0 -8px 8px;padding:4px 8px;top:-4px}
 [data-find=search]{padding:0;width:44px}[data-find=search] span{display:none}
}
@media(max-height:500px) and (orientation:landscape){[data-find=search]{padding:0;width:44px}[data-find=search] span{display:none}}`;
document.head.append(css);

const PARTS = ['library1', 'library2', 'videos', 'mudras', 'sanskrit', 'verses', 'steps', 'pictures', 'more', 'clips', 'library3', 'reading1', 'reading2', 'reading3', 'syllabus1', 'syllabus2', 'syllabus3', 'hub1', 'hub2', 'hub3', 'taals', 'topics1', 'topics2', 'topics3', 'topics4', ...(Dance.kathak ? [] : ['bharata', 'bharata2']), 'hub', 'course', 'padhants'];
const has = {library1:() => window.LIBRARY, taals:() => window.TAALS, padhants:() => window.PADHANTS, course:() => window.COURSE, bharata:() => window.BHARATA};
const version = document.currentScript.src.split('?')[1] || '';
let ready, index;
const load = () => ready ||= (async () => {
  const lib = has.library1();
  for (const f of PARTS) {
    if (has[f] ? has[f]() : lib) continue;                 // this page has it already
    await new Promise((ok, no) => { const e = document.createElement('script'); e.src = `${f}.js?${version}`; e.onload = ok; e.onerror = () => { e.remove(); no(Error(f)); }; document.head.append(e); });
  }
  window.Hidden?.apply(); build();
})().catch(e => { ready = null; throw e; });

// Spellings of Indian words vary, so both sides are folded: teen taal = Teental, padant = padhant, rasa = raas.
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0900-\u097f]+/g, ' ').trim()
  .replace(/sh/g, 's').replace(/ee|ii/g, 'i').replace(/oo|uu/g, 'u').replace(/w/g, 'v').replace(/([bcdgjkpt])h/g, '$1').replace(/([a-z])\1/g, '$1');
window.Find = {fold};                                      // sangrah.js searches with the same spelling
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[c]);
const plain = h => { const d = new DOMParser().parseFromString(h.replace(/\[\[\w+\|(.*?)\]\]/g, ' $1 ').replace(/</g, ' <'), 'text/html'); return d.body.textContent.replace(/\s+/g, ' ').trim(); };
const page = /\/taal(\.html)?$/.test(location.pathname) ? 'taal' : 'library';
const lib = h => (page === 'taal' ? './' : '') + '#' + h, beat = h => (page === 'taal' ? '' : 'taal.html') + '#' + h;

function build() {
  index = [];
  const put = (rank, title, where, href, more = '', text = '') => { const t = fold(title); index.push({rank, title, where, href, t, joined:t.replace(/ /g, ''), more:fold(more), words:text.split(' '), folded:text.split(' ').map(fold)}); };
  for (const t of TAALS) {
    put(3, t.name, `${Dance.taal}, ${t.n} beats`, beat(t.id), t.hi + ' taal theka' + (t.id === 'pancham-sawari' ? ' choti chhoti sawari savari' : ''), t.note || '');
    for (const p of PADHANTS[t.id] || []) put(2, `${p.name}, ${t.name}`, 'Nrutya recording', beat(`${t.id}--${p.id}`), 'nrutya nritya padhant');
  }
  put(3, 'Syllabus', 'Seven examination levels', lib('syllabus'), 'exam examination level');
  for (const l of COURSE.levels) { const at = 'syllabus--' + l.id; put(3, l.name, 'Syllabus level', lib(at), l.hi + ' syllabus exam level', `${l.blurb} ${l.papers.flatMap(p => p.lines.map(x => x.text)).join('. ')}`); put(2, `Exam practice, ${l.name}`, 'Syllabus', lib(at + '--practice'), 'exam examination question practice past paper'); }
  for (const s of LIBRARY) {
    put(3, s.name, s.course ? 'Syllabus topics' : 'Library section', lib(s.id), `${s.hi} ${s.also || ''}`, s.blurb);
    for (const c of s.chapters) {
      const at = `${s.id}--${c.id}`, all = HUB.parse(c), y = SYLLABUS[c.old] || {}, words = [];
      for (const b of all) words.push(b.html || b.name || b.cap || (b.t === 'verse' ? VERSES[b.id].map(v => v.title + ' ' + v.en).join(' ') : b.t === 'def' ? SYLLABUS[b.id].def : b.t === 'html-of' ? SYLLABUS[b.id].html : ''));
      put(2, c.name, s.name, lib(at), `${c.hi} ${y.also || ''} ${c.line}`, plain([c.line, ...words, c.read ? (READING[c.read] || '').replace(/^# (.*)$/gm, '$1.').replace(/\*/g, '') : ''].join(' ')));
      for (const b of all) {
        if (b.t === 'slides') for (const x of b.items) put(1, x.name, c.name, lib(`${at}--${x.id}`), `${x.hi} ${x.means}`, plain(`${x.means}. ${x.html}`));
        if (b.t !== 'items') continue;
        const it = SYLLABUS[b.id]?.it || {};
        for (const x of STEPS[b.id].items) { if (b.only && !b.only.includes(x[0])) continue; const o = it[x[0]] || {}; put(1, plain(x[1]), c.name, lib(`${at}--${x[0]}`), x[2] + ' ' + x[3], plain([x[3], ...(o.p ? o.p.map(p => p[2]) : [x[4], [].concat(o.u || x[5]).join('. ')]), o.k || ''].join('. ').replace(/\.\. /g, '. '))); }
      }
    }
  }
}
function look(q) {
  const all = fold(q), one = all.replace(/ /g, ''), every = all.split(' ').filter(Boolean), some = every.filter(t => !['of', 'the', 'in', 'to', 'a', 'and', 'is'].includes(t)), tokens = some.length ? some : every;
  if (!one) return [];
  const starts = (s, t) => s.startsWith(t) || s.includes(' ' + t);
  return index.map(x => {
    let score = x.joined === one ? 200 : x.joined.startsWith(one) ? 120 : one.length > 2 && x.joined.includes(one) ? 60 : 0, at = -1;
    if (!score) for (const t of tokens) {
      const k = starts(x.t, t) ? 40 : starts(x.more, t) ? 25 : 0, w = k || t.length < 3 ? -1 : x.folded.findIndex(f => starts(f, t));
      if (!k && w < 0) return null;
      if (w >= 0 && at < 0) at = w;
      score += k || 4;
    }
    return {x, at, score:score + x.rank};
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40);
}
const lock = h => !window.Gate || Gate.link(h) ? '' : ' ' + Gate.LOCK;      // it needs an account
const line = ({x, at}) => {
  const from = Math.max(0, at - 6), bit = at < 0 ? x.words.slice(0, 14).join(' ') : `${from ? '… ' : ''}${esc(x.words.slice(from, at).join(' '))} <mark>${esc(x.words[at])}</mark> ${esc(x.words.slice(at + 1, at + 10).join(' '))}`;
  return `<a class="hit" href="${x.href}"><b>${esc(x.title)}</b>${lock(x.href)}<small>${esc(x.where)}</small>${bit ? `<p>${at < 0 ? esc(bit) : bit}${x.words.length > (at < 0 ? 14 : at + 10) ? ' …' : ''}</p>` : ''}</a>`;
};

const box = document.createElement('dialog'); box.id = 'find'; box.setAttribute('aria-label', 'Search and contents');
box.innerHTML = `<form><input type="search" placeholder="${Dance.kathak ? 'Search taals, padhants, chapters, gestures' : 'Search talas, adavus, chapters, gestures'}" aria-label="Search the whole site" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="button">Close</button></form><div class="out" tabindex="-1"></div>`;
document.body.append(box);
const input = box.querySelector('input'), out = box.querySelector('.out'), wide = matchMedia('(min-width:800px)');
function contents() {
  const [s0, c0] = page === 'library' ? decodeURIComponent(location.hash.slice(1)).split('--') : [], now = page === 'taal' ? document.getElementById('taal').value : '';
  const block = (name, open, links) => `<details name="toc"${open ? ' class="in"' : ''}${wide.matches || open ? ' open' : ''}><summary>${name}</summary>${links.map(([h, t, on]) => `<a href="${h}"${on ? ' aria-current="page"' : ''}>${t}${lock(h)}</a>`).join('')}</details>`;
  const sec = LIBRARY.find(s => s.id === s0), at = s0 === 'syllabus' ? ['Syllabus', COURSE.levels.find(l => l.id === shown())?.name] : sec ? [sec.name, sec.chapters.find(c => c.id === shown())?.term] : now ? [Dance.taal + ' practice', TAALS.find(t => t.id === now)?.name] : null;
  out.innerHTML = `<div class="you">${at ? `<p>You are in <b>${at.filter(Boolean).join(', ')}</b></p>` : ''}<a class="all" href="${lib('library')}">Library, with pictures</a></div><div class="toc">` + block('Syllabus', s0 === 'syllabus', COURSE.levels.map(l => [lib('syllabus--' + l.id), l.name, s0 === 'syllabus' && l.id === shown()])) + HUB.inOrder.map(s => block(s.name, s.id === s0, s.chapters.map(c => [lib(`${s.id}--${c.id}`), c.name, s.id === s0 && c.id === shown()]))).join('')
    + block(Dance.taal + ' practice', !!now, TAALS.map(t => [beat(t.id), `${t.name}, ${t.n}`, t.id === now])) + '</div>';
  if (wide.matches) out.querySelectorAll('details').forEach(d => { d.removeAttribute('name'); d.open = true; });
  function shown() { return c0; }
}
function show() {
  if (!index) return;
  const q = input.value; if (!q.trim()) return contents();
  const found = look(q);
  out.innerHTML = found.length ? found.map(line).join('') : `<p class="none">Nothing found for “${esc(q)}”. Try a shorter word, or another spelling.</p>`;
  out.scrollTop = 0;
}
async function open(what) {
  input.value = ''; if (!index) out.innerHTML = '<p class="none">Loading…</p>';
  if (!box.open) box.showModal();
  what === 'search' ? input.focus() : out.focus();
  try { await load(); show(); if (what === 'menu') out.querySelector('[aria-current]')?.scrollIntoView({block:'center'}); }
  catch (e) { console.error(e); out.innerHTML = '<p class="none">This could not load. Check the connection, then close and try again.</p>'; }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-find]'); if (b) open(b.dataset.find); });
addEventListener('keydown', e => { if (e.key === '/' && !box.open && !e.target.matches('input,select,textarea')) { e.preventDefault(); open('search'); } });
input.oninput = show;
box.querySelector('form').onsubmit = e => { e.preventDefault(); if (input.value.trim()) out.querySelector('a')?.click(); };
box.querySelector('button').onclick = () => box.close();
out.addEventListener('click', e => {
  if (e.target.closest('summary') && wide.matches) e.preventDefault();
  const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  box.close(); if (a.hash === location.hash && !a.pathname.replace(location.pathname, '')) dispatchEvent(new Event('hashchange'));
});
box.addEventListener('click', e => { if (e.target === box) box.close(); });
box.addEventListener('keydown', e => {
  e.stopPropagation();                                     // the metronome's own keys stay quiet while typing here
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const l = [input, ...out.querySelectorAll('a')].filter(a => a.offsetParent), k = l.indexOf(document.activeElement); e.preventDefault(); l[Math.max(0, Math.min(l.length - 1, k + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
});
}
