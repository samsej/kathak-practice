// A drawn dancer's face that moves: head, eye and neck movements, and the nine rasas. Original artwork.
window.Face = (() => {
  // tilt: head roll in degrees. yaw, pitch: turn and nod, -1 to 1. nx, ny, grow: neck slide, and forward reach.
  // px, py: pupils. lid: 0 wide, 1 closed. low: lower lid raised. brow: height. inner: inner ends up. pinch: brows together. smile, open: mouth.
  const REST = {tilt:0, yaw:0, pitch:0, nx:0, ny:0, grow:0, px:0, py:0, lid:.16, low:0, brow:0, inner:0, pinch:0, smile:.35, open:0, tear:0, shake:0, rage:0, one:0, arch:0};
  const sin = (t, s) => Math.sin(t / s * 2 * Math.PI), cos = (t, s) => Math.cos(t / s * 2 * Math.PI);
  const hold = (t, s, on = .6) => { const u = (t % s) / s, e = x => x * x * (3 - 2 * x); return u < .2 ? e(u / .2) : u < .2 + on ? 1 : e(Math.max(0, 1 - (u - .2 - on) / (.8 - on))); };
  const MOVES = {
    head:{sama:() => ({}), udvahita:t => ({pitch:-hold(t, 4), py:-.4 * hold(t, 4)}), adhomukha:t => ({pitch:hold(t, 4), lid:.16 + .4 * hold(t, 4)}),
      alolita:t => ({yaw:.75 * sin(t, 3.2), pitch:.75 * cos(t, 3.2), tilt:9 * sin(t, 3.2), lid:.45}), dhuta:t => ({yaw:sin(t, 1.6)}), kampita:t => ({pitch:.8 * sin(t, 1.3)}),
      paravritta:t => ({yaw:1.15 * hold(t, 4), lid:.16 + .25 * hold(t, 4)}), utkshipta:t => ({yaw:.65 * hold(t, 3.4), pitch:-.8 * hold(t, 3.4), tilt:-9 * hold(t, 3.4)}), parivahita:t => ({tilt:13 * sin(t, 2.4), nx:5 * sin(t, 2.4)})},
    eyes:{sama:() => ({lid:.08}), alokita:t => ({px:.9 * sin(t, 1.8), py:.85 * cos(t, 1.8), lid:-.12, brow:.4}), sachi:t => ({px:hold(t, 3.4), lid:.26}), pralokita:t => ({px:sin(t, 1.7)}),
      nimilita:t => ({lid:.16 + .42 * hold(t, 5), py:.35 * hold(t, 5)}), ullokita:t => ({py:-hold(t, 3.6), lid:-.05, brow:.35 * hold(t, 3.6)}), anuvritta:t => ({py:sin(t, 1), lid:.05}), avalokita:t => ({py:hold(t, 3.8), lid:.16 + .3 * hold(t, 3.8)})},
    neck:{sundari:t => ({nx:19 * sin(t, 1.7)}), tirashchina:t => { const a = sin(t, 2.4); return {nx:15 * a, ny:-11 * Math.abs(a), tilt:9 * a}; }, parivartita:t => { const a = sin(t, 2.6); return {nx:13 * a, ny:9 * a * a, yaw:.55 * a, tilt:-6 * a}; }, prakampita:t => ({grow:.075 * sin(t, 1.2), ny:3 * sin(t, 1.2)})},
    brows:{utkshepa:t => ({brow:1.3 * hold(t, 3.4), lid:.1 - .2 * hold(t, 3.4)}), patana:t => ({brow:-.8 * hold(t, 3.4), lid:.16 + .16 * hold(t, 3.4)}), bhrukuti:t => ({pinch:hold(t, 3.6), inner:-.5 * hold(t, 3.6), brow:-.2 * hold(t, 3.6), lid:-.1, smile:.35 - .8 * hold(t, 3.6)}),
      chatura:t => ({brow:.45 + .16 * sin(t, 1.6), lid:.24, smile:.7}), kunchita:t => ({arch:hold(t, 3.4), one:.2 * hold(t, 3.4), px:.5 * hold(t, 3.4), smile:.55}), rechita:t => ({one:1.3 * hold(t, 2.8), smile:.6}), sahaja:() => ({})},
    'nine-rasas':{shringara:t => ({smile:.75, brow:.35, lid:.28, px:.45 * hold(t, 4.5), tilt:-6, yaw:-.18}), hasya:t => ({smile:1.15, open:.55 + .12 * sin(t, .5), low:.55, lid:.3, brow:.4, ny:1.6 * sin(t, .5), tilt:3 * sin(t, 2.6)}),
      karuna:t => ({smile:-.7, inner:1, lid:.42, py:.55, pitch:.35, tilt:6, tear:1, ny:.6 * sin(t, 2.8)}), raudra:t => ({smile:-.55, pinch:1, brow:-.3, inner:-.55, lid:-.2, low:.2, pitch:.18, shake:.7, rage:1}),
      vira:t => ({smile:.18, brow:.15, inner:-.35, lid:.05, pitch:-.32}), bhayanaka:t => ({smile:-.45, open:.35, brow:1, inner:.75, lid:-.28, px:.85 * Math.sign(sin(t, 1.5)) * Math.min(1, Math.abs(sin(t, 1.5)) * 4), shake:1, pitch:.1}),
      bibhatsa:t => ({smile:-1, yaw:.75, tilt:7, lid:.42, low:.45, pinch:.7, brow:-.45, px:-.6}), adbhuta:t => ({smile:.25, open:.55, brow:1.25 , lid:-.26, pitch:-.2, tilt:-3}), shanta:t => ({lid:.72, py:.3, smile:.35, ny:1.2 * sin(t, 4.6)})}
  };
  const f = n => n.toFixed(1);
  function draw(p, t, headOnly) {
    const s = 1 + (p.grow || 0), sh = p.shake * sin(t, .11) * 1.1, X = p.yaw * 16, Y = p.pitch * 15;
    const eye = side => {
      const near = 1 - Math.max(0, side * p.yaw) * .28, cx = 160 + side * 28 * near + X, cy = 161 + Y, w = 18.5 * near, up = 15.5 * (1 - p.lid), dn = 8.5 * (1 - p.low * .85), out = side * w;
      const a = `M${f(-out)} 2.5Q${f(-out * .1)} ${f(-up)} ${f(out)} -2.5Q${f(out * .1)} ${f(dn)} ${f(-out)} 2.5Z`, lash = `M${f(-out)} 3Q${f(-out * .1)} ${f(-up - 1.5)} ${f(out)} -3L${f(out * 1.42)} -8.5`;
      const by = -19 - (p.brow + (side > 0 ? p.one : 0)) * 7, bend = side > 0 ? p.arch * 9 : 0, ix = -out * (.95 - p.pinch * .02) + side * -p.pinch * 5, iy = by + 3 - p.inner * 8 + p.pinch * 4;
      const crease = p.lid < .6 ? `<path d="M${f(-out * .8)} ${f(-up * .62 - 4)}Q0 ${f(-up * .8 - 8)} ${f(out * 1.05)} -8" fill="none" stroke="#8d4a2c" stroke-width="1.3" opacity=".55"/>` : '';
      const id = side > 0 ? 'eR' : 'eL';
      return `<g transform="translate(${f(cx)} ${f(cy)})"><clipPath id="${id}"><path d="${a}"/></clipPath><path d="${a}" fill="${p.rage > .1 ? "#f3c0b4" : "#fdf6ec"}"/><g clip-path="url(#${id})"><circle cx="${f(p.px * w * .48)}" cy="${f(-1.5 + p.py * 6)}" r="8.6" fill="#4a2412"/><circle cx="${f(p.px * w * .48)}" cy="${f(-1.5 + p.py * 6)}" r="4.6" fill="#120805"/><circle cx="${f(p.px * w * .48 + 2.6)}" cy="${f(-4.6 + p.py * 6)}" r="1.9" fill="#fff"/><path d="M-26 ${f(-up - 6)}h52v7h-52z" fill="#3a1608" opacity=".22"/></g>${crease}
        <path d="${lash}" fill="none" stroke="#170b08" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M${f(-out)} 2.8Q${f(out * .1)} ${f(dn + .6)} ${f(out)} -2.5" fill="none" stroke="#170b08" stroke-width="1.9"/>
        <path d="M${f(ix)} ${f(iy)}Q${f(out * .1)} ${f(by - 5.5 + p.pinch * 2 - bend)} ${f(out * 1.36)} ${f(by + 5 + Math.max(0, p.inner) * 2)}Q${f(out * .1)} ${f(by - .5 + p.pinch * 2 - bend)} ${f(ix)} ${f(iy + 4.4)}Z" fill="#1d0f0b"/></g>`;
    };
    const mx = 160 + X * 1.08, my = 208 + Y * .9, mw = 15.5 + Math.max(0, p.smile) * 6.5 - p.open * 2, c = p.smile * 6.5, o = p.open * 14;
    const mouth = `<path d="M${f(mx - mw)} ${f(my - c)}Q${f(mx - 7)} ${f(my - 6.5)} ${f(mx)} ${f(my - 3.6)}Q${f(mx + 7)} ${f(my - 6.5)} ${f(mx + mw)} ${f(my - c)}Q${f(mx)} ${f(my + 9.5 + c * .75 + o)} ${f(mx - mw)} ${f(my - c)}Z" fill="#a8182c"/>`
      + (o > 1.5 ? `<path d="M${f(mx - mw * .74)} ${f(my - c * .55 + .5)}Q${f(mx)} ${f(my + 1.5)} ${f(mx + mw * .74)} ${f(my - c * .55 + .5)}Q${f(mx)} ${f(my + 5 + c * .7 + o)} ${f(mx - mw * .74)} ${f(my - c * .55 + .5)}Z" fill="#3b0710"/>${p.smile > .6 ? `<path d="M${f(mx - mw * .66)} ${f(my - c * .5 + 1.2)}Q${f(mx)} ${f(my + 2)} ${f(mx + mw * .66)} ${f(my - c * .5 + 1.2)}Q${f(mx)} ${f(my + 7)} ${f(mx - mw * .66)} ${f(my - c * .5 + 1.2)}Z" fill="#fff"/>` : ''}` : `<path d="M${f(mx - mw)} ${f(my - c)}Q${f(mx)} ${f(my + 1 + c * .55)} ${f(mx + mw)} ${f(my - c)}" fill="none" stroke="#6b0c1c" stroke-width="1.6"/>`);
    const nx = 160 + X * 1.4, ny = 187 + Y * 1.15, hx = X * .35, ht = X * .75;
    const ear = side => `<g transform="translate(${f(160 + side * 61 - X * .55)} ${f(172 + Y * -.25)}) rotate(${f(-p.tilt)})"><circle r="5" fill="#e2a72e"/><path d="M-11 9a11 11 0 0 1 22 0z" fill="#e2a72e"/><path d="M-11 9h22" stroke="#b8142b" stroke-width="2.4"/><g fill="#f6e7bd"><circle cx="-8" cy="14" r="2.6"/><circle cy="15" r="2.8"/><circle cx="8" cy="14" r="2.6"/></g></g>`;
    const head = `<g transform="translate(${f(p.nx + sh)} ${f(p.ny)}) rotate(${f(p.tilt)} 160 235) translate(${f(160 * (1 - s))} ${f(180 * (1 - s))}) scale(${s.toFixed(3)})">
    <path d="M160 50C98 50 74 98 77 160c1 40-9 70-26 98 28 12 52 8 66-8l43-18 43 18c14 16 38 20 66 8-17-28-27-58-26-98 3-62-21-110-83-110z" fill="#b8142b"/><path d="M160 58C104 58 83 102 85 160c1 38-7 66-21 92M160 58c56 0 77 44 75 102-1 38 7 66 21 92" fill="none" stroke="#e2a72e" stroke-width="5"/>
    <path d="M160 74c-46 0-68 34-66 84 1 30 8 52 20 66h92c12-14 19-36 20-66 2-50-20-84-66-84z" fill="#1b0f0d"/>
    <path d="M160 96c-40 0-58 26-57 66 1 45 30 80 57 80s56-35 57-80c1-40-17-66-57-66z" fill="url(#skin)"/>
    <g opacity=".3" fill="#d0523f"><ellipse cx="${f(126 + X)}" cy="${f(190 + Y - Math.max(0, p.smile - .5) * 5)}" rx="12" ry="8"/><ellipse cx="${f(194 + X)}" cy="${f(190 + Y - Math.max(0, p.smile - .5) * 5)}" rx="12" ry="8"/></g>
    <path d="M${f(160 + ht)} ${f(90 + p.pitch * 5)}C${f(128 + hx)} 92 108 112 100 166c-10-46 6-86 60-88 54 2 70 42 60 88-8-54-28-74-60-76z" fill="#1b0f0d"/>
    <path d="M${f(160 + ht)} 80V${f(124 + Y)}" stroke="#e2a72e" stroke-width="2.6"/><g transform="translate(${f(160 + ht)} ${f(128 + Y)})"><path d="M0-9L8 0 0 11-8 0z" fill="#e2a72e"/><circle r="4" fill="#b8142b"/></g>
    ${ear(-1)}${ear(1)}${eye(-1)}${eye(1)}
    <circle cx="${f(160 + X * 1.15)}" cy="${f(145 + Y)}" r="4.6" fill="#b8142b"/>
    <path d="M${f(160 + X * 1.2 - 3)} ${f(164 + Y)}Q${f(nx - 5 + p.yaw * 5)} ${f(ny - 8)} ${f(nx - 8)} ${f(ny + 1)}q8 6 16 0" fill="none" stroke="#8d4a2c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${f(nx - 8.5)}" cy="${f(ny + 3.5)}" r="5.6" fill="none" stroke="#e2a72e" stroke-width="1.7"/><circle cx="${f(nx - 8.5)}" cy="${f(ny + 9)}" r="1.8" fill="#fff"/>
    ${mouth}
    ${p.tear > .05 ? `<path transform="translate(${f(186 + X)} ${f(177 + Y + (t % 3) * 15)})" d="M0-7C5 0 5 6 0 6S-5 0 0-7z" fill="#d9f2ff" stroke="#7fb9d6" opacity="${f(Math.min(1, (3 - t % 3) * 1.4) * p.tear)}"/>` : ''}</g>`;
    return headOnly ? head : `<g transform="translate(0 -24)"><path d="M22 400c0-86 60-100 104-114h68c44 14 104 28 104 114z" fill="#d98a1c"/><path d="M22 400c0-86 60-100 104-114l10 6c-50 16-84 44-84 108zM298 400c0-86-60-100-104-114l-10 6c50 16 84 44 84 108z" fill="#8f0f22"/><path d="M118 292c12 22 72 22 84 0l14 6c-14 36-98 36-112 0z" fill="#c98a5e"/><path d="M106 300c16 34 92 34 108 0" fill="none" stroke="#e2a72e" stroke-width="7"/><path d="M106 300c16 34 92 34 108 0" fill="none" stroke="#b8142b" stroke-width="7" stroke-dasharray="3 11" stroke-linecap="round"/>
    <path d="M${f(137 + p.nx * .55)} ${f(246 + p.ny)}L128 296q32 18 64 0L${f(183 + p.nx * .55)} ${f(246 + p.ny)}z" fill="#bd7c52"/></g>` + head;
  }
  // rasa colours come from the Natyashastra; shanta has none, so it keeps the stage colour
  const BACK = {shringara:'#1d3b36', hasya:'#f4f1e8', karuna:'#8d9197', raudra:'#5e0a16', vira:'#e8c98f', bhayanaka:'#15171a', bibhatsa:'#1f4fa3', adbhuta:'#f0c21c'};
  function make(box) {
    // the colour of the skin stands once at the top of the page: a definition inside a hidden slide is not drawn
    if (!document.getElementById('skin')) document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${SKIN}</defs></svg>`);
    box.innerHTML = `<svg viewBox="-16 26 352 318" role="img" preserveAspectRatio="xMidYMax meet"><g></g></svg>`;
    const svg = box.firstChild, g = svg.lastChild, calm = matchMedia('(prefers-reduced-motion: reduce)');
    let fn = () => ({}), now = {...REST}, t0 = performance.now(), last = t0;
    const step = n => { const t = (n - t0) / 1000, to = {...REST, ...fn(calm.matches ? 1.1 : t)}, k = calm.matches ? 1 : 1 - Math.exp(-(n - last) / 90); last = n; for (const a in to) now[a] += (to[a] - now[a]) * k; g.innerHTML = draw(now, calm.matches ? 1.1 : t); };
    let on = true, first = true; new IntersectionObserver(e => on = e.at(-1).isIntersecting).observe(box);      // only the faces in view move
    const tick = n => { if (!box.isConnected) return; if (on || first) step(n); first = false; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    return (group, id, label) => { fn = MOVES[group][id]; t0 = performance.now(); svg.setAttribute('aria-label', label); box.style.background = group === 'nine-rasas' && BACK[id] || ''; };
  }
  const still = (group, id, t = 1.1) => draw({...REST, ...MOVES[group][id](t)}, t);
  const SKIN = '<radialGradient id="skin" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="#e0a578"/><stop offset=".7" stop-color="#d0905f"/><stop offset="1" stop-color="#b0703f"/></radialGradient>';
  const head = (p, t) => draw({...REST, ...p}, t, true);          // the head alone, for the full-length dancer
  return {make, still, head, SKIN, MOVES, BACK};
})();
