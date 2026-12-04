// ===================== RETAILLEAU PARTIE 2 : le dégel (vraies références : désignation LR 73,8 %, primaire, sondages) =====================
// panneau sur pieds (même principe que board3)
function board4(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = signFit(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } scene.add(g); return g; }
const thermoBoard = board4([['MÉTÉO', 70, 120], ['+15 °C', 150, 330], ['DÉGEL', 110, 520]], '#e8752a');
const choiceBoard = board4([['LE MAIRE', 60, 110], ['DOIT CHOISIR', 60, 190], ['L\'ORDRE', 110, 330], ['ou', 60, 420], ['LES MANCHES', 96, 540]], '#1b2a4e');
const voteBoard = board4([['ADHÉRENTS LR', 64, 110], ['CANDIDAT 2027 :', 54, 210], ['RETAILLEAU', 88, 320], ['73,8 %', 140, 480], ['pas de primaire', 54, 590]], '#1f4f9a');
const primBoard = board4([['PRIMAIRE', 96, 120], ['DROITE + CENTRE ?', 58, 210], ['ATTAL : OUI', 70, 330], ['LISNARD : OUI', 70, 440], ['PHILIPPE : NON', 76, 560]], '#2a2a2a', '#ffe14d');
// sondages : barres (Retailleau autour de 5 %)
const pollBoard = new THREE.Group(); scene.add(pollBoard);
{ const tex = canvasTex(720, 650, (c) => { c.fillStyle = '#f6f3ea'; c.fillRect(0, 0, 720, 650); c.strokeStyle = '#1b2a4e'; c.lineWidth = 12; c.strokeRect(10, 10, 700, 630); c.fillStyle = '#1b2a4e'; c.textAlign = 'center'; c.font = '900 62px Inter'; c.fillText('SONDAGES 2027', 360, 90);
    c.fillStyle = '#4a7ab8'; c.fillRect(110, 170, 180, 360); c.fillStyle = '#1b2a4e'; c.fillRect(430, 470, 180, 60); c.fillStyle = '#111'; c.fillRect(60, 530, 600, 8);
    c.font = '900 44px Inter'; c.fillText('PHILIPPE', 200, 590); c.fillText('RETAILLEAU', 520, 590); c.font = '900 70px Inter'; c.fillStyle = '#c40012'; c.fillText('≈ 5 %', 520, 440); });
  const pan = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pollBoard.add(pan);
  for (const x of [-1.9, 1.9]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); pollBoard.add(l); } }
// sol : neige -> dégel (herbe + plaques de neige)
let groundM = null; town.traverse(o => { if (o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.width === 800) groundM = o; });
const GROUND_SNOW = groundM.material, GROUND_THAW = groundM.material.clone();
{ const tx = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#7fb85a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++){ c.fillStyle = 'rgba(240,246,250,.9)'; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 30, 6 + Math.random() * 16, Math.random() * 3, 0, 7); c.fill(); } for (let i = 0; i < 40; i++){ c.fillStyle = 'rgba(90,120,150,.35)'; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 14 + Math.random() * 20, 8, 0, 0, 7); c.fill(); } });
  tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(60, 60); GROUND_THAW.map = tx; }
