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
  captcha_failed:'The check that you are a person was not accepted. If a box “Verify you are human” shows now, tick it, then press again.', captcha_tick:'Please tick the box “Verify you are human”, then press again.',
  captcha_none:'The check that you are a person did not finish. If a box shows now, tick it, then press again.', captcha_blocked:'The check that you are a person could not load. An ad blocker, a privacy extension or a VPN may be stopping challenges.cloudflare.com. Switch it off for this page and reload.', otp_expired:'This link has been used already or is too old. Ask for a new one.', signup_disabled:'New accounts are closed at the moment.',
  session_not_found:'You have been signed out. Please sign in again.', reauthentication_needed:'Please sign out, sign in again, and then change the password.'};
const why = e => WHY[e?.code] && WHY[e.code] + (e.more ? ` (Code ${e.more})` : '') || (/fetch|network|offline|load failed/i.test(e?.message || '') || !navigator.onLine ? 'The account service cannot be reached. Check the internet and try again.' : 'That did not work. Please try again in a moment.');

// the captcha: made only if a key is set in cloud.js. Cloudflare shows it only to visitors it is not sure about;
// when the quiet way gives nothing within 12 seconds, or Supabase refuses, the box is shown to everybody
let caps = null, cap = null, ready = null, seen = false;
const load = () => caps ||= new Promise((ok, no) => { const s = document.createElement('script'), t = setTimeout(() => s.onerror(), 15000); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.onload = () => { clearTimeout(t); window.turnstile ? ok() : s.onerror(); }; s.onerror = () => { clearTimeout(t); caps = null; s.remove(); no({code:'captcha_blocked'}); }; document.head.append(s); });
function box(section) { ready = put(section); ready.catch(() => {}); return ready; }
async function put(section) {
  const at = section.querySelector('form:not([hidden]) [data-cap], :scope > [data-cap]'); if (!Cloud.CAPTCHA || !at) return;
  await load(); if (section.hidden || at.closest('form[hidden]')) return;
  if (cap?.at === at && cap.seen === seen) { cap.token = null; return turnstile.reset(cap.id); }
  if (cap) turnstile.remove(cap.id); at.replaceChildren(); const me = cap = {at, seen, token:null, wait:[], bad:''};
  const give = t => { me.token = t; me.ask = false; me.wait.splice(0).forEach(f => f(t)); };
  me.id = turnstile.render(at, {sitekey:Cloud.CAPTCHA, appearance:seen ? 'always' : 'interaction-only', callback:give, 'expired-callback':() => me.token = null, 'before-interactive-callback':() => { me.ask = true; me.wait.splice(0).forEach(f => f(null)); }, 'error-callback':x => { me.bad = x || 'error'; console.warn('Turnstile', x); me.wait.splice(0).forEach(f => f(null)); return true; }});
}
async function token() {
  if (!Cloud.CAPTCHA) return; const now = () => box($('#' + parts.find(p => !$('#' + p).hidden)));
  await (ready || now()).catch(now); if (!cap) await now(); if (!cap) return;
  const me = cap, t = me.token || (me.ask ? null : await new Promise(ok => { me.wait.push(ok); setTimeout(ok, 12000, null); })); me.token = null; if (t) return t;
  if (me.ask) throw {code:'captcha_tick'}; throw {code:'captcha_none', more:me.bad};
}
// ready for the next press; after trouble with the captcha the box comes into view
const fresh = e => { if (!cap) return; if (e?.code === 'captcha_tick') return; if (/^captcha_(none|failed)$/.test(e?.code)) seen = true; if (e?.code === 'captcha_blocked') return; box(cap.at.closest('section')).catch(() => {}); };
const tick = at => cap && cap.ask && !cap.token && at.contains(cap.at) && WHY.captcha_tick;

