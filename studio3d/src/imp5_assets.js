// ===================== Impôts 5 : le musée de la baguette défiscalisé =====================
Object.assign(i2BTex, {
  PLAF: iSign([['LA LIMITE', 90, 110, '#ffcc33'], ['20 000 €', 130, 250], ['ou 5 ‰ du chiffre d\'affaires', 62, 360], ['le surplus : reporté sur 5 ans', 58, 480, '#7be07b']], '#111', '#fff', 1024, 580),
  P40: iSign([['DEPUIS 2020', 90, 110, '#ffcc33'], ['AU-DELÀ DE 2 M€', 100, 250], ['DE DONS', 80, 350], ['RÉDUCTION : 40 %', 100, 480, '#7be07b']], '#111', '#fff', 1024, 580),
  Q5: iSign([['PLAFONNER', 110, 140, '#ffcc33'], ['LA RÉDUCTION', 96, 270], ['DES MILLIARDAIRES ?', 84, 390], ['OUI ou NON', 96, 510, '#7be07b']], '#111', '#fff', 1024, 580),
});
const museum5 = new THREE.Group(); scene.add(museum5); { const wm = toon(0xf4f1ea); const back = new THREE.Mesh(new THREE.BoxGeometry(16, 9, .4), wm); back.position.set(0, 4.5, -4.3); museum5.add(back); for (const x of [-7.9, 7.9]){ const sw = new THREE.Mesh(new THREE.BoxGeometry(.4, 9, 9), wm); sw.position.set(x, 4.5, 0); museum5.add(sw); } const fl = new THREE.Mesh(new THREE.BoxGeometry(16, .3, 9), toon(0xc8b89a)); fl.position.y = .15; museum5.add(fl);
  for (let i = 0; i < 6; i++){ const f = new THREE.Mesh(new THREE.BoxGeometry(.25, 9, .25), toon(0xd4a017, {metalness: .7, roughness: .3})); f.position.set(-7.5 + i * 3, 4.5, 4.55); museum5.add(f); }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(16.6, .5, 9.6), toon(0xd4a017, {metalness: .7, roughness: .3})); roof.position.y = 9.2; museum5.add(roof);
  const giant = new THREE.Mesh(new THREE.CapsuleGeometry(.9, 8, 8, 16), toon(0xd99a3a)); giant.rotation.z = Math.PI / 2; giant.position.set(0, 3.4, 0); museum5.add(giant);
  const ped = new THREE.Mesh(new THREE.BoxGeometry(5, 2, 2), toon(0xf4f1ea)); ped.position.set(0, 1, 0); museum5.add(ped);
  const name = iPlane(11, 1.4, canvasTex(1024, 130, (c) => { const g = c.createLinearGradient(0, 0, 0, 130); g.addColorStop(0, '#ffe680'); g.addColorStop(.5, '#d4a017'); g.addColorStop(1, '#a87a0a'); c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, 1024, 130); c.fillStyle = g; c.font = '900 84px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('MUSÉE DE LA BAGUETTE', 512, 100); })); name.position.set(0, 10.4, 4.6); museum5.add(name);
  }
const hours5 = iPlane(2.2, 1.6, iSign([['HORAIRES', 90, 110, '#111'], ['1er mardi du mois', 60, 220, '#111'], ['14 h – 16 h', 110, 360, '#c40012']], '#fffdf2', '#111', 800, 420)); scene.add(hours5);
const full5 = iPlane(3.2, 1.2, iSign([['COMPLET', 150, 200, '#fff'], ['réservé aux amis de la fondation', 44, 320, '#ffcc33']], '#c40012', '#fff', 1024, 400)); scene.add(full5);
const rope5 = new THREE.Group(); scene.add(rope5); { for (const x of [-1.6, 1.6]){ const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 1.4, 10), toon(0xd4a017, {metalness: .7})); p.position.set(x, .7, 0); rope5.add(p); } const r = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 3.2, 8), toon(0xc40012)); r.rotation.z = Math.PI / 2; r.position.y = 1.2; rope5.add(r); }
const museum5b = museum5.clone(); scene.add(museum5b);
ALL.push(museum5, hours5, full5, rope5, museum5b);
