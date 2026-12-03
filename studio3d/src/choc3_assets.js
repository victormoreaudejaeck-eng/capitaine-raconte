// ===================== CHOCOLATINE PARTIE 3 : la guerre des viennoiseries (vraies références politiques) =====================
// panneau sur pieds (texte resserré pour le cadre vertical)
function board3(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = signFit(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } g.userData.mat = pan.material[4]; scene.add(g); return g; }
const amendBoard = board3([['ASSEMBLÉE NATIONALE', 46, 90], ['MAI 2018', 54, 170], ['AMENDEMENT', 74, 290], ['« CHOCOLATINE »', 70, 380], ['déposé par', 44, 470], ['des députés LR', 52, 540]], '#1d3d7a');
const wallSign = board3([['LE MUR', 96, 160], ['PAYÉ PAR', 80, 300], ['LA VILLE', 80, 420], ['D\'EN FACE', 80, 540]], '#8a1f2a');
const priceBoard = board3([['DOUANE', 80, 110], ['CHOCOLATINE', 66, 220], ['1,20 €', 80, 330], ['→ 2,40 €', 96, 450], ['+100 % de droits', 46, 560]], '#2a2a2a', '#ffe14d');
const resultBoard = board3([['RÉFÉRENDUM', 72, 120], ['ON QUITTE', 70, 240], ['LES AUTRES ?', 70, 330], ['OUI', 90, 460, ], ['51,9 %', 110, 590]], '#1f6f3f');
const treatyBoard = board3([['TRAITÉ DE PAIX', 62, 120], ['on dira', 54, 240], ['PAIN AU', 100, 380], ['CHOCOLATINE', 84, 500], ['signé : les 2 maires', 40, 590]], '#f6efe0', '#3a1c0e');
// écharpes tricolores + bérets pour les deux maires
function sash(p){ const tex = canvasTex(64, 256, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 22, 256); c.fillStyle = '#ffffff'; c.fillRect(21, 0, 22, 256); c.fillStyle = '#e1000f'; c.fillRect(42, 0, 22, 256); });
  const s = new THREE.Mesh(new THREE.BoxGeometry(.34, 2.0, .06), toon(0xffffff, {map: tex})); s.position.set(0, 2.05, .44); s.rotation.z = .62; p.add(s); }