let c; const auth = async f => { try { c ||= await Cloud.client(); const r = await f(c.auth); if (r.error) throw r.error; return {data:r.data}; } catch (e) { return {bad:e}; } };
// a form that sends once at a time and says what went wrong
function form(id, f) {
  const el = $(id); el.onsubmit = async e => {
    e.preventDefault(); const b = el.querySelector('button.go, .row button'); if (b.disabled) return; const t = tick(el); if (t) return say(el, t, true); b.disabled = true; say(el); let bad; const W = 'One moment…', slow = setTimeout(say, 1200, el, W);
    try { bad = await f(el); } catch (e) { bad = e; }
    clearTimeout(slow); if (el.querySelector('.say').textContent === W) say(el);
    if (bad) say(el, typeof bad === 'string' ? bad : why(bad), true); b.disabled = false; if (bad || !el.closest('section').hidden) fresh(bad);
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
  if (r.bad) return r.bad; $('#ip').value = ''; await home(r.data.user, true);
});
form('#fup', async () => {
  const email = $('#ue').value.trim(), first_name = $('#uf').value.trim(), last_name = $('#ul').value.trim(); if (!first_name || !last_name) return 'Please fill in both names.';
  const t = await token(), r = await auth(a => a.signUp({email, password:$('#up').value, options:{captchaToken:t, emailRedirectTo:here, data:{first_name, last_name, adult:$('#ua').checked, ...($('#fup [name=part]:checked').value && {guru:true}), ...(code() && {join:code()})}}}));
  if (r.bad) return r.bad; $('#up').value = ''; if (r.data.session) await home(r.data.user, true); else mailed('signup', email);
});
$('#forgot').onclick = () => { $('#le').value = $('#ie').value; show('lost'); };
const lost = async email => { const t = await token(); return (await auth(a => a.resetPasswordForEmail(email, {redirectTo:here, captchaToken:t}))).bad; };
form('#flost', async () => { const email = $('#le').value.trim(), bad = await lost(email); if (bad) return bad; mailed('recovery', email); });
$('#again').onclick = async e => {
  const t = tick($('#mail')); if (t) return say($('#mail'), t, true);
  e.target.disabled = true; let bad; try { bad = sent.kind === 'recovery' ? await lost(sent.email) : (await auth(async a => a.resend({type:'signup', email:sent.email, options:{emailRedirectTo:here, captchaToken:await token()}}))).bad; } catch (x) { bad = x; }
  say($('#mail'), bad ? why(bad) : 'Sent again.', !!bad); fresh(bad); setTimeout(() => e.target.disabled = false, bad ? 0 : 30000);
};

// --- a new password ---
let came = false;                                          // by the letter for a forgotten password, not from the account page
const newPass = (user, letter) => { $('#fe').value = user?.email || ''; came = !!letter; show('fresh'); };
form('#ffresh', async () => { const r = await auth(a => a.updateUser({password:$('#fp').value})); if (r.bad) return r.bad; $('#fp').value = ''; await home(r.data.user, came); say($('#outsay'), 'Your new password is saved.'); });

