// ===================== LA VILLE COUPÉE EN DEUX, PARTIE 2 : les enchères de la boulangerie (vraies mesures des programmes) =====================
// panneau d'enchère sur pieds (texte resserré pour le cadre vertical)
function board5(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = mSign2(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } scene.add(g); return g; }
const C_RED = '#c2273d', C_NAVY = '#1f3d7a';
const bidL1 = board5([['OFFRE LFI', 70, 110], ['SMIC', 120, 260], ['1 600 € NET', 110, 390], ['pour le boulanger', 54, 500], ['programme NFP, 2024', 44, 590, '#ffd6dc']], C_RED);
const bidR1 = board5([['OFFRE RN', 70, 110], ['TVA À 0 %', 130, 280], ['sur la baguette', 64, 400], ['programme RN, 2024', 44, 560, '#d6e2ff']], C_NAVY);
const bidL2 = board5([['OFFRE LFI', 70, 110], ['PRIX DE LA', 84, 240], ['BAGUETTE', 110, 360], ['BLOQUÉ', 120, 490], ['par décret (NFP, 2024)', 44, 590, '#ffd6dc']], C_RED);
const bidR2 = board5([['OFFRE RN', 70, 110], ['0 IMPÔT', 120, 250], ['SUR LE REVENU', 74, 360], ['pour les - de 30 ans', 60, 460], ['programme Le Pen, 2022', 44, 580, '#d6e2ff']], C_NAVY);
const bidL3 = board5([['OFFRE LFI', 70, 110], ['RETRAITE', 120, 250], ['À 60 ANS', 120, 380], ['on abroge la réforme', 56, 480], ['programme NFP, 2024', 44, 580, '#ffd6dc']], C_RED);
const bidR3 = board5([['OFFRE RN', 70, 110], ['NOUS AUSSI,', 96, 240], ['ON ABROGE…', 96, 360], ['DANS UN SECOND TEMPS', 60, 470], ['Jordan Bardella, juin 2024', 40, 580, '#d6e2ff']], C_NAVY);
// pancartes « À VENDRE » / « VENDU (moitié) »
const forSale = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.2), toon(0xffffff, {map: mSign2([['À VENDRE', 150, 260]], '#e0a020', '#1a1a1a')})); scene.add(forSale);
const soldL = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1), toon(0xffffff, {map: mSign2([['VENDU', 140, 200], ['moitié LFI', 70, 330]], C_RED)})); scene.add(soldL);
const soldR = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1), toon(0xffffff, {map: mSign2([['VENDU', 140, 200], ['moitié RN', 70, 330]], C_NAVY)})); scene.add(soldR);
// écharpes + maires des deux camps
function sash2(p){ const tex = canvasTex(64, 256, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 22, 256); c.fillStyle = '#ffffff'; c.fillRect(21, 0, 22, 256); c.fillStyle = '#e1000f'; c.fillRect(42, 0, 22, 256); });
  const s = new THREE.Mesh(new THREE.BoxGeometry(.34, 2.0, .06), toon(0xffffff, {map: tex})); s.position.set(0, 2.05, .44); s.rotation.z = .62; p.add(s); }
const mayorL = makeBlocky({shirt: 0xc2273d, pants: 0x2a2a3a, hair: 0x3a2614, messy: true, mood: 'angry'}); sash2(mayorL);
const mayorR = makeBlocky({shirt: 0x1f3d7a, pants: 0x1a2238, hair: 0x1a1410, slick: true, suit: true, tie: 0x0a1a3a, mood: 'smug'}); sash2(mayorR);
// palettes d'enchères
function paddle(col, txt){ const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.2, .12), toon(0x6a4a2a)); h.position.y = -.6; g.add(h); const pd = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .06, 24), toon(0xffffff, {map: mSign2([[txt, 200, 260]], col, '#fff', 400, 400)})); pd.rotation.x = Math.PI / 2; pd.position.y = .4; g.add(pd); scene.add(g); return g; }
const padL = paddle(C_RED, 'LFI'), padR = paddle(C_NAVY, 'RN');
function holdPaddle(p, pad, side = 1, up = 1){ const a = side > 0 ? p.userData.armR : p.userData.armL; a.rotation.x = -2.9 * up; a.updateMatrixWorld(true); p.updateMatrixWorld(true); const w = a.localToWorld(V(0, -1.4, 0)); pad.position.copy(w); pad.position.y += .7; pad.rotation.set(0, p.rotation.y, 0); }
// le boulanger (toque + tablier)
const baker2 = makeBlocky({shirt: 0xf4f4f0, pants: 0x3a3a48, hair: 0x6a4a2a, mood: 'scared'});
{ const toq = new THREE.Mesh(new THREE.CylinderGeometry(.6, .5, .9, 18), toon(0xffffff)); toq.position.y = 4.55; baker2.add(toq); const puff = new THREE.Mesh(new THREE.SphereGeometry(.68, 16, 10), toon(0xffffff)); puff.position.y = 5.0; puff.scale.y = .6; baker2.add(puff);
  const apron = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, .05), toon(0xdcd2bc)); apron.position.set(0, 1.7, .43); baker2.add(apron); }
// intérieur : le four pile sur la frontière
const ovenRoom = new THREE.Group(); scene.add(ovenRoom); ovenRoom.position.set(0, 0, 500);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), toon(0xd8c8a8)); fl.rotation.x = -Math.PI / 2; ovenRoom.add(fl); for (const [x, col] of [[-5, 0xf6d0d4], [5, 0xd0dcf6]]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(10, 9), toon(col)); w.position.set(x, 4.5, -4); ovenRoom.add(w); }
  const line = new THREE.Mesh(new THREE.BoxGeometry(.12, .02, 12), toon(0xffffff)); line.position.set(0, .02, 0); ovenRoom.add(line); const lineW = new THREE.Mesh(new THREE.PlaneGeometry(.12, 9), toon(0xffffff)); lineW.position.set(0, 4.5, -3.98); ovenRoom.add(lineW);
  const oven = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 2), toon(0x6a6a70)); oven.position.set(0, 1.5, -2.8); ovenRoom.add(oven); const door = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), toon(0x1a1a1a)); door.position.set(0, 1.7, -1.79); ovenRoom.add(door);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .15, 16), toon(0xe0a020)); knob.rotation.x = Math.PI / 2; knob.position.set(0, 2.75, -1.75); ovenRoom.add(knob); ovenRoom.userData.knob = knob;
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .5), toon(0xffffff, {map: mSign2([['FOUR (indivisible)', 110, 240]], '#2a2a2a')})); lbl.position.set(0, 3.4, -1.79); ovenRoom.add(lbl);
  for (const [x, col] of [[-6, 0xc2273d], [6, 0x1f3d7a]]){ const sh = new THREE.Mesh(new THREE.BoxGeometry(3.4, .15, 1), toon(0x8a6a4a)); sh.position.set(x, 2.2, -3.4); ovenRoom.add(sh); const sh2 = sh.clone(); sh2.position.y = 3.4; ovenRoom.add(sh2); }
  const bulb = new THREE.PointLight(0xffe0b0, 30, 22); bulb.position.set(0, 7, 3); ovenRoom.add(bulb); }
ALL.push(bidL1, bidR1, bidL2, bidR2, bidL3, bidR3, forSale, soldL, soldR, mayorL, mayorR, padL, padR, baker2, ovenRoom);
