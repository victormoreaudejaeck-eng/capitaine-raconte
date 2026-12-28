// ===================== CHOCOLATINE PARTIE 6 : appliquer le traité (État de droit, astreintes, beurre gelé) =====================
const ruleBoard = board3([['TRAITÉ « VIENNOISERIE »', 52, 110], ['RÈGLE N° 1', 84, 240], ['UN JURY DE GOÛTEURS', 60, 360], ['INDÉPENDANT', 84, 480]], '#1f3d7a');
const plBoard = board3([['POLOGNE · OCT. 2021', 58, 110], ['COUR DE JUSTICE DE L\'UE', 50, 210], ['1 MILLION €', 96, 350], ['PAR JOUR', 84, 460], ['(chambre disciplinaire des juges)', 34, 560]], '#14213d');
const huBoard6 = board3([['HONGRIE · JUIN 2024', 60, 110], ['COUR DE JUSTICE DE L\'UE', 50, 210], ['200 M€', 110, 350], ['+ 1 M€ PAR JOUR', 66, 460], ['(politique d\'asile)', 40, 560]], '#14213d');
const freezeBoard = board3([['HONGRIE · DÉC. 2022', 60, 110], ['FONDS EUROPÉENS', 62, 230], ['GELÉS', 120, 380], ['6,3 MILLIARDS €', 70, 510]], '#2a5a8a');
const scoreBoard = board3([['NOTES DU JURY', 72, 130], ['20 / 20', 150, 330], ['20 / 20', 110, 470], ['20 / 20', 80, 580]], '#8a1f2a');
const astBoard = board3([['ASTREINTE', 96, 150], ['1 CROISSANT', 96, 320], ['PAR JOUR', 96, 450], ['payé : 0', 60, 570]], '#3a2a1a');
// les cousins du maire de Ville Couque
const cousins = [0x2a2a2a, 0x3a3a3a, 0x2a2a3a].map(c => makeBlocky({shirt: c, pants: 0x1a1a1a, hair: 0xc89a5a, mood: 'smug'}));
cousins.forEach((c, i) => { const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .35), toon(0xffffff, {map: signFit([['COUSIN ' + (i + 1), 120, 170]], '#ffffff', '#111', 800, 220)})); tag.position.set(0, 2.5, .43); c.add(tag); });
// jury : table + cartons
const juryTable = new THREE.Group(); scene.add(juryTable); { const top = new THREE.Mesh(new THREE.BoxGeometry(6, .15, 1.8), toon(0x8a5a3a)); top.position.y = 1.7; juryTable.add(top); const front = new THREE.Mesh(new THREE.BoxGeometry(6, 1.1, .08), toon(0xffffff, {map: signFit([['JURY « INDÉPENDANT »', 90, 150]], '#1f3d7a', '#fff', 1024, 256)})); front.position.set(0, 1.15, .9); juryTable.add(front);
  for (let i = 0; i < 3; i++){ const card = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), toon(0xffffff, {side: THREE.DoubleSide, map: signFit([['20', 220, 260]], '#ffffff', '#c40012', 512, 340)})); card.position.set(-2 + i * 2, 3.6, .2); juryTable.add(card); juryTable.userData['c' + i] = card; } }
// cour
const court6 = new THREE.Group(); scene.add(court6); { const bench = new THREE.Mesh(new THREE.BoxGeometry(7, 2.4, 1.6), toon(0x5a3a2a)); bench.position.y = 1.2; court6.add(bench); const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.1), toon(0xffffff, {map: signFit([['COUR DES VIENNOISERIES', 80, 150]], '#14213d', '#ffd700', 1024, 220)})); sign.position.set(0, 5.6, -.9); court6.add(sign); const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), toon(0xe8dcc4)); wall.position.set(0, 4, -1); court6.add(wall); }
const judge6 = makeBlocky({shirt: 0x111111, pants: 0x111111, hair: 0xd9d9d9, mood: 'angry'}); { const col = new THREE.Mesh(new THREE.BoxGeometry(1.5, .25, .86), toon(0xffffff)); col.position.y = 2.6; judge6.add(col); }
const gavel6 = new THREE.Group(); scene.add(gavel6); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .6, 12), toon(0x6a3a1a)); h.rotation.z = Math.PI / 2; gavel6.add(h); const st = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .9, 8), toon(0x6a3a1a)); st.position.y = -.45; gavel6.add(st); }
// beurre : blocs, glace, flaque
const butter = new THREE.Group(); scene.add(butter); for (let i = 0; i < 9; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.2, .6, .7), toon(0xf6e27a)); b.position.set(-1.3 + (i % 3) * 1.3, .3 + Math.floor(i / 3) * .62, (i % 2) * .2); butter.add(b); const w = new THREE.Mesh(new THREE.BoxGeometry(1.22, .2, .72), toon(0xffffff)); w.position.copy(b.position); w.position.y += .05; butter.add(w); }
const ice = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.6, 1.8), new THREE.MeshStandardMaterial({color: 0xbfe8ff, transparent: true, opacity: .55, roughness: .05})); ice.position.y = 1.2; butter.add(ice); butter.userData.ice = ice;
const puddle = new THREE.Mesh(new THREE.CircleGeometry(3, 24), toon(0xf6e27a, {roughness: .1})); puddle.rotation.x = -Math.PI / 2; puddle.position.y = .04; scene.add(puddle);
const iceSign = new THREE.Mesh(new THREE.PlaneGeometry(3, 1), toon(0xffffff, {map: signFit([['❄️ BEURRE GELÉ', 110, 170]], '#2a5a8a', '#fff', 1024, 240)})); scene.add(iceSign);
const crPile = Array.from({length: 7}, () => { const c = croissant.clone(); scene.add(c); return c; });
const basket6 = new THREE.Group(); scene.add(basket6); { const b = new THREE.Mesh(new THREE.CylinderGeometry(.6, .45, .4, 16, 1, true), toon(0xb08040, {side: THREE.DoubleSide})); basket6.add(b); const bt = new THREE.Mesh(new THREE.CircleGeometry(.45, 16), toon(0x8a6030)); bt.rotation.x = -Math.PI / 2; bt.position.y = -.19; basket6.add(bt); }
ALL.push(basket6, ruleBoard, plBoard, huBoard6, freezeBoard, scoreBoard, astBoard, ...cousins, juryTable, court6, judge6, gavel6, butter, puddle, iceSign, ...crPile);
