// ===================== Centre 2 : le maire rentre à la maison et veut recentrer la montagne =====================
// montagne derrière la ville
const bcMtn = new THREE.Group(); scene.add(bcMtn); {
  const rock = new THREE.Mesh(new THREE.ConeGeometry(70, 80, 9), toon(0x7c8a6a)); rock.position.y = 40; bcMtn.add(rock);
  const snow = new THREE.Mesh(new THREE.ConeGeometry(26, 30, 9), toon(0xffffff)); snow.position.y = 66; bcMtn.add(snow);
  const r2 = new THREE.Mesh(new THREE.ConeGeometry(50, 56, 8), toon(0x6e7d60)); r2.position.set(-75, 28, 20); bcMtn.add(r2);
  const s2 = new THREE.Mesh(new THREE.ConeGeometry(17, 19, 8), toon(0xffffff)); s2.position.set(-75, 47, 20); bcMtn.add(s2);
  const r3 = new THREE.Mesh(new THREE.ConeGeometry(46, 50, 8), toon(0x75846a)); r3.position.set(78, 25, 15); bcMtn.add(r3);
  const s3 = new THREE.Mesh(new THREE.ConeGeometry(15, 17, 8), toon(0xffffff)); s3.position.set(78, 42, 15); bcMtn.add(s3);
}
bcMtn.position.set(0, 0, -170);
// tracteurs qui tirent la montagne
function bcTractor(col){ const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.1, 3), toon(col)); body.position.y = 1.3; g.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.4, 1.4), toon(0xdfeffa, {transparent: true, opacity: .55})); cab.position.set(0, 2.5, .6); g.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.7, .15, 1.6), toon(col)); roof.position.set(0, 3.25, .6); g.add(roof);
  const wheels = []; [[-.95, 1.0, .9, 1.0], [.95, 1.0, .9, 1.0], [-.9, .55, -1, .55], [.9, .55, -1, .55]].forEach(([x, y, z, r]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .5, 18), toon(0x222222)); w.rotation.z = Math.PI / 2; w.position.set(x, y, z); g.add(w); wheels.push(w); });
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 8), toon(0x333333)); pipe.position.set(.5, 2.3, -1.1); g.add(pipe);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1, 6), toon(0xc8a060)); rope.rotation.x = Math.PI / 2; g.add(rope);
  g.userData = {wheels, rope}; return g; }
const bcTractors = [0x2f8f3a, 0xc23b22, 0x2f8f3a, 0x1f5fa8, 0xc23b22, 0x2f8f3a].map(c => { const t = bcTractor(c); scene.add(t); return t; });
function bcPull(t){ bcTractors.forEach((tr, i) => { const x = (i - 2.5) * 4; tr.position.set(x, 0, -30 - Math.sin(t * 9 + i) * .08); tr.rotation.y = 0; tr.userData.wheels.forEach(w => { w.rotation.x = t * 8; }); const r = tr.userData.rope; const L = 60; r.scale.y = L; r.position.set(0, 1.2, -1.5 - L / 2); }); }
// deux bureaux : Matignon / mairie
function bcDesk(label, bg){ const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.2, .18, 1.6), toon(0x7a4a26)); top.position.y = 1.5; g.add(top);
  [[-1.4, -.6], [1.4, -.6], [-1.4, .6], [1.4, .6]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.5, .15), toon(0x5a3418)); l.position.set(x, .75, z); g.add(l); });
  const pile = new THREE.Mesh(new THREE.BoxGeometry(.8, .5, .6), toon(0xffffff)); pile.position.set(-.8, 1.85, 0); g.add(pile);
  const s = cPlane(3.6, 1.2, cSign([[label, 130, 175]], bg, '#fff', 900, 300)); s.position.set(0, 4.6, -.6); g.add(s);
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(.1, 3, .1), toon(0x444444)); p1.position.set(-1.6, 3, -.65); g.add(p1); const p2 = p1.clone(); p2.position.x = 1.6; g.add(p2);
  scene.add(g); return g; }
