// ===================== « LES PARISIENS SONT INTERDITS » PARTIE 2 : la fuite en trottinette =====================
const pSign = (lines, bg, fg = '#fff', w = 1024, h = 640) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32); c.textAlign = 'center';
  lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 80) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
// panneau de résultats (texture changée selon le plan)
const BOARD = {
  trott: pSign([['VOTATION · 2 AVRIL 2023', 54, 110], ['TROTTINETTES', 96, 230], ['EN LIBRE-SERVICE', 70, 320], ['CONTRE : 89 %', 120, 480, '#ffe14d'], ['participation : 7,5 %', 50, 580]], '#1d4f91'),
  qui: pSign([['QUI A VOTÉ ?', 96, 130], ['Trottinettes 2023 : 7,5 %', 62, 270], ['SUV 2024 : 5,7 %', 62, 370], ['500 rues 2025 : 4 %', 62, 470], ['des inscrits', 50, 575, '#ffe14d']], '#1d4f91'),
  village: pSign([['VOTATION DU VILLAGE', 62, 120], ['ON GARDE LE PARISIEN ?', 70, 230], ['PARTICIPATION : 100 %', 76, 390, '#ffe14d'], ['OUI : 51 %', 110, 540]], '#1f6f3f'),
};
const board = new THREE.Group(); scene.add(board);
{ const pan = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4, .2), [toon(0x1d4f91), toon(0x1d4f91), toon(0x1d4f91), toon(0x1d4f91), toon(0xffffff, {map: BOARD.trott}), toon(0x1d4f91)]); pan.position.y = 4.4; pan.castShadow = true; board.add(pan); board.userData.mat = pan.material[4];
  for (const x of [-2.6, 2.6]){ const leg = new THREE.Mesh(new THREE.BoxGeometry(.25, 2.6, .25), toon(0x444a52)); leg.position.set(x, 1.3, -.05); board.add(leg); } }
function setBoard(k){ board.userData.mat.map = BOARD[k]; board.userData.mat.needsUpdate = true; }
// le SUV du cousin + l'horodateur
const suv = new THREE.Group(); scene.add(suv);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.7, 5.4), toon(0x2a2a30, {roughness: .3, metalness: .3})); b.position.y = 1.45; b.castShadow = true; suv.add(b);
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 3.6), toon(0x9fd8ff, {roughness: .1})); top.position.set(0, 2.85, -.3); suv.add(top); const roof = new THREE.Mesh(new THREE.BoxGeometry(2.7, .15, 3.7), toon(0x2a2a30)); roof.position.set(0, 3.45, -.3); suv.add(roof);
  for (const [x, z] of [[-1.45, 1.8], [1.45, 1.8], [-1.45, -1.8], [1.45, -1.8]]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .42, 16), toon(0x151515)); w.rotation.z = Math.PI / 2; w.position.set(x, .62, z); suv.add(w); } blob(suv, 3.2); }
const meter = new THREE.Group(); scene.add(meter);
{ const post = new THREE.Mesh(new THREE.BoxGeometry(.5, 2.4, .4), toon(0x2a6a4a)); post.position.y = 1.2; meter.add(post); const head = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.0, .55), toon(0x2a6a4a)); head.position.y = 2.8; meter.add(head);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.75, .5), new THREE.MeshBasicMaterial({map: canvasTex(300, 200, (c) => { c.fillStyle = '#0a1a10'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#7dff8a'; c.font = '900 84px monospace'; c.textAlign = 'center'; c.fillText('18 €', 150, 110); c.font = '700 40px monospace'; c.fillText('/ HEURE', 150, 170); })})); scr.position.set(0, 2.9, .28); meter.add(scr); }
// la rue-jardin (dans le décor Paris)
const garden = new THREE.Group(); scene.add(garden); garden.position.set(0, 0, -440);
{ const strip = new THREE.Mesh(new THREE.PlaneGeometry(14, 60), toon(0x9a8a70)); strip.rotation.x = -Math.PI / 2; strip.position.y = .02; garden.add(strip);
  const r = rng(77); for (let i = 0; i < 10; i++){ const x = (i % 2 ? 1 : -1) * (3 + r() * 1.5), z = -26 + i * 5.5; const bx = new THREE.Mesh(new THREE.BoxGeometry(2.6, .8, 2.6), toon(0x8a5a32)); bx.position.set(x, .4, z); bx.castShadow = true; garden.add(bx);
    const soil = new THREE.Mesh(new THREE.BoxGeometry(2.4, .1, 2.4), toon(0x3a2a1a)); soil.position.set(x, .82, z); garden.add(soil);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.15, .2, 2.4, 8), toon(0x6a4a2a)); tr.position.set(x, 2, z); garden.add(tr); const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), toon([0x3a9a4a, 0x2f8a3e, 0x5ab04a][i % 3], {flatShading: true})); cr.position.set(x, 3.8, z); cr.castShadow = true; garden.add(cr);
    for (let k = 0; k < 4; k++){ const fl = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), toon([0xff5d73, 0xffc93c, 0x9b5de5, 0xffffff][k])); fl.position.set(x - .8 + k * .5, 1.0, z + (k % 2 ? .6 : -.6)); garden.add(fl); } }
  for (let i = 0; i < 3; i++){ const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, .2, .7), toon(0xb07a3a)); bench.position.set(0, .8, -16 + i * 12); garden.add(bench); for (const sx of [-.9, .9]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, .8, .6), toon(0x333333)); l.position.set(sx, .4, -16 + i * 12); garden.add(l); } }
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.2), toon(0xffffff, {map: pSign([['RUE-JARDIN', 150, 260]], '#2f8a3e', '#fff', 1024, 400)})); plaque.position.set(-6.6, 3.2, 8); plaque.rotation.y = Math.PI / 2; garden.add(plaque); }
// urne du village
const urnV = new THREE.Group(); scene.add(urnV);
{ const box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({color: 0xdff2ff, transparent: true, opacity: .45, roughness: .05})); box.position.y = 2.2; urnV.add(box); const lid = new THREE.Mesh(new THREE.BoxGeometry(1.7, .12, 1.7), toon(0x333333)); lid.position.y = 3.05; urnV.add(lid);
  const tbl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 1.6), toon(0x6a4a2a)); tbl.position.y = .7; urnV.add(tbl); for (let i = 0; i < 16; i++){ const pp = new THREE.Mesh(new THREE.BoxGeometry(.4, .02, .25), toon(0xffffff)); pp.position.set(Math.sin(i * 2.1) * .5, 1.5 + (i % 5) * .12, Math.cos(i * 1.7) * .5); pp.rotation.set(i, i * .7, 0); urnV.add(pp); } }
const slip = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), toon(0xffffff, {side: THREE.DoubleSide})); scene.add(slip);
ALL.push(board, suv, meter, garden, urnV, slip);
