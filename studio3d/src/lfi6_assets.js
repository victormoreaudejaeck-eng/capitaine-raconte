// ===================== Partie 6 : la ville des élus révocables à tout moment =====================
function sash6(p){ const tex = canvasTex(64, 256, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 22, 256); c.fillStyle = '#ffffff'; c.fillRect(21, 0, 22, 256); c.fillStyle = '#e1000f'; c.fillRect(42, 0, 22, 256); });
  const s = new THREE.Mesh(new THREE.BoxGeometry(.34, 2.0, .06), toon(0xffffff, {map: tex})); s.position.set(0, 2.05, .44); s.rotation.z = .62; p.add(s); return s; }
const revSign = new THREE.Group(); scene.add(revSign); { const s = rPlane(5, 1.6, rTex([['VILLE DES ÉLUS RÉVOCABLES', 76, 160, '#111'], ['une pétition et hop : dehors', 60, 290, '#c40012']], '#ffffff', 1000, 330)); s.position.y = 4.2; revSign.add(s); for (const x of [-2.2, 2.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 3.6, .15), toon(0x555555)); p.position.set(x, 1.8, -.05); revSign.add(p); } }
const calBoard = rBoard([['CALIFORNIE · 7 OCT. 2003', 70, 100, '#ffd400'], ['GOUVERNEUR RÉVOQUÉ', 84, 220, '#fff'], ['OUI : 55,4 %', 110, 360, '#ff8a8a'], ['135 CANDIDATS POUR LE REMPLACER', 54, 480, '#c9d4ff']], '#1f3d7a', 6, 3.4);
const venBoard = rBoard([['VENEZUELA · 15 AOÛT 2004', 70, 100, '#ffd400'], ['RÉFÉRENDUM RÉVOCATOIRE', 78, 220, '#fff'], ['CHÁVEZ RESTE', 110, 360, '#7CFC9A'], ['≈ 59 % CONTRE LA RÉVOCATION', 60, 480, '#c9d4ff']], '#1b1b1b', 6, 3.4);
const lfiBoard = rBoard([['EN FRANCE', 90, 100, '#fff'], ['« L\'AVENIR EN COMMUN » (LFI) :', 58, 210, '#c9d4ff'], ['RÉFÉRENDUM RÉVOCATOIRE', 82, 330, '#ffd400'], ['proposé, jamais adopté', 60, 460, '#ffb3b3']], '#8a1c3a', 6, 3.4);
const newsomBoard = rBoard([['CALIFORNIE · 2021', 80, 110, '#ffd400'], ['NOUVELLE TENTATIVE', 84, 240, '#fff'], ['LE GOUVERNEUR RESTE', 84, 360, '#7CFC9A'], ['NON : 61,9 %', 90, 480, '#c9d4ff']], '#1f3d7a', 6, 3.4);
// pétition sur écritoire
const petition = new THREE.Group(); scene.add(petition); { const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, .06), toon(0x8a5a3a)); petition.add(b); const p = rPlane(.95, 1.25, rTex([['PÉTITION', 110, 120, '#c40012'], ['RÉVOQUONS', 80, 260, '#111'], ['LE MAIRE', 80, 360, '#111'], ['✍ ✍ ✍ ✍', 90, 520, '#1f3d7a'], ['✍ ✍ ✍ ✍', 90, 640, '#1f3d7a']], '#fffdf2', 600, 760)); p.position.z = .04; petition.add(p); const clip = new THREE.Mesh(new THREE.BoxGeometry(.5, .14, .1), toon(0xaaaaaa, {metalness: .6})); clip.position.set(0, .72, .05); petition.add(clip); }
const stampRev = rPlane(3.6, 1.1, rTex([['RÉVOQUÉ', 170, 190, '#c40012']], 'rgba(0,0,0,0)', 900, 260)); stampRev.material.transparent = true; scene.add(stampRev);
// la mairie
const mairie6 = new THREE.Group(); scene.add(mairie6); { const b = new THREE.Mesh(new THREE.BoxGeometry(12, 7, 6), toon(0xf2e8d4)); b.position.set(0, 3.5, -3); mairie6.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(12.6, .5, 6.6), toon(0x4a5a7a)); r.position.set(0, 7.2, -3); mairie6.add(r);
  const s = rPlane(5, 1.1, rTex([['MAIRIE', 150, 170, '#fff']], '#1f3d7a', 900, 220)); s.position.set(0, 5.6, .02); mairie6.add(s); const d = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), toon(0x5a3a2a)); d.position.set(0, 1.6, .02); mairie6.add(d);
  const cnt = rPlane(3.6, 1.0, rTex([['MAIRES CETTE SEMAINE : 7', 74, 140, '#111']], '#ffd400', 1000, 240)); cnt.position.set(0, 4.0, .03); mairie6.add(cnt);
  for (const x of [-4.4, 4.4]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.6), toon(0x8ac4e8)); w.position.set(x, 3.4, .02); mairie6.add(w); } }
// les maires successifs
const mayorsR = [[0x2a2a3a, 0x6a6a6a, 'smug'], [0x5a2a3a, 0x2a1d14, 'happy'], [0x2a4a3a, 0xd9b36a, 'smug']].map(([s, h, m]) => { const p = makeBlocky({shirt: s, pants: s, hair: h, suit: true, tie: 0xc2273d, mood: m}); sash6(p); return p; });
const meSash = sash6(me); meSash.visible = false;
const piscine = rPlane(3.2, 1.0, rTex([['🏊 PISCINE : FERMÉE', 90, 150, '#fff']], '#1f6fd1', 1000, 240)); scene.add(piscine);
const meteo = rPlane(3.2, 1.0, rTex([['🌧️ DEMAIN : PLUIE', 100, 150, '#111']], '#e8eef8', 1000, 240)); scene.add(meteo);
ALL.push(revSign, calBoard, venBoard, lfiBoard, newsomBoard, petition, stampRev, mairie6, ...mayorsR, piscine, meteo);
