// ===================== « ET C'EST VRAI » : Llanfair PG, le village au nom de 58 lettres =====================
const LONG = 'LLANFAIRPWLLGWYNGYLLGOGERYCHWYRNDROBWLLLLANTYSILIOGOGOGOCH';
const lfSign = (lines, bg, w = 1024, h = 400, fg = '#fff') => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.textAlign = 'center'; lines.forEach(([t, sz, y, col]) => { c.font = `700 ${sz}px "DejaVu Serif", serif`; const k = Math.min(1, (w - 60) / c.measureText(t).width); c.font = `700 ${sz * k}px "DejaVu Serif", serif`; c.fillStyle = col || fg; c.fillText(t, w / 2, y); }); });
const lfPlane = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), vstd(0xffffff, {map: tex, roughness: .8}));
const LF_GRASS = noiseTex(256, 256, '#7aa65a', ['#6a964a', '#8ab66a', '#5f8a42', '#94bc72'], 4000, 4); LF_GRASS.wrapS = LF_GRASS.wrapT = THREE.RepeatWrapping;
function lfTree(g, x, z, s = 1){ const tr = new THREE.Mesh(new THREE.CylinderGeometry(.22 * s, .3 * s, 2.2 * s, 8), vstd(0x5a3e26)); tr.position.set(x, 1.1 * s, z); g.add(tr); const f = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7 * s, 0), vstd(0x3a7a44, {flatShading: true})); f.position.set(x, 3 * s, z); f.castShadow = true; g.add(f); }
function lfHouse(w = 4, h = 3, col = 0xe6e0d4, roof = 0x3a3f48){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), vstd(col)); b.position.y = h / 2; b.castShadow = true; b.receiveShadow = true; g.add(b); const r = new THREE.Mesh(roofGeo(w + .4, 4.4, 1.4), vstd(roof)); r.position.y = h; g.add(r);
  const d = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.9), vstd(0x7a2a22)); d.position.set(-w / 4, .95, 2.01); g.add(d); const wi = new THREE.Mesh(new THREE.PlaneGeometry(.9, .8), vstd(0x2a3a4a)); wi.position.set(w / 4, 1.7, 2.01); g.add(wi); return g; }
