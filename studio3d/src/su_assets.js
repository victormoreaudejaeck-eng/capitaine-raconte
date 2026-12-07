// ===================== « ET C'EST VRAI » : Supai (Arizona), le courrier à dos de mule =====================
const SU_ROCK_T = canvasTex(512, 512, (c) => { const cols = ['#b5553a', '#c86a45', '#a2462f', '#d8865a', '#9a3f2a', '#c27350', '#e0a070']; let y = 0; while (y < 512){ const h = 8 + Math.random() * 30; c.fillStyle = cols[Math.floor(Math.random() * cols.length)]; c.fillRect(0, y, 512, h); y += h; }
  for (let i = 0; i < 4000; i++){ c.fillStyle = `rgba(60,25,15,${Math.random() * .12})`; c.fillRect(Math.random() * 512, Math.random() * 512, 3, 2); } });
const suRockM = vstd(0xffffff, {map: SU_ROCK_T, roughness: .95, flatShading: true});
function suRockGeo(sx, sy, sz, seed = 1, k = .2){ const g = new THREE.IcosahedronGeometry(1, 4); const p = g.attributes.position; for (let i = 0; i < p.count; i++){ const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
  const n = Math.sin(x * 5.1 + seed) * Math.cos(y * 4.3 + seed * 2) * .5 + Math.sin(z * 7.7 + x * 3 + seed * 3) * .3 + Math.sin(y * 11 + z * 9 + seed) * .2; const s = 1 + n * k; p.setXYZ(i, x * s * sx, y * s * sy, z * s * sz); } g.computeVertexNormals(); return g; }
function suRock(sx, sy, sz, seed){ const m = new THREE.Mesh(suRockGeo(sx, sy, sz, seed), suRockM); m.castShadow = true; m.receiveShadow = true; return m; }
const SU_SAND = noiseTex(256, 256, '#c9a274', ['#b88f62', '#d6b488', '#a8805a', '#ceb08a'], 4000, 4);
function suTree(g, x, z, s = 1){ const tr = new THREE.Mesh(new THREE.CylinderGeometry(.25 * s, .35 * s, 3 * s, 8), vstd(0x6a4a2a)); tr.position.set(x, 1.5 * s, z); g.add(tr); for (let k = 0; k < 3; k++){ const f = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6 * s, 1), vstd([0x5f9a3a, 0x7ab04a, 0x4a8a34][k], {flatShading: true})); f.position.set(x + (k - 1) * .9 * s, (3.6 + (k % 2) * .8) * s, z + (k - 1) * .4 * s); f.castShadow = true; g.add(f); } }
function suHouse(w = 4, h = 3, col = 0xe4d2b0){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), vstd(col)); b.position.y = h / 2; b.castShadow = true; b.receiveShadow = true; g.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .25, 4.4), vstd(0x7a6a5a)); r.position.y = h + .12; g.add(r);
  const d = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.9), vstd(0x5a3a22)); d.position.set(-w / 4, .95, 2.01); g.add(d); const wi = new THREE.Mesh(new THREE.PlaneGeometry(.9, .8), vstd(0x2a3a4a)); wi.position.set(w / 4, 1.7, 2.01); g.add(wi); return g; }
