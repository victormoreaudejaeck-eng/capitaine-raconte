// ===================== Vélo 5 : le député RN en campagne… en vélo-cargo =====================
const v5B = (title, tc, lines, bg = '#1f3d7a') => v4T(bg, (c) => { c.fillStyle = tc; c.font = '900 62px Inter'; c.fillText(title, 512, 100, 960); lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || '#fff'; c.font = `900 ${sz}px Inter`; c.fillText(t, 512, y, 960); }); });
Object.assign(v2BTex, {
  PARR: v5B('PRÉSIDENTIELLE', '#ffcc33', [['500 PARRAINAGES', 100, 230], ['D\'ÉLUS', 90, 330], ['d\'au moins 30 départements', 54, 440, '#7be07b'], ['(noms publiés depuis 2017)', 48, 530, '#bbb']]),
  CC26: v5B('21 MAI 2026', '#ffcc33', [['SUPPRESSION DES ZFE', 76, 220], ['CENSURÉE', 110, 340, '#ff8080'], ['par le Conseil constitutionnel', 52, 440], ['« cavalier » dans une loi de simplification', 44, 520, '#bbb']]),
  BONUS: v5B('BONUS VÉLO DE L\'ÉTAT', '#ffcc33', [['SUPPRIMÉ', 120, 260, '#ff8080'], ['début 2025', 80, 370], ['(décret du 29 novembre 2024)', 50, 480, '#bbb']]),
  Q5V: v5B('SUPPRIMER LES ZFE ?', '#ffcc33', [['LIBERTÉ POUR', 84, 250], ['LES AUTOMOBILISTES…', 72, 340], ['OU RECUL POUR LA SANTÉ ?', 64, 470, '#7be07b']]),
});
const v5Slogan = vPlane(1.4, .5, vSign([['« POUR LES FAMILLES ! »', 84, 130, '#fff']], '#1f3d7a', '#fff', 1000, 200));
const v5Sheet = vPlane(2.4, 3.2, canvasTex(600, 800, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 600, 800); c.fillStyle = '#1f3d7a'; c.fillRect(0, 0, 600, 110); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 54px Inter'; c.fillText('PARRAINAGES', 300, 75);
  c.textAlign = 'left'; c.fillStyle = '#111'; c.font = '800 34px Inter'; [['Maman de Léa', 'parent'], ['Papa de Tom', 'parent'], ['Mamie Josette', 'parent'], ['La boulangère', 'parent'], ['Le livreur', 'parent'], ['Mme la directrice', 'parent']].forEach(([n, q], i) => { c.fillStyle = '#111'; c.fillText('✍️ ' + n, 30, 180 + i * 92); c.fillStyle = '#d62828'; c.textAlign = 'right'; c.fillText(q, 570, 180 + i * 92); c.textAlign = 'left'; });
  c.fillStyle = '#d62828'; c.font = '900 44px Inter'; c.textAlign = 'center'; c.fillText('ÉLUS : 0', 300, 760); }));
scene.add(v5Sheet);
const v5Table = new THREE.Group(); scene.add(v5Table); { const top = new THREE.Mesh(new THREE.BoxGeometry(3.2, .15, 1.4), toon(0xc8955a)); top.position.y = 1.5; v5Table.add(top); for (const x of [-1.4, 1.4]) for (const z of [-.55, .55]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.5, .12), toon(0x8a5a30)); l.position.set(x, .75, z); v5Table.add(l); }
  const cl = vPlane(3.2, 1.0, vSign([['SIGNEZ ICI ✍️', 110, 150, '#fff']], '#1f3d7a', '#fff', 1000, 260)); cl.position.set(0, 1.0, .72); v5Table.add(cl); }
const mom5 = makeBlocky({shirt: 0xff5fa2, pants: 0x3a5a8a, hair: 0x4a2a14, mood: 'angry'});
const v5Mairie = vPlane(4.4, 1.5, vSign([['MAIRIE', 130, 150, '#1f3d7a'], ['ville du vélo 🚲', 70, 270, '#2b8a3e']], '#ffffff', '#111', 900, 310)); scene.add(v5Mairie);
ALL.push(v5Sheet, v5Table, mom5, v5Mairie);
