// Which hand gesture is on a photo? MediaPipe (folder coach/) finds the joints on this device, coach.js measures the fingers, and the numbers are set beside
// those of the site's own pictures (img/<gesture>.webp, measured the same way by handover/studio/hands.js). It proposes the likeliest few; the guru decides.
window.Hasta = (() => {
  const KEYS = ['bend0', 'bend1', 'bend2', 'bend3', 'gap0', 'gap1', 'gap2', 'gap3', 'out', 'fan0', 'fan1', 'fan2'], WIDE = [40, 40, 40, 40, .3, .3, .3, .3, .3, 25, 25, 25];
  const REF = {
    "pataka":[44, 45, 41, 45, 0.86, 1.16, 1.04, 0.86, 0.22, 9.78, 9.68, 24],
    "mayura":[49, 50, 55, 63, 1.1, 0.86, 0.92, 0.67, 0.55, 23, 7.43, 24],
    "mushti":[102, 108, 132, 116, 0.59, 0.5, 0.59, 0.8, 0.33, 18, 39, 18],
    "suchi":[28, 124, 131, 102, 0.93, 0.45, 0.73, 0.91, 0.53, 76, 9.13, 23],
    "sandamsha":[64, 81, 86, 65, 0.44, 0.43, 0.44, 0.44, 0.45, 9.01, 21, 14],
    "tripataka":[41, 120, 151, 66, 1.14, 0.33, 0.45, 0.69, 0.46, 55, 34, 80],
    "ardhachandra":[36, 38, 30, 44, 1.41, 1.61, 1.66, 1.56, 0.84, 8.78, 10, 12],
    "shikhara":[146, 128, 124, 88, 0.99, 1.1, 1.29, 1.54, 0.62, 19, 14, 19],
    "mukula":[77, 92, 97, 73, 0.35, 0.35, 0.27, 0.16, 0.43, 13, 24, 19],
    "arala":[60, 48, 33, 48, 0.43, 1.02, 1.07, 0.87, 0.24, 15, 17, 17],
    "kapittha":[47, 111, 104, 92, 0.32, 0.35, 0.63, 0.86, 0.37, 26, 24, 25],
    "padmakosha":[67, 69, 82, 61, 0.48, 0.55, 0.45, 0.41, 0.34, 19, 15, 18],
    "hamsasya":[112, 46, 42, 37, 0.26, 1.05, 0.71, 0.27, 0.39, 44, 9.66, 20],
    "tamrachuda":[76, 97, 96, 75, 0.69, 0.43, 0.4, 0.42, 0.55, 43, 25, 21],
    "kartarimukha":[32, 45, 131, 47, 0.88, 0.92, 0.7, 0.85, 0.31, 23, 54, 79],
    "sarpashirsha":[57, 42, 43, 25, 0.72, 0.86, 0.76, 0.68, 0.24, 8.64, 5.06, 6.38],
    "alapadma":[89, 62, 50, 105, 0.85, 1.53, 1.66, 1.68, 0.82, 35, 52, 36],
    "hamsapaksha":[87, 70, 78, 91, 0.84, 1.18, 1.02, 0.78, 0.57, 13, 15, 53],
    "trishula":[71, 67, 44, 78, 0.73, 1.5, 1.5, 1.33, 0.62, 44, 12, 31],
    "mrigashirsha":[75, 75, 75, 48],
    "chatura":[59, 59, 59, 47],
    "chandrakala":[49, 115, 115, 115],
    "simhamukha":[49, 90, 91, 49],
    "bhramara":[106, 88, 51, 49],
    "ardhapataka":[50, 50, 105, 103],
    "kangula":[72, 72, 105, 73],
    "shukatunda":[81, 50, 102, 51],
    "katakamukha":[85, 89, 57, 51]
  };
  let eye; const load = () => eye ||= (async () => { const at = f => new URL('coach/' + f, document.baseURI).href, m = await import(at('vision_bundle.js')); return m.HandLandmarker.createFromOptions({wasmLoaderPath:at('vision_wasm_internal.js'), wasmBinaryPath:at('vision_wasm_internal.wasm')}, {baseOptions:{modelAssetPath:at('hand.task'), delegate:'CPU'}, runningMode:'IMAGE', numHands:1, minHandDetectionConfidence:.2, minHandPresenceConfidence:.2}); })().catch(e => { eye = null; throw e; });
  // a picture (img, canvas or video) -> [{id, by}], nearest first, or null when no hand is found. Looked at six times, tilted and mirrored, and the middle of
  // the numbers counts: on the site's own pictures, changed in size, tilt and side, the right one was then first in 58 and among the first five in 83 of 100
  async function look(pic) {
    const e = await load(), w = pic.naturalWidth || pic.videoWidth || pic.width, h = pic.naturalHeight || pic.videoHeight || pic.height, c = document.createElement('canvas'), g = c.getContext('2d', {willReadFrequently:true}), got = []; c.width = c.height = 640;
    for (const k of [.85, .55]) { const s = 640 * k / Math.max(w, h); for (const tilt of [-15, 0, 15]) for (const side of [1, -1]) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#888'; g.fillRect(0, 0, 640, 640); g.translate(320, 320); g.rotate(tilt * Math.PI / 180); g.scale(side, 1); g.drawImage(pic, -w * s / 2, -h * s / 2, w * s, h * s); const m = Coach.measure('hand', e.detect(c), 1); if (m) got.push(m); await new Promise(r => setTimeout(r)); } if (got.length > 1) break; }
    if (!got.length) return null; const mid = {}; for (const k of KEYS) mid[k] = got.map(m => m[k]).sort((a, b) => a - b)[got.length >> 1]; return rank(mid);
  }
  const rank = m => Object.entries(REF).map(([id, r]) => ({id, by:r.reduce((s, n, i) => s + Math.abs(m[KEYS[i]] - n) / WIDE[i], 0) / r.length})).sort((a, b) => a.by - b.by);
  return {look, rank};
})();
