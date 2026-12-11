// ===================== « ET C'EST VRAI » : Tristan da Cunha, l'île habitée la plus isolée du monde =====================
let ts = 23; const tr = () => (ts = (ts * 16807) % 2147483647) / 2147483647;
const TR_GRASS = noiseTex(256, 256, '#6f9a4e', ['#5f8a40', '#7faa5c', '#567f3a', '#8cb468'], 4000, 4); TR_GRASS.wrapS = TR_GRASS.wrapT = THREE.RepeatWrapping; TR_GRASS.repeat.set(30, 30);
const TR_ROCK = noiseTex(256, 256, '#5a5048', ['#4a423a', '#6a6058', '#3e3832', '#776c62'], 5000, 5); TR_ROCK.wrapS = TR_ROCK.wrapT = THREE.RepeatWrapping; TR_ROCK.repeat.set(8, 8);
const TR_BRICK = canvasTex(256, 256, (c) => { c.fillStyle = '#d9d2c4'; c.fillRect(0, 0, 256, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++){ c.fillStyle = ['#a8503a', '#9a4632', '#b45a42', '#8e4230'][(x + y * 3) % 4]; c.fillRect(x * 32 + (y % 2) * 16 - 16 + 2, y * 16 + 2, 28, 12); } }); TR_BRICK.wrapS = TR_BRICK.wrapT = THREE.RepeatWrapping;
const TRG = new THREE.Group(); scene.add(TRG);
{ // le volcan (Queen Mary's Peak) + la plaine côtière au nord
  const cone = new THREE.Mesh(new THREE.ConeGeometry(150, 110, 48, 6), vstd(0xffffff, {map: TR_GRASS, flatShading: true})); cone.position.set(0, 50, -95); cone.receiveShadow = true; TRG.add(cone);
  const top = new THREE.Mesh(new THREE.ConeGeometry(38, 28, 24), vstd(0xffffff, {map: TR_ROCK, flatShading: true})); top.position.set(0, 92, -95); TRG.add(top);
  const snow = new THREE.Mesh(new THREE.ConeGeometry(16, 12, 20), vstd(0xf4f6f8)); snow.position.set(0, 101, -95); TRG.add(snow);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(152, 160, 6, 48), vstd(0xffffff, {map: TR_ROCK})); skirt.position.set(0, -1, -95); TRG.add(skirt);
  const cliff = new THREE.Mesh(new THREE.BoxGeometry(230, 5, 100), vstd(0xffffff, {map: TR_ROCK})); cliff.position.set(0, -1.2, 45); TRG.add(cliff);
  const plain = new THREE.Mesh(new THREE.BoxGeometry(226, 1, 96), vstd(0xffffff, {map: TR_GRASS})); plain.position.set(0, 1.5, 45); plain.receiveShadow = true; TRG.add(plain);
  // champs de pommes de terre
  for (let i = 0; i < 6; i++){ const pl = new THREE.Mesh(new THREE.BoxGeometry(12, .3, 9), vstd(0x6a4a30)); pl.position.set(45 + (i % 3) * 15, 2.1, 30 + Math.floor(i / 3) * 12); TRG.add(pl); for (let k = 0; k < 5; k++){ const r = new THREE.Mesh(new THREE.BoxGeometry(11, .4, .6), vstd(0x4f7a34)); r.position.set(45 + (i % 3) * 15, 2.35, 30 + Math.floor(i / 3) * 12 - 3.6 + k * 1.8); TRG.add(r); } }
  // murets de pierre
  for (let i = 0; i < 10; i++){ const w = new THREE.Mesh(new THREE.BoxGeometry(14, 1, .8), vstd(0xffffff, {map: TR_ROCK})); w.position.set(-70 + i * 14, 2.4, 22 + (i % 2) * 2); TRG.add(w); }
  // le village : Edinburgh of the Seven Seas
  const houses = []; for (let i = 0; i < 16; i++){ const x = -45 + (i % 8) * 9 + (tr() - .5) * 2, z = 52 + Math.floor(i / 8) * 13 + (tr() - .5) * 3; houses.push([x, z]); }
  houses.forEach(([x, z], i) => { const hg = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(6, 3.4, 4.2), vstd(0xf2efe6)); b.position.y = 1.7; b.castShadow = true; b.receiveShadow = true; hg.add(b);
    const r = new THREE.Mesh(roofGeo(6.2, 4.4, 1.5), vstd([0x2f6a4a, 0xa8402e, 0x3a5a8a, 0x2f6a4a][i % 4])); r.position.y = 3.4; hg.add(r);
    for (const sx of [-1.6, 1.6]){ const wi = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), vstd(0x3a4a5a)); wi.position.set(sx, 2, 2.11); hg.add(wi); }
    const d = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.8), vstd([0x2a4a8a, 0xa83a2a, 0x2f6a4a][i % 3])); d.position.set(0, .9, 2.11); hg.add(d);
    hg.position.set(x, 2, z); hg.rotation.y = (tr() - .5) * .3; TRG.add(hg); });
  const church = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(6, 4.2, 10), vstd(0xf6f2e8)); b.position.y = 2.1; church.add(b); const r = new THREE.Mesh(roofGeo(6.2, 10.2, 2.2), vstd(0x6a6a6a)); r.position.y = 4.2; church.add(r); const cr1 = new THREE.Mesh(new THREE.BoxGeometry(.25, 1.6, .25), vstd(0xf6f2e8)); cr1.position.set(0, 7, 5); church.add(cr1); const cr2 = new THREE.Mesh(new THREE.BoxGeometry(1, .25, .25), vstd(0xf6f2e8)); cr2.position.set(0, 7.3, 5); church.add(cr2); }
  church.position.set(-55, 2, 64); church.rotation.y = .1; TRG.add(church);
  // le port : Calshot Harbour
  for (const [x, w, r] of [[8, 20, 0], [30, 14, -.4]]){ const bw = new THREE.Mesh(new THREE.BoxGeometry(w, 2.4, 3), vstd(0xb8b4ac)); bw.position.set(x, .6, 99); bw.rotation.y = r; TRG.add(bw); }
  const slip = new THREE.Mesh(new THREE.BoxGeometry(8, .6, 10), vstd(0xa8a49c)); slip.position.set(18, .9, 92); TRG.add(slip);
  for (let i = 0; i < 3; i++){ const bt = new THREE.Group(); const h = new THREE.Mesh(new THREE.BoxGeometry(1.6, .8, 4.4), vstd([0xd8d8d0, 0x2a5a8a, 0xa83a2a][i])); bt.add(h); bt.position.set(12 + i * 4, .4, 94 - i); bt.rotation.y = .2 * i; TRG.add(bt); }
}
// panneau « Calshot Harbour »
const harbourSign = new THREE.Group(); scene.add(harbourSign); { const s = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.5), vstd(0xffffff, {map: canvasTex(1024, 320, (c) => { c.fillStyle = '#1f3a5a'; c.fillRect(0, 0, 1024, 320); c.strokeStyle = '#f6f0e1'; c.lineWidth = 10; c.strokeRect(14, 14, 996, 292); c.fillStyle = '#f6f0e1'; c.textAlign = 'center'; c.font = '700 116px "DejaVu Serif", serif'; c.fillText('CALSHOT', 512, 160); c.font = '700 84px "DejaVu Serif", serif'; c.fillText('HARBOUR', 512, 268); })})); s.position.y = 3.2; harbourSign.add(s); for (const x of [-2, 2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 3, .2), vstd(0x5a4a3a)); p.position.set(x, 1.5, -.1); harbourSign.add(p); } }
// le volcan qui se réveille (1961)
const vent = new THREE.Group(); scene.add(vent); { const c = new THREE.Mesh(new THREE.ConeGeometry(9, 9, 20, 1, true), vstd(0x3a3430, {flatShading: true, side: THREE.DoubleSide})); c.position.y = 4.5; vent.add(c); const lava = new THREE.Mesh(new THREE.CircleGeometry(3.2, 20), vstd(0xff6a1a, {emissive: 0xff4a00, emissiveIntensity: 2.2})); lava.rotation.x = -Math.PI / 2; lava.position.y = 8.6; vent.add(lava);
  const smoke = []; for (let i = 0; i < 14; i++){ const s = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + (i % 4), 1), vstd(0xd8d4d0, {transparent: true, opacity: .8, flatShading: true})); vent.add(s); smoke.push(s); } vent.userData.smoke = smoke;
  const flows = []; for (let i = 0; i < 4; i++){ const f = new THREE.Mesh(new THREE.BoxGeometry(1.2, .5, 8), vstd(0xff5a10, {emissive: 0xff3a00, emissiveIntensity: 1.6})); f.position.set(-3 + i * 2, 2.6 - i * .2, 7 + i); f.rotation.x = .35; vent.add(f); flows.push(f); } }
