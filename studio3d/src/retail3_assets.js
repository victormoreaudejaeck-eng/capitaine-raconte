// ===================== RETAILLEAU PARTIE 3 : décors =====================
// panneaux
const r3Thermo = board4([['MÉTÉO', 70, 120], ['−15 °C', 150, 330], ['ÇA REGÈLE', 96, 520]], '#2a6ad0');
const r3Dates = board4([['PRIMAIRE', 96, 110], ['DROITE + CENTRE', 60, 200], ['31 JANVIER', 92, 330], ['7 FÉVRIER', 92, 450], ['proposé par Retailleau', 44, 570]], '#1b2a4e');
const r3Price = board4([['PRIMAIRE', 90, 120], ['VOTE EN LIGNE', 66, 230], ['2 €', 220, 480]], '#2b8a3e');
const r3Zem = board4([['OUVRIR À ZEMMOUR ?', 58, 110], ['LISNARD : OUI', 76, 260], ['ATTAL : NON', 76, 390], ['RETAILLEAU : NON', 70, 520]], '#2a2a2a', '#ffe14d');
const r3Poll = new THREE.Group(); scene.add(r3Poll);
{ const tex = canvasTex(720, 650, (c) => { c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, 720, 650); c.strokeStyle = '#1b2a4e'; c.lineWidth = 12; c.strokeRect(10, 10, 700, 630); c.fillStyle = '#1b2a4e'; c.textAlign = 'center'; c.font = '900 60px Inter'; c.fillText('SONDAGES 2027', 360, 86);
    c.fillStyle = '#4a7ab8'; c.fillRect(110, 330, 180, 200); c.fillStyle = '#1b2a4e'; c.fillRect(430, 430, 180, 100); c.fillStyle = '#111'; c.fillRect(60, 530, 600, 8);
    c.font = '900 42px Inter'; c.fillText('PHILIPPE', 200, 590); c.fillText('RETAILLEAU', 520, 590); c.font = '900 64px Inter'; c.fillStyle = '#1b2a4e'; c.fillText('×2', 200, 310); c.fillStyle = '#c40012'; c.fillText('≈ 4 %', 520, 410);
    c.fillStyle = '#c40012'; c.font = '900 44px Inter'; c.fillText('RN : LOIN DEVANT', 360, 170); });
  const pan = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; r3Poll.add(pan);
  for (const x of [-1.9, 1.9]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); r3Poll.add(l); } }
// chaise
function r3Chair(col = 0x7a1f2a){ const g = new THREE.Group(); const wood = toon(0x4a2a18), pad = toon(col);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.3, .22, 1.2), pad); seat.position.y = 1.15; seat.castShadow = true; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.7, .18), pad); back.position.set(0, 2.1, -.55); back.castShadow = true; g.add(back);
  for (const [x, z] of [[-.55, -.5], [.55, -.5], [-.55, .5], [.55, .5]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.14, 1.1, .14), wood); l.position.set(x, .55, z); g.add(l); }
  scene.add(g); return g; }
