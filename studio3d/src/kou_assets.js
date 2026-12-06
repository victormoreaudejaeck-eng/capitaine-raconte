// ===================== « ET C'EST VRAI » : le Koursk (12 août 2000, mer de Barents) =====================
const kHullM = vstd(0x2a3038, {roughness: .85, metalness: 0}), kDarkM = vstd(0x1a1e24, {roughness: .85});
function kMakeSub(){ const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(4, 56, 10, 28), kHullM); hull.rotation.x = Math.PI / 2; hull.scale.set(1.2, 1, 1); hull.castShadow = true; g.add(hull);
  const sail = new THREE.Mesh(new THREE.CapsuleGeometry(1.7, 10, 6, 16), kHullM); sail.rotation.x = Math.PI / 2; sail.scale.set(1, 1, 2.2); sail.position.set(0, 6.2, 9); g.add(sail);
  const sailTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, .3, 12), kDarkM); sailTop.position.set(0, 8.1, 9); g.add(sailTop);
  for (const [x, h] of [[-.4, 3], [.4, 2.2]]){ const per = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, h, 10), kDarkM); per.position.set(x, 8.1 + h / 2, 11); g.add(per); }
  const fin = new THREE.Mesh(new THREE.BoxGeometry(.4, 7, 4), kDarkM); fin.position.set(0, 0, -32); g.add(fin); const hp = new THREE.Mesh(new THREE.BoxGeometry(10, .35, 3), kDarkM); hp.position.set(0, 0, -32); g.add(hp);
  for (const s of [-1, 1]){ const bp = new THREE.Mesh(new THREE.BoxGeometry(3.6, .25, 1.8), kDarkM); bp.position.set(s * 6.4, -.5, 25); g.add(bp); }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.9, .16, 10, 28), vstd(0x6a7078, {metalness: .5, roughness: .4})); ring.rotation.x = Math.PI / 2; ring.position.set(0, 4.05, -22); g.add(ring);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(.85, .85, .18, 28), vstd(0x8a9098, {metalness: .5, roughness: .4})); lid.position.set(0, 4.15, -22); g.add(lid); g.userData.lid = lid;
  const name = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1), new THREE.MeshBasicMaterial({map: canvasTex(600, 150, (c) => { c.clearRect(0, 0, 600, 150); c.fillStyle = '#e8e4da'; c.font = '700 96px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('КУРСК', 300, 112); }), transparent: true}));
  name.position.set(1.72, 6.4, 9); name.rotation.y = Math.PI / 2; g.add(name);
  scene.add(g); return g; }
const kSub = kMakeSub();
// fond marin
const kSeabed = new THREE.Mesh(new THREE.PlaneGeometry(500, 500, 70, 70), vstd(0x5e5a4a, {roughness: 1})); kSeabed.rotation.x = -Math.PI / 2; { const a = kSeabed.geometry.attributes.position; for (let i = 0; i < a.count; i++) a.setZ(i, Math.sin(a.getX(i) * .08) * 1.2 + Math.cos(a.getY(i) * .11) * .9); kSeabed.geometry.computeVertexNormals(); } scene.add(kSeabed);
const kRocks = new THREE.Group(); scene.add(kRocks); { const r = rng(11); for (let i = 0; i < 40; i++){ const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.6 + r() * 1.6, 0), vstd(0x5a5648, {flatShading: true})); m.position.set(r() * 140 - 70, 0, r() * 140 - 70); m.rotation.set(r() * 3, r() * 3, 0); kRocks.add(m); } }
// marins (figurines)
function kSailor(o = {}){ const p = ancien({coat: o.coat ?? 0x26304a}); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius;
    if (r === .16) c.visible = false; if (c.material && c.material.color && c.material.color.getHex() === 0xd8d8d8) c.material = vstd(o.hair ?? 0x3a2614); });
  const arms = []; for (const s of [-1, 1]){ const pv = new THREE.Group(); pv.position.set(s * .5, 1.72, 0); const a = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .6, 4, 8), vstd(o.coat ?? 0x26304a)); a.position.y = -.42; pv.add(a);
    const hnd = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), vstd(0xe8c3a0)); hnd.position.y = -.82; pv.add(hnd); pv.rotation.z = s * .18; p.add(pv); arms.push(pv); }
  if (o.stripes !== false){ const tel = new THREE.Mesh(new THREE.CylinderGeometry(.2, .3, .3, 16), vstd(0xffffff, {map: canvasTex(64, 64, (c) => { for (let y = 0; y < 64; y += 16){ c.fillStyle = '#fff'; c.fillRect(0, y, 64, 8); c.fillStyle = '#1f2f6a'; c.fillRect(0, y + 8, 64, 8); } })})); tel.position.set(0, 1.78, .18); tel.rotation.x = -.35; p.add(tel); }
  if (o.cap === 'officer'){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.46, .4, .2, 20), vstd(0x1a1f2e)); cr.position.y = 2.74; p.add(cr); const vz = new THREE.Mesh(new THREE.BoxGeometry(.5, .05, .3), vstd(0x111111)); vz.position.set(0, 2.64, .42); p.add(vz); const bd = new THREE.Mesh(new THREE.TorusGeometry(.4, .03, 6, 20), vstd(0xd4af37, {metalness: .5})); bd.rotation.x = Math.PI / 2; bd.position.y = 2.68; p.add(bd); }
  else if (o.cap !== false){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.44, .36, .16, 20), vstd(0x1a1f2e)); cr.position.y = 2.74; p.add(cr); }
  if (o.tank){ const tk = new THREE.Mesh(new THREE.CapsuleGeometry(.22, .8, 4, 10), vstd(0xd8a020, {roughness: .4})); tk.position.set(0, 1.5, -.55); p.add(tk); const hd = new THREE.Mesh(new THREE.CylinderGeometry(.46, .46, .2, 20), vstd(0x111418)); hd.position.y = 2.74; p.add(hd); }
  p.userData.arms = arms; return p; }
