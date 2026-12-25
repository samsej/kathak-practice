// The two hands. pose(from, to, u) is exact: at u = 1 the hand is in contact, so contact lands on the beat.
window.Stage = (() => {
  const D = Math.PI / 180, T = window.THREE;
  const {FINGERS, tipOn} = window.HandKit;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  let ren, scene, cam, ctl, right, left, ring, box, dirty = true;

  // --- poses for the right hand: numbers only, so any two can be blended ---
  const flat = {thumb:0, index:2, middle:0, ring:2, pinky:4, index2:4, middle2:4, ring2:4, pinky2:6, indexS:0, middleS:0, ringS:0, pinkyS:0, t0:0, t1:0, t2:0, t3:0, t4:0};
  // khali: the palm is up and the thumb touches a finger of its own hand. Finger: [knuckle, middle joint, sideways]
  const RELAXED = {index:[8,12,6], middle:[8,12,2], ring:[10,14,0], pinky:[10,14,-6]};
  const TOUCH = {
    pinky:{pinky:[62.7,60.4,-19.1], thumb:[65.3,9.1,-35.6,47.8,17.3]}, ring:{ring:[60.8,55.1,-6.4], thumb:[59.5,.4,-27.8,35.2,17.6]},
    middle:{middle:[57,51,2], thumb:[45.6,-.2,-13.5,28.2,17]}, index:{index:[49.3,48.5,1.2], thumb:[31.9,3,-4.5,24.4,14.3]}
  };
  const isUp = k => k === 'wave' || k.startsWith('up-'), fingerOf = k => FINGERS.indexOf(k.replace('up-', ''));
  const POSES = {};
  const place = (h, p) => {
    h.position.set(p.x, p.y, p.z);
    h.quaternion.setFromEuler(new T.Euler(p.pitch * D, p.yaw * D, p.roll * D, 'YXZ'));
    h.fingers(p);
  };
  function buildPoses(tilt) {                               // tilt opens the hand toward whoever is looking
    POSES.clap = {...flat, x:.06, y:.4, z:-.06, yaw:20, pitch:-1, roll:0};
    POSES.wave = {...flat, x:2.15, y:.55, z:-.25, yaw:14, pitch:10, roll:-172, thumb:-6, index2:8, middle2:10, ring2:13, pinky2:15, index:6, middle:9, ring:13, pinky:17};
    for (const f of FINGERS) {                             // the counting finger reaches down, the others stay lifted
      const p = {...flat, yaw:{pinky:26, ring:29, middle:32, index:35}[f], pitch:-4, roll:{pinky:-62, ring:-52, middle:-40, index:-20}[f] * tilt, thumb:-20, x:0, y:0, z:0};
      for (const g of FINGERS) { p[g] = g === f ? 50 : -14; p[g + '2'] = g === f ? 10 : 10; }
      place(right, p); right.updateMatrixWorld(true);
      const t = right.tip(f); p.x = .02 - t.x; p.y = {pinky:.23, ring:.255, middle:.27, index:.255}[f] - t.y; p.z = -.05 - t.z;
      POSES[f] = p;
    }
    for (const f of FINGERS) {
      const p = {...flat, x:2.15, y:.55, z:-.25, yaw:14, pitch:10, roll:-172}, s = {...RELAXED, ...TOUCH[f]};
      for (const g of FINGERS) [p[g], p[g + '2'], p[g + 'S']] = s[g];
      s.thumb.forEach((v, i) => p['t' + i] = v);
      place(right, p); right.updateMatrixWorld(true); p.at = right.tip(f);
      POSES['up-' + f] = p;
    }
    POSES.rest = {...POSES.clap, x:.4, y:1.15, z:.15, pitch:9, yaw:20};
    for (const k in POSES) POSES[k].name = k;
  }
  const mix = (a, b, u) => { const o = {}; for (const k in a) if (k !== 'name' && k !== 'at') o[k] = a[k] + (b[k] - a[k]) * u; return o; };
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  // how high the hand goes before it lands
  function above(b, turned) {
    const open = {...b};
    if (b.at) { const f = b.name.slice(3); open[f] *= .55; open[f + '2'] *= .55; for (let i = 0; i < 5; i++) open['t' + i] *= .55; }
    if (turned) return open;                               // the palm is already up, so only the fingers move
    if (isUp(b.name)) return {...open, x:b.x - .75, y:b.y + .75, roll:-70, yaw:26};
    if (b.name === 'clap') return {...b, x:b.x + .32, y:b.y + 1.35, z:b.z + .12, pitch:12};
    const o = {...b, y:b.y + .4, pitch:b.pitch + 3}; if (FINGERS.includes(b.name)) o[b.name] = 14; return o;
  }
  function blend(from, to, u, sec) {
    const a = POSES[from], b = POSES[to], turned = isUp(from) && isUp(to), top = above(b, turned);
    const strike = Math.min(.42, .26 / sec), hold = Math.min(.22, .16 / sec), up = 1 - strike;
    if (u >= 1) return b;
    if (u < hold) return a;
    if (u < up) return mix(a, top, smooth((u - hold) / (up - hold)));
    const k = (u - up) / strike; return mix(top, b, isUp(to) && !turned ? smooth(k) : k * k);
  }

  const VIEWS = {mine:[V(.25, 5.3, 5.0), V(.5, .3, -.2)], facing:[V(.5, 4.4, -6.2), V(.5, .3, -.1)]};
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = Math.min(58, Math.max(30, 2 * Math.atan(Math.tan(17 * D) * Math.max(1, 1.45 / cam.aspect)) / D)); cam.updateProjectionMatrix(); dirty = true;
  }
  return {
    get canvas() { return ren?.domElement; },
    async init(el) {
      box = el;
      ren = new T.WebGLRenderer({antialias:true, alpha:true}); ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
      ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; box.append(ren.domElement);
      scene = new T.Scene(); cam = new T.PerspectiveCamera(34, 1, .1, 60); scene.environment = HandKit.surroundings(ren);
      scene.add(new T.HemisphereLight('#fff6e6', '#2b6b6b', .22));
      const sun = new T.DirectionalLight('#fff1da', .95); sun.position.set(-2.5, 7, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
      Object.assign(sun.shadow.camera, {left:-4, right:4, top:4, bottom:-4, near:1, far:16}); scene.add(sun);
      const rim = new T.DirectionalLight('#bfe9e2', .25); rim.position.set(4, 3, -5); scene.add(rim);
      [left, right] = await Promise.all([HandKit.make('left'), HandKit.make('right')]); scene.add(left, right);
      place(left, {...flat, x:0, y:0, z:0, yaw:-30, pitch:0, roll:180, index:5, middle:5, ring:6, pinky:8, index2:7, middle2:7, ring2:8, pinky2:9, thumb:-8});
      buildPoses(1);
      ring = new T.Mesh(new T.RingGeometry(.93, 1, 64), new T.MeshBasicMaterial({color:'#ffd66b', transparent:true, depthTest:false, side:T.DoubleSide})); ring.rotation.x = -Math.PI / 2; ring.position.set(.02, .2, -.05); ring.renderOrder = 9; ring.visible = false; scene.add(ring);
      ctl = new T.OrbitControls(cam, ren.domElement); ctl.enablePan = false; ctl.enableZoom = false; ctl.minPolarAngle = .15; ctl.maxPolarAngle = 1.9; ctl.addEventListener('change', () => dirty = true);
      ren.domElement.style.touchAction = 'pan-y';
      this.view('mine'); this.resize = new ResizeObserver(fit); this.resize.observe(box); fit();
    },
    view(k) { buildPoses(k === 'mine' ? 1 : .15); cam.position.copy(VIEWS[k][0]); ctl.target.copy(VIEWS[k][1]); ctl.update(); dirty = true; },
    // sec = length of this move in seconds, age = seconds since the last contact
    pose(from, to, u, sec, age, calm) {
      if (calm) { from = u < 1 ? from : to; u = 0; }
      place(right, blend(from, to, clamp(u), sec));
      tipOn.value = fingerOf(sec && u > .45 ? to : from);
      const on = from !== 'wave' && from !== 'rest' && age >= 0 && age < .32; ring.visible = on;
      if (on) { const k = age / .32, r = (from === 'clap' ? 1.5 : POSES[from].at ? .4 : .55) * (.35 + .65 * k), c = POSES[from].at; ring.position.set(c ? c.x : .02, c ? c.y : .2, c ? c.z : -.05); ring.scale.setScalar(r); ring.material.opacity = (1 - k) * .95; }
      dirty = true;
    },
    draw() { if (dirty && scene) { dirty = false; ren.render(scene, cam); } }
  };
})();