const suSign = (lines, bg, w = 1024, h = 400, fg = '#fff') => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.textAlign = 'center'; lines.forEach(([t, sz, y, col]) => { c.font = `700 ${sz}px "DejaVu Serif", serif`; const k = Math.min(1, (w - 60) / c.measureText(t).width); c.font = `700 ${sz * k}px "DejaVu Serif", serif`; c.fillStyle = col || fg; c.fillText(t, w / 2, y); }); });
const suPlane = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), vstd(0xffffff, {map: tex, roughness: .8}));
// ---- canyon + village (origine) ----
const SUG = new THREE.Group(); scene.add(SUG);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(700, 700), vstd(0xffffff, {map: SU_SAND})); SU_SAND.wrapS = SU_SAND.wrapT = THREE.RepeatWrapping; SU_SAND.repeat.set(30, 30); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; SUG.add(gr);
  const creek = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 500), vstd(0x38c8c0, {roughness: .2, emissive: 0x0a4a48})); creek.rotation.x = -Math.PI / 2; creek.position.set(10, .04, 0); SUG.add(creek);
  for (let z = -240; z <= 240; z += 34) for (const s of [-1, 1]){ const r = suRock(16, 46, 22, z * .13 + s); r.position.set(s * (34 + Math.sin(z) * 4), 30, z); SUG.add(r); }
  for (let z = -120; z <= 120; z += 14) suTree(SUG, 14 + Math.sin(z) * 2, z, .9 + Math.cos(z) * .15);
  for (let z = -100; z <= 100; z += 22) suTree(SUG, 5 + Math.cos(z) * 1.5, z + 7, .8);
  [[-8, -14], [-14, -4], [-20, 8], [-9, 16], [-16, 24], [-24, -16], [-4, 30], [-18, 38]].forEach(([x, z], i) => { const h = suHouse(4 + (i % 3), 2.8 + (i % 2) * .6, [0xe4d2b0, 0xd8c09a, 0xeadcc2][i % 3]); h.position.set(x, 0, z); h.rotation.y = (i % 2 ? .2 : -.15); SUG.add(h); });
  const st = new THREE.Mesh(new THREE.PlaneGeometry(4, 300), vstd(0xd8bc90)); st.rotation.x = -Math.PI / 2; st.position.set(0, .02, 0); SUG.add(st); }
// bureau de poste du village
const suPO = new THREE.Group(); scene.add(suPO); { const b = new THREE.Mesh(new THREE.BoxGeometry(7, 3.6, 5), vstd(0xeadfc8)); b.position.y = 1.8; b.castShadow = true; suPO.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(7.6, .3, 5.6), vstd(0x6a5a4a)); r.position.y = 3.75; suPO.add(r);
  const s = suPlane(5.6, 1.3, suSign([['POST OFFICE', 120, 160, '#fff'], ['SUPAI, AZ 86435', 80, 300, '#ffd27a']], '#1f3d6a', 1024, 380)); s.position.set(0, 3.0, 2.52); suPO.add(s);
  const d = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.1), vstd(0x4a3020)); d.position.set(-1.8, 1.05, 2.51); suPO.add(d); const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.2), vstd(0x2a3a4a)); w.position.set(1.4, 1.6, 2.51); suPO.add(w);
  const fp = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 5.5, 8), vstd(0xdddddd)); fp.position.set(3.9, 2.75, 2.6); suPO.add(fp); const fl = suPlane(1.2, .7, canvasTex(120, 70, c => { for (let i = 0; i < 7; i++){ c.fillStyle = i % 2 ? '#fff' : '#b22234'; c.fillRect(0, i * 10, 120, 10); } c.fillStyle = '#3c3b6e'; c.fillRect(0, 0, 50, 40); })); fl.position.set(4.5, 5.1, 2.6); suPO.add(fl); }
// cascade turquoise (z -400)
const suFalls = new THREE.Group(); scene.add(suFalls); { const gr = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), vstd(0xffffff, {map: SU_SAND})); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; suFalls.add(gr);
  for (let i = -3; i <= 3; i++){ const r = suRock(12, 22, 8, i * 3.1); r.position.set(i * 16, 16, -14 - Math.abs(i) * 2); suFalls.add(r); }
  const fall = new THREE.Mesh(new THREE.PlaneGeometry(5, 26), vstd(0xbff4ee, {emissive: 0x3ac8c0, emissiveIntensity: .45, transparent: true, opacity: .95})); fall.position.set(0, 13, -5.6); suFalls.add(fall); suFalls.userData.fall = fall;
  const pool = new THREE.Mesh(new THREE.CircleGeometry(14, 40), vstd(0x2fd0c4, {roughness: .15, emissive: 0x0a6a64, emissiveIntensity: .5})); pool.rotation.x = -Math.PI / 2; pool.position.set(0, .05, 4); suFalls.add(pool);
  for (let i = 0; i < 9; i++){ const f = new THREE.Mesh(new THREE.SphereGeometry(.7, 10, 8), vstd(0xffffff, {transparent: true, opacity: .6})); f.position.set(-2 + (i % 3) * 2, .6, -4 + Math.floor(i / 3)); suFalls.add(f); }
  suTree(suFalls, -13, 6, 1.1); suTree(suFalls, 14, 8, 1.2); suTree(suFalls, 18, -2, .9); }
