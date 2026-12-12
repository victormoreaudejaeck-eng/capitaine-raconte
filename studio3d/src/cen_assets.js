// ===================== « ET C'EST VRAI » : Centralia, la ville qui brûle sous terre =====================
let cs = 41; const cr = () => (cs = (cs * 16807) % 2147483647) / 2147483647;
const CEN_GRASS = noiseTex(256, 256, '#8a9a5a', ['#7a8a4a', '#9aa86a', '#6e7e42', '#a8a878'], 4000, 4); CEN_GRASS.wrapS = CEN_GRASS.wrapT = THREE.RepeatWrapping; CEN_GRASS.repeat.set(40, 40);
const CEN_ASPH = noiseTex(256, 256, '#5e5e5c', ['#545452', '#686866', '#4c4c4a'], 3000, 3); CEN_ASPH.wrapS = CEN_ASPH.wrapT = THREE.RepeatWrapping; CEN_ASPH.repeat.set(2, 30);
const CEN_SIDING = (col) => canvasTex(128, 128, (c) => { c.fillStyle = col; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(0,0,0,.12)'; for (let y = 0; y < 128; y += 10) c.fillRect(0, y, 128, 2); });
const CG = new THREE.Group(); scene.add(CG);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), vstd(0xffffff, {map: CEN_GRASS})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; CG.add(g);
  // rues en damier (les maisons ont disparu, les rues restent)
  for (const x of [-30, 0, 30]){ const r = new THREE.Mesh(new THREE.PlaneGeometry(8, 260), vstd(0xffffff, {map: CEN_ASPH, roughness: .95})); r.rotation.x = -Math.PI / 2; r.position.set(x, .03, 0); r.receiveShadow = true; CG.add(r); }
  for (const z of [-60, -20, 20, 60]){ const r = new THREE.Mesh(new THREE.PlaneGeometry(120, 7), vstd(0x6a6a68, {roughness: .95})); r.rotation.x = -Math.PI / 2; r.position.set(0, .025, z); CG.add(r); }
  // allées qui mènent à des maisons disparues
  for (let i = 0; i < 26; i++){ const d = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 8), vstd(0x8a8a86)); d.rotation.x = -Math.PI / 2; const s = i % 2 ? 1 : -1; d.position.set([-30, 0, 30][i % 3] + s * 8, .028, -110 + i * 8.5); CG.add(d); }
  // arbres (bouleaux, buissons)
  for (let i = 0; i < 70; i++){ const x = (cr() - .5) * 300, z = (cr() - .5) * 300; if ([-30, 0, 30].some(rx => Math.abs(x - rx) < 9)) continue; const tr = new THREE.Group(); const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.25, .35, 4, 8), vstd(0xe8e4da)); trunk.position.y = 2; tr.add(trunk);
    const dead = cr() < .3; if (!dead){ const f = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 0), vstd([0x6a8a3a, 0x7a9a4a, 0x8a9a3a][i % 3], {flatShading: true})); f.position.y = 5; tr.add(f); } else { const b = new THREE.Mesh(new THREE.CylinderGeometry(.08, .12, 2.4, 6), vstd(0x8a8478)); b.position.set(.6, 4.2, 0); b.rotation.z = -.6; tr.add(b); }
    tr.position.set(x, 0, z); tr.traverse(o => { if (o.isMesh) o.castShadow = true; }); CG.add(tr); } }
// maisons en bois (américaines)
function chouse(x, z, ry, col, roof){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 7), vstd(0xffffff, {map: CEN_SIDING(col)})); b.position.y = 2.5; g.add(b); const rf = new THREE.Mesh(roofGeo(6.4, 7.4, 2.6), vstd(roof)); rf.position.y = 5; g.add(rf);
  for (const wx of [-1.5, 1.5]) for (const wy of [1.6, 3.6]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.2), vstd(0xdfe8ee, {roughness: .2})); w.position.set(wx, wy, 3.51); g.add(w); }
  const porch = new THREE.Mesh(new THREE.BoxGeometry(6.2, .25, 2), vstd(0xe8e0d0)); porch.position.set(0, .3, 4.4); g.add(porch); const door = new THREE.Mesh(new THREE.PlaneGeometry(1, 2), vstd(0x5a3a2a)); door.position.set(0, 1.4, 3.52); g.add(door);
  g.traverse(o => { if (o.isMesh){ o.castShadow = true; o.receiveShadow = true; } }); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; }
