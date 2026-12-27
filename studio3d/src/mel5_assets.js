// ===================== MÉLENCHON PARTIE 5 : la ville flottante des milliardaires =====================
Object.assign(B3, {
  flags: jSign([['PAVILLONS DE LIBRE IMMATRICULATION', 50, 110], ['PANAMA · LIBERIA · ÎLES MARSHALL', 56, 230, '#ffffff'], ['≈ 40 %', 200, 420, '#f0cf5a'], ['du tonnage mondial à eux trois', 54, 540]], '#1a3a6a'),
  thiel: jSign([['2008 · SEASTEADING INSTITUTE', 58, 120], ['VILLES FLOTTANTES', 96, 250], ['500 000 $', 170, 420, '#f0cf5a'], ['de Peter Thiel (cofondateur de PayPal)', 46, 545]], '#2a1f3a'),
  usa: jSign([['ÉTATS-UNIS', 110, 140], ['L\'IMPÔT SUIT LE PASSEPORT', 70, 260], ['OÙ QUE TU VIVES', 110, 420, '#f0cf5a'], ['(revenus mondiaux, même à l\'étranger)', 46, 545]], '#4a1a1a'),
});
const seaM5 = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), toon(0x3a8ab8, {roughness: .2})); seaM5.rotation.x = -Math.PI / 2; seaM5.position.y = .05; scene.add(seaM5);
// le yacht5
const yacht5 = new THREE.Group(); scene.add(yacht5); { const hull = new THREE.Mesh(new THREE.BoxGeometry(8, 2.6, 30), toon(0xffffff)); hull.position.y = 1.3; yacht5.add(hull); const bow = new THREE.Mesh(new THREE.ConeGeometry(4, 8, 4), toon(0xffffff)); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, .45); bow.position.set(0, 1.3, 19); yacht5.add(bow);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(8.05, .3, 30), toon(0x1a2a4a)); stripe.position.y = .5; yacht5.add(stripe);
  const d1 = new THREE.Mesh(new THREE.BoxGeometry(7, 2.2, 18), toon(0xf2f2f2)); d1.position.set(0, 3.7, -3); yacht5.add(d1); const w1 = new THREE.Mesh(new THREE.BoxGeometry(7.05, .8, 17), toon(0x1a2a3a, {roughness: .1})); w1.position.set(0, 3.9, -3); yacht5.add(w1);
  const d2 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.8, 10), toon(0xf2f2f2)); d2.position.set(0, 5.7, -5); yacht5.add(d2); const w2 = new THREE.Mesh(new THREE.BoxGeometry(5.65, .6, 9), toon(0x1a2a3a, {roughness: .1})); w2.position.set(0, 5.9, -5); yacht5.add(w2);
  const deckF = new THREE.Mesh(new THREE.BoxGeometry(7.6, .1, 11), toon(0xc8a070)); deckF.position.set(0, 2.65, 10); yacht5.add(deckF);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 4, 8), toon(0xcccccc)); pole.position.set(0, 4.6, -14.5); yacht5.add(pole);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.1), toon(0xffffff, {side: THREE.DoubleSide, map: jSign([['PAVILLON', 120, 250], ['QUI COÛTE', 120, 400], ['LE MOINS', 120, 550]], '#2a6a3a', '#fff', 1024, 640)})); fl.position.set(.95, 6, -14.5); yacht5.add(fl); yacht5.userData.flag = fl;
  const name = new THREE.Mesh(new THREE.PlaneGeometry(6, 1), toon(0xffffff, {map: jSign([['« NULLE PART »', 150, 400, '#1a2a4a']], '#ffffff', '#1a2a4a', 1024, 560)})); name.position.set(4.03, 1.6, -10); name.rotation.y = Math.PI / 2; yacht5.add(name); }
// table du petit-déjeuner vide
const brunch = new THREE.Group(); scene.add(brunch); { const top = new THREE.Mesh(new THREE.BoxGeometry(4.4, .15, 2.2), toon(0xffffff)); top.position.y = 1.7; brunch.add(top); for (const x of [-2, 2]) for (const z of [-.9, .9]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.7, .12), toon(0xd8b030, {metalness: .7})); l.position.set(x, .85, z); brunch.add(l); }
  for (let i = 0; i < 4; i++){ const pl = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, .04, 20), toon(0xffffff)); pl.position.set(-1.5 + i, 1.8, .3); brunch.add(pl); }
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(.5, .4, .3, 16, 1, true), toon(0xb08040, {side: THREE.DoubleSide})); basket.position.set(0, 1.95, -.5); brunch.add(basket); const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .5), toon(0xffffff, {map: jSign([['VIDE', 200, 420, '#e1000f']], '#ffffff', '#e1000f', 1024, 560)})); tag.position.set(0, 2.5, -.5); brunch.add(tag); }
// contrat
const contract = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.9), toon(0xffffff, {side: THREE.DoubleSide, map: canvasTex(560, 760, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 560, 760); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 60px sans-serif'; c.fillText('CONTRAT', 280, 100); c.font = '700 34px sans-serif'; c.textAlign = 'left'; ['✔ salaire déclaré', '✔ congés payés', '✔ impôts en France', '✔ retour le soir'].forEach((t, i) => c.fillText(t, 60, 220 + i * 90)); c.fillStyle = '#1f3d9a'; c.font = 'italic 40px serif'; c.fillText('signature : ___', 60, 640); })})); scene.add(contract);
// quai
const quay = new THREE.Group(); scene.add(quay); { const q = new THREE.Mesh(new THREE.BoxGeometry(60, 1.2, 8), toon(0xb8b0a0)); q.position.y = .6; quay.add(q); for (let i = 0; i < 6; i++){ const b = new THREE.Mesh(new THREE.CylinderGeometry(.3, .35, .8, 10), toon(0x333333)); b.position.set(-25 + i * 10, 1.6, 3.4); quay.add(b); } }
const phone5 = new THREE.Mesh(new THREE.BoxGeometry(.3, .55, .06), toon(0x111111)); scene.add(phone5);
ALL.push(seaM5, yacht5, brunch, contract, quay, phone5);
