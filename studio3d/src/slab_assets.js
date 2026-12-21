// ===================== « ET C'EST VRAI » : Slab City (Californie), la ville sans loyer =====================
const SL = new THREE.Group(); scene.add(SL);
const SLS = noiseTex(256, 256, '#d8c39a', ['#cdb68a', '#e2cfa8', '#c9b080'], 4000, 3); SLS.wrapS = SLS.wrapT = THREE.RepeatWrapping; SLS.repeat.set(120, 120);
let sls = 13; const slr = () => (sls = (sls * 16807) % 2147483647) / 2147483647;
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), vstd(0xffffff, {map: SLS, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; SL.add(g);
  for (let i = 0; i < 16; i++){ const h = 40 + slr() * 60, w = 120 + slr() * 80; const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 6, 2), vstd(0xb89a78, {flatShading: true})); m.position.set(-700 + i * 90, h / 2 - 4, -500 - slr() * 200); SL.add(m); }
  for (let i = 0; i < 60; i++){ const b = new THREE.Mesh(new THREE.SphereGeometry(.6 + slr() * .8, 8, 6), vstd(0x7a8a4a)); b.scale.y = .6; b.position.set(-150 + slr() * 300, .3, -100 + slr() * 200); SL.add(b); } }
// les dalles de béton (grille de l'ancien camp)
const slabs = []; for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++){ const s = new THREE.Mesh(new THREE.BoxGeometry(8, .35, 6), vstd(0xb8b4ac, {roughness: .9})); s.position.set(-40 + i * 11, .17, -30 + j * 10); s.receiveShadow = true; SL.add(s); slabs.push(s); }
// camp militaire de 1942 (baraquements, mât) — groupe séparé
const SLCAMP = new THREE.Group(); scene.add(SLCAMP);
{ for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++){ const b = new THREE.Mesh(new THREE.BoxGeometry(7, 3.4, 5), vstd(0xd8cfa8)); b.position.set(-40 + i * 11, 1.9, -30 + j * 10); b.castShadow = true; SLCAMP.add(b); const r = new THREE.Mesh(roofGeo(7.4, 5.4, 1.6), vstd(0x6a6a58, {side: THREE.DoubleSide})); r.position.set(-40 + i * 11, 3.6, -30 + j * 10); r.rotation.y = Math.PI / 2; SLCAMP.add(r);
    for (const x of [-2, 0, 2]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1, .9), vstd(0x4a5a6a)); w.position.set(-40 + i * 11 + x, 2.2, -30 + j * 10 + 2.52); SLCAMP.add(w); } }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 10), vstd(0xdddddd)); mast.position.set(8, 5, 12); SLCAMP.add(mast);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), vstd(0xffffff, {map: canvasTex(240, 140, (c) => { for (let k = 0; k < 7; k++){ c.fillStyle = k % 2 ? '#fff' : '#b22234'; c.fillRect(0, k * 20, 240, 20); } c.fillStyle = '#3c3b6e'; c.fillRect(0, 0, 100, 80); }), side: THREE.DoubleSide})); fl.position.set(9.3, 9.2, 12); SLCAMP.add(fl);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.2), vstd(0xffffff, {map: canvasTex(600, 140, (c) => { c.fillStyle = '#3a4a2a'; c.fillRect(0, 0, 600, 140); c.fillStyle = '#f2e6b0'; c.font = '900 76px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('CAMP DUNLAP', 300, 100); })})); sg.position.set(0, 3, 16); SLCAMP.add(sg);
  for (const x of [-2.3, 2.3]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 3, .2), vstd(0x5a4a3a)); p.position.set(x, 1.5, 15.95); SLCAMP.add(p); } }
// camping-cars, caravanes, panneaux solaires (la ville d'aujourd'hui)
const SLNOW = new THREE.Group(); scene.add(SLNOW);
const RVC = [0xf2efe6, 0xe8d8b0, 0xd8e2ea, 0xf0d8c8, 0xc8d8c0];
function rv(x, z, ry, k){ const g = new THREE.Group(); g.position.set(x, .35, z); g.rotation.y = ry; SLNOW.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(6, 2.6, 2.4), vstd(RVC[k % 5])); b.position.y = 1.6; b.castShadow = true; g.add(b); const st = new THREE.Mesh(new THREE.BoxGeometry(6.02, .35, 2.42), vstd([0xc84a3a, 0x3a7ac0, 0x2e9a5a][k % 3])); st.position.y = 1.4; g.add(st);
  for (const xx of [-1.8, 1.6]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.45, .45, .3, 14), vstd(0x222222)); w.rotation.x = Math.PI / 2; w.position.set(xx, .45, 1.25); g.add(w); }
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8), vstd(0x6a8aa8)); win.position.set(1.2, 2.1, 1.21); g.add(win);
  const sp = new THREE.Mesh(new THREE.BoxGeometry(2.2, .08, 1.4), vstd(0x1f2a4a, {metalness: .4, roughness: .3})); sp.position.set(-1, 3.1, 0); sp.rotation.z = .25; g.add(sp);
  const awn = new THREE.Mesh(new THREE.BoxGeometry(3, .08, 2), vstd([0x2e86c1, 0xe67e22, 0x27ae60][k % 3])); awn.position.set(.5, 2.6, 2.2); g.add(awn); return g; }
{ let k = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++){ if ((i + j) % 3 === 1) continue; rv(-40 + i * 11 + (slr() - .5), -30 + j * 10 + (slr() - .5), (slr() - .5) * .6, k++); }
  for (let i = 0; i < 12; i++){ const p = new THREE.Mesh(new THREE.BoxGeometry(1.6, .06, 1), vstd(0x1f2a4a, {metalness: .4})); p.position.set(-35 + i * 7, 1, 22); p.rotation.x = -.5; SLNOW.add(p); const l = new THREE.Mesh(new THREE.BoxGeometry(.08, 1, .08), vstd(0x888888)); l.position.set(-35 + i * 7, .5, 22.2); SLNOW.add(l); }
  for (let i = 0; i < 8; i++){ const j = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .8, 12), vstd(0x6ab0e0, {transparent: true, opacity: .8})); j.position.set(6 + (i % 4) * .7, .75, 15 + Math.floor(i / 4) * .7); SLNOW.add(j); }
  const gen = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1, 1), vstd(0xd8302a)); gen.position.set(3, .85, 16); SLNOW.add(gen);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.3), vstd(0xffffff, {map: canvasTex(700, 170, (c) => { c.fillStyle = '#f2e6c8'; c.fillRect(0, 0, 700, 170); c.fillStyle = '#7a2a1a'; c.font = '900 84px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('SLAB CITY', 350, 95); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('the last free place', 350, 150); })})); sg.position.set(0, 3, 30); SLNOW.add(sg);
  for (const x of [-2.5, 2.5]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 3, .2), vstd(0x5a4a3a)); p.position.set(x, 1.5, 29.95); SLNOW.add(p); } }
// Salvation Mountain : colline peinte de couleurs vives
const salv = new THREE.Group(); salv.position.set(-80, 0, 40); scene.add(salv);
{ const tex = canvasTex(1024, 512, (c) => { const cols = ['#e63946', '#f1c40f', '#2e86c1', '#27ae60', '#f39c12', '#ffffff', '#8e44ad', '#ff6b9d']; for (let i = 0; i < 18; i++){ c.fillStyle = cols[i % cols.length]; c.fillRect(0, i * 29, 1024, 29); }
    for (let i = 0; i < 60; i++){ c.fillStyle = cols[(i * 3) % cols.length]; c.beginPath(); c.arc((i * 97) % 1024, (i * 53) % 512, 14 + (i % 5) * 6, 0, 7); c.fill(); }
    c.fillStyle = '#e63946'; c.beginPath(); const cx = 512, cy = 230; c.moveTo(cx, cy + 90); c.bezierCurveTo(cx - 170, cy - 20, cx - 90, cy - 130, cx, cy - 50); c.bezierCurveTo(cx + 90, cy - 130, cx + 170, cy - 20, cx, cy + 90); c.fill(); });
  const hill = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0xffffff, {map: tex, roughness: .7})); hill.scale.set(16, 12, 9); salv.add(hill);
  const cross = new THREE.Group(); cross.position.set(0, 12, 0); salv.add(cross); const v = new THREE.Mesh(new THREE.BoxGeometry(.5, 4, .5), vstd(0xffffff)); v.position.y = 2; cross.add(v); const h = new THREE.Mesh(new THREE.BoxGeometry(2.4, .5, .5), vstd(0xffffff)); h.position.y = 2.8; cross.add(h);
  for (let i = 0; i < 8; i++){ const tr = new THREE.Mesh(new THREE.TorusGeometry(.5, .2, 8, 16), vstd([0xe63946, 0xf1c40f, 0x2e86c1, 0x27ae60][i % 4])); tr.position.set(-12 + i * 3.4, .4, 8.5); tr.rotation.x = Math.PI / 2; salv.add(tr); } }
