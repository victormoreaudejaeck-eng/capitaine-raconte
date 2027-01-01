// ===================== « LES PARISIENS SONT INTERDITS » PARTIE 6 : le poulailler qui cartonne =====================
Object.assign(BOARD, {
  boul: pSign([['EN FRANCE', 90, 120], ['≈ 35 000', 150, 300, '#ffe14d'], ['boulangeries artisanales', 64, 430], ['baguette : autour d\'1 €', 60, 560]], '#1d4f91'),
  cafes: pSign([['« 1 000 CAFÉS »', 110, 130, '#ffe14d'], ['lancé en 2019', 70, 260], ['villages de - de 3 500 hab.', 58, 380], ['en vrai : ≈ 200 accompagnés', 56, 520, '#ffb3b3']], '#1f6f3f'),
  q6: pSign([['L\'ARGENT PUBLIC', 90, 140], ['DOIT-IL SAUVER', 90, 260], ['LES COMMERCES', 90, 380, '#ffe14d'], ['DES VILLAGES ?', 90, 500, '#ffe14d']], '#8a2a2a'),
});
const abo6 = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), toon(0xffffff, {map: canvasTex(520, 680, (c) => { c.fillStyle = '#f7f4ee'; c.fillRect(0, 0, 520, 680); c.fillStyle = '#222'; c.fillRect(0, 0, 520, 110); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 44px Inter'; c.fillText('BAGUETTE+', 260, 72);
  c.fillStyle = '#222'; c.font = '800 38px Inter'; c.fillText('boulangerie-coworking', 260, 180); c.fillStyle = '#1d4f91'; c.font = '900 92px Inter'; c.fillText('7 €', 260, 330); c.font = '800 38px Inter'; c.fillText('/ mois', 260, 390);
  c.fillStyle = '#555'; c.font = '700 32px Inter'; c.fillText('✓ wifi fibre   ✓ brainstorming', 260, 480); c.fillText('✓ baguette « en visio »', 260, 540); c.fillStyle = '#e1000f'; c.font = '900 30px Inter'; c.fillText('pain physique : en option', 260, 630); })})); scene.add(abo6);
const strike6 = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.3), toon(0xffffff, {map: pSign([['GRÈVE', 190, 280, '#fff'], ['zéro œuf', 90, 470, '#ffe14d']], '#e1000f', '#fff', 1024, 560)})); scene.add(strike6);
const eggBasket = new THREE.Group(); scene.add(eggBasket); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.8, .6, .6, 16, 1, true), toon(0xb08050, {side: THREE.DoubleSide})); b.position.y = .3; eggBasket.add(b); const bt = new THREE.Mesh(new THREE.CircleGeometry(.6, 16), toon(0x8a6040)); bt.rotation.x = -Math.PI / 2; bt.position.y = .02; eggBasket.add(bt); }
const cafeSign6 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.3), toon(0xffffff, {map: pSign([['CAFÉ · PAIN · POSTE', 100, 270, '#fff'], ['chez les poules', 70, 450, '#ffe14d']], '#1f6f3f', '#fff', 1024, 560)})); scene.add(cafeSign6);
const plug6 = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), toon(0xffffff, {map: pSign([['🔌 PRISE', 120, 250, '#222'], ['2 € / heure', 90, 440, '#e1000f']], '#ffffff', '#222', 1024, 520)})); scene.add(plug6);
ALL.push(abo6, strike6, eggBasket, cafeSign6, plug6);
