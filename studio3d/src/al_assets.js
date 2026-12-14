// ===================== « ET C'EST VRAI » : Alert (Nunavut), le lieu habité en permanence le plus au nord du monde =====================
let als = 91; const alr = () => (als = (als * 16807) % 2147483647) / 2147483647;
const AL_SNOW = noiseTex(256, 256, '#dfe6ee', ['#cfd8e2', '#eef3f8', '#c4cfdc'], 3000, 3); AL_SNOW.wrapS = AL_SNOW.wrapT = THREE.RepeatWrapping; AL_SNOW.repeat.set(60, 60);
const AL_ROCK = noiseTex(256, 256, '#8a8680', ['#7a766e', '#9a968e', '#6e6a64', '#a8a49a'], 3500, 5); AL_ROCK.wrapS = AL_ROCK.wrapT = THREE.RepeatWrapping; AL_ROCK.repeat.set(5, 5);
const AL_ICE = noiseTex(256, 256, '#dbe9f2', ['#c8dcea', '#eef6fb', '#b8d0e2'], 2500, 6); AL_ICE.wrapS = AL_ICE.wrapT = THREE.RepeatWrapping; AL_ICE.repeat.set(30, 30);
const AL_GRAV = noiseTex(256, 256, '#9a9184', ['#8a8174', '#aaa194', '#7e766a'], 3000, 3); AL_GRAV.wrapS = AL_GRAV.wrapT = THREE.RepeatWrapping; AL_GRAV.repeat.set(2, 30);
// paysage : toundra enneigée, collines pelées, mer gelée
const AG = new THREE.Group(); scene.add(AG);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), vstd(0xffffff, {map: AL_SNOW})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; AG.add(g);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(900, 400), vstd(0xffffff, {map: AL_ICE, roughness: .35})); sea.rotation.x = -Math.PI / 2; sea.position.set(0, .05, -260); AG.add(sea);
  for (let i = 0; i < 40; i++){ const r = new THREE.Mesh(new THREE.BoxGeometry(3 + alr() * 6, .6 + alr(), 2 + alr() * 3), vstd(0xf2f8fc, {flatShading: true})); r.position.set(-300 + alr() * 600, .3, -90 - alr() * 200); r.rotation.y = alr() * 3; AG.add(r); }
  for (let i = 0; i < 16; i++){ const side = i % 2 ? 1 : -1; const h = 18 + alr() * 22, r = 40 + alr() * 30; const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), vstd(0xffffff, {map: AL_ROCK, flatShading: true})); m.position.set(side * (90 + alr() * 120), h / 2 - 3, 40 + alr() * 220); m.rotation.y = alr() * 3; m.scale.set(1, 1, .8); AG.add(m);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .5, h * .5, 7), vstd(0xf4f8fc, {flatShading: true})); cap.position.set(m.position.x, h * .75 - 3, m.position.z); cap.rotation.y = m.rotation.y; AG.add(cap); } }
// la station : bâtiments préfabriqués, antennes, citernes
const station = new THREE.Group(); scene.add(station);
{ const cols = [0x3a6a8a, 0xd8cdb0, 0x5a8a6a, 0xb8462a, 0xe8e2d0, 0x3a6a8a, 0xd8cdb0, 0x6a7a8a];
  const spots = [[-14, -6, 14, 7], [2, -10, 18, 8], [18, -4, 10, 7], [-10, 8, 9, 6], [6, 6, 12, 6], [-26, 4, 8, 6], [24, 10, 9, 6], [-2, 20, 10, 5]];
  spots.forEach(([x, z, w, d], i) => { const h = 4 + (i % 3) * 1.4; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(cols[i])); b.position.set(x, h / 2, z); b.castShadow = b.receiveShadow = true; station.add(b);
    const rf = new THREE.Mesh(new THREE.BoxGeometry(w + .4, .4, d + .4), vstd(0xf4f8fc)); rf.position.set(x, h + .2, z); station.add(rf);
    for (let k = 0; k < Math.floor(w / 3); k++){ const wn = new THREE.Mesh(new THREE.PlaneGeometry(1, .9), new THREE.MeshBasicMaterial({color: 0xffe6a8})); wn.position.set(x - w / 2 + 1.6 + k * 3, h * .55, z + d / 2 + .02); station.add(wn); } });
  for (const [x, z, h] of [[-30, -20, 26], [30, -18, 22], [12, -26, 18]]){ const m = new THREE.Mesh(new THREE.CylinderGeometry(.25, .4, h, 6), vstd(0xd84a2a)); m.position.set(x, h / 2, z); station.add(m); for (let k = 1; k < 5; k++){ const s = new THREE.Mesh(new THREE.BoxGeometry(.9, .2, .9), vstd(0xf4f4f4)); s.position.set(x, h * k / 5, z); station.add(s); } }
  const dish = new THREE.Mesh(new THREE.SphereGeometry(3, 24, 12, 0, Math.PI * 2, 0, 1.1), vstd(0xf2f2f2, {side: THREE.DoubleSide})); dish.position.set(-20, 5.5, 18); dish.rotation.x = -2.2; station.add(dish); const dp = new THREE.Mesh(new THREE.CylinderGeometry(.4, .5, 4, 8), vstd(0x8a8a8a)); dp.position.set(-20, 2, 18); station.add(dp);
  for (let i = 0; i < 4; i++){ const tk = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 5, 20), vstd(0xe8e4da)); tk.position.set(36 + i * 7.5, 2.5, 22); tk.castShadow = true; station.add(tk); } }
