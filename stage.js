// The two hands, from photo-real pictures (img/taalhand-*.webp, made with Google Flow). pose(from, to, u) is exact: at u = 1
// the hand is in contact, so contact lands on the beat. The left palm lies still. The right hand is a cut-out with its palm down
// or up (the thumb on one of its own fingers). To count, the
// hand turns so that one finger lands on the marked spot of the left palm; that finger is gold. It is moved and lifted,
// and one picture dissolves into the next. The palm turns over in four photos of the hand on the way (turn-1 to turn-4). handover/tests/cut_hands2.py made the pictures and the line AT.
window.Stage = (() => {
  const RING = getComputedStyle(document.documentElement).getPropertyValue('--focus').trim();                    // from theme.css
  const D = Math.PI / 180, FINGERS = {pinky:'little', ring:'ring', middle:'middle', index:'index', thumb:'thumb'};
  // where the top left corner of each cut-out lies in the scene, which is 1074 units wide
  const AT = {'left':[-220,187], 'up-open':[596,190], 'up-little':[617,191], 'up-ring':[591,191], 'up-middle':[578,204], 'up-index':[578,199], 'up-ready':[596,191], 'open':[299,294], 'turn-1':[329,307], 'turn-2':[321,315], 'turn-3':[313,330], 'turn-4':[287,319]};
  const TURN = ['open', 'turn-1', 'turn-2', 'turn-3', 'turn-4'];                             // the hand rolling over from palm down, over the thumb side, to palm up
  const DOWN = {x:740, y:740, th:-132.6}, UP = {x:815, y:715, th:-104.5};                    // wrist and direction of the hand in the pictures
  const VIEW = [25, 95, 1015, 930], PALM = [318, 512], SPOT = [334, 470];                    // the part of the scene to show; the middle of the left palm; the spot the fingers count on
  const POSES = {clap:{pic:'open', x:DOWN.x - 240, y:DOWN.y - 72}, rest:{pic:'open', x:DOWN.x - 165, y:DOWN.y - 125, s:1.08, h:.9}, wave:{pic:'up-open', up:true}};
  // counting with the palm down: where the fingertip is in the open hand, and how far the hand turns so that this finger leads
  for (const [f, tip, turn] of [['pinky', [616, 350], -30], ['ring', [487, 316], -20], ['middle', [372, 340], -10], ['index', [318, 450], 0], ['thumb', [347, 612], 14]]) {
    const a = turn * D, dx = DOWN.x - tip[0], dy = DOWN.y - tip[1];
    POSES[f] = {pic:'open', gold:'open-' + FINGERS[f], x:SPOT[0] + dx * Math.cos(a) - dy * Math.sin(a), y:SPOT[1] + dx * Math.sin(a) + dy * Math.cos(a), th:DOWN.th + turn, tip:SPOT};
  }
  for (const [f, tip] of Object.entries({pinky:[687, 448], ring:[692, 442], middle:[708, 438], index:[770, 408]})) POSES['up-' + f] = {pic:'up-' + FINGERS[f], gold:'up-' + FINGERS[f], up:true, tip};
  for (const p of Object.values(POSES)) Object.assign(p, {s:1, h:0, ...p.up ? UP : {th:DOWN.th}, t:p.up ? 1 : 0, ...p});
  // the gold on the counting finger: its width, then the line from the tip to the last joint, and on to the knuckle in a fainter gold
  const GOLD = {'open-little':[56, [614, 330], [627, 400], [632, 500]], 'open-ring':[62, [482, 296], [520, 372], [560, 490]], 'open-middle':[62, [360, 318], [412, 392], [490, 505]], 'open-index':[60, [303, 440], [374, 494], [470, 565]], 'open-thumb':[66, [338, 606], [406, 646], [478, 700]]};
  // in khali the finger is bent over the palm, so its outline is given
  const BENT = {'up-little':[[620,440],[628,418],[650,410],[672,420],[684,436],[686,456],[676,466],[655,462],[638,470],[628,486]], 'up-ring':[[648,390],[655,369],[675,362],[693,370],[704,395],[709,415],[701,436],[690,453],[679,454],[668,440],[656,418]],
    'up-middle':[[686,385],[691,353],[712,340],[734,346],[744,372],[735,400],[730,428],[718,435],[698,435],[689,415]], 'up-index':[[745,378],[752,350],[775,339],[798,350],[808,382],[790,397],[776,402],[764,412],[751,410],[746,396]]};
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u)), ease = (a, b, x) => smooth(clamp((x - a) / (b - a)));
  const pics = {}, soft = {}, golds = {}; let cv, g, tmp, tg, box, low = 0, view = 'mine', state, ring = null, spot = false, dirty = true;

  // where the right hand is: wrist x, y; th direction; s size, larger when nearer to the eye; h height above the left palm;
  // t: 0 palm down to 1 palm up; a, b, f: picture a dissolved into b by f. While the palm turns over (0 < t < 1) there is one picture
  // at a time, never two at once or a squeezed one, so that every moment is a real hand
  const still = p => ({...p, a:p.pic, b:p.pic, f:0, gold:p.gold ? [[p.gold, 1]] : []});
  const mix = (p, q, k) => { const o = {}; for (const i of ['x', 'y', 'th', 's', 'h']) o[i] = p[i] + (q[i] - p[i]) * k; return o; };
  function blend(p, q, u, sec) {
    if (u >= 1) return still(q);
    const strike = Math.min(.42, .26 / sec), hold = Math.min(.22, .16 / sec), up = 1 - strike, size = Math.min(1, .35 + sec * .9);
    if (u < hold) return still(p);
    const quick = end => Math.min(end, hold + .08 / sec);    // one picture gives way to the next in a moment, however slow the tempo, so that two are never seen together for long
    const rising = u < up, r = rising ? smooth((u - hold) / (up - hold)) : 1, k = rising ? 0 : (u - up) / strike;
    const via = q.up ? (q.pic === 'up-open' ? 'up-open' : 'up-ready') : 'open', from = p.up ? (p.pic === 'up-open' ? 'up-open' : 'up-ready') : 'open';
    const turn = !!p.up !== !!q.up, lift = q.tip ? [Math.cos(q.th * D) * -78, Math.sin(q.th * D) * -78 - 26, .05] : [72, -78, .1];   // a counting finger draws back along its own line, so the spot shows
    const top = p.up && q.up ? {...q, y:q.y - 7 * size} : turn ? {x:(p.x + q.x) / 2 + 20, y:Math.min(p.y, q.y) - 22, th:(p.th + q.th) / 2, s:1.05, h:1} : {...q, x:q.x + lift[0] * size, y:q.y + lift[1] * size, s:1 + lift[2] * size, h:size};
    const o = rising ? mix(p, top, r) : mix(top, q, q.up ? smooth(k) : k * k);
    if (turn) {                                              // it takes about a third of a second around the highest point, at a slow tempo too
      const end = up + strike * .5, start = end - Math.min(.5, .36 / sec), t = clamp((u - start) / (end - start)), i = Math.min(5, Math.floor(t * 6)), pic = [...TURN, q.up ? via : from][q.up ? i : 5 - i];
      const before = ease(hold, quick(start), u), land = (end + .97) / 2, after = ease(Math.max(end, land - .04 / sec), Math.min(.97, land + .04 / sec), u);
      if (t === 0) return {...o, t:p.t, a:p.pic, b:from, f:before, gold:p.gold ? [[p.gold, 1 - before]] : []};
      return t < 1 ? {...o, t:q.up ? t : 1 - t, a:pic, b:pic, f:0, gold:[]} : {...o, t:q.t, a:via, b:q.pic, f:after, gold:q.gold ? [[q.gold, after]] : []};
    }
    o.t = q.t;
    const change = ease(hold, quick(hold + (up - hold) * .5), u), gold = p.gold === q.gold && q.gold ? [[q.gold, 1]] : [[p.gold, rising ? 1 - (p.up ? change : ease(.05, .35, r)) : 0], [q.gold, rising ? (q.up ? 0 : ease(.3, .65, r)) : q.up ? ease(.5, .9, k) : 1]].filter(x => x[0] && x[1]);   // the next finger is gold before it lands
    return rising ? {...o, a:p.pic, b:from, f:change, gold} : {...o, a:via, b:q.pic, f:ease(.42, .72, k), gold};
  }

  const put = (c, o, base) => { c.translate(o.x, o.y); c.rotate((o.th - base.th) * D); c.scale(o.s, o.s); c.translate(-base.x, -base.y); };
  const layer = (c, o, name) => { c.save(); put(c, o, name.startsWith('up') ? UP : DOWN); c.drawImage(pics[name], ...AT[name]); c.restore(); };
  function gilded(name) {                                    // the hand again, but only its counting finger and in gold
    if (golds[name]) return golds[name];
    const up = name.startsWith('up'), im = pics[up ? name : 'open'], at = AT[up ? name : 'open'], [w, tip, joint, knuckle] = GOLD[name] || [];
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = im.width; c.height = im.height;
    const line = (p, q, a, b) => { const k = x.createLinearGradient(...p, ...q); k.addColorStop(0, `rgba(255,196,30,${a})`); k.addColorStop(.7, `rgba(255,196,30,${a})`); k.addColorStop(1, `rgba(255,196,30,${b})`); x.strokeStyle = k; x.beginPath(); x.moveTo(...p); x.lineTo(...q); x.stroke(); };
    x.translate(-at[0], -at[1]); x.lineCap = x.lineJoin = 'round';
    if (up) { const p = BENT[name], m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; x.fillStyle = 'rgba(255,196,30,.8)'; x.beginPath(); x.moveTo(...m(p[p.length - 1], p[0])); p.forEach((q, i) => x.quadraticCurveTo(...q, ...m(q, p[(i + 1) % p.length]))); x.fill(); }
    else { x.lineWidth = w; line(tip, joint, .97, .35); x.globalCompositeOperation = 'destination-over'; line(joint, knuckle, .35, 0); }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, ...at);
    const d = document.createElement('canvas'), y = d.getContext('2d'); d.width = c.width; d.height = c.height;   // the light and shade of the photo stay on it
    y.drawImage(c, 0, 0); y.globalCompositeOperation = 'overlay'; y.drawImage(im, 0, 0); y.globalCompositeOperation = 'destination-in'; y.drawImage(c, 0, 0);
    return golds[name] = d;
  }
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
      ring = from !== 'wave' && from !== 'rest' && age >= 0 && age < .32 ? {k:age / .32, at:p.tip || PALM, r:from === 'clap' ? 235 : 78} : null;
      spot = POSES[to].tip === SPOT ? p.tip === SPOT || u > .2 : p.tip === SPOT && u < .3; dirty = true;
    },
    draw() {
      if (!dirty || !cv?.width) return; dirty = false;
      const [x0, y0, x1, y1] = VIEW, W = cv.width, H = cv.height, facing = view === 'facing', room = facing ? low : 0;
      const z = Math.min((H - room) / (y1 - y0), W / (x1 - x0)), m = facing ? [-z, 0, 0, -z, W / 2 + (x0 + x1) / 2 * z, y1 * z] : [z, 0, 0, z, W / 2 - (x0 + x1) / 2 * z, H - y1 * z];   // facing you: the same hands seen from the other side
      const o = state, t = o.t;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.setTransform(...m); g.imageSmoothingQuality = 'high'; g.drawImage(pics.left, ...AT.left);
      if (spot) {                                            // the spot to touch
        g.globalAlpha = .9; g.fillStyle = g.strokeStyle = '#ffc93c'; g.beginPath(); g.arc(...SPOT, 13, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.arc(...SPOT, 31, 0, 7); g.stroke(); g.globalAlpha = 1;
      }
      if (t < .5) {                                          // the right hand's shadow falls on the left hand only
        const s = shadow(o.a), im = pics[o.a]; g.save(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = (.62 - .34 * o.h) * (1 - 2 * t);
        put(g, {...o, x:o.x + 8 + 34 * o.h, y:o.y + 12 + 46 * o.h}, DOWN); g.drawImage(s, AT[o.a][0] - 2 * s.k, AT[o.a][1] - 2 * s.k, s.width * s.k, s.height * s.k); g.restore();
      }
      const one = o.a === o.b ? [[o.a, 1]] : [[o.a, 1 - o.f], [o.b, o.f]].filter(p => p[1] > 0);
      if (one.length === 1) layer(g, o, one[0][0]);
      else {                                                 // a true dissolve: the two pictures always add up to one solid hand
        tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.globalAlpha = 1; tg.clearRect(0, 0, W, H); tg.setTransform(...m); tg.imageSmoothingQuality = 'high';
        for (const [n, a] of one) { tg.globalAlpha = a; layer(tg, o, n); tg.globalCompositeOperation = 'lighter'; }
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(tmp, 0, 0); g.setTransform(...m);
      }
      if (t === 0 || t === 1) for (const [n, a] of o.gold) {
        const up = n.startsWith('up'); g.save(); g.globalAlpha = a; put(g, o, up ? UP : DOWN); g.drawImage(gilded(n), ...AT[up ? n : 'open']); g.restore();
      }
      if (ring) { const {k, at, r} = ring; g.globalAlpha = (1 - k) * .95; g.strokeStyle = RING; g.lineWidth = 11 * (1 - k * .5); g.beginPath(); g.arc(at[0], at[1], r * (.35 + .65 * k), 0, 7); g.stroke(); g.globalAlpha = 1; }
    }
  };
})();
