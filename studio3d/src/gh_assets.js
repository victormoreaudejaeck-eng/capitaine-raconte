// ===================== « ET C'EST VRAI » : Giethoorn (Pays-Bas), le village sans routes =====================
let ghs = 53; const ghr = () => (ghs = (ghs * 16807) % 2147483647) / 2147483647;
const GH = new THREE.Group(); scene.add(GH);
const GHT = noiseTex(256, 256, '#7aa252', ['#6a9446', '#8ab062', '#5e8a40'], 4000, 3); GHT.wrapS = GHT.wrapT = THREE.RepeatWrapping; GHT.repeat.set(120, 120);
const WAT = noiseTex(256, 256, '#5a9ab0', ['#6aaac0', '#4a8aa0', '#7ab8cc'], 2500, 4); WAT.wrapS = WAT.wrapT = THREE.RepeatWrapping; WAT.repeat.set(4, 60);
const watM = vstd(0xffffff, {map: WAT, roughness: .25, metalness: .1});
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), vstd(0xffffff, {map: GHT, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; GH.add(g);
  // le grand canal (axe z) + canaux transversaux
  const c1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 240), watM); c1.rotation.x = -Math.PI / 2; c1.position.y = .04; GH.add(c1);
  for (const z of [-40, 20, 70]){ const c = new THREE.Mesh(new THREE.PlaneGeometry(120, 5), watM); c.rotation.x = -Math.PI / 2; c.position.set(0, .05, z); GH.add(c); }
  // berges et petits chemins de terre (pas de route)
  for (const s of [-1, 1]){ const p = new THREE.Mesh(new THREE.PlaneGeometry(2, 240), vstd(0xb8a888)); p.rotation.x = -Math.PI / 2; p.position.set(s * 6, .03, 0); GH.add(p); }
  // lac et prairies au loin, arbres
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(900, 300), watM); lake.rotation.x = -Math.PI / 2; lake.position.set(0, .03, -420); GH.add(lake);
  for (let i = 0; i < 80; i++){ const x = (ghr() - .5) * 200, z = (ghr() - .5) * 240; if (Math.abs(x) < 16) continue; const h = 5 + ghr() * 5; const t = new THREE.Group(); t.position.set(x, 0, z); GH.add(t); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, h * .5, 6), vstd(0x6a4a2a)); tr.position.y = h * .25; t.add(tr); const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(h * .32, 0), vstd([0x5a8a44, 0x6a9a4e, 0x4e7e3c][i % 3], {flatShading: true})); cr.position.y = h * .62; cr.castShadow = true; t.add(cr); } }
// fermes à toit de chaume (le long du canal)
function farm(x, z, ry, k){ const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = ry; GH.add(h);
  const w = new THREE.Mesh(new THREE.BoxGeometry(6, 2.4, 8), vstd([0x8a4a3a, 0xe8e2d4, 0x6a7a5a][k % 3])); w.position.y = 1.2; w.castShadow = true; h.add(w);
  const r = new THREE.Mesh(roofGeo(6.6, 8.6, 4.2), vstd(0x6a5a3a, {side: THREE.DoubleSide})); r.position.y = 2.4; h.add(r);
  for (const zz of [-2, 2]){ const win = new THREE.Mesh(new THREE.PlaneGeometry(1, .9), vstd(0xf2f2f2)); win.position.set(3.01, 1.4, zz); win.rotation.y = Math.PI / 2; h.add(win); const g2 = new THREE.Mesh(new THREE.PlaneGeometry(.8, .7), vstd(0x3a5a6a)); g2.position.set(3.02, 1.4, zz); g2.rotation.y = Math.PI / 2; h.add(g2); }
  const d = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.8), vstd(0x2e5a3a)); d.position.set(3.01, .9, 0); d.rotation.y = Math.PI / 2; h.add(d); return h; }
