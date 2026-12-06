// ===================== Retraites 2 : la retraite à la carte =====================
AGE_TEX.CARTE = rSign2([['MARCHÉ 2027', 70, 90, '#ffcc33'], ['RETRAITE À LA CARTE', 104, 215], ['choisis ton âge', 70, 330, '#7be07b']], '#111');
AGE_TEX.LOI = rSign2([['LA VRAIE LOI', 70, 90, '#ffcc33'], ['62 ANS ET 9 MOIS', 112, 220], ['GELÉ JUSQU\'EN 2028', 70, 330, '#ff6b6b']], '#111');
// doyen : 102 ans
{ const tg = doyen.children.find(m => m.geometry && m.geometry.type === 'PlaneGeometry' && Math.abs(m.position.y - 2.5) < .01); if (tg){ tg.material = toon(0xffffff, {map: rSign2([['102 ANS', 150, 260]], '#2b8a3e')}); } }
// pancartes candidats
const r2SignTex = (name, age, sub, bg) => canvasTex(1024, 720, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 1024, 720); c.fillStyle = bg; c.fillRect(0, 0, 1024, 170); c.fillStyle = bg; c.fillRect(0, 690, 1024, 30); c.textAlign = 'center';
  const fit = (t, sz, w, y, col, wt = 900) => { c.font = `${wt} ${sz}px Inter, sans-serif`; const k = Math.min(1, w / c.measureText(t).width); c.font = `${wt} ${sz * k}px Inter, sans-serif`; c.fillStyle = col; c.fillText(t, 512, y); };
  fit(name, 110, 940, 125, '#fff'); fit(age, 230, 960, 430, '#111'); fit(sub, 76, 960, 600, '#c40012', 800); });
const R2C = [
  {k: 'mel', name: 'MÉLENCHON', age: '60 ANS', sub: 'à terme · 40 annuités', bg: '#c2273d', o: {shirt: 0x3a2a2a, pants: 0x2a2a2a, hair: 0xd8d8d8, suit: true, tie: 0xc2273d}},
  {k: 'lp', name: 'LE PEN', age: '60 À 62 ANS', sub: 'selon le premier emploi', bg: '#1c2a52', o: {shirt: 0x1c2a52, pants: 0x1c2a52, hair: 0xf0cf72}},
  {k: 'bard', name: 'BARDELLA', age: '? ANS', sub: 'relever l\'âge, pas exclu', bg: '#1c2a52', o: {shirt: 0x1c2a52, pants: 0x1c2a52, hair: 0x1a1410, slick: true, suit: true, tie: 0x1c2d5a}},
  {k: 'ret', name: 'RETAILLEAU', age: '63 ANS', sub: 'avec décote · taux plein 65', bg: '#1f4fa0', o: {shirt: 0x223355, pants: 0x223355, hair: 0xcfcfcf, slick: true, suit: true, tie: 0x1c2d5a}},
  {k: 'phi', name: 'PHILIPPE', age: '65 ANS', sub: '+ 45 annuités', bg: '#2b6cb0', o: {shirt: 0x2a2f3a, pants: 0x2a2f3a, hair: 0x2a1d14, suit: true, tie: 0x4a90c8}},
];
const r2Cand = {}, r2Sign = {};
R2C.forEach(d => { const p = makeBlocky({...d.o, mood: 'smug'}); r2Cand[d.k] = p;
  const g = new THREE.Group(); const pl = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.48, .07), [toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xffffff, {map: r2SignTex(d.name, d.age, d.sub, d.bg)}), toon(0xeeeeee)]); pl.position.y = 5.35; g.add(pl);
  const st = new THREE.Mesh(new THREE.BoxGeometry(.09, 2.2, .09), toon(0x8a5a3a)); st.position.y = 3.6; g.add(st); scene.add(g); r2Sign[d.k] = g; });
// stand de marché
const r2Stall = new THREE.Group(); scene.add(r2Stall); { const cnt = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.5, 1.4), toon(0xd9b98a)); cnt.position.set(0, .75, 1.3); r2Stall.add(cnt);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.1), toon(0xffffff, {map: rSign2([['RETRAITE À LA CARTE', 96, 250]], '#2b8a3e')})); front.position.set(0, .8, 2.01); r2Stall.add(front);
  for (const x of [-2.1, 2.1]) for (const z of [.7, -1.6]){ const pole = new THREE.Mesh(new THREE.BoxGeometry(.12, 6.6, .12), toon(0x6a4a2a)); pole.position.set(x, 3.3, z); r2Stall.add(pole); }
  const awn = new THREE.Mesh(new THREE.BoxGeometry(4.8, .14, 3.0), toon(0xffffff, {map: canvasTex(512, 64, c => { for (let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#fff' : '#c2273d'; c.fillRect(i * 64, 0, 64, 64); } })})); awn.position.set(0, 6.7, -.4); awn.rotation.x = .18; r2Stall.add(awn); r2Stall.userData.awn = awn;
  const crate = (x, col) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .45, .7), toon(col)); b.position.set(x, 1.72, 1.3); r2Stall.add(b); }; crate(-1.4, 0xe8a03a); crate(1.4, 0x7bbf4a); }
function r2StallCol(hex){ r2Stall.userData.awn.material.map = canvasTex(512, 64, c => { for (let i = 0; i < 8; i++){ c.fillStyle = i % 2 ? '#fff' : hex; c.fillRect(i * 64, 0, 64, 64); } }); r2Stall.userData.awn.material.needsUpdate = true; }
ALL.push(...Object.values(r2Cand), ...Object.values(r2Sign), r2Stall);
