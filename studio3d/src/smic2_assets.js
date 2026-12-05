// ===================== SMIC PARTIE 2 : la cagnotte « Un centime pour un croissant » (vraies mesures pouvoir d'achat) =====================
function board6(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = sSign(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } scene.add(g); return g; }
// téléphone de la cagnotte
const phoneTex = (amount) => canvasTex(360, 680, (c) => { c.fillStyle = '#0f6b4a'; c.fillRect(0, 0, 360, 680); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('CAGNOTTE', 180, 110); c.font = '800 34px Inter'; c.fillText('Un centime', 180, 200); c.fillText('pour un croissant', 180, 245);
  c.fillStyle = '#ffd84a'; c.font = '900 64px Inter'; const k = Math.min(1, 320 / c.measureText(amount).width); c.font = `900 ${64 * k}px Inter`; c.fillText(amount, 180, 390); c.fillStyle = '#fff'; c.fillRect(50, 470, 260, 90); c.fillStyle = '#0f6b4a'; c.font = '900 44px Inter'; c.fillText('DONNER', 180, 530); });
const POT = ['0,01 €', '100 €', '1 000 €', '10 000 €'].map(phoneTex);
const phone = new THREE.Group(); scene.add(phone); { const b = new THREE.Mesh(new THREE.BoxGeometry(.95, 1.75, .1), toon(0x1a1a1a)); phone.add(b); const s = new THREE.Mesh(new THREE.PlaneGeometry(.85, 1.6), toon(0xffffff, {map: POT[0]})); s.position.z = .06; phone.add(s); phone.userData.s = s; }
function setPot(i){ phone.userData.s.material.map = POT[i]; phone.userData.s.material.needsUpdate = true; potBoard.children[0].material[4].map = POT_B[i]; potBoard.children[0].material[4].needsUpdate = true; }
const POT_B = ['0,01 €', '100 €', '1 000 €', '10 000 €'].map(a => sSign([['CAGNOTTE', 80, 120], ['« un centime pour', 54, 220], ['un croissant »', 54, 290], [a, 150, 470, '#ffd84a']], '#0f6b4a', '#fff', 720, 650));
const potBoard = board6([['CAGNOTTE', 80, 120]], '#0f6b4a'); potBoard.children[0].material[4].map = POT_B[0];
// pluie de pièces
const coinRain = new THREE.Group(); scene.add(coinRain); { const m = toon(0xd8b84a, {metalness: .5, roughness: .3}); for (let i = 0; i < 60; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .05, 16), m); c.userData.x = (Math.random() - .5) * 12; c.userData.z = (Math.random() - .5) * 6; c.userData.o = Math.random() * 10; c.userData.r = Math.random() * 6; coinRain.add(c); } }
function coinRainAt(t){ coinRain.children.forEach(c => { const u = c.userData; c.position.set(u.x, 10 - ((t * 4 + u.o) % 10), u.z); c.rotation.set(t * 5 + u.r, u.r, t * 3); }); }
// le ministre (personnage fictif) + conférence de presse
const minister = makeBlocky({shirt: 0x2a2e3a, pants: 0x2a2e3a, hair: 0x8a8a8a, suit: true, tie: 0x1f3d7a, slick: true, mood: 'smug'});
const presser = new THREE.Group(); scene.add(presser); { const pd = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.3, 1), toon(0x1f3d7a)); pd.position.y = 1.15; presser.add(pd); const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .9), toon(0xffffff, {map: canvasTex(300, 200, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 100, 200); c.fillStyle = '#fff'; c.fillRect(100, 0, 100, 200); c.fillStyle = '#e1000f'; c.fillRect(200, 0, 100, 200); })})); fr.position.set(0, 1.5, .51); presser.add(fr);
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2), toon(0xffffff, {map: sSign([['TRIMESTRE', 120, 150], ['ANTI-INFLATION', 120, 290], ['comme en mars 2023', 54, 380, '#ffd84a']], '#1f3d7a', '#fff', 1024, 400)})); ban.position.set(0, 5.6, -1.6); presser.add(ban); }
const listBoard = board6([['PRIX LES PLUS BAS', 64, 100], ['POSSIBLE', 64, 170], ['(produits choisis', 44, 235, '#ffd84a'], ['par les supermarchés)', 44, 285, '#ffd84a'], ['Pâtes : OUI', 66, 380], ['Lessive : OUI', 66, 460], ['Croissant : NON', 76, 570, '#ff6b6b']], '#1f3d7a');
const chequeBoard = board6([['CHÈQUE', 84, 120], ['100 €', 190, 330, '#0f6b4a'], ['comme l\'indemnité', 52, 450], ['inflation de Castex, 2021', 46, 520]], '#fffdf2', '#111');
const chequeS = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1), toon(0xffffff, {map: sSign([['CHÈQUE', 90, 120], ['100 €', 170, 300, '#0f6b4a']], '#fffdf2', '#111', 600, 340)})); scene.add(chequeS);
const tagCroissant = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.44), toon(0xffffff, {map: tagTex('CROISSANT', '1,30 €', '1,31 €')})); scene.add(tagCroissant);
const primeBoard = board6([['PRIME DE PARTAGE', 66, 110], ['DE LA VALEUR', 66, 185], ['jusqu\'à 3 000 €', 72, 300, '#ffd84a'], ['FACULTATIVE', 104, 440, '#ff6b6b'], ['le patron décide', 52, 540]], '#3a2a5a');
const boss = makeBlocky({shirt: 0x4a3a2a, pants: 0x2a2420, hair: 0x2a1d14, suit: true, tie: 0xd4af37, slick: true, mood: 'smug'});
const smicBoard = board6([['SMIC', 110, 130], ['+1,6 %', 170, 320, '#ffd84a'], ['1er décembre 2026', 56, 430], ['1er coup de pouce', 52, 510], ['depuis 2012', 52, 575]], '#0f6b4a');
const chartBoard = board6([['POUVOIR D\'ACHAT', 74, 120], ['+10 000 €', 150, 320, '#7dff9a'], ['(dont : la cagnotte)', 56, 450], ['chiffres du ministre', 44, 540, '#cfd8e8']], '#1f3d7a');
ALL.push(phone, potBoard, coinRain, minister, presser, listBoard, chequeBoard, chequeS, tagCroissant, primeBoard, boss, smicBoard, chartBoard);
