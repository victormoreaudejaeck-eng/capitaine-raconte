
// ===================== Dans cette ville, tout se fait « en même temps » =====================
const mSign2 = (lines, bg, fg = '#fff', w = 1024, h = 400) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.textAlign = 'center'; lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 60) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
const mPlane = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, {map: tex}));
// feu rouge ET vert
const bothLight = new THREE.Group(); scene.add(bothLight); { const pole = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 4.6, 10), toon(0x333333)); pole.position.y = 2.3; bothLight.add(pole); const box = new THREE.Mesh(new THREE.BoxGeometry(1, 2.6, .7), toon(0x1a1a1a)); box.position.y = 5.6; bothLight.add(box);
  [[0xff2a2a, 6.4], [0x553300, 5.6], [0x22ff66, 4.8]].forEach(([c, y]) => { const l = new THREE.Mesh(new THREE.CircleGeometry(.32, 20), new THREE.MeshBasicMaterial({color: c})); l.position.set(0, y, .36); bothLight.add(l); }); }
// panneau de la boulangerie : ouvert ET fermé
const openSign = mPlane(3.2, 1.2, canvasTex(800, 300, (c) => { c.fillStyle = '#2b8a3e'; c.fillRect(0, 0, 400, 300); c.fillStyle = '#c40012'; c.fillRect(400, 0, 400, 300); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 92px Inter'; c.fillText('OUVERT', 200, 185); c.fillText('FERMÉ', 600, 185); }));
scene.add(openSign);
// panneau « de gauche ET de droite »
const lrSign = mPlane(4.4, 1.4, canvasTex(1000, 320, (c) => { c.fillStyle = '#d62828'; c.fillRect(0, 0, 500, 320); c.fillStyle = '#1f3d7a'; c.fillRect(500, 0, 500, 320); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 84px Inter'; c.fillText('⬅ GAUCHE', 250, 190); c.fillText('DROITE ➡', 750, 190); }));
scene.add(lrSign);
// passage piéton + trottoir d'en face
const crosswalk = new THREE.Group(); scene.add(crosswalk); { for (let i = 0; i < 9; i++){ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 9), toon(0xffffff)); s.rotation.x = -Math.PI / 2; s.position.set(-8 + i * 2, .09, 0); crosswalk.add(s); } }
const cvTag = mPlane(.9, .55, mSign2([['CV', 200, 270, '#111']], '#ffffff', '#111', 400, 320)); scene.add(cvTag);
const jobSign = new THREE.Group(); scene.add(jobSign); { const s = mPlane(4.2, 1.4, mSign2([['EMPLOIS', 110, 150, '#fff'], ['de l\'autre côté de la rue ➡', 60, 280, '#ffd400']], '#1f3d7a', '#fff', 1000, 340)); s.position.y = 4.2; jobSign.add(s); const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 3.4, .15), toon(0x555555)); p.position.y = 1.7; jobSign.add(p); }
// conseil municipal : dissolution
const council = new THREE.Group(); scene.add(council); { const fl = new THREE.Mesh(new THREE.BoxGeometry(18, .2, 10), toon(0x8a6a4a)); council.add(fl); const wall = new THREE.Mesh(new THREE.BoxGeometry(18, 8, .2), toon(0xe8dcc0)); wall.position.set(0, 4, -5); council.add(wall);
  const ban = mPlane(9, 1.4, mSign2([['CONSEIL MUNICIPAL', 110, 250, '#111']], '#f2e6c8', '#111', 1024, 330)); ban.position.set(0, 6.4, -4.88); council.add(ban);
  council.userData.seats = []; for (let i = 0; i < 12; i++){ const s = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1, 1.2), toon(i < 4 ? 0xd62828 : i < 8 ? 0xf2b705 : 0x1f3d7a)); s.position.set(-7.5 + (i % 6) * 3, .6, -1 + Math.floor(i / 6) * 2.6); council.add(s); council.userData.seats.push(s); } }
const resultBoard = mPlane(5.6, 2.8, mSign2([['RÉSULTAT', 90, 100, '#ffcc33'], ['ENCORE PLUS', 110, 230], ['DIVISÉ', 130, 380, '#ff6b6b']], '#111', '#fff', 1024, 440)); scene.add(resultBoard);
const macBadge = mPlane(1.2, .35, canvasTex(600, 180, (c) => { c.fillStyle = '#d62828'; c.fillRect(0, 0, 300, 180); c.fillStyle = '#1f3d7a'; c.fillRect(300, 0, 300, 180); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 64px Inter'; c.fillText('EN MÊME TEMPS', 300, 115); })); mayor.add(macBadge); macBadge.position.set(0, 2.5, .43); macBadge.visible = false;
ALL.push(bothLight, openSign, lrSign, crosswalk, cvTag, jobSign, council, resultBoard);