const kCrew = Array.from({length: 8}, (_, i) => kSailor({coat: [0x26304a, 0x2e3a56, 0x222a40][i % 3], hair: [0x3a2614, 0x1a1410, 0x6a3a1a, 0x8a6a4a][i % 4], cap: i === 0 ? 'officer' : i % 3 !== 2}));
const kKol = kSailor({coat: 0x1e2638, hair: 0x6a4a2a, cap: 'officer'});
const kOfficer = kSailor({coat: 0x1e2638, hair: 0x8a8a8a, cap: 'officer', stripes: false});
const kDivers = [0, 1].map(i => kSailor({coat: 0x15181e, hair: 0x2a1d14, cap: false, stripes: false, tank: true}));
// salle des torpilles — z 2000
const kTorpRoom = new THREE.Group(); scene.add(kTorpRoom); kTorpRoom.position.set(0, 0, 2000);
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 18, 32, 1, true), new THREE.MeshStandardMaterial({color: 0xcfd8d2, roughness: .7, side: THREE.BackSide})); shell.rotation.x = Math.PI / 2; shell.position.set(0, 2.2, 0); kTorpRoom.add(shell);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(4.6, .1, 18), vstd(0x5a5f62, {metalness: .3})); kTorpRoom.add(fl);
  const wall = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), vstd(0xb8c2bc)); wall.position.set(0, 2.2, -7); kTorpRoom.add(wall);
  for (const [x, y] of [[-1.1, 1.4], [1.1, 1.4], [-1.1, 3.0], [1.1, 3.0]]){ const d = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .3, 24), vstd(0x7a8480, {metalness: .5, roughness: .4})); d.rotation.x = Math.PI / 2; d.position.set(x, y, -6.85); kTorpRoom.add(d); const rim = new THREE.Mesh(new THREE.TorusGeometry(.58, .07, 8, 24), vstd(0xb0201c)); rim.position.set(x, y, -6.68); kTorpRoom.add(rim); }
  for (const s of [-1, 1]) for (let k = 0; k < 2; k++){ const tp = new THREE.Mesh(new THREE.CapsuleGeometry(.3, 5, 6, 14), vstd(0x3c5a44, {roughness: .5})); tp.rotation.x = Math.PI / 2; tp.position.set(s * 2.0, .9 + k * .75, -1); kTorpRoom.add(tp); }
  for (const z of [-4, 1, 6]){ const l = new THREE.PointLight(0xfff2dc, 16, 12); l.position.set(0, 4.2, z); kTorpRoom.add(l); } }
