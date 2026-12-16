// ===================== « ET C'EST VRAI » : Kolmanskop, la ville du diamant avalée par le sable =====================
let kls = 91; const klr = () => (kls = (kls * 16807) % 2147483647) / 2147483647;
const KL_SAND = noiseTex(256, 256, '#e3ad6e', ['#d89e5e', '#eebc80', '#cf9654', '#f0c890'], 4200, 3); KL_SAND.wrapS = KL_SAND.wrapT = THREE.RepeatWrapping; KL_SAND.repeat.set(220, 220);
const KL_SAND2 = noiseTex(256, 256, '#e6b072', ['#d89e5e', '#f2c48a', '#cf9654'], 3000, 3); KL_SAND2.wrapS = KL_SAND2.wrapT = THREE.RepeatWrapping; KL_SAND2.repeat.set(3, 3);
const M_SAND = vstd(0xffffff, {map: KL_SAND2, roughness: 1});
const M_DOOR = vstd(0x7a5434), M_WIN = vstd(0x6f93ad, {roughness: .3});
const M_DSAND = vstd(0xffffff, {map: canvasTex(128, 192, (c) => { c.fillStyle = '#6a5040'; c.fillRect(0, 0, 128, 192); c.fillStyle = '#e3ad6e'; c.beginPath(); c.moveTo(0, 192); c.lineTo(0, 70); c.quadraticCurveTo(64, 40, 128, 95); c.lineTo(128, 192); c.fill(); })});
const M_WBROKE = vstd(0xffffff, {map: canvasTex(128, 128, (c) => { c.fillStyle = '#5e4a3c'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#e3ad6e'; c.fillRect(0, 84, 128, 44); c.strokeStyle = '#c8b8a0'; c.lineWidth = 6; c.strokeRect(3, 3, 122, 122); c.beginPath(); c.moveTo(64, 0); c.lineTo(64, 128); c.stroke(); })});
const KL = new THREE.Group(); scene.add(KL);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), vstd(0xffffff, {map: KL_SAND, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; KL.add(g);
  // dunes autour de la ville
  for (let i = 0; i < 46; i++){ const a = klr() * Math.PI * 2, r = 250 + klr() * 460; const d = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), M_SAND); d.scale.set(40 + klr() * 60, 10 + klr() * 26, 30 + klr() * 50); d.position.set(Math.cos(a) * r, -4, Math.sin(a) * r); d.rotation.y = klr() * 3; d.receiveShadow = true; KL.add(d); }
  for (let i = 0; i < 26; i++){ const a = klr() * Math.PI * 2, r = 95 + klr() * 120; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(z - 60) < 14 || (x < 0 && x > -60 && z > 70 && z < 130)) continue; const d = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), M_SAND); d.scale.set(12 + klr() * 16, 3 + klr() * 5, 9 + klr() * 12); d.position.set(x, -1.5, z); d.rotation.y = klr() * 3; d.receiveShadow = true; KL.add(d); }
  // la voie ferrée Lüderitz – Aus
  const bal = new THREE.Mesh(new THREE.PlaneGeometry(600, 3.4), vstd(0xb89a78)); bal.rotation.x = -Math.PI / 2; bal.position.set(0, .04, 60); KL.add(bal);
  const slp = canvasTex(64, 32, (c) => { c.fillStyle = '#b89a78'; c.fillRect(0, 0, 64, 32); c.fillStyle = '#6a4a30'; c.fillRect(8, 0, 22, 32); }); slp.wrapS = THREE.RepeatWrapping; slp.repeat.set(330, 1);
  const sl = new THREE.Mesh(new THREE.PlaneGeometry(600, 2.6), vstd(0xffffff, {map: slp})); sl.rotation.x = -Math.PI / 2; sl.position.set(0, .08, 60); KL.add(sl);
  for (const z of [59, 61]){ const r = new THREE.Mesh(new THREE.BoxGeometry(600, .2, .16), vstd(0x6a6a70, {metalness: .5, roughness: .4})); r.position.set(0, .2, z); KL.add(r); } }
