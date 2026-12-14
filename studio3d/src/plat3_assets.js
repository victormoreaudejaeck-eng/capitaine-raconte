// ===================== PLATEAU TÉLÉ PARTIE 3 : le podcast candidate à la TNT (vrai appel de l'Arcom, 8/10/2026) =====================
const podBoard3 = board7([['LE PODCAST', 80, 120], ['ÉPISODE 400', 110, 270, '#ffcc33'], ['4 h par jour', 110, 430], ['sujet : la baguette', 56, 560]], '#1a1f2e');
const podBoard4 = board7([['ÉPISODE 401', 96, 130, '#ffcc33'], ['« L\'ARCOM', 84, 300], ['CONTRE', 84, 400], ['LA BAGUETTE »', 84, 500]], '#1a1f2e');
const aacBoard = board7([['ARCOM · 8 OCTOBRE 2026', 52, 90, '#cfe0ff'], ['6 FRÉQUENCES', 88, 200, '#ffcc33'], ['DE LA TNT', 70, 280, '#ffcc33'], ['6ter · L\'Équipe', 46, 380], ['RMC Découverte · RMC Life', 44, 445], ['RMC Story · TF1 Séries Films', 44, 510], ['REMISES EN JEU', 66, 610, '#7dff9a']], '#1f3d7a');
const deadlineBoard = board7([['DÉPÔT', 90, 130], ['DES DOSSIERS', 80, 230], ['avant le', 56, 330], ['15 DÉCEMBRE', 100, 460, '#ffcc33'], ['À MIDI', 90, 580, '#ff6b6b']], '#14182a');
const candBoard = board7([['EN 2024', 90, 130], ['15 fréquences', 66, 260], ['25', 190, 450, '#ffcc33'], ['candidats auditionnés', 52, 570]], '#1f3d7a');
const ceBoard = board7([['CONSEIL D\'ÉTAT', 74, 110], ['février 2024', 56, 190, '#cfe0ff'], ['PLURALISME :', 74, 310, '#ffcc33'], ['tous les intervenants', 50, 400], ['pas seulement', 50, 470], ['les politiques', 50, 540]], '#3a2a5a');
const statBoard = board7([['DANS LE PODCAST', 62, 110], ['BIEN CUITE', 70, 240], ['100 %', 130, 370, '#7dff9a'], ['PAS CUITE', 70, 480], ['0 %', 110, 600, '#ff6b6b']], '#1a1f2e');
// horloge murale 11 h 59
const wallClock = new THREE.Group(); scene.add(wallClock);
{ const face = new THREE.Mesh(new THREE.CircleGeometry(1.6, 48), toon(0xffffff, {map: canvasTex(512, 512, (c) => { c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 16; c.stroke(); c.fillStyle = '#111';
  for (let i = 0; i < 12; i++){ const a = i / 12 * Math.PI * 2; c.save(); c.translate(256 + Math.sin(a) * 205, 256 - Math.cos(a) * 205); c.rotate(a); c.fillRect(-6, -22, 12, 44); c.restore(); }
  c.lineCap = 'round'; c.lineWidth = 18; c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + Math.sin(-.5 / 12 * Math.PI * 2) * 120, 256 - Math.cos(-.5 / 12 * Math.PI * 2) * 120); c.stroke();
  c.lineWidth = 10; c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + Math.sin(-1 / 60 * Math.PI * 2) * 190, 256 - Math.cos(-1 / 60 * Math.PI * 2) * 190); c.stroke(); c.fillStyle = '#c40012'; c.beginPath(); c.arc(256, 256, 14, 0, 7); c.fill(); })}));
  face.position.z = .12; wallClock.add(face); const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, .22, 48), toon(0x222222)); rim.rotation.x = Math.PI / 2; wallClock.add(rim); }
