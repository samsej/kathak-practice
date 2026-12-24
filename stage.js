// The two hands. pose(from, to, u) is exact: at u = 1 the hand is in contact, so contact lands on the beat.
window.Stage = (() => {
  const D = Math.PI / 180, T = window.THREE, S = 12;
  const FINGERS = ['index', 'middle', 'ring', 'pinky'], ALL = ['thumb', ...FINGERS];
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const tipOn = {value:-1};                                // which fingertip is counting: 0 index to 3 little
  let ren, scene, cam, ctl, right, left, ring, box, dirty = true;

  function skin(material, side) {                          // skin with alta on the fingertips and palm
    material.color.set('#c08258').convertSRGBToLinear(); material.roughness = .62; material.metalness = 0;
    material.customProgramCacheKey = () => 'alta-' + side;
    material.onBeforeCompile = sh => {
      sh.uniforms.uTip = side === 'right' ? tipOn : {value:-1};
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position;');
      const s = side === 'left' ? 1 : -1;
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vRest;\nuniform float uTip;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float palm = vRest.x * ${s}.0 + .03;
          vec2 p = vRest.yz - vec2(.004, .012);
          float dot_ = (1. - smoothstep(.0165, .0175, length(p))) * smoothstep(-.004, .0, palm);
          float edge = -.088 + .55 * abs(vRest.z - .004) ;
          float tip = 1. - smoothstep(edge, edge + .0015, vRest.y);
          float thumb = 1. - smoothstep(-.056, -.0545, vRest.z);
          float light_ = smoothstep(-.012, .012, palm);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72, .36, .23), light_ * .7);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .006, .02), clamp(dot_ + tip + thumb, 0., 1.));
          float which = step(.002, vRest.z) + step(.030, vRest.z) + step(.0515, vRest.z);
          if (uTip > -.5 && abs(which - uTip) < .5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .62, .05), tip);`);
    };
  }

  function makeHand(gltf, side) {
    const model = gltf.scene, hand = new T.Group(), bones = {};
    // to a common frame: fingers -Z, back of the hand +Y, origin mid palm
    const m = side === 'right' ? new T.Matrix4().makeBasis(V(0,1,0), V(0,0,1), V(1,0,0)) : new T.Matrix4().makeBasis(V(0,-1,0), V(0,0,1), V(-1,0,0));
    const frame = new T.Group(); frame.quaternion.setFromRotationMatrix(m); frame.scale.setScalar(S);
    frame.position.copy(V(side === 'right' ? -.03 : .03, 0, -.012).multiplyScalar(S).applyQuaternion(frame.quaternion));
    model.position.set(0, 0, 0); frame.add(model); hand.add(frame); hand.updateMatrixWorld(true);
    model.traverse(o => { if (o.isBone || /finger|thumb|wrist/.test(o.name)) bones[o.name] = o; if (o.isMesh) { o.frustumCulled = false; o.castShadow = o.receiveShadow = true; skin(o.material, side); } });
    // the file keeps its joints flat; chain them so a knuckle carries its finger
    const chains = {};
    for (const f of ALL) {
      const names = (f === 'thumb' ? ['metacarpal', 'phalanx-proximal', 'phalanx-distal', 'tip'].map(x => 'thumb-' + x)
        : ['metacarpal', 'phalanx-proximal', 'phalanx-intermediate', 'phalanx-distal', 'tip'].map(x => `${f}-finger-${x}`));
      let up = bones.wrist; chains[f] = names.map(n => { up.attach(bones[n]); return up = bones[n]; });
    }
    hand.updateMatrixWorld(true);
    const rest = {}, q = new T.Quaternion();
    for (const f of ALL) rest[f] = chains[f].map(b => ({b, local:b.quaternion.clone(), world:b.getWorldQuaternion(new T.Quaternion())}));
    const bend = (r, axis, a) => { q.setFromAxisAngle(axis, a); r.b.quaternion.copy(r.local).multiply(r.world.clone().invert().multiply(q).multiply(r.world)); };
    const X = V(1,0,0), Yt = V(side === 'right' ? .5 : -.5, .3, -.8).normalize();
    hand.fingers = p => {
      for (const f of FINGERS) { bend(rest[f][1], X, -p[f] * D); bend(rest[f][2], X, -p[f + '2'] * D); bend(rest[f][3], X, -p[f + '2'] * .6 * D); }
      bend(rest.thumb[1], Yt, p.thumb * D * (side === 'right' ? 1 : -1));
    };
    hand.tip = f => chains[f][chains[f].length - 1].getWorldPosition(V(0,0,0));
    // sleeve and bangles
    const wz = .062 * S, add = (g, c, z, o = {}) => { const k = new T.Mesh(g, new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(), roughness:.8, ...o})); k.position.set(0, -.02, z); k.castShadow = k.receiveShadow = true; hand.add(k); return k; };
    const sleeve = add(new T.CylinderGeometry(.46, .95, 9.4, 40, 1, true), '#fbf7ec', wz + 5.12, {side:T.DoubleSide}); sleeve.rotation.x = -Math.PI / 2; sleeve.scale.set(1, 1, .82);
    const cuff = add(new T.CylinderGeometry(.475, .5, .3, 40, 1, true), '#e2a72e', wz + .58, {metalness:.1, roughness:.45, side:T.DoubleSide}); cuff.rotation.x = -Math.PI / 2; cuff.scale.set(1, 1, .82);
    [['#e2a72e',.07],['#c1121f',.17],['#e2a72e',.27],['#c1121f',.36]].forEach(([c, z]) => { const b = add(new T.TorusGeometry(.4, .042, 12, 48), c, wz + z, {metalness:c === '#c1121f' ? .1 : .25, roughness:.28}); b.scale.set(1.02, .78, 1); });
    scene.add(hand); return hand;
  }

  // --- poses for the right hand: numbers only, so any two can be blended ---
  const flat = {thumb:0, index:2, middle:0, ring:2, pinky:4, index2:4, middle2:4, ring2:4, pinky2:6};
  const POSES = {};
  const place = (h, p) => {
    h.position.set(p.x, p.y, p.z);
    h.quaternion.setFromEuler(new T.Euler(p.pitch * D, p.yaw * D, p.roll * D, 'YXZ'));
    h.fingers(p);
  };
  function buildPoses(tilt) {                               // tilt opens the hand toward whoever is looking
    POSES.clap = {...flat, x:.12, y:.36, z:-.1, yaw:42, pitch:-1, roll:0};
    POSES.wave = {...flat, x:2.15, y:.55, z:-.25, yaw:14, pitch:10, roll:-172, thumb:-6, index2:8, middle2:10, ring2:13, pinky2:15, index:6, middle:9, ring:13, pinky:17};
    for (const f of FINGERS) {                             // the counting finger reaches down, the others stay lifted
      const p = {...flat, yaw:{pinky:30, ring:34, middle:38, index:42}[f], pitch:-4, roll:{pinky:-62, ring:-52, middle:-40, index:-20}[f] * tilt, thumb:-20, x:0, y:0, z:0};
      for (const g of FINGERS) { p[g] = g === f ? 50 : -14; p[g + '2'] = g === f ? 10 : 10; }
      place(right, p); right.updateMatrixWorld(true);
      const t = right.tip(f); p.x = .02 - t.x; p.y = .2 - t.y; p.z = -.05 - t.z;
      POSES[f] = p;
    }
    POSES.rest = {...POSES.clap, x:.75, y:1.5, z:.25, pitch:10, yaw:36};
    for (const k in POSES) POSES[k].name = k;
  }
  const mix = (a, b, u) => { const o = {}; for (const k in a) if (k !== 'name') o[k] = a[k] + (b[k] - a[k]) * u; return o; };
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  // how high the hand goes before it lands
  function above(b) {
    if (b.name === 'wave') return {...b, x:b.x - .75, y:b.y + .75, roll:-70, yaw:26};
    if (b.name === 'clap') return {...b, x:b.x + .32, y:b.y + 1.35, z:b.z + .12, pitch:12};
    const o = {...b, y:b.y + .4, pitch:b.pitch + 3}; if (FINGERS.includes(b.name)) o[b.name] = 14; return o;
  }
  function blend(from, to, u, sec) {
    const a = POSES[from], b = POSES[to], top = above(b);
    const strike = Math.min(.42, .26 / sec), hold = Math.min(.22, .16 / sec), up = 1 - strike;
    if (u >= 1) return b;
    if (u < hold) return a;
    if (u < up) return mix(a, top, smooth((u - hold) / (up - hold)));
    const k = (u - up) / strike; return mix(top, b, to === 'wave' ? smooth(k) : k * k);
  }

  const VIEWS = {mine:[V(.25, 5.3, 5.0), V(.5, .3, -.2)], facing:[V(.5, 4.4, -6.2), V(.5, .3, -.1)]};
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = Math.min(58, Math.max(30, 2 * Math.atan(Math.tan(17 * D) * Math.max(1, 1.45 / cam.aspect)) / D)); cam.updateProjectionMatrix(); dirty = true;
  }
  return {
    async init(el) {
      box = el;
      ren = new T.WebGLRenderer({antialias:true, alpha:true}); ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1;
      ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; box.append(ren.domElement);
      scene = new T.Scene(); cam = new T.PerspectiveCamera(34, 1, .1, 60);
      scene.add(new T.HemisphereLight('#fff6e6', '#2b6b6b', .55));
      const sun = new T.DirectionalLight('#fff1da', 1.15); sun.position.set(-2.5, 7, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
      Object.assign(sun.shadow.camera, {left:-4, right:4, top:4, bottom:-4, near:1, far:16}); scene.add(sun);
      const rim = new T.DirectionalLight('#bfe9e2', .5); rim.position.set(4, 3, -5); scene.add(rim);
      const load = s => new Promise((ok, no) => new T.GLTFLoader().parse(Uint8Array.from(atob(HANDS[s]), c => c.charCodeAt(0)).buffer, '', ok, no));
      const [l, r] = await Promise.all([load('left'), load('right')]);
      left = makeHand(l, 'left'); right = makeHand(r, 'right');
      place(left, {...flat, x:0, y:0, z:0, yaw:-46, pitch:0, roll:180, index:5, middle:5, ring:6, pinky:8, index2:7, middle2:7, ring2:8, pinky2:9, thumb:-8});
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
      tipOn.value = FINGERS.indexOf(sec && u > .45 ? to : from);
      const on = from !== 'wave' && from !== 'rest' && age >= 0 && age < .32; ring.visible = on;
      if (on) { const k = age / .32, r = (from === 'clap' ? 1.5 : .55) * (.35 + .65 * k); ring.scale.setScalar(r); ring.material.opacity = (1 - k) * .95; }
      dirty = true;
    },
    draw() { if (dirty && scene) { dirty = false; ren.render(scene, cam); } }
  };
})();
