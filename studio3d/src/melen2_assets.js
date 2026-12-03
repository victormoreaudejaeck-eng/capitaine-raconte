// ===================== MÉLENCHON PARTIE 2 : Bernard, seul pauvre dans la ville des milliardaires =====================
// la ville passe à l'or : maisons, toits, voitures
const GOLD = toon(0xd9b23a, {metalness: .75, roughness: .28}), GOLD2 = toon(0xf0cf5a, {metalness: .7, roughness: .3}), BLACKCAR = toon(0x15151a, {metalness: .5, roughness: .25});
houses.forEach(h => { if (h === myHouse) return; h.children.forEach((o, i) => { if (!o.isMesh) return; if (i === 0) o.material = GOLD2; if (i === 1) o.material = GOLD; }); });
cars.forEach((c, i) => { c.children[0].material = i % 2 ? GOLD : BLACKCAR; if (c.children[6]) c.children[6].visible = false; });
const POSTER_G = posterTex('2 % ?', 'JAMAIS', '#1a1a1a');
scene.traverse(o => { if (o.isMesh && o.material && (o.material.map === POSTER || o.material.map === POSTER_M)){ o.material = o.material.clone(); o.material.map = POSTER_G; } });
const gSign = (lines, bg, fg = '#fff', w = 1024, h = 640) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 12; c.strokeRect(16, 16, w - 32, h - 32); c.textAlign = 'center';
  lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 80) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
// panneau d'entrée
const welcome = new THREE.Group(); scene.add(welcome);
{ const p = new THREE.Mesh(new THREE.BoxGeometry(7, 4, .25), [GOLD, GOLD, GOLD, GOLD, toon(0xffffff, {map: gSign([['VILLE DES', 90, 170], ['MILLIARDAIRES', 130, 320], ['Bienvenue (si vous êtes riche)', 54, 470]], '#1a1a1a', '#f0cf5a')}), GOLD]); p.position.y = 4.5; p.castShadow = true; welcome.add(p);
  for (const x of [-3, 3]){ const l = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 3), GOLD); l.position.set(x, 1.5, -.1); welcome.add(l); } }
// la cabane en carton de Bernard
const shack = new THREE.Group(); scene.add(shack);
{ const cardboard = toon(0xb08a5a, {roughness: .9}); const b = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.6, 3), cardboard); b.position.y = 1.3; b.castShadow = true; shack.add(b);
  const rf = new THREE.Mesh(new THREE.BoxGeometry(3.8, .1, 3.4), toon(0x5a7a9a)); rf.position.y = 2.65; rf.rotation.z = .08; shack.add(rf);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.8), toon(0x3a2a1a)); door.position.set(0, .9, 1.51); shack.add(door);
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .6), toon(0xffffff, {map: gSign([['FRAGILE', 160, 400]], '#b08a5a', '#1a1a1a', 1024, 600)})); lbl.position.set(0, 2.1, 1.52); shack.add(lbl); }
// la tombe de l'ISF
const tomb = new THREE.Group(); scene.add(tomb);
{ const st = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3, .5), toon(0x9aa0a6)); st.position.y = 1.5; st.castShadow = true; tomb.add(st); const top = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, .5, 20, 1, false, 0, Math.PI), toon(0x9aa0a6)); top.rotation.set(Math.PI / 2, 0, Math.PI / 2); top.position.y = 3; tomb.add(top);
  const txt = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.2), toon(0xffffff, {map: gSign([['ICI REPOSE', 70, 120], ['L\'ISF', 190, 330], ['† 2018', 110, 480], ['Regretté par personne ici', 44, 570]], '#7d8389', '#1a1a1a', 800, 640), transparent: true})); txt.position.set(0, 1.9, .26); tomb.add(txt);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(2.6, .2, 1.6), toon(0x6a8a4a)); fl.position.set(0, .1, .9); tomb.add(fl); }
// tableau IPP (barres)
const ippBoard = new THREE.Group(); scene.add(ippBoard);
{ const tex = canvasTex(1024, 1200, (c) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 1024, 1200); c.fillStyle = '#1a1a1a'; c.textAlign = 'center'; c.font = '900 72px Inter'; c.fillText('TAUX D\'IMPÔT', 512, 110); c.font = '700 40px Inter'; c.fillText('ensemble des prélèvements', 512, 170);
    const base = 1000; for (const [x, v, col, l1] of [[300, 46, '#2a6aca', 'MILLIONNAIRES'], [724, 26, '#d9b23a', 'MILLIARDAIRES']]){ const h = v * 15; c.fillStyle = col; c.fillRect(x - 130, base - h, 260, h); c.fillStyle = '#1a1a1a'; c.font = '900 96px Inter'; c.fillText(v + ' %', x, base - h - 30); c.font = '800 44px Inter'; c.fillText(l1, x, base + 60); }
    c.fillStyle = '#555'; c.font = 'italic 600 36px Inter'; c.fillText('Institut des politiques publiques, 2023', 512, 1150); });
  const p = new THREE.Mesh(new THREE.BoxGeometry(5.2, 6, .2), [toon(0x333333), toon(0x333333), toon(0x333333), toon(0x333333), toon(0xffffff, {map: tex}), toon(0x333333)]); p.position.y = 4.2; p.castShadow = true; ippBoard.add(p);
  for (const x of [-2, 2]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.2, 1.4, .2), toon(0x333333)); l.position.set(x, .7, 0); ippBoard.add(l); } }
