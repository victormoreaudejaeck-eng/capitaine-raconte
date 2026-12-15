// ===================== « ET C'EST VRAI » : Gibraltar, la route qui traverse la piste =====================
let gbs = 57; const gbr = () => (gbs = (gbs * 16807) % 2147483647) / 2147483647;
const GB_ASPH = noiseTex(256, 256, '#55585c', ['#4a4d52', '#606368', '#585b60'], 3000, 2); GB_ASPH.wrapS = GB_ASPH.wrapT = THREE.RepeatWrapping; GB_ASPH.repeat.set(40, 4);
const GB_ROAD = noiseTex(256, 256, '#4c4f54', ['#45484c', '#55585c'], 2500, 2); GB_ROAD.wrapS = GB_ROAD.wrapT = THREE.RepeatWrapping; GB_ROAD.repeat.set(2, 40);
const GB_LAND = noiseTex(256, 256, '#c9bfa6', ['#bdb398', '#d4cab0', '#b8ae94'], 3000, 4); GB_LAND.wrapS = GB_LAND.wrapT = THREE.RepeatWrapping; GB_LAND.repeat.set(30, 30);
const GB_ROCK = noiseTex(256, 256, '#cfc8b8', ['#bdb6a6', '#ddd6c6', '#a8a292', '#7f8f5a', '#6f804c'], 4200, 7); GB_ROCK.wrapS = GB_ROCK.wrapT = THREE.RepeatWrapping; GB_ROCK.repeat.set(6, 6);
const GB = new THREE.Group(); scene.add(GB);
const RW_Y = .62, RD_X = 80;
{ const land = new THREE.Mesh(new THREE.BoxGeometry(560, 1, 520), vstd(0xffffff, {map: GB_LAND})); land.position.set(130, 0, 60); land.receiveShadow = true; GB.add(land);
  const south = new THREE.Mesh(new THREE.BoxGeometry(560, 1, 300), vstd(0xffffff, {map: GB_LAND})); south.position.set(130, 0, -350); GB.add(south);
  // la piste (09/27), dont un tiers avance dans la baie
  const pier = new THREE.Mesh(new THREE.BoxGeometry(330, 1.6, 52), vstd(0xb8b0a0)); pier.position.set(-315, -.3, 0); pier.receiveShadow = true; GB.add(pier);
  const rw = new THREE.Mesh(new THREE.PlaneGeometry(800, 40), vstd(0xffffff, {map: GB_ASPH, roughness: .95})); rw.rotation.x = -Math.PI / 2; rw.position.set(-80, RW_Y, 0); rw.receiveShadow = true; GB.add(rw);
  for (let x = -470; x < 300; x += 22){ if (x > RD_X - 14 && x < RD_X + 14) continue; const d = new THREE.Mesh(new THREE.PlaneGeometry(11, .9), vstd(0xf4f4f0)); d.rotation.x = -Math.PI / 2; d.position.set(x, RW_Y + .02, 0); GB.add(d); }
  for (const s of [-1, 1]){ const e = new THREE.Mesh(new THREE.PlaneGeometry(800, .6), vstd(0xf4f4f0)); e.rotation.x = -Math.PI / 2; e.position.set(-80, RW_Y + .02, s * 18.6); GB.add(e); }
  for (const [x0, dir] of [[-462, 1], [300, -1]]){ for (let k = 0; k < 8; k++){ const b = new THREE.Mesh(new THREE.PlaneGeometry(16, 1.6), vstd(0xf4f4f0)); b.rotation.x = -Math.PI / 2; b.position.set(x0 + dir * 10, RW_Y + .02, -14 + k * 4); GB.add(b); } }
  const num = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), vstd(0xffffff, {transparent: true, map: canvasTex(280, 200, (c) => { c.clearRect(0, 0, 280, 200); c.fillStyle = '#f4f4f0'; c.font = '900 150px Inter'; c.textAlign = 'center'; c.fillText('09', 140, 160); })})); num.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); num.position.set(-420, RW_Y + .03, 0); GB.add(num);
  // l'avenue Winston Churchill (nord-sud) qui coupe la piste
  const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 640), vstd(0xffffff, {map: GB_ROAD})); road.rotation.x = -Math.PI / 2; road.position.set(RD_X, RW_Y + .04, 40); GB.add(road);
  for (let z = -260; z < 360; z += 12){ if (Math.abs(z) < 22) continue; const d = new THREE.Mesh(new THREE.PlaneGeometry(.5, 5), vstd(0xf4f4f0)); d.rotation.x = -Math.PI / 2; d.position.set(RD_X, RW_Y + .06, z); GB.add(d); }
  for (const s of [-1, 1]){ const st = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.4), vstd(0xf4f4f0)); st.rotation.x = -Math.PI / 2; st.position.set(RD_X, RW_Y + .06, s * 23); GB.add(st);
    for (let k = 0; k < 6; k++){ const zb = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.6), vstd(0xf4f4f0)); zb.rotation.x = -Math.PI / 2; zb.position.set(RD_X - 9.6 - (k % 2) * 0, RW_Y + .06, s * (21 - k * 0)); }
    const sw = new THREE.Mesh(new THREE.BoxGeometry(5, .3, 640), vstd(0xd8d0c0)); sw.position.set(RD_X + s * 9.5, RW_Y + .1, 40); GB.add(sw); }
  // le Rocher
  const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), vstd(0xffffff, {map: GB_ROCK, flatShading: true, roughness: 1})); rock.scale.set(150, 230, 260); rock.position.set(70, -40, -470); rock.castShadow = true; GB.add(rock);
  const rock2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), vstd(0xffffff, {map: GB_ROCK, flatShading: true, roughness: 1})); rock2.scale.set(110, 170, 160); rock2.position.set(20, -30, -330); GB.add(rock2);
  // la ville au pied du Rocher
  const pal = [0xf2ead8, 0xe8d6b0, 0xf4f0e6, 0xd8b890, 0xe6c8a8, 0xf0e2c8, 0xc8d8e0];
  for (let i = 0; i < 46; i++){ const w = 10 + gbr() * 14, h = 8 + gbr() * 22, d = 10 + gbr() * 12; const x = -120 + gbr() * 320, z = -70 - gbr() * 150; if (Math.abs(x - RD_X) < 14) continue; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(pal[i % pal.length])); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; GB.add(b);
    const rf = new THREE.Mesh(new THREE.BoxGeometry(w + .6, .8, d + .6), vstd(i % 3 ? 0xb8573a : 0xe8e4dc)); rf.position.set(x, h + .4, z); GB.add(rf);
    for (let k = 0; k < Math.floor(h / 4); k++){ const wn = new THREE.Mesh(new THREE.PlaneGeometry(w * .7, 1.1), vstd(0x3a5a7a)); wn.position.set(x, 3 + k * 4, z + d / 2 + .05); GB.add(wn); } }
  // côté espagnol, au nord
  for (let i = 0; i < 30; i++){ const w = 12 + gbr() * 12, h = 7 + gbr() * 14; const x = -140 + gbr() * 400, z = 300 + gbr() * 120; if (Math.abs(x - RD_X) < 16) continue; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 12), vstd(pal[(i + 3) % pal.length])); b.position.set(x, h / 2, z); GB.add(b); }
  const front = new THREE.Mesh(new THREE.BoxGeometry(26, 6, 5), vstd(0xe8e4dc)); front.position.set(RD_X, 3, 262); GB.add(front);
  const fs = new THREE.Mesh(new THREE.PlaneGeometry(14, 3), vstd(0xffffff, {map: canvasTex(560, 120, (c) => { c.fillStyle = '#1e3a6a'; c.fillRect(0, 0, 560, 120); c.fillStyle = '#fff'; c.font = '700 64px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('FRONTIÈRE', 280, 84); })})); fs.position.set(RD_X, 7.6, 264.6); GB.add(fs);
  GB.traverse(o => { if (o.isMesh && o !== land) o.castShadow = o.castShadow || false; }); }
// feux et barrières de chaque côté de la piste
function gbGate(s){ const g = new THREE.Group(); g.position.set(RD_X + 9.5, RW_Y, s * 27); g.rotation.y = s > 0 ? 0 : Math.PI; scene.add(g);
  const post = new THREE.Mesh(new THREE.BoxGeometry(.9, 2.2, .9), vstd(0xe8e4dc)); post.position.y = 1.1; g.add(post);
  const arm = new THREE.Group(); arm.position.set(0, 1.9, 0); g.add(arm); const bar = new THREE.Mesh(new THREE.BoxGeometry(17, .45, .3), vstd(0xffffff, {map: canvasTex(512, 16, (c) => { for (let i = 0; i < 16; i++){ c.fillStyle = i % 2 ? '#fff' : '#d81e1e'; c.fillRect(i * 32, 0, 32, 16); } })})); bar.position.x = -8.5; arm.add(bar);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, 6.4, 8), vstd(0x3a3a3a)); pole.position.set(1.6, 3.2, 0); g.add(pole);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.8, .8), vstd(0x1a1a1a)); box.position.set(1.6, 6.6, .2); g.add(box);
  const red = new THREE.Mesh(new THREE.CircleGeometry(.4, 20), new THREE.MeshBasicMaterial({color: 0xff2020, toneMapped: false})); red.position.set(1.6, 7.4, .62); g.add(red);
  const grn = new THREE.Mesh(new THREE.CircleGeometry(.4, 20), new THREE.MeshBasicMaterial({color: 0x20ff60, toneMapped: false})); grn.position.set(1.6, 5.8, .62); g.add(grn);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.2), vstd(0xffffff, {map: canvasTex(460, 220, (c) => { c.fillStyle = '#d81e1e'; c.fillRect(0, 0, 460, 220); c.fillStyle = '#fff'; c.fillRect(10, 10, 440, 200); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 64px Inter'; c.fillText('STOP', 230, 90); c.font = '700 40px Inter'; c.fillText('quand le feu', 230, 145); c.fillText('est rouge', 230, 190); })})); sign.position.set(4.4, 3.4, 0); g.add(sign);
  const sp = new THREE.Mesh(new THREE.BoxGeometry(.2, 2.4, .2), vstd(0x3a3a3a)); sp.position.set(4.4, 1.2, -.1); g.add(sp);
  g.userData = {arm, red, grn}; return g; }
const gateN = gbGate(1), gateS = gbGate(-1);
function gates(down, k = 1){ for (const g of [gateN, gateS]){ g.userData.arm.rotation.z = down ? 0 : -1.35 * k; g.userData.red.visible = down; g.userData.grn.visible = !down; } }
// voitures
const gbCars = [0xc8202a, 0x2a5aa8, 0xf2f2f2, 0x2a2a30, 0xe8b020, 0x5a8a6a, 0xa8a8b0, 0x7a2a6a].map((col) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.5, 8.4), vstd(col, {roughness: .4})); b.position.y = 1.2; b.castShadow = true; g.add(b); const cab = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.3, 4.4), vstd(0x9ec4dc, {roughness: .2})); cab.position.set(0, 2.5, -.4); g.add(cab);
  for (const x of [-2, 2]) for (const z of [-2.8, 2.8]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .5, 14), vstd(0x1a1a1a)); w.rotation.z = Math.PI / 2; w.position.set(x, .75, z); g.add(w); }
  scene.add(g); return g; });
