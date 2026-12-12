// ===================== CHOCOLATINE PARTIE 4 : la couque au chocolat (sommet à trois, unanimité) =====================
const unanimBoard = board3([['UNION EUROPÉENNE', 56, 100], ['27 PAYS', 96, 230], ['UNANIMITÉ', 92, 370], ['sur les sujets', 48, 470], ['sensibles', 48, 540]], '#1d3d9a', '#ffd84d');
const recordBoard = board3([['BELGIQUE', 80, 110], ['2010 – 2011', 56, 210], ['541 JOURS', 104, 350], ['sans gouvernement', 50, 460], ['record du monde', 50, 550]], '#1a1a1a', '#ffd84d');
const cetaBoard = board3([['OCTOBRE 2016', 64, 110], ['LA WALLONIE', 76, 230], ['BLOQUE', 110, 370], ['le traité', 48, 470], ['Europe – Canada', 54, 545]], '#c8102e');
const s2020Board = board3([['SOMMET EUROPÉEN', 54, 100], ['JUILLET 2020', 66, 200], ['4 JOURS', 104, 340], ['4 NUITS', 104, 470], ['accord à l\'aube', 46, 565]], '#1d3d9a', '#ffffff');
const cafeBoard = board3([['DÉCEMBRE 2023', 60, 100], ['ORBÁN SORT', 80, 220], ['PRENDRE', 80, 320], ['UN CAFÉ', 96, 440], ['on décide sans lui', 46, 560]], '#3a2414', '#ffe9c4');
const huBoard = board3([['HONGRIE', 80, 110], ['12 AVRIL 2026', 62, 220], ['ORBÁN', 110, 370], ['BATTU', 110, 500]], '#2a6a3a');
const pfeBoard = board3([['PARLEMENT EUROPÉEN', 48, 100], ['PATRIOTES', 92, 220], ['POUR L\'EUROPE', 70, 310], ['Fidesz + RN', 62, 430], ['président : J. Bardella', 42, 540]], '#22223a', '#ffd84d');
const treaty4Board = board3([['TRAITÉ À TROIS', 62, 110], ['on dira', 54, 230], ['VIENNOISERIE', 76, 380], ['signé à l\'aube', 48, 500], ['personne n\'est content', 40, 575]], '#f6efe0', '#3a1c0e');
const q4Board = board3([['SUPPRIMER', 86, 140], ['L\'UNANIMITÉ ?', 80, 270], ['OUI', 110, 430], ['ou NON', 80, 560]], '#1a1a1a', '#ffe14d');
const nonBoard = board3([['NON', 200, 420]], '#c8102e'); nonBoard.scale.setScalar(.5);
// le maire de la ville Couque (écharpe noir-jaune-rouge)
const mayorB = makeBlocky({shirt: 0x2a2a2a, pants: 0x1a1a1a, hair: 0xc89a5a, suit: true, tie: 0xf2c200, mood: 'smug'});
{ const tex = canvasTex(64, 256, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 22, 256); c.fillStyle = '#f2c200'; c.fillRect(21, 0, 22, 256); c.fillStyle = '#d8131f'; c.fillRect(42, 0, 22, 256); });
  const s = new THREE.Mesh(new THREE.BoxGeometry(.34, 2.0, .06), toon(0xffffff, {map: tex})); s.position.set(0, 2.05, .44); s.rotation.z = -.62; mayorB.add(s); }
// panneau d'entrée
const couqueSign = new THREE.Group(); scene.add(couqueSign);
{ const p = new THREE.Mesh(new THREE.BoxGeometry(7, 3.4, .25), [toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xffffff, {map: signFit([['VILLE', 90, 150], ['COUQUE AU CHOCOLAT', 96, 300]], '#f2c200', '#111', 1024, 420)}), toon(0xeeeeee)]); p.position.y = 4.2; p.castShadow = true; couqueSign.add(p);
  for (const x of [-3, 3]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 3), toon(0xdddddd)); l.position.set(x, 1.5, -.1); couqueSign.add(l); } }
// tasse de café
const cup4 = new THREE.Group(); scene.add(cup4);
{ const c = new THREE.Mesh(new THREE.CylinderGeometry(.3, .24, .45, 16), toon(0xffffff)); cup4.add(c); const cf = new THREE.Mesh(new THREE.CircleGeometry(.27, 16), toon(0x3a2414)); cf.rotation.x = -Math.PI / 2; cf.position.y = .2; cup4.add(cf); const h = new THREE.Mesh(new THREE.TorusGeometry(.13, .04, 6, 12), toon(0xffffff)); h.position.set(.32, 0, 0); h.rotation.y = 0; cup4.add(h); }
// horloge du sommet
const clock4 = new THREE.Group(); scene.add(clock4);
{ const f = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .15, 32), toon(0xffffff)); f.rotation.x = Math.PI / 2; clock4.add(f); const r = new THREE.Mesh(new THREE.TorusGeometry(1, .08, 8, 32), toon(0x222222)); clock4.add(r);
  const hh = new THREE.Mesh(new THREE.BoxGeometry(.08, .55, .04), toon(0x111111)); hh.geometry.translate(0, .27, 0); hh.position.z = .1; clock4.add(hh); const mh = new THREE.Mesh(new THREE.BoxGeometry(.05, .8, .04), toon(0x111111)); mh.geometry.translate(0, .4, 0); mh.position.z = .12; clock4.add(mh); clock4.userData = {hh, mh}; }
function clockAt(t){ clock4.userData.mh.rotation.z = -t * 6; clock4.userData.hh.rotation.z = -t * .5; }
ALL.push(unanimBoard, recordBoard, cetaBoard, s2020Board, cafeBoard, huBoard, pfeBoard, treaty4Board, q4Board, nonBoard, mayorB, couqueSign, cup4, clock4);
