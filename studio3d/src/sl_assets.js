// ===================== « ET C'EST VRAI » : Sealand, la principauté sur deux tours de béton =====================
const SL = new THREE.Group(); scene.add(SL);
const DECK = 20.2;
const SLSEA = noiseTex(256, 256, '#3a7aa0', ['#4a8ab0', '#2f6a90', '#5a9ac0', '#e8f4ff'], 2600, 3); SLSEA.wrapS = SLSEA.wrapT = THREE.RepeatWrapping; SLSEA.repeat.set(80, 80);
const CONC = noiseTex(256, 256, '#a8a49a', ['#98948a', '#b8b4aa', '#8a867c', '#7a5a40'], 3000, 3); CONC.wrapS = CONC.wrapT = THREE.RepeatWrapping; CONC.repeat.set(3, 4);
const seaM = vstd(0xffffff, {map: SLSEA, roughness: .2, metalness: .1});
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), seaM); s.rotation.x = -Math.PI / 2; SL.add(s); SL.userData.sea = s;
  for (const x of [-6, 6]){ const t = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, DECK - 1, 18), vstd(0xffffff, {map: CONC})); t.position.set(x, (DECK - 1) / 2 - .5, 0); SL.add(t); for (let k = 0; k < 4; k++){ const w = new THREE.Mesh(new THREE.BoxGeometry(.8, .6, .1), vstd(0x2a2a2a)); const a = k * Math.PI / 2 + .4; w.position.set(x + Math.sin(a) * 3.5, 8 + k * 2.2, Math.cos(a) * 3.5); w.rotation.y = a; SL.add(w); } }
  const deck = new THREE.Mesh(new THREE.BoxGeometry(24, 1.4, 14), vstd(0xffffff, {map: CONC})); deck.position.y = DECK - .7; SL.add(deck);
  for (const z of [-7, 7]){ const r = new THREE.Mesh(new THREE.BoxGeometry(24, .9, .12), vstd(0xd8d2c4)); r.position.set(0, DECK + .45, z); SL.add(r); } for (const x of [-12, 12]){ const r = new THREE.Mesh(new THREE.BoxGeometry(.12, .9, 14), vstd(0xd8d2c4)); r.position.set(x, DECK + .45, 0); SL.add(r); }
  const hut = new THREE.Mesh(new THREE.BoxGeometry(7, 3.4, 5), vstd(0xe8e0cc)); hut.position.set(-5, DECK + 1.7, -3.5); SL.add(hut); const hr = new THREE.Mesh(new THREE.BoxGeometry(7.4, .3, 5.4), vstd(0x6a6a6a)); hr.position.set(-5, DECK + 3.55, -3.5); SL.add(hr);
  for (let i = 0; i < 3; i++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1), vstd(0x8ac4e8)); w.position.set(-7 + i * 2, DECK + 2, -.99); SL.add(w); }
  const pad = new THREE.Mesh(new THREE.CircleGeometry(4, 24), vstd(0xffffff, {map: canvasTex(256, 256, (c) => { c.fillStyle = '#5a5a5a'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); c.arc(128, 128, 110, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.font = '900 150px DejaVu Sans'; c.textAlign = 'center'; c.fillText('H', 128, 182); })})); pad.rotation.x = -Math.PI / 2; pad.position.set(6, DECK + .02, 1); SL.add(pad);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 7, 8), vstd(0xdddddd)); pole.position.set(-10, DECK + 3.5, 5); SL.add(pole); }
// drapeau de Sealand (rouge / blanc / noir en diagonale)
const SL_FLAG = canvasTex(300, 200, (c) => { c.fillStyle = '#c8102e'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#111'; c.beginPath(); c.moveTo(300, 0); c.lineTo(300, 200); c.lineTo(0, 200); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 34; c.beginPath(); c.moveTo(-10, 207); c.lineTo(310, -7); c.stroke(); });
const slFlag = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6, 8, 4), vstd(0xffffff, {map: SL_FLAG, side: THREE.DoubleSide})); scene.add(slFlag);
function flagAt(x, y, z, t){ slFlag.position.set(x, y, z); const g = slFlag.geometry, p = g.attributes.position; for (let i = 0; i < p.count; i++){ const u = p.getX(i) + 1.2; p.setZ(i, Math.sin(u * 2.4 - t * 5) * .12 * u); } p.needsUpdate = true; }
// côte anglaise au loin
const coastSL = new THREE.Group(); scene.add(coastSL); { const l = new THREE.Mesh(new THREE.BoxGeometry(900, 6, 60), vstd(0x7a9a5a)); l.position.y = 3; coastSL.add(l); const cl = new THREE.Mesh(new THREE.BoxGeometry(900, 5.6, 4), vstd(0xe8e0cc)); cl.position.set(0, 2.8, 30); coastSL.add(cl); }
// hélicoptère
const heli = new THREE.Group(); scene.add(heli); { const b = new THREE.Mesh(new THREE.CapsuleGeometry(1.1, 2.4, 6, 12), vstd(0x2a4a7a)); b.rotation.x = Math.PI / 2; heli.add(b); const gl = new THREE.Mesh(new THREE.SphereGeometry(1.0, 16, 12), vstd(0x9ad0f0, {roughness: .1})); gl.position.set(0, .2, 1.4); heli.add(gl);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, 4), vstd(0x2a4a7a)); tail.position.set(0, .3, -3.6); heli.add(tail); const fin = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.2, .6), vstd(0x2a4a7a)); fin.position.set(0, .8, -5.4); heli.add(fin);
  for (const x of [-.8, .8]){ const sk = new THREE.Mesh(new THREE.BoxGeometry(.1, .1, 3.4), vstd(0x333333)); sk.position.set(x, -1.4, 0); heli.add(sk); }
  const rot = new THREE.Group(); rot.position.y = 1.35; heli.add(rot); for (let k = 0; k < 2; k++){ const bl = new THREE.Mesh(new THREE.BoxGeometry(9, .06, .35), vstd(0x222222)); bl.rotation.y = k * Math.PI / 2; rot.add(bl); } heli.userData.rot = rot; }
