// What the student's own device can measure in a recording, for the AI review (check.js). Nothing is sent anywhere: the bols are heard by the
// trained ear of listen.js, the body is seen by MediaPipe (coach/, through coach.js), and the rest is plain arithmetic below.
// Each test answers {v: yes, partly, no or unsure, say: what was measured}. It says unsure rather than call something wrong that was right.
window.Measure = (() => {
  // name: [what the teacher reads, what it needs: sound, body, pose or hand]
  const TESTS = {
    bols:['The right bols are said', 'sound'], timing:['Each bol falls on its beat', 'sound'], whole:['Nothing is left out', 'sound'], steady:['The beat stays even', 'sound'], strong:['The sound stays strong to the end', 'sound'],
    upright:['The body is upright', 'body'], shoulders:['The shoulders are level', 'body'], still:['The upper body stays calm', 'body'], end:['It ends in a still pose', 'body'],
    pose:['Held like your pose', 'pose'], hand:['Held like your mudra', 'hand']};
  const NEEDS_MASTER = ['bols', 'timing', 'whole'], clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  // which test a sentence of the teacher seems to mean, only as a first suggestion
  const guess = t => [[/shoulder/i, 'shoulders'], [/upper body|torso|hips? (stay )?still/i, 'still'], [/upright|straight back|back (is )?straight|spine|posture/i, 'upright'], [/\b(ends?|last|final)\b.*\b(pose|still|hold)/i, 'end'], [/(strong|loud|energy|full voice)\b.*\b(end|throughout|last)/i, 'strong'], [/left out|missing|complete|every (cycle|beat|bol)/i, 'whole'], [/even|steady|rush|drag|tempo|laya/i, 'steady'], [/on (the|its) beat|in time|timing/i, 'timing'], [/right bols?|correct bols?|bols? in order/i, 'bols']].find(([re]) => re.test(t || ''))?.[1] || '';
  const mid = a => [...a].sort((p, q) => p - q)[a.length >> 1], mean = a => a.reduce((s, v) => s + v, 0) / (a.length || 1), spread = a => { const m = mean(a); return Math.sqrt(mean(a.map(v => (v - m) ** 2))); };
  const grade = (n, good, fair) => n <= good ? 'yes' : n <= fair ? 'partly' : 'no', some = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

  // --- the sound, one voice at 16,000 numbers a second ---
  async function hear(blob, from, len) {
    const a = new (window.AudioContext || window.webkitAudioContext)(); let b; try { b = await a.decodeAudioData(await blob.arrayBuffer()); } finally { a.close().catch(() => {}); }
    len = Math.min(len, b.duration - from); const o = new OfflineAudioContext(1, Math.max(1, Math.floor(len * 16000)), 16000), s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start(0, from, len); return (await o.startRendering()).getChannelData(0);
  }
  // loudness a hundred times a second, in decibels
  function levels(d, rate) { const hop = rate / 100 | 0, out = new Float32Array(d.length / hop | 0); for (let i = 0; i < out.length; i++) { let s = 0; for (let j = i * hop; j < (i + 1) * hop; j++) s += d[j] * d[j]; out[i] = 10 * Math.log10(1e-9 + s / hop); } return out; }
  // How much faster (+) or slower (-) the beat got from beginning to end, in percent: finds the distance at which the strokes repeat, then follows it through the recording. null when it is not sure
  function pulse(d, rate) {
    const F = 100, hop = rate / F | 0, n = d.length / hop | 0; if (n < 16 * F) return null; const e = new Float32Array(n), o = new Float32Array(n);
    for (let i = 0; i < n; i++) { let s = 0; for (let j = i * hop; j < (i + 1) * hop; j++) s += d[j] * d[j]; e[i] = Math.log10(1e-7 + s / hop); } if (e.reduce((a, b) => Math.max(a, b)) < -5) return null; for (let i = 2; i < n; i++) o[i] = Math.max(0, e[i] - Math.max(e[i - 1], e[i - 2])); for (let i = 1; i < n - 1; i++) e[i] = o[i - 1] * .6 + o[i] + o[i + 1] * .6; const m = e.reduce((a, b) => a + b, 0) / n; for (let i = 0; i < n; i++) e[i] -= m;
    const like = (a, b, k) => { let s = 0, p = 0, q = 0; for (let i = a; i + k < b; i++) { s += e[i] * e[i + k]; p += e[i] * e[i]; q += e[i + k] * e[i + k]; } return s / (Math.sqrt(p * q) || 1); };
    const best = (a, b, lo, hi) => { let k = 0, v = -1; for (let i = lo; i <= hi; i++) { const s = like(a, b, i); if (s > v) { v = s; k = i; } } if (k > lo && k < hi) { const l = like(a, b, k - 1), r = like(a, b, k + 1), z = l - 2 * v + r; if (z < 0) k += (l - r) / (2 * z); } return {k, v}; };
    const w = 10 * F, c0 = best((n - w) >> 1, (n + w) >> 1, 25, 150); if (c0.v < .3) return null; const l = []; for (let a = 0; a + w <= n; a += 2 * F) { const q = best(a, a + w, Math.floor(c0.k * .8), Math.ceil(c0.k * 1.25)); if (q.v > .25) l.push([a, q.k]); } if (l.length < 4 || l.length < .7 * ((n - w) / (2 * F) + 1)) return null;
    // a straight line through the distances: how much they changed from the first window to the last
    const xs = l.reduce((s, q) => s + q[0], 0) / l.length, ys = l.reduce((s, q) => s + q[1], 0) / l.length, b = l.reduce((s, q) => s + (q[0] - xs) * (q[1] - ys), 0) / l.reduce((s, q) => s + (q[0] - xs) ** 2, 0), from = ys + b * (l[0][0] - xs), to = ys + b * (l.at(-1)[0] - xs), c = Math.round(100 * (from / to - 1)), off = Math.max(...l.map(q => Math.abs(q[1] - ys - b * (q[0] - xs)))) / ys;
    return off > .08 || Math.abs(c) > 25 ? null : c;
  }
  const steady = c => c === null ? {v:'unsure', say:'The beat could not be followed. It needs 16 seconds or more with clear strokes.'} : Math.abs(c) < 4 ? {v:'yes', say:'The beat stayed even from beginning to end.'} : {v:Math.abs(c) < 9 ? 'partly' : 'no', say:`The beat got about ${Math.abs(c)}% ${c > 0 ? 'faster' : 'slower'} on the way.`};
  // what hear.js found, put into words. The limits come from the site's own recordings: spoken rightly they have at most 4 in 100 bols that seem to be
  // another one, 8 early or late and 8 not heard. One wrong bol in the middle is often not noticed, because close ones sound alike to the device
  function bols(test, r, d) {
    if (r.other) return test === 'bols' ? {v:'no', say:`This did not sound like ${r.name}. The bols fitted another taal better, perhaps ${r.other}.`} : {v:'unsure', say:'This was not judged, because the bols seem to be of another taal.'};
    if (r.none) return {v:'unsure', say:'Hardly any bols were heard. Speak louder, or closer to the microphone.'}; if (r.lost) return {v:'unsure', say:`The device could not recognise ${r.name} in this. Speak clearly, without music, from the first sam${r.round ? ', and say it at least twice round' : ''}.`}; const hole = test === 'whole' && r.unsure && silent(r, d); if (hole) return hole; if (r.unsure) return {v:'unsure', say:'The bols were not heard clearly enough to be certain. Speak closer to the microphone, without music.'};
    const l = r.list, said = l.filter(b => b.kind !== 'miss'), of = k => l.filter(b => k.includes(b.kind)), at = b => { const t = b.t + 1e-6; return `${b.say} (round ${Math.floor(t / r.n) + 1}, beat ${Math.floor(t % r.n) + 1})`; }, few = a => a.slice(0, 3).map(at).join(', ') + (a.length > 3 ? ` and ${a.length - 3} more` : '');
    if (test === 'bols') { const a = of(['off']), n = 100 * a.length / said.length, v = a.length < 2 || n < 3 ? 'yes' : a.length < 4 || n < 7 ? 'partly' : 'no'; return {v, say:v === 'yes' ? 'No wrong bol stood out. Close ones, such as Dha and Ta, sound alike to the device.' : `These may have been other bols: ${few(a)}.`}; }
    // left out for certain only where it is silent. Where there is a voice, the ear may simply have missed some: 13 in 100 at most in the site's own recordings
    if (test === 'whole') { const q = silent(r, d); if (q) return q; const a = of(['miss']), n = 100 * a.length / l.length; if (n > 10 && r.gain < .5) return {v:'unsure', say:'Some bols could not be made out, so it is not certain that all were there.'}; return a.length < 2 || n <= 10 ? {v:'yes', say:'All the bols seem to be there.'} : {v:'partly', say:`Not heard: ${few(a)}.`}; }
    const a = of(['early', 'late']), e = of(['early']).length, n = 100 * a.length / said.length, v = a.length < 2 ? 'yes' : grade(n, 10, 25); return {v, say:`${Math.round(100 - n)}% of the bols fell on their beat, at about ${Math.round(r.bpm)} beats a minute.${v === 'yes' ? '' : ` ${e > a.length * .65 ? 'Most of the others came early.' : e < a.length * .35 ? 'Most of the others came late.' : ''}`}`.trim()};
  }
  // Where several bols in a row were not heard and the recording is silent there, they were left out, even if the whole does not fit well for that reason
  function silent(r, d) {
    const lv = levels(d, 16000), top = [...lv].sort((a, b) => b - a)[lv.length / 20 | 0], quiet = b => { const i = Math.round((r.start + b.t * 60 / r.bpm) * 100), w = lv.slice(Math.max(0, i - 5), i + 10); return w.length > 9 && Math.max(...w) < top - 30; }, runs = []; let at = [];
    for (const b of [...r.list, null]) if (b?.kind === 'miss' && quiet(b)) at.push(b); else { if (at.length > 3) runs.push(at); at = []; }
    if (!runs.length) return null; const n = runs.reduce((s, q) => s + q.length, 0), name = b => `round ${Math.floor((b.t + 1e-6) / r.n) + 1}, beat ${Math.floor((b.t + 1e-6) % r.n) + 1}`; return {v:grade(100 * n / r.list.length, 6, 14), say:`Nothing was heard from ${name(runs[0][0])} to ${name(runs[0].at(-1))}${runs.length > 1 ? `, and in ${some(runs.length - 1, 'other place')}` : ''}.`};
  }
  // the loudest moments of the last quarter against those of the first
  function strong(d, rate) {
    const l = [...levels(d, rate)], floor = [...l].sort((a, b) => a - b)[l.length * .1 | 0], loud = l.map((v, i) => [i, v]).filter(([, v]) => v > floor + 12 && v > -55); if (loud.length < 40) return {v:'unsure', say:'The sound was too soft to tell.'};
    const a = loud[0][0], b = loud.at(-1)[0]; if (b - a < 800) return {v:'unsure', say:'That was too short to tell. It needs 8 seconds or more.'}; const top = (p, q) => { const z = l.slice(p, q).sort((x, y) => y - x); return mean(z.slice(0, Math.max(5, z.length * .1 | 0))); }, w = (b - a) >> 2, drop = Math.round(top(a, a + w) - top(b - w, b));
    return {v:grade(drop, 6, 10), say:drop > 6 ? `The end was softer than the beginning, by about ${drop} decibels.` : 'The end was as strong as the beginning.'};
  }

  // --- the picture: looks at the video while it plays through once, several times a second. what: pose, hand or both ---
  async function watch(url, from, len, what, tell, halts) {
    const v = document.createElement('video'), sq = document.createElement('canvas'), out = {pose:[], hand:[], seen:0}; let off = false; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = url; v.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none'; document.body.append(v); halts(() => { off = true; });
    try {
      const eyes = await Promise.all(what.map(async k => [k, await Coach.eye(k)])); if (off) throw Error('left');
      await new Promise((ok, no) => { v.onerror = () => no(Error('open')); v.onloadeddata = ok; if (v.readyState >= 2) ok(); setTimeout(() => no(Error('open')), 15000); });
      if (from) await new Promise(ok => { v.onseeked = ok; v.currentTime = from; setTimeout(ok, 4000); }); 
      // the first look takes long, so it is done before the film runs; the second tells how fast this device is
      const look = () => { const t = performance.now(); for (const [, e] of eyes) Coach.joints(e, v, sq); return performance.now() - t; }; look(); let slow = look(), last = -1; const pace = () => Math.max(.1, Math.min(1, 140 / slow)); v.playbackRate = pace(); await v.play(); let moved = performance.now();
      while (!off && !v.ended && v.currentTime < from + len) {
        if (document.hidden) { v.pause(); await new Promise(ok => setTimeout(ok, 300)); moved = performance.now(); continue; } if (v.paused) await v.play();
        const t0 = performance.now(); if (v.currentTime !== last && v.readyState >= 2 && v.videoWidth) { last = v.currentTime; moved = t0; out.seen++; const t = last - from; for (const [k, e] of eyes) { const r = Coach.joints(e, v, sq), m = r && Coach.measure(k, r, v.videoWidth / v.videoHeight); if (m) out[k].push({t, m, ...(k === 'pose' && trunk(r.landmarks[0], v.videoWidth / v.videoHeight))}); } 
          // a slow device gets a slower film, so that it still sees about seven pictures of each second
          slow = slow * .7 + (performance.now() - t0) * .3; const rate = pace(); if (Math.abs(v.playbackRate - rate) > .1 * rate) v.playbackRate = rate; tell(Math.min(1, t / len), Math.max(0, len - t) / rate); }
        if (t0 - moved > 8000) throw Error('open'); await new Promise(ok => setTimeout(ok, Math.max(5, 100 - (performance.now() - t0))));
      }
      if (off) throw Error('left'); return out;
    } finally { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
  }
  // neck and length of the trunk, and whether the dancer faces the camera
  function trunk(l, wide) { const at = i => [l[i].x * wide, l[i].y], a = at(11), b = at(12), c = at(23), d = at(24), neck = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hip = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2], long = Math.hypot(neck[0] - hip[0], neck[1] - hip[1]); return {neck, long, front:Math.abs(a[0] - b[0]) > .35 * long}; }
  const BLIND = {v:'unsure', say:'The body could not be seen well enough. Stand so that head to feet are in the picture, with light on you.'};
  function body(test, l, seen) {
    if (l.length < 12 || l.length < seen * .5) return BLIND; const of = (f, good, fair) => { const n = f.filter(Boolean).length / f.length; return {n, v:n >= good ? 'yes' : n >= fair ? 'partly' : 'no', pc:Math.round(100 * n)}; };
    if (test === 'upright') { const r = of(l.map(p => Math.abs(p.m.lean) <= 9), .85, .6), w = l.reduce((a, b) => Math.abs(b.m.lean) > Math.abs(a.m.lean) ? b : a); return {v:r.v, say:`Upright in ${r.pc}% of the video.${r.v === 'yes' ? '' : ` It leaned most to your ${w.m.lean > 0 ? 'left' : 'right'}, at ${clock(w.t)}.`}`}; }
    if (test === 'shoulders') { const f = l.filter(p => p.front); if (f.length < 12 || f.length < l.length * .3) return {v:'unsure', say:'The shoulders can be judged only when you face the camera.'}; const r = of(f.map(p => Math.abs(p.m.level) <= 7), .85, .6), low = mid(f.map(p => p.m.level)); return {v:r.v, say:`Level in ${r.pc}% of the time you faced the camera.${r.v === 'yes' ? '' : ` Mostly the ${low > 0 ? 'left' : 'right'} one was lower.`}`}; }
    const unit = mid(l.map(p => p.long)), runs = (secs, most) => { const o = []; for (let i = 0; i < l.length; i++) { const w = []; for (let j = i; j < l.length && l[j].t - l[i].t <= secs; j++) w.push(l[j]); if (w.length >= 4 && w.at(-1).t - w[0].t > secs * .6) o.push(most(w)); } return o; };
    if (test === 'still') { const o = runs(1, w => ({t:w[0].t, n:Math.hypot(spread(w.map(p => p.neck[0])), spread(w.map(p => p.neck[1]))) / unit})); if (o.length < 8) return BLIND; const n = mid(o.map(q => q.n)), top = o.reduce((a, b) => b.n > a.n ? b : a), v = grade(n, .025, .055); return {v, say:v === 'yes' ? 'The upper body stayed calm.' : `The upper body moved with the feet, most at ${clock(top.t)}.`}; }
    if (test === 'end') { // held: every joint that is seen stays within a small circle. Looked for in the last ten seconds, because one still has to walk to the camera
      const from = l.at(-1).t - 10, o = runs(.6, w => ({t:w[0].t, to:w.at(-1).t, n:Math.max(...Coach.BONES.flatMap(([b]) => ['X', 'Y'].map(a => { const z = w.map(p => p.m[b + a]).filter(Number.isFinite); return z.length > w.length * .7 ? spread(z) : 0; })), spread(w.map(p => p.neck[0])) / unit, spread(w.map(p => p.neck[1])) / unit)})).filter(q => q.t >= from);
      let held = 0, start = null; for (const q of o) if (q.n < .05) { start ??= q.t; held = Math.max(held, q.to - start); } else start = null; return {v:held >= 2 ? 'yes' : held >= 1 ? 'partly' : 'no', say:held >= .6 ? `The last pose was still for about ${held.toFixed(1)} seconds.` : 'No still pose was seen in the last ten seconds.'}; }
    return {v:'unsure'};
  }
  // the moment that comes closest to the pose or mudra a teacher showed
  function held(p, l) {
    const what = p.kind === 'hand' ? 'mudra' : 'pose'; if (l.length < 5) return p.kind === 'hand' ? {v:'unsure', say:'No hand was seen clearly. Hold it so that it fills about half of the picture.'} : BLIND; let best = null;
    for (let i = 0; i + 4 <= l.length; i++) { const w = []; for (let j = i; j < l.length && l[j].t - l[i].t <= .7; j++) w.push(l[j].m); if (w.length < 4) continue; const g = Coach.gather(w); if (g.shake > 1) continue; for (const want of p.kind === 'hand' ? [p.marks] : [p.marks, Coach.turn(p.marks)]) { const o = Coach.judge(p.kind, want, g.v, p), by = o.reduce((s, z) => s + z.by, 0); if (!best || by < best.by) best = {by, o, t:l[i].t}; } }
    if (!best) return {v:'unsure', say:`The ${what} was not held still long enough. Hold it for two seconds.`}; const top = best.o[0]; if (!top) return {v:'yes', say:`It matched at ${clock(best.t)}.`};
    return {v:top.by < 1.6 && best.o.length < 3 ? 'partly' : 'no', say:`Closest at ${clock(best.t)}. ${best.o.slice(0, 2).map(z => z.say).join(' ')}`};
  }
  return {TESTS, NEEDS_MASTER, guess, hear, pulse, levels, steady, strong, bols, watch, body, held, clock, mid, mean, grade, some};
})();
