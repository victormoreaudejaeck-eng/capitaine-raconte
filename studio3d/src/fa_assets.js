// ===================== « ET C'EST VRAI » : l'île des Faisans, française six mois par an =====================
let fs7 = 23; const fr7 = () => (fs7 = (fs7 * 16807) % 2147483647) / 2147483647;
const FA = new THREE.Group(); scene.add(FA);
const FGRASS = noiseTex(256, 256, '#7aa050', ['#6a9040', '#8ab060', '#5a8038'], 4000, 3); FGRASS.wrapS = FGRASS.wrapT = THREE.RepeatWrapping; FGRASS.repeat.set(40, 40);
const FWAT = noiseTex(256, 256, '#4a8a9a', ['#5a9aaa', '#3a7a8a', '#8ac0c8'], 2500, 3); FWAT.wrapS = FWAT.wrapT = THREE.RepeatWrapping; FWAT.repeat.set(30, 30);
{ const river = new THREE.Mesh(new THREE.PlaneGeometry(800, 80), vstd(0xffffff, {map: FWAT, roughness: .2, metalness: .1})); river.rotation.x = -Math.PI / 2; river.position.y = .02; FA.add(river);
  for (const s of [-1, 1]){ const bank = new THREE.Mesh(new THREE.BoxGeometry(800, 2, 300), vstd(0xffffff, {map: FGRASS})); bank.position.set(0, 0, s * 190); FA.add(bank);
    for (let i = 0; i < 22; i++){ const x = -110 + i * 10 + fr7() * 4, z = s * (50 + fr7() * 20); const w = 5 + fr7() * 2, h = 5 + fr7() * 4; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), vstd(s < 0 ? 0xf2ede2 : 0xece4d2)); b.position.set(x, h / 2 + 1, z); FA.add(b);
      const rf = new THREE.Mesh(roofGeo(w, 5, 1.8), vstd(0xb0503a, {side: THREE.DoubleSide})); rf.position.set(x, h + 1, z); FA.add(rf);
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.4), vstd(s < 0 ? 0xa83a2a : 0x2a6a3a)); sh.position.set(x - w / 2 - .01, h / 2 + 1.5, z); sh.rotation.y = -Math.PI / 2; FA.add(sh); } }
  // l'île
  const isl = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.2, 28), vstd(0xffffff, {map: FGRASS})); isl.scale.set(34, 1, 9); isl.position.y = .4; FA.add(isl);
  const shore = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .8, 28), vstd(0xb8a888)); shore.scale.set(35, 1, 9.6); shore.position.y = .15; FA.add(shore);
  FA.userData.trees = []; for (let i = 0; i < 16; i++){ const tr = new THREE.Mesh(new THREE.SphereGeometry(1.6 + fr7(), 10, 8), vstd(0x3a6a2a)); const a = fr7() * Math.PI * 2, r = .3 + fr7() * .6; tr.position.set(Math.cos(a) * 28 * r, 3.4, Math.sin(a) * 6 * r); FA.add(tr); const tk = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, 2.4, 6), vstd(0x6a4a2a)); tk.position.set(tr.position.x, 1.8, tr.position.z); FA.add(tk); FA.userData.trees.push(tr, tk); }
  // monument
  const mon = new THREE.Group(); mon.position.set(-6, 1, 0); FA.add(mon); FA.userData.mon = mon; const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1, 2.4), vstd(0xd8d2c4)); base.position.y = .5; mon.add(base); const sh = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3, 1.4), vstd(0xe8e2d4)); sh.position.y = 2.5; mon.add(sh);
  const plq = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .8), vstd(0xffffff, {map: canvasTex(300, 200, (c) => { c.fillStyle = '#d8d2c4'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#3a3028'; c.font = '700 54px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('1659', 150, 120); })})); plq.position.set(0, 2.6, .71); mon.add(plq); }
// mât et drapeaux
const faPole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 6, 8), vstd(0xdddddd)); scene.add(faPole);
const FLAG_FR = canvasTex(300, 200, (c) => { c.fillStyle = '#0055a4'; c.fillRect(0, 0, 100, 200); c.fillStyle = '#ffffff'; c.fillRect(100, 0, 100, 200); c.fillStyle = '#ef4135'; c.fillRect(200, 0, 100, 200); });
const FLAG_ES = canvasTex(300, 200, (c) => { c.fillStyle = '#c60b1e'; c.fillRect(0, 0, 300, 200); c.fillStyle = '#ffc400'; c.fillRect(0, 50, 300, 100); });
const faFlag = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.4, 8, 4), vstd(0xffffff, {map: FLAG_FR, side: THREE.DoubleSide})); scene.add(faFlag);
function faFlagSet(fr, x, y, z, t){ faFlag.material.map = fr ? FLAG_FR : FLAG_ES; faFlag.material.needsUpdate = true; faPole.position.set(x, y - 1.8, z); faFlag.position.set(x + 1.1, y, z); const g = faFlag.geometry, p = g.attributes.position; for (let i = 0; i < p.count; i++){ const u = p.getX(i) + 1.05; p.setZ(i, Math.sin(u * 2.4 - t * 5) * .12 * u); } p.needsUpdate = true; }
// panneau accès interdit
const noEntry = new THREE.Group(); scene.add(noEntry); { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), vstd(0xffffff, {map: canvasTex(480, 260, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 480, 260); c.strokeStyle = '#c8102e'; c.lineWidth = 16; c.strokeRect(8, 8, 464, 244); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '700 50px "DejaVu Sans", sans-serif'; c.fillText('ACCÈS', 240, 110); c.fillText('INTERDIT', 240, 180); })})); p.position.y = 2; noEntry.add(p); const pl = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 2, 8), vstd(0x888888)); pl.position.set(0, 1, -.03); noEntry.add(pl); }
// pavillon des négociations (1659)
const pavil = new THREE.Group(); scene.add(pavil); { const fl = new THREE.Mesh(new THREE.BoxGeometry(9, .3, 6), vstd(0x8a6a44)); fl.position.y = .15; pavil.add(fl); for (const x of [-4, 4]) for (const z of [-2.6, 2.6]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, 4, 8), vstd(0xc8a060)); c.position.set(x, 2.2, z); pavil.add(c); }
  const roof = new THREE.Mesh(roofGeo(9.6, 6.6, 2), vstd(0x8a2a2a, {side: THREE.DoubleSide})); roof.position.y = 4.2; pavil.add(roof); const tbl = new THREE.Mesh(new THREE.BoxGeometry(4, .15, 1.6), vstd(0x5a3a1a)); tbl.position.y = 1.6; pavil.add(tbl); for (const x of [-1.8, 1.8]) for (const z of [-.6, .6]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.6, .12), vstd(0x5a3a1a)); l.position.set(x, .8, z); pavil.add(l); }
  const doc = new THREE.Mesh(new THREE.PlaneGeometry(.8, 1), vstd(0xf6f0e1)); doc.rotation.x = -Math.PI / 2; doc.position.set(0, 1.69, 0); pavil.add(doc); }
