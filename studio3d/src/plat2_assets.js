// ===================== PLATEAU TÉLÉ PARTIE 2 : plus de fréquence → podcast de 4 h ; la place passe à la boulangerie parlementaire =====================
function board7(lines, bg, fg = '#fff', w = 4.4, h = 4){ const g = new THREE.Group(); const tex = pSign(lines, bg, fg, 720, 650);
  const pan = new THREE.Mesh(new THREE.BoxGeometry(w, h, .2), [toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0x333a44), toon(0xffffff, {map: tex}), toon(0x333a44)]); pan.position.y = 4.4; pan.castShadow = true; g.add(pan);
  for (const x of [-w / 2 + .3, w / 2 - .3]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.6, .22), toon(0x444a52)); l.position.set(x, 1.3, -.05); g.add(l); } scene.add(g); return g; }
// vitrine noire (pas de signal)
const blackWin = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.6), new THREE.MeshBasicMaterial({map: canvasTex(800, 520, (c) => { c.fillStyle = '#050505'; c.fillRect(0, 0, 800, 520); c.fillStyle = '#5a5a5a'; c.font = '700 44px Inter'; c.textAlign = 'center'; c.fillText('PAS DE SIGNAL', 400, 280); })})); scene.add(blackWin);
// studio podcast — z 1300
const podRoom = new THREE.Group(); scene.add(podRoom); podRoom.position.set(0, 0, 1300);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), toon(0x6a4a34)); fl.rotation.x = -Math.PI / 2; podRoom.add(fl);
  const foam = canvasTex(512, 256, (c) => { c.fillStyle = '#2a2f3a'; c.fillRect(0, 0, 512, 256); for (let y = 0; y < 256; y += 32) for (let x = 0; x < 512; x += 32){ c.fillStyle = (x + y) % 64 ? '#353b48' : '#23272f'; c.fillRect(x + 2, y + 2, 28, 28); } });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), toon(0xffffff, {map: foam})); back.position.set(0, 5, -5); podRoom.add(back);
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, .2, 32), toon(0xd8b48a)); tb.position.set(0, 1.5, -.5); podRoom.add(tb); const leg = new THREE.Mesh(new THREE.CylinderGeometry(.3, .5, 1.4, 12), toon(0x3a2a20)); leg.position.set(0, .75, -.5); podRoom.add(leg);
  const onair = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .8), new THREE.MeshBasicMaterial({map: pSign([['● ON AIR', 170, 270]], '#c40012', '#fff', 800, 330)})); onair.position.set(4.5, 7.6, -4.9); podRoom.add(onair);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(7, 2), toon(0xffffff, {map: pSign([['LE GRAND DÉBAT DE LA BAGUETTE', 64, 170], ['LE PODCAST', 90, 320, '#ffcc33']], '#1a1f2e', '#fff', 1024, 400)})); logo.position.set(-2.4, 6.2, -4.9); podRoom.add(logo);
  for (const x of [-6, 0, 6]){ const l = new THREE.PointLight(0xffd8b0, 26, 20); l.position.set(x, 7, 3); podRoom.add(l); } }