const cHouses = []; for (let i = 0; i < 12; i++) cHouses.push(chouse((i % 2 ? 1 : -1) * 9, -50 + Math.floor(i / 2) * 11, (i % 2 ? -1 : 1) * Math.PI / 2, ['#e8e0d0', '#c8d8e0', '#e0c8b0', '#d8e0c8'][i % 4], [0x3a3a40, 0x6a2a20, 0x2a3a5a][i % 3]));
const lastHouse = chouse(0, 0, 0, '#e8e0d0', 0x3a3a40);
// fumée qui sort du sol
const SMK = new THREE.MeshStandardMaterial({color: 0xf2f0ec, transparent: true, opacity: .32, roughness: 1, depthWrite: false});
function vents(n, spread){ const g = new THREE.Group(); for (let v = 0; v < n; v++){ const vx = (cr() - .5) * spread, vz = (cr() - .5) * spread; const crack = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .5), vstd(0x2a2420)); crack.rotation.set(-Math.PI / 2, 0, cr() * 3); crack.position.set(vx, .05, vz); g.add(crack);
    for (let i = 0; i < 7; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), SMK); s.userData = {vx, vz, k: i / 7, r: cr()}; g.add(s); } } scene.add(g); return g; }
function smokeAnim(g, t, h = 9, sz = 1.4){ g.children.forEach(s => { const u = s.userData; if (u.k === undefined) return; const a = (t * .22 + u.k) % 1; s.position.set(u.vx + Math.sin(u.r * 9 + a * 3) * .8 + a * 2, .4 + a * h, u.vz); s.scale.setScalar(sz * (.4 + a * 1.4)); }); }
const ventsBig = vents(14, 120), ventsNear = vents(4, 10);
// la route 61 fissurée, couverte de graffitis
const GRAF = canvasTex(512, 2048, (c) => { c.fillStyle = '#5e5e5c'; c.fillRect(0, 0, 512, 2048); const cols = ['#ff4fa3', '#3fd0ff', '#ffe14a', '#7dff6a', '#ff7a2a', '#b06aff', '#ffffff'];
  for (let i = 0; i < 60; i++){ c.save(); c.translate(40 + ((i * 97) % 430), 30 + i * 33); c.rotate(((i * 37) % 60 - 30) / 60); c.fillStyle = cols[i % 7]; c.font = `900 ${34 + (i * 13) % 50}px Inter, sans-serif`; c.fillText(['PEACE', 'LOVE', 'HI MOM', '★', 'RIP 61', '♥', 'WOW', 'HOT!', '2019', 'ROAD TRIP'][i % 10], 0, 0); c.restore(); }
  c.strokeStyle = '#1a1612'; c.lineWidth = 9; c.beginPath(); c.moveTo(250, 0); for (let y = 0; y < 2048; y += 60) c.lineTo(230 + Math.sin(y * .03) * 60, y); c.stroke(); });
const road61 = new THREE.Group(); scene.add(road61);
{ const r = new THREE.Mesh(new THREE.PlaneGeometry(9, 70), vstd(0xffffff, {map: GRAF, roughness: .9})); r.rotation.x = -Math.PI / 2; r.position.y = .06; r.receiveShadow = true; road61.add(r);
  const dirt = []; for (let i = 0; i < 9; i++){ const m = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0x7a5a3a, {flatShading: true})); m.scale.set(1.5, .7, 1.2); m.position.set((i % 3 - 1) * 3.2, 0, -28 + Math.floor(i / 3) * 3 + i * 2.2); road61.add(m); dirt.push(m); } road61.userData.dirt = dirt; }
