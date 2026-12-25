// ===================== Impôts 4 : la Fondation des milliardaires =====================
Object.assign(i2BTex, {
  M60: iSign([['MÉCÉNAT D\'ENTREPRISE', 74, 110, '#ffcc33'], ['DON : 100 €', 110, 260], ['L\'ÉTAT REND', 80, 380], ['60 € (réduction d\'impôt)', 70, 500, '#7be07b']], '#111', '#fff', 1024, 580),
  CDC: iSign([['COUR DES COMPTES · 2018', 62, 100, '#ffcc33'], ['+ DE 900 M€', 130, 260], ['par an en 2016-2017', 66, 370], ['10 fois plus qu\'en 2004', 66, 490, '#7be07b']], '#111', '#fff', 1024, 580),
  FLV: iSign([['UNE SEULE FONDATION', 70, 110, '#ffcc33'], ['518 M€', 170, 290], ['de réduction d\'impôt', 66, 410], ['2007-2017 (Cour des comptes)', 54, 510, '#7be07b']], '#111', '#fff', 1024, 580),
  PISTE: iSign([['LA COUR PROPOSAIT', 74, 110, '#ffcc33'], ['BAISSER LE TAUX', 100, 250], ['OU', 80, 350], ['PLAFONNER', 110, 470, '#7be07b']], '#111', '#fff', 1024, 580),
  Q4: iSign([['LE MÉCÉNAT DES', 80, 120, '#fff'], ['MILLIARDAIRES', 110, 250, '#ffcc33'], ['GÉNÉROSITÉ…', 90, 380], ['OU IMPÔT DÉGUISÉ ?', 84, 500, '#7be07b']], '#111', '#fff', 1024, 580),
});
// baguette à l'effigie + étiquette prix libre
const i4Price = iPlane(2.6, 1.3, iSign([['PRIX', 110, 150, '#111'], ['« LIBRE »', 110, 300, '#c40012']], '#fffdf2', '#111', 800, 400)); scene.add(i4Price);
const i4Price3 = iPlane(2.6, 1.3, iSign([['BAGUETTE', 100, 150, '#111'], ['3,00 €', 140, 320, '#c40012']], '#fffdf2', '#111', 800, 400)); scene.add(i4Price3);
const i4Bread = new THREE.Group(); scene.add(i4Bread); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.28, 2.2, 8, 14), toon(0xd99a3a, {roughness: .5})); b.rotation.z = Math.PI / 2; i4Bread.add(b); const m = iPlane(.8, .5, canvasTex(256, 160, (c) => { c.fillStyle = '#c8862a'; c.fillRect(0, 0, 256, 160); c.fillStyle = '#7a4a1a'; c.beginPath(); c.arc(128, 70, 38, 0, 7); c.fill(); c.fillRect(80, 104, 96, 50); c.fillStyle = '#ffe680'; c.font = '900 26px Inter'; c.textAlign = 'center'; c.fillText('€', 128, 80); })); m.position.set(0, .02, .29); i4Bread.add(m); }
// pancarte « taxe sur les fondations »
const i4Tax = iPlane(4.2, 1.6, iSign([['TAXE SUR', 120, 160, '#fff'], ['LES FONDATIONS', 110, 300, '#ffcc33']], '#1f3d7a', '#fff', 1024, 400)); scene.add(i4Tax);
const i4Close = iPlane(3.2, 1.4, iSign([['FERMÉ', 180, 260, '#fff']], '#c40012', '#fff', 800, 360)); scene.add(i4Close);
ALL.push(i4Price, i4Price3, i4Bread, i4Tax, i4Close);