const mayorC = makeBlocky({shirt: 0x1f3d7a, pants: 0x1a2238, hair: 0x8a8a8a, suit: true, tie: 0xd8963a, mood: 'angry'}); sash(mayorC);
{ const b = new THREE.Mesh(new THREE.CylinderGeometry(.74, .74, .2, 20), toon(0x1a1a1a)); b.position.set(.08, 4.25, 0); b.rotation.z = .12; mayorC.add(b); }
const mayorP = makeBlocky({shirt: 0x8a1f2a, pants: 0x2a1a1a, hair: 0x1a1410, suit: true, tie: 0x3a1c0e, slick: true, mood: 'smug'}); sash(mayorP);
const driver = makeBlocky({shirt: 0x5a7a4a, pants: 0x2a3a4a, hair: 0x3a2614, mood: 'neutral'}); { const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, .3, 1.3), toon(0xe1000f)); cap.position.y = 4.12; driver.add(cap); const br = new THREE.Mesh(new THREE.BoxGeometry(1.3, .08, .6), toon(0xb0000c)); br.position.set(0, 4.0, .85); driver.add(br); }
// le mur (rangées de briques qui montent)
const bwall = new THREE.Group(); scene.add(bwall);
{ const bm = [toon(0xb5653f), toon(0xa85a36), toon(0xc2724a)]; for (let r = 0; r < 9; r++) for (let i = 0; i < 16; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .6, .8), bm[(r + i) % 3]); b.position.set(-12 + i * 1.6 + (r % 2) * .8, .3 + r * .64, 0); b.castShadow = true; b.userData.r = r; bwall.add(b); } }
function wallUp(k){ bwall.children.forEach(b => { b.visible = b.userData.r < Math.round(k * 9); }); }
// urne
const urn3 = new THREE.Group(); scene.add(urn3);
{ const tbl = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 1.6), toon(0x6a4a2a)); tbl.position.y = .7; urn3.add(tbl); const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), toon(0xdff2ff, {transparent: true, opacity: .5, roughness: .05})); box.position.y = 2.15; urn3.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, .12, 1.5), toon(0x333333)); lid.position.y = 2.95; urn3.add(lid); for (let i = 0; i < 12; i++){ const pp = new THREE.Mesh(new THREE.BoxGeometry(.4, .02, .26), toon(0xffffff)); pp.position.set(Math.sin(i * 2.1) * .45, 1.5 + (i % 5) * .1, Math.cos(i * 1.7) * .45); pp.rotation.set(i, i * .7, 0); urn3.add(pp); } }
const ballot = new THREE.Mesh(new THREE.BoxGeometry(.5, .02, .32), toon(0xffffff)); scene.add(ballot);
// camions de viennoiseries
function truck(col){ const g = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 6), [toon(0xffffff, {map: signFit([['VIENNOISERIES', 90, 160]], '#ffffff', '#8a3b2a', 1024, 256)}), toon(0xffffff, {map: signFit([['VIENNOISERIES', 90, 160]], '#ffffff', '#8a3b2a', 1024, 256)}), toon(0xffffff), toon(0x333333), toon(0xffffff), toon(0xffffff)]); box.position.set(0, 2.3, -1); box.castShadow = true; g.add(box);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.1, 2), toon(col)); cab.position.set(0, 1.75, 3); cab.castShadow = true; g.add(cab); const ws = new THREE.Mesh(new THREE.BoxGeometry(2.3, .9, .05), toon(0x24313f, {roughness: .05})); ws.position.set(0, 2.25, 4.01); g.add(ws);
  for (const [x, z] of [[-1.2, 3], [1.2, 3], [-1.2, -2.6], [1.2, -2.6]]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 14), toon(0x111111)); w.rotation.z = Math.PI / 2; w.position.set(x, .5, z); g.add(w); }
  const c = chocoMesh(1.2); c.position.set(0, 4.1, -1); g.add(c); scene.add(g); return g; }
const trucks = [0xe1000f, 0x2a5aa0, 0xf2b705, 0x2b8a3e, 0x9b5de5].map(truck);
// table du sommet
const summit = new THREE.Group(); scene.add(summit);
{ const tb = new THREE.Mesh(new THREE.BoxGeometry(6, .25, 2.4), toon(0x6a4428)); tb.position.y = 1.7; tb.castShadow = true; summit.add(tb); for (const [x, z] of [[-2.7, -1], [2.7, -1], [-2.7, 1], [2.7, 1]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.6, .2), toon(0x4a2a18)); l.position.set(x, .8, z); summit.add(l); }
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), toon(0xffffff, {map: PAPER_T()})); paper.rotation.x = -Math.PI / 2; paper.position.set(0, 1.84, .1); summit.add(paper);
  for (const x of [-1.4, 1.4]){ const pen = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .6, 8), toon(0x1a1a1a)); pen.rotation.z = Math.PI / 2; pen.position.set(x, 1.86, .4); summit.add(pen); }
  for (const [x, c] of [[-2.2, 0x1f3d9a], [2.2, 0x8a1f2a]]){ const fl = new THREE.Mesh(new THREE.BoxGeometry(.5, .35, .02), toon(c)); fl.position.set(x, 2.3, -.8); summit.add(fl); const st = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, .6, 6), toon(0x888888)); st.position.set(x - .25, 2.1, -.8); summit.add(st); } }
function PAPER_T(){ return canvasTex(300, 400, (c) => { c.fillStyle = '#fbf7ee'; c.fillRect(0, 0, 300, 400); c.fillStyle = '#3a1c0e'; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('TRAITÉ', 150, 60); c.font = '700 20px Inter'; for (let i = 0; i < 9; i++){ c.fillRect(40, 100 + i * 28, 220 - (i % 3) * 30, 6); } c.font = 'italic 30px serif'; c.fillText('~~~~', 90, 370); c.fillText('~~~', 220, 370); }); }
ALL.push(amendBoard, wallSign, priceBoard, resultBoard, treatyBoard, mayorC, mayorP, driver, bwall, urn3, ballot, ...trucks, summit);
