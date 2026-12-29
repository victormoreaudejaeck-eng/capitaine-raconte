// ===================== « ET C'EST VRAI » : Kiruna, la ville qu'on déménage =====================
let ks7 = 31; const kr7 = () => (ks7 = (ks7 * 16807) % 2147483647) / 2147483647;
const KI = new THREE.Group(); scene.add(KI);
const KGR = noiseTex(256, 256, '#8a9a68', ['#7a8a58', '#9aaa78', '#a8a888', '#6a7a50'], 4000, 3); KGR.wrapS = KGR.wrapT = THREE.RepeatWrapping; KGR.repeat.set(50, 50);
const KROCK = noiseTex(256, 256, '#6a6a6a', ['#5a5a5a', '#7a7a7a', '#8a7a6a'], 3000, 3); KROCK.wrapS = KROCK.wrapT = THREE.RepeatWrapping; KROCK.repeat.set(6, 3);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), vstd(0xffffff, {map: KGR, roughness: 1})); g.rotation.x = -Math.PI / 2; KI.add(g);
  // la montagne de la mine (Kiirunavaara) + chevalement
  const mt = new THREE.Mesh(new THREE.ConeGeometry(70, 50, 7), vstd(0xffffff, {map: KROCK, flatShading: true})); mt.scale.set(2, 1, .7); mt.position.set(-60, 25, -160); KI.add(mt);
  const hf = new THREE.Group(); hf.position.set(-40, 0, -80); KI.add(hf); const tw = new THREE.Mesh(new THREE.BoxGeometry(6, 34, 6), vstd(0x8a3a2a)); tw.position.y = 17; hf.add(tw); const top = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 9), vstd(0x6a6a6a)); top.position.y = 36; hf.add(top);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(8, 2), vstd(0xffffff, {map: canvasTex(400, 100, (c) => { c.fillStyle = '#1a3a6a'; c.fillRect(0, 0, 400, 100); c.fillStyle = '#fff'; c.font = '900 72px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('LKAB', 200, 78); })})); sg.position.set(0, 36, 4.6); hf.add(sg);
  // vieille ville (proche de la mine) et nouvelle ville (à l'est)
  KI.userData.old = []; for (let i = 0; i < 16; i++){ const x = -20 + (i % 4) * 9 + kr7() * 2, z = -30 + Math.floor(i / 4) * 9; const w = 5 + kr7() * 2, h = 4 + kr7() * 3; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), vstd([0xc8a070, 0xd8c8a8, 0x8a3a2a, 0xe8d8b8][i % 4])); b.position.set(x, h / 2, z); KI.add(b); const rf = new THREE.Mesh(roofGeo(w, 5, 1.8), vstd(0x3a3a3a, {side: THREE.DoubleSide})); rf.position.set(x, h, z); KI.add(rf); KI.userData.old.push(b, rf); }
  for (let i = 0; i < 14; i++){ const x = 150 + (i % 4) * 11 + kr7() * 2, z = -16 + Math.floor(i / 4) * 11; const w = 6 + kr7() * 2, h = 6 + kr7() * 6; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 6), vstd([0xe8e8e8, 0xc8d8e8, 0xd8c8a8][i % 3])); b.position.set(x, h / 2, z); KI.add(b); }
  const road = new THREE.Mesh(new THREE.PlaneGeometry(200, 7), vstd(0x5a5a5a)); road.rotation.x = -Math.PI / 2; road.position.set(70, .03, 10); KI.add(road);
  for (let i = 0; i < 20; i++){ const tr = new THREE.Mesh(new THREE.ConeGeometry(1.6, 6, 7), vstd(0x2a4a2a)); tr.position.set(-80 + kr7() * 260, 3, 30 + kr7() * 60); KI.add(tr); } }
// fissures
const cracks = new THREE.Group(); scene.add(cracks); for (let i = 0; i < 6; i++){ const c = new THREE.Mesh(new THREE.PlaneGeometry(.25, 6 + kr7() * 6), vstd(0x1a1a1a)); c.rotation.set(-Math.PI / 2, 0, kr7() * Math.PI); c.position.set(-6 + i * 2.4, .05, kr7() * 4); cracks.add(c); }
// l'église de Kiruna (bois rouge sombre, grand toit) + clocher séparé
const kChurch = new THREE.Group(); scene.add(kChurch); { const wood = vstd(0x7a2a22); const b = new THREE.Mesh(new THREE.BoxGeometry(14, 6, 18), wood); b.position.y = 3; kChurch.add(b);
  const rf = new THREE.Mesh(roofGeo(16, 20, 11), vstd(0x6a2a22, {side: THREE.DoubleSide})); rf.position.y = 6; kChurch.add(rf);
  for (let i = 0; i < 3; i++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), vstd(0xf2e4b0)); w.position.set(7.01, 3, -5 + i * 5); w.rotation.y = Math.PI / 2; kChurch.add(w); }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.4), vstd(0x3a1a12)); door.position.set(0, 1.7, 9.01); kChurch.add(door); }
