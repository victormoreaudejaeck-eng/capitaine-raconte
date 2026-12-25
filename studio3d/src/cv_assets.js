// ===================== « ET C'EST VRAI » : Civita di Bagnoregio (Italie), la ville qui meurt =====================
let cvs = 71; const cvr = () => (cvs = (cvs * 16807) % 2147483647) / 2147483647;
const CV = new THREE.Group(); scene.add(CV);
const TOP = 30;
const CLAY = noiseTex(256, 256, '#b8a890', ['#a89880', '#c8b8a0', '#9a8a74'], 4000, 3); CLAY.wrapS = CLAY.wrapT = THREE.RepeatWrapping; CLAY.repeat.set(8, 4);
const GRASS = noiseTex(256, 256, '#8aa060', ['#7a9050', '#9ab070', '#6e8848'], 4000, 3); GRASS.wrapS = GRASS.wrapT = THREE.RepeatWrapping; GRASS.repeat.set(60, 60);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), vstd(0xffffff, {map: GRASS, roughness: 1})); g.rotation.x = -Math.PI / 2; CV.add(g);
  // ravin d'argile (calanchi) autour
  for (let i = 0; i < 40; i++){ const a = cvr() * Math.PI * 2, r = 30 + cvr() * 70; const h = 8 + cvr() * 22; const c = new THREE.Mesh(new THREE.ConeGeometry(4 + cvr() * 6, h, 5), vstd(0xffffff, {map: CLAY, flatShading: true})); c.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r); if (Math.abs(c.position.x) < 8 && c.position.z > 10 && c.position.z < 85) continue; CV.add(c); }
  // le piton (tuf + argile)
  const mesa = new THREE.Mesh(new THREE.CylinderGeometry(17, 22, TOP, 14, 3), vstd(0xffffff, {map: CLAY, flatShading: true})); mesa.position.y = TOP / 2; CV.add(mesa);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(17.2, 17.2, 1.2, 14), vstd(0xb89a70)); cap.position.y = TOP - .3; CV.add(cap);
  const topG = new THREE.Mesh(new THREE.CircleGeometry(17, 14), vstd(0xa89a78)); topG.rotation.x = -Math.PI / 2; topG.position.y = TOP + .31; CV.add(topG);
  // la crête d'en face (Bagnoregio)
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(60, TOP + 2, 30), vstd(0xffffff, {map: CLAY, flatShading: true})); ridge.position.set(0, (TOP + 2) / 2, 100); CV.add(ridge); const rg = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), vstd(0xffffff, {map: GRASS})); rg.rotation.x = -Math.PI / 2; rg.position.set(0, TOP + 2.02, 100); CV.add(rg);
  // le pont piéton (montée vers le village)
  const z0 = 15, z1 = 86, y0 = TOP + .4, y1 = TOP + 2.2; const L = Math.hypot(z1 - z0, y1 - y0);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.4, .4, L), vstd(0xd8d2c4)); deck.position.set(0, (y0 + y1) / 2, (z0 + z1) / 2); deck.rotation.x = -Math.atan2(y1 - y0, z1 - z0); CV.add(deck);
  for (const s of [-1, 1]){ const r = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, L), vstd(0x888888)); r.position.set(s * 1.15, (y0 + y1) / 2 + 1, (z0 + z1) / 2); r.rotation.x = deck.rotation.x; CV.add(r); }
  for (let i = 1; i < 6; i++){ const z = z0 + (z1 - z0) * i / 6; const y = y0 + (y1 - y0) * i / 6; const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, y, 1.6), vstd(0xc8c2b4)); p.position.set(0, y / 2, z); CV.add(p); }
  // le village : maisons de pierre, toits de tuiles, clocher
  for (let i = 0; i < 26; i++){ const a = cvr() * Math.PI * 2, r = 3 + cvr() * 11; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 2.4 && z > 3) continue; const w = 3 + cvr() * 2, h = 3 + cvr() * 3; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), vstd([0xc8b490, 0xb8a080, 0xd8c8a8][i % 3])); b.position.set(x, TOP + h / 2, z); b.castShadow = true; CV.add(b); const rf = new THREE.Mesh(roofGeo(w, w, 1.2), vstd(0xb0603a, {side: THREE.DoubleSide})); rf.position.set(x, TOP + h, z); CV.add(rf); }
  const tower = new THREE.Mesh(new THREE.BoxGeometry(2.4, 11, 2.4), vstd(0xc8b490)); tower.position.set(-3, TOP + 5.5, -4); CV.add(tower); const tr = new THREE.Mesh(new THREE.ConeGeometry(1.9, 2.4, 4), vstd(0xb0603a)); tr.position.set(-3, TOP + 12.2, -4); tr.rotation.y = Math.PI / 4; CV.add(tr);
  // porte du village au bout du pont
  const gate = new THREE.Group(); gate.position.set(0, TOP, 13.5); CV.add(gate); for (const x of [-2.6, 2.6]){ const p = new THREE.Mesh(new THREE.BoxGeometry(2.2, 6, 2), vstd(0xc0ac88)); p.position.set(x, 3, 0); gate.add(p); } const lin = new THREE.Mesh(new THREE.BoxGeometry(7.4, 1.6, 2), vstd(0xc0ac88)); lin.position.set(0, 6.4, 0); gate.add(lin); }
