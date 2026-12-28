// ===================== LA VILLE COUPÉE EN DEUX, PARTIE 5 : nommer un boulanger =====================
const postBoard = board5([['POSTE À POURVOIR', 70, 140], ['BOULANGER', 120, 300], ['majorité', 60, 430], ['introuvable', 66, 520]], '#2a2a2a', '#ffe14d');
const barnier5 = board5([['5 SEPT. 2024', 70, 110], ['BARNIER NOMMÉ', 72, 220], ['près de 2 mois', 64, 330, '#ffe14d'], ['après les législatives', 50, 420], ['censuré 3 mois plus tard', 46, 520]], '#3a3a6a');
const bayrou5 = board5([['13 DÉC. 2024', 70, 110], ['BAYROU NOMMÉ', 74, 220], ['8 SEPT. 2025', 80, 360, '#ffe14d'], ['confiance refusée', 56, 470]], '#2a4a3a');
const lecornu5 = board5([['6 OCT. 2025', 72, 110], ['LECORNU : 1er GOUVERNEMENT', 46, 210], ['QUELQUES', 96, 330, '#ffe14d'], ['HEURES', 96, 430, '#ffe14d'], ['renommé le 10 octobre', 46, 540]], '#4a2a2a');
const dayBoard = board5([['BOULANGERIE', 80, 140], ['FERMÉE DEPUIS', 66, 260], ['30 JOURS', 130, 430, '#ffe14d']], '#1a1a1a');
const q5Board = board5([['PAS DE MAJORITÉ :', 62, 140], ['COMPROMIS', 96, 280], ['ou', 60, 380], ['NOUVELLES ÉLECTIONS ?', 56, 480]], '#1a1a1a', '#ffe14d');
const candL = makeBlocky({shirt: 0xd6455a, pants: 0x2a2a3a, hair: 0x6a4a2a, mood: 'happy'}); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.55, .5, .7, 14), toon(0xffffff)); h.position.y = 4.35; candL.add(h); }
const candR = makeBlocky({shirt: 0x2a4a8a, pants: 0x1a2238, hair: 0x1a1410, slick: true, mood: 'happy'}); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.55, .5, .7, 14), toon(0xffffff)); h.position.y = 4.35; candR.add(h); }
const nonL = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .8), toon(0xffffff, {map: mSign2([['NON', 220, 300, '#fff']], '#c2273d', '#fff', 640, 360), side: THREE.DoubleSide})); scene.add(nonL);
const nonR = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .8), toon(0xffffff, {map: mSign2([['NON', 220, 300, '#fff']], '#1f3d7a', '#fff', 640, 360), side: THREE.DoubleSide})); scene.add(nonR);
// camionnette de la ville d'à côté
const van5 = new THREE.Group(); scene.add(van5); { const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 5.4), [toon(0xffffff, {map: mSign2([['PAIN DE LA', 90, 150], ['VILLE D\'À CÔTÉ', 90, 300]], '#f2b705', '#111', 1024, 400)}), toon(0xffffff, {map: mSign2([['PAIN DE LA', 90, 150], ['VILLE D\'À CÔTÉ', 90, 300]], '#f2b705', '#111', 1024, 400)}), toon(0xf2b705), toon(0x333333), toon(0xf2b705), toon(0xf2b705)]); b.position.set(0, 2, -.6); van5.add(b);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.8, 1.6), toon(0xf2b705)); cab.position.set(0, 1.5, 2.8); van5.add(cab); const ws = new THREE.Mesh(new THREE.BoxGeometry(2.3, .8, .05), toon(0x24313f)); ws.position.set(0, 1.9, 3.61); van5.add(ws);
  for (const [x, z] of [[-1.2, 2.6], [1.2, 2.6], [-1.2, -2.2], [1.2, -2.2]]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .3, 14), toon(0x111111)); w.rotation.z = Math.PI / 2; w.position.set(x, .45, z); van5.add(w); } }
const bread5 = Array.from({length: 6}, () => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.16, 1.2, 6, 12), toon(0xd99a4a)); b.rotation.z = Math.PI / 2; scene.add(b); return b; });
const mayorN = makeBlocky({shirt: 0x2b8a3e, pants: 0x2a3a2a, hair: 0x9a9a9a, mood: 'happy'}); sash2(mayorN);
ALL.push(postBoard, barnier5, bayrou5, lecornu5, dayBoard, q5Board, candL, candR, nonL, nonR, van5, ...bread5, mayorN);
