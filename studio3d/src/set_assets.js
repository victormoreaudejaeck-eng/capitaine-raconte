// ===================== « ET C'EST VRAI » : Setenil de las Bodegas (Andalousie), le village sous la roche =====================
const ROCK_T = noiseTex(512, 512, '#b8a283', ['#a08a6a', '#cbb796', '#8f7a5c', '#d6c4a4', '#9a8566'], 9000, 4);
const rockM = vstd(0xffffff, {map: ROCK_T, roughness: .95, flatShading: true});
function rockGeo(sx, sy, sz, seed = 1, k = .22){ const g = new THREE.IcosahedronGeometry(1, 4); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
  const n = Math.sin(x * 5.1 + seed) * Math.cos(y * 4.3 + seed * 2) * .5 + Math.sin(z * 7.7 + x * 3 + seed * 3) * .3 + Math.sin(y * 11 + z * 9 + seed) * .2; const s = 1 + n * k; p.setXYZ(i, x * s * sx, y * s * sy, z * s * sz); } g.computeVertexNormals(); return g; }
function rockMesh(sx, sy, sz, seed){ const m = new THREE.Mesh(rockGeo(sx, sy, sz, seed), rockM); m.castShadow = true; m.receiveShadow = true; return m; }
const WALL_W = canvasTex(256, 256, (c) => { c.fillStyle = '#f7f4ec'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 500; i++){ c.fillStyle = `rgba(150,140,120,${Math.random() * .06})`; c.fillRect(Math.random() * 256, Math.random() * 256, 3, 3); } });
function whiteHouse(w = 5, h = 5.6, door = 0x2b5a3a, seed = 0){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 3.4), vstd(0xffffff, {map: WALL_W})); b.position.y = h / 2; b.castShadow = true; b.receiveShadow = true; g.add(b);
  const zoc = new THREE.Mesh(new THREE.BoxGeometry(w + .02, .7, 3.42), vstd([0xc89a4a, 0x8a8a8a, 0x3a6a9a][seed % 3])); zoc.position.y = .35; g.add(zoc);
  const d = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), vstd(door)); d.position.set(-w / 4, 1.1, 1.71); g.add(d);
  for (const [x, y] of [[w / 4, 1.8], [-w / 4, 4.1], [w / 4, 4.1]]){ const win = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.1), vstd(0x2a2a30)); win.position.set(x, y, 1.71); g.add(win); const bar = new THREE.Mesh(new THREE.BoxGeometry(1.1, .08, .3), vstd(0x1a1a1a)); bar.position.set(x, y - .6, 1.85); g.add(bar);
    for (let k = 0; k < 2; k++){ const pot = new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, .22, 10), vstd(0xb8542a)); pot.position.set(x - .3 + k * .6, y - .45, 1.9); g.add(pot); const fl = new THREE.Mesh(new THREE.SphereGeometry(.15, 8, 6), vstd([0xd62839, 0xe85d8a][k])); fl.position.set(x - .3 + k * .6, y - .26, 1.9); g.add(fl); } }
  scene.add(g); return g; }
// rue principale : falaise + surplomb à gauche, rivière à droite (Cuevas del Sol)
const SETG = new THREE.Group(); scene.add(SETG);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), vstd(0xcdbf9f)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; SETG.add(gr);
  const st = new THREE.Mesh(new THREE.PlaneGeometry(6, 200), vstd(0xb5a88e, {map: noiseTex(256, 256, '#b5a88e', ['#a39678', '#c4b89e', '#9a8c70'], 3000, 5)})); st.rotation.x = -Math.PI / 2; st.position.set(0, .02, 0); SETG.add(st);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(5, 300), vstd(0x4f8aa8, {roughness: .3})); river.rotation.x = -Math.PI / 2; river.position.set(8.5, .04, 0); SETG.add(river);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(.4, .9, 200), vstd(0xe8e0d0)); rail.position.set(5.6, .45, 0); SETG.add(rail);
  const cliff = rockMesh(5, 9, 70, 2); cliff.position.set(-13, 6, 0); SETG.add(cliff);
  for (let i = 0; i < 7; i++){ const l = rockMesh(6.5, 2.0, 7.5, 3 + i); l.position.set(-6.2, 7.2 + (i % 2) * .4, -36 + i * 12); l.rotation.y = (i % 3 - 1) * .08; SETG.add(l); }
  for (let i = 0; i < 12; i++){ const h = whiteHouse(5.2, 5.8, [0x2b5a3a, 0x7a2a2a, 0x2a4a7a, 0x5a3a22][i % 4], i); h.position.set(-6, 0, -33 + i * 6); h.rotation.y = Math.PI / 2; SETG.add(h); }
  const far = rockMesh(30, 14, 30, 9); far.position.set(30, 6, -120); SETG.add(far); const far2 = rockMesh(26, 10, 26, 11); far2.position.set(-40, 4, -110); SETG.add(far2);
  for (let i = 0; i < 10; i++){ const t = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), vstd(0x5a7a3a)); t.position.set(13 + (i % 3) * 2.5, 1.4, -40 + i * 9); SETG.add(t); } }
