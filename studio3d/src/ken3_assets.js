// ===================== « ET C'EST VRAI » : Kennecott (Alaska), la ville du cuivre abandonnée en 1938 =====================
const KN = new THREE.Group(); scene.add(KN);
const KGR = noiseTex(256, 256, '#7a8a5a', ['#6a7a4a', '#8a9a64', '#727e52'], 4000, 3); KGR.wrapS = KGR.wrapT = THREE.RepeatWrapping; KGR.repeat.set(80, 80);
{ let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const g = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), vstd(0xffffff, {map: KGR, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; KN.add(g);
  // le glacier (moraine grise + glace blanche) devant la ville
  const mor = new THREE.Mesh(new THREE.PlaneGeometry(500, 70), vstd(0x8a8680, {roughness: 1})); mor.rotation.x = -Math.PI / 2; mor.position.set(0, .05, 60); KN.add(mor);
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(500, 60), vstd(0xe8f0f6, {roughness: .4})); ice.rotation.x = -Math.PI / 2; ice.position.set(0, .06, 125); KN.add(ice);
  for (let i = 0; i < 40; i++){ const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), vstd(0x9a968e)); b.scale.set(2 + R() * 5, .6 + R() * 1.5, 2 + R() * 4); b.position.set(-200 + R() * 400, 0, 35 + R() * 50); KN.add(b); }
  // montagnes Wrangell enneigées
  for (let i = 0; i < 18; i++){ const h = 160 + R() * 140, w = 70 + R() * 50; const cg = new THREE.ConeGeometry(w, h, 7, 3); const pa = cg.attributes.position; const col = [];
    for (let k = 0; k < pa.count; k++){ const y = pa.getY(k); const c = y > h * .05 ? new THREE.Color(0xf4f6fa) : (Math.sin(k * 1.7) > .2 ? new THREE.Color(0x6a6a70) : new THREE.Color(0x8a8a90)); col.push(c.r, c.g, c.b); }
    cg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); cg.computeVertexNormals(); const m = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .9, flatShading: true})); m.position.set(-340 + i * 40 + R() * 20, h / 2 - 6, -170 - R() * 120); KN.add(m); }
  // pente boisée derrière la ville
  const sl = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), vstd(0x4e6a3e)); sl.scale.set(140, 50, 50); sl.position.set(0, -8, -80); KN.add(sl);
  for (let i = 0; i < 70; i++){ const x = -90 + R() * 180, z = -30 - R() * 25; if (Math.abs(x) < 40 && z > -42) continue; const t = new THREE.Mesh(new THREE.ConeGeometry(1.5, 6, 7), vstd(0x2e4a32)); t.position.set(x, 3, z); KN.add(t); }
  // voie ferrée
  const bal = new THREE.Mesh(new THREE.PlaneGeometry(600, 3), vstd(0x7a6a58)); bal.rotation.x = -Math.PI / 2; bal.position.set(0, .07, 18); KN.add(bal);
  for (const z of [17, 19]){ const r = new THREE.Mesh(new THREE.BoxGeometry(600, .2, .15), vstd(0x5a5a60, {metalness: .5})); r.position.set(0, .2, z); KN.add(r); } }
// bâtiments rouges à bordures blanches
const KRED = 0xa8322a, KWH = 0xf2ece0;
function kBuild(x, z, w, d, h, o = {}){ const g = new THREE.Group(); g.position.set(x, o.y || 0, z); g.rotation.y = o.ry || 0; KN.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(KRED)); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; g.add(b);
  const rf = new THREE.Mesh(roofGeo(w + .6, d + .6, o.rh || 2), vstd(0x5a5a5e, {side: THREE.DoubleSide})); rf.position.y = h; rf.rotation.y = Math.PI / 2; g.add(rf);
  const rows = Math.max(1, Math.floor(h / 2.6)), cols = Math.max(1, Math.floor(w / 2.2));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++){ const wx = -w / 2 + (c + .5) * (w / cols), wy = 1.4 + r * (h - 1) / rows; const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.4), vstd(KWH)); fr.position.set(wx, wy, d / 2 + .02); g.add(fr); const wn = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.1), vstd(o.broken ? 0x2a2a2a : 0x5a6a7a)); wn.position.set(wx, wy, d / 2 + .03); g.add(wn); }
  for (const s of [-1, 1]){ const tr = new THREE.Mesh(new THREE.BoxGeometry(.25, h, .1), vstd(KWH)); tr.position.set(s * (w / 2 - .1), h / 2, d / 2 + .05); g.add(tr); }
  return g; }