// table de négociation : 4 places, celle de Philippe vide
const r3Table = new THREE.Group(); scene.add(r3Table);
{ const tb = new THREE.Mesh(new THREE.BoxGeometry(10, .25, 2.4), toon(0x6a4428)); tb.position.y = 1.7; tb.castShadow = true; r3Table.add(tb); for (const [x, z] of [[-4.7, -1], [4.7, -1], [-4.7, 1], [4.7, 1]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.6, .2), toon(0x4a2a18)); l.position.set(x, .8, z); r3Table.add(l); }
  [['ATTAL', -3.6], ['RETAILLEAU', -1.2], ['LISNARD', 1.2], ['PHILIPPE', 3.6]].forEach(([n, x]) => { const card = new THREE.Mesh(new THREE.BoxGeometry(1.9, .55, .05), toon(0xffffff, {map: signFit([[n, 150, 300]], '#ffffff', '#1b2a4e', 1024, 400)})); card.position.set(x, 2.12, .7); card.rotation.x = -.25; r3Table.add(card); });
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.6), toon(0xffffff, {map: signFit([['RÉUNION : RÈGLES DE LA PRIMAIRE', 70, 140]], '#1b2a4e', '#ffffff', 1600, 260)})); ban.position.set(0, 6.6, -3.2); r3Table.add(ban); }
const r3EmptyChair = r3Chair(0x4a7ab8); r3Table.add(r3EmptyChair); r3EmptyChair.position.set(3.6, 0, -2.0);
const r3Spot = new THREE.Mesh(new THREE.ConeGeometry(1.6, 7, 24, 1, true), new THREE.MeshBasicMaterial({color: 0xfff1a0, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide})); r3Spot.position.set(3.6, 3.6, -2.0); r3Table.add(r3Spot);
const r3Crown = new THREE.Group(); { const m = toon(0xf2c230, {roughness: .3}); const ring = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 18, 1, true), m); r3Crown.add(ring); for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; const sp = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 6), m); sp.position.set(Math.sin(a) * .42, .28, Math.cos(a) * .42); r3Crown.add(sp); } } r3Crown.position.set(3.6, 1.45, -2.0); r3Table.add(r3Crown);
// pièce de 2 € et bonnet
const r3Coin = new THREE.Group(); { const rim = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .1, 32), toon(0xd8b040, {roughness: .3, metalness: .4})); rim.rotation.x = Math.PI / 2; r3Coin.add(rim); const face = new THREE.Mesh(new THREE.CircleGeometry(.36, 32), toon(0xffffff, {map: canvasTex(256, 256, (c) => { c.fillStyle = '#c8ccd2'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.fillStyle = '#1b2a4e'; c.font = '900 120px Inter'; c.textAlign = 'center'; c.fillText('2€', 128, 170); })})); face.position.z = .051; r3Coin.add(face); } scene.add(r3Coin);
const r3Bonnet = new THREE.Group(); { const cap = new THREE.Mesh(new THREE.SphereGeometry(.9, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xc43a2a)); r3Bonnet.add(cap); const band = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, .35, 20), toon(0xf2f2f2)); band.position.y = .1; r3Bonnet.add(band); const pom = new THREE.Mesh(new THREE.SphereGeometry(.3, 12, 10), toon(0xf2f2f2)); pom.position.y = 1.0; r3Bonnet.add(pom);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .6), toon(0xffffff, {map: signFit([['BONNET', 90, 130], ['9,99 €', 130, 300]], '#fff6c8', '#c40012', 600, 340), side: THREE.DoubleSide})); tag.position.set(1.2, .1, .6); tag.rotation.z = -.15; r3Bonnet.add(tag);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 1.4), toon(0x6a4a2a)); stand.position.y = -.85; r3Bonnet.add(stand); } scene.add(r3Bonnet);
// porte de la salle de réunion
const r3Door = new THREE.Group(); scene.add(r3Door);
{ const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 6.5, .4), toon(0xe8dcc6)); wall.position.y = 3.25; r3Door.add(wall); const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.6, .5), toon(0x4a2a18)); frame.position.set(0, 2.3, .05); r3Door.add(frame);
  const pivot = new THREE.Group(); pivot.position.set(-1.1, 0, .32); r3Door.add(pivot); const leaf = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.3, .14), toon(0x8a5a32)); leaf.position.set(1.1, 2.15, 0); pivot.add(leaf); const knob = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), toon(0xd8b040)); knob.position.set(1.9, 2.1, .12); pivot.add(knob);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .7), toon(0xffffff, {map: signFit([['PRIMAIRE', 120, 150], ['salle de réunion', 60, 250]], '#1b2a4e', '#ffffff', 700, 300)})); pl.position.set(1.1, 3.5, .08); pivot.add(pl); r3Door.userData.pivot = pivot; }
