// ===================== GLUCKSMANN PARTIE 3 : la grande panne =====================
const g3Board = (lines, bg, fg = '#fff', w = 1024, h = 640) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28); c.textAlign = 'center';
  lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; let s = sz; while (c.measureText(t).width > w - 90 && s > 20){ s -= 2; c.font = `900 ${s}px Inter, sans-serif`; } c.fillText(t, w / 2, y); }); });
function g3Panel(tex, w, h){ const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: tex, toneMapped: false})); g.add(m);
  const back = new THREE.Mesh(new THREE.BoxGeometry(w + .2, h + .2, .15), toon(0x2a2a2a)); back.position.z = -.09; g.add(back);
  for (const s of [-1, 1]){ const leg = new THREE.Mesh(new THREE.BoxGeometry(.18, 3, .18), toon(0x555555)); leg.position.set(s * w * .35, -h / 2 - 1.5, -.1); g.add(leg); } scene.add(g); return g; }
const iberiaBoard = g3Panel(g3Board([['PANNE GÉANTE', 92, 130, '#ffd43b'], ['ESPAGNE + PORTUGAL', 70, 260], ['28 AVRIL 2025', 84, 390], ['≈ 10 H SANS ÉLECTRICITÉ', 62, 520, '#ffd43b']], '#14213d'), 6, 3.75);
const exportBoard = g3Panel(g3Board([['FRANCE · 2025', 80, 130], ['RECORD D\'EXPORT', 76, 250, '#ffd43b'], ['92 TWh', 170, 440], ['nets · source : RTE', 54, 560]], '#1d4e89'), 6, 3.75);
const planBoard = g3Panel(g3Board([['PLAN GLUCKSMANN', 86, 125, '#ffffff'], ['9 NOVEMBRE 2026', 60, 215, '#ffe3ee'], ['RENOUVELABLES', 70, 330], ['× 2 (ET PLUS) D\'ICI 2035', 64, 410, '#fff3a0'], ['NUCLÉAIRE : ON GARDE', 70, 545]], '#e64980'), 6, 3.75);
const moraBoard = g3Panel(g3Board([['ASSEMBLÉE · 19 JUIN 2025', 62, 115], ['MORATOIRE', 120, 250, '#ffd43b'], ['nouvelles éoliennes + solaire', 54, 340], ['ADOPTÉ GRÂCE AUX VOIX DU RN', 56, 450, '#ffffff'], ['(texte rejeté le 24 juin)', 44, 555, '#c9d4ff']], '#0d1b4c'), 6, 3.75);
// boussole à deux aiguilles
const compass2 = compass.clone(true); scene.add(compass2); { const nd = compass2.children.find(c => c.isGroup); compass2.userData.n1 = nd; const nd2 = nd.clone(true); nd2.position.z = .24; compass2.add(nd2); compass2.userData.n2 = nd2;
  nd2.traverse(o => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0xd62828){ o.material = o.material.clone(); o.material.color.set(0x2f9e44); } });
  const lab = (txt, col, x, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9, .26), new THREE.MeshBasicMaterial({map: canvasTex(360, 104, (c) => { c.fillStyle = col; c.fillRect(0, 0, 360, 104); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px Inter'; c.fillText(txt, 180, 70); }), toneMapped: false})); m.position.set(x, y, .3); compass2.add(m); return m; };
  compass2.userData.l1 = lab('NUCLÉAIRE', '#d62828', -.5, 1.25); compass2.userData.l2 = lab('RENOUVELABLES', '#2f9e44', .55, 1.25); compass2.userData.l2.scale.x = 1.25; }
// éoliennes
const turbines = []; for (let i = 0; i < 5; i++){ const g = new THREE.Group(); const white = toon(0xf4f6f8, {roughness: .4});
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(.3, .6, 16, 14), white); tower.position.y = 8; g.add(tower); const nac = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 2.4), white); nac.position.set(0, 16.3, .2); g.add(nac);
  const rot = new THREE.Group(); rot.position.set(0, 16.3, 1.5); g.add(rot); const hub = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 10), white); rot.add(hub);
  for (let k = 0; k < 3; k++){ const b = new THREE.Mesh(new THREE.BoxGeometry(.5, 7, .14), white); b.position.y = 3.6; const arm = new THREE.Group(); arm.rotation.z = k * Math.PI * 2 / 3; arm.add(b); rot.add(arm); }
  g.userData.rot = rot; g.position.set(-40 + i * 20, 0, -150 - (i % 2) * 18); scene.add(g); turbines.push(g); }