// tableau de vote
const VOTE = { tax: gSign([['PROPOSITION', 70, 120], ['TAXE DE 2 %', 140, 290], ['sur les fortunes', 64, 400], ['de plus de 100 M€', 64, 480]], '#1a3a6a'),
  res: gSign([['ASSEMBLÉE · 31/10/2025', 60, 110], ['POUR : 172', 110, 280, '#7dff8a'], ['CONTRE : 228', 110, 420, '#ff5a5a'], ['RN + LR + macronistes', 58, 545]], '#1a1a1a') };
const voteBoard = new THREE.Group(); scene.add(voteBoard);
{ const p = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4, .2), [GOLD, GOLD, GOLD, GOLD, toon(0xffffff, {map: VOTE.tax}), GOLD]); p.position.y = 4.6; p.castShadow = true; voteBoard.add(p); voteBoard.userData.mat = p.material[4];
  for (const x of [-2.8, 2.8]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.25, 2.6, .25), GOLD); l.position.set(x, 1.3, -.05); voteBoard.add(l); } }
function setVote(k){ voteBoard.userData.mat.map = VOTE[k]; voteBoard.userData.mat.needsUpdate = true; }
// vélo de Bernard + ticket de bus + étiquette TAXÉ
const bike = new THREE.Group(); scene.add(bike);
{ const blk = toon(0x2a2a2a); for (const z of [-1, 1]){ const w = new THREE.Mesh(new THREE.TorusGeometry(.6, .06, 8, 24), blk); w.rotation.y = Math.PI / 2; w.position.set(0, .66, z); bike.add(w); }
  const f1 = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2.1), toon(0x3a7a4a)); f1.rotation.x = Math.PI / 2; f1.position.set(0, 1.05, 0); bike.add(f1); const f2 = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.1), toon(0x3a7a4a)); f2.position.set(0, 1.0, -.6); f2.rotation.x = .4; bike.add(f2);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(.25, .1, .5), blk); seat.position.set(0, 1.55, -.7); bike.add(seat); const bar = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .8), blk); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.6, .9); bike.add(bar); }
const busTicket = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), toon(0xffffff, {side: THREE.DoubleSide, map: canvasTex(560, 280, (c) => { c.fillStyle = '#e8eef8'; c.fillRect(0, 0, 560, 280); c.fillStyle = '#1a4a9a'; c.fillRect(0, 0, 560, 70); c.fillStyle = '#fff'; c.font = '900 50px Inter'; c.textAlign = 'center'; c.fillText('TICKET DE BUS', 280, 52); c.fillStyle = '#1a1a1a'; c.font = '900 110px Inter'; c.fillText('1,90 €', 280, 200); })})); scene.add(busTicket);
const taxTag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .7), toon(0xffffff, {map: gSign([['TAXÉ', 260, 440]], '#c40012', '#fff', 1024, 560), transparent: true, side: THREE.DoubleSide})); scene.add(taxTag);
// les milliardaires (chapeau haut-de-forme, cravate or)
function topHat(p){ const br = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .08, 20), toon(0x111111)); br.position.y = 4.2; p.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 1.0, 20), toon(0x111111)); cr.position.y = 4.7; p.add(cr); const band = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .16, 20), GOLD); band.position.y = 4.3; p.add(band); return p; }
const billis = [0x1a1a24, 0x2a1a3a, 0x1a2a24, 0x3a2a1a, 0x24242a, 0x2a2a1a].map((c, i) => topHat(makeBlocky({shirt: c, pants: 0x1a1a1a, hair: [0xb8b8b8, 0x2a1d14, 0x8a5a2a, 0x1a1410][i % 4], suit: true, tie: 0xd9b23a, mood: 'smug'})));
const goldMayor = topHat(makeBlocky({shirt: 0x15151a, pants: 0x15151a, hair: 0xd9d9d9, suit: true, tie: 0xd9b23a, mood: 'smug'}));
{ const sash = new THREE.Mesh(new THREE.BoxGeometry(1.5, .25, .85), toon(0xffffff, {map: canvasTex(96, 16, (c) => { c.fillStyle = '#0055a4'; c.fillRect(0, 0, 32, 16); c.fillStyle = '#fff'; c.fillRect(32, 0, 32, 16); c.fillStyle = '#ef4135'; c.fillRect(64, 0, 32, 16); })})); sash.position.set(0, 2.2, 0); sash.rotation.z = .6; goldMayor.add(sash); }
// Bernard ruiné : plus de montre, cravate défaite
rich.userData.watch.visible = false; rich.userData.armL.material.color.set(0x8a7a62); rich.children.forEach(o => { if (o.isMesh && o.position.z > .4 && o.position.y > 1.8 && o.position.y < 2.4) o.visible = false; });
{ const patch = new THREE.Mesh(new THREE.BoxGeometry(.4, .4, .05), toon(0x5a7a9a)); patch.position.set(.35, 1.7, .42); rich.add(patch); }
dog.children.forEach(o => { if (o.isMesh && !Array.isArray(o.material)) o.material = GOLD; });
ALL.push(welcome, shack, tomb, ippBoard, voteBoard, bike, busTicket, taxTag, ...billis, goldMayor);
function gLook(){ mLook(false); renderer.toneMappingExposure = .45; }
