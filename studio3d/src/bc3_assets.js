// ===================== Centre 3 : l'ancien maire du centre cherche une ville… et tout penche =====================
// les maisons de la ville penchent (gauche / droite)
const BC3_Q = new THREE.Quaternion(), BC3_E = new THREE.Euler();
const BC3_TILT = town.children.filter(o => Math.abs(o.position.x) >= 8 && Math.abs(o.position.x) <= 30);
function tiltTown(a){ for (const h of BC3_TILT){ if (h.userData.ry0 === undefined) h.userData.ry0 = h.rotation.y; BC3_E.set(0, h.userData.ry0, 0); h.quaternion.setFromEuler(BC3_E); BC3_Q.setFromAxisAngle(V(0, 0, 1), a); h.quaternion.premultiply(BC3_Q); } }
// panneau d'entrée de ville
function bc3Entry(txt, col, arrow){ const g = new THREE.Group(); scene.add(g); const s = cPlane(5, 2.4, cSign([[txt, 120, 150], [arrow, 130, 320]], col, '#fff', 900, 430)); s.position.y = 3.6; g.add(s);
  for (const x of [-2.1, 2.1]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.18, 3.6, .18), toon(0xdddddd)); p.position.set(x, 1.8, -.05); g.add(p); } return g; }
const bc3SignL = bc3Entry('VILLE N° 1', '#d62828', '⬅ ⬅ ⬅');
const bc3SignR = bc3Entry('VILLE N° 2', '#1f4fa8', '➡ ➡ ➡');
// le champ parfaitement plat, pile au milieu (loin de la ville)
const bc3Field = new THREE.Group(); bc3Field.position.set(600, 0, 0); scene.add(bc3Field);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), toon(0x8fcf6a)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; bc3Field.add(g);
  const ml = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 500), toon(ORANGE)); ml.rotation.x = -Math.PI / 2; ml.position.y = .06; bc3Field.add(ml);
  const r = rng(31); for (let i = 0; i < 30; i++){ const t = new THREE.Group(); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.3, .4, 2.6), toon(0x8a5a3a)); tr.position.y = 1.3; t.add(tr); const s = new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 10), toon(0x3faa4a)); s.position.y = 3.6; s.castShadow = true; t.add(s);
    const a = r() * Math.PI * 2, d = 60 + r() * 120; t.position.set(Math.cos(a) * d, 0, Math.sin(a) * d); bc3Field.add(t); }
  const fl = new THREE.Group(); bc3Field.add(fl); fl.position.set(0, 0, -6); const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 9, 8), toon(0xdddddd)); p.position.y = 4.5; fl.add(p);
  const f = cPlane(3, 1.4, cSign([['CENTRE', 150, 260]], '#f28c28', '#fff', 800, 380)); f.position.set(1.6, 8, 0); fl.add(f);
  const sg = cPlane(4.4, 1.8, cSign([['VILLE PLATE', 110, 150], ['0 HABITANT', 120, 320, '#ffcc33']], '#2a2a3a', '#fff', 900, 400)); sg.position.set(-5, 2.6, -2); bc3Field.add(sg);
  for (const x of [-6.9, -3.1]){ const pp = new THREE.Mesh(new THREE.BoxGeometry(.18, 2.6, .18), toon(0xdddddd)); pp.position.set(x, 1.3, -2.05); bc3Field.add(pp); } }
// le grand tableau de la primaire
const bc3Prim = new THREE.Group(); scene.add(bc3Prim);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(8.4, 4.8, .25), toon(0x111111)); bc3Prim.add(b);
  const s = cPlane(8, 4.4, cSign([['GRANDE PRIMAIRE', 120, 130, '#f28c28'], ['« tous ceux qui rejettent', 80, 260], ['les extrêmes »', 80, 350], ['fin janvier · début février', 62, 460, '#ffcc33']], '#1f2a44', '#fff', 1100, 520)); s.position.z = .14; bc3Prim.add(s);
  for (const x of [-3.6, 3.6]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 7, .25), toon(0x666666)); p.position.set(x, -2.6, -.1); bc3Prim.add(p); } }
