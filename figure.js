// A drawn dancer, head to foot, for stances, steps, leaps, turns and walks. Each movement is a loop of poses read from the Abhinaya Darpana's descriptions.
window.Figure = (() => {
  // Angles in degrees: 0 points right, 90 down, 180 left. a, b: the legs on the left and right of the picture (the dancer's right and left), as [thigh, shin].
  // r, l: the dancer's right and left arms, as [upper arm, forearm]. air: height of a leap. x: place on the floor. t: on the toes. spin: degrees turned.
  const REST = {a:[94, 91], b:[86, 89], r:[140, 38], l:[40, 142], lean:0, air:0, x:0, t:0, spin:0, z:0};
  const HIPS = {r:[140, 38], l:[40, 142]}, OUT = {r:[172, 184], l:[8, -4]}, CHEST = {r:[118, -8], l:[62, 188]}, SHOULDER = {r:[132, 285], l:[48, -105]}, SIDES = {r:[118, 104], l:[62, 76]};
  const BOW = {r:[176, 14], l:[4, 0]}, HERO = {r:[165, 230], l:[60, 185]}, WINGS = {r:[196, 170], l:[-16, 10]}, UP = {r:[232, 280], l:[-52, -100]};
  const SIT = {a:[146, 62], b:[34, 118]}, CROSS = {a:[92, 58], b:[88, 122], z:1}, KNEEL = {a:[100, 172], b:[80, 8], t:1};
  const flip = p => ({...p, a:p.b.map(x => 180 - x), b:p.a.map(x => 180 - x), r:p.l.map(x => 180 - x), l:p.r.map(x => 180 - x), lean:-(p.lean || 0), x:-(p.x || 0), z:-(p.z || 0)});
  const P = (...o) => Object.assign({}, REST, ...o), pair = p => [p, flip(p)];
  const spin = (p, n = 8) => Array.from({length:n + 1}, (_, i) => ({...p, spin:360 * i / n})), LIFT = {a:[128, 74]}, HIGH = {a:[158, 96]};
  const lunge = P(BOW, {b:[28, 92], a:[122, 116]}), one = P(SIDES, {a:[158, 28]}), kneel1 = P(HIPS, {a:[100, 172], b:[24, 96], t:0});
  const SETS = {
    stances:{sthanaka:[P(HIPS)], ayata:[P(SIT, HIPS)], alidha:[lunge], pratyalidha:[flip(lunge)], prenkhana:[P(CHEST, {b:[46, 50], a:[98, 92]})], prerita:[P({a:[142, 72], b:[38, 108]}, {r:[118, -8], l:[4, -2]})],
      svastika:[P(CROSS, {r:[104, -18], l:[76, 198]})], motita:[P(OUT, {a:[100, 172], b:[52, 100], t:1}), P(OUT, {a:[128, 80], b:[80, 8], t:1})], samasuchi:[P(KNEEL, HIPS)], parshvasuchi:[P(HIPS, {a:[112, 176], b:[30, 112], t:1})],
      samapada:[P(CHEST)], ekapada:[P({...one, r:[118, -8], l:[62, 188]})], nagabandha:[P({a:[84, 50], b:[92, 92], z:1}, {r:[96, -40], l:[84, 220]})], aindra:[P({a:[95, 92], b:[8, 100]}, {l:[52, 20]})], garuda:[P(kneel1, WINGS)], brahma:[P({a:[168, 12], b:[12, 168]}, {r:[128, 52], l:[52, 128]})]},
    steps:{chalana:[P(), P(LIFT)], chankramana:[P(LIFT, {x:-14}), flip(P(LIFT, {x:-14}))], sarana:[P(OUT, {x:-34}), P(OUT, {b:[58, 66], x:-12}), P(OUT, {x:20}), P(OUT, {b:[58, 66], x:34}), P(OUT, {x:34})], vegini:pair(P(SHOULDER, LIFT, {t:1, x:-16})), kuttana:[P(HIGH), P(), P()],
      luthita:[P(CROSS), P({a:[80, 40], b:[88, 122], z:1}), P(CROSS)], lolita:[P(HIGH), P(), P(LIFT), P({a:[118, 100]}), P(LIFT)], vishama:[P(CROSS), P({a:[112, 92], b:[68, 88]}), flip(P(CROSS)), P({a:[112, 92], b:[68, 88]})],
      alaga:[P(SIT, HIPS), P(HIPS, {a:[196, 14], b:[-16, 166], air:62}), P(SIT, HIPS)], kartari:[P(SIT, HIPS), P(HIPS, {a:[104, 70], b:[76, 110], air:44, t:1}), P(CROSS, HIPS)], ashva:[P(OUT, SIT, {x:-34}), P(OUT, {a:[126, 118], b:[22, 60], air:46}), P(OUT, SIT, {x:34}), P(OUT, {x:34})],
      motita:[P(OUT, SIT, {x:-30}), P(OUT, {a:[106, 70], b:[74, 110], air:42}), P(OUT, SIT, {x:30}), P(OUT, {a:[106, 70], b:[74, 110], air:42})], kripalaga:pair(P(CHEST, {a:[118, -40], air:16}))},
    turns:{utpluta:[P(SIT, SIDES), {...P(SHOULDER, {air:58}), spin:180}, {...P(SIT, SIDES), spin:360}], chakra:spin(P(OUT)), garuda:spin(P(WINGS, {a:[100, 172], b:[16, 22]}), 10), ekapada:spin(P(CHEST, {b:[60, 150]})), kunchita:spin(P(SIT, CHEST)), akasha:[P(SIT, OUT), {...P(WINGS, {a:[160, 166], b:[20, 14], air:70}), spin:180}, {...P(SIT, OUT), spin:360}], anga:[...spin(P({a:[108, 94], b:[72, 86]}, SIDES), 6), {...P({a:[108, 94], b:[72, 86]}, UP), spin:360}, {...P({a:[108, 94], b:[72, 86]}, UP), spin:360}]},
    walks:{hamsi:pair(P(SHOULDER, {a:[112, 84], lean:-5, x:-22})), mayuri:pair(P(SHOULDER, {a:[142, 76], t:1, x:-12})), mrigi:[P(OUT, {a:[142, 60], air:18, x:-46, lean:6}), flip(P(OUT, {a:[142, 60], air:18, x:-10, lean:-6})), P(OUT, {a:[142, 60], air:18, x:46, lean:6}), flip(P(OUT, {a:[142, 60], air:18, x:-10, lean:-6}))], gajalila:pair(P(SIDES, {a:[116, 90], lean:-7, x:-26})),
      turangini:[P(HERO, {a:[168, 84], x:-26}), P(HERO, {a:[124, 100], b:[56, 80], air:30, x:0}), P(HERO, {x:26})], simhi:[P(SHOULDER, SIT, {t:1, x:-34}), P(SHOULDER, {a:[118, 122], b:[26, 54], air:42}), P(SHOULDER, SIT, {t:1, x:34})], bhujangi:[P(SIDES, {lean:9, x:-30, a:[108, 92]}), P(SIDES, {lean:-9, x:0, b:[72, 88]}), P(SIDES, {lean:9, x:30, a:[108, 92]}), P(SIDES, {lean:-9, x:0, b:[72, 88]})],
      manduki:[P(CHEST, {a:[164, 40], b:[16, 140], x:-24}), P(CHEST, {a:[128, 80], b:[52, 100], air:32}), P(CHEST, {a:[164, 40], b:[16, 140], x:24})], vira:pair(P({r:[165, 230], l:[60, 185]}, {a:[132, 88], x:-20})), manavi:[P({l:[40, 142], r:[118, -30]}, {a:[116, 90], x:-30}), P({l:[40, 142], r:[118, -30]}, {b:[64, 90], x:30})]}
  };
  SETS.walks.vira[1] = {...SETS.walks.vira[1], r:[165, 230], l:[60, 185]};     // the hands stay as they are while the feet change
  const D = Math.PI / 180, f = n => n.toFixed(1), mix = (a, b, u) => a + (b - a) * u, ease = u => u * u * (3 - 2 * u);
  const between = (p, q, u) => { const o = {}; for (const k in REST) o[k] = Array.isArray(REST[k]) ? p[k].map((v, i) => mix(v, q[k][i], u)) : mix(p[k], q[k], u); return o; };
  const at = (x, y, a, l) => [x + l * Math.cos(a * D), y + l * Math.sin(a * D)], line = (a, b, w, c) => `<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="${c}" stroke-width="${w}"/>`;
  function draw(p, t = 0) {
    const cs = Math.cos(p.spin * D), back = cs < -.02, w = Math.max(.58, Math.abs(cs)), leg = (h, [th, sh]) => { const k = at(h, 0, th, 54), s = at(...k, sh, 52); return [[h, 0], k, s]; };
    const A = leg(-10, p.a), B = leg(10, p.b), low = Math.max(...[A, B].flatMap(l => [l[1][1] + 2, l[2][1] + (p.t ? 13 : 8)])), y = 312 - low - p.air;
    const paint = (l, side) => { const [h, k, s] = l, flat = Math.abs(s[1] - k[1]) < 26, toe = p.t || flat ? `<ellipse cx="${f(s[0])}" cy="${f(s[1] + 7)}" rx="5" ry="9" fill="#d0905f"/><ellipse cx="${f(s[0])}" cy="${f(s[1] + 13)}" rx="4.6" ry="3" fill="#c0162d"/>` : `<ellipse cx="${f(s[0] + side * 6)}" cy="${f(s[1] + 5)}" rx="12" ry="5" fill="#d0905f"/><ellipse cx="${f(s[0] + side * 13)}" cy="${f(s[1] + 6)}" rx="5" ry="3.600" fill="#c0162d"/>`;
      return toe + line(h, k, 26, '#a9761a') + line(k, s, 18, '#a9761a') + line(h, k, 23, '#e8b23a') + line(k, s, 15, '#e8b23a') + `<circle cx="${f(k[0])}" cy="${f(k[1])}" r="9" fill="#e8b23a"/>` + line([mix(k[0], s[0], .8), mix(k[1], s[1], .8)], [mix(k[0], s[0], .98), mix(k[1], s[1], .98)], 18, '#b9791a'); };
    const sho = 25, arm = (s, [u, v]) => { const e = at(s * sho, -56, u, 36), h = at(...e, v, 34); return line([s * sho, -56], e, 14, '#0f7a68') + line(e, h, 9.5, '#d0905f') + line([mix(e[0], h[0], .76), mix(e[1], h[1], .76)], [mix(e[0], h[0], .88), mix(e[1], h[1], .88)], 12, '#e8b23a') + [-32, -8, 16, 40].map(q => line(h, at(...h, v + q, 12), 4, '#d0905f') + line(at(...h, v + q, 8), at(...h, v + q, 12), 4.2, '#c0162d')).join('') + `<circle cx="${f(h[0])}" cy="${f(h[1])}" r="6" fill="#d0905f"/>`; };
    const hem = l => at(l[0][0], 0, 90 + (Math.atan2(l[1][1], l[1][0] - l[0][0]) / D - 90) * .8, 40), ha = hem(A), hb = hem(B);
    const kurta = `<path d="M-26-60Q-10-70 0-70T26-60Q26-36 19-14L22 2L${f(hb[0] + 14)} ${f(hb[1] + 4)}Q0 ${f(Math.max(ha[1], hb[1]) + 12)} ${f(ha[0] - 14)} ${f(ha[1] + 4)}L-22 2-19-14Q-26-36-26-60z" fill="#0f7a68"/><path d="M${f(hb[0] + 14)} ${f(hb[1] + 4)}Q0 ${f(Math.max(ha[1], hb[1]) + 12)} ${f(ha[0] - 14)} ${f(ha[1] + 4)}" fill="none" stroke="#e8b23a" stroke-width="5"/>${back ? '' : '<path d="M-13-67Q0-46 13-67" fill="#d0905f" stroke="#e8b23a" stroke-width="3"/><path d="M-26-60Q-4-34 20-10L10-7Q-14-30-27-46z" fill="#f0a72e"/>'}<path d="M-20-14H20V-5H-20z" fill="#c0162d"/>`;
    const head = back ? '<path d="M0-52C-24-52-28-34-27-14-27-4-30 4-34 10H34C30 4 27-4 27-14 28-34 24-52 0-52z" fill="#a51027"/>' : `<g transform="translate(-56 -86) scale(.35)">${Face.head({smile:.55, lid:.14}, t)}</g>`, legs = p.z > .5 || (p.z > -.5 && p.a[0] > 90 && p.b[0] > 92) ? paint(B, 1) + paint(A, -1) : paint(A, -1) + paint(B, 1), arms = arm(-1, p.r) + arm(1, p.l);
    return `<ellipse cx="${f(170 + p.x)}" cy="322" rx="${f(58 - p.air * .35)}" ry="7" fill="#062f31" opacity=".5"/><g transform="translate(${f(170 + p.x)} ${f(y)}) scale(${f(w * 100 * (back ? -1 : 1)) / 100} 1)" fill="none" stroke-linecap="round">${legs}<g transform="rotate(${f(p.lean)})">${back ? arms : ''}${kurta}<path d="M-6-76h12v14h-12z" fill="#bd7c52"/><g transform="translate(0 -72) scale(${back ? -1 : 1} 1)">${head}</g>${back ? '' : arms}</g></g>`;
  }
  function make(box) {
    box.innerHTML = `<svg viewBox="0 0 340 340" role="img"><defs>${Face.SKIN}</defs><g></g></svg>`;
    const svg = box.firstChild, g = svg.lastChild, calm = matchMedia('(prefers-reduced-motion: reduce)'); let keys = [P()], pace = 620, t0 = 0;
    const tick = n => {
      if (!box.contains(svg)) return;
      const t = calm.matches ? 0 : Math.max(0, n - t0) / pace, round = keys.some(k => k.spin), m = keys.length, i = Math.floor(t) % m, u = t % 1;
      const p = keys[i], q = keys[(i + 1) % m];
      g.innerHTML = draw(round && i === m - 1 ? keys[m - 1] : between(p, q, round && m > 4 ? u : ease(u)), n / 1000); requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return (set, id, label) => { keys = SETS[set][id]; pace = keys.some(k => k.spin) ? (keys.length > 4 ? 190 : 560) : set === 'walks' ? 620 : 700; t0 = performance.now(); svg.setAttribute('aria-label', label); };
  }
  return {make, draw, between, SETS};
})();