const kBelfry = new THREE.Group(); scene.add(kBelfry); { const t = new THREE.Mesh(new THREE.BoxGeometry(3, 9, 3), vstd(0x7a2a22)); t.position.y = 4.5; kBelfry.add(t); const s = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5, 4), vstd(0x3a3a3a)); s.position.y = 11.5; s.rotation.y = Math.PI / 4; kBelfry.add(s); }
// remorques motorisées
function kTrailer(len){ const g = new THREE.Group(); const d = new THREE.Mesh(new THREE.BoxGeometry(16, 1.2, len), vstd(0xe8a020)); d.position.y = 1.2; g.add(d); for (let i = 0; i < len / 2.2; i++) for (const x of [-6, -2, 2, 6]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .5, 12), vstd(0x111111)); w.rotation.z = Math.PI / 2; w.position.set(x, .5, -len / 2 + 1 + i * 2.2); g.add(w); } scene.add(g); return g; }
const trailerC = kTrailer(20);
// maison historique déplacée
const kHouse = new THREE.Group(); scene.add(kHouse); { const b = new THREE.Mesh(new THREE.BoxGeometry(7, 5, 6), vstd(0xd8a840)); b.position.y = 4.2; kHouse.add(b); const rf = new THREE.Mesh(roofGeo(7, 6, 2.2), vstd(0x3a3a3a, {side: THREE.DoubleSide})); rf.position.y = 6.7; kHouse.add(rf); const tr = new THREE.Mesh(new THREE.BoxGeometry(9, 1, 8), vstd(0xe8a020)); tr.position.y = 1.2; kHouse.add(tr); }
// nouvelle mairie « Kristallen »
const kHall = new THREE.Group(); scene.add(kHall); { const b = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 10, 24), vstd(0xb8c8d0, {roughness: .3, metalness: .3})); b.position.y = 5; kHall.add(b); for (let i = 0; i < 24; i++){ const s = new THREE.Mesh(new THREE.BoxGeometry(.25, 10, .25), vstd(0x6a7a8a)); const a = i / 24 * Math.PI * 2; s.position.set(Math.cos(a) * 9.05, 5, Math.sin(a) * 9.05); kHall.add(s); } const tp = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.2, .6, 24), vstd(0x4a5a6a)); tp.position.y = 10.3; kHall.add(tp); }
// train de minerai
const oreTrain = new THREE.Group(); scene.add(oreTrain); for (let i = 0; i < 6; i++){ const w = new THREE.Mesh(new THREE.BoxGeometry(3, 2.2, 6), vstd(0x5a3a2a)); w.position.set(0, 1.6, i * 6.6); oreTrain.add(w); const ore = new THREE.Mesh(new THREE.BoxGeometry(2.6, .6, 5.4), vstd(0x2a2a2a)); ore.position.set(0, 2.9, i * 6.6); oreTrain.add(ore); }
// figurines
const kLocals = [0x2a4a7a, 0x8a3a3a, 0x3a5a3a, 0x6a5a3a, 0x4a3a6a].map((c, i) => ancien({coat: c, beret: i % 2 === 0}));
const miner = ancien({coat: 0xe8a020, beret: true}); const mayorK = ancien({coat: 0x2a2a3a, beret: true});
// documents
const kDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 10 ? 64 : 88; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const kMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('SUÈDE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(90,130,80,.3)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(500, 200); c.lineTo(620, 300); c.lineTo(560, 520); c.lineTo(480, 760); c.lineTo(420, 980); c.lineTo(330, 1000); c.lineTo(300, 800); c.lineTo(360, 560); c.lineTo(420, 320); c.closePath(); c.fill(); c.stroke();
  c.setLineDash([12, 10]); c.strokeStyle = '#3a6a9a'; c.beginPath(); c.moveTo(100, 330); c.lineTo(720, 330); c.stroke(); c.setLineDash([]); c.fillStyle = '#3a6a9a'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('cercle polaire', 230, 370);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(520, 280, 14, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Kiruna', 640, 260); c.fillStyle = '#2a2018'; c.beginPath(); c.arc(400, 900, 10, 0, 7); c.fill(); c.font = '700 36px "DejaVu Serif", serif'; c.fillText('Stockholm', 250, 910); }), roughness: .9})); scene.add(kMap);
const docMove = kDoc('2004', 'LKAB prévient la commune', [['le sol', 'fragilisé par la mine'], ['le centre-ville', 'doit être déplacé'], ['vers l\'est', 'à quelques kilomètres']], 'mine de fer de Kiruna');
const docPeople = kDoc('À DÉPLACER', 'selon LKAB', [['≈ 6 000', 'habitants'], ['≈ 3 000', 'logements'], ['23', 'bâtiments historiques']], 'nouvelle mairie : Kristallen');
const docChurch = kDoc('L\'ÉGLISE', 'août 2025', [['672 tonnes', 'en bois'], ['5 km', 'vers l\'est'], ['0,5 km/h', 'deux jours de route']], 'sources : LKAB, Dezeen, Euronews');
ALL.push(KI, cracks, kChurch, kBelfry, trailerC, kHouse, kHall, oreTrain, ...kLocals, miner, mayorK, kMap, docMove, docPeople, docChurch);
function kiLook(){ look('day'); setSky('kiruna', 28, 150, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.5; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8a9a70); scene.fog = new THREE.Fog(0xe4e8ec, 240, 1300); bloom.strength = .06; scene.environment = null; }