const kTorp = new THREE.Group(); kTorpRoom.add(kTorp); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.3, 4.6, 6, 14), vstd(0xe8e4da, {roughness: .4})); b.rotation.x = Math.PI / 2; kTorp.add(b); for (const z of [-1.4, 0, 1.4]){ const st = new THREE.Mesh(new THREE.CylinderGeometry(.31, .31, .35, 16), vstd(0xe06a1a)); st.rotation.x = Math.PI / 2; st.position.z = z; kTorp.add(st); } kTorp.position.set(1.1, 1.4, -3.9); }
const kBubbles = Array.from({length: 22}, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshStandardMaterial({color: 0xe8f4ff, transparent: true, opacity: .8, roughness: .1})); scene.add(m); return m; });
function kBubblesAt(x, y, z, t, spread = .3, h = 1.6){ kBubbles.forEach((m, i) => { const ph = (t * .8 + i / kBubbles.length) % 1; m.visible = true; m.position.set(x + Math.sin(i * 2.7 + t) * spread, y + ph * h, z + Math.cos(i * 1.9) * spread * 2); m.scale.setScalar(.6 + ph * 1.2); }); }
const kFlash = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({color: 0xffa040, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false})); scene.add(kFlash);
const kFlashL = new THREE.PointLight(0xffa040, 0, 60); scene.add(kFlashL);
// 9e compartiment — z 2200
const kComp9 = new THREE.Group(); scene.add(kComp9); kComp9.position.set(0, 0, 2200);
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 18, 32, 1, true), new THREE.MeshStandardMaterial({color: 0xd9d0b8, roughness: .75, side: THREE.BackSide})); shell.rotation.x = Math.PI / 2; shell.position.set(0, 2.4, 0); kComp9.add(shell);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(5, .1, 18), vstd(0x4a4f52, {metalness: .3})); kComp9.add(fl);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++){ const mc = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 2.4), vstd([0x7a8a7a, 0x8a8478, 0x6a7a88][k], {metalness: .3, roughness: .5})); mc.position.set(s * 2.55, .9, -5 + k * 4.2); kComp9.add(mc); const dial = new THREE.Mesh(new THREE.CircleGeometry(.22, 20), vstd(0xf2efe6)); dial.position.set(s * 1.99, 1.2, -5 + k * 4.2); dial.rotation.y = -s * Math.PI / 2; kComp9.add(dial); }
  const endW = new THREE.Mesh(new THREE.CircleGeometry(3.6, 32), vstd(0xc8bfa8)); endW.position.set(0, 2.4, -8.9); kComp9.add(endW);
  const lad = new THREE.Mesh(new THREE.BoxGeometry(.8, 4.4, .1), vstd(0x9aa0a4, {metalness: .5})); lad.position.set(0, 2.6, -6.5); kComp9.add(lad); const hatchIn = new THREE.Mesh(new THREE.CylinderGeometry(.85, .85, .2, 24), vstd(0x8a9098, {metalness: .5})); hatchIn.position.set(0, 5.6, -6.5); kComp9.add(hatchIn);
  for (const z of [-4, 1, 5]){ const l = new THREE.PointLight(0xffe2c0, 15, 12); l.position.set(0, 4.4, z); kComp9.add(l); }
  const red = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), new THREE.MeshBasicMaterial({color: 0xff4030})); red.position.set(1.4, 5.0, -3); kComp9.add(red); }
// documents (reconstitutions)
const kNote = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.414), vstd(0xffffff, {roughness: .9, map: PAPER((c) => { c.fillStyle = '#1e1e1e'; c.textAlign = 'center'; c.font = '700 50px serif'; c.fillText('NOTE RETROUVÉE', 410, 130); c.font = 'italic 34px serif'; c.fillText('sur l\'officier Dmitri Kolesnikov', 410, 190);
  c.strokeStyle = 'rgba(30,40,90,.75)'; c.lineWidth = 4; for (let l = 0; l < 13; l++){ c.beginPath(); const y = 300 + l * 52; c.moveTo(110, y); for (let x = 110; x < 700 - (l % 4) * 40; x += 14) c.lineTo(x, y + Math.sin(x * .21 + l * 3) * 6 + Math.sin(x * .05 + l) * 3); c.stroke(); }
  c.fillStyle = '#6a5a40'; c.font = 'italic 30px serif'; c.fillText('Texte non reproduit · reconstitution', 410, 1060); })})); scene.add(kNote);
const kMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), vstd(0xffffff, {roughness: .9, map: canvasTex(900, 1200, (c) => { c.fillStyle = '#c9dbe0'; c.fillRect(0, 0, 900, 1200); c.fillStyle = '#e6dcc0'; c.strokeStyle = '#7a6a50'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(0, 520); c.lineTo(120, 560); c.lineTo(220, 640); c.lineTo(330, 700); c.lineTo(430, 760); c.lineTo(520, 820); c.lineTo(600, 860); c.lineTo(700, 880); c.lineTo(800, 900); c.lineTo(900, 940); c.lineTo(900, 1200); c.lineTo(0, 1200); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#1e1e1e'; c.font = '700 46px serif'; c.textAlign = 'center'; c.fillText('NORVÈGE', 220, 860); c.fillText('RUSSIE', 700, 1060); c.font = 'italic 46px serif'; c.fillStyle = '#2a4a5a'; c.fillText('Mer de Barents', 520, 300);
  c.fillStyle = '#1e1e1e'; c.beginPath(); c.arc(640, 905, 12, 0, 7); c.fill(); c.font = '400 32px serif'; c.fillText('Severomorsk', 640, 960);
  c.strokeStyle = '#b0201c'; c.lineWidth = 9; c.beginPath(); c.moveTo(620, 560); c.lineTo(680, 620); c.moveTo(680, 560); c.lineTo(620, 620); c.stroke(); c.fillStyle = '#b0201c'; c.font = '700 44px serif'; c.fillText('KOURSK', 650, 530);
  c.strokeStyle = '#1f3d7a'; c.lineWidth = 7; c.setLineDash([18, 12]); c.beginPath(); c.moveTo(140, 440); c.quadraticCurveTo(380, 420, 590, 580); c.stroke(); c.setLineDash([]); c.fillStyle = '#1f3d7a'; c.font = '700 34px serif'; c.fillText('aide : Norvège', 210, 400); c.fillText('et Royaume-Uni', 210, 445);
  c.fillStyle = '#1e1e1e'; c.font = '700 56px serif'; c.fillText('AOÛT 2000', 450, 120); })})); scene.add(kMap);
const kQuote = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.414), vstd(0xffffff, {roughness: .9, map: PAPER((c) => { c.fillStyle = '#1e1e1e'; c.textAlign = 'center'; c.font = '700 46px serif'; c.fillText('VLADIMIR POUTINE', 410, 200); c.font = 'italic 34px serif'; c.fillText('interview télévisée, septembre 2000', 410, 255);
  c.font = '700 120px serif'; c.fillStyle = '#b0201c'; c.fillText('« Il a', 410, 560); c.fillText('coulé. »', 410, 700); c.fillStyle = '#6a5a40'; c.font = 'italic 32px serif'; c.fillText('question : « Qu\'est-il arrivé au Koursk ? »', 410, 900); c.fillText('(traduction)', 410, 950); })})); scene.add(kQuote);
