// The forms of account.html. The copying of the log is in cloud.js; the rules are in the database (tools/accounts.sql).
(async () => {
const $ = s => document.querySelector(s), parts = ['wait', 'off', 'out', 'mail', 'lost', 'link', 'fresh', 'in'];
const show = k => { for (const p of parts) $('#' + p).hidden = p !== k; box($('#' + k)); };
const say = (at, t = '', bad = false) => { const p = at.classList.contains('say') ? at : at.querySelector('.say'); p.textContent = t; p.hidden = !t; p.classList.toggle('bad', bad); };
const here = location.origin + location.pathname;
if (!Cloud.on) return show('off');

// what went wrong, in plain words
const WHY = {
  invalid_credentials:'The email or the password is not right.', email_not_confirmed:'This email is not confirmed yet. Open the link we sent you, or ask for a new one below.',
  weak_password:'Please choose a stronger password: at least 8 characters, and not one that is easy to guess.', same_password:'That is already your password. Choose another one.',
  user_already_exists:'There is already an account with this email. Sign in instead.', email_exists:'There is already an account with this email. Sign in instead.',
  email_address_invalid:'This email address does not look right.', email_address_not_authorized:'We cannot send email to this address yet. New accounts open soon.',
  over_email_send_rate_limit:'Too many emails were sent just now. Please try again in an hour.', over_request_rate_limit:'Too many tries. Please wait a few minutes.',
  captcha_failed:'The check that you are a person did not go through. Please try again.', otp_expired:'This link has been used already or is too old. Ask for a new one.', signup_disabled:'New accounts are closed at the moment.',
  session_not_found:'You have been signed out. Please sign in again.', reauthentication_needed:'Please sign out, sign in again, and then change the password.'};
const why = e => WHY[e?.code] || (/fetch|network|offline|load failed/i.test(e?.message || '') || !navigator.onLine ? 'The account service cannot be reached. Check the internet and try again.' : 'That did not work. Please try again in a moment.');

// the captcha: made only if a key is set in cloud.js. Cloudflare shows it only to visitors it is not sure about
let caps = null, cap = null;
async function box(section) {
  const at = section.querySelector('form:not([hidden]) [data-cap], :scope > [data-cap]'); if (!Cloud.CAPTCHA || !at) return;
  try { await (caps ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.onload = ok; s.onerror = () => { caps = null; s.remove(); no(); }; document.head.append(s); })); } catch { return; }
  if (cap?.at === at) return turnstile.reset(cap.id);
  if (cap) turnstile.remove(cap.id); cap = {at, token:null, wait:[]}; const me = cap;
  const give = t => { me.token = t; me.wait.splice(0).forEach(f => f(t)); };
  me.id = turnstile.render(at, {sitekey:Cloud.CAPTCHA, appearance:'interaction-only', callback:give, 'expired-callback':() => me.token = null, 'before-interactive-callback':() => me.ask = true, 'after-interactive-callback':() => me.ask = false, 'error-callback':() => { give(null); return true; }});
}
const token = async () => { if (!Cloud.CAPTCHA || !cap) return; const me = cap, t = me.token || await new Promise(ok => { me.wait.push(ok); setTimeout(ok, 30000, null); }); me.token = null; return t || undefined; };
const tick = at => cap && cap.ask && !cap.token && at.contains(cap.at) && 'Please tick the box “Verify you are human” first.';
const fresh = () => { if (cap) try { turnstile.reset(cap.id); } catch {} };