// le panneau des distances
const signpost = new THREE.Group(); scene.add(signpost);
{ const pole = new THREE.Mesh(new THREE.CylinderGeometry(.14, .16, 5.4, 10), vstd(0x6a4a2a)); pole.position.y = 2.7; pole.castShadow = true; signpost.add(pole);
  const arrows = [['ALERT', '82° 30\' N', 0, 4.9, '#b8102a'], ['PÔLE NORD', '817 km', .35, 4.0, '#1e3a6a'], ['OTTAWA', '4 151 km', -.4, 3.1, '#1e3a6a']];
  arrows.forEach(([a, b, ry, y, bg], i) => { const tex = canvasTex(640, 200, (c) => { c.fillStyle = bg; c.beginPath(); if (i === 0){ c.rect(0, 0, 640, 200); } else { c.moveTo(0, 0); c.lineTo(560, 0); c.lineTo(640, 100); c.lineTo(560, 200); c.lineTo(0, 200); c.closePath(); } c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 72px "DejaVu Serif", serif'; c.fillText(a, 290, 92); c.font = 'italic 48px "DejaVu Serif", serif'; c.fillStyle = '#f2c94c'; c.fillText(b, 290, 165); });
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, .75, .08), [vstd(0x333), vstd(0x333), vstd(0x333), vstd(0x333), vstd(0xffffff, {map: tex}), vstd(0xffffff, {map: tex})]); m.position.set(i === 0 ? 0 : 1.05, y, 0); const piv = new THREE.Group(); piv.rotation.y = ry; piv.add(m); signpost.add(piv); }); }
// figurines (style maquette)
function rFig(coat, hair, o = {}){ const p = ancien({coat, beret: o.beret}); p.userData.skin = o.skin || '#e8c3a0';
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.bobble){ const h = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 10, 0, Math.PI * 2, 0, 1.5), vstd(o.bobble)); h.position.y = 2.42; p.add(h); const pm = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), vstd(0xf4f4f4)); pm.position.y = 2.86; p.add(pm); }
  if (o.stache){ const s = new THREE.Mesh(new THREE.BoxGeometry(.42, .08, .06), vstd(0x6a6a6a)); s.position.set(0, 2.08, .52); p.add(s); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function rMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
// figurines en parka
function parka(coat, o = {}){ const p = rFig(coat, o.hair ?? 0x3a2614, {bobble: o.hat}); if (false && o.hood){ const hd = new THREE.Mesh(new THREE.TorusGeometry(.46, .13, 8, 20), vstd(0xd8ccb4, {roughness: 1})); hd.position.set(0, 2.2, .1); p.add(hd); } return p; }
const crew = [parka(0xc8202a, {hood: true, hat: 0x1e2a3a}), parka(0x2a4a3a, {hat: 0xc8202a}), parka(0x1e3a6a, {hood: true, hat: 0xf2b705}), parka(0xe86a1a, {hat: 0x2a2a2a}), parka(0x5a5a62, {hood: true, hat: 0x2a5aa8}), parka(0xc8202a, {hat: 0xe8e8e8, hair: 0xa86a2a})];
const sailors = [rFig(0x1a2238, 0x3a2614, {cap: 0x1a2238, stache: true}), rFig(0x1a2238, 0x5a3a1a, {cap: 0x1a2238}), rFig(0x2a2a30, 0x8a8a8a, {cap: 0x111111, stache: true})];
const meteo = rFig(0x6a5a3a, 0x3a2614, {cap: 0x4a3a2a});
// HMS Alert pris dans les glaces (1875-1876)
const ship = new THREE.Group(); scene.add(ship);
{ const hull = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 20), vstd(0x1a1a1a)); hull.position.y = 1.2; ship.add(hull); const bow = new THREE.Mesh(new THREE.ConeGeometry(2.5, 5, 4), vstd(0x1a1a1a)); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.position.set(0, 1.2, 12.4); bow.scale.set(1, 1, .7); ship.add(bow);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.06, .4, 20.02), vstd(0xd8c8a0)); stripe.position.y = 2.3; ship.add(stripe); const deck = new THREE.Mesh(new THREE.BoxGeometry(4.6, .2, 19.6), vstd(0x8a6a4a)); deck.position.y = 2.75; ship.add(deck);
  for (const [z, h] of [[-5, 16], [2, 19], [8, 14]]){ const m = new THREE.Mesh(new THREE.CylinderGeometry(.18, .25, h, 8), vstd(0x5a4028)); m.position.set(0, 2.8 + h / 2, z); ship.add(m); for (const k of [.45, .7]){ const y = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 6, 6), vstd(0x5a4028)); y.rotation.z = Math.PI / 2; y.position.set(0, 2.8 + h * k, z); ship.add(y); } }
  const fun = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 3, 12), vstd(0xd8c060)); fun.position.set(0, 4.3, -1.5); ship.add(fun);
  const tent = new THREE.Mesh(new THREE.BoxGeometry(4.8, .2, 19), vstd(0xe8e0cc)); tent.position.y = 6.6; ship.add(tent);
  for (let i = 0; i < 14; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(2 + alr() * 3, .8 + alr() * 1.2, 2 + alr() * 2), vstd(0xf2f8fc, {flatShading: true})); const a = i / 14 * Math.PI * 2; b.position.set(Math.cos(a) * (5 + alr() * 4), .4, Math.sin(a) * (12 + alr() * 3)); b.rotation.set(alr() * .4, alr() * 3, alr() * .3); ship.add(b); }
  ship.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