SETG.userData.ledge = SETG.children.filter(o => o.geometry && o.geometry.type === 'IcosahedronGeometry');
// rue couverte (Cuevas de la Sombra) — z 300
const SOMB = new THREE.Group(); scene.add(SOMB); SOMB.position.set(0, 0, 300);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(60, 80), vstd(0xb5a88e)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; SOMB.add(gr);
  for (let i = 0; i < 6; i++){ for (const s of [-1, 1]){ const h = whiteHouse(4.8, 5.2, [0x2b5a3a, 0x7a2a2a, 0x2a4a7a][(i + (s > 0)) % 3], i + (s > 0 ? 3 : 0)); h.position.set(s * 5.2, 0, -15 + i * 5.2); h.rotation.y = -s * Math.PI / 2; SOMB.add(h); } }
  for (let i = 0; i < 4; i++){ const r = rockMesh(9.5, 1.8, 6.5, 20 + i); r.position.set(0, 6.4, -13 + i * 9); SOMB.add(r); }
  const back = rockMesh(12, 9, 4, 30); back.position.set(0, 4, -24); SOMB.add(back);
  for (const z of [-8, 2, 12]){ const lamp = new THREE.PointLight(0xffd8a0, 22, 16); lamp.position.set(0, 4.2, z); SOMB.add(lamp); const bulb = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), new THREE.MeshBasicMaterial({color: 0xffe2a8})); bulb.position.set(0, 4.2, z); SOMB.add(bulb); } }
// plaques de rue (azulejos)
function plaque(t1, t2){ return new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), vstd(0xffffff, {map: canvasTex(800, 400, (c) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, 800, 400); c.strokeStyle = '#1f4a9a'; c.lineWidth = 22; c.strokeRect(20, 20, 760, 360); c.lineWidth = 6; c.strokeRect(50, 50, 700, 300);
  c.fillStyle = '#1f4a9a'; c.textAlign = 'center'; c.font = '700 64px "DejaVu Serif", serif'; c.fillText(t1, 400, 170); c.font = '700 84px "DejaVu Serif", serif'; const k = Math.min(1, 640 / c.measureText(t2).width); c.font = `700 ${Math.floor(84 * k)}px "DejaVu Serif", serif`; c.fillText(t2, 400, 280); }), roughness: .4})); }
const plSol = plaque('C/', 'CUEVAS DEL SOL'), plSombra = plaque('C/', 'CUEVAS DE LA SOMBRA'); scene.add(plSol, plSombra);
// panneau d'entrée
function townSign(l1, l2, l3, bg = '#1f5a3a'){ const g = new THREE.Group(); const tex = canvasTex(900, 560, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 900, 560); c.strokeStyle = '#fff'; c.lineWidth = 14; c.strokeRect(20, 20, 860, 520); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 120px "DejaVu Serif", serif'; const k1 = Math.min(1, 800 / c.measureText(l1).width); c.font = `700 ${Math.floor(120 * k1)}px "DejaVu Serif", serif`; c.fillText(l1, 450, 200); c.font = '700 64px "DejaVu Serif", serif'; c.fillText(l2, 450, 320); c.font = '400 60px "DejaVu Serif", serif'; c.fillText(l3, 450, 440); });
  const pan = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.8, .12), [vstd(0x555555), vstd(0x555555), vstd(0x555555), vstd(0x555555), vstd(0xffffff, {map: tex}), vstd(0x555555)]); pan.position.y = 3.2; g.add(pan);
  for (const x of [-1.6, 1.6]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.15, 2.2, .15), vstd(0x777777)); l.position.set(x, 1.1, -.05); g.add(l); } g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g); return g; }