// maison au bord du vide + rochers qui tombent
const edgeHouse = new THREE.Group(); scene.add(edgeHouse); { const b = new THREE.Mesh(new THREE.BoxGeometry(4, 4.4, 4), vstd(0xc8b490)); b.position.y = 2.2; edgeHouse.add(b); const rf = new THREE.Mesh(roofGeo(4, 4, 1.3), vstd(0xb0603a, {side: THREE.DoubleSide})); rf.position.y = 4.4; edgeHouse.add(rf); }
const rocks = Array.from({length: 9}, () => { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.4 + cvr() * .5, 0), vstd(0xa89880)); scene.add(r); return r; });
const dust = Array.from({length: 14}, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshLambertMaterial({color: 0xd8ccb4, transparent: true, opacity: .45})); scene.add(d); return d; });
// guichet d'entrée (5 €)
const booth = new THREE.Group(); scene.add(booth); { const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2), vstd(0x6a8aa0)); b.position.y = 1.3; booth.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(3, .2, 2.4), vstd(0x3a4a5a)); r.position.y = 2.7; booth.add(r);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.1), vstd(0xffffff, {map: canvasTex(440, 220, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 440, 220); c.fillStyle = '#7a2a1a'; c.font = '700 52px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('INGRESSO', 220, 80); c.font = '900 96px "DejaVu Sans", sans-serif'; c.fillText('5 €', 220, 185); })})); s.position.set(0, 1.9, 1.01); booth.add(s); }
// charrette (départ après le séisme)
const cart = new THREE.Group(); scene.add(cart); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, .6, 2.4), vstd(0x8a6a44)); b.position.y = .9; cart.add(b); for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .12, 14), vstd(0x5a4030)); w.rotation.z = Math.PI / 2; w.position.set(s * .86, .5, 0); cart.add(w); } for (let i = 0; i < 4; i++){ const bx = new THREE.Mesh(new THREE.BoxGeometry(.5, .4, .5), vstd([0xc8a070, 0x9a7a54][i % 2])); bx.position.set(-.4 + (i % 2) * .8, 1.4, -.6 + Math.floor(i / 2) * 1.1); cart.add(bx); } }
// figurines
const residents = [0x5a4a6a, 0x7a5a3a, 0x3a5a6a].map(c => ancien({coat: c}));
const etrus = [0xb0603a, 0x8a4a2a].map(c => ancien({coat: c}));
const tourCV = [0xe86a3a, 0x3a9ad8, 0xe8c040, 0xd84a8a, 0x5aa04a, 0x8a6ad8].map(c => ancien({coat: c}));
const old95 = [0x6a5a4a, 0x4a5a3a, 0x7a4a4a].map(c => ancien({coat: c, beret: true}));
// documents
const cDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const cvMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('ITALIE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(90,130,80,.3)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, 230); c.lineTo(520, 240); c.lineTo(500, 420); c.lineTo(560, 560); c.lineTo(660, 720); c.lineTo(720, 860); c.lineTo(640, 900); c.lineTo(600, 1000); c.lineTo(560, 940); c.lineTo(500, 800); c.lineTo(380, 640); c.lineTo(330, 480); c.lineTo(230, 380); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.font = '700 38px "DejaVu Serif", serif'; c.beginPath(); c.arc(430, 640, 10, 0, 7); c.fill(); c.fillText('Rome', 340, 660);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(410, 560, 15, 0, 7); c.fill(); c.font = '700 44px "DejaVu Serif", serif'; c.fillText('Civita', 520, 540); }), roughness: .9})); scene.add(cvMap);
const docNick = cDoc('« LA CITTÀ', 'CHE MUORE »', [['la ville', 'qui meurt'], ['érosion', 'pluie, ruisseaux, glissements'], ['≈ 2 500 ans', 'fondée par les Étrusques']], 'Civita di Bagnoregio, Latium');
const docPopCV = cDoc('HABITANTS', 'hier et aujourd\'hui', [['≈ 3 000', 'avant le séisme de 1695'], ['≈ 10', "aujourd'hui"], ['≈ 300 m', 'de pont piéton pour entrer']], 'seul accès au village');
const docTour = cDoc('VISITEURS', 'la ville qui meurt attire', [['+ 1 million', 'en 2019'], ['5 €', "l'entrée"], ['double menace', 'érosion et surtourisme']], 'sources : National Geographic, NPR');
ALL.push(CV, edgeHouse, ...rocks, ...dust, booth, cart, ...residents, ...etrus, ...tourCV, ...old95, cvMap, docNick, docPopCV, docTour);
function cvLook(){ look('day'); setSky('civita', 34, 150, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0xa09070); scene.fog = new THREE.Fog(0xe8e4dc, 220, 1200); bloom.strength = .06; scene.environment = null; }
