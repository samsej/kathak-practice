// Builds one posable hand from the model in hands.js: skin with red fingertips, nails, bangles, sleeve and jointed fingers.
window.HandKit = (() => {
  const T = window.THREE, D = Math.PI / 180, S = 12;
  const FINGERS = ['index', 'middle', 'ring', 'pinky'], ALL = ['thumb', ...FINGERS];
  const V = (x, y, z) => new T.Vector3(x, y, z), col = c => new T.Color(c).convertSRGBToLinear();
  const tipOn = {value:-1};                                // which fingertip is counting: 0 index to 3 little

  const raw = (s, A) => new A(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer);
  let common;
  function shape(side) {
    const H = HANDS, q = raw(H[side].at, Int16Array), g = new T.BufferGeometry();
    if (!common) {
      const f = raw(H.faces, Uint16Array), idx = {right:[], left:[]};
      for (let i = 0; i < f.length; i += 4) { const [a, b, c, d] = f.subarray(i, i + 4); idx.right.push(a, b, c, a, c, d); idx.left.push(c, b, a, d, c, a); }
      common = {idx, joint:raw(H.joint, Uint8Array), weight:raw(H.weight, Uint8Array), nail:raw(H.nail, Uint8Array), tip:raw(H.tip, Uint8Array), who:raw(H.who, Uint8Array)};
    }
    g.setAttribute('position', new T.BufferAttribute(Float32Array.from(q, v => v * H.scale), 3));
    g.setAttribute('skinIndex', new T.BufferAttribute(common.joint, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(common.weight, 4, true));
    g.setAttribute('nail', new T.BufferAttribute(common.nail, 1, true)); g.setAttribute('tip', new T.BufferAttribute(common.tip, 1, true)); g.setAttribute('who', new T.BufferAttribute(common.who, 1));
    g.setIndex(common.idx[side]); g.computeVertexNormals(); return g;
  }
  function skin(side) {                                    // the same skin as the feet, red fingertips and a red round on the palm
    const m = new T.MeshStandardMaterial({color:col('#ab7a5d'), roughness:.6, envMapIntensity:.55});
    m.customProgramCacheKey = () => 'hand-' + side;
    m.onBeforeCompile = sh => {
      sh.uniforms.uTip = side === 'right' ? tipOn : {value:-1};
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float nail, tip, who;\nvarying float vNail, vTip, vWho;\nvarying vec3 vRest;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRest = position; vNail = nail; vTip = tip; vWho = who;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vNail, vTip, vWho;\nvarying vec3 vRest;\nuniform float uTip;')
        .replace('#include <color_fragment>', `#include <color_fragment>
          float palm = vRest.x * ${side === 'left' ? 1 : -1}.0 + .03, inside = smoothstep(-.012, .012, palm);
          float dot_ = (1. - smoothstep(.0155, .0172, length(vRest.yz - vec2(.004, .012)))) * smoothstep(-.004, .0, palm);
          float spot = .5 + .25 * sin(vRest.y * 110. + 2. * sin(vRest.z * 60.)) + .25 * sin(vRest.z * 130. + 40. * vRest.y);
          float red = smoothstep(.48, .56, vTip), nail = smoothstep(.44, .56, vNail);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .25, .17), .38 * inside + .1 * spot + .25 * smoothstep(.2, .5, vTip));   // pinker on the palm and near the tips
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.27, .012, .025), max(red, dot_) * .95);
          if (uTip > -.5 && abs(vWho - uTip) < .5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .5, .04), red);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.105, .022, .036), nail);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .22, smoothstep(.44, .56, vNail));');
    };
    return m;
  }
  function surroundings(ren) {                             // something for the skin and the gold to reflect
    const s = new T.Scene(), b = (c, p, z) => { const m = new T.Mesh(new T.BoxGeometry(...z), new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(3)})); m.position.set(...p); s.add(m); };
    s.background = new T.Color('#24302e'); b('#fff2d6', [0, 9, 3], [9, .2, 5]); b('#ffd9a0', [-8, 3, 2], [.2, 5, 5]); b('#a9d8d2', [8, 3, -3], [.2, 4, 5]); b('#fff2d6', [0, 3, 9], [5, 2, .2]); b('#5a3a20', [0, -4, 0], [14, .2, 14]);
    const g = new T.PMREMGenerator(ren), t = g.fromScene(s, .03).texture; g.dispose(); return t;
  }

  async function make(side) {
    const model = new T.Group(), hand = new T.Group(), bones = {};
    const list = HANDS.names.map((n, i) => { const b = bones[n] = new T.Bone(); b.name = n; new T.Matrix4().fromArray(HANDS[side].rest[i]).decompose(b.position, b.quaternion, b.scale); model.add(b); return b; });
    const mesh = new T.SkinnedMesh(shape(side), skin(side)); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; model.add(mesh);
    model.updateMatrixWorld(true); mesh.bind(new T.Skeleton(list), new T.Matrix4());
    // to a common frame: fingers -Z, back of the hand +Y, origin mid palm
    const m = side === 'right' ? new T.Matrix4().makeBasis(V(0,1,0), V(0,0,1), V(1,0,0)) : new T.Matrix4().makeBasis(V(0,-1,0), V(0,0,1), V(-1,0,0));
    const frame = new T.Group(); frame.quaternion.setFromRotationMatrix(m); frame.scale.setScalar(S);
    frame.position.copy(V(side === 'right' ? -.03 : .03, 0, -.012).multiplyScalar(S).applyQuaternion(frame.quaternion));
    model.position.set(0, 0, 0); frame.add(model); hand.add(frame); hand.updateMatrixWorld(true);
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
    // full control for mudras. finger: [knuckle, middle joint, sideways]. thumb: [across the palm, in the palm's plane, lift, middle joint, end joint]
    const Y = V(0,1,0), Z = V(0,0,1), m1 = side === 'right' ? 1 : -1, q2 = new T.Quaternion(), q3 = new T.Quaternion();
    const turn = (r, q) => r.b.quaternion.copy(r.local).multiply(r.world.clone().invert().multiply(q).multiply(r.world));
    const hinge = r => X.clone().applyQuaternion(r.world);
    hand.shape = (p, sway = 0) => {
      for (const f of FINGERS) {
        const [a, b, c = 0] = p[f];
        turn(rest[f][1], q2.setFromAxisAngle(Y, c * D * m1).multiply(q3.setFromAxisAngle(X, -a * D)));
        bend(rest[f][2], X, -b * D); bend(rest[f][3], X, -b * .6 * D);
      }
      const t = p.thumb;
      turn(rest.thumb[0], new T.Quaternion().setFromEuler(new T.Euler(t[2] * D, t[1] * D * m1, t[0] * D * m1, 'ZYX')));
      turn(rest.thumb[1], q2.setFromAxisAngle(Yt, sway * D * m1).multiply(q3.setFromAxisAngle(hinge(rest.thumb[1]), -t[3] * D))); bend(rest.thumb[2], hinge(rest.thumb[2]), -t[4] * D);
    };
    // the same joints as plain numbers, so that two poses can be blended: index, index2, indexS, ... thumb (a simple swing), t0 to t4
    hand.fingers = p => {
      const o = {thumb:[p.t0, p.t1, p.t2, p.t3, p.t4]};
      for (const f of FINGERS) o[f] = [p[f], p[f + '2'], p[f + 'S']];
      hand.shape(o, p.thumb);
    };
    hand.joint = (f, n) => chains[f][n].getWorldPosition(V(0,0,0));
    hand.tip = f => chains[f][chains[f].length - 1].getWorldPosition(V(0,0,0));
    // sleeve and bangles
    const wz = .062 * S, add = (g, c, z, o = {}) => { const k = new T.Mesh(g, new T.MeshStandardMaterial({color:col(c), roughness:.9, ...o})); k.position.set(0, -.02, z); k.castShadow = k.receiveShadow = true; hand.add(k); return k; };
    const sleeve = add(new T.CylinderGeometry(.46, .95, 9.4, 40, 1, true), '#1d1b1b', wz + 5.12, {side:T.DoubleSide, envMapIntensity:.45}); sleeve.rotation.x = -Math.PI / 2; sleeve.scale.set(1, 1, .82);
    const cuff = add(new T.CylinderGeometry(.475, .5, .3, 40, 1, true), '#b98a35', wz + .58, {metalness:.78, roughness:.4, side:T.DoubleSide}); cuff.rotation.x = -Math.PI / 2; cuff.scale.set(1, 1, .82);
    [['#c2923a',.07],['#7a1022',.17],['#c2923a',.27],['#7a1022',.36]].forEach(([c, z]) => { const b = add(new T.TorusGeometry(.4, .042, 12, 48), c, wz + z, {metalness:c === '#7a1022' ? .1 : .8, roughness:.3}); b.scale.set(1.02, .78, 1); });
    return hand;
  }

  return {make, surroundings, FINGERS, ALL, tipOn, S};
})();
