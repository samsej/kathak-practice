// The bar at the top of every page and the footer at the end of it. This is the only place where they are written:
// a change here shows on all pages, and like theme.css and top.css this file has no version number to raise.
//   <script src="bar.js" data-page="home"></script>   puts the bar where it stands. data-page: home, taal, account or privacy
//   <script src="bar.js" data-foot></script>          fills the page's footer: the columns, the sources and the line with privacy
// The look is in top.css. The picture at the end of the bar and its menu are filled by me.js.
// The bar is the same for everyone: the dance, and the three parts of the site. A student has Today before them, a guru My class.

// Who is here, and which dance the site shows. Read from this browser's own copies (cloud.js keeps them); the database decides what each may really see.
//   visitor or individual: Kathak or Bharatanatyam, by their own choice.   student of a class: the dance of the class and nothing else.
//   teacher: every page, in the dance of the class that is open.
//   Teachers and admins can look at the site as a batch or as a visitor does (Who.as, Who.guest): the choice is in the menu of me.js.
if (!window.Who) {
  window.SITE = 'Nritya practice';                          // the name of the site in the bar and the footer, the same for both dances
  const get = (k, s = localStorage) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
  const groups = () => { const me = get('kathak-who'), c = get('kathak-class'); return me && c?.id === me.id && Array.isArray(c.l) ? c.l : []; };
  // an admin who also teaches is one of two people: the one who runs the site (the usual one, with the site's own name), or the guru of a class. ROLE says which.
  // a super admin is one of three, by the buttons in the menu of me.js: 'site' (Super User), 'class' (Guru) or 'student', and has only the classes of that role
  const ROLE = 'kathak-role', read = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const roles = () => { const me = get('kathak-who'); return me && read('kathak-admin') === me.id ? groups().filter(c => c.role !== 'student') : []; }, role = () => { const me = get('kathak-who'); return !me || read('kathak-super') !== me.id ? '' : ['class', 'student'].find(r => r === read(ROLE)) || 'site'; }, site = () => role() ? role() === 'site' : roles().length > 0 && read(ROLE) !== 'class';
  const mine = () => { const r = role(); return groups().filter(c => c.role === 'student' ? !r || r === 'student' : r ? r === 'class' : !site()); };
  const be = role => { if (read(ROLE) === role) return; try { localStorage.setItem(ROLE, role); } catch {} dispatchEvent(new Event('kathak-class')); };
  const group = () => { if (guest()) return; const l = mine(), on = read('kathak-class-on'); return as() || l.find(c => c.id === on) || l[0]; };
  const as = () => { const a = get('kathak-as', sessionStorage), c = a && groups().find(c => c.id === a.c && c.role !== 'student'), b = c && (a.b ? c.batches?.find(b => b.name === a.b) : {name:''}); return b && {...c, ...b, id:c.id, name:c.name, batch:b.name, role:'student', preview:true, student:'', todo:0, unread:0, videos:0, live:null, coach:0, shelf:0, check:0, owed:0, lessons:[]}; };
  const guest = () => get('kathak-as', sessionStorage) === 'visitor' && !!get('kathak-who');
  const student = () => { const g = group(); return as() || (g?.role === 'student' ? g : null); }, teacher = () => { const g = group(); return g && g.role !== 'student' && !as() ? g : null; };
  window.Who = {groups, group, as, student, teacher, roles, role, mine, site, be, guest};

  const DANCES = {kathak:{name:'Kathak', taal:'Taal', site:'Kathak practice'}, bharatanatyam:{name:'Bharatanatyam', taal:'Tala', site:'Bharatanatyam practice'}};
  // addresses that belong to one dance only: an individual who follows such a link is taken to that dance
  const OWN = h => /^#(syllabus--)?bn-/.test(h) ? 'bharatanatyam' : /^#(kathak|taal|more|padhati|jivani|katha|vichar|syllabus--(prarambhik|praveshika|madhyama|visharad))/.test(h) || /taal(\.html)?$/.test(location.pathname) && h.length > 1 ? 'kathak' : '';
  const chosen = () => { try { const d = localStorage.getItem('kathak-dance'); return DANCES[d] ? d : ''; } catch { return ''; } }, own = () => (Who.student() || Who.teacher())?.dance, now = () => own() || chosen() || 'kathak';
  // the dance is chosen in the bar; the same part of the site opens again in the other dance
  const choose = (d, to) => { try { localStorage.setItem('kathak-dance', d); } catch {} if (to) location.href = to; else location.reload(); };
  const linked = () => { const d = OWN(location.hash); if (!d || d === now() || own()) return false; try { localStorage.setItem('kathak-dance', d); } catch {} return true; };
  linked(); const id = DANCES[now()] ? now() : 'kathak';
  window.Dance = {id, ...DANCES[id], kathak:id === 'kathak', all:DANCES, choose, fixed:() => !!own()}; document.documentElement.dataset.dance = id;
  addEventListener('kathak-class', () => { if (now() !== id) location.reload(); }); addEventListener('hashchange', () => { if (linked() && now() !== id) location.reload(); });
}
// The library in the order in which a student meets it. The library page, its menus, the search window, a class and the footer all read this list:
// to move a section, move its id (hub1.js to hub3.js, topics1.js to topics4.js, bharata2.js). was: the kinds of older addresses, #library--rasa.
// The colour of a step is --step-<id> in theme.css; pic is a drawing on 24 by 24.
window.SHELVES ||= [
  {id:'start', name:'Foundations', hi:'मूलाधार', say:'Where dance comes from, and its three dimensions.', was:['foundation'], has:['foundations', 'dimensions'],
   pic:'<path d="M3.500 13h17c-.6 4-3.700 6.300-8.500 6.300S4.100 17 3.500 13zM12 10.500c-2.300-1.500-2-3.700 0-6.500 2 2.800 2.300 5 0 6.500z"/>'},
  {id:'body', name:'Anga and Hasta', hi:'अंग और हस्त', say:'The body and the hands: what you practise from the first class.', was:['mudra', 'bheda'], has:['bn-adavu', 'mudras', 'anga'],
   pic:'<path d="M7.500 12.500V6.300a1.400 1.400 0 0 1 2.800 0M10.300 11V4.400a1.400 1.400 0 0 1 2.800 0V11M13.100 11V5.300a1.400 1.400 0 0 1 2.800 0v6.200M15.900 11.500V7.600a1.400 1.400 0 0 1 2.800 0v6.900c0 3.900-2.400 6.500-6 6.500-3 0-4.400-1.500-5.700-3.900l-2.300-4.200c-.8-1.600 1.200-2.700 2.200-1.400l.6 1"/>'},
  {id:'rhythm', name:Dance.kathak ? 'Laya and Taal' : 'Laya and Tala', hi:'लय और ताल', say:'How rhythm is counted, shown with the hand and written.', was:[], has:['bn-tala', 'taal', 'padhati'],
   pic:'<ellipse cx="12" cy="7" rx="7.500" ry="3.200"/><path d="M4.500 7c.2 5 1 9.500 3 12.200 1.300 1 7.700 1 9 0 2-2.700 2.800-7.200 3-12.200M7 9.500l2 10M17 9.500l-2 10"/>'},
  {id:'feeling', name:'Abhinaya and Rasa', hi:'अभिनय और रस', say:'Expression: feelings, characters and the stories you tell.', was:['abhinaya', 'rasa'], has:['abhinaya', 'rasa', 'nayika', 'katha', 'bn-katha'],
   pic:'<path d="M2.500 12.500C5 8.700 8.200 6.800 12 6.800s7 1.900 9.500 5.700c-2.500 3.300-5.700 5-9.500 5s-7-1.700-9.500-5z"/><circle cx="12" cy="12.300" r="2.700"/><path d="M3.500 6.500C6 4.200 8.800 3.200 12 3.200s6 1 8.500 3.300"/>'},
  {id:'dance', name:Dance.kathak ? 'Itihas and Gharana' : 'Itihas and Bani', hi:Dance.kathak ? 'इतिहास और घराना' : 'इतिहास और बानी', say:`The history of ${Dance.name}, its ${Dance.kathak ? 'gharanas' : 'banis'} and gurus, and the items of a recital.`, was:['classical'], has:['bn-natya', 'bn-margam', 'more', 'kathak', 'jivani'],
   pic:'<path d="M6.500 16.500c0-1 .8-1.500.8-3V11a4.700 4.700 0 0 1 9.400 0v2.500c0 1.500.8 2 .8 3zM12 6.300V3.500M12 16.500v2.300"/><circle cx="12" cy="20" r="1.300"/>'},
  {id:'books', name:'Shastra and Parampara', hi:'शास्त्र और परम्परा', say:'The old books, the other classical dances, and dance in society.', was:[], has:['texts', 'dances', 'vichar'],
   pic:'<path d="M3 6.500h18v4H3zM3 13.500h18v4H3zM8.500 4.500v15M15.500 4.500v15"/>'}
];
(() => {
  const at = document.currentScript, root = document.documentElement, page = root.dataset.page ||= at.dataset.page, home = page === 'home' ? '' : './';
  const svg = (d, w = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    taal:'<ellipse cx="12" cy="7" rx="7.5" ry="3.2"/><path d="M4.5 7c.2 5 1 9.5 3 12.2 1.3 1 7.7 1 9 0 2-2.7 2.8-7.2 3-12.2M7 9.5l2 10M17 9.5l-2 10"/>',
    syllabus:'<path d="M9.5 6H20M9.5 12H20M9.5 18H20M3.8 6l1.2 1.2L7 5M3.8 12l1.2 1.2L7 11M3.8 18l1.2 1.2L7 17"/>',
    library:'<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.5c3.5-.3 6.5.2 8.5 1.7 2-1.5 5-2 8.5-1.7V4.8C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    read:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
    today:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M18.500 5.500l-1.700 1.700M7.200 16.800l-1.700 1.700"/>',
    group:'<circle cx="8.5" cy="8.500" r="3.2"/><path d="M2.500 19.500c.4-3.6 2.8-5.300 6-5.300s5.600 1.700 6 5.300M15.500 5.600a3.200 3.200 0 0 1 0 6M17.500 14.600c2.300.5 3.700 2.100 4 4.900"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',
  };
  const taal = page === 'taal', tools = page === 'home' || taal;                      // pages with something to read aloud and to search

  // [where it leads, its name, its picture, more for the link]
  const LINKS = () => { const s = Who.student(), t = Who.teacher(); return [
    ...(s ? [[home + '#home', 'Today', 'today', '']] : t ? [[home + '#class--' + t.id, 'My class', 'group', '']] : []),
    ['taal.html', Dance.taal, 'taal', `aria-label="${Dance.taal} practice"${taal ? ' aria-current="page"' : ''}`],
    s?.level ? [home + '#syllabus--' + s.level, 'Syllabus', 'syllabus', 'data-level'] : [home + '#syllabus', 'Syllabus', 'syllabus', ''],
    [home + '#library', 'Library', 'library', '', 'lib']
  ]; };

  // --- the footer: [its title, [where a line leads, its name] …] ---
  const FOOT = () => { const s = Who.student(), t = Who.teacher(); return [
    [Dance.name, [['taal.html', Dance.taal + ' practice'], [home + '#syllabus', 'Syllabus and exams'], [home + '#library', 'Library']]],
    ...(s ? [] : [['Library', SHELVES.map(x => [home + '#library--' + x.id, x.name])]]),
    ['For you', [[home + '#progress', 'My progress'], [home + (s || t ? '#class--' + (s || t).id : '#class'), s || t ? 'My class' : 'For gurus: your class'], ['account.html', 'Account']]]
  ]; };
  const CREDITS = () => `<p>Thekas follow common Hindustani teaching and can vary by gharana. The tabla strokes were recorded by dio_333 on freesound.org (CC0). Cymbal and ghungroo sounds are synthesised, padhants are recordings. The hands and feet of the taal page are AI-generated pictures made with Google Flow. Printed pages in Rachna Studio are read by Tesseract (Apache License 2.0).</p>
<p>Videos belong to the dancers and channels named beside them, and play from YouTube. Photographs and paintings come from Wikimedia Commons, with the maker and licence under each one.</p>
<p>Verses follow the texts at <a href="https://sanskritdocuments.org">sanskritdocuments.org</a>. The meanings, drawings and lessons are our own. The verses are read by the voice built into your device.</p>
<p>Hand model: MakeHuman, CC0, on the joints of the WebXR generic hand, © 2019 Amazon, MIT licence.</p>`;
  // our own line drawing: rings of petals turned around one point
  const ring = (n, d) => Array.from({length:n}, (_, i) => `<path transform="rotate(${360 / n * i})" d="${d}"/>`).join('');
  const MANDALA = () => `<svg class="mandala" viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle r="24"/><circle r="66"/><circle r="126"/><circle r="188"/>${ring(12, 'M0-24C15-38 12-54 0-66-12-54-15-38 0-24z')}${ring(16, 'M0-66C22-86 17-110 0-126-17-110-22-86 0-66z')}${ring(24, 'M0-126C21-146 17-172 0-188-17-172-21-146 0-126z')}${ring(24, 'M0-138V-168')}</svg>`;
  if ('foot' in at.dataset) {
    const f = at.parentNode; f.classList.add('sitefoot');
    const paint = () => { f.innerHTML = `${MANDALA()}<div class="cols"><div class="about"><p class="name"><img src="img/icon-192.png" width="44" height="44" alt=""><span>${SITE}</span></p><p>Rhythm, syllabus and library for students of Kathak and Bharatanatyam. The dance has many schools: where this site and your teacher differ, follow your teacher.</p></div>
${FOOT().map(([name, l]) => `<nav aria-label="${name}"><h2>${name}</h2>${l.map(([to, n]) => `<a href="${to}">${n}</a>`).join('')}${name === 'For you' ? '<span data-app><button data-install aria-haspopup="dialog">Install as an app</button></span>' : ''}</nav>`).join('')}</div>
<details><summary>Sources and credits</summary>${CREDITS()}</details><div class="last"><span>© ${new Date().getFullYear()} ${SITE}</span><a href="privacy.html">Privacy</a></div>`; };
    paint(); addEventListener('kathak-class', paint); return;
  }

  const OURS = `<img src="img/icon-192.png" width="42" height="42" alt=""><span>${SITE}</span>`, logo = `<a class="home" href="${home || '#home'}" aria-label="${SITE}, home">${OURS}</a>`;
  // the class of a signed-in teacher or student puts its logo and name in the place of ours (cloud.js keeps the copy that is read here)
  function brand() {
    const a = document.querySelector('#top .home'), c = Who.group(); if (!a) return;
    document.querySelectorAll('#top .m').forEach((x, i, l) => i ? x.remove() : x.outerHTML = links()); four(); note(); dispatchEvent(new Event('kathak-links'));
    const d = document.querySelector('#top .dance'); if (d) d.hidden = Dance.fixed();
    a.classList.toggle('ours', !!c); if (!c) { a.innerHTML = OURS; a.setAttribute('aria-label', SITE + ', home'); return; }
    const name = document.createElement('span'); name.textContent = c.name; a.replaceChildren(name); a.setAttribute('aria-label', c.name + ', home');
    if (/^data:image\/(png|jpeg|webp);base64,/.test(c.logo)) { const i = new Image(); i.src = c.logo; i.alt = ''; a.prepend(i); }
  }
  const four = () => document.querySelector('#top').classList.toggle('four', LINKS().length > 3);
  // whoever looks at the site with other eyes is told so on every page
  function note() {
    const s = Who.as(), v = Who.guest(); document.querySelector('#asnote')?.remove(); if (!s && !v) return;
    const p = document.createElement('p'), b = document.createElement('button'), w = document.createElement('span'); p.id = 'asnote'; w.textContent = v ? 'You see the site as a visitor does.' : s.batch ? `You see the site as the batch ${s.batch} does.` : `You see the site as a student of ${s.name} does.`; b.textContent = 'Back to your own view';
    b.onclick = () => { sessionStorage.removeItem('kathak-as'); location.href = v || Who.site() ? './#home' : './#class--' + s.id + '--students'; if (page === 'home') location.reload(); }; p.append(w, b); document.querySelector('#top').after(p);
  }
  const links = () => LINKS().map(([to, name, pic, more, kind]) => `<a class="m${kind ? ' ' + kind : ''}" href="${to}"${more ? ' ' + more : ''}>${svg(I[pic])}<span>${name}</span></a>`).join('');
  const buttons = tools ? `<button data-read aria-label="Read this page aloud" title="Read this page aloud">${svg(I.read, 2.2)}<span>Read page</span></button><button data-find="search" aria-haspopup="dialog" aria-label="Search" title="Search">${svg(I.search, 2.4)}<span>Search</span></button>` : '';
  const me = '<button id="me" type="button" aria-label="Your menu"><span class="face"></span></button>';
  // two dances side by side, and on a phone one small list
  const dance = `<div class="dance"${Dance.fixed() ? ' hidden' : ''}><span role="group" aria-label="Dance">${Object.entries(Dance.all).map(([k, d]) => `<button type="button" data-to="${k}" aria-pressed="${k === Dance.id}">${d.name}</button>`).join('')}</span><select aria-label="Dance">${Object.entries(Dance.all).map(([k, d]) => `<option value="${k}"${k === Dance.id ? ' selected' : ''}>${d.name}</option>`).join('')}</select></div>`;
  at.outerHTML = taal ? `<header id="top" class="taal"><h1>${Dance.name} ${Dance.taal.toLowerCase()} practice</h1>${logo}<label class="f" for="taal"><span>${Dance.taal}</span><select id="taal" aria-label="${Dance.taal}"></select></label>${dance}${links()}${buttons}${me}</header>`
    : `<nav id="top" aria-label="Main">${logo}${dance}${links()}${buttons}${me}</nav>`;
  const box = document.querySelector('#top .dance'), go = d => { if (d === Dance.id) return; const [a] = location.hash.slice(1).split('--'); history.replaceState(null, '', location.pathname + (/^(syllabus|library|progress)$/.test(a) ? '#' + a : '')); Dance.choose(d); };
  box.onclick = e => { const b = e.target.closest('[data-to]'); if (b) go(b.dataset.to); }; box.querySelector('select').onchange = e => { e.stopPropagation(); go(e.target.value); };
  brand(); addEventListener('kathak-class', brand); addEventListener('kathak-synced', brand);
})();
