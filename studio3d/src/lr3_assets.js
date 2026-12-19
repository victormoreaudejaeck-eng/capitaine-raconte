// ===================== LR partie 3 : le dîner, la primaire refusée, le débat sans vote… et le RN qui attend =====================
const centreMayorL = makeBlocky({shirt: 0xf28c28, pants: 0x2a2a3a, hair: 0x3a2614, suit: true, tie: 0xffffff, mood: 'smug'});
{ const tag = lPlane(1.4, .4, lSign([['VILLE CENTRISTE', 110, 230, '#fff']], '#f28c28', '#fff', 800, 300)); tag.position.set(0, 2.55, .42); centreMayorL.add(tag); } scene.add(centreMayorL);
const rnCand = makeBlocky({shirt: 0x1f2a6a, pants: 0x1f2a6a, hair: 0x2a1d14, suit: true, tie: 0x1f2a6a, slick: true, mood: 'smug'}); scene.add(rnCand);
const l3Chair = new THREE.Group(); scene.add(l3Chair);
{ const m = toon(0x6a4428); const seat = new THREE.Mesh(new THREE.BoxGeometry(1.3, .15, 1.3), m); seat.position.y = 1.3; l3Chair.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.6, .15), m); back.position.set(0, 2.1, -.6); l3Chair.add(back);
  for (const x of [-.55, .55]) for (const z of [-.55, .55]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.3, .12), m); l.position.set(x, .65, z); l3Chair.add(l); } }
// table du dîner
const l3Table = new THREE.Group(); scene.add(l3Table);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(10, .3, 3), toon(0xffffff)); top.position.y = 2.2; l3Table.add(top); const cloth = new THREE.Mesh(new THREE.BoxGeometry(10.2, 1.2, 3.2), toon(0xf6f2ea)); cloth.position.y = 1.65; l3Table.add(cloth);
  for (let i = 0; i < 5; i++){ const x = -4 + i * 2; const pl = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .08, 24), toon(0xffffff)); pl.position.set(x, 2.4, -.5); l3Table.add(pl); const gl = new THREE.Mesh(new THREE.CylinderGeometry(.14, .1, .5, 12), toon(0xdff2ff, {transparent: true, opacity: .6})); gl.position.set(x + .6, 2.62, -1); l3Table.add(gl); }
  const sg = lPlane(6.4, 1.3, lSign([['DÎNER · 30 NOVEMBRE', 110, 170, '#fff']], '#1f2a44', '#fff', 1000, 220)); sg.position.set(0, 6.4, -3); l3Table.add(sg); }
const calRet = l2Board([['PRIMAIRE EN 2 TOURS', 84, 120, '#ffd84d'], ['31 JANVIER', 120, 280], ['7 FÉVRIER', 120, 440]], '#1f2a44', 5.6, 3.4, 1000, 560);
const noPrim = l2Board([['PRIMAIRE ?', 120, 140, '#fff'], ['LR : OUI', 90, 290, '#9fd0ff'], ["D'À CÔTÉ : NON", 90, 430, '#ffb0b0']], '#2a7ab8', 5.6, 3.4, 1000, 560);
const quoteRetL = l2Board([['« UN DÎNER', 96, 140], ["QUI N'A DÉBOUCHÉ", 96, 260], ['SUR RIEN DU TOUT »', 96, 380], ['BRUNO RETAILLEAU', 64, 510, '#ffd84d']], '#0a3d91', 6, 3.6, 1000, 600);
const debateBoard = l2Board([['JANVIER : GRAND DÉBAT', 84, 130, '#fff'], ['VOTE À LA FIN :', 96, 300, '#ffd84d'], ['AUCUN', 150, 470, '#ff6b6b']], '#2a2a3a', 5.6, 3.4, 1000, 560);
const l3Podiums = new THREE.Group(); scene.add(l3Podiums);
for (let i = 0; i < 3; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1), toon([0x1f2a44, 0x2a7ab8, 0xf28c28][i])); b.position.set(-4 + i * 4, .7, 0); l3Podiums.add(b); }
ALL.push(centreMayorL, rnCand, l3Chair, l3Table, calRet, noPrim, quoteRetL, debateBoard, l3Podiums);
