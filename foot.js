// The two feet for tatkar, with ghungroo tied by a cord over dark leggings. It answers to the same calls as stage.js.
// A step is R, L (the whole sole), Rh, Lh (the heel alone) or - (hold). At u = 1 the foot is in contact, so the strike lands on the beat.
window.FootStage = (() => {
  const T = window.THREE, D = Math.PI / 180, V = (x, y, z) => new T.Vector3(x, y, z), col = c => new T.Color(c).convertSRGBToLinear();
  const ANKLE = .78, BALL = [.17, 1.28], GAP = .86, OUT = 9;       // ankle height, the toe joint [y, z], half the space between the feet, toes turned out
  let ren, scene, cam, ctl, box, feet, ring, dirty = true;

  const raw = (s, A) => new A(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
  function shape() {
    const q = raw(FEET.at, Int16Array), f = raw(FEET.faces, Uint16Array), n = raw(FEET.nail, Uint8Array), N = n.length;
    const at = new Float32Array(N * 3), bone = new Uint16Array(N * 4), w = new Float32Array(N * 4), nail = new Float32Array(N), idx = [];
    const ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    for (let i = 0; i < N; i++) {
      const x = at[i * 3] = q[i * 3] * FEET.scale, y = at[i * 3 + 1] = q[i * 3 + 1] * FEET.scale, z = at[i * 3 + 2] = q[i * 3 + 2] * FEET.scale;
      const leg = ease(.62, 1.12, y - z * .25), line = BALL[1] - Math.max(0, -x) * .5, toe = (1 - leg) * ease(line - .16, line + .2, z);
      bone.set([0, 1, 2, 0], i * 4); w.set([leg, 1 - leg - toe, toe, 0], i * 4); nail[i] = n[i] / 255;
    }
    for (let i = 0; i < f.length; i += 4) idx.push(f[i], f[i + 1], f[i + 2], f[i], f[i + 2], f[i + 3]);
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(at, 3)); g.setAttribute('nail', new T.BufferAttribute(nail, 1));
    g.setAttribute('skinIndex', new T.BufferAttribute(bone, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(w, 4));
    g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function skin() {
    const m = new T.MeshStandardMaterial({color:col('#ab7a5d'), roughness:.6, envMapIntensity:.55});
    m.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float nail;\nvarying float vNail;\nvarying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvNail = nail; vAt = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vNail;\nvarying vec3 vAt;').replace('#include <color_fragment>', `#include <color_fragment>
        float under = 1. - smoothstep(.0, .3, vAt.y), front = smoothstep(1.2, 1.8, vAt.z + .3 * max(0., .1 - vAt.x));
        float spot = .5 + .25 * sin(vAt.x * 9. + 2. * sin(vAt.z * 5.)) + .25 * sin(vAt.z * 11. + 3. * vAt.x + 4. * vAt.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .25, .17), .3 * under + .3 * front + .1 * spot);   // skin is pinker at the sole and the toes
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.105, .022, .036), smoothstep(.44, .56, vNail));`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .22, smoothstep(.44, .56, vNail));');
    };
    return m;
  }
  // the leg as wide as the shin at each height
  const wide = y => .4 + .1 * Math.max(0, Math.min(1, (y - 1.2) / 1.6)), deep = y => wide(y) * 1.12, BACK = -.13;
  function tube(from, to, extra, material, fold = 0) {
    const g = new T.CylinderGeometry(1, 1, 1, 72, 90, true), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = from + (p.getY(i) + .5) * (to - from), a = Math.atan2(p.getZ(i), p.getX(i)), r = extra + fold * (.55 * Math.abs(Math.sin(y * 12 + 1.7 * Math.sin(a + 1) + .8 * Math.sin(2 * a + y))) + .45 * Math.abs(Math.sin(y * 19 - 1.3 * Math.sin(a * 2 - .6) + 2 * Math.sin(y * 3))) - .4) * (.65 + .35 * Math.sin(a * 2 + y * 5)) * Math.max(0, 1 - Math.max(0, y - 2.5) * .8);
      p.setXYZ(i, (wide(y) + r) * Math.cos(a), y, BACK + (deep(y) + r) * Math.sin(a));
    }
    g.computeVertexNormals(); const m = new T.Mesh(g, material); m.castShadow = m.receiveShadow = true; return m;
  }
  function bells(leg) {
    const rows = 6, list = [], rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(7), some = v => (rnd() - .5) * v;
    for (let r = 0; r < rows; r++) { const n = 19; for (let k = 0; k < n; k++) list.push({a:(k + (r % 2) / 2 + some(.35)) / n * Math.PI * 2, y:1.27 + r * .155 + some(.05), size:.094 + some(.016), out:some(.05), rx:some(1.1) - .75, ry:some(1.2), rz:some(.9)}); }
    const mat = new T.MeshStandardMaterial({color:'#ffffff', metalness:.78, roughness:.44, envMapIntensity:1.15});
    mat.onBeforeCompile = sh => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB;').replace('#include <color_fragment>', `#include <color_fragment>
        float slit = (1. - smoothstep(.09, .15, abs(vB.x))) * (1. - smoothstep(-.1, .02, vB.y)), hole = 1. - smoothstep(.17, .23, length(vB.xy - vec2(0., -.08)));
        diffuseColor.rgb *= 1. - .93 * max(slit, hole * step(0., vB.z)); diffuseColor.rgb *= 1. - .35 * (1. - smoothstep(.03, .07, abs(vB.y - .12)));`);
    };
    const m = new T.InstancedMesh(new T.SphereGeometry(1, 20, 14), mat, list.length), o = new T.Object3D(); m.castShadow = true;
    m.shake = (amount, t) => {
      list.forEach(({a, y, size, out, rx, ry, rz}, i) => {
        const j = amount * Math.sin(t * 95 + i * 2.4), r = .15 + out + Math.abs(j) * .25;
        o.position.set((wide(y) + r) * Math.cos(a), y + j * .35, BACK + (deep(y) + r) * Math.sin(a)); o.rotation.set(rx + j * 2, Math.PI / 2 - a + ry, rz + j * 3); o.scale.setScalar(size); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      });
      m.instanceMatrix.needsUpdate = true;
    };
    list.forEach((_, i) => m.setColorAt(i, new T.Color().setHSL(.1 + some(.025), .42 + some(.2), .3 + some(.16)).convertSRGBToLinear()));   // old brass, no two alike
    m.shake(0, 0); leg.add(m); return m;
  }
  // the cotton cord: twice round the top of the bells, then a bow on the outer side of the shin
  function cord(side, material) {
    const g = new T.Group(), at = (a, y, r) => V((wide(y) + r) * Math.cos(a), y, BACK + (deep(y) + r) * Math.sin(a));
    const rope = (pts, closed) => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, closed), closed ? 90 : 48, .028, 9, closed), material); m.castShadow = m.receiveShadow = true; g.add(m); };
    const round = (y, tip, r) => rope(Array.from({length:14}, (_, i) => { const a = i / 14 * Math.PI * 2; return at(a, y + tip * Math.sin(a), r); }), true);
    round(2.2, -.05, .09); round(2.265, -.03, .075);
    const k = side === 'R' ? 1.95 : 1.8, p = (da, y, r) => at(k + da, y, r);
    rope([p(0, 2.2, .16), p(.3, 2.4, .27), p(.62, 2.5, .3), p(.66, 2.3, .3), p(.32, 2.18, .27), p(0, 2.18, .18)]);
    rope([p(0, 2.2, .16), p(-.25, 2.36, .27), p(-.5, 2.38, .32), p(-.52, 2.2, .32), p(-.25, 2.12, .28), p(0, 2.18, .18)]);
    rope([p(0, 2.2, .18), p(.14, 2.08, .29), p(.24, 1.8, .3), p(.27, 1.48, .29)]); rope([p(0, 2.2, .18), p(-.2, 2.1, .3), p(-.34, 1.85, .3), p(-.38, 1.56, .29)]);
    const lump = (v, r) => { const m = new T.Mesh(new T.SphereGeometry(r, 14, 10), material); m.position.copy(v); m.castShadow = true; g.add(m); };
    lump(p(0, 2.19, .19), .075); lump(p(.27, 1.47, .29), .055); lump(p(-.38, 1.55, .29), .055); return g;
  }
  function make(side, geo, mats) {
    const f = new T.Group(), s = side === 'R' ? -1 : 1, bones = [new T.Bone(), new T.Bone(), new T.Bone()], inner = new T.Group();
    // bones: leg, foot (turns at the ankle), toes
    bones[0].position.set(0, ANKLE, 0); bones[1].position.set(0, 0, 0); bones[2].position.set(0, BALL[0] - ANKLE, BALL[1]); bones[0].add(bones[1]); bones[1].add(bones[2]);
    const mesh = new T.SkinnedMesh(geo, mats.skin); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
    inner.add(mesh); mesh.add(bones[0]); inner.updateMatrixWorld(true); mesh.bind(new T.Skeleton(bones));
    const leg = new T.Group(); leg.position.y = -ANKLE; bones[0].add(leg);
    leg.add(tube(1.13, 4.6, .03, mats.cloth, .012), tube(1.24, 2.1, .06, mats.band), cord(side, mats.cord)); const b = bells(leg);
    inner.scale.x = side === 'R' ? 1 : -1;                         // the model is a right foot; its mirror image is the left
    inner.rotation.y = s * OUT * D; f.add(inner); f.position.set(s * GAP, 0, 0); scene.add(f);
    return {f, bones, bells:b, home:s * GAP};
  }

  // --- poses: up = height of the ankle over standing, tilt = front of the foot up, toe = toes bent up, lean = shin forward ---
  const pts = [[.0, -.5], [.0, -.36], [.05, -.52], [.0, 1.3], [.12, 1.9]];           // where the sole can touch: [y, z]
  const ground = tilt => { const c = Math.cos(tilt * D), s = Math.sin(tilt * D); return -Math.min(...pts.map(([y, z]) => (y - ANKLE) * c + z * s)) - ANKLE; };
  const FLAT = {up:0, tilt:0, toe:0, lean:0}, HEEL = {up:ground(24), tilt:24, toe:10, lean:3}, SOFT = {up:0, tilt:0, toe:0, lean:2};
  const mix = (a, b, u) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * u; return o; };
  const smooth = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  const place = (x, p) => { x.f.position.y = p.up; x.bones[0].rotation.x = p.lean * D; x.bones[1].rotation.x = -(p.tilt + p.lean) * D; x.bones[2].rotation.x = -p.toe * D; };
  function move(a, to, u, sec) {                                   // one strike: rise, then fall fast onto the floor
    const heel = to === HEEL, size = Math.min(1, .35 + sec * .9), top = heel ? {up:HEEL.up + .5 * size, tilt:30, toe:14, lean:9 * size} : {up:.95 * size, tilt:-7 * size, toe:4, lean:13 * size};
    const strike = Math.min(.42, .15 / sec), hold = Math.min(.2, .16 / sec), up = 1 - strike;
    if (u >= 1) return to; if (u < hold) return a;
    if (u < up) return mix(a, top, smooth((u - hold) / (up - hold)));
    const k = (u - up) / strike; return mix(top, to, k * k);
  }

  const VIEWS = {mine:[V(3.4, 5.7, -6.6), V(0, .75, .35)], facing:[V(0, 4.9, 8.4), V(0, .76, .75)]};
  function fit() {
    const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return;
    ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = Math.min(52, Math.max(30, 2 * Math.atan(Math.tan(14.5 * D) * Math.max(1, 1.2 / cam.aspect)) / D)); cam.updateProjectionMatrix(); dirty = true;
  }
  function letter(t, x) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.font = '96px "Rozha One",Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd66b'; g.fillText(t, 64, 70);
    const m = new T.Mesh(new T.PlaneGeometry(.62, .62), new T.MeshBasicMaterial({map:new T.CanvasTexture(c), transparent:true, depthWrite:false})); m.position.set(x, .012, .55); m.rotation.x = -Math.PI / 2; m.name = 'letter'; scene.add(m); return m;
  }
  function surroundings() {                                        // something for the brass to reflect
    const s = new T.Scene(), b = (c, p, z) => { const m = new T.Mesh(new T.BoxGeometry(...z), new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(3)})); m.position.set(...p); s.add(m); };
    s.background = new T.Color('#24302e'); b('#fff2d6', [0, 9, 3], [9, .2, 5]); b('#ffd9a0', [-8, 3, 2], [.2, 5, 5]); b('#a9d8d2', [8, 3, -3], [.2, 4, 5]); b('#fff2d6', [0, 3, 9], [5, 2, .2]); b('#5a3a20', [0, -4, 0], [14, .2, 14]);
    const g = new T.PMREMGenerator(ren), t = g.fromScene(s, .03).texture; g.dispose(); return t;
  }
  return {
    ok:false,
    get canvas() { return ren?.domElement; },
    init(el) {
      box = el;
      ren = new T.WebGLRenderer({antialias:true, alpha:true}); ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
      ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.domElement.className = 'feet'; box.append(ren.domElement);
      scene = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, .1, 60); scene.environment = surroundings();
      scene.add(new T.HemisphereLight('#fff6e6', '#2b6b6b', .22));
      const sun = new T.DirectionalLight('#fff1da', .95); sun.position.set(-3.2, 7.5, 3.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0005; sun.shadow.normalBias = .02;
      Object.assign(sun.shadow.camera, {left:-4, right:4, top:5, bottom:-4, near:1, far:18}); scene.add(sun);
      const floor = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({opacity:.34})); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
      const cloth = new T.MeshStandardMaterial({color:col('#1d1b1b'), roughness:.9, envMapIntensity:.6, side:T.DoubleSide, transparent:true});
      cloth.onBeforeCompile = sh => {                              // the leg fades out above, it is not cut off
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUp = position.y;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= 1. - smoothstep(2.45, 3.3, vUp);');
      };
      const mats = {skin:skin(), cloth, band:new T.MeshStandardMaterial({color:col('#8d7a5c'), roughness:1}), cord:new T.MeshStandardMaterial({color:col('#b9a684'), roughness:.95, envMapIntensity:.6})}, geo = shape();
      feet = {R:make('R', geo, mats), L:make('L', geo, mats)}; this.letters = [letter('R', -GAP - 1.42), letter('L', GAP + 1.42)];
      ring = new T.Mesh(new T.RingGeometry(.88, 1, 72), new T.MeshBasicMaterial({color:'#ffd66b', transparent:true, side:T.DoubleSide, depthWrite:false})); ring.rotation.x = -Math.PI / 2; ring.position.y = .02; ring.visible = false; scene.add(ring);
      ctl = new T.OrbitControls(cam, ren.domElement); ctl.enablePan = false; ctl.enableZoom = false; ctl.minPolarAngle = .15; ctl.maxPolarAngle = 1.5; ctl.addEventListener('change', () => dirty = true); ren.domElement.style.touchAction = 'pan-y';
      this.view('mine'); new ResizeObserver(fit).observe(box); fit(); this.ok = true;
    },
    view(k) { cam.position.copy(VIEWS[k][0]); ctl.target.copy(VIEWS[k][1]); ctl.update(); for (const l of this.letters) { l.rotation.z = k === 'mine' ? Math.PI : 0; } dirty = true; },
    // now, next: steps. last: {R, L}, how each foot struck last. u: 0 to 1 between them, sec: how long that takes, age: seconds since the last strike
    pose(now, next, last, u, sec, age, calm) {
      if (calm) u = u < 1 ? 0 : 1;
      for (const s of ['R', 'L']) {
        const base = last[s] === 'h' ? HEEL : FLAT, goes = next && next[0] === s, to = next && next[1] === 'h' ? HEEL : FLAT;
        place(feet[s], goes ? move(base, to, clamp(u), sec) : base);
        const hit = now && now[0] === s && age >= 0 && age < .3 && !calm; if (hit || feet[s].shook) { feet[s].bells.shake(hit ? .05 * (1 - age / .3) : 0, age); feet[s].shook = hit; }
      }
      const on = now && now !== '-' && age >= 0 && age < .34; ring.visible = !!on;
      if (on) { const k = age / .34, h = now[1] === 'h'; ring.position.x = feet[now[0]].home + Math.sign(feet[now[0]].home) * (h ? -.05 : .16); ring.position.z = h ? -.42 : .72; const r = (h ? .7 : 1.75) * (.5 + .5 * k); ring.scale.set(r * (h ? 1 : .62), r, 1); ring.material.opacity = (1 - k) * .95; }
      dirty = true;
    },
    draw() { if (dirty && scene) { dirty = false; ren.render(scene, cam); } }
  };
})();