// ---- le village : voie ferrée le long de x, quai au nord (z < 0), village au sud ----
const LFG = new THREE.Group(); scene.add(LFG);
{ const landM = vstd(0xffffff, {map: LF_GRASS}); LF_GRASS.repeat.set(30, 30);
  const land = new THREE.Mesh(new THREE.BoxGeometry(600, 1, 400), landM); land.position.set(0, -.5, 40); land.receiveShadow = true; LFG.add(land);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(1600, 900), vstd(0x3f7fa8, {roughness: .25})); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.3, -500); LFG.add(sea);
  const ballast = new THREE.Mesh(new THREE.BoxGeometry(400, .2, 3.4), vstd(0x7a7268)); ballast.position.set(0, .1, -6); LFG.add(ballast);
  for (const z of [-6.7, -5.3]){ const r = new THREE.Mesh(new THREE.BoxGeometry(400, .15, .12), vstd(0x9a9aa0, {metalness: .6, roughness: .4})); r.position.set(0, .28, z); LFG.add(r); }
  for (let x = -200; x < 200; x += 1.2){ const s = new THREE.Mesh(new THREE.BoxGeometry(.35, .1, 2.6), vstd(0x5a4030)); s.position.set(x, .2, -6); LFG.add(s); }
  const plat = new THREE.Mesh(new THREE.BoxGeometry(46, 1, 5), vstd(0xb8b0a4)); plat.position.set(0, .5, -1.5); plat.receiveShadow = true; LFG.add(plat);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(46, .06, .4), vstd(0xe8d84a)); edge.position.set(0, 1.03, -3.8); LFG.add(edge);
  // petite gare en pierre
  const st = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 4), vstd(0xa89a88)); st.position.set(-14, 2.7, 1.8); st.castShadow = true; LFG.add(st);
  const sr = new THREE.Mesh(roofGeo(9.4, 4.4, 1.6), vstd(0x3a3f48)); sr.position.set(-14, 4.4, 1.8); LFG.add(sr);
  for (let i = 0; i < 3; i++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.4), vstd(0x2a3a4a)); w.position.set(-17 + i * 3, 2.8, -.21); w.rotation.y = Math.PI; LFG.add(w); }
  // église Sainte-Marie
  const ch = new THREE.Group(); const nave = new THREE.Mesh(new THREE.BoxGeometry(4, 4, 9), vstd(0xc8c0b0)); nave.position.y = 2; ch.add(nave); const nr = new THREE.Mesh(roofGeo(4.4, 9.4, 2), vstd(0x3a3f48)); nr.position.y = 4; nr.rotation.y = Math.PI / 2; ch.add(nr);
  const tw = new THREE.Mesh(new THREE.BoxGeometry(2.4, 7, 2.4), vstd(0xc8c0b0)); tw.position.set(0, 3.5, 5.6); ch.add(tw); const sp = new THREE.Mesh(new THREE.ConeGeometry(1.8, 4, 4), vstd(0x3a3f48)); sp.rotation.y = Math.PI / 4; sp.position.set(0, 9, 5.6); ch.add(sp);
  ch.position.set(24, 0, 34); ch.rotation.y = -.4; LFG.add(ch); LFG.userData.church = ch;
  [[-30, 22, 0xe6e0d4], [-22, 26, 0xd8ccb8], [-12, 24, 0xece4d6], [-2, 28, 0xe0d4c4], [8, 22, 0xf0e8da], [-26, 40, 0xddd0be], [6, 42, 0xe8dccb], [-14, 44, 0xe2d6c6]].forEach(([x, z, c], i) => { const h = lfHouse(4 + (i % 2), 3 + (i % 3) * .4, c); h.position.set(x, 0, z); h.rotation.y = (i % 2 ? .15 : -.1); LFG.add(h); });
  let s5 = 5; const r2 = () => (s5 = (s5 * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 30; i++) lfTree(LFG, -90 + r2() * 180, 14 + r2() * 70, .8 + r2() * .5);
  for (let i = 0; i < 8; i++){ const hill = new THREE.Mesh(new THREE.SphereGeometry(40 + i * 4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0x6a965a)); hill.scale.y = .35; hill.position.set(-260 + i * 75, -2, 200 + (i % 2) * 30); LFG.add(hill); }
}
// ---- la pancarte géante de la gare ----
const lfBoard = new THREE.Group(); LFG.add(lfBoard); {
  const tex = canvasTex(4096, 200, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 4096, 200); c.strokeStyle = '#1a1a1a'; c.lineWidth = 10; c.strokeRect(5, 5, 4086, 190); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '700 120px "DejaVu Sans", sans-serif'; const k = Math.min(1, 3980 / c.measureText(LONG).width); c.font = `700 ${120 * k}px "DejaVu Sans", sans-serif`; c.fillText(LONG, 2048, 142); });
  const b = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, .12), vstd(0xffffff)); b.position.y = 3.2; lfBoard.add(b); const f = lfPlane(24, 1.2, tex); f.position.set(0, 3.2, .07); lfBoard.add(f);
  for (const x of [-11, -3.7, 3.7, 11]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.16, 3.8, .16), vstd(0x1a1a1a)); p.position.set(x, 1.9, -.12); lfBoard.add(p); }
  lfBoard.position.set(6, 1, .5);
}
// ---- train à vapeur ----
const lfTrain = new THREE.Group(); scene.add(lfTrain); {
  const green = vstd(0x2a5a3a), black = vstd(0x1a1a1a), brass = vstd(0xc8a040, {metalness: .6});
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 5, 20), green); boiler.rotation.z = Math.PI / 2; boiler.position.set(1.6, 2.3, 0); lfTrain.add(boiler);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 2.4), green); cab.position.set(-2, 2.6, 0); lfTrain.add(cab); const cr = new THREE.Mesh(new THREE.BoxGeometry(2.6, .2, 2.8), black); cr.position.set(-2, 4.1, 0); lfTrain.add(cr);
  const chim = new THREE.Mesh(new THREE.CylinderGeometry(.3, .4, 1.4, 12), black); chim.position.set(3.4, 3.8, 0); lfTrain.add(chim); const dome = new THREE.Mesh(new THREE.SphereGeometry(.45, 12, 8), brass); dome.position.set(1.4, 3.3, 0); lfTrain.add(dome);
  const wheels = []; for (const x of [-2, 0, 1.6, 3.2]) for (const z of [-.95, .95]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .2, 18), vstd(0x8a2a22)); w.rotation.x = Math.PI / 2; w.position.set(x, .9, z); lfTrain.add(w); wheels.push(w); }
  const base = new THREE.Mesh(new THREE.BoxGeometry(7.6, .4, 2.2), black); base.position.set(.6, 1.2, 0); lfTrain.add(base);
  for (let k = 0; k < 2; k++){ const car = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(8, 2.6, 2.4), vstd(0x7a2a22)); body.position.y = 2.6; car.add(body); const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 8, 16, 1, false, 0, Math.PI), vstd(0x3a3a3a)); roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.scale.set(1, .35, 1); roof.position.y = 3.9; car.add(roof);
    for (let i = 0; i < 5; i++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(.9, .8), vstd(0xf0e0a0, {emissive: 0x332200})); w.position.set(-3 + i * 1.5, 2.9, 1.21); car.add(w); }
    for (const x of [-2.8, 2.8]) for (const z of [-.95, .95]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .2, 14), black); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); car.add(w); wheels.push(w); }
    car.position.x = -8 - k * 8.6; lfTrain.add(car); }
  const puffs = []; for (let i = 0; i < 6; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.6 + i * .15, 10, 8), vstd(0xf2f2f2, {transparent: true, opacity: .8})); lfTrain.add(s); puffs.push(s); }
  lfTrain.userData = {wheels, puffs};
}
function lfRun(x, t){ lfTrain.position.set(x, .3, -6); lfTrain.userData.wheels.forEach(w => w.rotation.y = 0); lfTrain.userData.puffs.forEach((s, i) => { const k = ((t * .8 + i / 6) % 1); s.position.set(3.4 - k * 6, 4.6 + k * 3, 0); s.scale.setScalar(.6 + k * 1.4); s.material.opacity = .85 * (1 - k); }); }
// ---- figurines ----
function lfFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0'; if (o.skin){ p.userData.head.material[0].color.set(o.skin); p.userData.faceM.map = oldFace('calm', o.skin); }
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.topHat){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.32, .34, .6, 18), vstd(0x1a1a1a)); h.position.y = 2.95; p.add(h); const br = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .05, 18), vstd(0x1a1a1a)); br.position.y = 2.66; p.add(br); }
  if (o.camera){ const cm = new THREE.Mesh(new THREE.BoxGeometry(.4, .28, .2), vstd(0x222222)); cm.position.set(.35, 1.45, .5); p.add(cm); const ln = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .12, 10), vstd(0x444444)); ln.rotation.x = Math.PI / 2; ln.position.set(.35, 1.45, .64); p.add(ln); p.userData.cam = cm; }
  if (o.hatW){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.5, .55, .12, 18), vstd(o.hatW)); h.position.y = 2.72; p.add(h); const t = new THREE.Mesh(new THREE.CylinderGeometry(.3, .34, .3, 16), vstd(o.hatW)); t.position.y = 2.86; p.add(t); }
  scene.add(p); return p; }
function lfMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const lfLocals = [lfFig(0x5a6a4a, 0xb8b8b8), lfFig(0x8a4a3a, 0x3a2614, {skin: '#d8a880'}), lfFig(0x3a5a7a, 0x6a3a1a)];
const lfOld = [lfFig(0x2a2a30, 0x5a4030, {topHat: true}), lfFig(0x4a3a5a, 0x8a8a8a, {topHat: true}), lfFig(0x3a4a3a, 0x2a1d14)];
const lfTourists = [lfFig(0xd62828, 0x2a1d14, {camera: true}), lfFig(0xf2b705, 0x6a3a1a, {camera: true, skin: '#c08a62'}), lfFig(0x2b6ad8, 0xd9b36a, {camera: true}), lfFig(0x2b8a3e, 0x1a1410, {skin: '#a8704a'})];
const lfWomen = [[0x7a3a5a, 0x6a3a1a, 0x5a2a4a], [0x3a4a6a, 0x2a1d14, 0x2a3a5a], [0x6a5a3a, 0x8a8a8a, 0x4a3a2a], [0x2a5a4a, 0x3a2614, 0x1a3a2a]].map(([c, h, hw]) => lfFig(c, h, {hatW: hw}));
// ---- documents ----
const lfMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('PAYS DE GALLES', 410, 110); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 155);
  c.fillStyle = '#9fc0d8'; c.fillRect(60, 200, 700, 880); c.fillStyle = '#c8d8a8'; c.strokeStyle = '#2a2018'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(330, 420); c.lineTo(760, 360); c.lineTo(760, 1080); c.lineTo(300, 1080); c.lineTo(240, 900); c.lineTo(380, 760); c.lineTo(300, 600); c.lineTo(420, 520); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.ellipse(230, 330, 120, 85, -.2, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = '#7a2a1a'; c.lineWidth = 8; c.setLineDash([22, 12]); c.beginPath(); c.moveTo(130, 300); c.lineTo(300, 370); c.lineTo(500, 420); c.lineTo(760, 430); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#b22234'; c.beginPath(); c.arc(300, 368, 16, 0, 7); c.fill();
  c.fillStyle = '#2a2018'; c.font = '700 40px "DejaVu Serif", serif'; c.fillText('ANGLESEY', 220, 260); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('Llanfair PG', 330, 330); c.fillText('voie ferrée Chester – Holyhead', 520, 500); c.font = '700 44px "DejaVu Serif", serif'; c.fillText('GALLES', 540, 820); }), roughness: .9})); scene.add(lfMap);