// station météo de 1950 : cabane, abri à instruments, ballon-sonde
const wx = new THREE.Group(); scene.add(wx);
{ const hut = new THREE.Mesh(new THREE.BoxGeometry(6, 3.4, 5), vstd(0x8a6a4a)); hut.position.y = 1.7; hut.castShadow = true; wx.add(hut); const rf = new THREE.Mesh(roofGeo(6.2, 5.2, 1.6), vstd(0xf4f8fc)); rf.position.y = 3.4; wx.add(rf);
  const scr = new THREE.Mesh(new THREE.BoxGeometry(1, 1, .8), vstd(0xf8f8f8)); scr.position.set(5, 1.6, 2); wx.add(scr); for (const lx of [-.35, .35]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.2, .08), vstd(0xf8f8f8)); l.position.set(5 + lx, .6, 2); wx.add(l); }
  const flag = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 6, 6), vstd(0x888888)); flag.position.set(-4, 3, 2); wx.add(flag); const ane = new THREE.Mesh(new THREE.SphereGeometry(.25, 8, 6), vstd(0x333333)); ane.position.set(-4, 6.1, 2); wx.add(ane);
  const balloon = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), vstd(0xf4f4f0, {roughness: .4})); balloon.scale.set(1, 1.15, 1); wx.add(balloon); wx.userData.balloon = balloon; const str = new THREE.Mesh(new THREE.CylinderGeometry(.015, .015, 3, 4), vstd(0x555555)); wx.add(str); wx.userData.str = str; }
