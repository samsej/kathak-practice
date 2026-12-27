// Turns the text of hub1.js to hub3.js, and of topics1.js to topics4.js (sections with course: true), into the library that every page uses: LIBRARY, HUB.parse() and HUB.find().
// The older chapters in library1.js to library3.js stay as the store of videos and sources that the new ones draw on.
{
const OLD = new Map(LIBRARY.flatMap(s => s.chapters.map(c => [c.id, {c, s}])));

const inline = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
// text to blocks: {t:'html', html} {t:'head', name, n} {t:'slides', name, items:[{id, name, hi, means, pic, html}]} {t:'pic'|'photo', id, cap} {t:'verse'|'def'|'html-of'|'recap', id, n} {t:'items', id, only}
function parse(text) {
  const out = [], l = text.trim().split('\n').map(x => x.trim()).filter(Boolean); let i = 0;
  const add = (to, html) => { const p = to.at(-1); if (p && p.t === 'html') p.html += html; else to.push({t:'html', html}); };
  const take = (to, stop) => {
    for (; i < l.length && !stop(l[i]); i++) {
      const x = l[i], run = c => { const r = []; while (l[i]?.startsWith(c)) r.push(l[i++]); i--; return r; };
      if (x.startsWith('- ')) add(to, `<ul>${run('- ').map(r => `<li>${inline(r.slice(2))}</li>`).join('')}</ul>`);
      else if (x.startsWith('|')) { const [head, ...rows] = run('|').map(r => r.slice(1, -1).split('|').map(c => inline(c.trim()))); add(to, `<div class="wide">${LAYOUT.table(head, rows)}</div>`); }
      else if (x.startsWith('## ')) add(to, `<h3>${inline(x.slice(3))}</h3>`);
      else if (x.startsWith('# ')) to.push({t:'head', name:inline(x.slice(2))});
      else if (x.startsWith('> ')) add(to, `<p class="keep"><b>Remember:</b> ${inline(x.slice(2))}</p>`);
      else if (x.startsWith('~')) {
        const [, k, rest] = x.match(/^~(\w+)\s*(.*)$/), [a, b] = rest.split(/\s*[|:]\s*(.*)/);
        if (k === 'slides') {
          const box = {t:'slides', name:rest, items:[]}; i++;
          while (l[i] !== '~end') {
            const [id, name, hi, means, pic = ''] = l[i++].slice(1).split('|').map(c => c.trim()), body = [];
            take(body, y => y[0] === '@' || y === '~end'); box.items.push({id, name, hi, means, pic, html:body.map(b => b.html).join('')});
          }
          to.push(box);
        } else if (k === 'verse') { const [id, n] = rest.split(' '); to.push({t:k, id, n}); }
        else if (k === 'items') to.push({t:k, id:a, only:b ? b.split(/\s*,\s*/) : null});
        else to.push({t:k === 'html' ? 'html-of' : k, id:a, cap:b && inline(b)});
      } else add(to, `<p>${inline(x)}</p>`);
    }
  };
  take(out, () => false);
  return out;
}
HUB.parse = c => c.blocks ||= parse(c.text);

// hands beyond the 28 are items too
STEPS['extra-hands'] = {key:'extra-hands', kind:'hand', title:'The additional gestures', items:EXTRA_HANDS.map(m => [m.id, m.name, m.hi, m.means, m.form, m.uses])};
STEPS['single-hand'] = {key:'single-hand', kind:'hand', title:'The single hands', items:MUDRAS.map(m => [m.id, m.name, m.hi, m.means, m.form, USES[m.id]])};

for (const s of HUB.list) {
  const seen = new Set();
  for (const c of s.chapters) {
    const o = OLD.get(c.old), w = c.watch ?? (seen.has(c.old) ? '' : c.old); if (c.old && !seen.has(c.old)) seen.add(c.old);
    c.title = c.term = c.name; c.media = w || ''; c.videos = OLD.get(w)?.c.videos || []; c.sources = c.src || (o ? o.s.sources : []);
  }
  s.en = s.blurb;
}
// The site shows one dance at a time (bar.js). These sections are about Kathak alone, those of bharata.js begin with bn-, and all others belong to both
const KATHAK = 'kathak taal more padhati jivani katha vichar'.split(' ');
window.LIBRARY = HUB.list.filter(s => Dance.kathak ? !s.id.startsWith('bn-') : !KATHAK.includes(s.id));
if (!Dance.kathak) window.LIBRARY = [...LIBRARY.filter(s => s.id.startsWith('bn-')), ...LIBRARY.filter(s => !s.id.startsWith('bn-'))];      // its own sections first
// the steps of SHELVES (bar.js) with the sections of this dance in them. A section that no step names goes to the last one, so nothing can get lost
HUB.shelves = SHELVES.map((x, i) => ({...x, n:i + 1, sections:x.has.map(k => LIBRARY.find(s => s.id === k)).filter(Boolean)}));
for (const s of LIBRARY) { s.shelf = HUB.shelves.find(x => x.sections.includes(s)); if (!s.shelf) (s.shelf = HUB.shelves.at(-1)).sections.push(s); }
HUB.inOrder = HUB.shelves.flatMap(x => x.sections);
LIBRARY.find(s => s.id === 'nayika').also = 'heroes and heroines';

// Where an address leads. Older addresses named a chapter that has since been split up or moved: #anga--stances--aindra is now in #anga--sthanaka-bheda.
HUB.find = (sec, chap, item) => {
  const s = LIBRARY.find(x => x.id === sec), hit = s?.chapters.find(c => c.id === chap); if (hit) return {s, c:hit};
  if (!chap) return s ? {s} : sec === 'performance' ? {s:LIBRARY.find(x => x.extra)} : null;
  const all = LIBRARY.flatMap(s => s.chapters.map(c => ({s, c}))), old = all.filter(x => x.c.old === chap), has = x => HUB.items(x.c).some(i => i === item);
  return all.find(x => x.c.id === chap) || (item && old.find(has)) || old.find(x => x.c.read === chap) || old[0] || (s ? {s} : null);
};
HUB.items = c => HUB.parse(c).flatMap(b => b.t === 'slides' ? b.items.map(x => x.id) : b.t === 'items' ? STEPS[b.id].items.map(x => x[0]).filter(x => !b.only || b.only.includes(x)) : []);
}
