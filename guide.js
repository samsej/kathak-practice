// The guide for the super admin, #guide--<section>: how the site is kept running. The text stands in the table 'guide' of the account's
// database (tools/guide.sql), which hands it to a super admin only; nothing of it is in this public file. index.html fetches this file only then.
// A section is plain text with a few signs: ### heading, - and 1. lists, | tables |, ``` code to copy ```, **bold**, `code`, [words](https://...).
window.Guide = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const CSS = `#gd{padding-block:24px 60px}#gd h1{margin:0 0 10px}#gd>select{display:none}#gd>p{max-width:75ch}#gd nav{display:flex;flex-wrap:wrap;gap:7px;margin:16px 0 22px}#gd nav a{min-height:44px;display:flex;align-items:center;padding:0 16px;border:1.5px solid var(--edge);border-radius:22px;background:var(--card);color:var(--ink);font-weight:700;text-decoration:none}#gd nav [aria-current]{background:var(--deep);border-color:var(--deep);color:var(--on)}
#gd .now{display:flex;flex-wrap:wrap;gap:4px 26px;background:var(--panel);border-radius:14px;padding:12px 18px;margin:0}#gd .now div{display:flex;gap:7px;align-items:baseline}#gd .now dt{color:var(--soft);font-size:15.5px}#gd .now dd{margin:0;font-weight:700}
#gd article{max-width:900px;background:var(--card);border:1px solid var(--edge);border-radius:18px;padding:24px 28px;margin:0 0 18px;overflow-wrap:anywhere}#gd h2{font-size:28px;margin:0 0 12px;color:var(--title)}#gd h3{font:700 19px/1.3 Mukta,sans-serif;margin:24px 0 6px;color:var(--ink)}#gd article p{margin:0 0 12px}#gd article :is(ul,ol){margin:0 0 14px;padding-left:24px}#gd article li{margin:0 0 5px}
#gd .wide{overflow-x:auto;margin:0 0 16px}#gd table{border-collapse:collapse;width:100%}#gd :is(th,td){text-align:left;vertical-align:top;padding:8px 12px;border-bottom:1px solid var(--line);min-width:110px}#gd th{font-size:15px;color:var(--soft);font-weight:500}
#gd code{font:15px/1.45 ui-monospace,Menlo,Consolas,monospace;background:var(--panel);border-radius:5px;padding:1px 5px}#gd .code{position:relative;margin:0 0 16px}#gd pre{margin:0;max-height:300px;overflow:auto;background:var(--panel);border-radius:12px;padding:14px 16px;white-space:pre-wrap}#gd pre code{padding:0;background:none}#gd .code button{min-height:44px;padding:4px 18px;margin:0 0 6px}
#gd .o{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#gd textarea,#gd input{font:16px/1.5 ui-monospace,Menlo,monospace;width:100%;padding:10px 14px;border:1.5px solid var(--edge);border-radius:10px;background:var(--card);color:var(--ink)}#gd textarea{min-height:60vh}#gd .err:empty{display:none}#gd .err{background:var(--no);color:var(--on);border-radius:12px;padding:10px 14px}
@media(max-width:699px){#gd nav{display:none}#gd>select{display:block;width:100%;min-height:48px;margin:16px 0;padding:0 14px;font:700 17px Mukta,sans-serif;color:var(--ink);background:var(--card);border:1.5px solid var(--edge);border-radius:12px}#gd article{padding:18px 16px}}@media print{#top,#mymenu,footer,#gd nav,#gd>select,#gd .o,#gd .now,#gd .code button{display:none!important}#gd pre{max-height:none}#gd article{border:0;padding:0;max-width:none}body{background:#fff}}`;
  const inline = t => esc(t).replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+|#[\w-]+)\)/g, (_, w, u) => `<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener noreferrer"'}>${w}</a>`);
  function html(text) {
    const out = [], l = String(text).replace(/\r/g, '').split('\n'); let i = 0;
    const list = (re, tag) => { const it = [], from = parseInt(l[i]); while (i < l.length && re.test(l[i])) it.push(l[i++].replace(re, '')); out.push(`<${tag}${from > 1 ? ` start="${from}"` : ''}>${it.map(x => `<li>${inline(x)}</li>`).join('')}</${tag}>`); };
    while (i < l.length) {
      const x = l[i];
      if (/^```/.test(x)) { const c = []; i++; while (i < l.length && !/^```/.test(l[i])) c.push(l[i++]); i++; out.push(`<div class="code"><button data-do="copy">Copy</button><pre tabindex="0"><code>${esc(c.join('\n'))}</code></pre></div>`); }
      else if (/^### /.test(x)) { out.push(`<h3>${inline(x.slice(4))}</h3>`); i++; }
      else if (/^- /.test(x)) list(/^- /, 'ul'); else if (/^\d+\. /.test(x)) list(/^\d+\. /, 'ol');
      else if (/^\|/.test(x)) { const r = []; while (i < l.length && /^\|/.test(l[i])) r.push(l[i++].replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim())); const b = r.filter(c => !c.every(y => /^:?-+:?$/.test(y))); out.push(`<div class="wide"><table>${b.map((c, n) => `<tr>${c.map(y => n ? `<td>${inline(y)}</td>` : `<th>${inline(y)}</th>`).join('')}</tr>`).join('')}</table></div>`); }
      else if (!x.trim()) i++;
      else { const p = []; while (i < l.length && l[i].trim() && !/^(```|### |- |\d+\. |\|)/.test(l[i])) p.push(l[i++]); out.push(`<p>${p.map(inline).join('<br>')}</p>`); }
    }
    return out.join('');
  }

  let box, c, rows = [], live = 0, edit = '';
  const day = t => t ? new Date(t).toLocaleDateString(undefined, {day:'numeric', month:'short', year:'numeric'}) : 'none';
  async function page(app) {
    box = app; const me = ++live, at = location.hash.slice(1).split('--')[1];
    if (!document.querySelector('#gdcss')) { const s = document.createElement('style'); s.id = 'gdcss'; s.textContent = CSS; document.head.append(s); }
    const plain = t => { app.innerHTML = `<section id="gd" class="band"><h1>Site guide</h1><p>${t}</p></section>`; }; app.onclick = click; app.onsubmit = null; app.onchange = e => { if (e.target.matches('#gd>select')) location.hash = 'guide--' + e.target.value; };
    if (!Cloud.who()) return plain('This page needs a login. <a href="account.html">Sign in</a>.');
    try { c = await Cloud.client(); if (!rows.length) rows = Cloud.need(await c.from('guide').select('id,n,title,body,mine,at').order('n').order('id')); if (me !== live) return; if (!rows.length) return plain('This page is only for the super admin of the site.'); }
    catch (e) { console.warn(e); return me === live && plain(/fetch|network|load failed/i.test(e.message || '') ? 'The guide could not be reached. Check the internet and reload. A copy is in the folder docs on your computer.' : 'This page is only for the super admin of the site.'); }
    const r = rows.find(x => x.id === at) || rows[0];
    if (!Cloud.owner()) Cloud.content(true).catch(() => {});                       // puts the row into the menu at once
    app.innerHTML = `<section id="gd" class="band"><h1>Site guide</h1><p>How this site is kept running. Only the super admin can open it. No password or secret key stands here, and none should be written here.</p><dl class="now" hidden></dl><nav aria-label="Sections">${rows.map(x => `<a href="#guide--${x.id}"${x === r ? ' aria-current="page"' : ''}>${esc(x.title)}</a>`).join('')}</nav><select aria-label="Section">${rows.map(x => `<option value="${x.id}"${x === r ? ' selected' : ''}>${esc(x.title)}</option>`).join('')}</select>
      <article data-id="${r.id}">${edit === r.id ? `<label>Title<input id="gt" maxlength="120" value="${esc(r.title)}"></label><label style="display:block;margin-top:12px">Text<textarea id="gb" maxlength="60000">${esc(r.body)}</textarea></label><p>### heading, - list, 1. steps, | table |, **bold**, [words](https://address), and three back ticks around text to copy.</p><p class="err" role="alert"></p><div class="o"><button class="go" data-do="save">Save</button><button data-do="stop">Cancel</button></div>`
      : `<h2>${esc(r.title)}</h2>${html(r.body)}<div class="o"><button data-do="edit">Change this section</button><button data-do="print">Print the whole guide or save as PDF</button></div>${r.mine ? `<p style="margin-top:12px"><small>Changed by you on ${day(r.at)}</small></p>` : ''}`}</article></section>`;
    scrollTo({top:0, behavior:'instant'});
    c.rpc('site_health').then(x => { const h = x.data, d = box.querySelector('.now'); if (!h || !d || me !== live) return; d.innerHTML = [['Accounts', h.accounts + (h.demo ? `, ${h.demo} of them demo` : '')], ['Newest', day(h.newest)], ['Admins', h.admins], ['Classes', h.classes], ['Students in classes', h.students], ['Log entries', h.entries], ['Last practice saved', day(h.practice)], ['Database', `${h.mb} of 500 MB`]].map(([n, v]) => `<div><dt>${n}</dt><dd>${esc(v)}</dd></div>`).join(''); d.hidden = false; }, () => {});
  }
  async function click(e) {
    const b = e.target.closest('#gd [data-do]'); if (!b) return; const k = b.dataset.do;
    if (k === 'copy') { const t = b.parentNode.querySelector('code').textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(b.parentNode.querySelector('code')); b.textContent = 'Marked: copy it now'; } setTimeout(() => b.textContent = 'Copy', 3000); }
    if (k === 'edit' || k === 'stop') { edit = k === 'edit' ? b.closest('article').dataset.id : ''; page(box); }
    if (k === 'print') { box.querySelector('article').innerHTML = rows.map(r => `<h2 style="margin-top:30px">${esc(r.title)}</h2>${html(r.body)}`).join(''); print(); page(box); }
    if (k === 'save') { b.disabled = true; const id = b.closest('article').dataset.id, title = box.querySelector('#gt').value.trim(), body = box.querySelector('#gb').value; const r = await c.from('guide').update({title, body}).eq('id', id).select('id').then(x => x, x => ({error:x})); if (r.error || !r.data?.length) { b.disabled = false; box.querySelector('.err').textContent = 'Not saved. Check the internet, or sign in again. Your text is still here.'; return; } edit = ''; rows = []; page(box); }
  }
  return {page};
})();
