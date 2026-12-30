// ===================== « ET C'EST VRAI » : l'île Hans et la guerre du whisky =====================
let hs7 = 17; const hr7 = () => (hs7 = (hs7 * 16807) % 2147483647) / 2147483647;
const HN = new THREE.Group(); scene.add(HN);
const HSEA = noiseTex(256, 256, '#5a7f98', ['#4f7590', '#6a8fa8', '#7a9ab0', '#e8eef2'], 2500, 2); HSEA.wrapS = HSEA.wrapT = THREE.RepeatWrapping; HSEA.repeat.set(60, 60);
const HROCK = noiseTex(256, 256, '#7a746c', ['#6a645c', '#8a847a', '#9a9288', '#e8ecef'], 3500, 3); HROCK.wrapS = HROCK.wrapT = THREE.RepeatWrapping; HROCK.repeat.set(4, 4);
const HSNOW = noiseTex(256, 256, '#eef2f4', ['#e2e8ec', '#f8fafb', '#d8e0e6'], 2000, 3);
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), vstd(0xffffff, {map: HSEA, roughness: .35, metalness: .1})); sea.rotation.x = -Math.PI / 2; HN.add(sea);
  // l'île : rocher plat, falaises
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(26, 32, 9, 11, 1), vstd(0xffffff, {map: HROCK, flatShading: true})); isl.scale.set(1.3, 1, .8); isl.position.y = 2.5; HN.add(isl);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(24, 26, 1.2, 11, 1), vstd(0xffffff, {map: HROCK, flatShading: true})); top.scale.set(1.3, 1, .8); top.position.set(2, 7.4, -2); HN.add(top);
  for (let i = 0; i < 12; i++){ const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1 + hr7() * 2.2), vstd(0xffffff, {map: HROCK, flatShading: true})); const a = hr7() * Math.PI * 2, rr = .55 + hr7() * .45; r.position.set(Math.cos(a) * 20 * rr, 8, Math.sin(a) * 13 * rr); HN.add(r); }
  for (let i = 0; i < 9; i++){ const s = new THREE.Mesh(new THREE.CircleGeometry(2 + hr7() * 3, 10), vstd(0xffffff, {map: HSNOW})); s.rotation.x = -Math.PI / 2; s.position.set(-20 + hr7() * 40, 8.05, -12 + hr7() * 22); HN.add(s); }
  // côtes lointaines : île d'Ellesmere (ouest) et Groenland (est)
  for (const [x, sc] of [[-420, 1], [420, 1.1]]){ for (let i = 0; i < 6; i++){ const m = new THREE.Mesh(new THREE.ConeGeometry(80 + hr7() * 40, 70 + hr7() * 50, 6), vstd(0xffffff, {map: HSNOW, flatShading: true})); m.position.set(x + (hr7() - .5) * 120, 30, -300 + i * 120); m.scale.set(sc, 1, sc); HN.add(m); } }
  // glaçons
  for (let i = 0; i < 26; i++){ const ic = new THREE.Mesh(new THREE.BoxGeometry(3 + hr7() * 6, .6, 2 + hr7() * 5), vstd(0xf4f8fa)); ic.position.set(-160 + hr7() * 320, .2, -120 + hr7() * 240); if (Math.abs(ic.position.x) < 50 && Math.abs(ic.position.z) < 40) ic.position.x += 90; ic.rotation.y = hr7() * 3; HN.add(ic); } }
// drapeaux
const flagTex = (dk) => canvasTex(300, 200, (c) => { if (dk){ c.fillStyle = '#c8102e'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#fff'; c.fillRect(90, 0, 34, 200); c.fillRect(0, 83, 300, 34); } else { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#d52b1e'; c.fillRect(0, 0, 75, 200); c.fillRect(225, 0, 75, 200);
  c.beginPath(); const pts = [[150, 35], [162, 62], [185, 55], [178, 92], [200, 80], [205, 100], [190, 118], [195, 132], [158, 128], [160, 165], [140, 165], [142, 128], [105, 132], [110, 118], [95, 100], [100, 80], [122, 92], [115, 55], [138, 62]]; c.moveTo(...pts[0]); pts.forEach(p => c.lineTo(...p)); c.closePath(); c.fill(); } });