function recolorHair(p, col){ p.children.forEach(o => { if (o.material && o.material.color && o.material.color.getHex() === 0xd8d8d8){ o.material = vstd(col); o.scale.multiplyScalar(1.24); o.position.y = 2.22 + (o.position.y - 2.17) * 1.24; o.position.z *= 1.24; } }); }
const signS = townSign('SETENIL DE LAS BODEGAS', 'CÁDIZ · ANDALOUSIE', '≈ 3 000 habitants');
// forteresse almohade — z 600
const FORT = new THREE.Group(); scene.add(FORT); FORT.position.set(0, 0, 600);
{ const hill = rockMesh(22, 7, 18, 40); hill.position.set(0, 0, -6); FORT.add(hill); const stone = vstd(0xffffff, {map: noiseTex(256, 256, '#c9a978', ['#b89868', '#d8bb8c', '#a88a5a'], 3000, 4)});
  const tw = new THREE.Mesh(new THREE.BoxGeometry(5, 11, 5), stone); tw.position.set(0, 11, -6); tw.castShadow = true; FORT.add(tw);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++){ const m = new THREE.Mesh(new THREE.BoxGeometry(.9, 1, .9), stone); const a = [[-1, 1], [1, 1], [1, -1], [-1, -1]][i]; m.position.set(k === 1 ? 0 : a[0] * 2.05, 17, (k === 1 ? a[1] * 2.05 : a[1] * 2.05) - 6); if (k === 1){ m.position.x = (i % 2 ? 0 : a[0] * 2.05); m.position.z = (i % 2 ? a[1] * 2.05 : 0) - 6; } FORT.add(m); }
  const wl = new THREE.Mesh(new THREE.BoxGeometry(20, 4, 1.4), stone); wl.position.set(0, 7, -1); FORT.add(wl); for (let i = 0; i < 10; i++){ const m = new THREE.Mesh(new THREE.BoxGeometry(.9, .9, 1.4), stone); m.position.set(-9 + i * 2, 9.4, -1); FORT.add(m); }
  const win = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.6), vstd(0x2a2420)); win.position.set(0, 12, -3.49); FORT.add(win); }
// le siège de 1484 — z 700
const SIEGE = new THREE.Group(); scene.add(SIEGE); SIEGE.position.set(0, 0, 700);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), vstd(0xb8a27a)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; SIEGE.add(gr); const stone = vstd(0xffffff, {map: noiseTex(256, 256, '#c9a978', ['#b89868', '#d8bb8c', '#a88a5a'], 3000, 4)});
  const cl = rockMesh(26, 9, 8, 50); cl.position.set(0, 3, -14); SIEGE.add(cl); const wl = new THREE.Mesh(new THREE.BoxGeometry(24, 4, 1.4), stone); wl.position.set(0, 11.5, -12); SIEGE.add(wl); for (let i = 0; i < 12; i++){ const m = new THREE.Mesh(new THREE.BoxGeometry(.9, .9, 1.4), stone); m.position.set(-11 + i * 2, 14, -12); SIEGE.add(m); } }
const banTex = canvasTex(256, 320, (c) => { c.fillStyle = '#b8202a'; c.fillRect(0, 0, 256, 320); c.fillStyle = '#f2c230'; c.fillRect(78, 150, 100, 90); c.fillRect(70, 120, 24, 40); c.fillRect(116, 110, 24, 50); c.fillRect(162, 120, 24, 40); c.fillStyle = '#2a2a6a'; c.fillRect(116, 190, 24, 50); });
function soldier(i){ const p = ancien({coat: [0x7a6a50, 0x6a5a48, 0x8a7a5a][i % 3], beret: false}); recolorHair(p, 0x3a2614); const hm = new THREE.Mesh(new THREE.ConeGeometry(.5, .6, 16), vstd(0x9aa0a8, {metalness: .6, roughness: .35})); hm.position.y = 2.85; p.add(hm);
  const sp = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 3.6, 6), vstd(0x6a4a2a)); sp.position.set(.55, 1.8, .1); p.add(sp); const tip = new THREE.Mesh(new THREE.ConeGeometry(.09, .3, 6), vstd(0xb0b4b8, {metalness: .6})); tip.position.set(.55, 3.7, .1); p.add(tip);
  if (i === 0){ const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 4, 6), vstd(0x6a4a2a)); pole.position.set(-.6, 2, 0); p.add(pole); const b = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.15), vstd(0xffffff, {map: banTex, side: THREE.DoubleSide})); b.position.set(-.15, 3.3, 0); p.add(b); } return p; }
const soldiers = [0, 1, 2, 3, 4, 5].map(soldier);
// vignes — z 800
const VINES = new THREE.Group(); scene.add(VINES); VINES.position.set(0, 0, 800);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), vstd(0xb89a6a)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; VINES.add(gr); VINES.userData.leaves = [];
  for (let r = 0; r < 7; r++) for (let k = 0; k < 14; k++){ const st = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, .9, 6), vstd(0x5a3a22)); st.position.set(-10 + k * 1.6, .45, -12 + r * 3); VINES.add(st); const lf = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 8), vstd(0x4f8a2a)); lf.position.set(-10 + k * 1.6, 1.1, -12 + r * 3); lf.scale.y = .8; VINES.add(lf); VINES.userData.leaves.push(lf); }
  const hillV = rockMesh(40, 6, 20, 60); hillV.position.set(0, -1, -40); VINES.add(hillV); }