function road61Dirt(k){ road61.userData.dirt.forEach((m, i) => { m.visible = k > 0; m.scale.set(1.5 * k, .7 * k, 1.2 * k); }); }
// le jardin de 1981 : le trou qui s'ouvre
const garden = new THREE.Group(); scene.add(garden);
{ const lawn = new THREE.Mesh(new THREE.CircleGeometry(9, 32), vstd(0x7a9a4a)); lawn.rotation.x = -Math.PI / 2; lawn.position.y = .06; garden.add(lawn);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshBasicMaterial({color: 0x0a0806})); hole.rotation.x = -Math.PI / 2; hole.position.y = .08; garden.add(hole); garden.userData.hole = hole;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, .18, 6, 24), vstd(0x6a4a2a)); rim.rotation.x = Math.PI / 2; rim.position.y = .1; garden.add(rim); garden.userData.rim = rim;
  const root = new THREE.Mesh(new THREE.CylinderGeometry(.06, .08, 2.2, 6), vstd(0x5a3a1a)); root.rotation.z = 1.2; root.position.set(-.6, .2, 0); garden.add(root);
  const fence = new THREE.Group(); for (let i = 0; i < 16; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.4, .1), vstd(0xf4f2ec)); p.position.set(-7.5 + i, .7, -6); fence.add(p); } const rail = new THREE.Mesh(new THREE.BoxGeometry(16, .15, .12), vstd(0xf4f2ec)); rail.position.set(0, 1.1, -6); fence.add(rail); garden.add(fence); }
const gardenSmoke = vents(1, 0);
// figurines
function cFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0'; if (o.skin){ p.userData.head.material[0].color.set(o.skin); p.userData.faceM.map = oldFace('calm', o.skin); }
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function cMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const resident = cFig(0x5a4a3a, 0xd8d8d8, {cap: 0x2a4a7a});
const todd = cFig(0xc83a2a, 0x5a3a1a, {kid: true}), cousin = cFig(0x2a5aa8, 0x3a2614, {kid: true, cap: 0xf2b705});
const family = [cFig(0x2f6a4a, 0x3a2614), cFig(0x8a3a5a, 0x8a5a2a), cFig(0xf2b705, 0x5a3a1a, {kid: true})];
const visitors = [cFig(0xd62828, 0x2a1d14, {cap: 0x1a1a1a}), cFig(0x2a5aa8, 0xa86a2a), cFig(0x7a5aa8, 0x1a1410)];
// valises
const suitcases = [0, 1, 2].map(i => { const s = new THREE.Mesh(new THREE.BoxGeometry(.7, .55, .25), vstd([0x7a4a2a, 0x2a3a5a, 0x6a2a20][i])); s.castShadow = true; scene.add(s); return s; });
// coupe du sous-sol : galeries de charbon en feu
const mineCut = new THREE.Group(); scene.add(mineCut);
{ const soil = new THREE.Mesh(new THREE.BoxGeometry(30, 10, 8), vstd(0x6a5040)); soil.position.y = -5; mineCut.add(soil); const top = new THREE.Mesh(new THREE.BoxGeometry(30, .4, 8), vstd(0x7a9a4a)); top.position.y = .2; mineCut.add(top);
  const seam = new THREE.Mesh(new THREE.BoxGeometry(30.1, 1.6, 8.1), vstd(0x1a1614)); seam.position.y = -5.5; mineCut.add(seam);
  const glows = []; for (let i = 0; i < 6; i++){ const t = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, .1), new THREE.MeshBasicMaterial({color: 0xff6a1a})); t.position.set(-12 + i * 4.8, -5.5, 4.06); mineCut.add(t); glows.push(t); }
  mineCut.userData.glows = glows; for (let i = 0; i < 3; i++){ const h = chouse(-8 + i * 8, 0, 0, '#e8e0d0', 0x3a3a40); h.scale.setScalar(.6); h.position.set(-8 + i * 8, .4, -1); mineCut.add(h); }
  const fl = new THREE.PointLight(0xff7a2a, 30, 20); fl.position.set(0, -5.5, 6); mineCut.add(fl); mineCut.userData.light = fl; }