// figurines (style maquette)
function gFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0';
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.helmet){ const h = new THREE.Mesh(new THREE.SphereGeometry(.46, 16, 10, 0, Math.PI * 2, 0, 1.4), vstd(o.helmet)); h.position.y = 2.36; p.add(h); const b = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .05, 18), vstd(o.helmet)); b.position.y = 2.42; p.add(b); }
  if (o.stache){ const s = new THREE.Mesh(new THREE.BoxGeometry(.42, .08, .06), vstd(0x6a6a6a)); s.position.set(0, 2.08, .52); p.add(s); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function gMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const walkers = [gFig(0xc8202a, 0x3a2614), gFig(0x2a5aa8, 0x8a5a2a, {skin: '#c89870'}), gFig(0xe8b020, 0x1a1410), gFig(0x5a8a6a, 0x6a6a6a, {stache: true}), gFig(0xe86a9a, 0x3a2614, {kid: true}), gFig(0x2a2a30, 0xd9b060), gFig(0xf2f2f2, 0x1a1410, {skin: '#a87850'}), gFig(0x7a4a2a, 0x8a8a8a, {cap: 0x1e3a6a})];
const drivers = [gFig(0x2a4a6a, 0x3a2614), gFig(0xc8202a, 0x1a1410, {skin: '#c89870'})];
const sappers = [gFig(0x5a6a3a, 0x3a2614, {helmet: 0x4a5a2a}), gFig(0x5a6a3a, 0x8a5a2a, {helmet: 0x4a5a2a, stache: true}), gFig(0x6a6a3a, 0x1a1410, {helmet: 0x4a5a2a})];
const cyclist = gFig(0x1e8a8a, 0x3a2614, {cap: 0xe8b020});
const bike = new THREE.Group(); scene.add(bike);
{ for (const z of [-1.1, 1.1]){ const w = new THREE.Mesh(new THREE.TorusGeometry(.62, .07, 8, 24), vstd(0x1a1a1a)); w.rotation.y = Math.PI / 2; w.position.set(0, .66, z); bike.add(w); }
  const fr = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, 2.2), vstd(0xc8202a)); fr.position.set(0, 1.2, 0); bike.add(fr); const hb = new THREE.Mesh(new THREE.BoxGeometry(1.0, .08, .08), vstd(0x3a3a3a)); hb.position.set(0, 1.7, 1.0); bike.add(hb); const st = new THREE.Mesh(new THREE.BoxGeometry(.08, .9, .08), vstd(0x3a3a3a)); st.position.set(0, 1.3, .95); bike.add(st); }
