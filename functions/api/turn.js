// Cloudflare Pages runs this at /api/turn. It hands a signed-in member of a class short-lived names of Cloudflare's relay, for the
// live class (live.js), when two devices cannot reach each other directly. It works once TURN_KEY_ID and TURN_KEY_API_TOKEN are set as
// secrets of the Pages project; until then it answers with nothing, and the class connects directly only. No secret stands in this file.
const BASE = 'https://zhjcthxzotyzanqownid.supabase.co', KEY = 'sb_publishable_kt58c7OOs7Y_8ORIIJ3zFg_V93BIOP5';
const say = (o, status = 200) => new Response(JSON.stringify(o), {status, headers:{'content-type':'application/json', 'cache-control':'no-store'}});
export async function onRequestPost({request, env}) {
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return say({iceServers:[]});
  const auth = request.headers.get('authorization') || '', {live} = await request.json().catch(() => ({}));
  if (!/^Bearer \S+$/.test(auth) || !/^[0-9a-f-]{36}$/.test(live || '')) return say({iceServers:[]}, 401);
  // the database decides whether this person belongs to that live class
  const may = await fetch(BASE + '/rest/v1/rpc/live_member', {method:'POST', headers:{authorization:auth, apikey:KEY, 'content-type':'application/json'}, body:JSON.stringify({l:live})});
  if (!may.ok || await may.json() !== true) return say({iceServers:[]}, 403);
  const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {method:'POST', headers:{authorization:'Bearer ' + env.TURN_KEY_API_TOKEN, 'content-type':'application/json'}, body:JSON.stringify({ttl:14400})});
  return r.ok ? say({iceServers:(await r.json()).iceServers || []}) : say({iceServers:[]}, 502);
}
