// Cloudflare Pages runs this at /api/notify. It tells families and teachers by mail that something waits on the site (forms.js). The page
// says only what it is about; the database decides whether this person may ask for it, to whom it goes and how often (mail_out in
// tools/forms.sql). It works once RESEND_API_KEY and MAIL_KEY are set as secrets of the Pages project; until then it answers 'off'.
// The letters name the class and the form, and nothing personal beyond the student's name. No secret stands in this file.
const BASE = 'https://zhjcthxzotyzanqownid.supabase.co', KEY = 'sb_publishable_kt58c7OOs7Y_8ORIIJ3zFg_V93BIOP5', SITE = 'https://kathak.samsej.com/', FROM = 'no-reply@updates.samsej.com';
const say = (o, status = 200) => new Response(JSON.stringify(o), {status, headers:{'content-type':'application/json', 'cache-control':'no-store'}});
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), line = t => String(t ?? '').replace(/[\r\n]+/g, ' ').slice(0, 140);
// what each letter says: [subject, text, where the button leads, the button]
export const letter = (what, m) => { const family = SITE + '#family', forms = `${SITE}#class--${m.id}--forms`; return {
  paper:() => [`${m.class}: ${m.title}`, `${m.class} asks you to ${m.kind === 'notice' ? 'read' : m.kind === 'exam' ? 'fill in' : 'read and sign'} “${m.title}”${m.due ? ` by ${new Date(m.due + 'T12:00Z').toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'})}` : ''}.`, family, 'Open it'],
  answer:() => [`${m.class}: an answer about ${m.title}`, `The guru has answered ${m.student}’s question about performing at “${m.title}”.`, family, 'See the answer'],
  in:() => [`${m.class}: ${m.student}’s registration`, m.ok ? `${m.student} now has a place in ${m.class}.` : `There is an answer to ${m.student}’s registration.`, family, 'Open it'],
  reg:() => [`${m.class}: ${m.student} has registered`, `A new registration for ${m.class} waits for you: ${m.student}.`, forms, 'Look at it'],
  ask:() => [`${m.class}: ${m.student} asks to perform`, `${m.student} asks for your permission to perform at “${m.title}”.`, forms, 'Answer'],
}[what]?.(); };
export async function onRequestPost({request, env}) {
  if (!env.RESEND_API_KEY || !env.MAIL_KEY) return say({error:'off'}, 503);
  const auth = request.headers.get('authorization') || '', {what, id} = await request.json().catch(() => ({}));
  if (!/^Bearer \S+$/.test(auth) || !/^(paper|answer|ask|in|reg)$/.test(what || '') || !/^[0-9a-f-]{36}$/.test(id || '')) return say({error:'unknown'}, 400);
  const r = await fetch(BASE + '/rest/v1/rpc/mail_out', {method:'POST', headers:{authorization:auth, apikey:KEY, 'content-type':'application/json'}, body:JSON.stringify({key:env.MAIL_KEY, what, ref:id})}), m = await r.json().catch(() => ({}));
  if (!r.ok) return say({error:m.message === 'mail is off' ? 'off' : m.message || 'failed'}, 403);
  if (!m.to?.length) return say({sent:0});
  const [subject, text, link, button] = letter(what, m), foot = 'You get this because you have a login on Nritya practice. To stop these mails, open Forms there and take away the tick at the bottom.';
  const html = `<div style="font:17px/1.5 sans-serif;max-width:520px"><p>Namaste,</p><p>${esc(text)}</p><p><a href="${esc(link)}" style="display:inline-block;background:#7a1f3d;color:#fff;padding:12px 22px;border-radius:12px;text-decoration:none">${button}</a></p><p style="color:#666;font-size:14px">${foot}</p></div>`;
  // one letter for each person, so that nobody sees another address
  const sent = await fetch('https://api.resend.com/emails/batch', {method:'POST', headers:{authorization:'Bearer ' + env.RESEND_API_KEY, 'content-type':'application/json'}, body:JSON.stringify(m.to.map(to => ({from:`Nritya practice <${FROM}>`, to:[to], subject:line(subject), text:`Namaste,\n\n${text}\n${link}\n\n${foot}`, html})))});
  return sent.ok ? say({sent:m.to.length}) : say({error:'failed'}, 502);
}
