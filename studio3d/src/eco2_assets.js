// ===================== Ville écolo 2 : le Père Noël arrive en mars… et la ville d'à côté remet un vrai sapin =====================
// grand sapin naturel de la ville d'à côté
const bigTree = new THREE.Group(); scene.add(bigTree); {
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.5, .7, 2.4, 10), toon(0x5a3a1a)); trunk.position.y = 1.2; bigTree.add(trunk);
  for (let i = 0; i < 6; i++){ const c = new THREE.Mesh(new THREE.ConeGeometry(4.6 - i * .7, 3.4, 12), toon(0x1f5a2a)); c.position.y = 3 + i * 2; bigTree.add(c); }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(.8), new THREE.MeshBasicMaterial({color: 0xffd84d})); star.position.y = 15.2; bigTree.add(star);
  const cols = [0xff4d4d, 0xffd84d, 0x4dc3ff, 0xffffff];
  for (let i = 0; i < 70; i++){ const h = 2.4 + (i / 70) * 11.5; const r = (4.4 - (h - 2.4) * .33) * .92; const a = i * 2.4; const b = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), new THREE.MeshBasicMaterial({color: cols[i % 4]})); b.position.set(Math.cos(a) * r, h, Math.sin(a) * r); bigTree.add(b); }
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, .6, 16), toon(0x8a6a4a)); base.position.y = .3; bigTree.add(base);
}
// sapin en verre (2020)
const glassTree = new THREE.Group(); scene.add(glassTree); {
  const g = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8, 4, 1, true), toon(0xbfe6ff, {transparent: true, opacity: .45, side: THREE.DoubleSide})); g.position.y = 4.2; glassTree.add(g);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.ConeGeometry(2.6, 8, 4)), new THREE.LineBasicMaterial({color: 0xc8a040})); edges.position.y = 4.2; glassTree.add(edges);
  const base = new THREE.Mesh(new THREE.BoxGeometry(4, .3, 4), toon(0x555555)); base.position.y = .15; glassTree.add(base);
}
const glassSign = ePlane(4.4, 1.3, vSign([['2020 : SAPIN EN VERRE', 96, 140, '#111'], ['à la place de « l\'arbre mort »', 58, 250, '#2b8a3e']], '#ffffff', '#111', 1000, 310)); scene.add(glassSign);
// panneaux d'entrée de ville
function townGate(txt, bg){ const g = new THREE.Group(); const s = ePlane(4.2, 1.4, vSign([[txt, 110, 170]], bg, '#fff', 1000, 330)); s.position.y = 3.4; g.add(s); for (const x of [-1.8, 1.8]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 3, .14), toon(0x555555)); p.position.set(x, 1.5, -.08); g.add(p); } scene.add(g); return g; }
const gateEco = townGate('VILLE ÉCOLO', '#2b8a3e'), gateNext = townGate("VILLE D'À CÔTÉ", '#1f4fa8');
// résultats Bordeaux
const resTex = canvasTex(1024, 720, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 720); c.textAlign = 'center'; c.fillStyle = '#ffd84d'; c.font = '900 70px Inter'; c.fillText('BORDEAUX · 2D TOUR', 512, 100); c.fillStyle = '#fff'; c.font = '700 46px Inter'; c.fillText('municipales, 22 mars 2026', 512, 160);
  [['T. CAZENAVE', '50,95 %', '#4d8cff', 660], ['P. HURMIC (écolo)', '49,05 %', '#3ddc84', 636]].forEach(([n, v, col, w], i) => { const y = 280 + i * 190; c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '900 58px Inter'; c.fillText(n, 50, y); c.fillStyle = col; c.fillRect(50, y + 22, w * 1.1, 64); c.textAlign = 'right'; c.fillStyle = '#fff'; c.font = '900 60px Inter'; c.fillText(v, 980, y + 72); });
  c.textAlign = 'center'; c.fillStyle = '#ff6b6b'; c.font = '900 60px Inter'; c.fillText('ÉCART : MOINS DE 2 POINTS', 512, 690); });