// l'usine de 14 étages, en gradins sur la pente
const kMill = new THREE.Group(); KN.add(kMill);
for (let i = 0; i < 6; i++){ const st = kBuild(6, -6 - i * 3.2, 12, 5, 6 + i * 4.6, {y: 0}); kMill.add(st); }
{ const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.3), vstd(0xffffff, {map: canvasTex(900, 130, (c) => { c.fillStyle = KWH ? '#f2ece0' : '#fff'; c.fillRect(0, 0, 900, 130); c.fillStyle = '#7a1a12'; c.font = '900 92px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('KENNECOTT', 450, 105); })})); sg.position.set(6, 5.2, -3.4); KN.add(sg); }
[[-14, 4, 8, 6, 5], [-24, 2, 7, 6, 4.5], [-34, 5, 9, 7, 6], [22, 4, 8, 6, 5], [32, 1, 10, 7, 7], [-20, -10, 7, 6, 5], [26, -9, 8, 6, 5.5], [-30, -14, 6, 5, 4], [40, -12, 7, 6, 4.5]]
  .forEach(([x, z, w, d, h]) => kBuild(x, z, w, d, h));
const kHosp = kBuild(-14, 4, 8, 6, 5); kHosp.visible = false;
// entrée de mine + câble aérien
const kMine = new THREE.Group(); scene.add(kMine);
{ const rock = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), vstd(0x6a6460, {flatShading: true})); rock.scale.set(9, 7, 6); rock.position.set(0, 2, -3); kMine.add(rock);
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3), vstd(0x1a1410)); hole.position.set(0, 1.5, 2.95); kMine.add(hole);
  for (const x of [-1.3, 1.3]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.3, 3.4, .3), vstd(0x7a5434)); p.position.set(x, 1.7, 3); kMine.add(p); } const lt = new THREE.Mesh(new THREE.BoxGeometry(3, .3, .3), vstd(0x7a5434)); lt.position.set(0, 3.4, 3); kMine.add(lt);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .7), vstd(0xffffff, {map: canvasTex(400, 90, (c) => { c.fillStyle = '#f2e6c8'; c.fillRect(0, 0, 400, 90); c.fillStyle = '#2a1a10'; c.font = '700 54px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('BONANZA', 200, 66); })})); sg.position.set(0, 4.1, 3.05); kMine.add(sg);
  for (let i = 0; i < 3; i++){ const cart = new THREE.Mesh(new THREE.BoxGeometry(1.2, .8, 1.6), vstd(0x5a5a60, {metalness: .4})); cart.position.set(-3 + i * 1.6, .6, 5.5); kMine.add(cart); const ore = new THREE.Mesh(new THREE.SphereGeometry(.55, 8, 6), vstd(0x3a9a7a)); ore.scale.y = .5; ore.position.set(-3 + i * 1.6, 1.05, 5.5); kMine.add(ore); } }
// le filon : rocher vert (malachite)
const kVein = new THREE.Group(); scene.add(kVein);
{ const r = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), vstd(0x6a6460, {flatShading: true})); r.scale.set(2.2, 1.4, 1.6); r.position.y = .9; kVein.add(r);
  for (let i = 0; i < 9; i++){ const v = new THREE.Mesh(new THREE.SphereGeometry(.28, 8, 6), vstd(0x2fb38a, {emissive: 0x0a4a3a, emissiveIntensity: .4, flatShading: true})); v.position.set(-1.2 + i * .3, .9 + Math.sin(i) * .4, 1.45); kVein.add(v); } }
// le train à vapeur
const kTrain = new THREE.Group(); scene.add(kTrain);
{ const gm = vstd(0x2a2a2e, {roughness: .5}); const boil = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 6, 18), gm); boil.rotation.z = Math.PI / 2; boil.position.set(1, 2.3, 0); kTrain.add(boil);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3, 3.4, 2.8), vstd(0x5a2a22)); cab.position.set(-3.2, 2.5, 0); kTrain.add(cab); const ch = new THREE.Mesh(new THREE.CylinderGeometry(.38, .5, 1.6, 12), gm); ch.position.set(3, 3.9, 0); kTrain.add(ch);
  for (const x of [-3, -.8, 1.4, 3.2]) for (const z of [-1, 1]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .25, 16), vstd(0xa8302a)); w.rotation.x = Math.PI / 2; w.position.set(x, .75, z); kTrain.add(w); }
  for (let k = 0; k < 2; k++){ const wag = new THREE.Mesh(new THREE.BoxGeometry(8, 2.2, 2.8), vstd(0x6a4a30)); wag.position.set(-10 - k * 9, 1.8, 0); kTrain.add(wag); }
  kTrain.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