[[-12, -24, 0], [-12, -6, 0], [-12, 10, 0], [-12, 34, 0], [-12, 52, 0], [12, -30, Math.PI], [12, -12, Math.PI], [12, 4, Math.PI], [12, 40, Math.PI], [12, 58, Math.PI]].forEach(([x, z, r], i) => farm(x, z, r, i));
// ponts en bois arqués
const bridges = []; function bridge(z){ const b = new THREE.Group(); b.position.set(0, 0, z); GH.add(b); const deck = new THREE.Mesh(new THREE.BoxGeometry(10, .2, 1.6), vstd(0x8a6a44)); deck.position.y = 1.3; b.add(deck);
  for (const s of [-1, 1]){ const r = new THREE.Mesh(new THREE.BoxGeometry(10, .1, .08), vstd(0x5a4030)); r.position.set(0, 2.1, s * .75); b.add(r); for (let i = 0; i < 6; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(.08, .8, .08), vstd(0x5a4030)); p.position.set(-4.5 + i * 1.8, 1.7, s * .75); b.add(p); } }
  for (const x of [-3.6, 3.6]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.3, 1.3, .3), vstd(0x5a4030)); l.position.set(x, .65, 0); b.add(l); } bridges.push(b); return b; }
[-50, -16, 0, 28, 46, 64].forEach(bridge);
// barques
function ghBoat(col){ const g = new THREE.Group(); scene.add(g); const hull = new THREE.Mesh(new THREE.BoxGeometry(1.8, .5, 5), vstd(col)); hull.position.y = .3; g.add(hull); const inn = new THREE.Mesh(new THREE.BoxGeometry(1.5, .1, 4.6), vstd(0x9a7a54)); inn.position.y = .52; g.add(inn); const prow = new THREE.Mesh(new THREE.ConeGeometry(.9, 1.2, 4), vstd(col)); prow.rotation.x = Math.PI / 2; prow.rotation.y = Math.PI / 4; prow.scale.set(1, 1, .4); prow.position.set(0, .3, 3); g.add(prow); return g; }
const boats = [0x2e6a8a, 0xc84a3a, 0x3a8a5a, 0xe8c040, 0x6a4a8a].map(ghBoat);
const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 4.4, 6), vstd(0x8a6a44)); scene.add(pole);
// cornes de chèvre (la légende)
const horns = new THREE.Group(); scene.add(horns);
for (let i = 0; i < 7; i++){ const hm = new THREE.Mesh(new THREE.TorusGeometry(.35, .07, 6, 14, Math.PI * .8), vstd(0xd8c8a0)); hm.position.set((ghr() - .5) * 3, .12, (ghr() - .5) * 2); hm.rotation.set(Math.PI / 2 + (ghr() - .5) * .4, ghr() * 6, 0); horns.add(hm); }
// tourbière (creusement de la tourbe)
const PEAT = new THREE.Group(); scene.add(PEAT); PEAT.position.set(300, 0, 0);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), vstd(0x8a9a5a)); g.rotation.x = -Math.PI / 2; PEAT.add(g); const pit = new THREE.Mesh(new THREE.BoxGeometry(12, .8, 7), vstd(0x7a5a3a)); pit.position.y = -.35; PEAT.add(pit); PEAT.userData.pit = pit;
  const pw = new THREE.Mesh(new THREE.PlaneGeometry(12, 7), watM); pw.rotation.x = -Math.PI / 2; pw.position.y = .03; PEAT.add(pw); PEAT.userData.water = pw;
  for (let i = 0; i < 10; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(.6, .3, .3), vstd(0x3a2618)); b.position.set(-5 + (i % 5) * .7, .15 + Math.floor(i / 5) * .3, 5); PEAT.add(b); } }