const LEAF_OK = vstd(0x4f8a2a), LEAF_DEAD = vstd(0x7a5a32);
function vinesDead(k){ VINES.userData.leaves.forEach((l, i) => { const dead = (i * 37 % 100) / 100 < k; l.material = dead ? LEAF_DEAD : LEAF_OK; l.scale.setScalar(dead ? .55 : 1); l.scale.y *= .8; }); }
// café sous la roche (dans SETG, côté maisons)
const cafe = new THREE.Group(); scene.add(cafe);
{ for (let i = 0; i < 3; i++){ const tb = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .08, 20), vstd(0xf2f2f2)); tb.position.set(0, 1.05, i * 2.6); cafe.add(tb); const leg = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 8), vstd(0x3a3a3a)); leg.position.set(0, .5, i * 2.6); cafe.add(leg);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(.1, .08, .16, 12), vstd(0xffffff)); cup.position.set(.15, 1.17, i * 2.6); cafe.add(cup); for (const s of [-1, 1]){ const ch = new THREE.Mesh(new THREE.BoxGeometry(.6, .08, .6), vstd(0x8a5a2a)); ch.position.set(s * .95, .6, i * 2.6); cafe.add(ch); } } }
// documents
const mapP = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.font = '700 60px "DejaVu Serif", serif'; c.fillText('ANDALOUSIE', 410, 130); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 180);
  c.strokeStyle = '#6a5a40'; c.lineWidth = 6; c.beginPath(); c.moveTo(90, 420); c.lineTo(300, 330); c.lineTo(560, 300); c.lineTo(740, 380); c.lineTo(720, 700); c.lineTo(560, 820); c.lineTo(330, 900); c.lineTo(220, 860); c.lineTo(120, 640); c.closePath(); c.stroke();
  const pts = [['Séville', 270, 520], ['Cadix', 210, 800], ['Málaga', 560, 760], ['Ronda', 420, 740]]; c.font = '400 36px "DejaVu Serif", serif'; for (const [n, x, y] of pts){ c.fillStyle = '#3a3020'; c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); c.fillText(n, x, y + 48); }
  c.fillStyle = '#b22234'; c.beginPath(); c.arc(410, 660, 18, 0, 7); c.fill(); c.font = '700 40px "DejaVu Serif", serif'; c.fillText('SETENIL', 410, 630); c.fillStyle = '#7a6a50'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('(reconstitution)', 410, 1080); }), roughness: .9})); scene.add(mapP);
const nameP = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.font = '700 96px "DejaVu Serif", serif'; c.fillText('SETENIL', 410, 230); c.font = 'italic 64px "DejaVu Serif", serif'; c.fillText('« septem nihil »', 410, 400); c.font = '400 46px "DejaVu Serif", serif'; c.fillText('latin : « sept fois rien »', 410, 500);
  c.fillRect(160, 560, 500, 4); c.font = '400 40px "DejaVu Serif", serif'; c.fillText('7 sièges ratés', 410, 660); c.fillText('avant la prise de 1484', 410, 720); c.fillStyle = '#7a6a50'; c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('selon la tradition', 410, 840); c.fillText('(reconstitution)', 410, 1080); }), roughness: .9})); scene.add(nameP);
const locS = [0, 1, 2, 3, 4].map(i => { const p = ancien({coat: [0xd62828, 0x2a5aa8, 0xf2b705, 0x2b8a3e, 0x8a5a3a][i], beret: false}); recolorHair(p, [0x3a2614, 0x6a3a1a, 0x1a1410, 0x8a6a4a, 0xb8b8b8][i]); return p; });
ALL.push(SETG, SOMB, plSol, plSombra, signS, FORT, SIEGE, ...soldiers, VINES, cafe, mapP, nameP, ...locS);
function sLook(){ look('day'); setSky('setenil', 40, 200, 2.6, 1.0, .003); renderer.toneMappingExposure = .82; sunLight.intensity = 3.2; sunLight.color.set(0xfff0d0); hemi.intensity = 1.9; hemi.color.set(0xeaf0ff); hemi.groundColor.set(0xb8a27a); scene.fog = new THREE.Fog(0xe8e4dc, 160, 900); bloom.strength = .1; scene.environment = null; }
