// ===================== Retraites 4 : le doyen candidat à la présidentielle =====================
const r4Rules = r3Board([['PRÉSIDENTIELLE', 76, 110], ['500', 210, 300, '#ffcc33'], ['PARRAINAGES D\'ÉLUS', 62, 410], ['≥ 30 départements', 52, 500], ['50 max. par département', 50, 570]], '#1f3d7a');
const r4Pub = r3Board([['DEPUIS 2016', 96, 140], ['TOUS LES', 90, 280], ['PARRAINS', 110, 400, '#ffcc33'], ['sont publiés', 66, 530]], '#1f2a24');
const r4C2022 = r3Board([['2022', 150, 160, '#ffcc33'], ['12 CANDIDATS', 100, 330], ['au premier tour', 64, 450]], '#1a1f2e');
const r4Limit = r3Board([['DATE LIMITE', 100, 140], ['le 6e vendredi', 70, 280], ['avant le', 60, 370], ['1er TOUR', 110, 500, '#ffcc33']], '#3a1f1f');
const r4Q = r3Board([['LES PARRAINAGES', 80, 140], ['ANONYMES ?', 104, 290, '#ffcc33'], ['OUI', 110, 440], ['ou NON', 80, 560]], '#1a1a1a');
{ const tg = doyen.children.find(m => m.geometry && m.geometry.type === 'PlaneGeometry' && Math.abs(m.position.y - 2.5) < .01); if (tg){ tg.material = toon(0xffffff, {map: rSign2([['104 ANS', 150, 260]], '#2b8a3e')}); } }
// affiche de campagne du doyen
const r4Poster = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), toon(0xffffff, {map: rSign2([['LE DOYEN 2027', 110, 120], ['RETRAITE', 100, 240, '#ffcc33'], ['À 104 ANS', 120, 350, '#ffcc33']], '#1f3d7a', '#fff', 1024, 400)})); scene.add(r4Poster);
// formulaire de parrainage
const r4Form = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), toon(0xffffff, {map: rSign2([['PRÉSENTATION', 90, 120], ['d\'un candidat', 60, 200], ['signature : …', 56, 330]], '#fdfcf4', '#1a1a1a', 600, 400), side: THREE.DoubleSide})); scene.add(r4Form);
// compteur 3 / 500
const R4CNT = n => canvasTex(900, 530, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 900, 530); c.fillStyle = '#ffcc33'; c.font = '900 70px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('PARRAINAGES', 450, 120); c.fillStyle = '#7dff9a'; c.font = '900 240px Inter, sans-serif'; c.fillText(n + ' / 500', 450, 400); });
const r4Count = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.6), toon(0xffffff, {map: R4CNT(0)})); scene.add(r4Count); r4Count.userData.t = {0: R4CNT(0), 3: R4CNT(3)};
function setCnt(n){ r4Count.material.map = r4Count.userData.t[n]; r4Count.material.needsUpdate = true; }
// élus : maire du village, nièce conseillère départementale, sénateur
const r4Niece = makeBlocky({shirt: 0x7a3a8a, pants: 0x2a2a3a, hair: 0x6a3a1a, mood: 'happy'});
const r4Senator = makeBlocky({shirt: 0x2a2a3a, pants: 0x2a2a3a, hair: 0xcccccc, suit: true, tie: 0x1f3d7a, mood: 'smug'});
ALL.push(r4Rules, r4Pub, r4C2022, r4Limit, r4Q, r4Poster, r4Form, r4Count, r4Niece, r4Senator);
