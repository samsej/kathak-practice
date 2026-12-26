// The top bar and the row of links at the foot of every page. This is the only place where they are written:
// a change here shows on all pages, and like theme.css and top.css this file has no version number to raise.
//   <script src="bar.js" data-page="home"></script>   puts the bar where it stands. data-page: home, taal, account or privacy
//   <script src="bar.js" data-foot></script>          puts the links where it stands, inside the page's footer
// The look is in top.css. The picture at the end of the bar and its menu are filled by me.js. taal.html has a bar with the choice of the taal.
(() => {
  const at = document.currentScript, root = document.documentElement, page = root.dataset.page ||= at.dataset.page, home = page === 'home' ? '' : './';
  const svg = (d, w = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    taal:'<ellipse cx="12" cy="7" rx="7.5" ry="3.2"/><path d="M4.5 7c.2 5 1 9.5 3 12.2 1.3 1 7.7 1 9 0 2-2.7 2.8-7.2 3-12.2M7 9.5l2 10M17 9.5l-2 10"/>',
    syllabus:'<path d="M9.5 6H20M9.5 12H20M9.5 18H20M3.8 6l1.2 1.2L7 5M3.8 12l1.2 1.2L7 11M3.8 18l1.2 1.2L7 17"/>',
    library:'<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.5c3.5-.3 6.5.2 8.5 1.7 2-1.5 5-2 8.5-1.7V4.8C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    read:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5.5 5.5"/>',
  };
  const tw = '<span class="tw">&nbsp;practice</span>';      // left out where there is little room

  // [where it leads, its name, its picture, more for the link]
  const LINKS = [
    ['taal.html', `Taal${tw}`, 'taal', `aria-label="Taal practice"${page === 'taal' ? ' aria-current="page"' : ''}`],
    [home + '#syllabus', 'Syllabus', 'syllabus', ''],
    [home + '#library', 'Library', 'library', 'aria-label="Library"', 'lib']
  ];
  const FOOT = [['taal.html', 'Taal practice'], [home + '#syllabus', 'Syllabus'], [home + '#library', 'Library'], [home + '#progress', 'My progress'], ['privacy.html', 'Privacy']];

  if ('foot' in at.dataset) { at.outerHTML = `<nav class="foot" aria-label="More">${FOOT.map(([to, name]) => `<a href="${to}"${to === page + '.html' ? ' aria-current="page"' : ''}>${name}</a>`).join('')}<span data-app><button data-install aria-haspopup="dialog">Install as an app</button></span></nav>`; return; }

  const taal = page === 'taal', tools = page === 'home' || taal;                      // pages with something to read aloud and to search
  const logo = `<a class="home" href="${home || '#home'}" aria-label="Kathak practice, home">Kathak${tw}</a>`;
  // the class of a signed-in teacher or student puts its logo and name in the place of ours (cloud.js keeps the copy that is read here)
  function brand() {
    const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, a = document.querySelector('#top .home'), mine = get('kathak-class'), me = get('kathak-who');
    const l = me && mine?.id === me.id && Array.isArray(mine.l) ? mine.l : [], c = l.find(x => x.id === localStorage.getItem('kathak-class-on')) || l[0]; if (!a) return;
    a.classList.toggle('ours', !!c); if (!c) { a.innerHTML = `Kathak${tw}`; a.setAttribute('aria-label', 'Kathak practice, home'); return; }
    const name = document.createElement('span'); name.textContent = c.name; a.replaceChildren(name); a.setAttribute('aria-label', c.name + ', home');
    if (/^data:image\/(png|jpeg|webp);base64,/.test(c.logo)) { const i = new Image(); i.src = c.logo; i.alt = ''; a.prepend(i); }
  }
  const links = LINKS.map(([to, name, pic, more, kind]) => `<a class="m${kind ? ' ' + kind : ''}" href="${to}"${more ? ' ' + more : ''}>${svg(I[pic])}<span>${name}</span></a>`).join('');
  const buttons = tools ? `<button data-read aria-label="Read this page aloud">${svg(I.read, 2.2)}<span>Read page</span></button><button data-find="search" aria-haspopup="dialog" aria-label="Search">${svg(I.search, 2.4)}<span>Search</span></button>` : '';
  const me = '<button id="me" type="button" aria-label="Your menu"><span class="face"></span></button>';
  at.outerHTML = taal ? `<header id="top" class="taal"><h1>Kathak taal practice</h1>${logo}<label class="f" for="taal"><span>Taal</span><select id="taal" aria-label="Taal"></select></label>${links}${buttons}${me}</header>`
    : `<nav id="top" aria-label="Main">${logo}${links}${buttons}${me}</nav>`;
  brand(); addEventListener('kathak-class', brand); addEventListener('kathak-synced', brand);
})();
