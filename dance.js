// A drawn Kathak dancer, full length, dancing lasya in a moonlit garden. Original artwork and music.
// draw(beat) returns one frame, so the picture always follows the music's own clock.
window.Dance = (() => {
  const BPM = 96, END = 72, D = Math.PI / 180, f = n => n.toFixed(1), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = u => u * u * (3 - 2 * u), S = Math.sin, C = Math.cos;
  // hands: five finger directions (thumb to little) from the palm, their length, and how closed
  const HAND = {alapadma:[[-78, 12], [-42, 16], [-12, 18], [18, 17], [50, 14]], pataka:[[-24, 9], [-5, 17], [0, 19], [4, 18], [9, 15]], hamsasya:[[-14, 14], [-6, 13], [18, 17], [36, 17], [56, 14]], flute:[[-52, 13], [30, 13], [36, 14], [42, 13], [-2, 15]]};
  // arms are given as [upper arm, forearm, hand] in degrees: 0 points right, 90 down, -90 up. R and L are the sides of the picture.
  const P = {
    rest:{R:[72, 105, 95], L:[108, 75, 85], rh:'pataka', lh:'pataka'},
    thaat:{R:[-4, -9, -24], L:[-122, -62, -18], rh:'hamsasya', lh:'alapadma'},
    chest:{R:[62, 196, 232], L:[118, -16, -52], rh:'hamsasya', lh:'hamsasya'},
    right:{R:[-6, -16, -40], L:[118, -16, -52], rh:'alapadma', lh:'hamsasya'},
    left:{R:[62, 196, 232], L:[186, 196, 220], rh:'hamsasya', lh:'alapadma'},
    up:{R:[-52, -112, -140], L:[-128, -68, -40], rh:'alapadma', lh:'alapadma'},
    veil:{R:[38, -118, -98], L:[128, 34, 10], rh:'hamsasya', lh:'pataka'},
    veil2:{R:[8, -62, -40], L:[128, 34, 10], rh:'hamsasya', lh:'pataka'},
    flute:{R:[28, -128, -166], L:[52, -48, -78], rh:'flute', lh:'flute'},
    open:{R:[4, -6, -16], L:[176, 186, 196], rh:'pataka', lh:'pataka'},
    spin:{R:[-32, -72, -86], L:[166, 186, 200], rh:'alapadma', lh:'pataka'},
    last:{R:[-58, -104, -128], L:[172, 184, 206], rh:'alapadma', lh:'hamsasya'}
  };
  const KEYS = [[0,'rest'],[2,'rest'],[5,'thaat'],[16,'thaat'],[18,'chest'],[19.5,'chest'],[21,'right'],[22.5,'right'],[24,'chest'],[25.5,'left'],[27,'left'],[28.5,'chest'],[30.5,'up'],[32,'up'],[34,'veil'],[35.5,'veil2'],[37,'veil'],[38.5,'veil2'],[40,'veil'],[42,'flute'],[47,'flute'],[48.5,'chest'],[50.5,'open'],[52,'open'],[53.5,'spin'],[62.6,'spin'],[64,'last'],[80,'last']];
  const mix = (a, b, u) => a + (b - a) * u;
  function pose(b) {
    let i = 0; while (i < KEYS.length - 2 && b >= KEYS[i + 1][0]) i++;
    const p = P[KEYS[i][1]], q = P[KEYS[i + 1][1]], u = ease(clamp((b - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])));
    const late = ease(clamp(u * 1.3 - .3));                  // the wrist follows the elbow, which follows the shoulder
    const arm = k => [mix(p[k][0], q[k][0], u), mix(p[k][1], q[k][1], mix(u, late, .5)), mix(p[k][2], q[k][2], late)];
    const hand = k => HAND[p[k]].map((v, j) => [mix(v[0], HAND[q[k]][j][0], late), mix(v[1], HAND[q[k]][j][1], late)]);
    return {R:arm('R'), L:arm('L'), rh:hand('rh'), lh:hand('lh')};
  }
  const win = (b, a, z, r = 1) => ease(clamp((b - a) / r)) * ease(clamp((z - b) / r));
  // five turns between beats 53 and 63.6, starting and ending softly
  const TURNS = 5, spinAt = b => { const u = clamp((b - 52.6) / 11.2); return 360 * TURNS * (u < .12 ? u * u / .24 / .88 : u > .88 ? 1 - (1 - u) ** 2 / .24 / .88 : (u - .06) / .88); };
  const rate = b => (spinAt(b + .15) - spinAt(b - .15)) / .3 / 185;     // about 1 at full speed
  const rootX = b => 480 + 96 * (ease(clamp((b - 32) / 8)) * -1 + ease(clamp((b - 40.5) / 7)) * 1) + 5 * S(b * Math.PI / 4) * win(b, 3, 52, 2);

  function hand(cfg, x, y, a, flip) {
    const s = cfg.map(([d, l], j) => { const r = d * D * flip, bx = 7.5 * C(r * .55) + 1, by = 7.5 * S(r * .55), tx = bx + l * C(r), ty = by + l * S(r), mx = mix(bx, tx, .62), my = mix(by, ty, .62), w = j ? 4.6 : 5;
      return `<path d="M${f(bx)} ${f(by)}L${f(tx)} ${f(ty)}" stroke="#d0905f" stroke-width="${w}"/><path d="M${f(mx)} ${f(my)}L${f(tx)} ${f(ty)}" stroke="#c0162d" stroke-width="${w}"/>`; }).join('');
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)})" stroke-linecap="round"><path d="M-3 -4.5Q6 -8 11 -4.500Q14 0 11 4.500Q6 8 -3 4.500z" fill="#d0905f"/>${s}<circle cx="6.500" cy="0" r="3" fill="#c0162d"/></g>`;
  }
  function arm(p, cfg, sx, sy, side) {
    const [a, b, c] = p, ex = sx + 50 * C(a * D), ey = sy + 50 * S(a * D), wx = ex + 47 * C(b * D), wy = ey + 47 * S(b * D);
    const at = (u, w, col) => `<path d="M${f(mix(ex, wx, u))} ${f(mix(ey, wy, u))}l${f((wx - ex) * .035)} ${f((wy - ey) * .035)}" stroke="${col}" stroke-width="${w}" stroke-linecap="butt"/>`;
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${f(ex)} ${f(ey)}L${f(wx)} ${f(wy)}" stroke="#d0905f" stroke-width="11.5"/><path d="M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}l${f((wx - ex) * .16)} ${f((wy - ey) * .16)}" stroke="#0f7a68" stroke-width="18"/><path d="M${f(mix(ex, wx, .17))} ${f(mix(ey, wy, .17))}l${f((wx - ex) * .07)} ${f((wy - ey) * .07)}" stroke="#e8b23a" stroke-width="17" stroke-linecap="butt"/>
      ${at(.74, 14, '#e8b23a')}${at(.80, 14, '#c0162d')}${at(.86, 14, '#e8b23a')}${at(.92, 14, '#c0162d')}</g>${hand(cfg, wx, wy, c, side)}`;
  }
  // the skirt is a ring of panels, turned by the same angle as the dancer, so a spin really goes round
  function skirt(b, turn, v, ox) {
    const N = 22, open = clamp(v, 0, 1.15), bob = 2.5 * S(b * Math.PI), W = 74 + 92 * open, H = 196 - 66 * open + bob * .3, ry = 11 + 9 * open;
    const P1 = (a, u) => { const g = u * u * (.55 + .45 * u) * (1 - .25 * open) + u * .25 * open, w = 20 + (W - 20) * mix(Math.pow(u, .9), g, .45 - .35 * open), fold = 4.500 * S(a * 11 + b * .4) * u, y = H * u * (1 - .12 * open * (1 - u) * 4); return [ox * u * u + (w + fold) * C(a), y + ry * u * S(a) + 3.500 * u * S(a * 5 + b * 1.3) * (.3 + open)]; };
    const panel = (i, front) => {
      const a0 = turn + i / N * 2 * Math.PI, a1 = turn + (i + 1) / N * 2 * Math.PI, m = (a0 + a1) / 2; if ((S(m) > 0) !== front) return '';
      const us = [0, .2, .4, .6, .8, 1], band = (u0, u1) => { const q = us.filter(u => u > u0 && u < u1), e = [u0, ...q, u1]; return 'M' + e.map(u => P1(a0, u).map(f).join(' ')).join('L') + 'L' + e.reverse().map(u => P1(a1, u).map(f).join(' ')).join('L') + 'z'; };
      const lit = .5 + .5 * C(m + .9), base = i % 2 ? [206, 26, 70] : [164, 12, 56], col = base.map(c => Math.round(c * (front ? .72 + .42 * lit : .42))), gold = [236, 180, 62].map(c => Math.round(c * (front ? .78 + .3 * lit : .45)));
      const [dx, dy] = P1(m, .66);
      return `<path d="${band(0, 1)}" fill="rgb(${col})" stroke="rgb(${col})" stroke-width=".7"/><path d="${band(.83, .945)}" fill="rgb(${gold})" stroke="rgb(${gold})" stroke-width=".6"/><path d="${band(.965, 1)}" fill="rgb(${gold})"/>${front && Math.abs(C(m)) < .93 ? `<circle cx="${f(dx)}" cy="${f(dy)}" r="${f(2.600 * Math.sqrt(1 - C(m) ** 2))}" fill="#f2c34d"/>` : ''}`;
    };
    const order = [...Array(N).keys()].sort((x, y) => Math.abs(C(turn + (y + .5) / N * 2 * Math.PI)) - Math.abs(C(turn + (x + .5) / N * 2 * Math.PI)));
    return [order.map(i => panel(i, false)).join(''), order.map(i => panel(i, true)).join(''), H];
  }
  // the odhni streams behind: each point remembers where the dancer was a moment ago
  function scarf(b, v, side, turn) {
    const pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12, lag = b - u * .55, dx = (rootX(lag) - rootX(b)) * 1.1, a = turn - u * 1.9 * clamp(v) + (side > 0 ? 0 : Math.PI), r = (24 + 128 * u) * clamp(v), fall = 1 - clamp(v) * .74;
      pts.push([dx + side * (24 + 26 * u + 7 * S(b * 1.1 - u * 4) * u) * (1 - clamp(v)) + r * C(a), -62 + 205 * u * fall + 10 * S(b * 1.5 - u * 5) * u * (1 + v) + 26 * S(a) * u * clamp(v), 7 + 15 * u]); }
    const n = pts.map((p, i) => { const q = pts[Math.min(12, i + 1)], o = pts[Math.max(0, i - 1)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return [-(q[1] - o[1]) / l * p[2], (q[0] - o[0]) / l * p[2]]; });
    const A = pts.map((p, i) => f(p[0] + n[i][0]) + ' ' + f(p[1] + n[i][1])), B = pts.map((p, i) => f(p[0] - n[i][0]) + ' ' + f(p[1] - n[i][1]));
    const near = S(turn - .9 * clamp(v) + (side > 0 ? 0 : Math.PI)) > 0;
    return [near, `<path d="M${A.join('L')}L${[...B].reverse().join('L')}z" fill="#f0a72e" opacity=".9"/><path d="M${A.join('L')}" fill="none" stroke="#c0162d" stroke-width="3"/><path d="M${B.join('L')}" fill="none" stroke="#fbd98a" stroke-width="2"/>`];
  }
  function dancer(b) {
    const p = pose(b), T = spinAt(b), v = clamp(rate(b)), turn = T * D, face = C(turn), x = rootX(b), beat = Math.floor(b), u = b - beat;
    // breath, wrists and sway
    const breath = S(b * Math.PI / 4), thaat = win(b, 5, 16.500), kasak = win(b, 17, 33), gat = win(b, 32.500, 48.500), end = ease(clamp((b - 63.500) / .8));
    p.R[0] += 2 * breath * thaat; p.L[0] -= 2 * breath * thaat; p.R[2] += 20 * S(b * Math.PI) * (kasak + .5 * thaat); p.L[2] -= 20 * S(b * Math.PI) * (kasak + .4 * thaat);
    const lean = 3 * S(b * Math.PI / 4) * kasak + 3.500 * S(b * Math.PI / 2) * gat - 5 * end * 1, dip = (gat + win(b, 48, 53)) * 3.500 * Math.abs(S(b * Math.PI)) + 1.500 * breath + 5 * win(b, 63, 64.500, .5);
    const sx = (Math.sign(face) || 1) * Math.max(.34, Math.abs(face)), back = face < 0 && v > .05;
    // the head holds one spot for as long as it can, then whips round
    const a = ((T % 360) + 360) % 360, yaw = v < .03 ? 0 : a < 75 ? -a / 75 : a > 285 ? (360 - a) / 75 : 9, slide = win(b, 8, 15.500) * 24 * S((b - 8) * Math.PI / 2);
    const look = {nx:slide + 3 * breath * thaat, smile:.55 + .25 * end + .2 * gat, brow:.2 + .3 * win(b, 15.200, 17.500, .5), lid:.18 + .16 * thaat + .22 * win(b, 33.500, 35.200, .6) + .22 * win(b, 36.500, 38.200, .6), tilt:-lean * .6 + 5 * S(b * Math.PI / 4) * kasak + 7 * win(b, 41, 48) - 7 * end,
      px:.85 * win(b, 4.500, 8) - .9 * win(b, 15, 17.500, .5) + .8 * win(b, 20, 23.500) - .8 * win(b, 24.500, 28) + .7 * win(b, 34.500, 40) + .5 * end, py:.25 * win(b, 41, 48) - .3 * win(b, 29.500, 32.500), yaw:v > .03 ? clamp(yaw, -1, 1) * 1.05 : .5 * win(b, 5, 8) - .55 * win(b, 15, 17.500, .5) + .4 * win(b, 20, 23.500) - .4 * win(b, 24.500, 28) + .35 * win(b, 41, 48) + .35 * end, pitch:-.2 * win(b, 29.500, 32.500) - .2 * end};
    const [bk, fr, H] = skirt(b, turn, v, (rootX(b - .4) - x) * .9 + 5 * S(b * Math.PI / 2 - .8) * (gat + kasak * .5));
    const stepOn = b > 31.500 && b < 63.500 ? 1 : 0, foot = s => { const mine = (beat + (s > 0 ? 1 : 0)) % 2, up = stepOn * mine * S(u * Math.PI) * 9, w = v > .05 ? 9 * C(turn + (s > 0 ? 0 : Math.PI)) : s * 13; return `<g transform="translate(${f(w)} ${f(231 - up)})"><path d="M-9-135h18l-3 127h-12z" fill="#e8b23a"/><g fill="#b9791a"><path d="M-9-22h18v14h-18z"/></g><g fill="#ffe08a">${[-7, -2.300, 2.300, 7].map(q => `<circle cx="${q}" cy="-18.500" r="2.500"/><circle cx="${q}" cy="-11.500" r="2.500"/>`).join('')}</g><path d="M-6-8h12l${s * 4 + 1} 7q1 4-3 4h-15q-4 0-2-4z" fill="#d0905f"/><path d="M${s * 3 - 7} 3h15q4-1 2-4h-19q-2 4 2 4z" fill="#c0162d"/></g>`; };
    const torso = `<path d="M-30-66Q-15-74-8-76H8Q15-74 30-66Q30-44 21-22L20 4H-20L-21-22Q-30-44-30-66Z" fill="#0f7a68"/>${back ? `<path d="M-20-72Q0-50 20-72" fill="none" stroke="#e8b23a" stroke-width="3"/>` : `<path d="M-15-73Q0-46 15-73L8-77H-8z" fill="#d0905f"/><path d="M-15-73Q0-46 15-73" fill="none" stroke="#e8b23a" stroke-width="4"/><path d="M-11-73Q0-57 11-73" fill="none" stroke="#c0162d" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><path d="M-29-66Q-6-40 20 0L8 2Q-14-30-30-50z" fill="#f0a72e"/><path d="M-29-66Q-6-40 20 0" fill="none" stroke="#c0162d" stroke-width="2.500"/>`}
      <path d="M-21-3H21V7H-21z" fill="#e8b23a"/><path d="M-21 2H21" stroke="#c0162d" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`;
    const headSvg = yaw === 9 ? `<g transform="translate(0 6) scale(.9)"><path d="M0-96C-24-96-33-78-32-54-32-38-36-26-42-16-28-10-14-12 0-12S28-10 42-16C36-26 32-38 32-54 33-78 24-96 0-96z" fill="#a51027"/><path d="M-40-17Q0-6 40-17" fill="none" stroke="#e8b23a" stroke-width="3"/><path d="M0-94V-14" stroke="#7d0a1e" stroke-width="2" opacity=".6"/></g>` : `<g transform="translate(${f(-160 * .4)} ${f(-240 * .4)}) scale(.4)">${Face.head(look, b / BPM * 60)}</g>`;
    const R = arm(p.R, p.rh, 27, -60, 1), L = arm(p.L, p.lh, -27, -60, -1), over = b > 32.500 && b < 49.500 || b > 16.500 && b < 30, s1 = scarf(b, v, 1, turn), s2 = scarf(b, v, -1, turn), far = [s1, s2].filter(q => !q[0]).map(q => q[1]).join(''), close = [s1, s2].filter(q => q[0]).map(q => q[1]).join('');
    const arms = `<g transform="scale(${f(sx * 100) / 100} 1)">`, headUp = `<g transform="translate(0 ${f(-68)}) rotate(${f(lean * .3)})">`;
    return `<ellipse cx="${f(x)}" cy="497" rx="${f(70 + 50 * v)}" ry="9" fill="#1a0b2c" opacity=".45"/><g transform="translate(${f(x)} ${f(262 + dip)})">
      <g transform="translate(0 ${f(-dip)})">${foot(-1)}${foot(1)}</g>${v > .1 ? far : s1[1] + s2[1]}${bk}
      <g transform="rotate(${f(lean)})">${over || back ? '' : arms + R + L + '</g>'}<g transform="scale(${f(Math.max(.62, Math.abs(face)) * 100) / 100} 1)">${torso}</g></g>${fr}
      <g transform="rotate(${f(lean)})"><path d="M-7-80h14v12q-7 6-14 0z" fill="#bd7c52"/>${headUp}${headSvg}</g>${over || back ? arms + R + L + '</g>' : ''}${v > .1 ? close : ''}</g></g>`;
  }

  // --- the garden ---
  let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const stars = Array.from({length:70}, () => [rnd() * 960, rnd() * 230, .5 + rnd() * 1.3, rnd() * 9]), petals = Array.from({length:34}, () => [rnd() * 960, rnd() * 600, 9 + rnd() * 12, rnd() * 9, .6 + rnd() * .7, rnd() < .5 ? '#ff9db0' : '#ffd0a0']);
  const leaf = (x, y, r, c) => Array.from({length:26}, (_, i) => { const a = rnd() * 6.300, q = Math.sqrt(rnd()) * r; return `<circle cx="${f(x + q * C(a))}" cy="${f(y + q * S(a) * .66)}" r="${f(13 + rnd() * 17)}" fill="${c[i % c.length]}"/>`; }).join('');
  const blossom = (x, y, r, n) => Array.from({length:n}, () => { const a = rnd() * 6.300, q = Math.sqrt(rnd()) * r; return `<circle cx="${f(x + q * C(a))}" cy="${f(y + q * S(a) * .66)}" r="${f(2 + rnd() * 2.600)}" fill="${rnd() < .6 ? '#ffb3c4' : '#ffe1ea'}"/>`; }).join('');
  const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[-62, 62, -36, 36, -12, 12].map((a, i) => `<path transform="rotate(${a})" d="M0 0C-9-12-7-26 0-34 7-26 9-12 0 0z" fill="${['#d9527d', '#d9527d', '#ec7a9b', '#ec7a9b', '#ffc2d2', '#ffc2d2'][i]}"/>`).join('')}</g>`;
  const pillar = x => `<g transform="translate(${x} 0)"><path d="M-23 120h46v356h-46z" fill="url(#mar)"/><path d="M-23 120h9v356h-9z" fill="#fff" opacity=".12"/><path d="M-32 470h64v20h-64zM-28 456h56v14h-56zM-30 112h60v14h-60z" fill="#e9b7a4"/><path d="M-23 206h46M-23 400h46" stroke="#d98a6a" stroke-width="5"/>${[245, 290, 335].map(y => `<g transform="translate(0 ${y})"><path d="M0-15Q9-6 0 6Q-9-6 0-15z" fill="#c43d5a"/><path d="M0 4C-9 4-13-3-13-8-6-7-1-3 0 4 1-3 6-7 13-8 13-3 9 4 0 4z" fill="#d98a2e"/><path d="M0 6v14" stroke="#3f8f6a" stroke-width="2.500"/></g>`).join('')}</g>`;
  const garland = (x0, x1, y, d) => Array.from({length:Math.round((x1 - x0) / 11) + 1}, (_, i, a) => { const u = i / Math.round((x1 - x0) / 11); return `<circle cx="${f(mix(x0, x1, u))}" cy="${f(y + d * 4 * u * (1 - u))}" r="6.500" fill="${i % 3 ? '#f59a1b' : '#ffcf3f'}"/>`; }).join('');
  const peacock = `<g transform="translate(196 408)"><path d="M-6 8C-40 34-88 62-128 74-96 40-60 6-14-12z" fill="#0f6f66"/>${[[-34, 20], [-54, 34], [-76, 47], [-98, 60], [-44, 6], [-66, 20], [-88, 38]].map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(-32)"><ellipse rx="9" ry="6" fill="#c9a227"/><ellipse rx="6" ry="4" fill="#1aa39a"/><ellipse rx="3" ry="2.200" fill="#1c2f8a"/></g>`).join('')}<path d="M-22-8C-6-24 12-18 14-40 14-58 24-66 33-62 40-58 38-50 34-48 38-26 28 10 2 16-12 18-24 6-22-8z" fill="#1b4fae"/><path d="M36-60l13 5-13 4z" fill="#e0c07a"/><circle cx="31" cy="-57" r="2" fill="#fff"/><path d="M29-64l-6-15M31-65v-17M33-64l7-14" stroke="#1b4fae" stroke-width="1.600"/><g fill="#28b5a8"><circle cx="23" cy="-81" r="2.600"/><circle cx="31" cy="-84" r="2.600"/><circle cx="40" cy="-79" r="2.600"/></g><path d="M0 16v20M10 14v22" stroke="#8a6a3a" stroke-width="3"/></g>`;
  const SCENE = `<defs>${Face.SKIN}<linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#1b1548"/><stop offset=".42" stop-color="#5a2a78"/><stop offset=".72" stop-color="#d5587a"/><stop offset="1" stop-color="#ffb56b"/></linearGradient><linearGradient id="mar" x2="1"><stop offset="0" stop-color="#ffe0cc"/><stop offset=".55" stop-color="#f3b9a2"/><stop offset="1" stop-color="#b86f76"/></linearGradient><linearGradient id="flo" x2="0" y2="1"><stop offset="0" stop-color="#e9a48f"/><stop offset="1" stop-color="#8d3f63"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".25" stop-color="#ffd27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient><radialGradient id="moon"><stop offset="0" stop-color="#fffbe6"/><stop offset=".42" stop-color="#fff1bd"/><stop offset=".46" stop-color="#ffe9a8" stop-opacity=".4"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient><linearGradient id="wat" x2="0" y2="1"><stop offset="0" stop-color="#e67c8c"/><stop offset="1" stop-color="#4a2f7c"/></linearGradient></defs>
    <path d="M0 0h960v540H0z" fill="url(#sky)"/>${stars.map(([x, y, q, k]) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(q)}" fill="#fff" opacity="${f(.4 + .06 * k)}"/>`).join('')}<circle cx="610" cy="132" r="150" fill="url(#moon)"/>
    <g fill="#6d3b7e" opacity=".85"><path d="M230 372v-64h26v-30q18-34 36 0v30h38v-52q26-46 52 0v52h40v-26q16-30 32 0v26h60v-40q24-44 48 0v40h40v-30q18-34 36 0v30h40v-22q14-28 28 0v86z"/><path d="M273 262v-14M356 236v-18M438 258v-12M538 226v-18M632 254v-14" stroke="#6d3b7e" stroke-width="4"/></g><g fill="#ffcf7a">${[[250, 340], [350, 320], [362, 320], [440, 338], [536, 326], [548, 326], [640, 336], [700, 344]].map(([x, y]) => `<path d="M${x} ${y}v-8q4-7 8 0v8z"/>`).join('')}</g>
    <path d="M0 366h960v60H0z" fill="url(#wat)"/><g stroke="#ffe3b0" stroke-width="2" opacity=".5"><path d="M560 380h100M575 390h70M590 400h40M585 411h55M300 384h50M330 404h70M720 392h60"/></g>${lotus(330, 404, .55)}${lotus(386, 416, .7)}${lotus(690, 412, .7)}${lotus(748, 400, .5)}
    <path d="M118 440C126 350 104 300 128 210L148 212C136 300 152 360 152 440z" fill="#4a2440"/><path d="M842 440C834 350 856 300 832 210L814 214C826 300 810 360 808 440z" fill="#4a2440"/>${leaf(120, 178, 128, ['#1f5f55', '#2c7a62', '#174a4b'])}${blossom(120, 178, 132, 60)}${leaf(850, 172, 124, ['#1f5f55', '#2c7a62', '#174a4b'])}${blossom(850, 172, 128, 60)}
    <path d="M0 424h960v116H0z" fill="url(#flo)"/><g stroke="#fff" opacity=".17" stroke-width="1.500"><path d="M0 446h960M0 478h960M0 520h960M480 424v116M400 424L300 540M560 424L660 540M320 424L120 540M640 424L840 540M240 424L-60 540M720 424L1020 540"/></g>
    <g transform="translate(480 498) scale(1 .2)" fill="none">${[0, 1, 2].map(k => Array.from({length:16}, (_, i) => `<path transform="rotate(${i * 22.500 + k * 11.200})" d="M0-${120 + k * 52}q18-24 0-50-18 26 0 50z" fill="${['#f0a72e', '#c0305a', '#fff0d8'][k]}" opacity=".8"/>`).join('')).join('')}</g>
    ${peacock}${pillar(34)}${pillar(926)}<path d="M0 0h960v126H902Q896 78 840 66 760 62 700 44 580 20 480 14 380 20 260 44 200 62 120 66 64 78 58 126H0z" fill="url(#mar)"/><path d="M58 126Q64 78 120 66 200 62 260 44 380 20 480 14 580 20 700 44 760 62 840 66 896 78 902 126" fill="none" stroke="#d98a2e" stroke-width="5"/>${garland(66, 270, 74, 40)}${garland(270, 480, 46, 30)}${garland(480, 690, 46, 30)}${garland(690, 894, 74, 40)}`;
  const LAMPS = [[166, 150, 74], [794, 150, 74], [270, 104, 52], [690, 104, 52]], DIYA = [[250, 470], [330, 516], [630, 516], [710, 470], [130, 506], [830, 506]];
  function air(b) {
    const t = b / BPM * 60, burst = clamp((b - 63.800) / 1.200), fl = (i, s) => .82 + .18 * S(t * s + i * 2.100);
    return LAMPS.map(([x, y, r], i) => { const a = 2.500 * S(t * .8 + i); return `<g transform="rotate(${f(a)} ${x} 60)"><path d="M${x} 60V${y - 14}" stroke="#a96b2a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${f(r * fl(i, 3.100))}" fill="url(#glow)"/><path d="M${x - 11} ${y - 14}h22l5 12-6 16h-20l-6-16z" fill="#d98a2e"/><path d="M${x - 7} ${y - 9}h14l3 8-4 10h-12l-4-10z" fill="#fff0b8"/></g>`; }).join('')
      + DIYA.map(([x, y], i) => `<circle cx="${x}" cy="${y - 10}" r="${f(26 * fl(i, 7.300))}" fill="url(#glow)"/><path d="M${x} ${y - 5}q-5-8 0-${f(15 * fl(i, 9))} 5 ${f(7 * fl(i, 9))} 0 ${f(15 * fl(i, 9))}z" fill="#fff6c9"/><path d="M${x - 12} ${y - 5}h24q-3 9-12 9t-12-9z" fill="#b4552d"/>`).join('')
      + petals.map(([x, y, s, k, z, c], i) => { const yy = (y + t * s * 2.400) % 600 - 30, xx = x + 24 * S(t * .7 + k); return `<path transform="translate(${f(xx)} ${f(yy)}) rotate(${f(t * 60 + k * 50)}) scale(${f(z)})" d="M0-6Q7 0 0 7Q-7 0 0-6z" fill="${c}"/>`; }).join('')
      + (burst > 0 && burst < 1 || b > 65 ? Array.from({length:46}, (_, i) => { const q = (b - 63.900) / BPM * 60, a = i * 2.399, r = (90 + 150 * ((i * 37 % 46) / 46)) * (1 - Math.exp(-q * 2.200)); return `<path transform="translate(${f(rootX(b) + r * C(a) * 1.500)} ${f(290 + r * S(a) * .9 + 42 * q * q * .5)}) rotate(${f(q * 160 + i * 40)})" d="M0-6Q8 0 0 7Q-8 0 0-6z" fill="${['#ff9db0', '#ffd23f', '#fff0e0'][i % 3]}" opacity="${f(clamp(2.600 - q * .55))}"/>`; }).join('') : '');
  }
  const PARTS = [[0, 'Thaat', 'She stands almost still. The breath, the neck and one glance on sam do the dancing.'], [16, 'Kasak', 'The wrists turn softly, and the eyes follow the hands.'], [32, 'Ghunghat', 'Her hand lifts an imagined veil, and she peeps out from behind it.'], [41, 'Murali', 'With no flute in her hands, she becomes Krishna playing.'], [48, 'Chakkar', 'Five turns. The skirt opens like a flower.'], [64, 'Sam', 'Everything lands together.']];
  const part = b => PARTS.reduce((a, p) => b >= p[0] ? p : a);
  return {SCENE, BPM, END, PARTS, part, frame:b => air(b) + dancer(b), dancer, air};
})();