// l'avion de ligne (générique, sans marque)
const jet = new THREE.Group(); scene.add(jet);
{ const wm = vstd(0xf4f4f6, {roughness: .35}), bm = vstd(0x1e3a8a); const f = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 40, 20), wm); f.rotation.x = Math.PI / 2; jet.add(f);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(2.4, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), wm); nose.rotation.x = Math.PI / 2; nose.position.z = 20; nose.scale.set(1, 1, 1.6); jet.add(nose);
  const tc = new THREE.Mesh(new THREE.ConeGeometry(2.4, 8, 20), wm); tc.rotation.x = -Math.PI / 2; tc.position.z = -24; jet.add(tc);
  const win = new THREE.Mesh(new THREE.BoxGeometry(4.9, .5, 30), vstd(0x2a3a4a)); win.position.set(0, .9, 1); jet.add(win);
  const ck = new THREE.Mesh(new THREE.BoxGeometry(3.2, .9, 1.2), vstd(0x1a2a3a)); ck.position.set(0, 1.2, 22.6); jet.add(ck);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(36, .5, 6), wm); wing.position.set(0, -.8, 0); jet.add(wing);
  for (const x of [-7.5, 7.5]){ const e = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 4.5, 16), vstd(0xb8bcc4)); e.rotation.x = Math.PI / 2; e.position.set(x, -2.4, 1.6); jet.add(e); }
  const fin = new THREE.Mesh(new THREE.BoxGeometry(.5, 8, 6), bm); fin.position.set(0, 5, -22); jet.add(fin); const st = new THREE.Mesh(new THREE.BoxGeometry(14, .4, 4), wm); st.position.set(0, .6, -23); jet.add(st);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.86, .35, 38), bm); stripe.position.set(0, -.4, 0); jet.add(stripe);
  for (const [x, z] of [[-3, -1], [3, -1], [0, 15]]){ const g = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .5, 12), vstd(0x1a1a1a)); g.rotation.z = Math.PI / 2; g.position.set(x, -3.6, z); jet.add(g); const l = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.4, .25), vstd(0x888888)); l.position.set(x, -2.8, z); jet.add(l); }
  jet.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