const lfShort = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('le nom d\'origine', 410, 180); c.font = '700 64px "DejaVu Serif", serif'; c.fillText('Llanfair', 410, 330); c.fillText('pwllgwyngyll', 410, 420);
  c.font = 'italic 44px "DejaVu Serif", serif'; ['« Sainte-Marie', 'dans le creux', 'du noisetier blanc »'].forEach((t, i) => c.fillText(t, 410, 620 + i * 70)); c.font = '700 48px "DejaVu Serif", serif'; c.fillText('20 lettres', 410, 960); }), roughness: .9})); scene.add(lfShort);
const lfLong = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'left'; c.fillStyle = '#2a2018'; const parts = [['Llanfair', 'Sainte-Marie'], ['pwllgwyngyll', 'creux du noisetier blanc'], ['gogerychwyrndrobwll', 'près du tourbillon rapide'], ['llantysilio', 'et de l\'église Saint-Tysilio'], ['gogogoch', 'de la grotte rouge']];
  c.textAlign = 'center'; c.font = '700 52px "DejaVu Serif", serif'; c.fillText('LE NOUVEAU NOM', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('années 1860', 410, 170);
  parts.forEach(([w, m], i) => { const y = 280 + i * 165; c.font = '700 50px "DejaVu Serif", serif'; c.fillStyle = i < 2 ? '#6a6058' : '#7a2a1a'; c.fillText(w, 410, y); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText(m, 410, y + 50); });
  c.font = '700 64px "DejaVu Serif", serif'; c.fillStyle = '#7a2a1a'; c.fillText('58 LETTRES', 410, 1110); }), roughness: .9})); scene.add(lfLong);
