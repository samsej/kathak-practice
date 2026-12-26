// The site as an app on the home screen: saving it for use offline (sw.js), and the Install button with its steps.
(() => {
const css = document.createElement('style');
css.textContent = `
#hero p[data-app]{margin:12px 0 0}[data-install]{font:inherit;font-size:16px;font-weight:500;color:inherit;background:none;border:0;padding:0;min-height:44px;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.installed [data-app]{display:none}
#install{border:0;padding:20px 24px 24px;width:min(460px,calc(100vw - 32px));border-radius:12px;background:var(--bg);color:var(--ink)}#install::backdrop{background:var(--mist)}
#install h2{font-size:28px;margin:0 0 10px}#install p{margin:0 0 12px}#install ol{margin:0 0 14px;padding-left:24px}#install li{margin:0 0 6px;padding-left:4px}#install svg{width:20px;height:20px;vertical-align:-3px}
#install .fine{font-size:15px;color:var(--soft)}#install button{font:inherit;font-weight:700;min-height:48px;padding:8px 20px;border:1.5px solid var(--line);border-radius:8px;background:none;color:inherit;cursor:pointer}
.nonet{margin:8px 0;padding:10px 14px;border-radius:8px;background:var(--panel);color:var(--ink);font-size:16px}`;
document.head.append(css);
document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();     // the bar around the page takes the paper colour

const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
document.documentElement.classList.toggle('installed', installed);

if ('serviceWorker' in navigator) addEventListener('load', async () => {
  try {
    await navigator.serviceWorker.register('sw.js');
    if (!installed || navigator.connection?.saveData) return;
    navigator.storage?.persist?.();
    const sw = (await navigator.serviceWorker.ready).active;
    setTimeout(() => sw.postMessage('keep'), 5000);                       // the recordings, about 15 MB, after the page has settled
  } catch (e) { console.error(e); }
});

// Chrome, Edge and Samsung offer their own install window; Safari only has menu steps
let offer; addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; });
addEventListener('appinstalled', () => { offer = null; document.documentElement.classList.add('installed'); document.querySelector('#install')?.close(); });
const share = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5 12 3l4 3.5M7 10H5v11h14V10h-2"/></svg>';
function steps() {
  const ua = navigator.userAgent, touch = navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && touch) return `<ol><li>Tap Share ${share}. In newer versions of Safari it is behind the three dots.</li><li>Scroll down and tap Add to Home Screen.</li><li>Tap Add.</li></ol>`;
  if (/Android/.test(ua)) return '<ol><li>Open the browser menu (three dots).</li><li>Tap Add to Home screen, or Install app.</li><li>Tap Install.</li></ol>';
  if (/Macintosh/.test(ua) && !/Chrome|Firefox/.test(ua)) return '<ol><li>In the Safari menu bar, open File.</li><li>Choose Add to Dock, then Add.</li></ol>';
  return '<ol><li>Open this page in Chrome or Edge.</li><li>Choose the install icon at the right end of the address bar.</li></ol><p>On a phone, open this page in Safari (iPhone) or Chrome (Android).</p>';
}
addEventListener('click', async e => {
  if (!e.target.closest?.('[data-install]')) return;
  if (offer) { const o = offer; offer = null; return o.prompt(); }
  let d = document.querySelector('#install');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'install'; d.setAttribute('aria-labelledby', 'inh');
    d.innerHTML = `<h2 id="inh">Install as an app</h2><p>It gets its own icon and opens full screen. It is free, with no app store.</p>${steps()}<p class="fine">Then open the app once with internet and leave it open for a minute. After that the taals, the padhants and the lessons work offline. Videos and some photographs still need internet. Reading progress in the app may start fresh.</p><button>Close</button>`;
    d.onclick = x => { if (x.target === d || x.target.closest('button')) d.close(); };
    document.body.append(d);
  }
  d.showModal();
});

// videos stay online: say so instead of showing a broken player
const note = at => { if (!at.parentNode.querySelector('.nonet')) { const p = document.createElement('p'); p.className = 'nonet'; p.setAttribute('role', 'status'); p.textContent = 'This video needs the internet. You are offline now.'; at.after(p); } };
addEventListener('click', e => { const b = e.target.closest?.('[data-v]'); if (b && !navigator.onLine) { e.stopPropagation(); e.preventDefault(); note(b); } }, true);
addEventListener('error', e => { if (e.target.tagName === 'VIDEO' && !navigator.onLine) note(e.target); }, true);
addEventListener('online', () => document.querySelectorAll('.nonet').forEach(p => p.remove()));
})();
