// ===================== Macron 3 : qui se retire ? Le dîner, la primaire, les ego… et la pièce =====================
const m3Sign = m2Sign, m3Plane = m2Plane;
// deux autres convives (la droite) + l'hôte
const guest3 = makeBlocky({shirt: 0x0a3d91, pants: 0x0a3d91, hair: 0x6a6a6a, suit: true, tie: 0x0a3d91, mood: 'neutral'});
const guest4 = makeBlocky({shirt: 0x2a5aa8, pants: 0x2a2a3a, hair: 0x3a2614, suit: true, tie: 0xd62828, mood: 'neutral'});
const host3 = makeBlocky({shirt: 0x5a2a2a, pants: 0x2a2a3a, hair: 0xb8b8b8, suit: true, tie: 0xc8a020, mood: 'happy'});
for (const [p, txt, col] of [[guest3, 'LE 3E', '#0a3d91'], [guest4, 'LE 4E', '#2a5aa8'], [host3, "L'HÔTE", '#5a2a2a']]){ const t = m3Plane(1.3, .42, m3Sign([[txt, 120, 140]], col, '#fff', 640, 220)); t.position.set(0, 2.55, .42); p.add(t); }
// salle à manger (loin de la ville)
const m3Room = new THREE.Group(); m3Room.position.set(-400, 0, 0); scene.add(m3Room);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(0x9a6a4a)); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; m3Room.add(f);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), toon(0xf2e2c4)); w.position.set(0, 8, -8); m3Room.add(w);
  for (const x of [-9, 9]){ const fr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.2), toon(0xc8a020)); fr.position.set(x, 6, -7.95); m3Room.add(fr); const pic = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.6), toon(x < 0 ? 0x6a8aaa : 0x8aaa6a)); pic.position.set(x, 6, -7.9); m3Room.add(pic); }
  const ch = new THREE.Group(); ch.position.set(0, 13, -1); m3Room.add(ch); const cb = new THREE.Mesh(new THREE.SphereGeometry(.6, 12, 10), toon(0xffe08a)); ch.add(cb); for (let i = 0; i < 6; i++){ const a = i / 6 * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(.3, 10, 8), new THREE.MeshBasicMaterial({color: 0xfff2c0})); b.position.set(Math.cos(a) * 1.4, -.4, Math.sin(a) * 1.4); ch.add(b); }
  const sg = m3Plane(7.4, 1.5, m3Sign([['DÎNER · 30 NOVEMBRE', 110, 130]], '#5a2a2a', '#fff', 1024, 200)); sg.position.set(0, 10.5, -7.9); m3Room.add(sg); }
// la grande table
const m3Table = new THREE.Group(); scene.add(m3Table);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(9, .3, 3), toon(0xffffff)); top.position.y = 2.2; m3Table.add(top); const cloth = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.2, 3.2), toon(0xf6f2ea)); cloth.position.y = 1.65; m3Table.add(cloth);
  for (const x of [-4, 4]) for (const z of [-1.2, 1.2]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.3, 2.1, .3), toon(0x6a4428)); l.position.set(x, 1.05, z); m3Table.add(l); }
  m3Table.userData.plates = []; for (let i = 0; i < 5; i++){ const x = -3.6 + i * 1.8; const pl = new THREE.Mesh(new THREE.CylinderGeometry(.55, .45, .08, 24), toon(0xffffff)); pl.position.set(x, 2.4, -.5); m3Table.add(pl);
    const pea = new THREE.Mesh(new THREE.SphereGeometry(.09, 10, 8), toon(0x5aaa3a)); pea.position.set(x + .1, 2.49, -.48); m3Table.add(pea);
    const gl = new THREE.Mesh(new THREE.CylinderGeometry(.14, .1, .5, 12), new THREE.MeshStandardMaterial({color: 0xdff2ff, transparent: true, opacity: .6, roughness: .1})); gl.position.set(x + .6, 2.62, -1.0); m3Table.add(gl); m3Table.userData.plates.push(pl); }
  for (const x of [-2.4, 2.4]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .8, 8), toon(0xfff6e0)); c.position.set(x, 2.75, .7); m3Table.add(c); const fl = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), new THREE.MeshBasicMaterial({color: 0xffb040})); fl.position.set(x, 3.2, .7); m3Table.add(fl); } }