// chantier de guerre : entrée de galerie dans le Rocher, camion-benne, tas de roche
const ww2 = new THREE.Group(); scene.add(ww2);
{ const face = new THREE.Mesh(new THREE.BoxGeometry(40, 26, 8), vstd(0xffffff, {map: GB_ROCK, flatShading: true})); face.position.set(0, 13, -6); ww2.add(face);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(4.2, 24, 0, Math.PI), new THREE.MeshBasicMaterial({color: 0x120e0a})); hole.position.set(0, 0, -1.95); ww2.add(hole); const hb = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4), new THREE.MeshBasicMaterial({color: 0x120e0a})); hb.position.set(0, 0, -1.96); ww2.add(hb);
  hole.position.y = 4; hb.position.y = 2;
  for (const x of [-4.4, 4.4]){ const b = new THREE.Mesh(new THREE.BoxGeometry(.5, 6.4, .5), vstd(0x6a4a2a)); b.position.set(x, 3.2, -1.7); ww2.add(b); } const lt = new THREE.Mesh(new THREE.BoxGeometry(9.4, .5, .5), vstd(0x6a4a2a)); lt.position.set(0, 6.4, -1.7); ww2.add(lt);
  const rails = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 20), vstd(0x6a5a4a)); rails.rotation.x = -Math.PI / 2; rails.position.set(0, .05, 8); ww2.add(rails);
  for (let i = 0; i < 18; i++){ const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + gbr() * .9), vstd(0xbdb6a6, {flatShading: true})); r.position.set(8 + gbr() * 5, .4 + gbr() * .8, 4 + gbr() * 5); ww2.add(r); } }