const bcDeskA = bcDesk('MATIGNON', '#1f3a7a'), bcDeskB = bcDesk('MAIRIE DE PAU', '#f28c28');
// valise du maire
const bcCase = new THREE.Group(); scene.add(bcCase); { const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .65, .3), toon(0x7a4520)); bcCase.add(b); const h = new THREE.Mesh(new THREE.TorusGeometry(.16, .04, 6, 12, Math.PI), toon(0x222222)); h.position.y = .33; bcCase.add(h); }
// avion de l'État
const bcJet = new THREE.Group(); scene.add(bcJet); {
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.3, 12, 8, 16), toon(0xf6f6f6)); body.rotation.x = Math.PI / 2; bcJet.add(body);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.31, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(0x1f3a7a)); nose.rotation.x = Math.PI / 2; nose.position.z = 6; nose.scale.set(1, 1, .4); bcJet.add(nose);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 9, 16, 1, true), toon(0xffffff, {map: canvasTex(512, 64, (c) => { c.fillStyle = '#f6f6f6'; c.fillRect(0, 0, 512, 64); c.fillStyle = '#1f3a7a'; c.fillRect(0, 36, 512, 10); c.fillStyle = '#d62828'; c.fillRect(0, 48, 512, 6); })})); stripe.rotation.x = Math.PI / 2; bcJet.add(stripe);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(17, .25, 2.6), toon(0xe2e2e2)); wing.position.set(0, -.5, .5); wing.rotation.y = 0; bcJet.add(wing);
  [[-.5, 0x0055a4], [0, 0xffffff], [.5, 0xef4135]].forEach(([dz, col]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(.3, 3.2, .8), toon(col)); f.position.set(0, 2.2, -6.2 + dz * 1.6); bcJet.add(f); });
  const st = new THREE.Mesh(new THREE.BoxGeometry(6, .25, 1.4), toon(0xe2e2e2)); st.position.set(0, 3.4, -6.5); bcJet.add(st);
  const eng = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 2.2, 14), toon(0xbdbdbd)); eng.rotation.x = Math.PI / 2; eng.position.set(1.6, .6, -3.6); bcJet.add(eng); const e2 = eng.clone(); e2.position.x = -1.6; bcJet.add(e2);
  for (let i = 0; i < 6; i++){ const w = new THREE.Mesh(new THREE.CircleGeometry(.22, 12), toon(0x203040)); w.position.set(1.31, .35, 3.5 - i * 1.3); w.rotation.y = Math.PI / 2; bcJet.add(w); }
  const rf = cPlane(5, .7, cSign([['RÉPUBLIQUE FRANÇAISE', 90, 110]], '#f6f6f6', '#1f3a7a', 1024, 160)); rf.position.set(1.33, .1, -.2); rf.rotation.y = Math.PI / 2; bcJet.add(rf);
}
// salle du conseil municipal
const bcCouncil = new THREE.Group(); scene.add(bcCouncil); {
  const floor = new THREE.Mesh(new THREE.BoxGeometry(22, .2, 18), toon(0xb89068)); floor.position.y = .1; bcCouncil.add(floor);
  const back = new THREE.Mesh(new THREE.BoxGeometry(22, 9, .3), toon(0xf1e6d2)); back.position.set(0, 4.5, -7); bcCouncil.add(back);
  const banner = cPlane(9, 1.8, cSign([['CONSEIL MUNICIPAL', 96, 120, '#fff'], ['16 DÉCEMBRE 2024', 70, 220, '#ffd84d']], '#1f3a7a', '#fff', 1024, 260)); banner.position.set(0, 6.6, -6.8); bcCouncil.add(banner);
  const tbl = new THREE.Mesh(new THREE.BoxGeometry(9, .25, 2.2), toon(0x6a3e20)); tbl.position.set(0, 1.55, -3.5); bcCouncil.add(tbl);
  const front = new THREE.Mesh(new THREE.BoxGeometry(9, 1.4, .12), toon(0x5a3418)); front.position.set(0, .85, -2.45); bcCouncil.add(front);
  const flagF = new THREE.Group(); [[0x0055a4, -.5], [0xffffff, 0], [0xef4135, .5]].forEach(([c, x]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.8, .04), toon(c)); s.position.set(x, 4.6, 0); flagF.add(s); }); const fp = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 5.6, 8), toon(0xc8a040)); fp.position.set(-.8, 2.8, 0); flagF.add(fp); flagF.position.set(-7, 0, -6.5); bcCouncil.add(flagF);
}
const bcGavel = new THREE.Group(); scene.add(bcGavel); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .7, 12), toon(0x6a3e20)); h.rotation.z = Math.PI / 2; bcGavel.add(h); const s = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1.1, 8), toon(0x8a5a30)); s.position.y = -.55; bcGavel.add(s); }
// chapeaux empilés : MAIRE + DÉPUTÉ
const bcHats = new THREE.Group(); mayor.add(bcHats); bcHats.position.set(0, 3.75, 0); bcHats.visible = false; {
  [['MAIRE', 0x1f3a7a], ['DÉPUTÉ', 0xd62828], ['MINISTRE', 0x222222]].forEach(([t, col], i) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(.55, .6, .55, 20), toon(col)); h.position.y = i * .6 + .27; bcHats.add(h); const b = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .06, 20), toon(col)); b.position.y = i * .6; bcHats.add(b); const l = cPlane(1.0, .3, cSign([[t, 110, 120]], '#ffffff', '#111', 512, 160)); l.position.set(0, i * .6 + .27, .62); bcHats.add(l); });
}
const bcCumul = cPlane(5.4, 1.6, cSign([['CUMUL DES MANDATS ?', 96, 120, '#111'], ['BAYROU : « POUR » (DÉC. 2024)', 62, 220, '#d62828']], '#ffffff', '#111', 1024, 280)); scene.add(bcCumul);
// urne + file
const bcUrne = new THREE.Group(); scene.add(bcUrne); {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.1), toon(0xdff1ff, {transparent: true, opacity: .45})); box.position.y = 2.05; bcUrne.add(box);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.4, 1.5, 1.1)), new THREE.LineBasicMaterial({color: 0x335577})); edges.position.y = 2.05; bcUrne.add(edges);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.5, .14, 1.2), toon(0x335577)); lid.position.y = 2.85; bcUrne.add(lid);
  const tab = new THREE.Mesh(new THREE.BoxGeometry(2.6, .12, 1.6), toon(0x8a5a30)); tab.position.y = 1.25; bcUrne.add(tab);
  [[-1.1, -.6], [1.1, -.6], [-1.1, .6], [1.1, .6]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.25, .1), toon(0x5a3418)); l.position.set(x, .62, z); bcUrne.add(l); });
  for (let i = 0; i < 9; i++){ const e = new THREE.Mesh(new THREE.BoxGeometry(.5, .02, .35), toon(0xf0e4c0)); e.position.set(-.35 + (i % 3) * .35, 1.4 + Math.floor(i / 3) * .1, -.2 + (i % 2) * .3); e.rotation.y = i; bcUrne.add(e); }
  const env = new THREE.Mesh(new THREE.BoxGeometry(.5, .35, .02), toon(0xf0e4c0)); env.position.set(0, 3.3, 0); bcUrne.add(env); bcUrne.userData.env = env;
  const s = cPlane(3, .8, cSign([['PAU · 22 MARS 2026', 100, 130]], '#1f3a7a', '#fff', 1024, 200)); s.position.set(0, 4.4, -.2); bcUrne.add(s);
}
// tableau des résultats
const bcResTex = canvasTex(1024, 760, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 760); c.textAlign = 'center'; c.fillStyle = '#ffd84d'; c.font = '900 72px Inter'; c.fillText('PAU · 2D TOUR', 512, 95); c.fillStyle = '#fff'; c.font = '700 46px Inter'; c.fillText('municipales, 22 mars 2026', 512, 155);
  const rows = [['J. MARBOT (PS)', '42,45 %', '#ff6b9a', 420], ['F. BAYROU', '41,14 %', '#f28c28', 408], ['RN', '16,41 %', '#5b8cff', 163]];
  rows.forEach(([n, v, col, w], i) => { const y = 250 + i * 150; c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '900 52px Inter'; c.fillText(n, 50, y); c.fillStyle = col; c.fillRect(50, y + 20, w * 1.3, 52); c.fillStyle = '#fff'; c.textAlign = 'right'; c.font = '900 56px Inter'; c.fillText(v, 980, y + 64); });
  c.textAlign = 'center'; c.fillStyle = '#ff6b6b'; c.font = '900 64px Inter'; c.fillText('ÉCART : 344 VOIX', 512, 725); });