// sommet : fin de la route (z 900)
const suRim = new THREE.Group(); scene.add(suRim); { const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 140), vstd(0xd8c49a, {map: noiseTex(256, 256, '#d8c49a', ['#c9b388', '#e2d0aa', '#b8a07a'], 3000, 4)})); gr.rotation.x = -Math.PI / 2; gr.position.z = 70; gr.receiveShadow = true; suRim.add(gr);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(6, 120), vstd(0x4a4a4c)); road.rotation.x = -Math.PI / 2; road.position.set(0, .03, 66); suRim.add(road); const end = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), vstd(0x5a5654)); end.rotation.x = -Math.PI / 2; end.position.set(0, .03, 8); suRim.add(end);
  const low = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), vstd(0xb86a45)); low.rotation.x = -Math.PI / 2; low.position.set(0, -90, -150); suRim.add(low);
  for (let i = 0; i < 10; i++){ const r = suRock(22, 50, 18, i * 2.3); r.position.set(-110 + i * 25, -50, -40 - (i % 3) * 30); suRim.add(r); }
 }
const suEndSign = new THREE.Group(); scene.add(suEndSign); { const s = suPlane(4.2, 2.6, suSign([['FIN DE LA ROUTE', 92, 110, '#111'], ['HUALAPAI HILLTOP', 76, 220, '#7a2a1a'], ['SUPAI : 8 MILES', 84, 340, '#111'], ['(≈ 13 km de sentier)', 54, 430, '#444']], '#f2e6c8', 1024, 470)); s.position.y = 3.6; suEndSign.add(s); for (const x of [-1.8, 1.8]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.6, .14), vstd(0x6a4a2a)); p.position.set(x, 1.8, -.08); suEndSign.add(p); } }
// corniche du sentier (x 600)
const suLedge = new THREE.Group(); scene.add(suLedge); { const wall = suRock(10, 60, 120, 4.4); wall.position.set(8, 20, 0); suLedge.add(wall); const SL = Math.atan(.22); const path = new THREE.Mesh(new THREE.BoxGeometry(3.4, .6, 200), vstd(0xc8a070, {map: SU_SAND})); path.rotation.x = SL; path.position.set(0, -.3, 0); path.receiveShadow = true; suLedge.add(path);
  const drop = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), vstd(0xa85a3a)); drop.rotation.x = -Math.PI / 2; drop.position.set(-100, -70, 0); suLedge.add(drop); for (let i = 0; i < 6; i++){ const r = suRock(20, 40, 30, i * 1.7 + 2); r.position.set(-90 - (i % 2) * 30, -45, -150 + i * 60); suLedge.add(r); } }