// maisons de style allemand
const klHouses = [];
function klHouse(x, z, ry, w, d, h, col, roof, o = {}){ const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; KL.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(col)); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; g.add(b);
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + .3, .7, d + .3), vstd(0xb8a890)); base.position.y = .35; g.add(base);
  const rf = new THREE.Mesh(roofGeo(w, d, o.rh || 2.6), vstd(roof, {side: THREE.DoubleSide})); rf.position.y = h; rf.castShadow = true; g.add(rf);
  const gab = new THREE.Mesh(new THREE.PlaneGeometry(w * .2, 1), vstd(0xf4efe4)); gab.position.set(0, h + .9, d / 2 + .45); g.add(gab);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 3.4), M_DOOR); door.position.set(o.dx || 0, 1.7 + .5, d / 2 + .03); g.add(door);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.9), vstd(0xf4efe4)); fr.position.set(o.dx || 0, 1.95 + .5, d / 2 + .02); g.add(fr);
  const wins = []; const nw = o.nw ?? 2; for (let i = 0; i < nw; i++){ const wx = (i - (nw - 1) / 2) * (w / nw); if (Math.abs(wx - (o.dx || 0)) < 2.2) continue;
    const wf = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.2), vstd(0xf4efe4)); wf.position.set(wx, 3.4, d / 2 + .02); g.add(wf);
    const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), M_WIN); wn.position.set(wx, 3.4, d / 2 + .03); g.add(wn); wins.push(wn); }
  const sand = []; const s1 = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), M_SAND); s1.scale.set(w * .42, 2.4, 3.2); s1.position.set(w * .12, -.3, d / 2 + .8); g.add(s1); sand.push(s1);
  const s2 = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), M_SAND); s2.scale.set(2.6, 2.0, d * .55); s2.position.set(w / 2 + .8, -.3, -d * .1); g.add(s2); sand.push(s2);
  const s3 = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), M_SAND); s3.scale.set(w * .5, 3.2, 3.6); s3.position.set(-w * .1, -.6, -d / 2 - 1.2); g.add(s3); sand.push(s3);
  if (o.sign){ const sg = new THREE.Mesh(new THREE.PlaneGeometry(o.sign[1], 1.3), vstd(0xffffff, {map: canvasTex(Math.round(o.sign[1] * 80), 104, (c) => { c.fillStyle = '#f4efe4'; c.fillRect(0, 0, 9999, 104); c.fillStyle = o.sign[2] || '#2a2018'; c.font = '700 70px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText(o.sign[0], o.sign[1] * 40, 78); })})); sg.position.set(0, h - .9, d / 2 + .04); g.add(sg); }
  if (o.cross){ for (const [cw, ch] of [[1.4, .4], [.4, 1.4]]){ const c = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), vstd(0xc8202a)); c.position.set(-w / 2 + 2, h - .9, d / 2 + .05); g.add(c); } }
  g.userData = {door, wins, sand, w, d, h}; klHouses.push(g); return g; }
const KLC = [0xf0e2b8, 0xdfe6e0, 0xf2d6c0, 0xe8dcc0, 0xd6e0e8, 0xf4ecd8, 0xe8c8a8];
const KLR = [0x8a5a44, 0x7a7e84, 0x9a6a50, 0x6e7478];
[[-44, -14, 0, 13, 12, 5.4], [-26, -14, 0, 12, 11, 5.8], [-8, -14, 0, 14, 12, 5.2], [42, -14, 0, 13, 12, 5.6],
 [-40, 14, Math.PI, 12, 11, 5.4], [-22, 14, Math.PI, 13, 12, 5.8], [34, 14, Math.PI, 14, 11, 5.2],
 [-70, -42, .4, 12, 11, 5.4], [-34, -48, .1, 13, 12, 6], [8, -52, -.2, 14, 12, 5.6], [52, -44, -.4, 12, 11, 5.4], [-62, 40, Math.PI - .3, 12, 11, 5], [70, 30, Math.PI + .4, 13, 12, 5.6]]
  .forEach(([x, z, ry, w, d, h], i) => klHouse(x, z, ry, w, d, h, KLC[i % KLC.length], KLR[i % KLR.length]));
const klKasino = klHouse(16, -15, 0, 24, 14, 7.4, 0xf2e6c8, 0x7a7e84, {sign: ['KASINO', 9], nw: 4});
const klHosp = klHouse(6, 15, Math.PI, 26, 11, 6.2, 0xf6f2ea, 0x8a5a44, {sign: ['KRANKENHAUS', 13], nw: 4, cross: true, dx: 4});
const klStreet = klHouses[1];
function klNow(present){ for (const h of klHouses){ h.userData.sand.forEach(s => s.visible = present); h.userData.door.material = present ? M_DSAND : M_DOOR; h.userData.wins.forEach(w => w.material = present ? M_WBROKE : M_WIN); } }
// la pièce remplie de sable (aujourd'hui)
const KR = new THREE.Group(); KR.position.set(400, 0, 0); scene.add(KR);
{ const wallT = canvasTex(512, 256, (c) => { c.fillStyle = '#9cc2b6'; c.fillRect(0, 0, 512, 256); for (let i = 0; i < 60; i++){ c.fillStyle = ['#e2d2b4', '#c8ae8a', '#b6cfc4'][i % 3]; c.globalAlpha = .7; c.beginPath(); c.ellipse(klr() * 512, klr() * 256, 6 + klr() * 30, 4 + klr() * 18, klr() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#7e9e94'; c.fillRect(0, 196, 512, 6); });
  const wm = vstd(0xffffff, {map: wallT});
  const fl = new THREE.Mesh(new THREE.BoxGeometry(13, .2, 13), vstd(0x9a7250)); fl.position.y = -.1; KR.add(fl);
  for (const [w, x] of [[4.9, -4.05], [4.9, 4.05]]){ const p = new THREE.Mesh(new THREE.BoxGeometry(w, 5.4, .3), wm); p.position.set(x, 2.7, -6.3); KR.add(p); }
  const lt = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, .3), wm); lt.position.set(0, 4.5, -6.3); KR.add(lt);
  for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.BoxGeometry(.3, 5.4, 13), wm); w.position.set(s * 6.35, 2.7, 0); KR.add(w); const df = new THREE.Mesh(new THREE.BoxGeometry(.25, 3.6, .4), vstd(0x7a5434)); df.position.set(s * 1.6, 1.8, -6.2); KR.add(df); }
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.2), new THREE.MeshBasicMaterial({color: 0xfff2d8})); win.rotation.y = Math.PI / 2; win.position.set(-6.18, 3, -1); KR.add(win);
  const wfr = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.6), vstd(0xf4efe4)); wfr.rotation.y = Math.PI / 2; wfr.position.set(-6.19, 3, -1); KR.add(wfr);
  for (const [sx, sy, sz, x, y, z] of [[5.8, 3.4, 4.8, .4, -1.2, -4.2], [3.2, 1.5, 3.8, -3.4, -.5, 1.2], [2.8, 1.8, 3.2, 4, -.8, -1.4], [6, 4.6, 6, 0, -1.6, -10.5], [4, 1.0, 3, 1, -.4, 3.8]]){ const s = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14), M_SAND); s.scale.set(sx, sy, sz); s.position.set(x, y, z); s.receiveShadow = true; KR.add(s); }
  const tub = new THREE.Group(); tub.position.set(3.6, .2, 2.6); tub.rotation.set(.12, -.35, .08); KR.add(tub);
  const tb = new THREE.Mesh(new THREE.BoxGeometry(1.5, .9, 3), vstd(0xf2f2ee, {roughness: .3})); tb.position.y = .3; tub.add(tb); const ts = new THREE.Mesh(new THREE.BoxGeometry(1.2, .2, 2.7), M_SAND); ts.position.y = .78; tub.add(ts);
  const ch = new THREE.Group(); ch.position.set(-2.6, .7, -1.2); ch.rotation.set(.3, .6, -.25); KR.add(ch); const cm = vstd(0x6a4428);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1, .12, 1), cm); seat.position.y = .9; ch.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(1, 1.2, .1), cm); back.position.set(0, 1.5, -.45); ch.add(back);
  for (const x of [-.42, .42]) for (const z of [-.42, .42]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.1, .9, .1), cm); l.position.set(x, .45, z); ch.add(l); } }