// panneaux solaires
const solar = new THREE.Group(); scene.add(solar); { const cell = toon(0x1c3f8f, {metalness: .5, roughness: .25, emissive: 0x0a1a40}); const fr = toon(0xc0c6cc, {metalness: .6});
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++){ const p = new THREE.Group(); const pl = new THREE.Mesh(new THREE.BoxGeometry(2.6, .08, 1.6), cell); p.add(pl); const ed = new THREE.Mesh(new THREE.BoxGeometry(2.7, .05, 1.7), fr); ed.position.y = -.05; p.add(ed);
    for (let l = -1; l <= 1; l++){ const ln = new THREE.Mesh(new THREE.BoxGeometry(.03, .1, 1.6), fr); ln.position.x = l * .85; p.add(ln); }
    p.rotation.x = -.45; p.position.set(-8 + k * 3.1, 1.1, r * 3.2); const leg = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.1, .12), fr); leg.position.set(-8 + k * 3.1, .55, r * 3.2); solar.add(p, leg); } }
solar.position.set(40, 0, -110);
// centrale (tour de refroidissement + vapeur)
const reactor = new THREE.Group(); scene.add(reactor); { const pts = []; for (let i = 0; i <= 20; i++){ const y = i / 20; pts.push(new THREE.Vector2(9 - 4.2 * Math.sin(y * Math.PI * .85) + y * 1.4, y * 24)); }
  const tw = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), toon(0xd8d4cc, {side: THREE.DoubleSide, roughness: .8})); reactor.add(tw);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(6.35, 6.35, 1.2, 40, 1, true), toon(0xc2273d, {side: THREE.DoubleSide})); band.position.y = 21.5; reactor.add(band);
  const steam = []; for (let i = 0; i < 10; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(4, 12, 10), toon(0xffffff, {transparent: true, opacity: .85, roughness: 1})); reactor.add(s); steam.push(s); } reactor.userData.steam = steam;
  const blk = new THREE.Mesh(new THREE.BoxGeometry(10, 8, 10), toon(0xb8bec6)); blk.position.set(16, 4, 0); reactor.add(blk); const dome = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xe8e8e8)); dome.position.set(16, 8, 0); reactor.add(dome); }
reactor.position.set(-60, 0, -120);
function steamOn(t){ reactor.userData.steam.forEach((s, i) => { const k = (t * .18 + i / 10) % 1; s.position.set(Math.sin(i * 2.1) * 2 + k * 6, 24 + k * 16, Math.cos(i * 1.7) * 2); s.scale.setScalar(.6 + k * 1.2); s.material.opacity = .85 * (1 - k); }); }
// bougies + dîner aux chandelles
function candle(){ const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .7, 10), toon(0xfff3d6)); c.position.y = .35; g.add(c);
  const f = new THREE.Mesh(new THREE.ConeGeometry(.08, .26, 8), new THREE.MeshBasicMaterial({color: 0xffc04d, toneMapped: false})); f.position.y = .85; g.add(f); g.userData.flame = f; return g; }
const candles = []; for (let i = 0; i < 6; i++){ const c = candle(); scene.add(c); candles.push(c); }
const dinnerTable = new THREE.Group(); scene.add(dinnerTable); { const top = new THREE.Mesh(new THREE.BoxGeometry(4, .2, 2), toon(0x8a5a32)); top.position.y = 1.6; dinnerTable.add(top); for (const x of [-1.8, 1.8]) for (const z of [-.8, .8]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.6, .15), toon(0x6a4024)); l.position.set(x, .8, z); dinnerTable.add(l); } }
const candleLight = new THREE.PointLight(0xffb347, 0, 14, 1.6); scene.add(candleLight);
function flicker(t){ candles.forEach((c, i) => { c.userData.flame.scale.set(1, 1 + Math.sin(t * 17 + i * 3) * .18, 1); }); candleLight.intensity = 26 + Math.sin(t * 23) * 4; }
// panneau ville d'à côté
const gateMora = g3Panel(g3Board([['VILLE D\'À CÔTÉ', 104, 230], ['« MORATOIRE »', 92, 420, '#ffd43b']], '#0d1b4c', '#fff', 1024, 560), 5, 2.7);
const rejected = g3Panel(g3Board([['TEXTE REJETÉ', 110, 200, '#ffffff'], ['24 JUIN 2025', 80, 330], ['377 voix contre 142', 64, 450, '#ffd6d6']], '#a51d2d', '#fff', 1024, 560), 5, 2.7);
// le maire Glucksmann a un réveil
const g3Folk = folkG; const g3Neighbors = [0x6a6f7a, 0x4a5a7a, 0x7a6a5a].map(c => makeBlocky({shirt: c, pants: 0x2a2a3a, hair: 0x3a2a1a})); g3Neighbors.forEach(n => scene.add(n));
ALL.push(iberiaBoard, exportBoard, planBoard, moraBoard, compass2, ...turbines, solar, reactor, ...candles, dinnerTable, gateMora, rejected, ...g3Neighbors);
