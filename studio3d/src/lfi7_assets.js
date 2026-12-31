// ===================== Partie 7 : la ville du mandat unique (un seul mandat, un seul métier) =====================
const uniSign = new THREE.Group(); scene.add(uniSign); { const s = rPlane(5, 1.6, rTex([['VILLE DU MANDAT UNIQUE', 84, 160, '#111'], ['un seul mandat · un seul métier · à vie', 52, 290, '#c40012']], '#ffffff', 1000, 330)); s.position.y = 3.2; uniSign.add(s); for (const x of [-2.2, 2.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 2.6, .15), toon(0x555555)); p.position.set(x, 1.3, -.05); uniSign.add(p); } }
const cumulBoard = rBoard([['EN FRANCE · LOI DU 14 FÉVRIER 2014', 56, 100, '#ffd400'], ['DEPUIS 2017 :', 80, 220, '#fff'], ['DÉPUTÉ OU MAIRE', 100, 350, '#7CFC9A'], ['plus les deux à la fois', 60, 480, '#c9d4ff']], '#1f3d7a', 6, 3.4);
const troisBoard = rBoard([['2018 · PROJET DE RÉFORME', 70, 100, '#ffd400'], ['MAX. 3 MANDATS', 100, 230, '#fff'], ['IDENTIQUES DE SUITE', 76, 340, '#fff'], ['retiré en 2019, jamais voté', 60, 470, '#ffb3b3']], '#2a1f3a', 6, 3.4);
const mexBoard = rBoard([['MEXIQUE', 100, 110, '#ffd400'], ['PRÉSIDENT : 1 SEUL MANDAT', 72, 240, '#fff'], ['6 ANS', 130, 380, '#7CFC9A'], ['réélection interdite (Constitution de 1917)', 46, 490, '#c9d4ff']], '#1f3a2a', 6, 3.4);
const q7Board = rBoard([['LIMITER LES MANDATS', 80, 120, '#ffd400'], ['SANG NEUF…', 100, 260, '#fff'], ['OU PERTE', 100, 380, '#fff'], ['D\'EXPÉRIENCE ?', 90, 490, '#ff8a8a']], '#1a1a1a', 6, 3.4);
// badges de métier (un seul !)
const badgeTex = (t, bg) => rTex([[t, 120, 170, '#fff']], bg, 700, 260);
const B7 = {maire: badgeTex('MAIRE', '#1f3d9a'), boul: badgeTex('BOULANGER', '#c8955a'), papa: badgeTex('PAPA', '#2b8a3e'), plomb: badgeTex('PLOMBIER', '#d62828'), rien: badgeTex('—', '#888888')};
function badge7(p){ const m = rPlane(1.1, .41, B7.rien); m.position.set(0, 2.25, .48); p.add(m); p.userData.badge = m; return m; }
function setBadge(p, k){ p.userData.badge.material.map = B7[k]; p.userData.badge.material.needsUpdate = true; }
// le guichet des métiers
const guichet7 = new THREE.Group(); scene.add(guichet7); { const d = new THREE.Mesh(new THREE.BoxGeometry(4, 1.6, 1.2), toon(0x8a5a3a)); d.position.y = .8; guichet7.add(d); const s = rPlane(4, 1, rTex([['GUICHET DES MÉTIERS', 90, 150, '#fff']], '#1f3d7a', 1000, 250)); s.position.set(0, 5.6, -1.6); guichet7.add(s); }
// tableau des maires (portraits débutants)
const mayorsWall = rPlane(5.4, 3.2, canvasTex(900, 540, (c) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, 900, 540); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('LES MAIRES DE LA VILLE', 450, 70);
  for (let i = 0; i < 8; i++){ const x = 70 + (i % 4) * 210, y = 120 + Math.floor(i / 4) * 200; c.fillStyle = '#d8cfb8'; c.fillRect(x, y, 160, 150); c.fillStyle = '#e8c3a0'; c.fillRect(x + 45, y + 20, 70, 70); c.fillStyle = '#111'; c.font = '800 26px Inter'; c.fillText('1er mandat', x + 80, y + 130); }
  c.fillStyle = '#c40012'; c.font = '900 40px Inter'; c.fillText('EXPÉRIENCE MOYENNE : 0 AN', 450, 520); }));
scene.add(mayorsWall);
const pipeLeak = new THREE.Group(); scene.add(pipeLeak); { const p = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, 4, 12), toon(0x9a9a9a)); p.rotation.z = Math.PI / 2; p.position.y = 2.4; pipeLeak.add(p); for (let i = 0; i < 8; i++){ const d = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), toon(0x5ab0ff, {roughness: .1})); d.position.set(.2, 2.2 - i * .28, .1); pipeLeak.add(d); } }
ALL.push(uniSign, cumulBoard, troisBoard, mexBoard, q7Board, guichet7, mayorsWall, pipeLeak);
