// ===================== Partie 5 : la ville du vote obligatoire (avec amendes) =====================
const obSign = new THREE.Group(); scene.add(obSign); { const s = rPlane(5, 1.6, rTex([['VILLE DU VOTE OBLIGATOIRE', 82, 160, '#111'], ['abstention = amende', 64, 290, '#c40012']], '#ffffff', 1000, 330)); s.position.y = 3.7; obSign.add(s); for (const x of [-2.2, 2.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.4, .14), toon(0x555555)); p.position.set(x, 1.7, -.05); obSign.add(p); } }
const belgBoard = rBoard([['BELGIQUE · DEPUIS 1893', 76, 110, '#ffd400'], ['1RE FOIS : 40 À 80 €', 92, 260, '#fff'], ['RÉCIDIVE : JUSQU\'À 200 €', 80, 410, '#ffb3b3']], '#1b1b1b', 6, 3.4);
const ausBoard = rBoard([['AUSTRALIE · DEPUIS 1924', 76, 110, '#ffd400'], ['AMENDE : 20 $', 110, 270, '#fff'], ['1925 : PLUS DE 91 % DE VOTANTS', 64, 420, '#7CFC9A']], '#1f3d7a', 6, 3.4);
const frBoard = rBoard([['EN FRANCE', 90, 110, '#fff'], ['SEULEMENT POUR LES', 70, 230, '#c9d4ff'], ['GRANDS ÉLECTEURS', 96, 340, '#ffd400'], ['SÉNATORIALES : 100 € (ART. L318)', 54, 470, '#fff']], '#14213d', 6, 3.4);
const flandBoard = rBoard([['VILLE VOISINE', 84, 110, '#fff'], ['VOTE FACULTATIF', 96, 240, '#ffd400'], ['COMME LA FLANDRE EN 2024', 66, 360, '#c9d4ff'], ['PARTICIPATION : < 70 %', 84, 480, '#ff8a8a']], '#2b5a2b', 6, 3.4);
// la contravention
const fineTicket = rPlane(1.3, 1.7, rTex([['AMENDE', 120, 150, '#c40012'], ['NON-VOTE', 90, 290, '#111'], ['200 €', 160, 500, '#111'], ['(récidive)', 60, 600, '#555']], '#fff8d8', 600, 700)); fineTicket.material.side = THREE.DoubleSide; scene.add(fineTicket);
// l'agent qui verbalise
const agentV = makeBlocky({shirt: 0x1f2a6a, pants: 0x1f2a6a, hair: 0x2a1d14, suit: true, tie: 0x111111, mood: 'smug'});
{ const cap = new THREE.Mesh(new THREE.CylinderGeometry(.66, .7, .4, 18), toon(0x1f2a6a)); cap.position.y = 4.35; agentV.add(cap); const v = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, .5), toon(0x111111)); v.position.set(0, 4.15, .55); agentV.add(v); const pad = new THREE.Mesh(new THREE.BoxGeometry(.5, .7, .06), toon(0xffffff)); pad.position.set(.6, 2.2, .7); agentV.add(pad); }
scene.add(agentV);
// la caisse de la mairie qui se remplit
const cashBox = new THREE.Group(); scene.add(cashBox);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(3, 2, 2), new THREE.MeshStandardMaterial({color: 0xdff2ff, transparent: true, opacity: .45, roughness: .05})); b.position.y = 1; cashBox.add(b); const lab = rPlane(2.8, .6, rTex([['CAISSE DE LA MAIRIE', 70, 110, '#fff']], '#c40012', 900, 180)); lab.position.set(0, 2.4, 1.02); cashBox.add(lab);
  cashBox.userData.coins = []; for (let i = 0; i < 40; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .06, 14), toon(0xe8c040, {metalness: .6, roughness: .3})); c.position.set(-1.2 + (i % 8) * .34, .1 + Math.floor(i / 8) * .07, -.6 + (i % 3) * .5); cashBox.add(c); cashBox.userData.coins.push(c); } }
// le péage de sortie
const toll = new THREE.Group(); scene.add(toll);
{ const booth = new THREE.Mesh(new THREE.BoxGeometry(2, 3.4, 2), toon(0xffffff)); booth.position.set(-3, 1.7, 0); toll.add(booth); const r = new THREE.Mesh(new THREE.BoxGeometry(2.2, .3, 2.2), toon(0xc40012)); r.position.set(-3, 3.5, 0); toll.add(r);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(6, .2, .2), toon(0xffffff)); bar.position.set(1, 1.6, 0); toll.add(bar); for (let i = 0; i < 6; i++){ const s = new THREE.Mesh(new THREE.BoxGeometry(.5, .22, .22), toon(0xc40012)); s.position.set(-1.5 + i * 1, 1.6, 0); toll.add(s); } toll.userData.bar = bar;
  const sg = rPlane(4.4, 1, rTex([['SORTIE : AMENDES À RÉGLER', 70, 130, '#fff']], '#c40012', 1000, 220)); sg.position.set(1, 4.6, 0); toll.add(sg); }
ALL.push(obSign, belgBoard, ausBoard, frBoard, flandBoard, fineTicket, agentV, cashBox, toll);
