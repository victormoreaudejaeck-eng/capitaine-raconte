// ===================== LR partie 2 : UN seul candidat ? =====================
function l2Board(lines, bg, w, h, cw = 1024, ch = 600){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w + .3, h + .3, .2), toon(0x2a2a2a)); g.add(b);
  const t = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: lSign(lines, bg, '#fff', cw, ch), toneMapped: false})); t.position.z = .11; g.add(t);
  for (const s of [-1, 1]){ const leg = new THREE.Mesh(new THREE.BoxGeometry(.18, 3.4, .18), toon(0x555555)); leg.position.set(s * w * .35, -h / 2 - 1.7, -.05); g.add(leg); } scene.add(g); return g; }
const desigBoard = l2Board([['VOTE DES ADHÉRENTS', 74, 100, '#ffcc33'], ['19 AVRIL 2026', 60, 185, '#ffffff'], ['MAIRE N°1', 110, 330, '#ffffff'], ['73,8 %', 150, 480, '#9fe08a'], ['PAS DE PRIMAIRE', 56, 570, '#ffb0a0']], '#111', 6, 3.5, 1024, 600);
const pollBoard = l2Board([['SONDAGES', 90, 100, '#ffcc33'], ['MAIRE N°1', 90, 230, '#ffffff'], ['SOUS LES 10 %', 120, 370, '#ff6b6b'], ['le candidat du RN en tête', 56, 520, '#ffffff']], '#111', 6, 3.5, 1024, 600);
const primBoard = l2Board([['PRIMAIRE', 110, 120, '#ffcc33'], ['CANDIDATS INSCRITS :', 64, 260, '#ffffff'], ['14', 230, 520, '#9fe08a']], '#111', 5, 3.5, 860, 600);
// urne + bulletin blanc
const l2Urne = new THREE.Group(); scene.add(l2Urne); { const tb = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.6, 1.4), toon(0x8a5a32)); tb.position.y = .8; l2Urne.add(tb);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.1), toon(0xdfefff, {transparent: true, opacity: .45, roughness: .1})); box.position.y = 2.3; l2Urne.add(box); const lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, .12, 1.2), toon(0x1f3d7a)); lid.position.y = 3.06; l2Urne.add(lid);
  const env = new THREE.Mesh(new THREE.BoxGeometry(.7, .04, .5), toon(0xffffff)); env.rotation.x = Math.PI / 2; env.position.set(0, 3.5, 0); l2Urne.add(env); l2Urne.userData.env = env; }
const blankBallot = lPlane(1.4, 1, lSign([['BLANC', 220, 300, '#111']], '#ffffff', '#111', 800, 520)); scene.add(blankBallot);
const primBallot = lPlane(1.6, 3.6, canvasTex(400, 900, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 400, 900); c.fillStyle = '#111'; c.textAlign = 'left'; c.font = '900 40px Inter'; c.fillText('PRIMAIRE', 40, 60); c.font = '700 34px Inter'; for (let i = 0; i < 14; i++){ c.strokeRect(40, 100 + i * 56, 30, 30); c.fillText('MAIRE N°' + (i + 1), 90, 127 + i * 56); } })); scene.add(primBallot);
// le maire de la ville d'à côté + le doyen
const nextMayorL = makeBlocky({shirt: 0x5a6a7a, pants: 0x2a2a3a, hair: 0x2a1d14, suit: true, tie: 0x6ec1e4, mood: 'smug'}); { const tag = lPlane(1.4, .4, lSign([["VILLE D'À CÔTÉ", 110, 230, '#fff']], '#2a7ab8', '#fff', 800, 300)); tag.position.set(0, 4.75, 0); nextMayorL.add(tag); nextMayorL.userData.tag = tag; }
const elderL = makeBlocky({shirt: 0x1f2a44, pants: 0x1f2a44, hair: 0xe8e8e8, suit: true, tie: 0x1f6fd1, mood: 'happy'}); { const sash = new THREE.Mesh(new THREE.BoxGeometry(1.5, .25, .85), toon(0xffffff, {map: SASH_TEX})); sash.position.y = 2.2; sash.rotation.z = .6; elderL.add(sash);
  const tag = lPlane(1.2, .4, lSign([['LE DOYEN', 130, 230, '#111']], '#ffd400', '#111', 800, 300)); tag.position.set(0, 4.75, 0); elderL.add(tag); }
const gateRN = l2Board([['VILLE RN', 130, 160, '#ffffff'], ['un seul candidat', 70, 300, '#c9d4ff']], '#1f2a6a', 4.6, 2.2, 900, 420);
ALL.push(desigBoard, pollBoard, primBoard, l2Urne, blankBallot, primBallot, nextMayorL, elderL, gateRN);
