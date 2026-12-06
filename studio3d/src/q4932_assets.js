// ===================== 49.3 PARTIE 2 : le tampon est volé → il faut un vrai vote =====================
function q2Board(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = qSign(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } scene.add(g); return g; }
function q2Room(z, wall, floor){ const g = new THREE.Group(); scene.add(g); g.position.set(0, 0, z);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), toon(floor)); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), toon(wall)); bk.position.set(0, 6, -7); g.add(bk);
  for (const s of [-1, 1]){ const sd = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), toon(wall)); sd.rotation.y = -s * Math.PI / 2; sd.position.set(s * 10, 6, 3); g.add(sd); }
  for (const x of [-6, 0, 6]){ const l = new THREE.PointLight(0xfff0d8, 24, 22); l.position.set(x, 8, 3); g.add(l); } return g; }
// bureau du maire — z 1100
const q2Office = q2Room(1100, 0xe8dcc0, 0x7a5236);
const q2Desk = new THREE.Group(); q2Office.add(q2Desk); q2Desk.position.set(0, 0, -2);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(5, .25, 2.2), toon(0x5a3a22)); top.position.y = 1.9; q2Desk.add(top); const front = new THREE.Mesh(new THREE.BoxGeometry(5, 1.8, .2), toon(0x4a2e1a)); front.position.set(0, .95, 1); q2Desk.add(front);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.2, .12, .9), toon(0x222222)); pad.position.set(-.6, 2.08, 0); q2Desk.add(pad); const ink = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .7), toon(0xc40012)); ink.rotation.x = -Math.PI / 2; ink.position.set(-.6, 2.15, 0); q2Desk.add(ink);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.5, .62, 32), new THREE.MeshBasicMaterial({color: 0xfaf3e0})); ring.rotation.x = -Math.PI / 2; ring.position.set(1.0, 2.04, 0); q2Desk.add(ring);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .5), toon(0xffffff, {map: qSign([['TAMPON 49.3', 120, 250, '#c40012']], '#fffdf2', '#111', 900, 360)})); tag.position.set(1.0, 2.3, .6); tag.rotation.x = -.5; q2Desk.add(tag);
  for (let i = 0; i < 5; i++){ const pp = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1.0), toon(0xfdfdf5, {side: THREE.DoubleSide})); pp.rotation.set(-Math.PI / 2, 0, i * .7); pp.position.set(-2 + i * .9, 2.04 + i * .01, .4 - (i % 2) * .6); q2Desk.add(pp); } }
{ const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), toon(0xffffff, {map: canvasTex(300, 200, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 100, 200); c.fillStyle = '#fff'; c.fillRect(100, 0, 100, 200); c.fillStyle = '#e1000f'; c.fillRect(200, 0, 100, 200); })})); flag.position.set(-3.6, 6, -6.9); q2Office.add(flag);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, .1), toon(0xd4af37, {metalness: .4, roughness: .4})); frame.position.set(1.2, 6.2, -6.9); q2Office.add(frame); const ph = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.4), toon(0xffffff, {map: qSign([['?', 300, 360, '#c40012']], '#f4ecd8', '#111', 400, 520)})); ph.position.set(1.2, 6.2, -6.84); q2Office.add(ph); }
// avis de recherche
const q2Wanted = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), toon(0xffffff, {map: canvasTex(520, 680, (c) => { c.fillStyle = '#f1e2b8'; c.fillRect(0, 0, 520, 680); c.fillStyle = '#3a2410'; c.textAlign = 'center'; c.font = '900 64px Inter'; c.fillText('AVIS DE', 260, 90); c.fillText('RECHERCHE', 260, 160); c.strokeStyle = '#c40012'; c.lineWidth = 16; c.beginPath(); c.arc(260, 340, 120, 0, 7); c.stroke(); c.fillStyle = '#c40012'; c.font = '900 92px Inter'; c.fillText('49.3', 260, 372); c.fillStyle = '#3a2410'; c.font = '900 46px Inter'; c.fillText('TAMPON VOLÉ', 260, 540); c.font = '700 34px Inter'; c.fillText('récompense : 1 vote', 260, 610); })})); scene.add(q2Wanted);
// grenier — z 1300
const q2Attic = new THREE.Group(); scene.add(q2Attic); q2Attic.position.set(0, 0, 1300);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), toon(0x8a6a48)); fl.rotation.x = -Math.PI / 2; q2Attic.add(fl);
  for (const s of [-1, 1]){ const r = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), toon(0x6a4a30)); r.rotation.y = -s * Math.PI / 2; r.position.set(s * 7, 6, 0); q2Attic.add(r); for (let k = 0; k < 3; k++){ const bm = new THREE.Mesh(new THREE.BoxGeometry(.3, 9, .3), toon(0x4a3020)); bm.position.set(s * 6.8, 4.5, -4 + k * 4); bm.rotation.x = 0; bm.rotation.z = s * .5; q2Attic.add(bm); } }
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), toon(0x7a5a3a)); bk.position.set(0, 6, -6); q2Attic.add(bk);
  for (let i = 0; i < 6; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.4 + (i % 3) * .3, 1.1 + (i % 2) * .4, 1.2), toon([0xb88a5a, 0xa8784a, 0xc89a6a][i % 3])); b.position.set(-4.5 + (i % 3) * 1.6 + (i > 2 ? 5.6 : 0), .55 + (i % 2) * .2, -4 + (i % 2) * 1.4); b.rotation.y = i * .4; q2Attic.add(b); }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(16, .4, .4), toon(0x4a3020)); beam.position.set(0, 8.4, -2); q2Attic.add(beam);
  const lamp = new THREE.PointLight(0xffd8a0, 30, 18); lamp.position.set(0, 6, 3); q2Attic.add(lamp); const lamp2 = new THREE.PointLight(0xffe0b8, 18, 16); lamp2.position.set(3, 4, -1); q2Attic.add(lamp2); }