function ventAnim(t){ vent.userData.smoke.forEach((s, i) => { const k = (t * .18 + i / 14) % 1; s.position.set(Math.sin(i * 2.3) * (2 + k * 6), 9 + k * 34, Math.cos(i * 1.7) * (2 + k * 5)); s.scale.setScalar(.6 + k * 2.2); s.material.opacity = .85 * (1 - k * .7); }); }
// bateaux
function trShip(o){ const g = new THREE.Group(); const hull = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.l), vstd(o.hull)); hull.position.y = o.h / 2 - .8; g.add(hull); const bow = new THREE.Mesh(new THREE.ConeGeometry(o.w * .72, o.w * 1.6, 4), vstd(o.hull)); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.scale.set(1, 1, .6); bow.position.set(0, o.h / 2 - .8, o.l / 2 + o.w * .45); g.add(bow);
  const band = new THREE.Mesh(new THREE.BoxGeometry(o.w + .05, o.h * .18, o.l + .05), vstd(o.band)); band.position.y = o.h - .9; g.add(band);
  o.decks.forEach(([w, h, l, z, y]) => { const d = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), vstd(0xf4f2ec)); d.position.set(0, y + h / 2, z); d.castShadow = true; g.add(d); for (let k = 0; k < Math.floor(l / 1.6); k++) for (const s of [-1, 1]){ const wi = new THREE.Mesh(new THREE.PlaneGeometry(.5, .4), vstd(0x2a3a4a)); wi.position.set(s * (w / 2 + .01), y + h * .55, z - l / 2 + .8 + k * 1.6); wi.rotation.y = s * Math.PI / 2; g.add(wi); } });
  o.funnels.forEach(([z, y]) => { const f = new THREE.Mesh(new THREE.CylinderGeometry(o.w * .16, o.w * .18, o.w * .55, 16), vstd(o.funnel)); f.position.set(0, y, z); g.add(f); const tp = new THREE.Mesh(new THREE.CylinderGeometry(o.w * .165, o.w * .165, o.w * .12, 16), vstd(0x1a1a1a)); tp.position.set(0, y + o.w * .3, z); g.add(tp); });
  scene.add(g); return g; }
