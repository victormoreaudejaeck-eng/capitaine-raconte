// ===================== Impôts 3 : les milliardaires veulent revenir =====================
Object.assign(i2BTex, {
  IFI: iSign([['DEPUIS LA FIN DE L\'ISF', 64, 100, '#ffcc33'], ['FOYERS À L\'IFI', 80, 200], ['380 RETOURS / AN', 104, 340, '#7be07b'], ['260 DÉPARTS / AN', 90, 460, '#ff6b6b'], ['moyenne 2018-2021', 52, 545, '#bbb']], '#111', '#fff', 1024, 580),
  ISF: iSign([['PROJET DU MAIRE', 70, 110, '#ffcc33'], ['RETOUR DE', 110, 260], ['L\'IMPÔT SUR', 110, 380], ['LA FORTUNE', 110, 500, '#ff6b6b']], '#111', '#fff', 1024, 580),
  CAE: iSign([['CONSEIL D\'ANALYSE ÉCONOMIQUE', 56, 100, '#ffcc33'], ['DÉPARTS EN PLUS', 84, 220], ['0,02 % à 0,23 %', 120, 370, '#7be07b'], ['des plus riches taxés', 64, 480], ['(étude 2025)', 50, 550, '#bbb']], '#111', '#fff', 1024, 580),
  DON: iSign([['DON À UNE FONDATION', 74, 110, '#ffcc33'], ['RÉDUCTION', 110, 250], ['D\'IMPÔT : 66 %', 110, 370, '#7be07b'], ['le reste… c\'est l\'État', 64, 500, '#ff6b6b']], '#111', '#fff', 1024, 580),
});
// boulangerie fermée (planches + affiche)
const i3Closed = new THREE.Group(); scene.add(i3Closed);
{ for (const [r, y] of [[.35, 2.4], [-.35, 2.4]]){ const pl = new THREE.Mesh(new THREE.BoxGeometry(8.6, .45, .12), toon(0x8a6a4a)); pl.rotation.z = r; pl.position.set(0, y, 4.15); i3Closed.add(pl); }
  const s = iPlane(4.2, 1.5, iSign([['FERMÉ', 160, 200, '#fff'], ['plus de boulanger', 70, 330, '#ffd400']], '#c40012', '#fff', 1024, 380)); s.position.set(0, 2.4, 4.25); i3Closed.add(s); }
// école fermée
const i3School = new THREE.Group(); scene.add(i3School);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 7), toon(0xd8c8a8)); b.position.y = 3; i3School.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(12.6, .5, 7.6), toon(0x7a3a2a)); r.position.y = 6.2; i3School.add(r);
  const s = iPlane(7, 1.4, iSign([['ÉCOLE', 150, 230, '#fff']], '#1f3d7a')); s.position.set(0, 4.9, 3.52); i3School.add(s);
  const f = iPlane(5, 1.4, iSign([['FERMÉE', 160, 260, '#fff']], '#c40012')); f.position.set(0, 2.2, 3.55); f.rotation.z = -.12; i3School.add(f);
  for (const x of [-4, 4]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), toon(0x556070)); w.position.set(x, 3.4, 3.51); i3School.add(w); } }
// nid-de-poule
const i3Hole = new THREE.Group(); scene.add(i3Hole);
{ const h = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), toon(0x1a1a1a)); h.rotation.x = -Math.PI / 2; h.position.y = .03; i3Hole.add(h); const rim = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.1, 24), toon(0x6a6a6a)); rim.rotation.x = -Math.PI / 2; rim.position.y = .04; i3Hole.add(rim);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.35, 1, 12), toon(0xff7a1a)); cone.position.set(2.4, .5, .6); i3Hole.add(cone); }
// banc
const i3Bench = new THREE.Group(); scene.add(i3Bench);
{ const s = new THREE.Mesh(new THREE.BoxGeometry(7, .25, 1.4), toon(0x8a5a32)); s.position.y = 1.2; i3Bench.add(s); const b = new THREE.Mesh(new THREE.BoxGeometry(7, 1.2, .2), toon(0x8a5a32)); b.position.set(0, 2.0, -.7); i3Bench.add(b); for (const x of [-3, 3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.2, 1.2), toon(0x333333)); l.position.set(x, .6, 0); i3Bench.add(l); } }
// chèque géant
const i3Check = iPlane(4.6, 2.0, canvasTex(1024, 440, (c) => { c.fillStyle = '#f4fbf2'; c.fillRect(0, 0, 1024, 440); c.strokeStyle = '#2b8a3e'; c.lineWidth = 14; c.strokeRect(10, 10, 1004, 420); c.fillStyle = '#1f3d7a'; c.font = '900 64px Inter'; c.textAlign = 'left'; c.fillText('BON POUR :', 50, 110); c.fillStyle = '#111'; c.font = '900 84px Inter'; c.fillText('UNE BOULANGERIE', 50, 230); c.font = 'italic 700 46px Inter'; c.fillStyle = '#c40012'; c.fillText('(déductible à 66 %)', 50, 320); c.fillStyle = '#555'; c.font = '700 40px Inter'; c.textAlign = 'right'; c.fillText('signé : les milliardaires', 980, 400); })); scene.add(i3Check);
// plaque dorée
const i3Gold = iPlane(10, 1.5, canvasTex(1024, 150, (c) => { const g = c.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#ffe680'); g.addColorStop(.5, '#d4a017'); g.addColorStop(1, '#8a6a10'); c.fillStyle = g; c.fillRect(0, 0, 1024, 150); c.fillStyle = '#3a2a00'; c.font = '900 64px serif'; c.textAlign = 'center'; c.fillText('FONDATION DES MILLIARDAIRES', 512, 100, 980); })); scene.add(i3Gold);
// facture
const i3Bill = iPlane(1.4, 1.8, canvasTex(420, 540, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 420, 540); c.fillStyle = '#c40012'; c.font = '900 60px Inter'; c.textAlign = 'center'; c.fillText('FACTURE', 210, 80); c.fillStyle = '#333'; c.font = '700 28px Inter'; c.textAlign = 'left'; ['boulangerie  66 %', 'école', 'routes', 'hôpital'].forEach((t, i) => c.fillText(t, 40, 160 + i * 60)); c.fillStyle = '#111'; c.font = '900 40px Inter'; c.fillText('TOTAL : ???', 40, 470); })); scene.add(i3Bill);
// tapis rouge
const i3Carpet = new THREE.Mesh(new THREE.BoxGeometry(3, .06, 16), toon(0xb3122a)); scene.add(i3Carpet);
ALL.push(i3Closed, i3School, i3Hole, i3Bench, i3Check, i3Gold, i3Bill, i3Carpet);