// tableaux de citations (vraies)
function m3Quote(lines, who, bg){ const g = new THREE.Group(); scene.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(7.4, 5.2, .25), toon(0x111111)); g.add(b);
  const s = m3Plane(7, 4.8, canvasTex(1000, 686, (c) => { c.fillStyle = bg; c.fillRect(0, 0, 1000, 686); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 74px Inter, sans-serif'; lines.forEach((l, i) => c.fillText(l, 500, 150 + i * 105)); c.fillStyle = '#ffd84d'; c.font = '900 56px Inter, sans-serif'; c.fillText(who, 500, 630); }));
  s.position.z = .14; g.add(s); for (const x of [-3.2, 3.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 6, .25), toon(0x666666)); p.position.set(x, -4.6, -.1); g.add(p); } return g; }
const quoteRet = m3Quote(['« Un dîner', 'qui n\'a débouché', 'sur rien du tout »'], 'BRUNO RETAILLEAU', '#0a3d91');
const quoteAtt = m3Quote(['« Si Édouard Philippe', 'ne veut pas de la primaire,', 'la primaire', 'n\'aura pas lieu »'], 'GABRIEL ATTAL · 2 DÉC.', '#7a4cc2');
// panneau « PRIMAIRE ? »
const m3Prim = new THREE.Group(); scene.add(m3Prim);
{ const s = m3Plane(7, 3.2, canvasTex(1000, 460, (c) => { c.fillStyle = '#f28c28'; c.fillRect(0, 0, 1000, 460); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 120px Inter, sans-serif'; c.fillText('PRIMAIRE ?', 500, 150);
    c.fillStyle = '#7a4cc2'; c.fillRect(60, 220, 400, 190); c.fillStyle = '#3a6ea5'; c.fillRect(540, 220, 400, 190); c.fillStyle = '#fff'; c.font = '900 64px Inter, sans-serif'; c.fillText('LE JEUNE', 260, 290); c.fillText("L'ANCIEN", 740, 290); c.font = '900 84px Inter, sans-serif'; c.fillText('OUI', 260, 385); c.fillText('NON', 740, 385); }));
  s.position.y = 5.4; m3Prim.add(s); for (const x of [-3, 3]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 4, .2), toon(0x666666)); p.position.set(x, 2, -.1); m3Prim.add(p); } }
// les ego : deux têtes gonflables géantes + l'urne de la primaire écrasée
function egoHead(hair, mood){ const g = new THREE.Group(); scene.add(g); const skin = toon(0xf1c7a1); const fm = new THREE.MeshStandardMaterial({map: bFace(mood), roughness: .6});
  const h = new THREE.Mesh(new THREE.BoxGeometry(4.6, 4.6, 4.6), [skin, skin, toon(hair), skin, fm, skin]); g.add(h); const hr = new THREE.Mesh(new THREE.BoxGeometry(5, 1.2, 5), toon(hair)); hr.position.y = 2.6; g.add(hr);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 8, 6), toon(0xeeeeee)); st.position.y = -6.3; g.add(st); g.userData.fm = fm; return g; }
const egoOld = egoHead(0x8a8a8a, 'smug'), egoYoung = egoHead(0x2a1d14, 'smug');
for (const [g, txt, col] of [[egoOld, 'EGO', '#3a6ea5'], [egoYoung, 'EGO', '#7a4cc2']]){ const t = m3Plane(2.6, .9, m3Sign([[txt, 150, 160]], col, '#fff', 640, 220)); t.position.set(0, -1.6, 2.32); g.add(t); }
const m3Urn = new THREE.Group(); scene.add(m3Urn);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({color: 0xdff2ff, transparent: true, opacity: .75, roughness: .15})); b.position.y = .8; m3Urn.add(b);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.7, .14, 1.7), toon(0x1f3d7a)); lid.position.y = 1.65; m3Urn.add(lid); const t = m3Plane(1.5, .45, m3Sign([['PRIMAIRE', 130, 150]], '#f28c28', '#fff', 700, 220)); t.position.set(0, .9, .82); m3Urn.add(t); }
// la pièce : pile (l'ancien) ou face (le jeune)
const m3Coin = new THREE.Group(); scene.add(m3Coin);
{ const sideT = (txt, col) => canvasTex(512, 512, (c) => { c.fillStyle = '#e8c040'; c.beginPath(); c.arc(256, 256, 256, 0, 7); c.fill(); c.strokeStyle = '#b8902a'; c.lineWidth = 22; c.beginPath(); c.arc(256, 256, 226, 0, 7); c.stroke(); c.fillStyle = col; c.textAlign = 'center'; c.font = '900 92px Inter, sans-serif'; c.fillText(txt, 256, 290); });
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, .26, 48), new THREE.MeshStandardMaterial({color: 0xd8b030, metalness: .6, roughness: .3})); m3Coin.add(rim);
  const a = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshStandardMaterial({map: sideT("L'ANCIEN", '#3a6ea5'), metalness: .3, roughness: .4})); a.rotation.x = -Math.PI / 2; a.position.y = .135; m3Coin.add(a);
  const b = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshStandardMaterial({map: sideT('LE JEUNE', '#7a4cc2'), metalness: .3, roughness: .4})); b.rotation.x = Math.PI / 2; b.position.y = -.135; m3Coin.add(b); }
ALL.push(guest3, guest4, host3, m3Room, m3Table, quoteRet, quoteAtt, m3Prim, egoOld, egoYoung, m3Urn, m3Coin);
