// ===================== MÉLENCHON PARTIE 4 : la résidence fiscale (182 jours) =====================
Object.assign(B3, {
  days: jSign([['DOMICILE FISCAL', 92, 130], ['plus de 6 mois par an en France', 54, 240], ['183 JOURS', 190, 420, '#f0cf5a'], ['= séjour principal · art. 4 B du CGI', 44, 545]], '#1a3a6a'),
  crit: jSign([["PAS QUE LES JOURS", 84, 120], ['• le foyer', 64, 240], ['• l\'activité principale', 64, 330], ['• le centre des intérêts économiques', 52, 420], ['UN SEUL SUFFIT', 92, 550, '#f0cf5a']], '#2f6b4a'),
  cae: jSign([['EXIL FISCAL', 100, 130], ['hausses d\'impôts de 2013', 58, 230], ['≈ 350', 200, 410, '#f0cf5a'], ['ménages partis en plus, au pire · CAE', 44, 540]], '#4a1a1a'),
  ps: jSign([['BUDGET 2027', 110, 150], ['LE PS : « TAXE ZUCMAN »', 74, 300, '#f0cf5a'], ['ou censure', 90, 450]], '#8a1a3a'),
  budget: jSign([['18 DÉCEMBRE 2026', 76, 130], ['BUDGET 2027 ADOPTÉ', 84, 260], ['SANS', 150, 420, '#ff5a5a'], ['la taxe Zucman', 72, 540]], '#2a1f3a'),
  question4: jSign([['TAXER SELON', 100, 130], ['LA NATIONALITÉ ?', 100, 250], ['comme les États-Unis', 62, 370], ['OUI ou NON', 130, 520, '#f0cf5a']], '#1a1a1a'),
});
// compteur de jours à l'entrée de la ville
const DAYTEX = { d182: jSign([['JOURS CETTE ANNÉE', 70, 140], ['182', 300, 470, '#7dff8a']], '#0a140c', '#7dff8a', 1024, 600), d365: jSign([['JOURS CETTE ANNÉE', 70, 140], ['365', 300, 470, '#ffb000']], '#0a140c', '#ffb000', 1024, 600) };
const dayCounter = new THREE.Group(); scene.add(dayCounter);
{ const box = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.8, .4), toon(0x2a2a2a)); box.position.y = 4.4; box.castShadow = true; dayCounter.add(box);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), new THREE.MeshBasicMaterial({map: DAYTEX.d182})); scr.position.set(0, 4.4, .21); dayCounter.add(scr); dayCounter.userData.scr = scr;
  for (const x of [-1.8, 1.8]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 3, .2), toon(0x555555)); l.position.set(x, 1.5, 0); dayCounter.add(l); } }
function setDays(k){ dayCounter.userData.scr.material.map = DAYTEX[k]; dayCounter.userData.scr.material.needsUpdate = true; }
// le code des impôts
const cgi = new THREE.Group(); scene.add(cgi);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.2, .35), [toon(0xf2efe6), toon(0x8a1a1a), toon(0x8a1a1a), toon(0x8a1a1a), toon(0xffffff, {map: jSign([['CODE', 150, 200], ['GÉNÉRAL', 120, 340], ['DES IMPÔTS', 110, 470]], '#8a1a1a', '#f0cf5a', 640, 640)}), toon(0x8a1a1a)]); cgi.add(b); }
// téléphone
const phone4 = new THREE.Mesh(new THREE.BoxGeometry(.3, .55, .06), toon(0x111111)); scene.add(phone4);
ALL.push(dayCounter, cgi, phone4);