// urne
function q2MakeUrn(dusty){ const g = new THREE.Group(); const box = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.2), new THREE.MeshStandardMaterial({color: dusty ? 0xc8bca0 : 0xdff3ff, transparent: true, opacity: dusty ? .85 : .45, roughness: dusty ? .9 : .1})); box.position.y = .8; g.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.7, .12, 1.3), toon(dusty ? 0x8a8070 : 0x2a3a5a)); lid.position.y = 1.66; g.add(lid); const slot = new THREE.Mesh(new THREE.BoxGeometry(.8, .14, .1), toon(0x111111)); slot.position.y = 1.7; g.add(slot);
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .45), toon(0xffffff, {map: qSign([['URNE', 160, 260, dusty ? '#6a5a40' : '#1f3d7a']], dusty ? '#d8ccb0' : '#ffffff', '#111', 700, 360)})); lab.position.set(0, .9, .61); g.add(lab); scene.add(g); return g; }
const q2UrnDusty = q2MakeUrn(true), q2Urn = q2MakeUrn(false);
const q2UrnTable = new THREE.Group(); scene.add(q2UrnTable); { const t = new THREE.Mesh(new THREE.BoxGeometry(2.6, .15, 1.6), toon(0xf1ead8)); t.position.y = 1.6; q2UrnTable.add(t); for (const x of [-1.1, 1.1]) for (const z of [-.6, .6]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.6, .12), toon(0x555555)); l.position.set(x, .8, z); q2UrnTable.add(l); } const s = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .7), toon(0xffffff, {map: qSign([['BUREAU DE VOTE', 110, 250]], '#1f3d7a')})); s.position.set(0, 1.1, .81); q2UrnTable.add(s); }
const q2Ballots = Array.from({length: 4}, () => { const b = new THREE.Mesh(new THREE.PlaneGeometry(.55, .4), toon(0xffffff, {side: THREE.DoubleSide, map: qSign([['OUI', 150, 230, '#1f3d7a']], '#f4f1e6', '#111', 400, 300)})); scene.add(b); return b; });
// commission mixte — z 1500
const q2Cmp = q2Room(1500, 0xdcd2bc, 0x8a3a2a);
{ const t = new THREE.Mesh(new THREE.BoxGeometry(2.4, .2, 12), toon(0x5a3a22)); t.position.set(0, 1.7, -.5); q2Cmp.add(t); for (const z of [-5.5, 4.5]){ const l = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, .3), toon(0x4a2e1a)); l.position.set(0, .8, z); q2Cmp.add(l); }
  const s = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.8), toon(0xffffff, {map: qSign([['COMMISSION MIXTE PARITAIRE', 90, 180], ['7 d\'un côté · 7 de l\'autre', 60, 310, '#ffcc33']], '#1a1f2e')})); s.position.set(0, 7.2, -6.9); q2Cmp.add(s); }
