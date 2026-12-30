// What the owner of the site has hidden on the page Sangrah: single padhants, scenes and YouTube videos. Loaded after the lists it takes
// them out of, so that every page, the search and the class simply never see them. The names come from /api/hidden (functions/api/hidden.js),
// are kept on the device and asked for again after ten minutes. The files themselves stay where they are.
window.Hidden = (() => {
  const KEY = 'kathak-hidden', read = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(x?.l) ? x : {l:[], t:0}; } catch { return {l:[], t:0}; } };
  let now = read(), gone = [], clips = {};
  const has = k => now.l.includes(k), lists = () => [...Object.values(window.PADHANTS || {}).map(a => [a, x => 'padhant:' + x.id]), ...[...new Set((window.LIBRARY || []).flatMap(s => s.chapters.map(c => c.videos)))].filter(Array.isArray).map(a => [a, x => 'yt:' + x[0]])];
  // puts back what was taken out before, then takes out what is hidden now
  function apply() {
    for (const [a, i, x] of gone.reverse()) a.splice(i, 0, x); gone = []; if (window.CLIPS) Object.assign(CLIPS, clips); clips = {};
    if (!now.l.length) return; for (const [a, key] of lists()) for (let i = a.length; i--;) if (has(key(a[i]))) gone.push([a, i, a.splice(i, 1)[0]]);
    for (const k in window.CLIPS || {}) if (has('clip:' + k)) { clips[k] = CLIPS[k]; delete CLIPS[k]; }
  }
  function set(l, t = Date.now()) {
    const same = l.length === now.l.length && l.every(has); now = {l, t}; try { localStorage.setItem(KEY, JSON.stringify(now)); } catch {} if (same) return; apply();
    for (const k of l) { const [sort, id] = k.split(/:(.*)/); if (sort === 'yt') document.querySelectorAll(`#watch [data-v="${CSS.escape(id)}"]`).forEach(b => b.closest('.vid')?.remove()); if (sort === 'clip') document.querySelectorAll(`#watch video[src="clips/${CSS.escape(id)}.mp4"]`).forEach(v => v.closest('figure')?.remove()); }
    dispatchEvent(new Event('kathak-hidden'));
  }
  apply();
  if (Date.now() - now.t > 6e5) fetch('api/hidden').then(r => r.ok ? r.json() : null).then(l => { if (Array.isArray(l)) set(l.filter(k => typeof k === 'string')); }).catch(() => {});
  return {has, apply, set};
})();