// bateau (ravitaillement / mercenaires)
const slBoat = new THREE.Group(); scene.add(slBoat); { const h = new THREE.Mesh(new THREE.BoxGeometry(3, 1.2, 8), vstd(0xe8e8e8)); h.position.y = .5; slBoat.add(h); const c = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 2.6), vstd(0x3a4a5a)); c.position.set(0, 1.9, -1); slBoat.add(c); }
// tribunal
const court = new THREE.Group(); scene.add(court); { const fl = new THREE.Mesh(new THREE.BoxGeometry(20, .2, 14), vstd(0x8a6a44)); court.add(fl); const w = new THREE.Mesh(new THREE.BoxGeometry(20, 10, .3), vstd(0xd8ccb0)); w.position.set(0, 5, -5); court.add(w); const bench = new THREE.Mesh(new THREE.BoxGeometry(6, 2.2, 1.6), vstd(0x6a4a2a)); bench.position.set(0, 1.1, -3.4); court.add(bench);
  const crest = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), vstd(0xc8a040)); crest.position.set(0, 6.4, -4.8); court.add(crest); }
// figurines
const roy = ancien({coat: 0x3a4a3a, beret: true}), joan = ancien({coat: 0x8a3a5a}), mike = ancien({coat: 0x2a4a7a, beret: true}), judge = ancien({coat: 0x111111});
const soldiers = [0x5a6a3a, 0x4a5a2a, 0x5a6a3a].map(c => ancien({coat: c, beret: true}));
const mercs = [0x2a2a2a, 0x3a3a3a, 0x2a2a30].map(c => ancien({coat: c, beret: true}));
const buyer = ancien({coat: 0xd88a3a, beret: true});
// documents
const slDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 9 ? 66 : 92; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const slMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText('MER DU NORD', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(90,130,80,.35)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 240); c.lineTo(300, 260); c.lineTo(360, 420); c.lineTo(420, 560); c.lineTo(380, 700); c.lineTo(440, 820); c.lineTo(300, 980); c.lineTo(60, 1000); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.font = '700 40px "DejaVu Serif", serif'; c.fillText('ANGLETERRE', 200, 640); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('Felixstowe', 300, 760);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(560, 780, 14, 0, 7); c.fill(); c.font = '700 44px "DejaVu Serif", serif'; c.fillText('Sealand', 640, 740); c.strokeStyle = '#c8102e'; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(440, 780); c.lineTo(545, 780); c.stroke(); c.setLineDash([]); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('≈ 12 km', 500, 830); }), roughness: .9})); scene.add(slMap);
const docFort = slDoc('ROUGHS TOWER', 'fort de la Seconde Guerre mondiale', [['1942', 'construit en mer'], ['2 TOURS', 'de béton, une plateforme'], ['abandonné', 'après la guerre']], 'au large du Suffolk (Angleterre)');
const docCourt = slDoc('TRIBUNAL', 'Essex, 1968', [['incompétent', 'hors du territoire britannique'], ['3 milles', 'limite des eaux de l\'époque'], ['1987', 'limite portée à 12 milles']], 'Sealand y voit une « reconnaissance »');
const docStatus = slDoc('SEALAND', "aujourd'hui", [['0 État', 'ne le reconnaît'], ['1', 'habitant permanent'], ['lord, baronne', 'titres vendus en ligne']], 'sources : CBS, NPR, Wikipédia');
ALL.push(SL, slFlag, coastSL, heli, slBoat, court, roy, joan, mike, judge, ...soldiers, ...mercs, buyer, slMap, docFort, docCourt, docStatus);
function slLook(){ look('day'); setSky('sealand', 30, 150, 3, 1.3, .004); renderer.toneMappingExposure = .54; sunLight.intensity = 2.6; sunLight.color.set(0xfff0d8); hemi.intensity = 2.4; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8aa0b0); scene.fog = new THREE.Fog(0xdde6ee, 260, 1400); bloom.strength = .06; scene.environment = null; }