// le dossier de 4 000 pages
const dossier = new THREE.Group(); scene.add(dossier);
{ for (let i = 0; i < 4; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, .7, 1.5), toon([0xe8dcc0, 0xd8ccb0][i % 2])); b.position.y = .35 + i * .72; b.rotation.y = (i % 2 ? .06 : -.05); b.castShadow = true; dossier.add(b); }
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(2, .62), toon(0xffffff, {map: pSign([['DOSSIER TNT', 110, 150], ['4 000 pages · la baguette', 64, 300, '#c40012']], '#fffdf2', '#111', 900, 380)})); lab.position.set(0, 2.5, .77); dossier.add(lab); }
// bâtiment de l'Arcom (façade) + guichet de dépôt
const arcomHQ = new THREE.Group(); scene.add(arcomHQ);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(14, 9, 4), toon(0xe8edf5)); b.position.y = 4.5; b.castShadow = true; arcomHQ.add(b);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), toon(0x8ab4d8)); w.position.set(-5 + k * 2.5, 5.2 + r * 2.2, 2.02); arcomHQ.add(w); }
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.3), toon(0xffffff, {map: pSign([['ARCOM', 200, 290]], '#1f6fd0', '#fff', 1024, 400)})); sign.position.set(0, 9.9, 2.02); arcomHQ.add(sign);
  const desk = new THREE.Mesh(new THREE.BoxGeometry(4, 1.3, 1.2), toon(0x4a5a7a)); desk.position.set(0, .65, 2.8); arcomHQ.add(desk);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(3.6, .9), toon(0xffffff, {map: pSign([['DÉPÔT DES DOSSIERS', 84, 240]], '#14182a', '#fff', 1024, 400)})); tag.position.set(0, 3.1, 2.05); arcomHQ.add(tag); }
// salle d'audition — z 1700
const audRoom = new THREE.Group(); scene.add(audRoom); audRoom.position.set(0, 0, 1700);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(36, 26), toon(0x3a4a6a)); fl.rotation.x = -Math.PI / 2; audRoom.add(fl); const wl = new THREE.Mesh(new THREE.PlaneGeometry(36, 14), toon(0xe8edf5)); wl.position.set(0, 7, -8); audRoom.add(wl);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.6), toon(0xffffff, {map: pSign([['ARCOM · AUDITION PUBLIQUE', 74, 250]], '#1f6fd0', '#fff', 1024, 400)})); logo.position.set(0, 9, -7.9); audRoom.add(logo);
  const panelT = new THREE.Mesh(new THREE.BoxGeometry(10, 1.4, 1.6), toon(0x2a3a5a)); panelT.position.set(0, .7, -4); audRoom.add(panelT);
  const candT = new THREE.Mesh(new THREE.BoxGeometry(8, 1.3, 1.4), toon(0x8a6a4a)); candT.position.set(0, .65, 4.4); audRoom.add(candT);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .6), toon(0xffffff, {map: pSign([['CANDIDAT : LA BOULANGERIE', 72, 250]], '#fffdf2', '#111', 1024, 400)})); plate.position.set(0, 1.0, 3.68); plate.rotation.y = Math.PI; audRoom.add(plate);
  for (const x of [-8, 0, 8]){ const l = new THREE.PointLight(0xfff0d8, 22, 24); l.position.set(x, 9, 2); audRoom.add(l); } }
const panel = [0x2a2a3a, 0x3a2a2a, 0x2a3a3a].map((s, i) => makeBlocky({shirt: s, pants: 0x1a1a22, hair: [0xb8b8b8, 0x2a1d14, 0x6a4a2a][i], suit: true, tie: [0x1f6fd0, 0x7a1f1f, 0x2a6a3a][i], slick: true, mood: 'neutral'}));
const placard = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .9), toon(0xffffff, {map: pSign([['PAS CUITE', 150, 250, '#c40012']], '#fffdf2', '#111', 800, 400)})); scene.add(placard);
const folders = Array.from({length: 6}, () => { const f = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.1, .2), toon(0x1f6fd0)); scene.add(f); return f; });
function holdFolder(p, k){ p.userData.armR.rotation.x = -.9; p.updateMatrixWorld(true); folders[k].position.copy(p.localToWorld(V(.55, 2.2, .75))); folders[k].rotation.set(0, p.rotation.y, 0); folders[k].visible = true; }
ALL.push(podBoard3, podBoard4, aacBoard, deadlineBoard, candBoard, ceBoard, statBoard, wallClock, dossier, arcomHQ, audRoom, ...panel, placard, ...folders);