// Gérard Larcher (personnage-jouet, nommé à l'écran) et le dîner
const larcher = makeBlocky({shirt: 0x2a2f3a, pants: 0x2a2f3a, hair: 0xe8e8e8, suit: true, tie: 0xa8202a, mood: 'happy'}); larcher.scale.set(1.12, 1.12, 1.12); { const belly = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, .5), toon(0x2a2f3a)); belly.position.set(0, 1.9, .35); larcher.add(belly); }
const r3Dinner = new THREE.Group(); scene.add(r3Dinner);
{ const tb = new THREE.Mesh(new THREE.BoxGeometry(10, .25, 2.6), toon(0xf4f1ea)); tb.position.y = 1.7; tb.castShadow = true; r3Dinner.add(tb); const cloth = new THREE.Mesh(new THREE.BoxGeometry(10.2, .9, 2.8), toon(0xf4f1ea)); cloth.position.y = 1.2; r3Dinner.add(cloth);
  const plates = []; for (let i = 0; i < 5; i++){ const x = -4 + i * 2; const pl = new THREE.Mesh(new THREE.CylinderGeometry(.45, .38, .08, 20), toon(0xffffff)); pl.position.set(x, 1.88, .5); r3Dinner.add(pl); const food = new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 8), toon(0xb8743a)); food.scale.y = .5; food.position.set(x, 1.98, .5); r3Dinner.add(food); plates.push(food);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(.1, .08, .4, 10), toon(0x8a1a2a, {transparent: true, opacity: .8})); gl.position.set(x + .6, 2.05, .2); r3Dinner.add(gl); }
  r3Dinner.userData.food = plates;
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.6), toon(0xffffff, {map: signFit([['DÎNER CHEZ GÉRARD LARCHER', 76, 140]], '#7a1f2a', '#ffffff', 1600, 260)})); ban.position.set(0, 6.6, -3.2); r3Dinner.add(ban);
  for (const x of [-4, 4]){ const cd = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .6, 8), toon(0xfff6e0)); cd.position.set(x * .5, 2.1, -.3); r3Dinner.add(cd); } }
// la maison bien chauffée du RN
const r3RN = new THREE.Group(); scene.add(r3RN);
{ const body = new THREE.Mesh(new THREE.BoxGeometry(6, 4.6, 5), toon(0x9a6a44)); body.position.y = 2.3; body.castShadow = true; r3RN.add(body); const roof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.6, 4), toon(0xeef3f8)); roof.rotation.y = Math.PI / 4; roof.position.y = 5.9; r3RN.add(roof);
  const chim = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.8, .7), toon(0x7a4a3a)); chim.position.set(1.4, 6.2, 0); r3RN.add(chim);
  for (const x of [-1.6, 1.6]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.2), new THREE.MeshBasicMaterial({color: 0xffc35a})); w.position.set(x, 2.0, 2.51); r3RN.add(w); }
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2), toon(0x4a2a18)); dr.position.set(0, 1.1, 2.51); r3RN.add(dr);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.3), toon(0xffffff, {map: signFit([['RN : EN TÊTE', 110, 120], ['DES SONDAGES', 70, 220]], '#1c2d5a', '#ffffff', 1000, 260)})); sg.position.set(0, 3.9, 2.52); r3RN.add(sg);
  const glow = new THREE.PointLight(0xffb050, 6, 12); glow.position.set(0, 2.4, 4); r3RN.add(glow); }
const r3Smoke = new THREE.Group(); for (let i = 0; i < 6; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.45, 10, 8), toon(0xdfe3e8, {transparent: true, opacity: .7})); r3Smoke.add(s); } r3RN.add(r3Smoke); r3Smoke.position.set(1.4, 7.2, 0);
function r3SmokeAnim(t){ r3Smoke.children.forEach((s, i) => { const k = ((t * .4 + i / 6) % 1); s.position.set(Math.sin(k * 6 + i) * .3, k * 3.5, 0); s.scale.setScalar(.6 + k * 1.4); s.material.opacity = .7 * (1 - k); }); }
// regel : sol enneigé
function freezeLook(){ winterLook(); setGround(false); }
const r3Chair2 = r3Chair(0x4a7ab8);
ALL.push(r3Chair2, r3Thermo, r3Dates, r3Price, r3Zem, r3Poll, r3Table, r3Coin, r3Bonnet, r3Door, larcher, r3Dinner, r3RN);