function balloonAt(k){ const b = wx.userData.balloon, s = wx.userData.str; b.position.set(2 + k * 2, 4 + k * 18, 3); s.position.set(b.position.x, b.position.y - 2.4, 3); }
// la piste et l'avion de ravitaillement (générique)
const strip = new THREE.Mesh(new THREE.PlaneGeometry(14, 300), vstd(0xffffff, {map: AL_GRAV, roughness: 1})); strip.rotation.x = -Math.PI / 2; strip.position.y = .04; strip.receiveShadow = true; scene.add(strip);
const alPlane = new THREE.Group(); scene.add(alPlane);
{ const gm = vstd(0x6a7466), dm = vstd(0x4a524a); const f = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 22, 16), gm); f.rotation.x = Math.PI / 2; alPlane.add(f); const nose = new THREE.Mesh(new THREE.SphereGeometry(1.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), gm); nose.rotation.x = Math.PI / 2; nose.position.z = 11; nose.scale.set(1, 1, 1.4); alPlane.add(nose);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(30, .4, 3.4), gm); wing.position.set(0, 1.4, 2); alPlane.add(wing); for (const x of [-10, -5, 5, 10]){ const e = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 3, 10), dm); e.rotation.x = Math.PI / 2; e.position.set(x, 1, 3.5); alPlane.add(e); const pr = new THREE.Mesh(new THREE.BoxGeometry(3.4, .25, .12), vstd(0x222222)); pr.position.set(x, 1, 5.1); alPlane.add(pr); alPlane.userData['p' + x] = pr; }
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.4, 6, 4), gm); tail.position.set(0, 4, -9.5); alPlane.add(tail); const st = new THREE.Mesh(new THREE.BoxGeometry(11, .3, 3), gm); st.position.set(0, 1.6, -9.5); alPlane.add(st);
  const rnd = new THREE.Mesh(new THREE.CircleGeometry(.8, 20), vstd(0xb8102a)); rnd.position.set(1.62, .4, 4); rnd.rotation.y = Math.PI / 2; alPlane.add(rnd);
  alPlane.traverse(o => { if (o.isMesh) o.castShadow = true; }); }
function propsSpin(t){ for (const k in alPlane.userData) alPlane.userData[k].rotation.z = t * 40; }
const drums = new THREE.Group(); scene.add(drums); for (let i = 0; i < 18; i++){ const d = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 1.2, 14), vstd([0x2a6a3a, 0xc8202a, 0x1e3a6a][i % 3], {metalness: .3})); d.position.set((i % 6) * .95, .6, Math.floor(i / 6) * .95); d.castShadow = true; drums.add(d); }
// soleil de minuit
const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({color: 0xfff2c0, fog: false, toneMapped: false})); scene.add(sunDisc);
// documents papier
const alDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const alMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('LE GRAND NORD', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.arc(410, 560, 330, 0, 7); c.stroke(); c.setLineDash([10, 10]); c.beginPath(); c.arc(410, 560, 200, 0, 7); c.stroke(); c.setLineDash([]);
  c.fillStyle = 'rgba(120,90,50,.15)'; c.beginPath(); c.moveTo(110, 900); c.lineTo(160, 720); c.lineTo(250, 690); c.lineTo(300, 760); c.lineTo(340, 820); c.lineTo(280, 960); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(560, 900); c.lineTo(520, 700); c.lineTo(600, 640); c.lineTo(720, 760); c.lineTo(700, 960); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(410, 560, 12, 0, 7); c.fill(); c.font = '700 40px "DejaVu Serif", serif'; c.fillText('Pôle Nord', 410, 520);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(330, 740, 16, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Alert', 300, 700); c.strokeStyle = '#c8102e'; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(335, 730); c.lineTo(405, 572); c.stroke(); c.setLineDash([]); c.fillStyle = '#c8102e'; c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('817 km', 440, 660);
  c.fillStyle = '#2a2018'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('Canada', 200, 1000); c.fillText('Groenland', 640, 1000); }), roughness: .9})); scene.add(alMap);
const docPop = alDoc('ALERT', 'Nunavut, Canada', [['0', 'habitant au recensement'], ['~50', 'personnes sur place'], ['6 mois', 'puis on est relevé']], 'militaires, météo, techniciens');
const docSun = alDoc('LE SOLEIL', 'à Alert', [['OCT.→FÉV.', 'il ne se lève pas'], ['ÉTÉ', 'il ne se couche pas'], ['24 h', 'de jour, en juin']], 'à 82° de latitude nord');
const docBox = alDoc('OPÉRATION', 'BOXTOP', [['2×', 'par an, depuis le Groenland'], ['24 h/24', 'pendant 2 semaines'], ['+1 million', 'de litres de carburant']], 'au printemps : le carburant');
ALL.push(AG, station, signpost, ...crew, ...sailors, meteo, ship, wx, strip, alPlane, drums, sunDisc, alMap, docPop, docSun, docBox);
function alLook(){ look('day'); setSky('alert', 16, 25, 2, 1.2, .002); renderer.toneMappingExposure = .46; sunLight.intensity = 1.6; sunLight.color.set(0xffe8c8); hemi.intensity = 2.6; hemi.color.set(0xeef2ff); hemi.groundColor.set(0xc4ccd8); scene.fog = new THREE.Fog(0xe2e8f0, 220, 950); bloom.strength = .05; }