const suLedgeY = z => -z * .22;
// ---- mules, cheval, figurines ----
function suMule(col = 0x7a5a42, packs = true){ const g = new THREE.Group(); const m = vstd(col);
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 2.5), m); body.position.y = 1.85; body.castShadow = true; g.add(body);
  for (const [x, z] of [[-.38, .95], [.38, .95], [-.38, -.95], [.38, -.95]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.26, 1.4, .26), m); l.geometry.translate(0, -.7, 0); l.position.set(x, 1.4, z); g.add(l); (g.userData.legs = g.userData.legs || []).push(l); }
  const neck = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.1, .6), m); neck.position.set(0, 2.55, 1.25); neck.rotation.x = .55; g.add(neck);
  const head = new THREE.Group(); head.position.set(0, 3.05, 1.7); g.add(head); const hb = new THREE.Mesh(new THREE.BoxGeometry(.52, .55, 1.05), m); hb.position.z = .25; head.add(hb); const snout = new THREE.Mesh(new THREE.BoxGeometry(.48, .42, .3), vstd(0x3a2a20)); snout.position.set(0, -.08, .8); head.add(snout);
  for (const s of [-1, 1]){ const ear = new THREE.Mesh(new THREE.BoxGeometry(.13, .62, .12), m); ear.position.set(s * .18, .52, .02); ear.rotation.z = s * -.25; head.add(ear); const ew = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), vstd(0xffffff)); ew.position.set(s * .27, .1, .42); head.add(ew); const ep = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), vstd(0x111111)); ep.position.set(s * .33, .1, .46); head.add(ep); }
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.12, .9, .12), vstd(0x2a1e18)); tail.position.set(0, 1.75, -1.3); tail.rotation.x = .3; g.add(tail);
  if (packs){ const pad = new THREE.Mesh(new THREE.BoxGeometry(1.2, .14, 1.4), vstd(0x8a2a22)); pad.position.y = 2.44; g.add(pad);
    for (const s of [-1, 1]){ const bag = new THREE.Mesh(new THREE.BoxGeometry(.5, .9, 1.1), vstd(0xd8cfb0)); bag.position.set(s * .82, 2.05, 0); bag.castShadow = true; g.add(bag); const tg = suPlane(.9, .45, suSign([['MAIL', 150, 140, '#1f3d6a']], '#efe6c8', 512, 200)); tg.position.set(s * 1.075, 2.15, 0); tg.rotation.y = s * Math.PI / 2; g.add(tg); }
    const top = new THREE.Mesh(new THREE.BoxGeometry(.8, .45, .9), vstd(0x9ac0d8)); top.position.y = 2.75; g.add(top); }
  g.userData.head = head; scene.add(g); return g; }
function muleWalk(mu, t, s = 1){ (mu.userData.legs || []).forEach((l, i) => l.rotation.x = Math.sin(t * 6 * s + (i % 2 ? Math.PI : 0) + (i > 1 ? .8 : 0)) * .4); mu.userData.head.rotation.x = Math.sin(t * 6 * s) * .06; }
const suMules = Array.from({length: 7}, (_, i) => suMule([0x7a5a42, 0x5a4232, 0x8a6a4a, 0x4a3a2e, 0x6a5040, 0x7a6450, 0x5e4636][i]));
const suHorse = suMule(0x3a2a22, false); { const sad = new THREE.Mesh(new THREE.BoxGeometry(1.0, .3, 1.0), vstd(0x6a3a1a)); sad.position.y = 2.5; suHorse.add(sad); }
const SU_SKIN = '#c08a62';
function suFig(coat, hair, hat = false){ const p = ancien({coat}); p.userData.head.material[0].color.set(SU_SKIN); p.userData.faceM.map = oldFace('calm', SU_SKIN); p.userData.skin = SU_SKIN;
  p.children.forEach(o => { if (o.material && o.material.color && o.material.color.getHex() === 0xd8d8d8){ o.material = vstd(hair); o.scale.multiplyScalar(1.24); o.position.y = 2.22 + (o.position.y - 2.17) * 1.24; o.position.z *= 1.24; } });
  if (hat){ const br = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .06, 24), vstd(0x8a6a42)); br.position.y = 2.72; p.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(.4, .46, .42, 20), vstd(0x8a6a42)); cr.position.y = 2.93; p.add(cr); }
  return p; }
function suMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const suWrangler = suFig(0x2a5a8a, 0x1a1410, true);
const suClerk = suFig(0x1f3d6a, 0x2a1d14);
const suLoc = [suFig(0xc8402a, 0x1a1410), suFig(0x2b8a3e, 0x2a1d14), suFig(0xf2b705, 0x1a1410), suFig(0x8a5a8a, 0x3a2614)];
const suDriver = suFig(0x6a6a6a, 0x3a2614);
// camion du courrier
const suTruck = new THREE.Group(); scene.add(suTruck); { const box = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.8, 4.4), vstd(0xf2f2ee)); box.position.set(0, 2.1, -.8); box.castShadow = true; suTruck.add(box); const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.2, 1.8), vstd(0xf2f2ee)); cab.position.set(0, 1.7, 2.3); suTruck.add(cab); const ws = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .9), vstd(0x2a3a4a)); ws.position.set(0, 2.2, 3.21); suTruck.add(ws);
  for (const s of [-1, 1]){ const t = suPlane(4.0, 1.4, suSign([['MAIL · SUPAI', 120, 180, '#1f3d6a'], ['contrat postal', 64, 300, '#b22234']], '#f2f2ee', 1024, 360)); t.position.set(s * 1.41, 2.2, -.8); t.rotation.y = s * Math.PI / 2; suTruck.add(t); }
  for (const z of [-2.2, 2.2]) for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 14), vstd(0x161616)); w.rotation.z = Math.PI / 2; w.position.set(s * 1.35, .5, z); suTruck.add(w); } }
// caisses : pain, fruits, viande congelée, lettres
const suCrateTex = (t, bg, fg = '#fff') => suSign([[t, 120, 230, fg]], bg, 768, 380);
const suCrates = [['PAIN', '#c88a3a'], ['FRUITS', '#d8462a'], ['CONGELÉ', '#3a7ab8']].map(([t, bg], i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, .9, 1.0), vstd(i === 2 ? 0x4a8ac8 : 0xc8a070)); b.position.y = .45; b.castShadow = true; g.add(b); const l = suPlane(1.2, .6, suCrateTex(t, bg)); l.position.set(0, .5, .51); g.add(l);
  if (i === 0) for (let k = 0; k < 4; k++){ const br = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .7, 4, 8), vstd(0xd89a4a)); br.rotation.z = Math.PI / 2; br.position.set(0, .98, -.3 + k * .2); g.add(br); }
  if (i === 1) for (let k = 0; k < 6; k++){ const f = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), vstd([0xd8282a, 0xf2a020, 0x8ac040][k % 3])); f.position.set(-.45 + (k % 3) * .45, .98, -.2 + Math.floor(k / 3) * .35); g.add(f); }
  if (i === 2) for (let k = 0; k < 5; k++){ const fr = new THREE.Mesh(new THREE.BoxGeometry(.25, .04, .25), vstd(0xeaf6ff)); fr.position.set(-.5 + k * .25, .91, (k % 2) * .2); g.add(fr); }
  scene.add(g); return g; });
