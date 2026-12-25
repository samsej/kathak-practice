// The two hands, from photo-real pictures (img/taalhand-*.webp, made with Google Flow). pose(from, to, u) is exact: at u = 1
// the hand is in contact, so contact lands on the beat. The left palm lies still. The right hand is a cut-out with its palm down
// (open, or one finger bent to count) or its palm up (the thumb on one of its own fingers). It is moved, lifted and turned over,
// and one picture dissolves into the next. handover/tests/cut_hands.py made the pictures and the line AT.
window.Stage = (() => {
  const D = Math.PI / 180, FINGERS = {pinky:'little', ring:'ring', middle:'middle', index:'index'};
  // where the top left corner of each cut-out lies in the scene, which is 1074 units wide
  const AT = {'left':[-124,187], 'up-open':[596,190], 'up-little':[617,191], 'up-ring':[591,191], 'up-middle':[578,204], 'up-index':[578,200], 'up-ready':[596,191], 'open':[299,294], 'open-little':[299,305], 'open-ring':[299,315], 'open-middle':[292,294], 'open-index':[331,294]};
  const DOWN = {x:740, y:740, th:-132.6}, UP = {x:815, y:715, th:-104.5};                    // wrist and direction of the hand in the pictures
  const VIEW = [25, 95, 1015, 930], PALM = [318, 512];                                       // the part of the scene to show; where the left palm is touched
  const POSES = {clap:{pic:'open', x:DOWN.x - 240, y:DOWN.y - 72}, rest:{pic:'open', x:DOWN.x - 165, y:DOWN.y - 125, s:1.08, h:.9}, wave:{pic:'up-open', up:true}};
  // where the counting finger is in its picture, and the point of the left palm that it touches
  for (const [f, tip, at] of [['pinky', [566, 406], [345, 440]], ['ring', [486, 436], [336, 452]], ['middle', [432, 488], [326, 466]], ['index', [362, 548], [318, 482]]]) POSES[f] = {pic:'open-' + FINGERS[f], x:DOWN.x + at[0] - tip[0], y:DOWN.y + at[1] - tip[1], tip:at};
  for (const [f, tip] of Object.entries({pinky:[687, 448], ring:[692, 442], middle:[708, 438], index:[752, 446]})) POSES['up-' + f] = {pic:'up-' + FINGERS[f], up:true, tip, own:true};
  for (const p of Object.values(POSES)) Object.assign(p, {s:1, h:0, ...p.up ? UP : {th:DOWN.th}, t:p.up ? 1 : 0, ...p});
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u)), ease = (a, b, x) => smooth(clamp((x - a) / (b - a)));
  const pics = {}, soft = {}, turned = {}; let cv, g, tmp, tg, box, low = 0, view = 'mine', state, ring = null, dirty = true;

  // where the right hand is: wrist x, y; th direction; s size, larger when nearer to the eye; h height above the left palm;
  // t: 0 palm down to 1 palm up; a, b, f: picture a dissolved into b by f
  const still = p => ({...p, a:p.pic, b:p.pic, f:0});
  const mix = (p, q, k) => { const o = {}; for (const i of ['x', 'y', 'th', 's', 'h', 't']) o[i] = p[i] + (q[i] - p[i]) * k; return o; };
  function blend(p, q, u, sec) {
    if (u >= 1) return still(q);
    const strike = Math.min(.42, .26 / sec), hold = Math.min(.22, .16 / sec), up = 1 - strike, size = Math.min(1, .35 + sec * .9);
    if (u < hold) return still(p);
    const rising = u < up, r = rising ? smooth((u - hold) / (up - hold)) : 1, k = rising ? 0 : (u - up) / strike;
    const via = q.up ? (q.pic === 'up-open' ? 'up-open' : 'up-ready') : 'open', from = p.up ? (p.pic === 'up-open' ? 'up-open' : 'up-ready') : 'open';
    const turn = !!p.up !== !!q.up, lift = q.pic === 'open' ? [72, -78, .1] : [40, -48, .06];
    const top = p.up && q.up ? {...q, y:q.y - 7 * size} : turn ? {x:(p.x + q.x) / 2 + 20, y:Math.min(p.y, q.y) - 60, th:(p.th + q.th) / 2, s:1.07, h:1, t:.5} : {...q, x:q.x + lift[0] * size, y:q.y + lift[1] * size, s:1 + lift[2] * size, h:size};
    const o = rising ? mix(p, top, r) : mix(top, q, q.up ? smooth(k) : k * k);
    return rising ? {...o, a:p.pic, b:from, f:ease(.12, .5, r)} : {...o, a:via, b:q.pic, f:ease(.3, .8, k)};
  }

  const put = (c, o, base) => { c.translate(o.x, o.y); c.rotate((o.th - base.th) * D); c.scale(o.s, o.s); c.translate(-base.x, -base.y); };
  // the hand turning over: strips across the hand get narrower toward the fingers, while the sleeve keeps its width.
  // In the palm up pictures the forearm leans to one side (LEAN), so on the way it leans over little by little
  const SL = {w:760, up:620, down:760, k:.8, n:20}, LEAN = .263;
  function strips(name) {
    if (turned[name]) return turned[name];
    const c = document.createElement('canvas'), x = c.getContext('2d'), base = name.startsWith('up') ? UP : DOWN; c.width = SL.w * SL.k; c.height = (SL.up + SL.down) * SL.k;
    x.scale(SL.k, SL.k); x.translate(SL.w / 2, SL.up); x.rotate((-90 - base.th) * D); x.translate(-base.x, -base.y); x.drawImage(pics[name], ...AT[name]);
    return turned[name] = c;
  }
  function turning(c, o, name) {
    const im = strips(name), thin = Math.hypot(.4, .917 * Math.cos(Math.PI * o.t));
    c.save(); c.translate(o.x, o.y); c.rotate((o.th + 90) * D); c.scale(o.s, o.s); const lean = LEAN * (o.t - (name.startsWith('up') ? 1 : 0));
    for (let y = 0; y < SL.up + SL.down; y += SL.n) {
      if (y === SL.up) c.transform(1, 0, lean, 1, 0, 0);
      const w = 1 + (thin - 1) * ease(-130, 60, SL.up - y);
      c.drawImage(im, 0, y * SL.k, SL.w * SL.k, SL.n * SL.k, -SL.w / 2 * w, y - SL.up, SL.w * w, SL.n + .6);
    }
    c.restore();
  }
  const layer = (c, o, name) => { c.save(); put(c, o, name.startsWith('up') ? UP : DOWN); c.drawImage(pics[name], ...AT[name]); c.restore(); };
  function shadow(name) {                                    // a small dark copy: drawn large again it has soft edges
    if (soft[name]) return soft[name];
    const im = pics[name], k = 16, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(im.width / k) + 4; c.height = Math.ceil(im.height / k) + 4;
    x.globalAlpha = .28; for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) x.drawImage(im, 2 + i, 2 + j, im.width / k, im.height / k);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-in'; x.fillStyle = '#2a0f08'; x.fillRect(0, 0, c.width, c.height);
    return soft[name] = Object.assign(c, {k});
  }
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    const d = Math.min(2, devicePixelRatio || 1); cv.width = tmp.width = Math.round(w * d); cv.height = tmp.height = Math.round(h * d); dirty = true;
    const b = document.getElementById('mode')?.getBoundingClientRect(), r = box.getBoundingClientRect(); low = b && b.top > r.top + h / 2 ? (r.bottom - b.top + 4) * d : 0;   // on a phone the buttons lie along the bottom
  }
  return {
    ok:false,
    get canvas() { return cv; },
    async init(el, files) {
      box = el;
      await Promise.all(files.map(async f => { const im = new Image(); im.src = f; await im.decode(); pics[f.match(/taalhand-([\w-]+)/)[1]] = im; }));
      cv = document.createElement('canvas'); g = cv.getContext('2d'); tmp = document.createElement('canvas'); tg = tmp.getContext('2d'); box.append(cv);
      state = still(POSES.rest); new ResizeObserver(fit).observe(box); fit(); this.ok = true;
    },
    view(k) { view = k; dirty = true; },
    // sec = length of this move in seconds, age = seconds since the last contact
    pose(from, to, u, sec, age, calm) {
      if (calm) { from = u < 1 ? from : to; u = 0; }
      const p = POSES[from]; state = blend(p, POSES[to], clamp(u), sec);
      ring = from !== 'wave' && from !== 'rest' && age >= 0 && age < .32 ? {k:age / .32, at:p.tip || PALM, r:from === 'clap' ? 235 : p.own ? 72 : 95} : null; dirty = true;
    },
    draw() {
      if (!dirty || !cv?.width) return; dirty = false;
      const [x0, y0, x1, y1] = VIEW, W = cv.width, H = cv.height, facing = view === 'facing', room = facing ? low : 0;
      const z = Math.min((H - room) / (y1 - y0), W / (x1 - x0)), m = facing ? [-z, 0, 0, -z, W / 2 + (x0 + x1) / 2 * z, y1 * z] : [z, 0, 0, z, W / 2 - (x0 + x1) / 2 * z, H - y1 * z];   // facing you: the same hands seen from the other side
      const o = state, t = o.t;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(...m); g.imageSmoothingQuality = 'high'; g.drawImage(pics.left, ...AT.left);
      if (t < .5) {                                          // the right hand's shadow falls on the left hand only
        const s = shadow(o.a), im = pics[o.a]; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = (.62 - .34 * o.h) * (1 - 2 * t);
        put(g, {...o, x:o.x + 8 + 34 * o.h, y:o.y + 12 + 46 * o.h}, DOWN); g.drawImage(s, AT[o.a][0] - 2 * s.k, AT[o.a][1] - 2 * s.k, s.width * s.k, s.height * s.k); g.restore();
      }
      const parts = t > 0 && t < 1 ? (e => [['open', 1 - e], [o.a.startsWith('up') ? (o.a === 'up-open' ? 'up-open' : 'up-ready') : o.b.startsWith('up') ? o.b : 'up-ready', e]])(ease(.44, .56, t)) : [[o.a, 1 - o.f], [o.b, o.a === o.b ? 0 : o.f]];
      if (o.a === o.b && !(t > 0 && t < 1)) parts[0][1] = 1;
      const one = parts.filter(p => p[1] > 0), draw = t > 0 && t < 1 ? turning : layer;
      if (one.length === 1) draw(g, o, one[0][0]);
      else {                                                 // a true dissolve: the two pictures always add up to one solid hand
        tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.globalAlpha = 1; tg.clearRect(0, 0, W, H); tg.setTransform(...m); tg.imageSmoothingQuality = 'high';
        for (const [n, a] of one) { tg.globalAlpha = a; draw(tg, o, n); tg.globalCompositeOperation = 'lighter'; }
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmp, 0, 0); g.setTransform(...m);
      }
      if (ring) { const {k, at, r} = ring; g.globalAlpha = (1 - k) * .95; g.strokeStyle = '#ffd66b'; g.lineWidth = 11 * (1 - k * .5); g.beginPath(); g.arc(at[0], at[1], r * (.35 + .65 * k), 0, 7); g.stroke(); g.globalAlpha = 1; }
    }
  };
})();