const liner = trShip({w: 9, h: 6, l: 70, hull: 0xb8a8c8, band: 0xa83a2a, funnel: 0xd8482a, decks: [[7.6, 2.4, 40, -2, 5.2], [6, 2, 24, -4, 7.6]], funnels: [[-4, 12]]});
const fishBoat = trShip({w: 5, h: 3.4, l: 18, hull: 0xa83a2a, band: 0xf4f2ec, funnel: 0x2a3a5a, decks: [[3.6, 2.4, 5, -3, 2.6]], funnels: [[-5.4, 6.2]]});
// Calshot (Angleterre) : maisons de brique, école
const CALG = new THREE.Group(); scene.add(CALG);
{ const g = new THREE.Mesh(new THREE.BoxGeometry(400, 3, 400), vstd(0xffffff, {map: TR_GRASS})); g.position.y = .2; g.receiveShadow = true; CALG.add(g);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(9, 400), vstd(0x55585c)); road.rotation.x = -Math.PI / 2; road.position.y = 1.72; CALG.add(road);
  const walk = new THREE.Mesh(new THREE.PlaneGeometry(3, 400), vstd(0xb8b4ac)); walk.rotation.x = -Math.PI / 2; walk.position.set(-6, 1.73, 0); CALG.add(walk);
  for (let i = 0; i < 9; i++){ const hg = new THREE.Group(); const bt = TR_BRICK.clone(); bt.needsUpdate = true; bt.repeat.set(2, 2); const b = new THREE.Mesh(new THREE.BoxGeometry(7.4, 7, 7), vstd(0xffffff, {map: bt})); b.position.y = 3.5; b.castShadow = true; hg.add(b);
    const r = new THREE.Mesh(roofGeo(7.6, 7.2, 2.6), vstd(0x4a4e56)); r.position.y = 7; hg.add(r); for (const [x, y] of [[-1.9, 2], [1.9, 2], [-1.9, 5], [1.9, 5]]){ const wi = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.4), vstd(0xdfe8f0)); wi.position.set(x, y, 3.51); hg.add(wi); }
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), vstd([0x2a4a8a, 0x1f5a3a, 0xa83a2a][i % 3])); d.position.set(0, 1.1, 3.51); hg.add(d); const ch = new THREE.Mesh(new THREE.BoxGeometry(.8, 1.6, .8), vstd(0x8e4230)); ch.position.set(2.6, 8.8, 0); hg.add(ch);
    hg.position.set(-12, 1.7, -40 + i * 7.6); hg.rotation.y = Math.PI / 2; CALG.add(hg); }
  const school = new THREE.Group(); { const bt = TR_BRICK.clone(); bt.needsUpdate = true; bt.repeat.set(4, 2); const b = new THREE.Mesh(new THREE.BoxGeometry(22, 6, 9), vstd(0xffffff, {map: bt})); b.position.y = 3; school.add(b); const r = new THREE.Mesh(roofGeo(22.2, 9.2, 2), vstd(0x4a4e56)); r.position.y = 6; school.add(r);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.3), vstd(0xffffff, {map: canvasTex(900, 150, (c) => { c.fillStyle = '#f6f0e1'; c.fillRect(0, 0, 900, 150); c.fillStyle = '#1f3a5a'; c.textAlign = 'center'; c.font = '700 96px "DejaVu Serif", serif'; c.fillText('SCHOOL', 450, 112); })})); s.position.set(0, 4.6, 4.52); school.add(s);
    for (let k = 0; k < 6; k++){ const wi = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.6), vstd(0xdfe8f0)); wi.position.set(-8.5 + k * 3.4, 2.2, 4.51); school.add(wi); } }
  school.position.set(14, 1.7, 4); school.rotation.y = -Math.PI / 2; CALG.add(school);
  for (let i = 0; i < 5; i++){ const lp = new THREE.Mesh(new THREE.BoxGeometry(.2, 5, .2), vstd(0x2a2a2a)); lp.position.set(-5, 4.2, -30 + i * 14); CALG.add(lp); }
  const car = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 4.2), vstd(0x2a6a8a)); b.position.y = .9; car.add(b); const t = new THREE.Mesh(new THREE.BoxGeometry(1.8, .8, 2.2), vstd(0x2a6a8a)); t.position.set(0, 1.8, -.2); car.add(t); for (const [x, z] of [[-1, 1.3], [1, 1.3], [-1, -1.3], [1, -1.3]]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .3, 14), vstd(0x1a1a1a)); w.rotation.z = Math.PI / 2; w.position.set(x, .42, z); car.add(w); } }
  car.position.set(2, 1.72, 10); CALG.add(car); CALG.userData.car = car;
  CALG.position.set(2600, 0, 0); }
