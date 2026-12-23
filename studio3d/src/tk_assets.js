// ===================== « ET C'EST VRAI » : Talkeetna (Alaska), le chat maire =====================
let tks = 41; const tkr = () => (tks = (tks * 16807) % 2147483647) / 2147483647;
const TK = new THREE.Group(); scene.add(TK);
const TKT = noiseTex(256, 256, '#7f9e52', ['#6f8e46', '#8fae62', '#668640'], 4000, 3); TKT.wrapS = TKT.wrapT = THREE.RepeatWrapping; TKT.repeat.set(120, 120);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), vstd(0xffffff, {map: TKT, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; TK.add(g);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, 200), vstd(0x9a9284)); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, 0); road.receiveShadow = true; TK.add(road);
  // le Denali, enneigé, au loin
  const den = new THREE.Group(); den.position.set(-60, 0, -520); TK.add(den);
  for (const [x, h, w, c] of [[0, 260, 230, 0xf4f6f8], [-190, 170, 170, 0xe8ecf0], [200, 190, 190, 0xeef2f5], [-360, 120, 150, 0xdfe6ec], [380, 140, 160, 0xe4eaee]]){ const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 7, 2), vstd(c, {flatShading: true})); m.position.set(x, h / 2 - 5, 0); den.add(m); const b = new THREE.Mesh(new THREE.ConeGeometry(w * 1.05, h * .45, 7, 1), vstd(0x8a9aa8, {flatShading: true})); b.position.set(x, h * .22 - 5, 20); den.add(b); }
  // épicéas (clairs, à distance du centre)
  for (let i = 0; i < 70; i++){ const a = tkr() * Math.PI * 2, r = 40 + tkr() * 120; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 16) continue; const h = 6 + tkr() * 6; const t = new THREE.Mesh(new THREE.ConeGeometry(h * .28, h, 7), vstd([0x4f7a48, 0x5a8652, 0x47703f][i % 3])); t.position.set(x, h / 2, z); t.castShadow = true; TK.add(t); }
  // maisons en bois à fausse façade (rue principale)
  const COLS = [0xb85a3a, 0x6a8a9a, 0xd8b060, 0x8a6a4a, 0x5a7a5a, 0xc89a6a];
  [[-9, -16], [-9, 14], [-9, 26], [9, -22], [9, 12], [9, 26]].forEach(([x, z], i) => { const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; TK.add(h);
    const b = new THREE.Mesh(new THREE.BoxGeometry(7, 4, 6), vstd(COLS[i % 6])); b.position.y = 2; b.castShadow = true; h.add(b); const f = new THREE.Mesh(new THREE.BoxGeometry(7.4, 2, .3), vstd(COLS[(i + 2) % 6])); f.position.set(0, 4.8, 3); h.add(f);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2), vstd(0x4a3020)); d.position.set(0, 1.1, 3.01); h.add(d); for (const xx of [-2.2, 2.2]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), vstd(0xbfd8e8)); w.position.set(xx, 2.2, 3.01); h.add(w); } }); }
// le magasin général Nagley's
const store = new THREE.Group(); TK.add(store); store.position.set(-9, 0, 0); store.rotation.y = Math.PI / 2;
{ const b = new THREE.Mesh(new THREE.BoxGeometry(10, 4.4, 7), vstd(0x8a3a2a)); b.position.y = 2.2; b.castShadow = true; store.add(b); const f = new THREE.Mesh(new THREE.BoxGeometry(10.6, 2.4, .3), vstd(0x2e5a3a)); f.position.set(0, 5.4, 3.5); store.add(f);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), vstd(0xffffff, {map: canvasTex(900, 160, (c) => { c.fillStyle = '#2e5a3a'; c.fillRect(0, 0, 900, 160); c.fillStyle = '#f4ead0'; c.font = '900 92px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText("NAGLEY'S STORE", 450, 115); })})); sg.position.set(0, 5.4, 3.66); store.add(sg);
  const porch = new THREE.Mesh(new THREE.BoxGeometry(10, .3, 2), vstd(0x9a7a5a)); porch.position.set(0, .15, 4.5); store.add(porch); const roofP = new THREE.Mesh(new THREE.BoxGeometry(10.4, .2, 2.2), vstd(0x5a4030)); roofP.position.set(0, 3.6, 4.5); store.add(roofP);
  for (const x of [-4.8, -1.6, 1.6, 4.8]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 3.4, .2), vstd(0x5a4030)); p.position.set(x, 1.9, 5.4); store.add(p); }
  const d = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), vstd(0x3a2818)); d.position.set(0, 1.6, 3.51); store.add(d); for (const x of [-3.2, 3.2]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.6), vstd(0xcfe2ee)); w.position.set(x, 2.2, 3.51); store.add(w); } }
