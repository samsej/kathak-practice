// The top bar and the row of links at the foot of every page. This is the only place where they are written:
// a change here shows on all pages, and like theme.css and top.css this file has no version number to raise.
//   <script src="bar.js" data-page="home"></script>   puts the bar where it stands. data-page: home, taal, account or privacy
//   <script src="bar.js" data-foot></script>          puts the links where it stands, inside the page's footer
// The look is in top.css. The picture at the end of the bar and its menu are filled by me.js. taal.html has a bar with the choice of the taal.

// Who is here, and which dance the site shows. Read from this browser's own copies (cloud.js keeps them); the database decides what each may really see.
//   visitor or individual: Kathak or Bharatanatyam, by their own choice.   student of a class: the dance of the class and nothing else.
//   teacher: every page, in the dance of the class that is open; 'See it as a batch' (class.js) shows the site as those students see it.
if (!window.Who) {
  const get = (k, s = localStorage) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
  const groups = () => { const me = get('kathak-who'), c = get('kathak-class'); return me && c?.id === me.id && Array.isArray(c.l) ? c.l : []; };
  // an admin who also teaches is one of two people: the one who runs the site (the usual one, with the site's own name), or the guru of a class. ROLE says which
  const ROLE = 'kathak-role', read = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const roles = () => { const me = get('kathak-who'); return me && read('kathak-admin') === me.id ? groups().filter(c => c.role !== 'student') : []; }, site = () => roles().length > 0 && read(ROLE) !== 'class';
  const be = role => { if (read(ROLE) === role) return; try { localStorage.setItem(ROLE, role); } catch {} dispatchEvent(new Event('kathak-class')); };
  const group = () => { const l = groups().filter(c => c.role === 'student' || !site()), on = read('kathak-class-on'); return l.find(c => c.id === on) || l[0]; };
  const as = () => { const a = get('kathak-as', sessionStorage), c = a && groups().find(c => c.id === a.c && c.role !== 'student'), b = c?.batches?.find(b => b.name === a.b); return b && {...c, ...b, id:c.id, name:c.name, batch:b.name, role:'student', preview:true, student:'', todo:0, unread:0, owed:0, lessons:[]}; };
  const student = () => { const g = group(); return as() || (g?.role === 'student' ? g : null); }, teacher = () => { const g = group(); return g && g.role !== 'student' && !as() ? g : null; };
  window.Who = {groups, group, as, student, teacher, roles, site, be};

  const DANCES = {kathak:{name:'Kathak', taal:'Taal', site:'Kathak practice'}, bharatanatyam:{name:'Bharatanatyam', taal:'Tala', site:'Bharatanatyam practice'}};
  // addresses that belong to one dance only: an individual who follows such a link is taken to that dance
  const OWN = h => /^#(syllabus--)?bn-/.test(h) ? 'bharatanatyam' : /^#(kathak|taal|more|padhati|jivani|katha|vichar|syllabus--(prarambhik|praveshika|madhyama|visharad))/.test(h) || /taal(\.html)?$/.test(location.pathname) && h.length > 1 ? 'kathak' : '';
  const chosen = () => { try { const d = localStorage.getItem('kathak-dance'); return DANCES[d] ? d : ''; } catch { return ''; } }, now = () => Who.student()?.dance || chosen() || group()?.dance || 'kathak';
  const choose = (d, to) => { try { localStorage.setItem('kathak-dance', d); } catch {} if (to) location.href = to; else location.reload(); };
  const linked = () => { const d = OWN(location.hash); if (!d || d === now() || Who.student()) return false; try { localStorage.setItem('kathak-dance', d); } catch {} return true; };
  linked(); const id = DANCES[now()] ? now() : 'kathak';
  window.Dance = {id, ...DANCES[id], kathak:id === 'kathak', all:DANCES, choose, fixed:() => !!Who.student()}; document.documentElement.dataset.dance = id;
  addEventListener('kathak-class', () => { if (now() !== id) location.reload(); }); addEventListener('hashchange', () => { if (linked() && now() !== id) location.reload(); });
}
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
  const tw = '<span class="tw">&nbsp;practice</span>';      // left out where there is little room

  // [where it leads, its name, its picture, more for the link]
  // a student of a class begins with Today and has the own level in the place of the whole syllabus; a teacher begins with the class
  const LINKS = () => { const s = Who.student(), t = Who.teacher(); return [
    ...(s ? [[home + '#home', 'Today', 'today', '']] : t ? [[home + '#class--' + t.id, 'My class', 'group', '']] : []),
    ['taal.html', `${Dance.taal}${tw}`, 'taal', `aria-label="${Dance.taal} practice"${page === 'taal' ? ' aria-current="page"' : ''}`],
    s?.level ? [home + '#syllabus--' + s.level, 'My level', 'syllabus', 'data-level'] : [home + '#syllabus', 'Syllabus', 'syllabus', ''],
    [home + '#library', 'Library', 'library', 'aria-label="Library"', 'lib']
  ]; };
  const FOOT = [['taal.html', Dance.taal + ' practice'], [home + '#syllabus', 'Syllabus'], [home + '#library', 'Library'], [home + '#progress', 'My progress'], ['privacy.html', 'Privacy']];

  if ('foot' in at.dataset) { at.outerHTML = `<nav class="foot" aria-label="More">${FOOT.map(([to, name]) => `<a href="${to}"${to === page + '.html' ? ' aria-current="page"' : ''}>${name}</a>`).join('')}<span data-app><button data-install aria-haspopup="dialog">Install as an app</button></span></nav>`; return; }

  const taal = page === 'taal', tools = page === 'home' || taal;                      // pages with something to read aloud and to search
  const OURS = `<img src="img/icon-192.png" width="42" height="42" alt=""><span>${Dance.name}${tw}</span>`, logo = `<a class="home" href="${home || '#home'}" aria-label="${Dance.site}, home">${OURS}</a>`;
  // the class of a signed-in teacher or student puts its logo and name in the place of ours (cloud.js keeps the copy that is read here)
  function brand() {
    const a = document.querySelector('#top .home'), c = Who.group(); if (!a) return;
    document.querySelectorAll('#top .m').forEach((x, i, l) => i ? x.remove() : x.outerHTML = links()); four(); note(); dispatchEvent(new Event('kathak-links'));
    a.classList.toggle('ours', !!c); if (!c) { a.innerHTML = OURS; a.setAttribute('aria-label', Dance.site + ', home'); return; }
    const name = document.createElement('span'); name.textContent = c.name; a.replaceChildren(name); a.setAttribute('aria-label', c.name + ', home');
    if (/^data:image\/(png|jpeg|webp);base64,/.test(c.logo)) { const i = new Image(); i.src = c.logo; i.alt = ''; a.prepend(i); }
  }
  const four = () => document.querySelector('#top').classList.toggle('four', LINKS().length > 3);
  // a teacher who looks at the site as a batch does is told so on every page
  function note() {
    const s = Who.as(); document.querySelector('#asnote')?.remove(); if (!s) return;
    const p = document.createElement('p'), b = document.createElement('button'), w = document.createElement('span'); p.id = 'asnote'; w.textContent = `You see the site as the batch ${s.batch} does.`; b.textContent = 'Back to teaching';
    b.onclick = () => { sessionStorage.removeItem('kathak-as'); location.href = './#class--' + s.id + '--students'; if (page === 'home') location.reload(); }; p.append(w, b); document.querySelector('#top').after(p);
  }
  const links = () => LINKS().map(([to, name, pic, more, kind]) => `<a class="m${kind ? ' ' + kind : ''}" href="${to}"${more ? ' ' + more : ''}>${svg(I[pic])}<span>${name}</span></a>`).join('');
  const buttons = tools ? `<button data-read aria-label="Read this page aloud">${svg(I.read, 2.2)}<span>Read page</span></button><button data-find="search" aria-haspopup="dialog" aria-label="Search">${svg(I.search, 2.4)}<span>Search</span></button>` : '';
  const me = '<button id="me" type="button" aria-label="Your menu"><span class="face"></span></button>';
  at.outerHTML = taal ? `<header id="top" class="taal"><h1>${Dance.name} ${Dance.taal.toLowerCase()} practice</h1>${logo}<label class="f" for="taal"><span>${Dance.taal}</span><select id="taal" aria-label="${Dance.taal}"></select></label>${links()}${buttons}${me}</header>`
    : `<nav id="top" aria-label="Main">${logo}${links()}${buttons}${me}</nav>`;
  brand(); addEventListener('kathak-class', brand); addEventListener('kathak-synced', brand);
})();