// figurines (style maquette)
function kFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0';
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.hat){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .42, 18), vstd(o.hat)); cr.position.y = 2.74; p.add(cr); const br = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .05, 22), vstd(o.hat)); br.position.y = 2.56; p.add(br); }
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.stache){ const s = new THREE.Mesh(new THREE.BoxGeometry(.34, .055, .05), vstd(o.stache)); s.position.set(0, 2.1, .5); p.add(s); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function kMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const lewala = kFig(0x8a6a4a, 0x1a1410, {skin: '#7a5236', cap: 0x5a4a3a});
const rails2 = [kFig(0x6a5a4a, 0x1a1410, {skin: '#8a5c3c', cap: 0x4a4038}), kFig(0x7a6a50, 0x3a2614, {hat: 0xb8a070})];
const stauch = kFig(0xe2d8c0, 0x6a4a2a, {hat: 0x9a8058, stache: 0x5a3a22});
const diggers = [kFig(0x8a7a5a, 0x3a2614, {hat: 0xc8b088}), kFig(0x5a6a7a, 0x1a1410, {hat: 0x9a8058, stache: 0x2a2018}), kFig(0x9a5a3a, 0x8a5a2a, {hat: 0xc8b088}), kFig(0x6a7a5a, 0x1a1410, {skin: '#8a5c3c', cap: 0x4a4038}), kFig(0x7a6a8a, 0x3a2614, {hat: 0xb8a070})];
const sieves = diggers.map(() => { const s = new THREE.Mesh(new THREE.TorusGeometry(.5, .07, 8, 24), vstd(0x7a5434)); s.rotation.x = Math.PI / 2; scene.add(s); return s; });
const towns = [kFig(0xc84a6a, 0x3a2614), kFig(0x2a4a7a, 0x6a4a2a, {hat: 0x2a2a30, stache: 0x3a2614}), kFig(0x5a8a6a, 0xd9b060), kFig(0xe8c040, 0x1a1410, {kid: true}), kFig(0x7a3a5a, 0x8a8a8a, {hat: 0x3a3a40}), kFig(0xf2f2f2, 0x6a4a2a), kFig(0x3a5a8a, 0x3a2614, {kid: true})];
const nurse = kFig(0xf6f6f4, 0x6a4a2a, {cap: 0xffffff});
const iceman = kFig(0x5a6e8a, 0x3a2614, {cap: 0x2a3a5a, stache: 0x3a2614});
const ICE = vstd(0xd8f2ff, {roughness: .08, metalness: .1, transparent: true, opacity: .86, emissive: 0x3a6a8a, emissiveIntensity: .25});
{ const b = new THREE.Mesh(new THREE.BoxGeometry(.95, .62, .62), ICE); b.position.set(0, 1.55, .62); iceman.add(b); }
const iceCart = new THREE.Group(); scene.add(iceCart);
{ const bx = new THREE.Mesh(new THREE.BoxGeometry(2.6, .7, 1.6), vstd(0x8a6440)); bx.position.y = 1.0; iceCart.add(bx);
  for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.TorusGeometry(.55, .08, 8, 22), vstd(0x3a2a1a)); w.position.set(0, .6, s * .9); iceCart.add(w); }
  const hd = new THREE.Mesh(new THREE.BoxGeometry(1.6, .1, .1), vstd(0x6a4428)); hd.position.set(2.0, 1.2, 0); hd.rotation.z = .3; iceCart.add(hd);
  for (const [x, y, z] of [[-.7, 1.66, -.35], [.3, 1.66, .3], [-.2, 2.2, -.05]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(.95, .55, .62), ICE); b.position.set(x, y, z); iceCart.add(b); } }