const suLetters = new THREE.Group(); scene.add(suLetters); for (let k = 0; k < 6; k++){ const e = new THREE.Mesh(new THREE.BoxGeometry(.9, .05, .55), vstd(k % 2 ? 0xf4f0e6 : 0xe8dcc0)); e.position.set((k % 2) * .08, k * .06, (k % 3) * .04); e.rotation.y = k * .08; suLetters.add(e); } { const st = suPlane(.3, .22, canvasTex(60, 44, c => { c.fillStyle = '#b22234'; c.fillRect(0, 0, 60, 44); })); st.rotation.x = -Math.PI / 2; st.position.set(.3, .38, .1); suLetters.add(st); }
// intérieur bureau de poste (z 2200)
const suPOI = new THREE.Group(); scene.add(suPOI); { const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), vstd(0x9a7a5a)); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; suPOI.add(fl); const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), vstd(0xe8dcc4)); wall.position.set(0, 6, -4); suPOI.add(wall);
  const boxes = suPlane(8, 4, canvasTex(800, 400, c => { c.fillStyle = '#8a6a42'; c.fillRect(0, 0, 800, 400); for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++){ c.fillStyle = '#c8a96a'; c.fillRect(8 + x * 49.5, 8 + y * 49, 42, 40); c.fillStyle = '#3a2a1a'; c.fillRect(24 + x * 49.5, 28 + y * 49, 10, 6); } })); boxes.position.set(0, 3.6, -3.98); suPOI.add(boxes);
  const cnt = new THREE.Mesh(new THREE.BoxGeometry(8, 1.5, 1.2), vstd(0x6a4a2a)); cnt.position.set(0, .75, 0); cnt.castShadow = true; suPOI.add(cnt); const top = new THREE.Mesh(new THREE.BoxGeometry(8.2, .1, 1.4), vstd(0xb89a6a)); top.position.set(0, 1.55, 0); suPOI.add(top);
  const sg = suPlane(4.4, .9, suSign([['U.S. POST OFFICE · SUPAI', 90, 120, '#fff']], '#1f3d6a', 1024, 200)); sg.position.set(0, 6.6, -3.97); suPOI.add(sg); }
// hélicoptère
const suHeli = new THREE.Group(); scene.add(suHeli); { const b = new THREE.Mesh(new THREE.SphereGeometry(1.3, 20, 16), vstd(0x2a4a6a)); b.scale.set(1, .9, 1.4); suHeli.add(b); const gl = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), vstd(0x9ac0d8, {roughness: .1})); gl.position.set(0, .2, 1.0); gl.scale.set(1, .8, .8); suHeli.add(gl);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, 4), vstd(0x2a4a6a)); tail.position.set(0, .3, -3); suHeli.add(tail); const rot = new THREE.Mesh(new THREE.BoxGeometry(7, .06, .3), vstd(0x222222)); rot.position.y = 1.4; suHeli.add(rot); suHeli.userData.rot = rot; const sk = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, 3), vstd(0x333333)); for (const s of [-1, 1]){ const k = sk.clone(); k.position.set(s * .9, -1.3, 0); suHeli.add(k); } }
// papiers
const suMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 64px "DejaVu Serif", serif'; c.fillText('ARIZONA', 410, 120); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 170);
  c.strokeStyle = '#b5553a'; c.lineWidth = 34; c.lineCap = 'round'; c.beginPath(); c.moveTo(80, 520); c.bezierCurveTo(250, 420, 380, 640, 520, 520); c.bezierCurveTo(620, 430, 700, 520, 760, 470); c.stroke(); c.fillStyle = '#7a2a1a'; c.font = '700 36px "DejaVu Serif", serif'; c.fillText('GRAND CANYON', 420, 430);
  c.fillStyle = '#c0392b'; c.beginPath(); c.arc(300, 640, 16, 0, 7); c.fill(); c.fillStyle = '#2a2018'; c.font = '700 44px "DejaVu Serif", serif'; c.fillText('SUPAI', 300, 710);
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(520, 820, 12, 0, 7); c.fill(); c.font = '700 32px "DejaVu Serif", serif'; c.fillText('Hualapai Hilltop', 540, 875); c.setLineDash([16, 14]); c.strokeStyle = '#2a2018'; c.lineWidth = 6; c.beginPath(); c.moveTo(510, 812); c.quadraticCurveTo(420, 720, 312, 652); c.stroke(); c.setLineDash([]);
  c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('≈ 13 km de sentier', 470, 960); c.fillText('aucune route jusqu\'au village', 410, 1030); }), roughness: .9})); scene.add(suMap);
ALL.push(SUG, suPO, suFalls, suRim, suEndSign, suLedge, ...suMules, suHorse, suWrangler, suClerk, ...suLoc, suDriver, suTruck, ...suCrates, suLetters, suPOI, suHeli, suMap);