const truck = new THREE.Group(); scene.add(truck);
{ const om = vstd(0x5a6a3a); const cab = new THREE.Mesh(new THREE.BoxGeometry(3.6, 3, 3.2), om); cab.position.set(0, 2.4, 4.2); truck.add(cab); const ws = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.2), vstd(0x9ec4dc)); ws.position.set(0, 3.2, 5.82); truck.add(ws);
  const chas = new THREE.Mesh(new THREE.BoxGeometry(3.4, .6, 10), vstd(0x2a2a2a)); chas.position.y = 1.0; truck.add(chas);
  const bed = new THREE.Group(); bed.position.set(0, 1.4, -4.4); truck.add(bed); const bm = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2, 6), om); bm.position.set(0, 1, 3); bed.add(bm);
  for (let i = 0; i < 8; i++){ const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.5 + gbr() * .4), vstd(0xbdb6a6, {flatShading: true})); r.position.set(-1 + gbr() * 2, 2.2, 1 + gbr() * 4); bed.add(r); }
  for (const z of [3.6, -1.8, -3.6]) for (const x of [-1.8, 1.8]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .6, 14), vstd(0x1a1a1a)); w.rotation.z = Math.PI / 2; w.position.set(x, .8, z); truck.add(w); }
  truck.userData.bed = bed; truck.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