const tourists = [kFig(0x1e8a8a, 0x3a2614, {cap: 0xe8b020}), kFig(0xe86a3a, 0x1a1410, {skin: '#c89870'}), kFig(0x6a5aa8, 0xd9b060, {hat: 0xf2ead8}), kFig(0x2a7a4a, 0x8a5a2a, {skin: '#a87850', cap: 0xf2f2f2})];
// le diamant
const klDia = new THREE.Group(); scene.add(klDia);
{ const d = new THREE.Mesh(new THREE.OctahedronGeometry(.13, 0), new THREE.MeshStandardMaterial({color: 0xf0fbff, roughness: .05, metalness: .3, emissive: 0x9ad0f0, emissiveIntensity: .55, flatShading: true})); d.scale.y = 1.2; d.position.y = .12; klDia.add(d);
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(.36, .36), new THREE.MeshBasicMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(200,235,255,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); c.fillStyle = '#fff'; c.fillRect(62, 0, 4, 128); c.fillRect(0, 62, 128, 4); })})); sp.position.y = .14; klDia.add(sp); klDia.userData = {gem: d, sp}; }
// tentes des chercheurs
const klTents = new THREE.Group(); scene.add(klTents);
for (let i = 0; i < 7; i++){ const t = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.8, 4), vstd(0xf2ead8)); t.position.set(-34 + i * 6.5 + klr() * 2, 1.4, 100 + (i % 3) * 5); t.rotation.y = klr() * 2; t.castShadow = true; klTents.add(t); }
// le petit train (générique)
const klTrain = new THREE.Group(); scene.add(klTrain);
{ const gm = vstd(0x2e5a48, {roughness: .5}); const boil = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 6, 18), gm); boil.rotation.z = Math.PI / 2; boil.position.set(1, 2.3, 0); klTrain.add(boil);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(3, 3.4, 2.8), vstd(0x3e6a58)); cab.position.set(-3.2, 2.5, 0); klTrain.add(cab); const cr = new THREE.Mesh(new THREE.BoxGeometry(3.6, .25, 3.2), vstd(0x2a2a2a)); cr.position.set(-3.2, 4.3, 0); klTrain.add(cr);
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(.38, .5, 1.6, 12), vstd(0x2a2a2a)); ch.position.set(3, 3.9, 0); klTrain.add(ch);
  const fb = new THREE.Mesh(new THREE.BoxGeometry(.3, .5, 2.6), vstd(0xa8302a)); fb.position.set(4.2, 1.1, 0); klTrain.add(fb);
  for (const x of [-3, -.8, 1.4, 3.2]) for (const z of [-1.0, 1.0]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .25, 16), vstd(0xa8302a)); w.rotation.x = Math.PI / 2; w.position.set(x, .75, z); klTrain.add(w); }
  const wag = new THREE.Mesh(new THREE.BoxGeometry(9, .5, 2.8), vstd(0x7a5434)); wag.position.set(-10.6, 1.3, 0); klTrain.add(wag);
  for (const x of [-13.5, -7.6]) for (const z of [-1.0, 1.0]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .25, 16), vstd(0x3a3a3a)); w.rotation.x = Math.PI / 2; w.position.set(x, .7, z); klTrain.add(w); }
  for (const [x, z, c] of [[-13, -.6, 0x6a3a2a], [-11.6, .5, 0x8a6a3a], [-9.8, -.4, 0x3a4a6a], [-8.2, .5, 0x6a3a2a], [-10.6, 0, 0x8a2a2a]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, .9, 1), vstd(c)); b.position.set(x, 2, z); klTrain.add(b); }
  klTrain.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
