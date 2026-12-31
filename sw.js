// Lets the site open without the internet. It needs no list of versions to look after: when a page has changed, it reads
// the pages again, saves every script they name, and only then lets go of the old copy.
const SITE = 'kathak-site-1', SEEN = 'kathak-seen-1', AUDIO = 'kathak-audio-1';     // pages and scripts; photos met along the way; recordings
const PAGES = ['./', 'taal.html', 'account.html', 'privacy.html'];
const GESTURES = 'alapadma arala ardhachandra ardhapataka bhramara chandrakala chatura hamsapaksha hamsasya kangula kapittha kartarimukha katakamukha mayura mrigashirsha mukula mushti padmakosha pataka sandamsha sarpashirsha shikhara shukatunda simhamukha suchi tamrachuda tripataka trishula'.split(' ');
const here = p => new URL(p, registration.scope).href;
const get = async (u, o = {}) => { const r = await fetch(u, {mode:'cors', credentials:'omit', ...o}); if (!r.ok) throw Error(u + ' ' + r.status);
  return r.redirected ? new Response(await r.blob(), {headers:r.headers}) : r; };       // some hosts send taal.html on to taal; a browser takes no redirected answer for a page

// a complete copy of the site: all or nothing, so a page never opens with scripts of another day
let busy;
const save = () => busy ||= (async () => {
  const site = await caches.open(SITE), pages = await Promise.all(PAGES.map(p => get(here(p), {cache:'no-cache'})));
  const text = (await Promise.all(pages.map(r => r.clone().text()))), all = text.join('\n');
  const want = new Set(['theme.css', 'plain.css', 'top.css', 'bar.js', 'me.js', 'manifest.webmanifest', 'img/icon-192.png'].map(here));
  for (const [x] of all.matchAll(/\b[\w-]+\.js\?v=\d+/g)) want.add(here(x));
  for (const [x] of all.matchAll(/\btabla\.wav\?v=\d+/g)) want.add(here(x));
  for (const [x] of all.matchAll(/img\/(?:feet|taalhand)-[\w-]+\.webp\?v=\d+/g)) want.add(here(x));
  for (const [x] of all.matchAll(/https:\/\/cdn\.jsdelivr\.net\/npm\/[^"'`]+\.js/g)) want.add(x);
  const pic = all.match(/\.webp\?v=\d+/)?.[0] || '.webp';
  for (const g of GESTURES) want.add(here(`img/${g}${pic}`));
  await Promise.all([...want].map(async u => { if (!await site.match(u)) await site.put(u, await get(u)); }));
  await letters(site, all, want).catch(() => {});                                   // without them the device's own letters are used
  await Promise.all(PAGES.map((p, i) => site.put(here(p), pages[i])));
  for (const k of await site.keys()) if (!want.has(k.url) && !PAGES.some(p => here(p) === k.url)) await site.delete(k);
})().finally(() => busy = null);
async function letters(site, all, want) {
  const u = all.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)?.[0]; if (!u) return;
  const old = await site.match(u), css = old || await get(u), files = [...(await css.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
  want.add(u); files.forEach(f => want.add(f));
  await Promise.all(files.map(async f => { if (!await site.match(f)) await site.put(f, await get(f)); }));
  if (!old) await site.put(u, css);
}

addEventListener('install', e => { skipWaiting(); e.waitUntil(save()); });
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kathak-') && ![SITE, SEEN, AUDIO].includes(k)) await caches.delete(k);
  await clients.claim();
})()));

