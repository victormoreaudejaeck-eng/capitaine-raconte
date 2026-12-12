// ===================== MÉLENCHON PARTIE 3 : la ville « juste au milieu » =====================
const G3 = toon(0xd9b23a, {metalness: .75, roughness: .28});
const POSTER_J = posterTex('JUSTE AU', 'MILIEU', '#2f6b4a');
scene.traverse(o => { if (o.isMesh && o.material && o.material.map === POSTER_M){ o.material = o.material.clone(); o.material.map = POSTER_J; } });
const jSign = (lines, bg, fg = '#fff', w = 1024, h = 640) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32); c.textAlign = 'center';
  lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 80) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
// panneau d'entrée avec balance
const milieu = new THREE.Group(); scene.add(milieu);
{ const p = new THREE.Mesh(new THREE.BoxGeometry(7, 4, .25), [toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xeeeeee), toon(0xffffff, {map: jSign([['VILLE', 90, 140], ['« JUSTE AU MILIEU »', 104, 290], ['ici, chacun paie', 64, 430], ['selon ses moyens', 64, 520]], '#2f6b4a')}), toon(0xeeeeee)]); p.position.y = 4.5; p.castShadow = true; milieu.add(p);
  for (const x of [-3, 3]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 3), toon(0xdddddd)); l.position.set(x, 1.5, -.1); milieu.add(l); }
  const sc = new THREE.Group(); sc.position.set(0, 6.6, 0); milieu.add(sc); const post = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.4), G3); post.position.y = .7; sc.add(post);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.6, .1, .1), G3); beam.position.y = 1.4; sc.add(beam);
  for (const x of [-1.2, 1.2]){ const pan = new THREE.Mesh(new THREE.CylinderGeometry(.45, .3, .12, 16), G3); pan.position.set(x, .8, 0); sc.add(pan); const s = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, .6), G3); s.position.set(x, 1.1, 0); sc.add(s); } }
// le bus des milliardaires
const BUSDEST = { milieu: jSign([['VILLE DU MILIEU', 130, 380]], '#111', '#ffb000', 1024, 560), senat: jSign([['→ SÉNAT', 220, 400]], '#111', '#ffb000', 1024, 560) };
const bus = new THREE.Group(); scene.add(bus);
{ const body = new THREE.Mesh(new THREE.BoxGeometry(3, 3.2, 10), toon(0xf2f2f2, {roughness: .35})); body.position.y = 2.2; body.castShadow = true; bus.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.04, .5, 10.04), G3); stripe.position.y = 1.4; bus.add(stripe);
  const glass = toon(0x223040, {roughness: .1, metalness: .4});
  for (const sx of [-1, 1]){ const w = new THREE.Mesh(new THREE.BoxGeometry(.05, 1.1, 8.6), glass); w.position.set(sx * 1.51, 2.9, -.3); bus.add(w); }
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, .05), glass); ws.position.set(0, 2.6, 5.01); bus.add(ws);
  const dest = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.4 * .55), new THREE.MeshBasicMaterial({map: BUSDEST.milieu})); dest.position.set(0, 3.55, 5.03); bus.add(dest); bus.userData.dest = dest;
  for (const [x, z] of [[-1.5, 3.4], [1.5, 3.4], [-1.5, -3.4], [1.5, -3.4]]){ const wh = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .4, 18), toon(0x1a1a1a)); wh.rotation.z = Math.PI / 2; wh.position.set(x, .6, z); bus.add(wh); }
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(4, 11), new THREE.MeshBasicMaterial({map: blobTex, transparent: true, depthWrite: false, opacity: .6})); shade.rotation.x = -Math.PI / 2; shade.position.y = .02; bus.add(shade); }
function setDest(k){ bus.userData.dest.material.map = BUSDEST[k]; bus.userData.dest.material.needsUpdate = true; }
// grand panneau d'infos
const B3 = {
  challenges: jSign([['CLASSEMENT CHALLENGES 2026', 54, 110], ['153', 230, 330, '#f0cf5a'], ['familles milliardaires en France', 52, 440], ['+ 8 en un an', 70, 540]], '#1a2a4a'),
  exit: jSign([['EXIT TAX', 110, 140], ["s'efface après", 62, 235], ['2 ANS', 180, 405, '#f0cf5a'], ['(5 ans au-delà de 2,57 M€)', 46, 480], ['avant 2019 : 15 ans', 58, 565]], '#4a1a1a'),
  zucman: jSign([['TAXE ZUCMAN', 100, 140], ['2 %', 230, 360, '#f0cf5a'], ['par an', 64, 445], ['au-delà de 100 M€', 64, 540]], '#1a3a6a'),
  senat: jSign([['SÉNAT · 12 JUIN 2025', 70, 120], ['TAXE ZUCMAN', 90, 220], ['REJETÉE', 170, 390, '#ff5a5a'], ['188 contre · 129 pour', 64, 520]], '#2a1f3a'),
  question: jSign([["DURCIR L'EXIT TAX ?", 96, 230], ['OUI ou NON', 140, 420, '#f0cf5a']], '#1a1a1a'),
};
const board3 = new THREE.Group(); scene.add(board3);
{ const fr = toon(0xdddddd); const p = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4, .2), [fr, fr, fr, fr, toon(0xffffff, {map: B3.challenges}), fr]); p.position.y = 4.6; p.castShadow = true; board3.add(p); board3.userData.mat = p.material[4];
  for (const x of [-2.8, 2.8]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.25, 2.6, .25), fr); l.position.set(x, 1.3, -.05); board3.add(l); } }