const dumpRocks = Array.from({length: 10}, () => { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.5 + gbr() * .5), vstd(0xbdb6a6, {flatShading: true})); scene.add(r); return r; });
// le tunnel de 2023 (entrée)
const portal = new THREE.Group(); scene.add(portal);
{ const ramp = new THREE.Mesh(new THREE.PlaneGeometry(14, 60), vstd(0xffffff, {map: GB_ROAD})); ramp.rotation.x = -Math.PI / 2 + .08; ramp.position.set(0, -2.2, -30); portal.add(ramp);
  const wallL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 6, 60), vstd(0xd8d4cc)); wallL.position.set(-7.6, -1, -30); portal.add(wallL); const wallR = wallL.clone(); wallR.position.x = 7.6; portal.add(wallR);
  const top = new THREE.Mesh(new THREE.BoxGeometry(18, 3.2, 3), vstd(0xe2ded6)); top.position.set(0, 4.6, -52); portal.add(top);
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(14, 7.2), new THREE.MeshBasicMaterial({color: 0x0c0c10})); hole.position.set(0, -.6, -53.4); portal.add(hole);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), vstd(0xffffff, {map: canvasTex(540, 96, (c) => { c.fillStyle = '#0a5a2a'; c.fillRect(0, 0, 540, 96); c.fillStyle = '#fff'; c.font = '700 64px Inter'; c.textAlign = 'center'; c.fillText('KINGSWAY', 270, 72); })})); sg.position.set(0, 4.6, -50.45); portal.add(sg);
  for (let i = 0; i < 6; i++){ const l = new THREE.Mesh(new THREE.PlaneGeometry(.8, .4), new THREE.MeshBasicMaterial({color: 0xffe6a8})); l.position.set(i % 2 ? 6.9 : -6.9, 1.6, -40 - i * 4); l.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; portal.add(l); } }
// documents papier
const gbDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const gbMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('GIBRALTAR', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(120,90,50,.15)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 230); c.lineTo(760, 230); c.lineTo(760, 560); c.lineTo(520, 560); c.lineTo(470, 600); c.lineTo(430, 980); c.lineTo(380, 1040); c.lineTo(350, 980); c.lineTo(330, 600); c.lineTo(290, 560); c.lineTo(60, 560); c.closePath(); c.fill(); c.stroke();
  c.setLineDash([10, 8]); c.strokeStyle = '#c8102e'; c.beginPath(); c.moveTo(300, 600); c.lineTo(500, 600); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#5a5a5a'; c.fillRect(200, 640, 300, 24);
  c.fillStyle = '#2a2018'; c.font = '700 52px "DejaVu Serif", serif'; c.fillText('ESPAGNE', 410, 420); c.font = '700 40px "DejaVu Serif", serif'; c.fillText('Gibraltar', 520, 860); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('(britannique)', 540, 900);
  c.fillStyle = '#c8102e'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('frontière', 410, 590); c.fillStyle = '#2a2018'; c.fillText('la piste', 160, 662); c.fillText('mer Méditerranée', 640, 1080); c.fillText('baie', 180, 860); }), roughness: .9})); scene.add(gbMap);
const docArea = gbDoc('GIBRALTAR', 'au bout de l\'Espagne', [['1713', 'britannique depuis'], ['6,8 km²', 'en tout'], ['426 m', 'le Rocher']], 'pas de place pour un aéroport');
const docRun = gbDoc('LA PISTE', 'gagnée sur la mer', [['1,8 km', 'de long'], ['1/3', 'avance dans la baie'], ['1939-45', 'avec la roche des tunnels']], 'creusés dans le Rocher');
const docTun = gbDoc('31 MARS 2023', 'le tunnel ouvre', [['voitures', 'par le tunnel'], ['piétons', 'toujours sur la piste'], ['vélos', 'aussi']], 'barrière à chaque avion');
ALL.push(GB, gateN, gateS, ...gbCars, ...walkers, ...drivers, ...sappers, cyclist, bike, jet, ww2, truck, ...dumpRocks, portal, gbMap, docArea, docRun, docTun);
function gbLook(){ look('day'); setSky('gib', 30, 200, 2.2, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.7; sunLight.color.set(0xfff0dc); hemi.intensity = 2.2; hemi.color.set(0xe8f0ff); hemi.groundColor.set(0xb8ac90); water.material.uniforms.waterColor.value.set(0x0b4a6e); scene.fog = new THREE.Fog(0xd8e6f0, 900, 3600); bloom.strength = .06; scene.environment = null; }
