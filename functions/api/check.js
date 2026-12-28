// Cloudflare Pages runs this at /api/check. A signed-in member of a class sends one recording, already made small on the device (check.js),
// and Cloudflare's own model clef-omni answers for each point of the guidance: met, partly, not, or not to be judged. The model writes no
// text; every word the student reads was written by the teacher. The recording is passed on and forgotten: nothing stores it.
// It works once the Pages project has the binding AI (Settings, Bindings, Workers AI). GET says whether it has.
const BASE = 'https://zhjcthxzotyzanqownid.supabase.co', KEY = 'sb_publishable_kt58c7OOs7Y_8ORIIJ3zFg_V93BIOP5', MODEL = '@cf/cloudflare/clef-omni';
const say = (o, status = 200) => new Response(JSON.stringify(o), {status, headers:{'content-type':'application/json', 'cache-control':'no-store'}});
const WHAT = {taal:'the rhythm cycle (taal)', nritta:'a piece of pure dance (nritta)', chapter:'what was learned in a chapter', hands:'hand gestures', feet:'footwork', say:'the pronunciation of spoken words', bols:'spoken rhythm syllables (bols)', face:'facial expression', other:'the practice'};
// what the model is asked. Exported for the tests
export function ask(x) {
  const seen = x.media === 'video', dance = x.dance === 'bharatanatyam' ? 'Bharatanatyam, a classical dance of South India' : 'Kathak, a classical dance of North India', verb = seen ? 'seen or heard in the video' : 'heard in the recording';
  const questions = {fit:{type:'noul', instructions:`Does the ${seen ? 'video show a person' : 'recording contain a person'} practising ${WHAT[x.kind] || WHAT.other} (${x.name}) clearly enough to judge it?`}};
  x.points.forEach((q, i) => questions['p' + i] = {type:'choice', instructions:`The teacher's requirement: "${q.p}". How well does the student meet it in this ${seen ? 'video' : 'recording'}?`, criteria:{yes:'The requirement is clearly met.', partly:'The requirement is met at some moments and missed at others, or only nearly met.', no:'The requirement is clearly not met.', unsure:`This cannot be ${verb} well enough to say.`}});
  return {model:'clef-omni', state:{situation:`A student of ${dance}, sent this ${seen ? 'video' : 'sound recording'} of their practice. A teacher wrote what must be right. Judge only what can be ${verb}.`, practising:WHAT[x.kind] || WHAT.other, piece:x.name, ...(x.facts && {about_the_piece:x.facts})}, questions};
}
// from chances to a verdict. It is better to say "not sure" than to call something wrong that was right
export function verdict(a) {
  const p = a?.probabilities || {}, [v, n] = Object.entries(p).filter(e => ['yes', 'partly', 'no', 'unsure'].includes(e[0])).sort((x, y) => y[1] - x[1])[0] || ['unsure', 0];
  const r = v => Math.round(v * 100) / 100; return v === 'no' && n < .6 || n < .45 ? {v:'unsure', p:r(n)} : {v, p:r(n)};
}
export async function onRequestGet({request, env}) {
  if (!new URL(request.url).searchParams.has('try')) return say({on:!!env.AI});
  // a look at whether the model takes the kinds of file the site sends, with two tiny samples of our own. The answer is kept for an hour, so it costs next to nothing
  if (!env.AI) return say({on:false}); const at = new Request(new URL('/api/check?try=2', request.url)), old = await caches.default.match(at); if (old) return old;
  const out = {on:true}; for (const [f, t, field] of [['sample.webm', 'video/webm', 'videos'], ['sample.wav', 'audio/wav', 'audio']]) try {
    const b = new Uint8Array(await (await fetch(new URL('/coach/' + f, request.url))).arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
    const r = await env.AI.run(MODEL, {model:'clef-omni', state:'A test of the file.', [field]:[`data:${t};base64,${btoa(s)}`], questions:field === 'videos' ? {red:{type:'noul', instructions:'Is there a red square in the video?'}, blue:{type:'noul', instructions:'Is there a blue circle in the video?'}} : {beeps:{type:'noul', instructions:'Are there several short beeps, one after the other?'}, voice:{type:'noul', instructions:'Is a person speaking?'}}}); out[f] = r;
  } catch (e) { out[f] = {error:String(e?.message || e).slice(0, 300)}; }
  const r = say(out); r.headers.set('cache-control', 'public, max-age=3600'); await caches.default.put(at, r.clone()); return r;
}
export async function onRequestPost({request, env}) {
  if (!env.AI) return say({error:'off'}, 503);
  const auth = request.headers.get('authorization') || '', k = new URL(request.url).searchParams.get('k') || ''; if (!/^Bearer \S+$/.test(auth) || !/^[0-9a-f-]{36}$/.test(k)) return say({error:'who'}, 401);
  if (+request.headers.get('content-length') > 15e6) return say({error:'size'}, 413);
  const rpc = (f, o) => fetch(BASE + '/rest/v1/rpc/' + f, {method:'POST', headers:{authorization:auth, apikey:KEY, 'content-type':'application/json'}, body:JSON.stringify(o)});
  // the database decides whether this check is this person's own and still open, and gives the points
  const may = await rpc('check_open', {k}); if (!may.ok) return say({error:'who'}, 403); const x = await may.json(), file = await request.text();
  if (file.length > 15e6 || !(x.media === 'video' ? /^data:video\/(mp4|webm);base64,/ : /^data:audio\/wav;base64,/).test(file.slice(0, 40))) return say({error:'size'}, 413);
  let r; try { r = await env.AI.run(MODEL, {...ask(x), [x.media === 'video' ? 'videos' : 'audio']:[file]}); } catch (e) { console.error(e); return say({error:/allocation|neurons|4006|limit/i.test(e?.message) ? 'rests' : 'ai', why:String(e?.message || e).slice(0, 200)}, 502); }
  const marks = x.points.map((_, i) => verdict(r?.answers?.['p' + i])), fit = r?.answers?.fit?.noul; if (typeof fit !== 'number') return say({error:'ai', why:'no answer'}, 502);
  const done = await rpc('check_done', {k, sure:fit, l:marks, used:Math.ceil((r.usage?.input_tokens || 0) * .013636) || null}); return done.ok ? say({fit, marks}) : say({error:'save'}, 502);
}