// app.js asks for the recordings and the clips' still pictures once the site is installed as an app
addEventListener('message', e => { if (e.data === 'keep') e.waitUntil(keep(e.ports[0])); });
async function keep(port) {
  if (busy) await busy.catch(() => {});
  const site = await caches.open(SITE), read = async f => { const r = await site.match(here(f), {ignoreSearch:true}); return r ? r.text() : ''; };
  const list = await read('padhants.js'), voices = [...new Set([list.match(/VOICES = \[\s*\{[^}]*?music:'([^']+)'/)?.[1], 'padhants/<id>.mp3'])].filter(Boolean);      // the voice heard by default, and the reciter
  const takes = [...list.matchAll(/\{id:'([\w-]+)'(?:[^}\n]*?take:(\d+))?/g)], audio = voices.flatMap(v => takes.map(m => v.replace('<id>', m[1]) + (m[2] ? '?v=' + m[2] : ''))), stills = [...(await read('clips.js')).matchAll(/^'([\w-]+)':/gm)].map(m => `clips/${m[1]}.jpg`);
  let saved = 0;
  for (const [name, files] of [[AUDIO, audio], [SEEN, stills]]) {
    const c = await caches.open(name);
    for (const u of files.map(here)) try { if (!await c.match(u)) { const r = await get(u); await c.delete(u, {ignoreSearch:true}); await c.put(u, r); } if (name === AUDIO) saved++; } catch { /* tried again the next time the app opens */ }
  }
  port?.postMessage({saved, of:audio.length});
}

addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), scope = new URL(registration.scope); if (q.method !== 'GET' || q.headers.has('range')) return;
  if (u.origin === scope.origin) {
    if (!u.pathname.startsWith(scope.pathname)) return;
    const f = u.pathname.slice(scope.pathname.length); if (/^api\//.test(f)) return;
    if (q.mode === 'navigate') { const p = f === '' || /^index(\.html)?$/.test(f) ? './' : PAGES.includes(f + '.html') ? f + '.html' : f; if (PAGES.includes(p)) e.respondWith(page(e, p)); }
    else if (/^((theme|plain|top)\.css|(bar|me)\.js)$/.test(f)) e.respondWith(theme(e, f));
    else if (/^padhants\/.+\.mp3$/.test(f)) e.respondWith(once(AUDIO, q));
    else if (/^clips\/.+\.jpg$/.test(f)) e.respondWith(once(SEEN, q));
    else if (!/\.mp4$/.test(f)) e.respondWith(file(q));
  } else if (u.host === 'upload.wikimedia.org') e.respondWith(once(SEEN, q).catch(() => fetch(q)));
  else if (/^(cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com)$/.test(u.host)) e.respondWith(file(q));
});

// a page: today's from the internet; the saved one when there is none, or when it takes over 4 seconds
async function page(e, p) {
  const site = await caches.open(SITE), old = await site.match(here(p));
  const net = get(here(p), {cache:'no-cache'}).then(r => {
    const copy = r.clone(); e.waitUntil((async () => { if (!old || await copy.text() !== await old.clone().text()) await save(); })().catch(() => {}));
    return r;
  });
  if (!old) return net;
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.catch(() => old.clone()), new Promise(ok => setTimeout(ok, 4000, null)).then(() => old.clone())]);
}
// the colours, the bar and its menu: today's from the internet, so that one changed line in theme.css or bar.js shows at once; the saved ones when there is none
async function theme(e, f) {
  const site = await caches.open(SITE), u = here(f), old = await site.match(u);
  const net = get(u, {cache:'no-cache'}).then(r => { const copy = r.clone(); e.waitUntil(site.put(u, copy).catch(() => {})); return r; });
  if (!old) return net;
  e.waitUntil(net.catch(() => {}));
  return Promise.race([net.catch(() => old.clone()), new Promise(ok => setTimeout(ok, 3000)).then(() => old.clone())]);
}
// a script, picture or letter shape: the saved one, else the internet, else the same file under another ?v= number
async function file(q) {
  const site = await caches.open(SITE), hit = await site.match(q.url); if (hit) return hit;
  try { return await fetch(q); } catch (x) { const near = await site.match(q.url, {ignoreSearch:true}); if (near) return near; throw x; }
}
// something that never changes: fetched once, then kept
async function once(name, q) {
  const c = await caches.open(name), hit = await c.match(q.url); if (hit) return hit;
  const r = await get(q.url), copy = r.clone(); c.delete(q.url, {ignoreSearch:true}).then(() => c.put(q.url, copy)).catch(() => {}); return r;     // an earlier take of a recording goes
}