const KSM = [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({color: 0xeeeeee, transparent: true, opacity: .5, depthWrite: false}));
const kPuffs = KSM.map((m, k) => { const s = new THREE.Mesh(new THREE.SphereGeometry(.6, 10, 8), m); s.userData.k = k; kTrain.add(s); return s; });
function kSmoke(t){ kPuffs.forEach(s => { const a = (t * .5 + s.userData.k / 4) % 1; s.position.set(3 - a * 3, 4.6 + a * 4, 0); s.scale.setScalar(.8 + a * 2.6); s.material.opacity = .55 * (1 - a); }); }
// figurines (style maquette)
function kFig3(coat, hair, skin, o = {}){ const p = ancien({coat}); p.userData.skin = skin; const hm = vstd(hair);
  p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)){ c.material = hm; if (Math.abs(r - .16) < .001) c.visible = false; } });
  if (o.hat){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .42, 18), vstd(o.hat)); cr.position.y = 2.74; p.add(cr); const br = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .05, 22), vstd(o.hat)); br.position.y = 2.56; p.add(br); }
  if (o.helmet){ const h = new THREE.Mesh(new THREE.SphereGeometry(.48, 18, 10, 0, Math.PI * 2, 0, 1.5), vstd(o.helmet)); h.position.y = 2.32; p.add(h); const l = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .1, 10), new THREE.MeshBasicMaterial({color: 0xfff2b0})); l.rotation.x = Math.PI / 2; l.position.set(0, 2.62, .44); p.add(l); }
  if (o.beard){ const b = new THREE.Mesh(new THREE.BoxGeometry(.5, .25, .1), vstd(o.beard)); b.position.set(0, 1.92, .5); p.add(b); }
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.pick){ const h = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.3, .08), vstd(0x7a5434)); h.position.set(.55, 1.4, .3); h.rotation.z = -.4; p.add(h); const hd = new THREE.Mesh(new THREE.BoxGeometry(.7, .1, .1), vstd(0x6a6a70)); hd.position.set(.82, 2.0, .3); hd.rotation.z = -.4; p.add(hd); }
  return p; }
function kMood3(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const kPros = [kFig3(0x7a5a3a, 0x3a2614, '#e8c3a0', {hat: 0x6a5030, beard: 0x3a2614, pick: true}), kFig3(0x4a5a6a, 0x8a6a3a, '#ecc8a8', {hat: 0x3a3a40, beard: 0x8a6a3a})];
const kMiners = [kFig3(0x3a4a5a, 0x1a1410, '#e8c3a0', {helmet: 0xd8b030, pick: true}), kFig3(0x5a4a3a, 0x3a2614, '#d9b08c', {helmet: 0xd8b030}), kFig3(0x4a3a3a, 0x6a4a2a, '#ecc8a8', {helmet: 0xd8b030, pick: true})];
const kTour = [kFig3(0xe86a3a, 0x1a1410, '#e8c3a0', {cap: 0x2a6aa8}), kFig3(0x2a8a8a, 0xd9b060, '#f0d0b0'), kFig3(0x7a4ab0, 0x3a2614, '#d9a880', {cap: 0xf2c020})];
const kRanger = kFig3(0x5a6a3a, 0x6a4a2a, '#e8c3a0', {hat: 0x8a6a3a});
// documents
const kDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const kMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('ALASKA', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,170,.18)'; c.beginPath(); c.moveTo(0, 820); c.bezierCurveTo(200, 760, 420, 900, 820, 780); c.lineTo(820, 1160); c.lineTo(0, 1160); c.fill(); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('golfe d\'Alaska', 420, 1000);
  c.fillStyle = 'rgba(200,200,210,.4)'; for (let i = 0; i < 6; i++){ c.beginPath(); c.moveTo(380 + i * 60, 470); c.lineTo(410 + i * 60, 400); c.lineTo(440 + i * 60, 470); c.fill(); }
  c.strokeStyle = '#6a6a6a'; c.lineWidth = 6; c.setLineDash([16, 8]); c.beginPath(); c.moveTo(560, 470); c.bezierCurveTo(500, 600, 330, 640, 250, 790); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(560, 470, 16, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Kennecott', 580, 380);
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(250, 790, 12, 0, 7); c.fill(); c.font = '700 40px "DejaVu Serif", serif'; c.fillText('Cordova', 210, 740); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('315 km de rails', 470, 640); c.fillText('montagnes Wrangell', 470, 520); }), roughness: .9})); scene.add(kMap);
const docFind = kDoc('4 JUILLET 1900', 'deux prospecteurs', [['C. Warner', 'et « Tarantula Jack » Smith'], ['le filon', 'Bonanza'], ['cuivre', 'très riche']], 'montagnes Wrangell, Alaska');
const docRail = kDoc('1911', 'le chemin de fer', [['315 km', 'jusqu\'au port de Cordova'], ['Copper River', '& Northwestern Railway'], ['production', 'à pleine vitesse']], 'le cuivre part par bateau');
const docBoom = kDoc('KENNECOTT', 'la ville du cuivre', [['14 étages', "l'usine de traitement"], ['≈ 113 km', 'de tunnels'], ['≈ 200 M$', 'de cuivre (1911-1938)']], 'hôpital, école, logements');
const docEnd = kDoc('10 NOV. 1938', 'le dernier train', [['le filon', "s'épuise"], ['la ville', 'est abandonnée'], ['1998', 'rachetée par le parc national']], 'Wrangell-Saint-Élie');
ALL.push(KN, kMine, kVein, kTrain, ...kPros, ...kMiners, ...kTour, kRanger, kMap, docFind, docRail, docBoom, docEnd);
function knLook(){ look('day'); setSky('kn', 28, 210, 2.2, 1.4, .004); renderer.toneMappingExposure = .58; sunLight.intensity = 2.6; sunLight.color.set(0xfff2e0); hemi.intensity = 2.4; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8a8a70); scene.fog = new THREE.Fog(0xdde6ee, 300, 1800); bloom.strength = .06; scene.environment = null; }
