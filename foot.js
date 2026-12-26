// The two feet for tatkar, from six photo-real pictures (img/feet-*.webp, made with Google Flow). It answers to the same calls as stage.js.
// A step is R, L (the whole sole), Rh, Lh (the heel alone) or - (hold). At u = 1 the foot is in contact, so the strike lands on the beat.
// Every picture shows the foot on the left side; the other foot is its mirror image. Between two pictures the leg, the bells and
// the foot are stretched from the shape of one to the shape of the other, while one fades into the next.
window.FootStage = (() => {
  const [INK, RING] = ['--alta', '--focus'].map(n => getComputedStyle(document.documentElement).getPropertyValue(n).trim());      // from theme.css
  const W = 472, H = 1084, K = 472 / 756, MID = 754 * K, TOP = 70 * K, LOW = 1690 * K;       // picture size; K: their scale; MID: the line between the feet
  // heights in a picture: top of the cord, lower edge of the leggings, lowest point of the foot; x: middle of the ankle
  const AT = {front:{flat:[565, 978, 1644, 515], heel:[565, 978, 1436, 515], lift:[405, 803, 1464, 498]}, back:{flat:[622, 1203, 1558, 497], heel:[622, 1203, 1558, 497], lift:[365, 926, 1342, 487]}};
  for (const v of Object.values(AT)) for (const k in v) v[k] = v[k].map(x => x * K);
  const FLOOR = {front:[1500, 1390], back:[1440, 1520]}, NAME = {mine:'back', facing:'front'};  // where the ring lies: under the sole, under the heel
  const pics = {}; let cv, g, box, low = 0, view = 'back', state = {}, dirty = true;
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u)), ease = (a, b, x) => smooth(clamp((x - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;

  // where a foot is: from picture a to picture b, k of the way there; fade: how much of b shows; up: height above the floor
  const still = p => ({a:p, b:p, k:0, fade:0, up:0});
  function move(from, to, u, sec) {                                 // one strike: rise, then fall fast onto the floor
    if (u >= 1) return still(to);
    const size = Math.min(1, .35 + sec * .9), strike = Math.min(.42, .15 / sec), hold = Math.min(.2, .16 / sec), top = 1 - strike;
    if (u < hold) return still(from);
    const down = u >= top, r = down ? 1 - ((u - top) / strike) ** 2 : smooth((u - hold) / (top - hold)), via = to === 'heel' ? 'heel' : 'lift';
    if (via === 'heel') return {a:from, b:'heel', k:down || from === 'heel' ? 1 : r, fade:down ? 1 : ease(.22, .42, r), up:r * size * 120 * K};
    return {a:down ? to : from, b:'lift', k:r * size, fade:down ? +(r > .38) : ease(.28, .46, r), up:0};
  }
  function foot(s, x0, flip) {
    const a = AT[view][s.a], b = AT[view][s.b], y = a.map((v, i) => mix(v, b[i], s.k)); for (let i = 0; i < 3; i++) y[i] -= s.up;
    g.save(); g.translate(x0, 0); if (flip) g.scale(-1, 1); g.translate(-MID, 0);
    const layer = (name, alpha) => {
      const p = AT[view][name], im = pics[`${view}-${name}`], dx = y[3] - p[3], cuts = [[0, p[0], 0, y[0]], [p[0], p[1], y[0], y[1]], [p[1], H, y[1], y[1] + (H - p[1]) * (y[2] - y[1]) / (p[2] - p[1])]];
      g.globalAlpha = alpha;
      for (const [s0, s1, d0, d1] of cuts) g.drawImage(im, 0, s0, W, s1 - s0, dx, d0, W, d1 - d0 + (s1 < H ? .8 : 0));
      if (s.shake && alpha > .5) for (const m of [-1, 1]) { g.globalAlpha = .4; g.drawImage(im, 0, p[0] + 26, W, p[1] - p[0] - 52, dx + m * s.shake, y[0] + 26 + m * s.shake * .6, W, y[1] - y[0] - 52); }   // the bells tremble after a strike
    };
    if (s.fade < 1) layer(s.a, 1);
    if (s.fade > 0) layer(s.b, s.fade);
    g.restore();
  }
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * d); cv.height = Math.round(h * d); dirty = true;
    const b = document.getElementById('mode')?.getBoundingClientRect(), r = box.getBoundingClientRect(); low = b && b.top > r.top + h / 2 ? (r.bottom - b.top + 4) * d : 0;   // on a phone the buttons lie along the bottom: the toes stay above them
  }
  return {
    ok:false,
    get canvas() { return cv; },
    async init(el, files) {
      box = el;
      await Promise.all(files.map(async f => { const im = new Image(); im.src = f; await im.decode(); pics[f.match(/feet-([\w-]+)/)[1]] = im; }));
      cv = document.createElement('canvas'); cv.className = 'feet'; g = cv.getContext('2d'); box.append(cv);
      state = {R:still('flat'), L:still('flat')}; new ResizeObserver(fit).observe(box); fit(); this.ok = true;
      document.fonts?.load('40px "Rozha One"').then(() => dirty = true, () => {});
    },
    view(k) { view = NAME[k]; dirty = true; },
    // now, next: steps. last: {R, L}, how each foot struck last. u: 0 to 1 between them, sec: how long that takes, age: seconds since the last strike
    pose(now, next, last, u, sec, age, calm) {
      if (calm) u = u < 1 ? 0 : 1;
      for (const s of ['R', 'L']) {
        const base = last[s] === 'h' ? 'heel' : 'flat', goes = next && next[0] === s, hit = now && now[0] === s && age >= 0 && age < .3 && !calm;
        state[s] = goes ? move(base, next[1] === 'h' ? 'heel' : 'flat', clamp(u), sec) : still(base);
        state[s].shake = hit ? 3.2 * (1 - age / .3) * Math.sin(age * 95) : 0;
      }
      state.ring = now && now !== '-' && age >= 0 && age < .34 ? {foot:now[0], heel:now[1] === 'h', k:age / .34} : null; dirty = true;
    },
    draw() {
      if (!dirty || !cv?.width) return; dirty = false;
      const z = Math.min((cv.height - low) / (LOW - TOP), cv.width / (2 * MID + 20)), mid = cv.width / 2 / z, left = view === 'front' ? 'R' : 'L';   // facing you, the right foot is on the left
      const drop = view === 'back' ? 80 * K : 0;                    // from behind the feet end higher in the picture
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(z, 0, 0, z, 0, (drop - TOP) * z); g.imageSmoothingQuality = 'high';
      if (state.ring) {
        const {foot:f, heel, k} = state.ring, side = f === left ? -1 : 1, r = (heel ? 150 : 215) * (.55 + .5 * k);
        g.globalAlpha = (1 - k) * .95; g.strokeStyle = RING; g.lineWidth = 9 * K * 1.6 * (1 - k * .5); g.beginPath(); g.ellipse(mid + side * (view === 'front' ? 385 : heel ? 235 : 330) * K, FLOOR[view][heel ? 1 : 0] * K, r, r * .42, 0, 0, 7); g.stroke();
      }
      g.globalAlpha = 1; g.fillStyle = INK; g.font = `${Math.max(62, 17 * Math.min(2, devicePixelRatio || 1) / z)}px "Rozha One",Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      const far = Math.min(mid - 34, 730 * K); for (const f of ['R', 'L']) g.fillText(f, mid + (f === left ? -1 : 1) * far, (view === 'front' ? 1260 : 1230) * K);
      foot(state[left], mid, false); foot(state[left === 'R' ? 'L' : 'R'], mid, true); g.globalAlpha = 1;
    }
  };
})();
