// ===================== LA VILLE COUPÉE EN DEUX, PARTIE 3 : le conclave du four =====================
const confBoard = board5([['CONCLAVE', 96, 110], ['RETRAITES 2025', 64, 200], ['27 FÉV. : FO PART', 62, 310], ['MARS : CGT ET U2P', 58, 410], ['23 JUIN : ÉCHEC', 70, 520]], '#2a2a2a', '#ffe14d');
const cmpBoard = board5([['COMMISSION', 84, 110], ['MIXTE PARITAIRE', 70, 200], ['7 DÉPUTÉS', 90, 320], ['+ 7 SÉNATEURS', 84, 430], ['pour trouver un compromis', 44, 540]], '#3a3a6a');
const cmp26Board = board5([['BUDGET 2026', 84, 110], ['CMP DU 19/12/2025', 58, 210], ['ÉCHEC', 150, 380], ['en une trentaine', 56, 480], ['de minutes', 56, 550]], '#7a1f2a');
const cmp27Board = board5([['BUDGET 2027', 84, 110], ['CMP DU 9 DÉCEMBRE', 56, 210], ['PAS D\'ACCORD', 96, 340], ['après une heure environ', 48, 450], ['→ retour du 49.3', 58, 550, '#ffe14d']], '#1a1a1a');
const recBoard = board5([['ICI :', 96, 150], ['3 MIN', 190, 380], ['record battu', 64, 540]], '#e0a020', '#1a1a1a');
// pancarte « CONCLAVE » + cadenas sur la porte de la boulangerie
const conclaveSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.2), toon(0xffffff, {map: mSign2([['CONCLAVE', 140, 180], ['on sort quand il y a un accord', 50, 320, '#ffe14d']], '#2a2a2a')})); scene.add(conclaveSign);
const padlock = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(.8, .7, .25), toon(0xd8b040, {metalness: .4, roughness: .3})); padlock.add(b); const s = new THREE.Mesh(new THREE.TorusGeometry(.28, .07, 8, 16, Math.PI), toon(0xb8b8b8, {metalness: .6})); s.position.y = .35; padlock.add(s); } scene.add(padlock);
// cheminée + fumée (noire = pas d'accord, blanche = accord)
const chimneyM = new THREE.Mesh(new THREE.BoxGeometry(1, 2.4, 1), toon(0x8a4a3a)); scene.add(chimneyM);
const SMOKE_BLACK = new THREE.MeshBasicMaterial({color: 0x141414, fog: false}), SMOKE_WHITE = new THREE.MeshBasicMaterial({color: 0xfafafa, fog: false});
const puff3 = new THREE.Group(); for (let i = 0; i < 8; i++) puff3.add(new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 10), SMOKE_BLACK)); scene.add(puff3);
function smoke3(base, t, white){ puff3.position.copy(base); puff3.children.forEach((s, i) => { s.material = white ? SMOKE_WHITE : SMOKE_BLACK; const k = (t * .35 + i / 8) % 1; s.position.set(Math.sin(k * 5 + i) * .5 + k * 1.5, k * 5, 0); s.scale.setScalar(.6 + k * 1.8); }); }
// délégués : 7 rouges, 7 bleus, autour d'une longue table (CMP)
const delL = [0xc2273d, 0xd6455a, 0xb01f33, 0xe0606f, 0xc8303f, 0xa81c2e, 0xd83a4c].map((c, i) => makeBlocky({shirt: c, pants: 0x2a2a3a, hair: [0x2a1d14, 0x6a4a2a, 0x1a1410][i % 3], messy: i % 2 === 0, mood: 'angry'}));
const delR = [0x1f3d7a, 0x2a4a8a, 0x18306a, 0x30508f, 0x223f7f, 0x1a3570, 0x2c4c88].map((c, i) => makeBlocky({shirt: c, pants: 0x1a2238, hair: [0x1a1410, 0x3a2614, 0x8a8a8a][i % 3], slick: true, suit: true, tie: 0x0a1a3a, mood: 'smug'}));
const cmpTable = new THREE.Group(); scene.add(cmpTable);
{ const tb = new THREE.Mesh(new THREE.BoxGeometry(3, .25, 20), toon(0x6a4428)); tb.position.y = 1.7; tb.castShadow = true; cmpTable.add(tb); for (const z of [-9, 9]) for (const x of [-1.2, 1.2]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.6, .2), toon(0x4a2a18)); l.position.set(x, .8, z); cmpTable.add(l); }
  const line = new THREE.Mesh(new THREE.BoxGeometry(.08, .02, 20), toon(0xffffff)); line.position.set(0, 1.84, 0); cmpTable.add(line);
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.4), toon(0xffffff, {map: mSign2([['COMMISSION MIXTE PARITAIRE DU FOUR', 66, 170], ['7 + 7', 90, 320, '#ffe14d']], '#3a3a6a')})); ban.position.set(0, 6.4, -11); cmpTable.add(ban); }
// chronomètre géant
const chrono = new THREE.Group(); scene.add(chrono);
{ const face = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, .3, 32), toon(0xffffff)); face.rotation.x = Math.PI / 2; chrono.add(face); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.4, .15, 10, 32), toon(0xc2273d)); chrono.add(rim); const btn = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .4, 12), toon(0xc2273d)); btn.position.y = 1.7; chrono.add(btn);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.1, .05), toon(0x1a1a1a)); hand.geometry.translate(0, .5, 0); hand.position.z = .18; chrono.add(hand); chrono.userData.hand = hand; }
// four allumé (lueur) + pain
const ovenGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), new THREE.MeshBasicMaterial({color: 0xff8a2a})); ovenGlow.position.set(0, 1.7, 500 - 1.78); scene.add(ovenGlow);
const breads3 = []; for (let i = 0; i < 8; i++){ const b = new THREE.Mesh(new THREE.CapsuleGeometry(.18, 1.3, 6, 12), toon(0xd99a3a, {roughness: .5})); b.rotation.z = Math.PI / 2; scene.add(b); breads3.push(b); }
function breadsOn(){ breads3.forEach((b, i) => { b.visible = true; const sx = i < 4 ? -6 : 6; b.position.set(sx - 1.2 + (i % 4) * .8, 2.45 + (i % 2) * 1.2, 500 - 3.4); b.rotation.set(0, 0, Math.PI / 2); }); }
ALL.push(confBoard, cmpBoard, cmp26Board, cmp27Board, recBoard, conclaveSign, padlock, chimneyM, puff3, ...delL, ...delR, cmpTable, chrono, ovenGlow, ...breads3);