// panneaux (vrais repères)
const q2BorneBoard = q2Board([['ÉLISABETH BORNE', 74, 120], ['23 FOIS', 140, 290, '#ff6b6b'], ['le 49.3', 100, 420], ['en 2022-2023', 60, 540]], '#14182a');
const q2CmpBoard = q2Board([['BUDGET 2026', 90, 120], ['COMMISSION MIXTE', 64, 240], ['AUCUN ACCORD', 96, 380, '#ff6b6b'], ['décembre 2025', 60, 520]], '#1a1f2e');
const q2VoteBoard = q2Board([['BUDGET DE LA SÉCU', 64, 110], ['247 POUR', 120, 260, '#7dff9a'], ['234 CONTRE', 110, 400, '#ff6b6b'], ['9 décembre 2025', 60, 530]], '#10202a');
const q2FirstBoard = q2Board([['SANS 49.3', 120, 140, '#ffcc33'], ['une première', 80, 290], ['depuis 2022', 100, 430], ['pour un budget', 60, 550]], '#1f3d7a');
// confettis
const q2Conf = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({size: .22, vertexColors: true})); { const n = 700, a = new Float32Array(n * 3), col = new Float32Array(n * 3); const pal = [[1, .3, .4], [1, .85, .2], [.3, .7, 1], [.4, 1, .5]]; for (let i = 0; i < n; i++){ a[i * 3] = (Math.random() - .5) * 16; a[i * 3 + 1] = Math.random() * 12; a[i * 3 + 2] = (Math.random() - .5) * 10; col.set(pal[i % 4], i * 3); } q2Conf.geometry.setAttribute('position', new THREE.BufferAttribute(a, 3)); q2Conf.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3)); q2Conf.userData.a0 = a.slice(); } scene.add(q2Conf);
function q2ConfAt(t, ox = 0, oz = 0){ const a = q2Conf.geometry.attributes.position.array, a0 = q2Conf.userData.a0; for (let i = 0; i < a.length; i += 3){ a[i] = a0[i] + ox + Math.sin(t * 2 + i) * .3; a[i + 1] = ((a0[i + 1] - t * 1.8) % 12 + 12) % 12; a[i + 2] = a0[i + 2] + oz; } q2Conf.geometry.attributes.position.needsUpdate = true; }
// mini tampon (dans la poche)
const q2Mini = bigStamp.clone(true); scene.add(q2Mini);
const q2Notice = new THREE.Group(); scene.add(q2Notice); { const post = new THREE.Mesh(new THREE.BoxGeometry(.25, 2.2, .25), toon(0x5a3a22)); post.position.y = 1.1; q2Notice.add(post); const bd = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.8, .15), toon(0x6a4a2a)); bd.position.y = 3.9; q2Notice.add(bd); q2Wanted.position.set(0, 3.9, .09); q2Wanted.rotation.set(0, 0, 0); q2Notice.add(q2Wanted); }
ALL.push(q2Office, q2Notice, q2Attic, q2UrnDusty, q2Urn, q2UrnTable, ...q2Ballots, q2Cmp, q2BorneBoard, q2CmpBoard, q2VoteBoard, q2FirstBoard, q2Conf, q2Mini);
