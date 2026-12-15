// ===================== 49.3 PARTIE 3 : on enterre le tampon… pour de bon ? =====================
// cimetière — z 1700
const q3Cem = new THREE.Group(); scene.add(q3Cem); q3Cem.position.set(0, 0, 1700);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), toon(0x7fbf6a)); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; q3Cem.add(gr);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(3, 60), toon(0xd8c9a6)); path.rotation.x = -Math.PI / 2; path.position.set(-6, .02, 0); q3Cem.add(path);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(60, 1.6, .6), toon(0xcfc6b4)); wall.position.set(0, .8, -14); q3Cem.add(wall);
  for (let i = 0; i < 9; i++){ const x = -24 + i * 6; const cy = new THREE.Mesh(new THREE.ConeGeometry(.9, 6, 10), toon(0x2f6b3a)); cy.position.set(x, 4, -12.5); cy.castShadow = true; q3Cem.add(cy); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.15, .2, 1.2, 8), toon(0x5a3a22)); tr.position.set(x, .6, -12.5); q3Cem.add(tr); }
  const stones = [[-12, -8], [-9, -8], [9, -8], [12, -8], [-12, -3], [12, -3], [9, -3], [-9, -3], [15, -6], [-15, -6]];
  stones.forEach(([x, z], i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, .35), toon([0xb8b4ac, 0xa8a49c, 0xc4bfb4][i % 3])); b.position.y = .75; g.add(b); const top = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .35, 16, 1, false, Math.PI / 2, Math.PI), toon([0xb8b4ac, 0xa8a49c, 0xc4bfb4][i % 3])); top.rotation.set(Math.PI / 2, 0, 0); top.position.y = 1.5; g.add(top); const cr = new THREE.Mesh(new THREE.BoxGeometry(.5, .1, .05), toon(0x6a6660)); cr.position.set(0, 1.1, .19); g.add(cr); g.position.set(x, 0, z); q3Cem.add(g); });
}
// la fosse + le tas de terre + la tombe du 49.3 (au centre, z local 0)
const q3Pit = new THREE.Group(); q3Cem.add(q3Pit);
{ const hole = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.6), toon(0x2a1a10)); hole.rotation.x = -Math.PI / 2; hole.position.y = .03; q3Pit.add(hole);
  const rim = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.3, 4, 1), toon(0x5a3a22)); rim.rotation.set(-Math.PI / 2, 0, Math.PI / 4); rim.scale.set(1, 1.5, 1); rim.position.y = .04; q3Pit.add(rim);
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(0x6a4428)); mound.scale.set(1, .6, 1.3); mound.position.set(2.8, 0, 0); q3Pit.add(mound); }
const q3Tomb = new THREE.Group(); q3Cem.add(q3Tomb); q3Tomb.position.set(0, 0, -2.4);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.4, .45), toon(0xd8d4cc)); b.position.y = 1.2; b.castShadow = true; q3Tomb.add(b);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .45, 20, 1, false, Math.PI / 2, Math.PI), toon(0xd8d4cc)); top.rotation.set(Math.PI / 2, 0, 0); top.position.y = 2.4; q3Tomb.add(top);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.6), toon(0xffffff, {map: canvasTex(420, 520, (c) => { c.fillStyle = '#e8e4dc'; c.fillRect(0, 0, 420, 520); c.fillStyle = '#2a2620'; c.textAlign = 'center'; c.font = '900 50px Inter'; c.fillText('ICI REPOSE', 210, 90); c.strokeStyle = '#c40012'; c.lineWidth = 12; c.beginPath(); c.arc(210, 220, 90, 0, 7); c.stroke(); c.fillStyle = '#c40012'; c.font = '900 72px Inter'; c.fillText('49.3', 210, 246); c.fillStyle = '#2a2620'; c.font = '900 52px Inter'; c.fillText('1958 – 2026', 210, 380); c.font = 'italic 700 36px Inter'; c.fillText('promis, juré', 210, 460); })})); pl.position.set(0, 1.75, .235); q3Tomb.add(pl); }
// cercueil (couvercle ouvrable) + tréteaux
const q3Coffin = new THREE.Group(); scene.add(q3Coffin);
{ const box = new THREE.Mesh(new THREE.BoxGeometry(1.5, .8, 3.0), toon(0x6a3a1a)); box.position.y = .4; box.castShadow = true; q3Coffin.add(box);
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 2.8), toon(0xf4e8f0)); inner.rotation.x = -Math.PI / 2; inner.position.y = .81; q3Coffin.add(inner);
  const lid = new THREE.Group(); lid.position.set(-.75, .82, 0); q3Coffin.add(lid); const lm = new THREE.Mesh(new THREE.BoxGeometry(1.5, .14, 3.0), toon(0x7a4a24)); lm.position.x = .75; lid.add(lm);
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), toon(0xffffff, {map: qSign([['49.3', 150, 250, '#c40012']], '#f4ecd8', '#111', 400, 400), side: THREE.DoubleSide})); cross.rotation.x = -Math.PI / 2; cross.position.set(.75, .08, -.6); lid.add(cross);
  q3Coffin.userData.lid = lid; }