let c; const auth = async f => { try { c ||= await Cloud.client(); const r = await f(c.auth); if (r.error) throw r.error; return {data:r.data}; } catch (e) { return {bad:e}; } };
// a form that sends once at a time and says what went wrong
function form(id, f) {
  const el = $(id); el.onsubmit = async e => {
    e.preventDefault(); const b = el.querySelector('button.go, .row button'); if (b.disabled) return; const t = tick(el); if (t) return say(el, t, true); b.disabled = true; say(el);
    try { const bad = await f(el); if (bad) say(el, typeof bad === 'string' ? bad : why(bad), true); } finally { b.disabled = false; fresh(); }
  };
}
document.querySelectorAll('[data-show]').forEach(b => b.onclick = () => { const i = b.previousElementSibling, on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', on); });

// --- signed out ---
const tab = up => { $('#fin').hidden = up; $('#fup').hidden = !up; $('#tin').setAttribute('aria-pressed', !up); $('#tup').setAttribute('aria-pressed', up); say($('#fin')); say($('#fup')); show('out'); };
$('#tin').onclick = () => tab(false); $('#tup').onclick = () => tab(true); $('#back').onclick = $('#lback').onclick = () => tab(false);
let sent = null;
function mailed(kind, email) {
  sent = {kind, email}; say($('#mail'));
  $('#mt').textContent = kind === 'signup' ? `If ${email} is new here, a letter is on its way with a link that opens your account. If you already have an account, sign in instead.` : `If ${email} has an account, a letter is on its way with a link to choose a new password.`;
  $('#mt').append(' It can take a few minutes. Look in the spam folder too.'); show('mail');
}
form('#fin', async () => {
  const email = $('#ie').value.trim(), t = await token(), r = await auth(a => a.signInWithPassword({email, password:$('#ip').value, options:{captchaToken:t}}));
  if (r.bad?.code === 'email_not_confirmed') { mailed('signup', email); return; }
  if (r.bad) return r.bad; $('#ip').value = ''; await home(r.data.user);
});
form('#fup', async () => {
  const email = $('#ue').value.trim(), first_name = $('#uf').value.trim(), last_name = $('#ul').value.trim(); if (!first_name || !last_name) return 'Please fill in both names.';
  const t = await token(), r = await auth(a => a.signUp({email, password:$('#up').value, options:{captchaToken:t, emailRedirectTo:here, data:{first_name, last_name, adult:$('#ua').checked}}}));
  if (r.bad) return r.bad; $('#up').value = ''; if (r.data.session) await home(r.data.user); else mailed('signup', email);
});
$('#forgot').onclick = () => { $('#le').value = $('#ie').value; show('lost'); };
const lost = async email => { const t = await token(); return (await auth(a => a.resetPasswordForEmail(email, {redirectTo:here, captchaToken:t}))).bad; };
form('#flost', async () => { const email = $('#le').value.trim(), bad = await lost(email); if (bad) return bad; mailed('recovery', email); });
$('#again').onclick = async e => {
  const t = tick($('#mail')); if (t) return say($('#mail'), t, true);
  e.target.disabled = true; const bad = sent.kind === 'recovery' ? await lost(sent.email) : (await auth(async a => a.resend({type:'signup', email:sent.email, options:{emailRedirectTo:here, captchaToken:await token()}}))).bad;
  say($('#mail'), bad ? why(bad) : 'Sent again.', !!bad); fresh(); setTimeout(() => e.target.disabled = false, bad ? 0 : 30000);
};

// --- a new password ---
let pass = null;
const newPass = user => { $('#fe').value = user?.email || ''; pass = user; show('fresh'); };
form('#ffresh', async () => { const r = await auth(a => a.updateUser({password:$('#fp').value})); if (r.bad) return r.bad; $('#fp').value = ''; await home(r.data.user); say($('#outsay'), 'Your new password is saved.'); });

// --- signed in ---
async function home(user) {
  Cloud.enter(user, user.user_metadata?.first_name || '');
  const name = f => { $('#hi').textContent = f ? `Namaste, ${f}` : 'Your account'; };
  name(user.user_metadata?.first_name); $('#nf').value = user.user_metadata?.first_name || ''; $('#nl').value = user.user_metadata?.last_name || ''; $('#em').textContent = `Email: ${user.email}`;
  const b = Cloud.before(), old = [b.log && `${b.log} ${b.log === 1 ? 'entry' : 'entries'} of practice history`, b.read && `${b.read} chapters and quizzes done`].filter(Boolean);
  $('#old').hidden = !old.length; $('#ot').textContent = `This browser already holds ${old.join(' and ')} from before you signed in. If they are yours, add them.`;
  show('in'); status(); await Cloud.sync();
  const r = await c.from('profiles').select('first_name,last_name').single(); if (r.data) { name(r.data.first_name); $('#nf').value = r.data.first_name; $('#nl').value = r.data.last_name; }
}
$('#oy').onclick = () => { Cloud.bring(); $('#old').hidden = true; Cloud.sync(); };
$('#on').onclick = () => $('#old').hidden = true;
const status = () => { const n = Cloud.waiting(), more = n ? ` ${n} new ${n === 1 ? 'entry waits' : 'entries wait'} on this device.` : '';
  $('#sync').textContent = {idle:'', busy:'Saving your log…', ok:'Your log is saved to your account.', offline:'You are offline. Your log will be saved when you are back.' + more, error:'Your log could not be saved just now. It is safe on this device, and we will try again.' + more}[Cloud.state]; };
addEventListener('kathak-cloud', status);
form('#fname', async el => {
  const first_name = $('#nf').value.trim(), last_name = $('#nl').value.trim(); if (!first_name || !last_name) return 'Please fill in both names.';
  const me = Cloud.who(), r = await c.from('profiles').update({first_name, last_name}).eq('id', me.id).select('id'); if (r.error || !r.data.length) return r.error || {};
  Cloud.enter(me, first_name); $('#hi').textContent = `Namaste, ${first_name}`; say(el, 'Saved.');
});
$('#chg').onclick = async () => { const r = await auth(a => a.getSession()); if (r.data?.session) newPass(r.data.session.user); else say($('#outsay'), why(r.bad), true); };
let sure = false;
async function bye(scope) {
  say($('#outsay')); await Cloud.sync(); const n = Cloud.waiting();
  if (n && !sure) { sure = true; return say($('#outsay'), `${n} new ${n === 1 ? 'entry is' : 'entries are'} not saved to your account yet. ${n === 1 ? 'It stays' : 'They stay'} on this device and will be saved when you sign in here again. Press again to sign out.`, true); }
  sure = false; const me = Cloud.who(), r = await auth(a => a.signOut({scope}));
  if (r.bad && scope === 'global') return say($('#outsay'), why(r.bad), true);
  localStorage.removeItem('kathak-login'); if (Cloud.who()) Cloud.leave(me);
  location.replace(here);
}
$('#so').onclick = () => bye('local'); $('#sa').onclick = () => bye('global');
let kill = false; const keep = () => { kill = false; $('#del').textContent = 'Delete my account'; $('#delno').hidden = true; say($('#delsay')); };
$('#delno').onclick = keep;
$('#del').onclick = async e => {
  if (!kill) { kill = true; e.target.textContent = 'Yes, delete everything'; $('#delno').hidden = false; return say($('#delsay'), 'Are you sure? Your name, email, history and scores will be gone for good.', true); }
  e.target.disabled = true; const r = await c.rpc('delete_account').then(r => r, x => ({error:x})); e.target.disabled = false; if (r.error) return say($('#delsay'), why(r.error), true);
  const me = Cloud.who(); localStorage.removeItem('kathak-login'); Cloud.leave(me, true); await c.auth.signOut({scope:'local'}).catch(() => {});
  show('out'); tab(false); say($('#fin'), 'Your account is deleted.');
};

// --- how the page opens: a link from an email, someone signed in, or neither ---
const h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search), tidy = () => history.replaceState(null, '', location.pathname);
if (h.get('error_code') || q.get('error_code')) { const code = h.get('error_code') || q.get('error_code'); tidy(); tab(false); return say($('#fin'), WHY[code] || 'That link did not work. Ask for a new one.', true); }
if (q.get('token_hash')) {                                    // our own letters: nothing happens until the button is pressed, since some mail programs open every link
  const type = q.get('type') === 'recovery' ? 'recovery' : q.get('type') === 'email_change' ? 'email_change' : 'email', token_hash = q.get('token_hash'); tidy();
  $('#lh').textContent = type === 'recovery' ? 'Choose a new password' : 'Confirm your email'; $('#lp').textContent = type === 'recovery' ? 'Press the button to go on.' : 'One press, and your account is ready.'; $('#lgo').textContent = type === 'recovery' ? 'Go on' : 'Confirm'; show('link');
  $('#lgo').onclick = async e => { e.target.disabled = true; const r = await auth(a => a.verifyOtp({type, token_hash})); e.target.disabled = false; if (r.bad) return say($('#link'), why(r.bad), true); if (type === 'recovery') newPass(r.data.user); else home(r.data.user); };
  return;
}
const recovery = h.get('type') === 'recovery';
if (!Cloud.who() && !h.get('access_token') && !localStorage.getItem('kathak-login')) return tab(q.has('new') || location.hash === '#new');
const r = await auth(a => a.getSession()); if (h.get('access_token')) tidy();
if (r.data?.session) { if (recovery) newPass(r.data.session.user); else await home(r.data.session.user); }
else { tab(false); if (r.bad) say($('#fin'), why(r.bad), true); }
})();
