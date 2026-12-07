// ===================== Impôts 2 : les milliardaires déménagent =====================
const i2BTex = {
  TAXE: iSign([['NOUVEL IMPÔT', 80, 110, '#ffcc33'], ['TAXE SUR LES', 100, 250], ['GRANDES FORTUNES', 100, 370], ['signé : le maire', 60, 500, '#7be07b']], '#111', '#fff', 1024, 580),
  IMPROD: iSign([['VOTÉ LE 31/10/2025', 70, 110, '#ffcc33'], ['IMPÔT SUR LA', 96, 240], ['FORTUNE', 120, 370], ['« IMPRODUCTIVE »', 96, 500, '#7be07b']], '#111', '#fff', 1024, 580),
  GONE: canvasTex(1024, 580, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 580); c.textAlign = 'center'; c.fillStyle = '#ffcc33'; c.font = '900 70px Inter'; c.fillText('BUDGET FINAL 2026', 512, 110); c.fillStyle = '#777'; c.font = '900 92px Inter'; c.fillText('IMPÔT SUR LA', 512, 240); c.fillText('FORTUNE IMPRODUCTIVE', 512, 350, 960); c.strokeStyle = '#e0202a'; c.lineWidth = 22; c.beginPath(); c.moveTo(60, 320); c.lineTo(964, 210); c.stroke(); c.fillStyle = '#ff6b6b'; c.font = '900 80px Inter'; c.fillText('DISPARU', 512, 490); }),
};
const i2Board = new THREE.Group(); scene.add(i2Board); { const b = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.3, .2), toon(0x111111)); b.position.y = 5.6; i2Board.add(b); const f = iPlane(5.6, 3.17, i2BTex.TAXE); f.position.set(0, 5.6, .11); i2Board.add(f); i2Board.userData.f = f; for (const x of [-2.5, 2.5]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.18, 4.2, .18), toon(0x444444)); p.position.set(x, 2.1, -.1); i2Board.add(p); } }
function i2Set(k){ const m = i2Board.userData.f.material; m.map = i2BTex[k]; m.needsUpdate = true; }
// milliardaires
const i2Rich = [rich, ...[[0xb8b8b8, 0x3a3f4a], [0xe8d8a0, 0x24303f], [0x2a1d14, 0x4a3a2a]].map(([h, s]) => makeBlocky({shirt: s, pants: s, hair: h, suit: true, tie: 0xc8a020, slick: true, mood: 'smug'}))];
const i2Bags = i2Rich.map((_, i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, .8, .4), toon([0x8a5a3a, 0xc8a020, 0x5a2a4a, 0x2a4a6a][i])); b.position.y = .55; g.add(b); const h = new THREE.Mesh(new THREE.BoxGeometry(.4, .14, .1), toon(0x222222)); h.position.y = 1.02; g.add(h); const tg = iPlane(.5, .3, iSign([['€€€', 160, 260]], '#ffd400', '#111', 400, 400)); tg.position.set(0, .6, .21); g.add(tg); scene.add(g); return g; });
// camion de déménagement
const i2Truck = new THREE.Group(); scene.add(i2Truck); { const box = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.2, 6), toon(0xf4f1ea)); box.position.set(0, 2.4, -1.2); i2Truck.add(box);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.4, 2), toon(0xc8a020)); cab.position.set(0, 1.8, 2.9); i2Truck.add(cab); const ws = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, .05), toon(0x223344)); ws.position.set(0, 2.4, 3.92); i2Truck.add(ws);
  for (const sx of [-1, 1]){ const s = iPlane(5.6, 2.2, iSign([['DÉMÉNAGEMENT', 110, 160, '#111'], ['DES MILLIARDAIRES', 80, 290, '#c40012']], '#f4f1ea', '#111', 1024, 400)); s.position.set(sx * 1.51, 2.6, -1.2); s.rotation.y = sx * Math.PI / 2; i2Truck.add(s); }
  for (const z of [-3, .2, 2.9]) for (const sx of [-1, 1]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .4, 14), toon(0x111111)); w.rotation.z = Math.PI / 2; w.position.set(sx * 1.4, .55, z); i2Truck.add(w); } }
// frontière + exit tax
const i2Border = new THREE.Group(); scene.add(i2Border); { for (const x of [-4.2, 4.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.5, 2.4, .5), toon(0xdddddd)); p.position.set(x, 1.2, 0); i2Border.add(p); }
  const pivot = new THREE.Group(); pivot.position.set(-4.0, 2.2, .1); i2Border.add(pivot); const arm = new THREE.Mesh(new THREE.BoxGeometry(8.2, .28, .2), toon(0xffffff, {map: canvasTex(512, 32, c => { for (let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#fff' : '#e0202a'; c.fillRect(i * 64, 0, 64, 32); } })})); arm.position.x = 4.1; pivot.add(arm); i2Border.userData.arm = pivot;
  const booth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, 2.2), toon(0xe8eef4)); booth.position.set(-6.4, 1.6, 0); i2Border.add(booth); const bw = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), toon(0x9fc8e8)); bw.position.set(-6.4, 2.0, 1.11); i2Border.add(bw);
  const ex = iPlane(3.0, 1.1, iSign([['EXIT TAX', 150, 260]], '#c40012')); ex.position.set(-6.4, 3.9, 1.12); i2Border.add(ex); i2Border.userData.ex = ex;
  const gan = iPlane(7, 1.3, iSign([['→ VILLE D\'À CÔTÉ', 120, 250]], '#1f6a3a')); gan.position.set(0, 7.2, 0); i2Border.add(gan); for (const x of [-3.6, 3.6]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 7.8, .2), toon(0x666666)); p.position.set(x, 3.9, -.2); i2Border.add(p); } }
const i2Lite = iPlane(2.6, 1.1, iSign([['ALLÉGÉE', 130, 200, '#111'], ['2019', 90, 330, '#c40012']], '#ffd400', '#111', 800, 360)); scene.add(i2Lite);
// panneau « hors juridiction »
const i2Welcome = new THREE.Group(); scene.add(i2Welcome); { const s = iPlane(4.6, 2.4, iSign([['VILLE D\'À CÔTÉ', 100, 120, '#fff'], ['PERCEPTEUR', 80, 250, '#ffcc33'], ['HORS JURIDICTION', 64, 360, '#ff6b6b']], '#1f3d7a', '#fff', 1024, 440)); s.position.y = 4.4; i2Welcome.add(s); for (const x of [-2, 2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 3.4, .15), toon(0x555555)); p.position.set(x, 1.7, -.1); i2Welcome.add(p); } }
// holding autour du yacht
const i2Holding = iPlane(5.2, 1.8, iSign([['HOLDING', 150, 200, '#fff'], ['taxe 20 % sur le luxe', 70, 330, '#ffd400']], '#3a2a5a', '#fff', 1024, 380)); scene.add(i2Holding);
ALL.push(i2Board, ...i2Rich.slice(1), ...i2Bags, i2Truck, i2Border, i2Lite, i2Welcome, i2Holding);