// bateaux des officiers
function faBoat(col){ const g = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(2.2, .8, 5), vstd(col)); h.position.y = .3; g.add(h); const c = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 1.6), vstd(0xeeeeee)); c.position.set(0, 1.2, -.8); g.add(c); scene.add(g); return g; }
const boatFR = faBoat(0x1f3d7a), boatES = faBoat(0xa82a2a);
// figurines
const diploFR = ancien({coat: 0x1f3d7a, beret: true}), diploES = ancien({coat: 0x6a1a1a, beret: true});
const offFR = ancien({coat: 0x1a2a4a, beret: true}), offES = ancien({coat: 0x2a2a2a, beret: true});
const locals = [0x5a4a6a, 0x3a5a4a, 0x7a5a3a].map((c, i) => ancien({coat: c, beret: i !== 1}));
// documents
const faDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 10 ? 64 : 88; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const faMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('LA BIDASSOA', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('frontière France / Espagne', 410, 165);
  c.fillStyle = 'rgba(90,140,170,.55)'; c.beginPath(); c.moveTo(0, 560); c.bezierCurveTo(250, 520, 560, 640, 820, 580); c.lineTo(820, 680); c.bezierCurveTo(560, 740, 250, 620, 0, 660); c.closePath(); c.fill();
  c.fillStyle = '#2a2018'; c.font = '700 46px "DejaVu Serif", serif'; c.fillText('FRANCE', 410, 380); c.font = 'italic 38px "DejaVu Serif", serif'; c.fillText('Hendaye', 600, 470); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('ESPAGNE', 410, 900); c.font = 'italic 38px "DejaVu Serif", serif'; c.fillText('Irun', 260, 800);
  c.fillStyle = '#7a9a4a'; c.beginPath(); c.ellipse(420, 615, 70, 20, 0, 0, 7); c.fill(); c.fillStyle = '#c8102e'; c.font = '700 40px "DejaVu Serif", serif'; c.fillText('île des Faisans', 420, 720); }), roughness: .9})); scene.add(faMap);
const docTreaty = faDoc('TRAITÉ', 'des Pyrénées', [['7 nov. 1659', 'signé sur l\'île'], ['la paix', 'entre France et Espagne'], ['Louis XIV', 'épousera l\'infante Marie-Thérèse']], 'France / Espagne');
const docCal = faDoc('CALENDRIER', 'qui commande ?', [['1er févr. → 31 juil.', 'ESPAGNE'], ['1er août → 31 janv.', 'FRANCE'], ['6 mois', 'chacun son tour']], 'depuis le XIXe siècle');
const docCondo = faDoc('CONDOMINIUM', 'territoire partagé', [['le plus petit', 'du monde'], ['0', 'habitant'], ['interdite', 'au public']], 'sources : Public Sénat, Wikipédia');
ALL.push(FA, faPole, faFlag, noEntry, pavil, boatFR, boatES, diploFR, diploES, offFR, offES, ...locals, faMap, docTreaty, docCal, docCondo);
function faLook(){ look('day'); setSky('faisans', 34, 150, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8a9a60); scene.fog = new THREE.Fog(0xe8ece4, 220, 1200); bloom.strength = .06; scene.environment = null; }