const CX = 2600;
// ---- figurines (laine, bonnets) ----
function trFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0'; if (o.skin){ p.userData.head.material[0].color.set(o.skin); p.userData.faceM.map = oldFace('calm', o.skin); }
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.SphereGeometry(.47, 18, 10, 0, Math.PI * 2, 0, 1.3), vstd(o.cap)); h.position.y = 2.3; p.add(h); const pom = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), vstd(0xf4f2ec)); pom.position.y = 2.82; p.add(pom); }
  if (o.scarf){ const s = new THREE.Mesh(new THREE.TorusGeometry(.34, .1, 8, 18), vstd(o.scarf)); s.rotation.x = Math.PI / 2; s.position.y = 1.85; p.add(s); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function trMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const islanders = [trFig(0x2a4a7a, 0x8a8a8a, {cap: 0xa83a2a}), trFig(0x7a5a3a, 0x3a2614, {scarf: 0x2f6a4a}), trFig(0x8a3a3a, 0x6a3a1a, {cap: 0x2a4a7a}), trFig(0x3a5a3a, 0xd8d8d8, {scarf: 0xa83a2a}), trFig(0x5a4a6a, 0x2a1d14, {cap: 0xf2b705, skin: '#d8a880'}), trFig(0x6a6a5a, 0xb8b8b8, {cap: 0x2f6a4a})];
const kids = [trFig(0xf2b705, 0x6a3a1a, {kid: true, cap: 0xa83a2a}), trFig(0x3a8ad0, 0x2a1d14, {kid: true, scarf: 0xf2b705})];
// documents
const trMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 52px "DejaVu Serif", serif'; c.fillText('ATLANTIQUE SUD', 410, 110); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 155);
  c.fillStyle = '#9fc0d8'; c.fillRect(60, 200, 700, 880); c.fillStyle = '#c8d8a8'; c.strokeStyle = '#2a2018'; c.lineWidth = 4; c.beginPath(); c.moveTo(560, 760); c.lineTo(760, 700); c.lineTo(760, 1080); c.lineTo(620, 1080); c.lineTo(600, 900); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(60, 200); c.lineTo(260, 200); c.lineTo(200, 380); c.lineTo(60, 420); c.closePath(); c.fill(); c.stroke();
  const P = (x, y, col, r) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }; P(240, 860, '#b22234', 18); P(470, 400, '#2a2018', 12); P(660, 930, '#2a2018', 12);
  c.strokeStyle = '#7a2a1a'; c.lineWidth = 5; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(240, 860); c.lineTo(470, 400); c.stroke(); c.beginPath(); c.moveTo(240, 860); c.lineTo(660, 930); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#7a2a1a'; c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Tristan da Cunha', 260, 820); c.fillStyle = '#2a2018'; c.font = '700 36px "DejaVu Serif", serif'; c.fillText('Sainte-Hélène', 560, 380); c.fillText('Le Cap', 650, 990);
  c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('≈ 2 400 km', 470, 640); c.fillText('≈ 2 800 km', 470, 940); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('Afrique', 690, 1050); }), roughness: .9})); scene.add(trMap);