// casques
const phonesH = Array.from({length: 6}, () => { const g = new THREE.Group(); const band = new THREE.Mesh(new THREE.TorusGeometry(.62, .07, 8, 24, Math.PI), toon(0x1a1a1a)); band.position.y = .2; g.add(band); for (const s of [-1, 1]){ const cup = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .16, 16), toon(0x2a2a2a)); cup.rotation.z = Math.PI / 2; cup.position.set(s * .6, .1, 0); g.add(cup); } scene.add(g); return g; });
function wearPhones(p, k){ const h = phonesH[k]; p.updateMatrixWorld(true); h.position.copy(p.localToWorld(V(0, 3.45, 0))); h.rotation.set(0, p.rotation.y, 0); h.visible = true; }
const podMics = Array.from({length: 4}, () => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .9, 8), toon(0x222222)); st.position.y = .45; g.add(st); const m = new THREE.Mesh(new THREE.CapsuleGeometry(.14, .3, 6, 10), toon(0x3a3a3a)); m.position.y = 1.0; m.rotation.x = .5; g.add(m); scene.add(g); return g; });
const podBoard = board7([['LE PODCAST', 80, 120], ['ÉPISODE 1', 110, 270, '#ffcc33'], ['4 h 12 min', 130, 430], ['sujet : la baguette', 56, 560]], '#1a1f2e');
const podBoard2 = board7([['LE PODCAST', 80, 120], ['ÉPISODE 312', 110, 270, '#ffcc33'], ['4 h 07 min', 130, 430], ['sujet : la baguette', 56, 560]], '#1a1f2e');
// mur des amendes (fiction) + vrai repère C8
const fineFrames = new THREE.Group(); scene.add(fineFrames);
{ const items = [['AMENDE', '50 000 €'], ['MISE EN', 'DEMEURE'], ['AMENDE', '120 000 €'], ['AMENDE', '80 000 €']]; items.forEach(([a, b], i) => { const f = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.25, .1), toon(0xd4af37, {metalness: .4, roughness: .4})); const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.0), toon(0xffffff, {map: pSign([[a, 90, 140], [b, 110, 290, '#c40012']], '#fffdf2', '#111', 600, 400)})); pl.position.z = .06; f.add(pl); f.position.set(-2.7 + (i % 2) * 2.2 + Math.floor(i / 2) * 3.2, 4.6 + (i % 2 ? -.7 : .5), 0); fineFrames.add(f); }); }
const c8Board = board7([['C8', 150, 170], ['PLUS DE', 70, 290], ['7,6 M€', 150, 440, '#ff6b6b'], ['d\'amendes cumulées', 56, 550]], '#14182a');
const canal8Board = board7([['CANAL 8', 110, 140], ['ÉCRAN NOIR', 100, 290, '#ff6b6b'], ['28 février', 70, 420], ['→ 6 juin 2025', 70, 510]], '#050505');
// boulangerie parlementaire
const parlSign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.4), toon(0xffffff, {map: pSign([['BOULANGERIE', 120, 170], ['PARLEMENTAIRE', 110, 310, '#ffcc33']], '#1f3d7a')})); scene.add(parlSign);
const parlRoom = new THREE.Group(); scene.add(parlRoom); parlRoom.position.set(0, 0, 1500);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), toon(0x8a3a2a)); fl.rotation.x = -Math.PI / 2; parlRoom.add(fl); const wallP = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), toon(0xe8dcc0)); wallP.position.set(0, 7, -9); parlRoom.add(wallP);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9; k++){ const a = -1.1 + k * .275; const rad = 6 + r * 2.2; const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, .9 + r * .5, .9), toon(0xb8202a)); b.position.set(Math.sin(a) * rad, (.9 + r * .5) / 2, Math.cos(a) * rad - 2); b.rotation.y = a; parlRoom.add(b); }
  const desk = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.8, 1.2), toon(0x6a4a2a)); desk.position.set(0, .9, -6.5); parlRoom.add(desk);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), toon(0xffffff, {map: canvasTex(300, 200, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 100, 200); c.fillStyle = '#fff'; c.fillRect(100, 0, 100, 200); c.fillStyle = '#e1000f'; c.fillRect(200, 0, 100, 200); })})); flag.position.set(-4, 6, -8.9); parlRoom.add(flag);
  for (const x of [-8, 0, 8]){ const l = new THREE.PointLight(0xfff0d8, 22, 24); l.position.set(x, 9, 2); parlRoom.add(l); } }
const amendBoard = board7([['AMENDEMENT', 90, 130], ['N° 1 247', 120, 280, '#ffcc33'], ['« baguette', 70, 400], ['bien cuite »', 70, 480], ['ADOPTÉ', 90, 600, '#7dff9a']], '#1f3d7a');
const president = makeBlocky({shirt: 0x2a2a3a, pants: 0x2a2a3a, hair: 0xb8b8b8, suit: true, tie: 0x1f3d7a, slick: true, mood: 'neutral'});
const baguettes = Array.from({length: 6}, () => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(.14, 1.3, 6, 10), toon(0xd9a050)); scene.add(b); return b; });
function holdBag(p, k){ p.userData.armR.rotation.x = -.6; p.updateMatrixWorld(true); baguettes[k].position.copy(p.localToWorld(V(.75, 2.0, .5))); baguettes[k].rotation.set(.5, p.rotation.y, .3); baguettes[k].visible = true; }
ALL.push(blackWin, podRoom, ...phonesH, ...podMics, podBoard, podBoard2, fineFrames, c8Board, canal8Board, parlSign, parlRoom, amendBoard, president, ...baguettes);