function hFlag(dk){ const g = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 4, 8), vstd(0xdddddd)); pole.position.y = 2; g.add(pole); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), vstd(0xffffff, {map: flagTex(dk), side: THREE.DoubleSide})); f.position.set(.78, 3.45, 0); g.add(f); g.userData.f = f; scene.add(g); return g; }
const flagCA = hFlag(false), flagDK = hFlag(true);
// bouteilles
function hBottle(col, label){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .62, 16), vstd(col, {roughness: .15, metalness: .1, transparent: true, opacity: .88})); b.position.y = .31; g.add(b); const n = new THREE.Mesh(new THREE.CylinderGeometry(.06, .1, .26, 12), vstd(col, {roughness: .15})); n.position.y = .75; g.add(n); const cap = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, .06, 10), vstd(0x222222)); cap.position.y = .9; g.add(cap);
  const l = new THREE.Mesh(new THREE.CylinderGeometry(.165, .165, .28, 16, 1, true), vstd(0xffffff, {map: canvasTex(256, 96, (c) => { c.fillStyle = '#f4ead0'; c.fillRect(0, 0, 256, 96); c.fillStyle = '#3a2010'; c.font = '700 30px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText(label, 128, 60); })})); l.position.y = .3; g.add(l); scene.add(g); return g; }
const whisky = hBottle(0xb86a1a, 'WHISKY'), schnaps = hBottle(0xd8e8d0, 'SCHNAPS');
// petit cairn où l'on dépose les bouteilles
const cairn = new THREE.Group(); scene.add(cairn); for (let i = 0; i < 7; i++){ const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.35 - i * .03), vstd(0x8a847a, {flatShading: true})); r.position.set((hr7() - .5) * .5, .2 + i * .22, (hr7() - .5) * .4); cairn.add(r); }
// bateau / navire
const ship = new THREE.Group(); scene.add(ship); { const hull = new THREE.Mesh(new THREE.BoxGeometry(6, 2.4, 22), vstd(0xb82020)); hull.position.y = 1; ship.add(hull); const cab = new THREE.Mesh(new THREE.BoxGeometry(5, 4, 6), vstd(0xf2f2f2)); cab.position.set(0, 4, -3); ship.add(cab); const m = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 6, 8), vstd(0x444444)); m.position.set(0, 8, -3); ship.add(m); }
// frontière tracée sur l'île (piquets + corde)
const border = new THREE.Group(); scene.add(border); for (let i = 0; i < 12; i++){ const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.2, 8), vstd(0xffcc33)); p.position.set(0, .6, -18 + i * 3.2); border.add(p); } { const r = new THREE.Mesh(new THREE.BoxGeometry(.06, .06, 36), vstd(0xffcc33)); r.position.set(0, 1.05, -.4); border.add(r); }
// table de la cérémonie (Ottawa, 2022)
const hTable = new THREE.Group(); scene.add(hTable); { const top = new THREE.Mesh(new THREE.BoxGeometry(6, .2, 2), vstd(0x6a4a2a)); top.position.y = 1.4; hTable.add(top); const cl = new THREE.Mesh(new THREE.BoxGeometry(6.05, 1.2, 2.05), vstd(0x1f3d5a)); cl.position.y = .8; hTable.add(cl);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), vstd(0xe8e4dc)); back.position.set(0, 3.5, -3); hTable.add(back); for (const [x, dk] of [[-4.5, false], [-2.5, true], [4.5, true]]){ const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), vstd(0xffffff, {map: flagTex(dk)})); f.position.set(x, 4.6, -2.95); hTable.add(f); }
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), vstd(0xffffff, {map: canvasTex(300, 200, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 300, 100); c.fillStyle = '#c8102e'; c.fillRect(0, 100, 300, 100); c.beginPath(); c.arc(115, 100, 50, Math.PI, 0); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(115, 100, 50, 0, Math.PI); c.fill(); })})); gl.position.set(2.5, 4.6, -2.95); hTable.add(gl); }
// figurines
const soldiers = [0x4a5a3a, 0x4a5a3a].map(c => ancien({coat: c, beret: true}));
const ministerDK = ancien({coat: 0x2a2a3a, beret: true});
const minCA = ancien({coat: 0x8a2a2a}), minDK = ancien({coat: 0x2a3a5a, beret: true}), minGL = ancien({coat: 0x3a5a4a, beret: true});
const inuit = ancien({coat: 0xc87a3a, beret: true});
// cartes et fiches
const hDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 10 ? 64 : 88; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const hMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('DÉTROIT DE NARES', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(200,190,170,.7)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 220); c.lineTo(330, 260); c.lineTo(360, 520); c.lineTo(300, 800); c.lineTo(340, 1100); c.lineTo(0, 1100); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(820, 220); c.lineTo(500, 300); c.lineTo(470, 560); c.lineTo(540, 820); c.lineTo(500, 1100); c.lineTo(820, 1100); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.font = '700 40px "DejaVu Serif", serif'; c.fillText('CANADA', 160, 700); c.font = 'italic 30px "DejaVu Serif", serif'; c.fillText('(île d\'Ellesmere)', 160, 745); c.font = '700 40px "DejaVu Serif", serif'; c.fillText('GROENLAND', 670, 700); c.font = 'italic 30px "DejaVu Serif", serif'; c.fillText('(Danemark)', 670, 745);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(415, 540, 16, 0, 7); c.fill(); c.font = '700 44px "DejaVu Serif", serif'; c.fillText('île Hans', 415, 610); }), roughness: .9})); scene.add(hMap);
const docIsl = hDoc('L\'ÎLE HANS', 'Tartupaluk en groenlandais', [['≈ 1,2 km²', 'de rocher'], ['0', 'habitant'], ['1973', 'la frontière s\'arrête autour']], 'entre le Canada et le Groenland');
const docWar = hDoc('1984', 'la « guerre du whisky »', [['un drapeau', 'canadien, puis danois'], ['une bouteille', 'whisky, puis schnaps'], ['à tour de rôle', 'pendant des années']], 'sources : National Geographic, CBC');
const docDeal = hDoc('14 JUIN 2022', 'Ottawa', [['coupée en deux', 'à peu près'], ['1re frontière', 'terrestre Canada-Europe'], ['1re frontière', 'terrestre du Groenland']], 'sources : CBC, Euronews, Library of Congress');
cairn.scale.setScalar(.6);
ALL.push(HN, flagCA, flagDK, whisky, schnaps, cairn, ship, border, hTable, ...soldiers, ministerDK, minCA, minDK, minGL, inuit, hMap, docIsl, docWar, docDeal);
function hnLook(){ look('day'); setSky('hans', 22, 160, 2.5, 1.2, .004); renderer.toneMappingExposure = .55; sunLight.intensity = 2.6; sunLight.color.set(0xfff4e4); hemi.intensity = 2.4; hemi.color.set(0xeef6ff); hemi.groundColor.set(0x8a9aa8); scene.fog = new THREE.Fog(0xe8eef2, 300, 1500); bloom.strength = .06; scene.environment = null; }
