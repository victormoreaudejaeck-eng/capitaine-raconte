// ===================== SMIC PARTIE 4 : la nouvelle formule (et les branches sous le SMIC) =====================
const noRaiseBoard = board6([['1er JANVIER 2027', 66, 120], ['PAS DE HAUSSE', 92, 260, '#ffd84a'], ['celle de décembre', 56, 390], ['l\'avait avancée', 56, 460], ['(gouvernement, 17/12)', 44, 560, '#cfd8e8']], '#1f3d7a');
const smicBoard4 = board6([['SMIC', 110, 140], ['12,51 €', 150, 330, '#ffd84a'], ['brut de l\'heure', 60, 450], ['depuis le 1er déc. 2026', 46, 550, '#cfd8e8']], '#0f6b4a');
const branchBoard = board6([['147 BRANCHES', 100, 140], ['avec un minimum', 60, 260], ['SOUS LE SMIC', 92, 370, '#ffd84a'], ['après la hausse de décembre', 46, 480], ['(ministère du Travail)', 44, 560, '#cfd8e8']], '#7a1f2a');
const lawBoard4 = board6([['MAIS LA LOI', 92, 160], ['on paie au moins', 62, 300], ['LE SMIC', 120, 440, '#ffd84a']], '#2a2a2a');
const gridBoard = board6([['GRILLE DE BRANCHE', 64, 110], ['échelon 1 : 12,40 €', 60, 230, '#ff8a8a'], ['échelon 2 : 12,49 €', 60, 320, '#ff8a8a'], ['échelon 3 : 12,55 €', 60, 410], ['(exemple fictif)', 44, 540, '#cfd8e8']], '#3a3a44');
const q4Board = board6([['BRANCHES SOUS LE SMIC', 56, 130], ['ON SANCTIONNE ?', 84, 280, '#ffd84a'], ['OUI', 110, 430], ['ou NON', 80, 550]], '#1a1a1a');
// la machine à formule des experts
const SCREEN = { q: sSign([['?', 260, 330]], '#0a1a10', '#7dff8a', 640, 400), calc: sSign([['CALCUL…', 130, 240]], '#0a1a10', '#7dff8a', 640, 400), zero: sSign([['+ 0,0 %', 180, 260]], '#0a1a10', '#ff6a6a', 640, 400) };
const machine = new THREE.Group(); scene.add(machine);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.6, 1.6), toon(0x8a9aa8, {metalness: .4, roughness: .4})); b.position.y = 1.9; b.castShadow = true; machine.add(b);
  const scrM = new THREE.MeshBasicMaterial({map: SCREEN.q}); const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.2), scrM); scr.position.set(0, 2.3, .81); machine.add(scr); machine.userData.scrM = scrM;
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .4), toon(0xffffff, {map: sSign([['FORMULE DES EXPERTS', 64, 110]], '#1f3d7a', '#ffffff', 900, 160)})); lbl.position.set(0, 3.0, .81); machine.add(lbl);
  for (let i = 0; i < 4; i++){ const k = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .12, 14), toon([0xe0a020, 0xd83a3a, 0x3a9a5a, 0x2a7ad8][i])); k.rotation.x = Math.PI / 2; k.position.set(-.9 + i * .6, 1.2, .82); machine.add(k); }
  for (const x of [-1.3, 1.3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, .6, .2), toon(0x555555)); l.position.set(x, .3, 0); machine.add(l); }
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1), toon(0x555555)); ant.position.set(1.2, 3.7, 0); machine.add(ant); const bulb = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 10), new THREE.MeshBasicMaterial({color: 0xff4040})); bulb.position.set(1.2, 4.25, 0); machine.add(bulb); machine.userData.bulb = bulb; }
function setScreen(k){ machine.userData.scrM.map = SCREEN[k]; machine.userData.scrM.needsUpdate = true; }
// table de négociation de branche
const nego = new THREE.Group(); scene.add(nego);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(6, .2, 2.2), toon(0x8a5a3a)); top.position.y = 1.7; top.castShadow = true; nego.add(top); for (const [x, z] of [[-2.7, -.9], [2.7, -.9], [-2.7, .9], [2.7, .9]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.7, .18), toon(0x6a4428)); l.position.set(x, .85, z); nego.add(l); }
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), toon(0xffffff, {map: sSign([['PROCHAINE', 70, 140], ['RÉUNION', 80, 250], ['…', 120, 360]], '#ffffff', '#c8202a', 640, 420)})); cal.rotation.x = -Math.PI / 2 + .3; cal.position.set(0, 1.85, .1); nego.add(cal); }
const boss4 = makeBlocky({shirt: 0x2a2a3a, pants: 0x1a1a22, hair: 0x6a6a6a, suit: true, tie: 0xc8202a, mood: 'smug'});
ALL.push(noRaiseBoard, smicBoard4, branchBoard, lawBoard4, gridBoard, q4Board, machine, nego, boss4);
