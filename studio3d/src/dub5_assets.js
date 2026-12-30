// ===================== Dubaï 5 : le conseil des métiers à la mairie, le maire dans l'opposition =====================
const d5B = (title, tc, lines) => d4T('#111', (c) => { c.fillStyle = tc; c.font = '900 64px Inter'; c.fillText(title, 512, 100, 960); lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || '#fff'; c.font = `900 ${sz}px Inter`; c.fillText(t, 512, y, 960); }); });
Object.assign(d2BTex, {
  R119: d5B('CODE ÉLECTORAL · ART. R. 119', '#ffcc33', [['CONTESTER L\'ÉLECTION :', 64, 220], ['5 JOURS', 120, 350, '#ff8080'], ['jusqu\'à 18 h, au tribunal administratif', 52, 470, '#7be07b']]),
  STATUT: d5B('LOI DU 22 DÉCEMBRE 2025', '#ffcc33', [['STATUT DE L\'ÉLU LOCAL', 72, 220], ['indemnités des maires', 60, 330], ['des petites communes : revalorisées', 56, 420, '#7be07b'], ['(congé électif : 10 → 20 jours)', 48, 520, '#bbb']]),
  OPPO: d5B('L\'OPPOSITION MUNICIPALE', '#ffcc33', [['communes de 1 000 habitants et +', 56, 220], ['UN ESPACE D\'EXPRESSION', 70, 340], ['DANS LE BULLETIN MUNICIPAL', 64, 430, '#7be07b'], ['(depuis la loi NOTRe, 2015)', 48, 520, '#bbb']]),
  GRIEF: d5B('APRÈS LES 5 JOURS', '#ffcc33', [['NOUVEAUX GRIEFS', 90, 260], ['=', 70, 350], ['IRRECEVABLES', 100, 470, '#ff8080']]),
  Q5D: d5B('MAIRE D\'UNE PETITE VILLE', '#ffcc33', [['UN VRAI MÉTIER', 84, 250], ['BIEN PAYÉ…', 84, 350], ['OU UN ENGAGEMENT ?', 76, 480, '#7be07b']]),
});
const d5Clock = dPlane(3.6, 1.6, dSign([['JOUR 5', 90, 110, '#ffcc33'], ['17:59', 190, 330, '#ff5050']], '#111', '#fff', 900, 400)); scene.add(d5Clock);
const d5Court = new THREE.Group(); scene.add(d5Court); { const body = new THREE.Mesh(new THREE.BoxGeometry(12, 6.4, 6), toon(0xf1ece0)); body.position.y = 3.2; d5Court.add(body);
  const pedi = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.4, 12.6, 3, 1), toon(0xe4ddcc)); pedi.rotation.set(0, 0, Math.PI / 2); pedi.rotation.order = 'ZYX'; pedi.scale.set(1, 1, .35); pedi.position.set(0, 7.1, 1.6); d5Court.add(pedi);
  for (let i = 0; i < 6; i++){ const col = new THREE.Mesh(new THREE.CylinderGeometry(.32, .36, 5.6, 14), toon(0xffffff)); col.position.set(-5 + i * 2, 2.8, 3.4); d5Court.add(col); }
  const sign = dPlane(9.4, 1.2, dSign([['TRIBUNAL ADMINISTRATIF', 104, 130, '#1f3d7a']], '#ffffff', '#111', 1300, 180)); sign.position.set(0, 5.9, 3.75); d5Court.add(sign);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.4), toon(0x5a3a20)); door.position.set(0, 1.7, 3.02); d5Court.add(door);
  const step = new THREE.Mesh(new THREE.BoxGeometry(13, .4, 2), toon(0xd8d2c4)); step.position.set(0, .2, 4.2); d5Court.add(step); }
const D5_BULL = canvasTex(700, 940, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 700, 940); c.fillStyle = '#1f3d7a'; c.fillRect(0, 0, 700, 130); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('BULLETIN MUNICIPAL', 350, 85);
  c.fillStyle = '#111'; c.font = '800 36px Inter'; c.fillText('Le mot du conseil des métiers', 350, 200); c.fillStyle = '#999'; for (let i = 0; i < 5; i++) c.fillRect(70, 240 + i * 34, 560, 14);
  c.strokeStyle = '#d62828'; c.lineWidth = 8; c.strokeRect(40, 450, 620, 450); c.fillStyle = '#d62828'; c.font = '900 40px Inter'; c.fillText('TRIBUNE DE L\'OPPOSITION', 350, 510);
  c.fillStyle = '#111'; c.font = '900 64px Inter'; c.fillText('CODE PROMO', 350, 640); c.fillStyle = '#ff5fa2'; c.font = '900 78px Inter'; c.fillText('KEV50', 350, 750); c.fillStyle = '#555'; c.font = '800 34px Inter'; c.fillText('lien en bio 👇', 350, 840); });
const d5Bull = dPlane(4.2, 5.64, D5_BULL); scene.add(d5Bull);
const d5Coffee = new THREE.Group(); scene.add(d5Coffee); { for (let i = 0; i < 3; i++){ const cup = new THREE.Mesh(new THREE.CylinderGeometry(.22, .18, .45, 14), toon(0xffffff)); cup.position.set(-1.9 + i * 1.9, 2.05, .6); d5Coffee.add(cup); const cf = new THREE.Mesh(new THREE.CircleGeometry(.2, 14), toon(0x5a3a20)); cf.rotation.x = -Math.PI / 2; cf.position.set(-1.9 + i * 1.9, 2.28, .6); d5Coffee.add(cf); } }
const d5Hours = dPlane(4.6, 1.3, dSign([['CONSEIL MUNICIPAL : 5 H DU MATIN', 64, 150, '#fff']], '#d62828', '#fff', 1100, 260)); scene.add(d5Hours);
ALL.push(d5Clock, d5Court, d5Bull, d5Coffee, d5Hours);
