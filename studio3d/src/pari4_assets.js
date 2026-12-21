// ===================== « LES PARISIENS SONT INTERDITS » PARTIE 4 : le nouveau du village =====================
Object.assign(BOARD, {
  nouveau: pSign([['PARTIE 4', 80, 150], ['LE NOUVEAU', 130, 320, '#ffe14d'], ['DU VILLAGE', 100, 470]], '#1f6f3f'),
  tele: pSign([['TÉLÉTRAVAIL · 2023', 66, 120], ['1 SALARIÉ SUR 4', 104, 290, '#ffe14d'], ['au moins un peu chaque mois', 54, 420], ['source : Insee', 48, 560]], '#1d4f91'),
  safer: pSign([['MAISONS DE CAMPAGNE', 66, 120], ['2021 : PRIX +9 %', 108, 290, '#ffe14d'], ['ventes : +21 % en un an', 60, 430], ['source : Safer', 48, 560]], '#1d4f91'),
  tlv: pSign([['LOGEMENT VIDE · ZONE TENDUE', 50, 120], ['TAXÉ 17 %', 120, 280, '#ffe14d'], ['puis 34 % les années suivantes', 56, 420], ['de la valeur locative', 48, 545]], '#1f6f3f'),
});
// le nouveau Parisien : casque audio + ordinateur
const newbie = makeBlocky({shirt: 0x2a2a30, pants: 0xc8b89a, hair: 0x1a1410, slick: true, mood: 'happy'});
{ const hpM = toon(0xf2f2f2); const band = new THREE.Mesh(new THREE.TorusGeometry(.78, .07, 8, 20, Math.PI), hpM); band.position.y = 3.42; newbie.add(band);
  for (const sx of [-1, 1]){ const cup = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .2, 16), hpM); cup.rotation.z = Math.PI / 2; cup.position.set(sx * .68, 3.35, 0); newbie.add(cup); }
  const lap = new THREE.Group(); const lb = new THREE.Mesh(new THREE.BoxGeometry(.07, .62, .9), toon(0xb8bcc4, {metalness: .5, roughness: .3})); lap.add(lb); const logo = new THREE.Mesh(new THREE.CircleGeometry(.08, 12), toon(0xffffff)); logo.rotation.y = Math.PI / 2; logo.position.x = .04; lap.add(logo);
  lap.position.set(1.3, 2.05, .1); newbie.add(lap); newbie.userData.lap = lap; }
// pancarte « À VENDRE » sur la boulangerie
const saleSign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.5), toon(0xffffff, {map: pSign([['À VENDRE', 170, 300, '#e1000f'], ['maison du boulanger', 64, 470, '#222']], '#ffffff', '#e1000f', 1024, 600)})); saleSign.position.set(-2, 2.6, 4.08); bakery.add(saleSign);
// valise de billets
const cashCase = new THREE.Group(); scene.add(cashCase);
{ const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, .35, 1.1), toon(0x3a2a1a)); base.position.y = .18; cashCase.add(base); const lid = new THREE.Mesh(new THREE.BoxGeometry(1.6, .08, 1.1), toon(0x3a2a1a)); lid.position.set(0, .38, -.55); lid.rotation.x = -1.3; lid.geometry.translate(0, 0, .55); cashCase.add(lid);
  const billT = canvasTex(128, 64, (c) => { c.fillStyle = '#7cc48a'; c.fillRect(0, 0, 128, 64); c.strokeStyle = '#2f7a40'; c.lineWidth = 6; c.strokeRect(6, 6, 116, 52); c.fillStyle = '#2f7a40'; c.font = '900 34px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('500 €', 64, 44); });
  for (let i = 0; i < 12; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(.42, .12, .22), [toon(0x7cc48a), toon(0x7cc48a), toon(0xffffff, {map: billT}), toon(0x7cc48a), toon(0x7cc48a), toon(0x7cc48a)]); b.position.set(-.55 + (i % 4) * .37, .4 + Math.floor(i / 8) * .12, -.3 + (Math.floor(i / 4) % 2) * .5); cashCase.add(b); } }
// clés de la maison
const keys = new THREE.Group(); scene.add(keys); { const ring = new THREE.Mesh(new THREE.TorusGeometry(.18, .04, 8, 18), toon(0xd8b030, {metalness: .8, roughness: .3})); keys.add(ring); const k = new THREE.Mesh(new THREE.BoxGeometry(.08, .5, .03), toon(0xd8b030, {metalness: .8, roughness: .3})); k.position.y = -.38; keys.add(k); }
ALL.push(newbie, cashCase, keys);