// grand thermomètre de l'été
const slThermo = new THREE.Group(); scene.add(slThermo);
{ const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.6), vstd(0xffffff, {map: canvasTex(300, 860, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 300, 860); c.fillStyle = '#ddd'; c.fillRect(130, 60, 40, 640); c.fillStyle = '#e63946'; c.fillRect(136, 90, 28, 610); c.beginPath(); c.arc(150, 740, 60, 0, 7); c.fill(); c.fillStyle = '#111'; c.font = '900 64px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('49 °C', 150, 840); })})); pl.position.y = 3.4; slThermo.add(pl);
  const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 2, .2), vstd(0x888888)); p.position.y = 1; slThermo.add(p); }
// figurines
function sFig(coat, hair, skin, o = {}){ const p = ancien({coat}); p.userData.skin = skin; const hm = vstd(hair);
  p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)){ c.material = hm; if (o.short && Math.abs(r - .16) < .001) c.visible = false; } });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.hat){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .42, 18), vstd(o.hat)); cr.position.y = 2.74; p.add(cr); const br = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .05, 22), vstd(o.hat)); br.position.y = 2.56; p.add(br); }
  if (o.helmet){ const h = new THREE.Mesh(new THREE.SphereGeometry(.5, 18, 10, 0, Math.PI * 2, 0, 1.5), vstd(o.helmet)); h.position.y = 2.32; p.add(h); }
  if (o.beard){ const b = new THREE.Mesh(new THREE.SphereGeometry(.3, 16, 10), vstd(o.beard)); b.scale.set(1.05, .55, .5); b.position.set(0, 1.74, .3); p.add(b); }
  if (o.brush){ const h = new THREE.Mesh(new THREE.BoxGeometry(.07, .9, .07), vstd(0x7a5434)); h.position.set(.55, 1.7, .4); h.rotation.z = -.6; p.add(h); const t = new THREE.Mesh(new THREE.BoxGeometry(.16, .2, .1), vstd(0xe63946)); t.position.set(.85, 2.1, .4); p.add(t); }
  return p; }
function sMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const marines = [sFig(0x5a6a3a, 0x3a2614, '#e8c3a0', {helmet: 0x4a5a32, short: true}), sFig(0x5a6a3a, 0x1a1410, '#c99a74', {helmet: 0x4a5a32, short: true}), sFig(0x5a6a3a, 0x6a4a2a, '#ecc8a8', {helmet: 0x4a5a32, short: true})];
const slabber = sFig(0x8a5a3a, 0x6a4a2a, '#e2b890', {hat: 0x6a5030, beard: 0x8a6a4a});
const slabber2 = sFig(0x2e86c1, 0xd9b060, '#f0d0b0', {cap: 0xe67e22});
const snowbirds = [sFig(0xe8a0b0, 0xe8e8e8, '#f0d0b0', {cap: 0xffffff}), sFig(0x3a7ac0, 0xd8d8d8, '#e8c3a0', {cap: 0x2a2a2a, short: true})];
const knight = sFig(0xf2f2f2, 0xe8e8e8, '#e8c3a0', {cap: 0x2a5a8a, beard: 0xe8e8e8, brush: true, short: true});
// documents
const sDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const slMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('CALIFORNIE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,170,.2)'; c.beginPath(); c.moveTo(0, 220); c.lineTo(160, 220); c.bezierCurveTo(200, 500, 260, 800, 330, 1160); c.lineTo(0, 1160); c.fill(); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('Pacifique', 110, 700);
  c.fillStyle = 'rgba(70,120,170,.35)'; c.beginPath(); c.ellipse(560, 820, 50, 90, .3, 0, 7); c.fill(); c.fillStyle = '#2a2018'; c.font = 'italic 30px "DejaVu Serif", serif'; c.fillText('mer de Salton', 520, 950);
  c.beginPath(); c.arc(330, 980, 12, 0, 7); c.fill(); c.font = '700 38px "DejaVu Serif", serif'; c.fillText('San Diego', 330, 1040); c.beginPath(); c.arc(300, 640, 12, 0, 7); c.fill(); c.fillText('Los Angeles', 300, 610);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(640, 830, 18, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Slab City', 660, 780); c.fillStyle = '#2a2018'; c.font = '700 44px "DejaVu Serif", serif'; c.fillText('désert', 600, 470); }), roughness: .9})); scene.add(slMap);
const docCamp = sDoc('15 OCT. 1942', 'Camp Dunlap', [['Marines', "camp d'entraînement"], ['désert', 'près de Niland'], ['après-guerre', 'le camp est démonté']], 'il ne reste que les dalles');
const docFree = sDoc('SLAB CITY', '« the last free place »', [['0 $', 'de loyer'], ['terrain', 'public, squatté'], ['pas de réseau', "ni eau courante ni électricité"]], 'panneaux solaires, générateurs');
const docPop = sDoc('LES HABITANTS', 'selon la saison', [['≈ 150', "l'été"], ['jusqu\'à 4 000', "l'hiver"], ['49 °C', "en plein été"]], 'les retraités arrivent en camping-car');
const docSalv = sDoc('SALVATION', 'MOUNTAIN', [['L. Knight', 'arrivé en 1984'], ['≈ 30 ans', 'de travail'], ['adobe', 'et peinture']], "à l'entrée de Slab City");
ALL.push(SL, SLCAMP, SLNOW, salv, slThermo, ...marines, slabber, slabber2, ...snowbirds, knight, slMap, docCamp, docFree, docPop, docSalv);
function slLook(){ look('day'); setSky('slab', 38, 200, 3.2, 1.2, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.8; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0xc8b080); scene.fog = new THREE.Fog(0xf0e2c8, 320, 1800); bloom.strength = .06; scene.environment = null; }