// la liste des noms cités
const bc3Names = new THREE.Group(); scene.add(bc3Names);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(7.4, 7.6, .25), toon(0x111111)); bc3Names.add(b);
  const names = ['CAZENEUVE', 'BARNIER', 'BERTRAND', 'LE MAIRE', 'BAROIN', 'BRAUN-PIVET'];
  const s = cPlane(7, 7.2, canvasTex(900, 926, (c) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, 900, 926); c.fillStyle = '#f28c28'; c.fillRect(0, 0, 900, 130); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 76px Inter, sans-serif'; c.fillText('LES NOMS CITÉS', 450, 92);
    c.fillStyle = '#1f2a44'; c.font = '900 70px Inter, sans-serif'; names.forEach((n, i) => { c.fillText(n, 450, 222 + i * 98); }); c.fillStyle = '#c2273d'; c.font = '900 64px Inter, sans-serif'; c.fillText('+ THIERRY BRETON ?', 450, 860); }));
  s.position.z = .14; bc3Names.add(s); for (const x of [-3.2, 3.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 6, .25), toon(0x666666)); p.position.set(x, -6, -.1); bc3Names.add(p); } }
// la lettre de réponse
const bc3Letter = cPlane(1.5, 2.0, canvasTex(600, 800, (c) => { c.fillStyle = '#fbf8f0'; c.fillRect(0, 0, 600, 800); c.strokeStyle = '#c8c0b0'; c.lineWidth = 3; c.strokeRect(14, 14, 572, 772); c.fillStyle = '#1f2a44'; c.textAlign = 'center';
  c.font = '900 56px Inter, sans-serif'; c.fillText('RÉPONSE', 300, 110); c.font = '900 70px Inter, sans-serif'; c.fillText('« Très', 300, 300); c.fillText('honoré »', 300, 380); c.fillStyle = '#c2273d'; c.font = '900 56px Inter, sans-serif'; c.fillText('…mais pas', 300, 540); c.fillText('candidat.', 300, 610); }));
bc3Letter.material.side = THREE.DoubleSide; scene.add(bc3Letter);
// la télé (13 décembre)
const bc3Tv = new THREE.Group(); scene.add(bc3Tv);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.9, .4), toon(0x1a1a1a)); bc3Tv.add(b);
  const s = cPlane(6, 3.5, canvasTex(1024, 600, (c) => { const g = c.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#2a4a8a'); g.addColorStop(1, '#14264a'); c.fillStyle = g; c.fillRect(0, 0, 1024, 600);
    c.fillStyle = '#d62828'; c.fillRect(0, 0, 1024, 92); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 58px Inter, sans-serif'; c.fillText('LCI · 13 DÉCEMBRE 2026', 512, 66);
    c.font = '900 72px Inter, sans-serif'; c.fillText('« D\'ici quelques semaines,', 512, 250); c.fillText('j\'aurai mon candidat »', 512, 345);
    c.fillStyle = '#f28c28'; c.fillRect(0, 470, 1024, 130); c.fillStyle = '#fff'; c.font = '900 56px Inter, sans-serif'; c.fillText('PRÉSIDENTIELLE 2027', 512, 556); }));
  s.position.z = .21; bc3Tv.add(s); const st = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.6, .6), toon(0x333333)); st.position.y = -2.7; bc3Tv.add(st); }
const bc3Couch = new THREE.Group(); scene.add(bc3Couch);
{ const m = toon(0xc2273d); const seat = new THREE.Mesh(new THREE.BoxGeometry(5.4, .9, 1.8), m); seat.position.y = .9; bc3Couch.add(seat); const back = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.8, .5), m); back.position.set(0, 1.9, -.75); bc3Couch.add(back);
  for (const x of [-2.6, 2.6]){ const a = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.4, 1.8), m); a.position.set(x, 1.3, 0); bc3Couch.add(a); } }
// la balançoire à bascule, pile au centre
const bc3Saw = new THREE.Group(); scene.add(bc3Saw);
{ const piv = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.6, 3), toon(0x888888)); piv.position.y = .8; bc3Saw.add(piv);
  const plank = new THREE.Group(); plank.position.y = 1.65; bc3Saw.add(plank); const pl = new THREE.Mesh(new THREE.BoxGeometry(12, .3, 1.2), toon(ORANGE)); plank.add(pl);
  for (const x of [-5.6, 5.6]){ const h = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.2, .9), toon(0x555555)); h.position.set(x, .7, 0); plank.add(h); }
  const lab = cPlane(3, .8, cSign([['CENTRE', 120, 150]], '#ffffff', '#f28c28', 700, 220)); lab.position.set(0, .1, .62); plank.add(lab); bc3Saw.userData.plank = plank; }
ALL.push(bc3SignL, bc3SignR, bc3Field, bc3Prim, bc3Names, bc3Letter, bc3Tv, bc3Couch, bc3Saw);