// intérieur du magasin (à l'écart)
const SHOP = new THREE.Group(); scene.add(SHOP); SHOP.position.set(400, 0, 0);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), vstd(0x9a7650)); fl.rotation.x = -Math.PI / 2; SHOP.add(fl); const bw = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), vstd(0xd8c4a0)); bw.position.set(0, 3, -5); SHOP.add(bw);
  for (let r = 0; r < 3; r++){ const sh = new THREE.Mesh(new THREE.BoxGeometry(10, .15, 1), vstd(0x7a5a3a)); sh.position.set(0, 1.6 + r * 1.2, -4.5); SHOP.add(sh); for (let k = 0; k < 14; k++){ const it = new THREE.Mesh(new THREE.BoxGeometry(.4 + tkr() * .3, .5 + tkr() * .4, .4), vstd([0xc84a3a, 0x3a7ac0, 0xe8c040, 0x5a9a5a, 0xf2f2f2][k % 5])); it.position.set(-4.6 + k * .7, 1.95 + r * 1.2, -4.5); SHOP.add(it); } }
  const counter = new THREE.Mesh(new THREE.BoxGeometry(5, 1.4, 1.4), vstd(0x6a4a2e)); counter.position.set(0, .7, -.5); SHOP.add(counter); SHOP.userData.counterTop = 1.4;
  const reg = new THREE.Mesh(new THREE.BoxGeometry(.8, .5, .6), vstd(0x2a2a2a)); reg.position.set(-1.8, 1.65, -.6); SHOP.add(reg); }
// Stubbs, le chat
const CATF = (mood) => canvasTex(256, 256, (c) => { c.fillStyle = '#e8963e'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#f6e6c8'; c.beginPath(); c.ellipse(128, 178, 70, 52, 0, 0, 7); c.fill();
  for (const x of [86, 170]){ c.fillStyle = '#c8e05a'; c.beginPath(); c.ellipse(x, 112, 22, mood === 'sleep' ? 3 : 20, 0, 0, 7); c.fill(); if (mood !== 'sleep'){ c.fillStyle = '#1a1410'; c.beginPath(); c.ellipse(x, 112, 6, 16, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 6, 104, 4, 0, 7); c.fill(); } }
  c.fillStyle = '#d86a7a'; c.beginPath(); c.moveTo(116, 150); c.lineTo(140, 150); c.lineTo(128, 164); c.fill(); c.strokeStyle = '#3a2a20'; c.lineWidth = 4; c.beginPath(); c.moveTo(128, 164); c.quadraticCurveTo(116, 182, 104, 176); c.moveTo(128, 164); c.quadraticCurveTo(140, 182, 152, 176); c.stroke();
  c.strokeStyle = 'rgba(60,40,30,.7)'; c.lineWidth = 2.5; for (const s of [-1, 1]) for (let k = 0; k < 3; k++){ c.beginPath(); c.moveTo(128 + s * 36, 168 + k * 8); c.lineTo(128 + s * 110, 156 + k * 14); c.stroke(); }
  c.strokeStyle = 'rgba(180,100,30,.8)'; c.lineWidth = 8; for (let k = 0; k < 3; k++){ c.beginPath(); c.moveTo(100 + k * 28, 30); c.lineTo(108 + k * 20, 66); c.stroke(); } });
const CATFACES = {calm: CATF('calm'), sleep: CATF('sleep')};
const cat = new THREE.Group(); scene.add(cat);
{ const fur = vstd(0xe8963e); const body = new THREE.Mesh(new THREE.CapsuleGeometry(.32, .7, 8, 14), fur); body.rotation.x = Math.PI / 2; body.position.y = .55; body.castShadow = true; cat.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.32, 20, 16), fur); head.position.set(0, .95, .52); cat.add(head);
  const faceM = new THREE.MeshStandardMaterial({map: CATFACES.calm, roughness: .7}); const face = new THREE.Mesh(new THREE.CircleGeometry(.28, 24), faceM); face.position.set(0, .95, .865); cat.add(face);
  for (const s of [-1, 1]){ const e = new THREE.Mesh(new THREE.ConeGeometry(.11, .22, 4), fur); e.position.set(s * .18, 1.24, .5); e.rotation.z = -s * .25; cat.add(e); const ei = new THREE.Mesh(new THREE.ConeGeometry(.06, .13, 4), vstd(0xf2b0b8)); ei.position.set(s * .18, 1.22, .55); ei.rotation.z = -s * .25; cat.add(ei); }
  for (const [x, z] of [[-.17, .35], [.17, .35], [-.17, -.35], [.17, -.35]]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .4, 8), fur); l.position.set(x, .2, z); cat.add(l); }
  const tail = new THREE.Mesh(new THREE.SphereGeometry(.12, 10, 8), fur); tail.position.set(0, .7, -.72); cat.add(tail);
  const sash = new THREE.Mesh(new THREE.TorusGeometry(.36, .05, 6, 20), vstd(0xc8202a)); sash.rotation.set(0, Math.PI / 2, .5); sash.position.set(0, .58, .15); cat.add(sash); cat.userData = {faceM, head, face, sash}; }