function setB3(k){ board3.userData.mat.map = B3[k]; board3.userData.mat.needsUpdate = true; }
// milliardaires en haut-de-forme
function hat3(p){ const blk = toon(0x111111); const br = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .08, 20), blk); br.position.y = 4.2; p.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 1.0, 20), blk); cr.position.y = 4.7; p.add(cr); const band = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .16, 20), G3); band.position.y = 4.3; p.add(band); return p; }
const tops = [0x1a1a24, 0x2a1a3a, 0x1a2a24, 0x3a2a1a, 0x24242a, 0x2a2a1a].map((c, i) => hat3(makeBlocky({shirt: c, pants: 0x1a1a1a, hair: [0xb8b8b8, 0x2a1d14, 0x8a5a2a, 0x1a1410][i % 4], suit: true, tie: 0xd9b23a, mood: 'smug'})));
// calculette géante
const calc = new THREE.Group(); scene.add(calc);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, .2), toon(0x2a2a2a)); calc.add(b); const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, .4), new THREE.MeshBasicMaterial({map: jSign([['− 2 % ?!', 220, 400]], '#9ab89a', '#1a1a1a', 1024, 560)})); scr.position.set(0, .5, .11); calc.add(scr);
  for (let i = 0; i < 9; i++){ const k = new THREE.Mesh(new THREE.BoxGeometry(.22, .18, .06), toon(0xdddddd)); k.position.set(-.28 + (i % 3) * .28, .02 - Math.floor(i / 3) * .3, .12); calc.add(k); } }
// les habitants du milieu : boulangère, infirmière, chauffeur
const bakerW = makeBlocky({shirt: 0xffffff, pants: 0x3a3a3a, hair: 0x8a4a1a, mood: 'happy'});
{ const ap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.4, .05), toon(0xd9c3a0)); ap.position.set(0, 1.7, .42); bakerW.add(ap); const hat = new THREE.Mesh(new THREE.CylinderGeometry(.55, .5, .6, 16), toon(0xffffff)); hat.position.y = 4.4; bakerW.add(hat); }
const nurse = makeBlocky({shirt: 0x7ac8c0, pants: 0x7ac8c0, hair: 0x1a1410, mood: 'happy'});
{ const cr = new THREE.Mesh(new THREE.BoxGeometry(.3, .1, .05), toon(0xd0202a)); cr.position.set(-.4, 2.4, .42); nurse.add(cr); const cr2 = cr.clone(); cr2.rotation.z = Math.PI / 2; nurse.add(cr2); }
const driver = makeBlocky({shirt: 0x2a4a8a, pants: 0x1a2a4a, hair: 0x3a2614, mood: 'neutral'});
{ const cap = new THREE.Mesh(new THREE.BoxGeometry(1.3, .3, 1.3), toon(0x1a2a4a)); cap.position.y = 4.1; driver.add(cap); const vis = new THREE.Mesh(new THREE.BoxGeometry(1.2, .08, .5), toon(0x111111)); vis.position.set(0, 4.0, .8); driver.add(vis); }
// Bernard ruiné
rich.userData.watch.visible = false; rich.userData.armL.material.color.set(0x8a7a62); rich.children.forEach(o => { if (o.isMesh && o.position.z > .4 && o.position.y > 1.8 && o.position.y < 2.4) o.visible = false; });
{ const patch = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, .05), toon(0x5a7a9a)); patch.position.set(.35, 1.7, .42); rich.add(patch); }
ALL.push(milieu, bus, board3, ...tops, calc, bakerW, nurse, driver);
