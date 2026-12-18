// ===================== Ville écolo 3 : le sapin vivant en pot contre le grand sapin d'à côté =====================
// le petit sapin vivant en pot (80 cm)
const potTree = new THREE.Group(); scene.add(potTree);
{ const pot = new THREE.Mesh(new THREE.CylinderGeometry(.42, .32, .55, 16), toon(0xb5652a)); pot.position.y = .28; potTree.add(pot); const soil = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, .04, 16), toon(0x4a3020)); soil.position.y = .55; potTree.add(soil);
  for (let i = 0; i < 3; i++){ const c = new THREE.Mesh(new THREE.ConeGeometry(.42 - i * .1, .5, 10), toon(0x2f7a3a)); c.position.y = .8 + i * .26; potTree.add(c); }
  const st = new THREE.Mesh(new THREE.OctahedronGeometry(.09), new THREE.MeshBasicMaterial({color: 0xffd84d})); st.position.y = 1.4; potTree.add(st);
  for (let i = 0; i < 8; i++){ const a = i * 2.3, h = .7 + (i / 8) * .6, r = .36 - (i / 8) * .25; const b = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 5), new THREE.MeshBasicMaterial({color: [0xff4d4d, 0xffd84d, 0x4dc3ff][i % 3]})); b.position.set(Math.cos(a) * r, h, Math.sin(a) * r); potTree.add(b); }
  const tag = ePlane(.7, .32, vSign([['80 CM', 150, 150, '#fff']], '#2b8a3e', '#fff', 500, 230)); tag.position.set(0, .3, .45); potTree.add(tag); potTree.userData.tag = tag; }
// piédestal + rideau
const potStand = new THREE.Group(); scene.add(potStand);
{ const s = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 1.6, 20), toon(0xf2ead8)); s.position.y = .8; potStand.add(s); const r = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, .14, 20), toon(0xc8a040)); r.position.y = 1.6; potStand.add(r);
  const sg = ePlane(5.2, 1.4, vSign([['SAPIN VIVANT', 110, 140, '#fff'], ['replantable · zéro arbre coupé', 54, 250, '#d9f2c8']], '#2b8a3e', '#fff', 1000, 300)); sg.position.set(0, 5.2, -1); potStand.add(sg);
  for (const x of [-2.4, 2.4]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 5, .14), toon(0x555555)); p.position.set(x, 2.5, -1.05); potStand.add(p); } }
// patinoire au pied du grand sapin
const rink = new THREE.Group(); scene.add(rink);
{ const ice = new THREE.Mesh(new THREE.BoxGeometry(25, .12, 8), toon(0xdff2ff, {roughness: .1})); ice.position.y = .06; rink.add(ice);
  for (const [w, d, x, z] of [[25.4, .2, 0, -4.1], [25.4, .2, 0, 4.1], [.2, 8.4, -12.6, 0], [.2, 8.4, 12.6, 0]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(w, .9, d), toon(0x1f4fa8)); b.position.set(x, .45, z); rink.add(b); } }
const cal4 = ePlane(5.4, 1.5, vSign([['4 DÉCEMBRE', 120, 140, '#fff'], ['le grand sapin s\'allume', 64, 250, '#ffd84d']], '#1f4fa8', '#fff', 1000, 300)); scene.add(cal4);
// fête de quartier
const party = new THREE.Group(); scene.add(party);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(7, .2, 1.8), toon(0xf6f2ea)); top.position.y = 1.6; party.add(top); for (const x of [-3.2, 3.2]) for (const z of [-.7, .7]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.6, .15), toon(0x8a6a4a)); l.position.set(x, .8, z); party.add(l); }
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(.7, .6, .9, 18), toon(0x555a60)); pot.position.set(-2, 2.15, 0); party.add(pot); const soup = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .05, 18), toon(0xf28c28)); soup.position.set(-2, 2.55, 0); party.add(soup);
  for (let i = 0; i < 5; i++){ const b = new THREE.Mesh(new THREE.CylinderGeometry(.25, .18, .2, 12), toon(0xffffff)); b.position.set(-.6 + i * .8, 1.8, .3); party.add(b); const s = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .03, 12), toon(0xf28c28)); s.position.set(-.6 + i * .8, 1.9, .3); party.add(s); }
  const ban = ePlane(7, 1.3, vSign([['FÊTE DE QUARTIER', 110, 150, '#fff']], '#2b8a3e', '#fff', 1000, 220)); ban.position.set(0, 5.4, -1.2); party.add(ban);
  for (const x of [-3.6, 3.6]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 5.6, .14), toon(0x555555)); p.position.set(x, 2.8, -1.25); party.add(p); }
  for (let i = 0; i < 22; i++){ const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({color: [0xff4d4d, 0xffd84d, 0x4dc3ff, 0x9dff7a][i % 4]})); const x = -3.6 + i * (7.2 / 21); b.position.set(x, 4.5 - Math.sin((i / 21) * Math.PI) * .9, -1.2); party.add(b); } }
// panneau « replanté en février… »
const replantBoard = new THREE.Group(); scene.add(replantBoard);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(6.6, 3.8, .2), toon(0x222222)); replantBoard.add(b); const t = ePlane(6.2, 3.4, vSign([['APRÈS LES FÊTES', 76, 90, '#ffd84d'], ['ON LE REPLANTE', 96, 210, '#fff'], ['DANS 30 ANS :', 76, 320, '#9dff7a'], ['AUSSI GRAND !', 96, 430, '#fff']], '#2b8a3e', '#fff', 1000, 500)); t.position.z = .11; replantBoard.add(t); }
const year2056 = ePlane(4.6, 1.4, vSign([['EN 2056…', 130, 170, '#fff']], '#7a4cc2', '#fff', 900, 270)); scene.add(year2056);
// les enfants, 30 ans plus tard (adultes) et leurs propres enfants
const grownA = makeBlocky({shirt: 0xff8fa3, pants: 0x3a4a6a, hair: 0x6a3a1a, mood: 'happy'}), grownB = makeBlocky({shirt: 0x1f6fd1, pants: 0x2a2a3a, hair: 0x2a1d14, mood: 'happy'});
const minis = [makeBlocky({shirt: 0xffd84d, pants: 0x3a4a6a, hair: 0x6a3a1a, mood: 'happy'}), makeBlocky({shirt: 0x9dff7a, pants: 0x2a2a3a, hair: 0x2a1d14, mood: 'happy'})]; minis.forEach(k => k.scale.setScalar(.6));
ALL.push(potTree, potStand, rink, cal4, party, replantBoard, year2056, grownA, grownB, ...minis);