const bcRes = new THREE.Group(); scene.add(bcRes); { const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.9, .2), toon(0x222222)); bcRes.add(b); const t = cPlane(6, 4.45, bcResTex); t.position.z = .11; bcRes.add(t); }
const bc344 = cPlane(5, 2.4, cSign([['344', 300, 290, '#ff3b3b']], '#ffffff', '#111', 800, 380)); scene.add(bc344);
// camion de déménagement
const bcVan = new THREE.Group(); scene.add(bcVan); {
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 5), toon(0xffffff)); box.position.set(0, 2.2, -1); bcVan.add(box);
  const cabV = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.9, 1.8), toon(0xf28c28)); cabV.position.set(0, 1.6, 2.4); bcVan.add(cabV);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(2.1, .9), toon(0x9fc8e8)); ws.position.set(0, 2.1, 3.31); bcVan.add(ws);
  [[-1.2, 2.3], [1.2, 2.3], [-1.2, -2.4], [1.2, -2.4]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .4, 16), toon(0x222222)); w.rotation.z = Math.PI / 2; w.position.set(x, .5, z); bcVan.add(w); });
  const s = cPlane(4.6, 1.3, cSign([['DÉMÉNAGEMENT', 120, 140, '#f28c28'], ['express', 70, 240, '#111']], '#ffffff', '#111', 1024, 290)); s.position.set(1.32, 2.5, -1); s.rotation.y = Math.PI / 2; bcVan.add(s);
  const s2 = s.clone(); s2.position.x = -1.32; s2.rotation.y = -Math.PI / 2; bcVan.add(s2);
  const back = cPlane(2.4, 1.0, cSign([['AU REVOIR PAU', 110, 150, '#111']], '#ffffff', '#111', 900, 260)); back.position.set(0, 2.5, -3.52); back.rotation.y = Math.PI; bcVan.add(back);
}
ALL.push(bcMtn, ...bcTractors, bcDeskA, bcDeskB, bcCase, bcJet, bcCouncil, bcGavel, bcCumul, bcUrne, bcRes, bc344, bcVan);
