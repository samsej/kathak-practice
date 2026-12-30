// Cloudflare Pages runs this at /api/hidden: the names of what the owner of the site has hidden (tools/sangrah.sql, site_hidden), for
// hidden.js. The answer is kept for a minute, so that many visitors cost the database one question. Before the script has been run: nothing.
const BASE = 'https://zhjcthxzotyzanqownid.supabase.co', KEY = 'sb_publishable_kt58c7OOs7Y_8ORIIJ3zFg_V93BIOP5';
export async function onRequestGet() {
  const r = await fetch(BASE + '/rest/v1/rpc/site_hidden', {headers:{apikey:KEY}, cf:{cacheTtl:60, cacheEverything:true}}).catch(() => null), l = r?.ok ? await r.json().catch(() => null) : null;
  return new Response(JSON.stringify(Array.isArray(l) ? l : []), {headers:{'content-type':'application/json', 'cache-control':Array.isArray(l) ? 'public, max-age=60' : 'no-store'}});
}