const q3Stamp = bigStamp.clone(true); scene.add(q3Stamp);
const q3Trestle = new THREE.Group(); scene.add(q3Trestle); for (const z of [-1, 1]){ const t = new THREE.Mesh(new THREE.BoxGeometry(1.8, .12, .3), toon(0x3a3a3a)); t.position.set(0, 1.2, z); q3Trestle.add(t); for (const x of [-.7, .7]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.2, .1), toon(0x3a3a3a)); l.position.set(x, .6, z); q3Trestle.add(l); } }
// trompettes de la fanfare
const q3Horns = Array.from({length: 3}, () => { const g = new THREE.Group(); const tube = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.0, 10), toon(0xe0b040, {metalness: .5, roughness: .3})); tube.rotation.x = Math.PI / 2; tube.position.z = .5; g.add(tube); const bell = new THREE.Mesh(new THREE.ConeGeometry(.32, .5, 16, 1, true), toon(0xe0b040, {metalness: .5, roughness: .3, side: THREE.DoubleSide})); bell.rotation.x = -Math.PI / 2; bell.position.z = 1.15; g.add(bell); scene.add(g); return g; });
// pelle
const q3Shovel = new THREE.Group(); scene.add(q3Shovel);
{ const st = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 2.4, 8), toon(0x8a5a2a)); st.position.y = 1.2; q3Shovel.add(st); const bl = new THREE.Mesh(new THREE.BoxGeometry(.6, .7, .06), toon(0x9aa4ac, {metalness: .6, roughness: .35})); bl.position.y = -.1; q3Shovel.add(bl); const hd = new THREE.Mesh(new THREE.BoxGeometry(.5, .1, .1), toon(0x2a2a2a)); hd.position.y = 2.4; q3Shovel.add(hd); }
const q3Dirt = Array.from({length: 10}, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), toon(0x6a4428)); scene.add(d); return d; });
// lune + halo du tampon
const q3Moon = new THREE.Mesh(new THREE.CircleGeometry(4, 32), new THREE.MeshBasicMaterial({color: 0xfff6d0, fog: false, toneMapped: false})); scene.add(q3Moon);
const q3Glow = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), new THREE.MeshBasicMaterial({color: 0xff4040, transparent: true, opacity: .35, toneMapped: false, depthWrite: false})); scene.add(q3Glow);
// grand livre « CONSTITUTION »
const q3Book = new THREE.Group(); scene.add(q3Book);
{ const cv = toon(0x1f3d9a); const L = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.0, .08), cv); L.position.set(-.76, 0, 0); L.rotation.y = .25; q3Book.add(L); const R = L.clone(); R.position.x = .76; R.rotation.y = -.25; q3Book.add(R);
  const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.85), toon(0xffffff, {map: qSign([['ARTICLE', 70, 90, '#111'], ['49', 170, 270, '#c40012'], ['alinéa 3', 60, 370, '#111']], '#fffdf2', '#111', 420, 440)})); pg.position.set(.72, 0, .09); pg.rotation.y = -.25; q3Book.add(pg);
  const pg2 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.85), toon(0xffffff, {map: qSign([['CONSTI-', 80, 170, '#111'], ['TUTION', 80, 270, '#111'], ['1958', 60, 380, '#1f3d9a']], '#fffdf2', '#111', 420, 440)})); pg2.position.set(-.72, 0, .09); pg2.rotation.y = .25; q3Book.add(pg2); }
