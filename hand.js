// Builds one posable hand from the model in hands.js: skin with alta, bangles, sleeve and jointed fingers.
window.HandKit = (() => {
  const T = window.THREE, D = Math.PI / 180, S = 12;
  const FINGERS = ['index', 'middle', 'ring', 'pinky'], ALL = ['thumb', ...FINGERS];
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const tipOn = {value:-1};                                // which fingertip is counting: 0 index to 3 little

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

  async function make(side) {
    const gltf = await new Promise((ok, no) => new T.GLTFLoader().parse(Uint8Array.from(atob(HANDS[side]), c => c.charCodeAt(0)).buffer, '', ok, no));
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
    const wz = .062 * S, add = (g, c, z, o = {}) => { const k = new T.Mesh(g, new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(), roughness:.8, ...o})); k.position.set(0, -.02, z); k.castShadow = k.receiveShadow = true; hand.add(k); return k; };
    const sleeve = add(new T.CylinderGeometry(.46, .95, 9.4, 40, 1, true), '#fbf7ec', wz + 5.12, {side:T.DoubleSide}); sleeve.rotation.x = -Math.PI / 2; sleeve.scale.set(1, 1, .82);
    const cuff = add(new T.CylinderGeometry(.475, .5, .3, 40, 1, true), '#e2a72e', wz + .58, {metalness:.1, roughness:.45, side:T.DoubleSide}); cuff.rotation.x = -Math.PI / 2; cuff.scale.set(1, 1, .82);
    [['#e2a72e',.07],['#c1121f',.17],['#e2a72e',.27],['#c1121f',.36]].forEach(([c, z]) => { const b = add(new T.TorusGeometry(.4, .042, 12, 48), c, wz + z, {metalness:c === '#c1121f' ? .1 : .25, roughness:.28}); b.scale.set(1.02, .78, 1); });
    return hand;
  }

  return {make, FINGERS, ALL, tipOn, S};
})();