function catMood(m){ cat.userData.faceM.map = CATFACES[m]; cat.userData.faceM.needsUpdate = true; }
// verre à margarita
const glass = new THREE.Group(); scene.add(glass);
{ const gm = vstd(0xdff2f8, {transparent: true, opacity: .55, roughness: .05}); const cup = new THREE.Mesh(new THREE.CylinderGeometry(.32, .08, .28, 20, 1, true), gm); cup.position.y = .52; glass.add(cup); const st = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .34, 8), gm); st.position.y = .21; glass.add(st); const ft = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .03, 16), gm); ft.position.y = .03; glass.add(ft);
  const w = new THREE.Mesh(new THREE.CircleGeometry(.27, 20), vstd(0x9ad0e0, {transparent: true, opacity: .7})); w.rotation.x = -Math.PI / 2; w.position.y = .6; glass.add(w); for (let i = 0; i < 4; i++){ const lf = new THREE.Mesh(new THREE.CircleGeometry(.05, 6), vstd(0x5a9a3a)); lf.rotation.x = -Math.PI / 2; lf.position.set(-.1 + i * .07, .61, (i % 2) * .08 - .04); glass.add(lf); } }
// habitants, touristes, chien
const clerk = ancien({coat: 0x2e5a3a}); { const ap = new THREE.Mesh(new THREE.PlaneGeometry(.7, .9), vstd(0xe8dcc0, {side: THREE.DoubleSide})); ap.position.set(0, 1.05, .44); clerk.add(ap); }
const townsfolk = [0x8a5a3a, 0x4a6a8a, 0x7a4a5a, 0x5a7a4a, 0x6a6a7a].map(c => ancien({coat: c}));
const tourists = [0xe86a3a, 0x3a9ad8, 0xe8c040].map(c => { const t = ancien({coat: c}); const camB = new THREE.Mesh(new THREE.BoxGeometry(.36, .24, .16), vstd(0x222222)); camB.position.set(0, 1.75, .5); t.add(camB); return t; });
const dog = new THREE.Group(); scene.add(dog); { const dm = vstd(0x5a4a3a); const b = new THREE.Mesh(new THREE.CapsuleGeometry(.36, .9, 6, 12), dm); b.rotation.x = Math.PI / 2; b.position.y = .7; dog.add(b); const h = new THREE.Mesh(new THREE.BoxGeometry(.42, .38, .55), dm); h.position.set(0, 1.05, .75); dog.add(h); for (const [x, z] of [[-.2, .4], [.2, .4], [-.2, -.4], [.2, -.4]]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .55, 8), dm); l.position.set(x, .27, z); dog.add(l); } }
// documents
const tDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const tkMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('ALASKA', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(90,120,80,.3)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(140, 300); c.lineTo(640, 270); c.lineTo(660, 760); c.lineTo(760, 900); c.lineTo(700, 930); c.lineTo(560, 800); c.lineTo(420, 820); c.lineTo(300, 900); c.lineTo(120, 1000); c.lineTo(260, 850); c.lineTo(180, 700); c.lineTo(100, 560); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.font = '700 38px "DejaVu Serif", serif'; c.beginPath(); c.arc(460, 790, 11, 0, 7); c.fill(); c.fillText('Anchorage', 470, 860); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText('▲ Denali', 380, 600);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(450, 690, 15, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Talkeetna', 600, 700); }), roughness: .9})); scene.add(tkMap);
const docTown = tDoc('TALKEETNA', 'Alaska', [['< 1 000', 'habitants'], ['Denali', 'les alpinistes partent d\'ici'], ['pas de mairie', 'ville non incorporée']], 'donc… pas de vrai maire');
const docStubbs = tDoc('STUBBS', 'maire d\'honneur', [['1997', 'arrivée au magasin'], ['20 ans', 'de « mandat »'], ['juillet 2017', 'il meurt dans son sommeil']], 'Nagley\'s General Store');
ALL.push(TK, SHOP, cat, glass, clerk, ...townsfolk, ...tourists, dog, tkMap, docTown, docStubbs);
function tkLook(){ look('day'); setSky('talkeetna', 38, 170, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff4e0); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8aa060); scene.fog = new THREE.Fog(0xe2eaf0, 220, 1200); bloom.strength = .06; scene.environment = null; }
