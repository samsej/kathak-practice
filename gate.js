// What a visitor may open without an account. The two lists are here; everything else on the site asks Gate.
// It only guides visitors: the site's files are public, so this is not a lock on the content.
window.Gate = (() => {
  const TAALS_OPEN = ['teentaal', 'dadra', 'kaharwa'];       // ids from taals.js; the first taal there must stay open
  const CHAPTERS_OPEN = 2;                                   // this many chapters from the start of the library
  const NOTE = 'Teentaal, Dadra, Kaharwa and the first two chapters of the library are open to everyone.';      // say here what the two lines above allow

  const shut = () => !!window.Cloud?.on && !Log.who();       // no gate where there is no login, nor for anyone signed in (offline too)
  const first = () => LIBRARY.flatMap(s => s.chapters.map(c => s.id + '--' + c.id)).slice(0, CHAPTERS_OPEN);
  const taal = id => !shut() || TAALS_OPEN.includes(id);
  const chapter = (s, c) => !shut() || first().includes(s + '--' + c);
  const quiz = () => !shut();
  // the same for an address: taal.html#raas--aamad, #nayika--ashtanayika--khandita. Sections and menus are open to all
  const link = h => { const [p, x = ''] = h.split('#'), [a, b] = x.split('--'); return !a || (a === 'syllabus' ? !/--(practice|paper(-2)?)$/.test(x) || quiz() : /taal/.test(p) || window.TAALS?.some(t => t.id === a) ? taal(a) : !b || !LIBRARY.some(s => s.id === a) || chapter(a, b)); };

  const LOCK = '<svg class="lock" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Needs an account"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.8a4 4 0 0 1 8 0V11"/></svg>';
  const css = document.createElement('style');
  css.textContent = `
.lock{flex:none;vertical-align:-2px;color:var(--soft)}
.gate{background:var(--panel);border-radius:18px;padding:22px 24px;margin:22px 0;max-width:640px}.gate h2{font:600 25px/1.2 var(--big);color:var(--title);margin:0 0 8px}.gate p{margin:0 0 10px;line-height:1.5}.gate small{display:block;color:var(--soft);font-size:15px}
.gate .o{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}.gate .o a,.gate .o button{font:inherit;font-weight:700;min-height:48px;padding:8px 22px;box-sizing:border-box;border:1.5px solid var(--edge);border-radius:26px;background:var(--card);color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}.gate .o a.yes{background:var(--fill);border-color:var(--fill);color:var(--on)}
dialog.gate{border:0;margin:auto;width:min(520px,calc(100vw - 32px));background:var(--bg);color:var(--ink)}dialog.gate::backdrop{background:var(--mist)}`;
  document.head.append(css);

  // where the visitor was going, so that the account page can lead on to it, also from the link in the letter
  const keep = (at, name) => { try { localStorage.setItem('kathak-next', JSON.stringify({at, name, t:Date.now()})); } catch {} };
  const fill = (box, name, at, no) => {
    box.classList.add('gate'); box.innerHTML = `<h2></h2><p>Make an account to open every taal, the recorded padhants, all chapters and the quizzes. It is free, and it keeps your progress on all your devices.</p><small>${NOTE}</small><div class="o"><a class="yes" href="account.html?new">Create an account</a><a href="account.html">Sign in</a>${no ? '<button>Not now</button>' : ''}</div>`;
    box.querySelector('h2').textContent = name + ' opens with an account'; box.querySelectorAll('.o a').forEach(a => a.addEventListener('click', () => keep(at, name))); return box;
  };
  // a window over the page, for the taal page
  let box;
  function ask(name, at) {
    box ||= document.body.appendChild(document.createElement('dialog')); fill(box, name, at, true); box.setAttribute('aria-label', name + ' opens with an account');
    box.querySelector('button').onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); }; box.onkeydown = e => e.stopPropagation();
    if (!box.open) box.showModal();
  }
  return {shut, taal, chapter, quiz, link, fill, ask, LOCK, NOTE};
})();