const resBoard = new THREE.Group(); scene.add(resBoard); { const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.6, .2), toon(0x222222)); resBoard.add(b); const t = ePlane(6, 4.2, resTex); t.position.z = .11; resBoard.add(t); }
// urne
const ecoUrne = new THREE.Group(); scene.add(ecoUrne); {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.1), toon(0xdff1ff, {transparent: true, opacity: .45})); box.position.y = 2.05; ecoUrne.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, .14, 1.2), toon(0x335577)); lid.position.y = 2.85; ecoUrne.add(lid);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(2.6, .12, 1.6), toon(0x8a5a30)); tab.position.y = 1.25; ecoUrne.add(tab);
  [[-1.1, -.6], [1.1, -.6], [-1.1, .6], [1.1, .6]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.25, .1), toon(0x5a3418)); l.position.set(x, .62, z); ecoUrne.add(l); });
  const env = new THREE.Mesh(new THREE.BoxGeometry(.5, .35, .02), toon(0xf0e4c0)); env.position.set(0, 3.3, 0); ecoUrne.add(env); ecoUrne.userData.env = env;
  const s = ePlane(3, .8, vSign([['MARS 2026', 110, 140]], '#1f4fa8', '#fff', 900, 220)); s.position.set(0, 4.3, -.2); ecoUrne.add(s);
}
// les deux maires
const ecoMayor = makeBlocky({shirt: 0x2b8a3e, pants: 0x2a3a2a, hair: 0x8a8a8a, mood: 'neutral'});
const nextMayor = makeBlocky({shirt: 0x1d2a4a, pants: 0x1d2a4a, hair: 0x2a1d14, slick: true, suit: true, tie: 0x3a6ea5, mood: 'happy'});
{ const s = new THREE.Mesh(new THREE.BoxGeometry(1.5, .25, .85), toon(0xffffff, {map: canvasTex(96, 16, (c) => { c.fillStyle = '#0055a4'; c.fillRect(0, 0, 32, 16); c.fillStyle = '#fff'; c.fillRect(32, 0, 32, 16); c.fillStyle = '#ef4135'; c.fillRect(64, 0, 32, 16); })})); s.position.set(0, 2.2, 0); s.rotation.z = .6; nextMayor.add(s); }
const tagEco = ePlane(1.3, .42, vSign([['ÉCOLO', 120, 140]], '#2b8a3e', '#fff', 640, 220)); tagEco.position.set(0, 2.55, .42); ecoMayor.add(tagEco);
// camion de Corrèze
const treeTruck = new THREE.Group(); scene.add(treeTruck); {
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.4, 2.2), toon(0xd62828)); cab.position.set(0, 1.9, 5.2); treeTruck.add(cab);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1), toon(0x9fc8e8)); ws.position.set(0, 2.4, 6.31); treeTruck.add(ws);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.8, .4, 11), toon(0x444444)); bed.position.set(0, 1, -1.2); treeTruck.add(bed);
  for (const z of [5, 1, -4, -6]) for (const x of [-1.3, 1.3]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .4, 16), toon(0x222222)); w.rotation.z = Math.PI / 2; w.position.set(x, .55, z); treeTruck.add(w); }
  const lying = new THREE.Group(); for (let i = 0; i < 5; i++){ const c = new THREE.Mesh(new THREE.ConeGeometry(1.8 - i * .3, 2.6, 10), toon(0x1f5a2a)); c.rotation.x = -Math.PI / 2; c.position.set(0, 0, -i * 1.9); lying.add(c); } lying.position.set(0, 2.4, 3); treeTruck.add(lying);
  const s = ePlane(4.6, 1.1, vSign([['CORRÈZE ➜ BORDEAUX', 100, 150, '#111']], '#ffd84d', '#111', 1000, 240)); s.position.set(1.42, 1.9, -1.2); s.rotation.y = Math.PI / 2; treeTruck.add(s);
}
const cal17 = ePlane(3.4, 3.4, canvasTex(600, 600, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 600, 600); c.fillStyle = '#c8102e'; c.fillRect(0, 0, 600, 150); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 90px Inter'; c.fillText('NOVEMBRE', 300, 110); c.fillStyle = '#111'; c.font = '900 280px Inter'; c.fillText('17', 300, 430); c.font = '800 70px Inter'; c.fillText('2026', 300, 540); })); scene.add(cal17);
const peyBerland = ePlane(4.6, 1.1, vSign([['PLACE PEY-BERLAND', 100, 150, '#fff']], '#1f4fa8', '#fff', 1000, 240)); scene.add(peyBerland);
// pancartes « arbre mort »
function protestSign(){ const g = new THREE.Group(); const s = ePlane(1.8, 1.1, vSign([['ARBRE', 120, 130, '#2b8a3e'], ['MORT !', 120, 260, '#2b8a3e']], '#ffffff', '#111', 600, 320)); s.position.y = 1.5; g.add(s); const st = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.6, .08), toon(0x7a5a3a)); st.position.y = .4; g.add(st); return g; }
const protesters = [0, 1, 2].map(i => { const p = makeBlocky({shirt: [0x2b8a3e, 0x6aa84f, 0x38761d][i], pants: 0x3a4a6a, hair: [0x6a3a1a, 0xd9b36a, 0x2a1d14][i], messy: i === 1, mood: 'angry'}); const s = protestSign(); s.position.set(.98, 2.2, .3); p.add(s); p.userData.sign = s; return p; });
ALL.push(bigTree, glassTree, glassSign, gateEco, gateNext, resBoard, ecoUrne, ecoMayor, nextMayor, treeTruck, cal17, peyBerland, ...protesters);
