// ===================== 49.3 PARTIE 5 : les sages découpent le budget du maire =====================
const q5Cc30 = q2Board([['30 DÉCEMBRE 2026', 70, 110], ['BUDGET 2027', 96, 240], ['VALIDÉ', 130, 390, '#7dff9a'], ['pour l\'essentiel', 64, 520]], '#1f3a2a');
const q5Cav = q2Board([['CONSEIL CONSTITUTIONNEL', 54, 110], ['5', 200, 320, '#ffcc33'], ['« CAVALIERS »', 90, 450], ['censurés', 70, 560, '#ff6b6b']], '#14182a');
const q5Fond = q2Board([['CENSURÉ AUSSI', 74, 110], ['APL & PRIME', 90, 240, '#ffcc33'], ['D\'ACTIVITÉ', 90, 340, '#ffcc33'], ['revalorisées ou pas ?', 50, 450], ['« sans aucun critère »', 50, 540, '#ff6b6b']], '#2a1018');
const q5Q = q2Board([['DÉCOUPER UNE LOI', 74, 130], ['VOTÉE ?', 110, 260, '#ffcc33'], ['GARDE-FOU…', 84, 400], ['ou JUGES-ROIS ?', 74, 530, '#ff6b6b']], '#1a1a1a', '#fff');
// le budget du maire (version entière et version trouée)
const q5BudTex = (cut) => canvasTex(600, 840, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 600, 840); c.fillStyle = '#c40012'; c.fillRect(0, 0, 600, 100); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 50px Inter'; c.fillText('BUDGET DE LA VILLE', 300, 68);
  const rows = [['Art. 1 · Écoles', 0], ['Art. 2 · Voirie', 0], ['Art. 3 · Statue du maire', 1], ['Art. 4 · Cantine', 0], ['Art. 5 · Parking du maire', 1], ['Art. 6 · Mardi férié (anniv. du maire)', 1], ['Art. 7 · « Le maire augmente', 2], ['  ce qu\'il veut, quand il veut »', 2]];
  c.textAlign = 'left'; rows.forEach(([t, k], i) => { const y = 170 + i * 80; if (cut && k){ c.fillStyle = '#2a2018'; c.fillRect(20, y - 50, 560, 70); c.strokeStyle = '#c40012'; c.setLineDash([10, 8]); c.lineWidth = 4; c.strokeRect(20, y - 50, 560, 70); c.setLineDash([]); } else { c.fillStyle = k ? '#c40012' : '#111'; c.font = `800 ${t.length > 30 ? 30 : 36}px Inter`; c.fillText(t, 40, y); } });
  c.fillStyle = '#c40012'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText(cut ? 'CE QU\'IL EN RESTE' : 'ADOPTÉ AU TAMPON ✅', 300, 810); });
const Q5_FULL = q5BudTex(false), Q5_CUT = q5BudTex(true);
const q5Budget = new THREE.Mesh(new THREE.PlaneGeometry(3, 4.2), toon(0xffffff, {map: Q5_FULL, side: THREE.DoubleSide})); scene.add(q5Budget);
function q5Set(cut){ q5Budget.material.map = cut ? Q5_CUT : Q5_FULL; q5Budget.material.needsUpdate = true; }
// ciseaux géants
const q5Scissors = new THREE.Group(); scene.add(q5Scissors); for (const s of [-1, 1]){ const g = new THREE.Group(); const blade = new THREE.Mesh(new THREE.BoxGeometry(.18, .04, 2.2), toon(0xd8dde2, {metalness: .7, roughness: .25})); blade.position.z = 1.1; g.add(blade); const ring = new THREE.Mesh(new THREE.TorusGeometry(.32, .08, 8, 18), toon(0xc40012)); ring.rotation.x = Math.PI / 2; ring.position.z = -.4; g.add(ring); g.userData.s = s; q5Scissors.add(g); }
function snip(t){ const a = .25 + Math.abs(Math.sin(t * 6)) * .35; q5Scissors.children.forEach(g => g.rotation.y = g.userData.s * a); }
// les sages en robe
const q5Sages = [0x1a1a1a, 0x1a1a1a, 0x1a1a1a].map((c, i) => makeBlocky({shirt: c, pants: c, hair: [0xd8d8d8, 0x6a6a6a, 0x3a2614][i], slick: true, suit: true, tie: 0xffffff, mood: 'side'}));
const q5Bench = new THREE.Group(); scene.add(q5Bench); { const d = new THREE.Mesh(new THREE.BoxGeometry(8, 1.6, 1.4), toon(0x5a3a22)); d.position.y = .8; q5Bench.add(d); const s = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.3), toon(0xffffff, {map: qSign([['LES SAGES', 130, 170, '#ffcc33']], '#1a1f2e')})); s.position.set(0, 4.8, -1.2); q5Bench.add(s); }
// la statue du maire (dorée) et la place de parking réservée
const q5Statue = makeBlocky({shirt: 0xd4a017, pants: 0xd4a017, hair: 0xd4a017, slick: true, suit: true, tie: 0xd4a017, mood: 'smug'});
const q5Ped = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 2.2), toon(0xe8e4dc)); scene.add(q5Ped);
const q5Park = new THREE.Group(); scene.add(q5Park); { const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 2.4, .15), toon(0x666666)); p.position.y = 1.2; q5Park.add(p); const s = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), toon(0xffffff, {map: qSign([['P', 200, 230, '#fff'], ['RÉSERVÉ AU MAIRE', 60, 350, '#ffcc33']], '#1f6fd1', '#fff', 700, 420)})); s.position.y = 2.6; q5Park.add(s); }
q2Cmp.children.forEach(c => { const g = c.geometry && c.geometry.parameters; if (g && ((g.width === 9 && g.height === 1.8) || (g.width === 2.4 && g.depth === 12) || (g.width === 1.6 && g.height === 1.6 && g.depth === .3))) c.visible = false; });
ALL.push(q5Cc30, q5Cav, q5Fond, q5Q, q5Budget, q5Scissors, ...q5Sages, q5Bench, q5Statue, q5Ped, q5Park);
