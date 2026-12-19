// ===================== GLUCKSMANN PARTIE 4 : avec qui faire campagne ? =====================
const g4Sign = (lines, bg, fg = '#fff', w = 1024, h = 400) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.textAlign = 'center'; lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 60) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
const g4Plane = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, {map: tex}));
function g4Board(lines, bg, w = 6.4, h = 3.8){ const g = new THREE.Group(); scene.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(w + .3, h + .3, .2), toon(0x222222)); g.add(b); const t = g4Plane(w, h, g4Sign(lines, bg, '#fff', 1024, Math.round(1024 * h / w))); t.position.z = .11; g.add(t); return g; }
// la boussole à trois directions
const compass3 = compass.clone(true); scene.add(compass3);
{ const nd = compass3.children.find(c => c.isGroup); compass3.userData.n1 = nd; const nd2 = nd.clone(true); nd2.position.z = .24; compass3.add(nd2); compass3.userData.n2 = nd2;
  nd2.traverse(o => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0xd62828){ o.material = o.material.clone(); o.material.color.set(0x2f9e44); } });
  const lab = (txt, col, x, y, sx = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.9 * sx, .26), new THREE.MeshBasicMaterial({map: canvasTex(400, 104, (c) => { c.fillStyle = col; c.fillRect(0, 0, 400, 104); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px Inter'; c.fillText(txt, 200, 70); }), toneMapped: false})); m.position.set(x, y, .3); compass3.add(m); return m; };
  lab('ÉCOLOS', '#2f9e44', -.95, 1.15); lab('SOCIALISTES', '#e0457b', .95, 1.15, 1.2); lab('INSOUMIS', '#c9302c', 0, -1.25); }
// arrivée des écolos : panneau
const g4Green = g4Board([['FIN AOÛT 2026', 90, 110, '#d9f2c8'], ['JADOT', 150, 270], ['SE RALLIE', 110, 400]], '#2f9e44', 5.6, 3.2);
const g4Prim = g4Board([['PRIMAIRE · 11 OCTOBRE', 76, 100, '#ffd84d'], ['GAGNÉE', 120, 240], ['DÈS LE 1ER TOUR', 80, 350], ['66 %', 150, 520, '#ffd84d']], '#e0457b', 6, 3.8);
const g4Poll = new THREE.Group(); scene.add(g4Poll);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.4, .2), toon(0x222222)); g4Poll.add(b);
  const t = g4Plane(6, 4, canvasTex(1024, 682, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 682); c.textAlign = 'center'; c.fillStyle = '#ffd84d'; c.font = '900 64px Inter'; c.fillText('SONDAGES 2027', 512, 90);
    [['MÉLENCHON', '#c9302c', 600], ['GLUCKSMANN', '#e0457b', 330]].forEach(([n, col, w], i) => { const y = 230 + i * 200; c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '900 58px Inter'; c.fillText(n, 60, y); c.fillStyle = col; c.fillRect(60, y + 24, w * 1.4, 80); });
    c.textAlign = 'center'; c.fillStyle = '#bbb'; c.font = '700 34px Inter'; c.fillText('Mélenchon devant (Blick, LCP)', 512, 650); })); t.position.z = .11; g4Poll.add(t); }
// le meeting du 6 décembre
const g4Stage = new THREE.Group(); scene.add(g4Stage);
{ const st = new THREE.Mesh(new THREE.BoxGeometry(12, 1.2, 6), toon(0x2a2a3a)); st.position.y = .6; g4Stage.add(st);
  const bk = g4Plane(14, 5, g4Sign([['PARIS · 6 DÉCEMBRE', 120, 150, '#fff'], ['MEETING', 170, 330, '#ffd84d']], '#1f2a44', '#fff', 1024, 366)); bk.position.set(0, 4.2, -3.05); g4Stage.add(bk);
  const lec = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.6, .8), toon(0xe0457b)); lec.position.set(0, 2, 1.2); g4Stage.add(lec); }
// la ville insoumise d'à côté
const g4GateLfi = new THREE.Group(); scene.add(g4GateLfi);
{ const s = g4Plane(4.6, 1.5, g4Sign([['VILLE INSOUMISE', 110, 170]], '#c9302c', '#fff', 1000, 330)); s.position.y = 3.5; g4GateLfi.add(s); for (const x of [-2, 2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.2, .14), toon(0x555555)); p.position.set(x, 1.6, -.05); g4GateLfi.add(p); } }
const g4Lfi = makeBlocky({shirt: 0xc9302c, pants: 0x2a2a3a, hair: 0x8a8a8a, mood: 'smug'}); scene.add(g4Lfi);
const g4Green1 = makeBlocky({shirt: 0x2f9e44, pants: 0x3a4a6a, hair: 0x6a4a2a, mood: 'happy'}); scene.add(g4Green1);
ALL.push(compass3, g4Green, g4Prim, g4Poll, g4Stage, g4GateLfi, g4Lfi, g4Green1);