const setGround = (thaw) => { groundM.material = thaw ? GROUND_THAW : GROUND_SNOW; };
function thawLook(){ winterLook(); scene.fog = new THREE.Fog(0xcfe4f5, 60, 400); sunLight.intensity = 2.2; sunLight.color.set(0xfff0d0); hemi.intensity = 2.4; hemi.color.set(0xf2f8ff); hemi.groundColor.set(0xa8d090); renderer.toneMappingExposure = .95; setGround(true); }
// tas de neige qui fondent + une manche qui dépasse
const piles = new THREE.Group(); scene.add(piles);
{ const sm = toon(0xf4f8fc); for (let i = 0; i < 7; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), sm); const k = 1.2 + (i % 3) * .5; s.scale.set(k, k * .7, k); s.position.set(-8 + (i * 5.3) % 16, 0, -3 + ((i * 3.7) % 8)); s.userData.k = k; piles.add(s); } }
function melt(k){ piles.children.forEach(s => { const q = s.userData.k * k; s.scale.set(s.userData.k, Math.max(.05, q * .7), s.userData.k); }); }
// manche matelassée (objet interdit)
function sleeveMesh(col = '#1b2a4e'){ const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(.32, .36, 1.7, 14), toon(0xffffff, {map: QUILT(col)})); m.position.y = .85; g.add(m); const cuff = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .2, 14), toon(0x222222)); cuff.position.y = .05; g.add(cuff); scene.add(g); return g; }
const lostSleeve = sleeveMesh('#c43a2a'); const bigPile = new THREE.Mesh(new THREE.SphereGeometry(1.8, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xf4f8fc)); bigPile.scale.y = .55; scene.add(bigPile);
// manches sur les personnages
function sleevesOn(p, col){ const out = []; for (const a of [p.userData.armL, p.userData.armR]){ const s = new THREE.Mesh(new THREE.BoxGeometry(.62, 1.5, .66), toon(0xffffff, {map: QUILT(col)})); s.geometry.translate(0, -.65, 0); s.position.y = .02; a.add(s); out.push(s); } p.userData.sleeves = out; return out; }
const showSleeves = (p, v) => (p.userData.sleeves || []).forEach(s => s.visible = v);
const SLEEVE_COLS = ['#c43a2a', '#2b8a3e', '#e0a020', '#3a6ad0', '#9b5de5', '#c43a2a', '#2b8a3e', '#e0a020'];
citizens.slice(0, 8).forEach((c, i) => sleevesOn(c, SLEEVE_COLS[i]));
sleevesOn(retail, '#1b2a4e'); showSleeves(retail, false);
// Gabriel Attal et David Lisnard (personnages-jouets, nommés à l'écran)
const attal = makeBlocky({shirt: 0x1c2438, pants: 0x1c2438, hair: 0x241a12, slick: true, suit: true, tie: 0x2a3a6a, mood: 'happy'});
const lisnard = makeBlocky({shirt: 0x2f3440, pants: 0x2f3440, hair: 0x9a9a9a, suit: true, tie: 0x7a1f2a, mood: 'happy'});
{ const fr = toon(0x111111); for (const sx of [-1, 1]){ const r = new THREE.Mesh(new THREE.BoxGeometry(.36, .26, .04), fr); r.position.set(sx * .25, 3.45, .6); lisnard.add(r); const gl = new THREE.Mesh(new THREE.BoxGeometry(.28, .18, .02), toon(0xd8ecff, {transparent: true, opacity: .35})); gl.position.set(sx * .25, 3.45, .62); lisnard.add(gl); } }
// table de la primaire + chevalets
const primTable = new THREE.Group(); scene.add(primTable);
{ const tb = new THREE.Mesh(new THREE.BoxGeometry(9, .25, 2.4), toon(0x6a4428)); tb.position.y = 1.7; tb.castShadow = true; primTable.add(tb); for (const [x, z] of [[-4.2, -1], [4.2, -1], [-4.2, 1], [4.2, 1]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.6, .2), toon(0x4a2a18)); l.position.set(x, .8, z); primTable.add(l); }
  [['RETAILLEAU', -3.3], ['ATTAL', -1.1], ['LISNARD', 1.1], ['PHILIPPE', 3.3]].forEach(([n, x]) => { const card = new THREE.Mesh(new THREE.BoxGeometry(1.8, .55, .05), toon(0xffffff, {map: signFit([[n, 150, 300]], '#ffffff', '#1b2a4e', 1024, 400)})); card.position.set(x, 2.12, .7); card.rotation.x = -.25; primTable.add(card); });
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), toon(0xffffff, {map: signFit([['PRIMAIRE DE LA DROITE ET DU CENTRE', 70, 140]], '#1b2a4e', '#ffffff', 1600, 260)})); ban.position.set(0, 6.4, -2.4); primTable.add(ban); }
// la grande doudoune disputée (deux moitiés qui se séparent)
const bigVest = new THREE.Group(); scene.add(bigVest);
{ const halves = []; for (const sx of [-1, 1]){ const h = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, 1.1), toon(0xffffff, {map: QT.navy})); body.position.x = sx * .55; h.add(body);
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(.34, .38, 2.0, 14), toon(0xffffff, {map: QUILT(sx < 0 ? '#1b2a4e' : '#4a7ab8')})); sl.rotation.z = Math.PI / 2; sl.position.set(sx * 2.05, .5, 0); h.add(sl); bigVest.add(h); halves.push(h); }
  bigVest.userData.halves = halves; }
// plumes qui s'échappent
const feathers = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({color: 0xffffff, size: .16, transparent: true, opacity: .95, depthWrite: false}));
{ const n = 500, a = new Float32Array(n * 3), v = new Float32Array(n * 3); for (let i = 0; i < n; i++){ v[i * 3] = (Math.random() - .5) * 6; v[i * 3 + 1] = Math.random() * 5; v[i * 3 + 2] = (Math.random() - .5) * 6; } feathers.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)); feathers.userData.v = v; scene.add(feathers); }
function burst(c, k){ feathers.visible = true; feathers.position.copy(c); const a = feathers.geometry.attributes.position.array, v = feathers.userData.v; for (let i = 0; i < a.length; i += 3){ a[i] = v[i] * k; a[i + 1] = v[i + 1] * k - k * k * 1.2 + Math.sin(k * 6 + i) * .2; a[i + 2] = v[i + 2] * k; } feathers.geometry.attributes.position.needsUpdate = true; }
// urne simple
const urnR = new THREE.Group(); scene.add(urnR);
{ const tbl = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.4, 1.6), toon(0x6a4a2a)); tbl.position.y = .7; urnR.add(tbl); const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.4), toon(0xdff2ff, {transparent: true, opacity: .5, roughness: .05})); box.position.y = 2.15; urnR.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, .12, 1.5), toon(0x333333)); lid.position.y = 2.95; urnR.add(lid); for (let i = 0; i < 12; i++){ const pp = new THREE.Mesh(new THREE.BoxGeometry(.4, .02, .26), toon(0xffffff)); pp.position.set(Math.sin(i * 2.1) * .45, 1.5 + (i % 5) * .1, Math.cos(i * 1.7) * .45); pp.rotation.set(i, i * .7, 0); urnR.add(pp); } }
const ballotR = new THREE.Mesh(new THREE.BoxGeometry(.5, .02, .32), toon(0xffffff)); scene.add(ballotR);
ALL.push(thermoBoard, choiceBoard, voteBoard, primBoard, pollBoard, piles, lostSleeve, bigPile, attal, lisnard, primTable, bigVest, feathers, urnR, ballotR);