const spade = new THREE.Group(); scene.add(spade); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.6), vstd(0x8a6a44)); h.position.y = .8; spade.add(h); const bl = new THREE.Mesh(new THREE.BoxGeometry(.3, .4, .04), vstd(0x777777, {metalness: .6})); spade.add(bl); }
// tournage 1958 : caméra + fanfare
const camera58 = new THREE.Group(); scene.add(camera58); { for (const a of [0, 2.1, 4.2]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2), vstd(0x3a3a3a)); l.position.set(Math.sin(a) * .35, 1, Math.cos(a) * .35); l.rotation.set(Math.cos(a) * .18, 0, -Math.sin(a) * .18); camera58.add(l); }
  const body = new THREE.Mesh(new THREE.BoxGeometry(.5, .5, .8), vstd(0x2a2a2a)); body.position.y = 2.15; camera58.add(body); const lens = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, .4, 12), vstd(0x111111)); lens.rotation.x = Math.PI / 2; lens.position.set(0, 2.15, .6); camera58.add(lens);
  for (const z of [-.2, .25]){ const r = new THREE.Mesh(new THREE.CylinderGeometry(.28, .28, .08, 18), vstd(0x3a3a3a)); r.rotation.z = Math.PI / 2; r.position.set(0, 2.62, z); camera58.add(r); } }
const tubas = Array.from({length: 3}, () => { const t = new THREE.Group(); const b = new THREE.Mesh(new THREE.TorusGeometry(.3, .08, 8, 16), vstd(0xd8b040, {metalness: .7, roughness: .3})); t.add(b); const bell = new THREE.Mesh(new THREE.ConeGeometry(.35, .6, 16, 1, true), vstd(0xd8b040, {metalness: .7, roughness: .3, side: THREE.DoubleSide})); bell.position.set(0, .55, 0); bell.rotation.x = Math.PI; t.add(bell); scene.add(t); return t; });
// figurines
const villagers = [0x2e5a7a, 0x8a4a3a, 0x5a7a4a, 0x6a5a8a, 0x7a6a4a, 0x3a6a6a].map(c => ancien({coat: c}));
const tourGH = [0xe86a3a, 0x3a9ad8, 0xe8c040, 0xd84a8a].map(c => ancien({coat: c}));
const band = [0x1a3a6a, 0x1a3a6a, 0x1a3a6a].map(c => ancien({coat: c, beret: true}));
// documents
const gDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const ghMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('PAYS-BAS', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,170,.22)'; c.fillRect(0, 200, 220, 960); c.fillStyle = 'rgba(90,130,80,.3)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(230, 260); c.lineTo(560, 230); c.lineTo(700, 330); c.lineTo(720, 620); c.lineTo(660, 900); c.lineTo(520, 1080); c.lineTo(360, 1040); c.lineTo(240, 900); c.lineTo(300, 700); c.lineTo(220, 520); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.font = '700 36px "DejaVu Serif", serif'; c.beginPath(); c.arc(350, 640, 10, 0, 7); c.fill(); c.fillText('Amsterdam', 360, 690); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('mer du Nord', 110, 560);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(560, 480, 15, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Giethoorn', 560, 430); }), roughness: .9})); scene.add(ghMap);
const docGH = gDoc('GIETHOORN', 'Overijssel, Pays-Bas', [['≈ 2 600', 'habitants'], ['+ de 170', 'ponts'], ['0 route', 'dans le vieux village']], 'on circule en barque');
const docFilm = gDoc('« FANFARE »', 'comédie de Bert Haanstra', [['1958', 'tournée à Giethoorn'], ['célèbre', 'le village se fait connaître'], ['aujourd\'hui', 'des centaines de milliers de visiteurs']], 'bateaux électriques silencieux');
ALL.push(GH, PEAT, ...boats, pole, horns, spade, camera58, ...tubas, ...villagers, ...tourGH, ...band, ghMap, docGH, docFilm);
function ghLook(){ look('day'); setSky('giethoorn', 36, 165, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff4e0); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8aa060); scene.fog = new THREE.Fog(0xe2eaf0, 200, 1000); bloom.strength = .06; scene.environment = null; }