// --- signed in ---
// who has just signed in goes on to the class; the names stay here, under My account in the menu. '' when there is no class, or an invitation waits
async function onward(user) {
  let next = ''; try { const n = JSON.parse(localStorage.getItem('kathak-next')); if (n?.t > Date.now() - 1728e5 && /^\.\/#(register|parent)--[0-9a-f]{32}$/.test(n.at)) next = n.at; } catch {}
  if (next) { await Cloud.classes(true); return next; }      // the link of a class or for a parent comes first (forms.js)
  const k = code(user); if (/^[0-9a-f]{32}$/.test(k || '')) { c ||= await Cloud.client(); if (Cloud.need(await c.rpc('look_join', {k}))) return ''; localStorage.removeItem('kathak-join'); }      // a used link is no invitation any more
  sessionStorage.removeItem('kathak-as'); await Promise.all([Cloud.classes(true), Cloud.content(true).catch(() => {})]);      // content: whether this account runs the site
  if (Who.site()) return './#home'; const g = Cloud.group(); return g ? './#class--' + g.id : user.user_metadata?.guru ? './#class' : Cloud.news().children || Cloud.news().waiting ? './#family' : '';
}
async function home(user, fresh) {
  Cloud.enter(user, user.user_metadata?.first_name || '');
  if (fresh) { const to = await Promise.race([onward(user).catch(() => ''), new Promise(ok => setTimeout(ok, 8000, ''))]); if (to) return location.replace(to); }
  const name = f => { $('#hi').textContent = f ? `Namaste, ${f}` : 'Your account'; };
  name(user.user_metadata?.first_name); $('#nf').value = user.user_metadata?.first_name || ''; $('#nl').value = user.user_metadata?.last_name || ''; $('#em').textContent = `Email: ${user.email}`;
  const b = Cloud.before(), old = [b.log && `${b.log} ${b.log === 1 ? 'entry' : 'entries'} of practice history`, b.read && `${b.read} chapters and quizzes done`].filter(Boolean);
  $('#old').hidden = !old.length; $('#ot').textContent = `This browser already holds ${old.join(' and ')} from before you signed in. If they are yours, add them.`;
  // on to the taal or chapter that asked for the account (gate.js), for two days
  let to = null; try { to = JSON.parse(localStorage.getItem('kathak-next')); } catch {} const a = $('#goon a');
  $('#goon').hidden = !(to?.t > Date.now() - 1728e5 && /^(\.\/|taal\.html)#[\w-]+$/.test(to.at)); if (!$('#goon').hidden) { a.href = to.at; a.textContent = `Go on to ${to.name} →`; a.onclick = () => localStorage.removeItem('kathak-next'); }
  if ($('#goon').hidden && user.user_metadata?.guru && !Cloud.groups().length) { a.href = './#class'; a.textContent = 'Set up your class →'; $('#goon').hidden = false; }
  show('in'); status(); invited('#in', user); await Cloud.sync();
  const r = await c.from('profiles').select('first_name,last_name').single(); if (r.data) { name(r.data.first_name); $('#nf').value = r.data.first_name; $('#nl').value = r.data.last_name; }
}
$('#oy').onclick = () => { Cloud.bring(); $('#old').hidden = true; Cloud.sync(); };
$('#on').onclick = () => $('#old').hidden = true;
// --- the personal link into a class: account.html#join=... (class.js makes it, tools/class.sql checks it) ---
// kept in this browser until it is used, and with a new account, since the letter may be opened on another device
const code = user => { let j; try { j = JSON.parse(localStorage.getItem('kathak-join')); } catch {} return j?.t > Date.now() - 12096e5 ? j.code : user?.user_metadata?.join; };
const NOJOIN = {'you teach here':'You teach in this class, so this link is not for you. Send it to the student.', 'already here':'This account already has a place in the class. For another child, ask the teacher for a parent’s link: one parent’s login can hold several children.', 'link used':'This link has been used already. Ask the teacher for a new one.', 'you are a student here':'This account is a student of the class. A teacher needs another account.'};
async function invited(at, user) {
  const k = code(user), box = $(at + ' .invite'); box.hidden = true; if (!/^[0-9a-f]{32}$/.test(k || '')) return false;
  let j; try { c ||= await Cloud.client(); j = Cloud.need(await c.rpc('look_join', {k})); } catch { return false; }
  if (!j) { const had = localStorage.getItem('kathak-join'); localStorage.removeItem('kathak-join'); if (had) { box.textContent = NOJOIN['link used']; box.hidden = false; } return false; }
  const teacher = j.kind === 'teacher', first = document.createElement('h2'); first.textContent = teacher ? `Teach in ${j.class}` : `${j.name}’s place in ${j.class}`;
  box.innerHTML = teacher ? '<p>You will see the students, the register, the guidance and the report cards of this class.</p>' : '<p>When you join, the teachers of this class can see the practice in this account <b>from today on</b>: taals, scores with the mic, chapters and quizzes. Earlier practice and your email stay private, and other students see nothing. You can stop at any time.</p><p>For private lessons that the class should not see, use another account with another email.</p>';
  box.prepend(first); if (/^data:image\/(png|jpeg|webp);base64,/.test(j.logo)) { const i = new Image(); i.src = j.logo; i.alt = ''; box.prepend(i); }
  if (at === '#in') {
    box.insertAdjacentHTML('beforeend', '<p class="say" role="status" hidden></p><div class="row"><button class="go">Join the class</button><button class="text">Not with this account</button></div>'); const [yes, no] = box.querySelectorAll('button');
    yes.onclick = async () => { yes.disabled = true; try { const id = Cloud.need(await c.rpc('join_class', {k})); localStorage.removeItem('kathak-join'); await Cloud.classes(true).catch(() => {}); Cloud.choose(id); location.href = './#class--' + id; } catch (e) { yes.disabled = false; say(box, NOJOIN[e?.message] || why(e), true); } };
    no.onclick = () => { localStorage.setItem('kathak-join', JSON.stringify({code:'-', t:Date.now()})); box.hidden = true; };
  } else box.insertAdjacentHTML('beforeend', '<p><b>Create an account or sign in, and you can join.</b></p>');
  box.hidden = false; return true;
}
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
  e.target.disabled = true; const r = await Cloud.unfilmAll().then(() => c.rpc('delete_account')).then(r => r, x => ({error:x})); e.target.disabled = false; if (r.error) return say($('#delsay'), why(r.error), true);
  const me = Cloud.who(); localStorage.removeItem('kathak-login'); Cloud.leave(me, true); await c.auth.signOut({scope:'local'}).catch(() => {});
  show('out'); tab(false); say($('#fin'), 'Your account is deleted.');
};

// --- how the page opens: a link from an email, someone signed in, or neither ---
const h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search), tidy = () => history.replaceState(null, '', location.pathname);
if (h.get('error_code') || q.get('error_code')) { const code = h.get('error_code') || q.get('error_code'); tidy(); tab(false); return say($('#fin'), WHY[code] || 'That link did not work. Ask for a new one.', true); }
if (q.get('token_hash')) {                                    // our own letters: nothing happens until the button is pressed, since some mail programs open every link
  const type = q.get('type') === 'recovery' ? 'recovery' : q.get('type') === 'email_change' ? 'email_change' : 'email', token_hash = q.get('token_hash'); tidy();
  $('#lh').textContent = type === 'recovery' ? 'Choose a new password' : 'Confirm your email'; $('#lp').textContent = type === 'recovery' ? 'Press the button to go on.' : 'One press, and your account is ready.'; $('#lgo').textContent = type === 'recovery' ? 'Go on' : 'Confirm'; show('link');
  $('#lgo').onclick = async e => { e.target.disabled = true; const r = await auth(a => a.verifyOtp({type, token_hash})); e.target.disabled = false; if (r.bad) return say($('#link'), why(r.bad), true); if (type === 'recovery') newPass(r.data.user, true); else home(r.data.user, true); };
  return;
}
if (h.get('join')) { localStorage.setItem('kathak-join', JSON.stringify({code:h.get('join'), t:Date.now()})); tidy(); }
const recovery = h.get('type') === 'recovery';
if (!Cloud.who() && !h.get('access_token') && !localStorage.getItem('kathak-login')) { const up = q.has('new') || q.has('guru') || location.hash === '#new' || !!code(); if (q.has('guru')) $('#part [value=guru]').checked = true; if (code()) $('#part').hidden = true; tab(up); return invited('#out'); }
const r = await auth(a => a.getSession()); if (h.get('access_token')) tidy();
if (r.data?.session) { if (recovery) newPass(r.data.session.user, true); else { await home(r.data.session.user, !!h.get('access_token')); if (q.has('out')) { tidy(); await bye('local'); } } }      // ?out: Sign out in the menu (me.js)
else { tab(false); if (r.bad) say($('#fin'), why(r.bad), true); }
})();