// panneaux
const q3LecBoard = q2Board([['OCTOBRE 2025', 74, 120], ['LECORNU', 120, 270, '#ffcc33'], ['RENONCE', 100, 400], ['au 49.3', 80, 530, '#ff6b6b']], '#14182a');
const q3JanBoard = q2Board([['JANVIER 2026', 74, 120], ['BUDGET 2026', 80, 240], ['3 FOIS', 150, 410, '#ff6b6b'], ['le 49.3', 80, 540]], '#1a1f2e');
const q3RuleBoard = q2Board([['RÉVISION DE 2008', 64, 110], ['1 SEUL 49.3', 104, 250, '#ffcc33'], ['par session', 70, 360], ['SAUF BUDGETS', 84, 500, '#ff6b6b']], '#1f2a24');
const q3CcBoard = q2Board([['CENSURE', 110, 120], ['CONSTRUCTIVE', 84, 240, '#ffcc33'], ['modèle allemand', 60, 360], ['proposée par le MoDem', 46, 470], ['automne 2026', 50, 560]], '#1f3d7a');
const q3RnBoard = q2Board([['BUDGET DE LA SÉCU', 64, 110], ['DÉCEMBRE 2026', 60, 210], ['LE RN', 120, 360, '#ffcc33'], ['NE CENSURE PAS', 74, 500, '#ff6b6b']], '#10202a');
const q3DecBoard = q2Board([['8 DÉCEMBRE 2026', 70, 110], ['BUDGET 2027', 90, 240], ['LE 49.3', 130, 400, '#ff6b6b'], ['EST DE RETOUR', 70, 530]], '#2a1018');
// étiquettes « budget »
const q3Canteen = new THREE.Group(); scene.add(q3Canteen);
{ const f = new THREE.Mesh(new THREE.BoxGeometry(9, 5.5, 1), toon(0xf4e3c4)); f.position.y = 2.75; f.castShadow = true; q3Canteen.add(f); const roof = new THREE.Mesh(new THREE.BoxGeometry(9.6, .5, 1.6), toon(0xc2573d)); roof.position.y = 5.7; q3Canteen.add(roof);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.8), toon(0x3a6ea5)); door.position.set(0, 1.4, .51); q3Canteen.add(door);
  for (const x of [-3, 3]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.4), toon(0xbfe3ff)); w.position.set(x, 2.4, .51); q3Canteen.add(w); }
  const s = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.1), toon(0xffffff, {map: qSign([['CANTINE', 140, 160, '#1f3d9a']], '#fffdf2', '#111', 900, 220)})); s.position.set(0, 4.4, .52); q3Canteen.add(s);
  const st = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.0), toon(0xffffff, {map: qSign([['BUDGET', 150, 175, '#fff']], '#c40012', '#fff', 700, 220), transparent: true})); st.position.set(.5, 4.5, .56); st.rotation.z = -.12; q3Canteen.add(st); q3Canteen.userData.st = st; }
const q3Plaque = new THREE.Group(); scene.add(q3Plaque);
{ const post = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 4.2, 8), toon(0x3a4a3a)); post.position.y = 2.1; q3Plaque.add(post);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.5, .1), toon(0xffffff, {map: canvasTex(840, 300, (c) => { c.fillStyle = '#1f3d9a'; c.fillRect(0, 0, 840, 300); c.strokeStyle = '#fff'; c.lineWidth = 10; c.strokeRect(14, 14, 812, 272); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 56px Inter'; c.fillText('RUE DU', 420, 110); c.font = '900 110px Inter'; c.fillText('BUDGET', 420, 236); })})); pl.position.y = 4.3; q3Plaque.add(pl); }
// opposition qui « s'oppose »
const q3Opp = [0x1b2a5e, 0x23336e, 0x14204a, 0x2a3a7a].map((c, i) => makeBlocky({shirt: c, pants: 0x1a1a2a, hair: [0xd9b060, 0x2a1d14, 0x8a6a3a, 0x1a1410][i], slick: true, suit: true, tie: 0xffffff, mood: 'smug'}));
const q3Bench = new THREE.Group(); scene.add(q3Bench);
{ const s = new THREE.Mesh(new THREE.BoxGeometry(9, .25, 1.2), toon(0x8a5a2a)); s.position.y = 1.2; q3Bench.add(s); const bk = new THREE.Mesh(new THREE.BoxGeometry(9, 1.4, .2), toon(0x8a5a2a)); bk.position.set(0, 2.0, -.55); q3Bench.add(bk); for (const x of [-4, 0, 4]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.2, 1), toon(0x3a3a3a)); l.position.set(x, .6, 0); q3Bench.add(l); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.0), toon(0xffffff, {map: qSign([['OPPOSITION', 120, 160]], '#1b2a5e', '#fff', 900, 220)})); sg.position.set(0, 5.4, -.6); q3Bench.add(sg); }
ALL.push(q3Cem, q3Coffin, q3Stamp, q3Trestle, ...q3Horns, q3Shovel, ...q3Dirt, q3Moon, q3Glow, q3Book, q3LecBoard, q3JanBoard, q3RuleBoard, q3CcBoard, q3RnBoard, q3DecBoard, q3Canteen, q3Plaque, ...q3Opp, q3Bench);