const trCard = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('TRISTAN DA CUNHA', 410, 130); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText('territoire britannique', 410, 185);
  [['1', 'seul village'], ['≈ 250', 'habitants'], ['0', 'aéroport'], ['≈ 1', 'semaine de bateau']].forEach(([n, l], i) => { const y = 300 + i * 172; c.fillStyle = '#7a2a1a'; c.font = '700 96px "DejaVu Serif", serif'; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 44px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('Edinburgh of the Seven Seas', 410, 1110); }), roughness: .9})); scene.add(trCard);
const trEvac = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('OCTOBRE 1961', 410, 140); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('évacuation de toute l\'île', 410, 200);
  c.fillStyle = '#7a2a1a'; c.font = '700 170px "DejaVu Serif", serif'; c.fillText('264', 410, 440); c.fillStyle = '#2a2018'; c.font = 'italic 46px "DejaVu Serif", serif'; c.fillText('habitants', 410, 510);
  ['Tristan', '↓', 'Le Cap', '↓', 'Southampton'].forEach((s, i) => { c.font = (i % 2 ? '700 46px' : '700 48px') + ' "DejaVu Serif", serif'; c.fillText(s, 410, 590 + i * 62); }); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('(Angleterre)', 410, 900); }), roughness: .9})); scene.add(trEvac);
ALL.push(TRG, harbourSign, vent, liner, fishBoat, CALG, ...islanders, ...kids, trMap, trCard, trEvac);