function mineGlow(t){ mineCut.userData.glows.forEach((g, i) => g.material.color.setHSL(.06 + Math.sin(t * 3 + i) * .015, 1, .5 + Math.sin(t * 5 + i * 2) * .08)); mineCut.userData.light.intensity = 26 + Math.sin(t * 6) * 6; }
// panneau DANGER
const dangerSign = new THREE.Group(); scene.add(dangerSign);
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), vstd(0xffffff, {map: canvasTex(640, 440, (c) => { c.fillStyle = '#f4f0e0'; c.fillRect(0, 0, 640, 440); c.fillStyle = '#c8102e'; c.fillRect(0, 0, 640, 120); c.fillStyle = '#fff'; c.font = '900 92px Inter'; c.textAlign = 'center'; c.fillText('DANGER', 320, 95);
  c.fillStyle = '#1a1a1a'; c.font = '900 50px Inter'; c.fillText('FEU DE MINE', 320, 200); c.fillText('SOUTERRAIN', 320, 260); c.font = '700 34px Inter'; c.fillText('sol instable · gaz toxiques', 320, 330); c.fillText('(reconstitution)', 320, 395); })})); p.position.y = 2.6; dangerSign.add(p);
  for (const x of [-1.2, 1.2]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 2.6, .12), vstd(0x8a8a8a)); l.position.set(x, 1.3, -.05); dangerSign.add(l); } }
// documents papier
const docCard = (title, sub, rows, foot) => new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 340 + i * 200; c.fillStyle = '#7a2a1a'; c.font = '700 96px "DejaVu Serif", serif'; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9}));
const cMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('PENNSYLVANIE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.strokeStyle = '#2a2018'; c.lineWidth = 6; c.beginPath(); c.moveTo(90, 360); c.lineTo(730, 360); c.lineTo(760, 470); c.lineTo(700, 560); c.lineTo(740, 820); c.lineTo(90, 820); c.closePath(); c.stroke(); c.fillStyle = 'rgba(120,90,50,.12)'; c.fill();
  c.fillStyle = '#2a2018'; c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('Pittsburgh', 200, 700); c.fillText('Philadelphie', 620, 760); for (const [x, y] of [[200, 660], [660, 720]]){ c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(560, 560, 18, 0, 7); c.fill(); c.font = '700 44px "DejaVu Serif", serif'; c.fillText('Centralia', 560, 525); c.fillStyle = '#2a2018'; c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('région minière du charbon', 410, 960); }), roughness: .9})); scene.add(cMap);
const docBuy = docCard('1983', 'le Congrès américain', [['42 M$', 'pour racheter les maisons'], ['+ de 1 000', 'habitants partis'], ['≈ 500', 'bâtiments démolis']], 'Centralia, Pennsylvanie'); scene.add(docBuy);
const docZip = docCard('2002', 'la Poste américaine', [['17927', 'code postal supprimé'], ['1992', "l'État saisit les maisons"]], 'par expropriation'); scene.add(docZip);
const docCensus = docCard('RECENSEMENT', 'Centralia', [['≈ 1 000', 'habitants en 1980'], ['5', 'habitants en 2020']], 'le feu brûle toujours'); scene.add(docCensus);
ALL.push(CG, ...cHouses, lastHouse, ventsBig, ventsNear, gardenSmoke, road61, garden, resident, todd, cousin, ...family, ...visitors, ...suitcases, mineCut, dangerSign, cMap, docBuy, docZip, docCensus);
function cenLook(){ look('day'); setSky('centralia', 30, 200, 2.4, 1.2, .004); renderer.toneMappingExposure = .5; sunLight.intensity = 2.8; sunLight.color.set(0xfff0dc); hemi.intensity = 1.8; hemi.color.set(0xe4eeff); hemi.groundColor.set(0x6a7a4a); scene.fog = new THREE.Fog(0xdde4ea, 320, 1500); bloom.strength = .1; scene.environment = null; }