const lfMuseum = new THREE.Group(); scene.add(lfMuseum); {
  const tex = canvasTex(2048, 160, (c) => { c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 2048, 160); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '700 80px "DejaVu Sans", sans-serif'; const k = Math.min(1, 1990 / c.measureText(LONG).width); c.font = `700 ${80 * k}px "DejaVu Sans", sans-serif`; c.fillText(LONG, 1024, 108); });
  const s = lfPlane(5.9, .46, tex); lfMuseum.add(s); const back = new THREE.Mesh(new THREE.BoxGeometry(6.0, .54, .04), vstd(0x1a1a1a)); back.position.z = -.03; lfMuseum.add(back);
  const tag = lfPlane(1.6, .5, lfSign([['5,9 MÈTRES', 120, 150, '#2a2018']], '#f6f0e1', 640, 220)); tag.position.set(0, -.75, 0); lfMuseum.add(tag);
  const rule = new THREE.Mesh(new THREE.BoxGeometry(5.9, .03, .02), vstd(0xc8a040)); rule.position.set(0, -.4, 0); lfMuseum.add(rule);
  for (const x of [-2.95, 2.95]){ const tk = new THREE.Mesh(new THREE.BoxGeometry(.03, .14, .02), vstd(0xc8a040)); tk.position.set(x, -.4, 0); lfMuseum.add(tk); }
}
const lfWI = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 120px "DejaVu Serif", serif'; c.fillText('1915', 410, 220); c.font = '700 50px "DejaVu Serif", serif'; c.fillText('LLANFAIRPWLL', 410, 330); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('accueille le premier', 410, 430); c.font = '700 56px "DejaVu Serif", serif'; c.fillText('WOMEN\'S INSTITUTE', 410, 520); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('de Grande-Bretagne', 410, 590);
  c.strokeStyle = '#2a2018'; c.lineWidth = 6; c.strokeRect(170, 680, 480, 330); c.fillStyle = '#d8ccb4'; c.fillRect(176, 686, 468, 318); c.fillStyle = '#5a4a3a'; for (let i = 0; i < 6; i++){ c.beginPath(); c.arc(230 + i * 72, 820, 26, 0, 7); c.fill(); c.fillRect(205 + i * 72, 850, 50, 120); } c.font = 'italic 30px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('(illustration)', 410, 1060); }), roughness: .9})); scene.add(lfWI);
const lfTicket = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .5), vstd(0xffffff, {map: canvasTex(2048, 320, (c) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, 2048, 320); c.strokeStyle = '#7a2a1a'; c.lineWidth = 8; c.strokeRect(10, 10, 2028, 300); c.fillStyle = '#2a2018'; c.textAlign = 'center'; c.font = '700 44px "DejaVu Sans", sans-serif'; c.fillText('BILLET DE QUAI · PLATFORM TICKET', 1024, 80); c.font = '700 70px "DejaVu Sans", sans-serif'; const k = Math.min(1, 1960 / c.measureText(LONG).width); c.font = `700 ${70 * k}px "DejaVu Sans", sans-serif`; c.fillText(LONG, 1024, 190); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('souvenir', 1024, 270); }), roughness: .9})); scene.add(lfTicket);
const lfPG = new THREE.Group(); scene.add(lfPG); { const s = lfPlane(3.4, 1.1, lfSign([['LLANFAIR PG', 150, 190, '#111']], '#ffffff', 900, 300)); s.position.y = 3.7; lfPG.add(s); const p = new THREE.Mesh(new THREE.BoxGeometry(.12, 3.4, .12), vstd(0x1a1a1a)); p.position.set(0, 1.7, -.06); lfPG.add(p); }
ALL.push(LFG, lfTrain, ...lfLocals, ...lfOld, ...lfTourists, ...lfWomen, lfMap, lfShort, lfLong, lfMuseum, lfWI, lfTicket, lfPG);