// sous-marin de secours russe
const kRescue = new THREE.Group(); scene.add(kRescue); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(1.3, 6, 8, 18), vstd(0xe0701a, {roughness: .5})); b.rotation.x = Math.PI / 2; kRescue.add(b); const t = new THREE.Mesh(new THREE.BoxGeometry(1.2, .9, 2), vstd(0xe0701a)); t.position.set(0, 1.4, .5); kRescue.add(t); const sk = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .4, 20), vstd(0x333333)); sk.position.set(0, -1.4, 0); kRescue.add(sk); const lt = new THREE.PointLight(0xfff0d0, 10, 18); lt.position.set(0, 0, 4.5); kRescue.add(lt); }
// studio télé — z 2400
const kStudio = new THREE.Group(); scene.add(kStudio); kStudio.position.set(0, 0, 2400);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), vstd(0x1a2236)); fl.rotation.x = -Math.PI / 2; kStudio.add(fl);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), vstd(0xffffff, {map: canvasTex(1024, 420, (c) => { const g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#1d3a7a'); g.addColorStop(1, '#0c1a3a'); c.fillStyle = g; c.fillRect(0, 0, 1024, 420); c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 400; i++) c.fillRect(Math.random() * 1024, 60 + Math.random() * 300, 4, 4); c.fillStyle = '#fff'; c.font = '700 40px Inter'; c.textAlign = 'center'; c.fillText('INTERVIEW · SEPTEMBRE 2000', 512, 60); })})); back.position.set(0, 5, -5); kStudio.add(back);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(4.6, .2, 2), vstd(0x3a2a1a)); desk.position.set(0, 1.5, -1); kStudio.add(desk); const dl = new THREE.Mesh(new THREE.BoxGeometry(.3, 1.4, .3), vstd(0x222222)); dl.position.set(0, .7, -1); kStudio.add(dl);
  const mic = new THREE.Mesh(new THREE.CapsuleGeometry(.08, .2, 4, 8), vstd(0x222222)); mic.position.set(-.5, 1.75, -1); kStudio.add(mic);
  for (const x of [-5, 0, 5]){ const l = new THREE.PointLight(0xfff0e0, 22, 18); l.position.set(x, 6, 4); kStudio.add(l); } }
const kPutin = ancien({coat: 0x2a2e36}); kPutin.children.forEach(c => { if (c.material && c.material.color && c.material.color.getHex() === 0xd8d8d8){ c.material = vstd(0xb8a080); if (c.geometry.parameters.radius === .16) c.visible = false; } });
{ const tie = new THREE.Mesh(new THREE.BoxGeometry(.12, .6, .04), vstd(0x6a1a22)); tie.position.set(0, 1.5, .44); kPutin.add(tie); }
const kHost = ancien({coat: 0xf2f2ee}); kHost.children.forEach(c => { if (c.material && c.material.color && c.material.color.getHex() === 0xd8d8d8){ c.material = vstd(0x5a4a3a); if (c.geometry.parameters.radius === .16) c.visible = false; } });
{ for (const s of [-1, 1]){ const sp = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.1, .04), vstd(0x8a1a22)); sp.position.set(s * .2, 1.25, .45); kHost.add(sp); } for (const s of [-1, 1]){ const gl = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 6, 16), vstd(0x111111)); gl.position.set(s * .17, 2.32, .58); kHost.add(gl); } }
// barge de levage (octobre 2001)
const kBarge = new THREE.Group(); scene.add(kBarge); { const deck = new THREE.Mesh(new THREE.BoxGeometry(32, 3, 64), vstd(0x3e4448, {roughness: .8})); deck.position.y = .5; kBarge.add(deck);
  for (let i = 0; i < 8; i++){ const tw = new THREE.Mesh(new THREE.BoxGeometry(3, 7, 3), vstd(0xe0a020, {roughness: .5})); tw.position.set(i % 2 ? 8 : -8, 5.5, -24 + Math.floor(i / 2) * 16); kBarge.add(tw); }
  const crane = new THREE.Mesh(new THREE.BoxGeometry(2, 18, 2), vstd(0xc8301c)); crane.position.set(12, 11, 26); kBarge.add(crane); const jib = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 20), vstd(0xc8301c)); jib.position.set(12, 19.5, 18); jib.rotation.x = .25; kBarge.add(jib);
  const hut = new THREE.Mesh(new THREE.BoxGeometry(10, 5, 6), vstd(0xf0f0ea)); hut.position.set(-6, 4.5, 27); kBarge.add(hut); }
const kCables = new THREE.Group(); scene.add(kCables); for (let i = 0; i < 8; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1, 6), vstd(0x2a2a2a, {metalness: .6})); c.userData.x = i % 2 ? 4 : -4; c.userData.z = -21 + Math.floor(i / 2) * 14; kCables.add(c); }
function kCablesAt(topY, botY){ kCables.children.forEach(c => { c.position.set(c.userData.x, (topY + botY) / 2, c.userData.z); c.scale.set(1, topY - botY, 1); }); }
ALL.push(kSub, kSeabed, kRocks, ...kCrew, kKol, kOfficer, ...kDivers, kTorpRoom, ...kBubbles, kFlash, kFlashL, kComp9, kNote, kMap, kQuote, kRescue, kStudio, kPutin, kHost, kBarge, kCables);