// documents papier
const klDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const klMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('NAMIBIE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,170,.18)'; c.beginPath(); c.moveTo(0, 220); c.lineTo(230, 220); c.bezierCurveTo(280, 420, 190, 560, 250, 680); c.bezierCurveTo(300, 800, 230, 950, 260, 1160); c.lineTo(0, 1160); c.fill();
  c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(230, 220); c.bezierCurveTo(280, 420, 190, 560, 250, 680); c.bezierCurveTo(300, 800, 230, 950, 260, 1160); c.stroke();
  c.fillStyle = 'rgba(220,160,90,.22)'; c.fillRect(262, 440, 520, 520);
  c.strokeStyle = '#6a6a6a'; c.lineWidth = 6; c.setLineDash([16, 8]); c.beginPath(); c.moveTo(258, 690); c.lineTo(780, 650); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(258, 690, 12, 0, 7); c.fill(); c.fillStyle = '#c8102e'; c.beginPath(); c.arc(420, 678, 16, 0, 7); c.fill();
  c.fillStyle = '#2a2018'; c.font = '700 40px "DejaVu Serif", serif'; c.textAlign = 'left'; c.fillText('Lüderitz', 280, 760); c.fillStyle = '#c8102e'; c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Kolmanskop', 400, 630);
  c.fillStyle = '#2a2018'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('10 km', 300, 830); c.fillText('chemin de fer', 520, 700); c.textAlign = 'center'; c.font = '700 44px "DejaVu Serif", serif'; c.fillText('désert du Namib', 540, 520);
  c.save(); c.translate(110, 700); c.rotate(-Math.PI / 2); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText('océan Atlantique', 0, 0); c.restore(); }), roughness: .9})); scene.add(klMap);
const docFind = klDoc('AVRIL 1908', 'un diamant dans le sable', [['Z. Lewala', 'ouvrier du chemin de fer'], ['A. Stauch', 'son chef'], ['la ruée', 'vers le diamant']], 'près de Lüderitz, en Namibie');
const docTown = klDoc('KOLMANSKOP', 'une ville en plein désert', [['hôpital', 'équipé de rayons X'], ['salle de bal', 'théâtre, quilles'], ['école', 'boulangerie, boucherie']], 'à l\'allemande');
const docPeak = klDoc('ANNÉES 1920', 'l\'apogée', [['+ de 1 000', 'habitants'], ['1 bloc', 'de glace par jour et par maison'], ['usine', 'à glace']], 'en plein désert');
const docEnd = klDoc('LA FIN', 'la ville se vide', [['1928', 'diamants plus riches au sud'], ['1956', 'les derniers partent'], ['le sable', 'entre dans les maisons']], 'zone interdite (Sperrgebiet)');
ALL.push(KL, KR, lewala, ...rails2, stauch, ...diggers, ...sieves, ...towns, nurse, iceman, iceCart, ...tourists, klDia, klTents, klTrain, klMap, docFind, docTown, docPeak, docEnd);
function klLook(){ look('day'); setSky('namib', 36, 120, 2.6, 1.0, .004); renderer.toneMappingExposure = .5; sunLight.intensity = 2.7; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef2ff); hemi.groundColor.set(0xd8a870); scene.fog = new THREE.Fog(0xf0dcc0, 500, 3200); bloom.strength = .06; scene.environment = null; }
