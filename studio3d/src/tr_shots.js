// ===================== Tristan da Cunha : plans =====================
function tLook(){ look('day'); setSky('tristan', 34, 200, 2.2, 1.3, .004); renderer.toneMappingExposure = .66; sunLight.intensity = 2.9; sunLight.color.set(0xfff0dc); hemi.intensity = 2.0; hemi.color.set(0xe4eeff); hemi.groundColor.set(0x5a7a4a); water.material.uniforms.waterColor.value.set(0x0b4a5e); scene.fog = new THREE.Fog(0xd6e4ee, 420, 2200); bloom.strength = .1; scene.environment = null; }
function cLook(){ tLook(); setSky('calshot', 26, 160, 4.5, 1.1, .006); renderer.toneMappingExposure = .58; sunLight.color.set(0xf4f0ea); hemi.intensity = 1.8; scene.fog = new THREE.Fog(0xdde4ea, 200, 1200); }
const TT = (...x) => { tLook(); only(sky, water, TRG, ...x); water.position.y = 0; };
const TSEA = (...x) => { tLook(); only(sky, water, ...x); water.position.y = 0; };
const CC = (...x) => { cLook(); only(sky, water, CALG, ...x); water.position.y = 0; };
const TDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const YP = 2.0, YC = 1.72;
const faceT = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 2.5 * s, h.y + 2.45 * s, h.z + dz * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); };
const putT = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); trMood(p, mood); };
const bobT = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const rock = (b, t, k = 0) => { b.rotation.z = Math.sin(t * 1.3 + k) * .04; b.rotation.x = Math.sin(t * 1.1 + k) * .03; b.position.y = Math.sin(t * 1.5 + k) * .25; };
const SHOTS = {
  // 1 — accroche : pas d'aéroport
  tr_aerial(t, p){ TT(); cam(V(170 - p * 20, 120 - p * 8, 330 - p * 10), V(0, 25, -30), 40); sunFollow(V(0, 0, 0)); return {lower: ['PAS D\'AÉROPORT', 'seulement le bateau'], focusY: .5, band: .22, tilt: 6}; },
  ship_sea(t, p){ TT(fishBoat); rock(fishBoat, t); fishBoat.position.set(40, fishBoat.position.y + .3, 300 - p * 8); fishBoat.rotation.y = Math.PI; cam(V(66, 9, 330 - p * 6), V(40, 3, 296 - p * 8), 42); sunFollow(V(40, 0, 300)); return {focusY: .5, band: .3, tilt: 3}; },
  local_face(t, p){ TT(islanders[0]); putT(islanders[0], -10, YP, 72, 0, 'calm'); faceT(islanders[0], .5, 1.5 - p * .15); sunFollow(V(-10, 0, 72)); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — l'île la plus isolée
  map_doc(t, p){ TDOC(trMap); trMap.position.set(0, 0, 0); trMap.rotation.set(0, 0, 0); cam(V(.05, -.05, 3.2 - p * .25), V(0, -.05, 0), 40); return {tilt: 0}; },
  island_wide(t, p){ TT(); cam(V(-160 + p * 20, 26, 270), V(0, 40, -60), 40); sunFollow(V(0, 0, 0)); return {lower: ['TRISTAN DA CUNHA', 'l\'île habitée la plus isolée'], focusY: .5, band: .25, tilt: 5}; },
  // 3 — un seul village
  village_street(t, p){ TT(islanders[1], islanders[2]); putT(islanders[1], -20 + p * 3, YP, 58.5, Math.PI / 2, 'calm'); putT(islanders[2], -21.4 + p * 3, YP, 59.6, Math.PI / 2, 'side'); bobT(islanders[1], t); bobT(islanders[2], t, 1); cam(V(-5, 4.4, 59.6), V(-18, 3.6, 58.6), 42); sunFollow(V(-15, 0, 60)); return {lower: ['LE SEUL VILLAGE', 'Edinburgh of the Seven Seas'], focusY: .45, band: .3, tilt: 3}; },
  villagers_group(t, p){ const g = islanders.slice(2, 6); TT(...g); g.forEach((v, i) => { putT(v, -1.7 + i * 1.13 - 8, YP, 73 + (i % 2) * .7, [.4, .15, -.15, -.4][i], i % 2 ? 'round' : 'calm'); bobT(v, t, i); }); cam(V(-8, 5.3, 84.5 - p * .6), V(-8, 4.2, 73.3), 40); sunFollow(V(-8, 0, 73)); return {focusY: .45, band: .3, tilt: 3}; },
  names_doc(t, p){ TDOC(trCard); trCard.position.set(0, 0, 0); trCard.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  // 4 — octobre 1961
  vent_erupt(t, p){ TT(vent); vent.position.set(-75, 2, 60); ventAnim(t); cam(V(-22 - p * 4, 13, 112), V(-62, 13, 60), 42); sunFollow(V(-60, 0, 60)); return {lower: ['OCTOBRE 1961', 'le volcan se réveille'], recon: true, focusY: .45, band: .3, tilt: 4}; },
  shock_face(t, p){ TT(islanders[3], vent); vent.position.set(-75, 2, 60); ventAnim(t); putT(islanders[3], -40, YP, 76, -.35, 'wow'); faceT(islanders[3], -.4, 1.5 - p * .15); sunFollow(V(-40, 0, 76)); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_tr(t, p){ TT(vent); vent.position.set(-75, 2, 60); ventAnim(t); cam(V(-210 + p * 15, 70, 300), V(-40, 25, 30), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .45, band: .3, tilt: 5}; },
  // 5 — évacuation
  evac_doc(t, p){ TDOC(trEvac); trEvac.position.set(0, 0, 0); trEvac.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  liner_sea(t, p){ TSEA(liner); rock(liner, t); liner.position.set(500, liner.position.y, 40 - p * 10); liner.rotation.y = 0; cam(V(540, 14, 70 - p * 6), V(500, 6, 30 - p * 10), 42); sunFollow(V(500, 0, 30)); return {lower: ['NOVEMBRE 1961', 'vers l\'Angleterre'], recon: true, focusY: .5, band: .3, tilt: 3}; },
  deck_group(t, p){ const g = islanders.slice(0, 3); TSEA(liner, ...g); liner.position.set(500, 0, 0); liner.rotation.set(0, 0, 0); g.forEach((v, i) => { putT(v, 500 - 1.3 + i * 1.3, 7.6, 14 + (i % 2) * .6, [.25, 0, -.25][i], ['side', 'calm', 'side2'][i]); }); cam(V(500, 10.6, 24.5 - p * .5), V(500, 9.6, 14), 40); sunFollow(V(500, 0, 14)); return {recon: true, focusY: .45, band: .3, tilt: 3}; },
  // 6 — Calshot
  calshot_street(t, p){ const g = [islanders[1], islanders[4], kids[0]]; CC(...g); g.forEach((v, i) => { putT(v, CX - 6 + (i % 2) * .9, YC, -6 + p * 4 + i * 1.6, 0, i === 2 ? 'round' : 'calm'); bobT(v, t, i); }); const car = CALG.userData.car; car.position.set(2, 1.72, 30 - p * 60); car.rotation.y = Math.PI; cam(V(CX + 7, 5.5, 18), V(CX - 4, 3, -2), 42); sunFollow(V(CX, 0, 0)); return {lower: ['CALSHOT', 'près de Southampton'], focusY: .45, band: .3, tilt: 3}; },
  kid_face(t, p){ CC(kids[0]); putT(kids[0], CX - 5, YC, 6, Math.PI / 2, 'round'); faceT(kids[0], 1.5 - p * .15, .4); sunFollow(V(CX, 0, 6)); return {focusY: .45, band: .3, tilt: 3}; },
  work_group(t, p){ const g = [islanders[0], islanders[3], islanders[5]]; CC(...g); g.forEach((v, i) => { putT(v, CX - 6, YC, -1.3 + i * 1.3, Math.PI / 2 + [.3, 0, -.3][i], i === 1 ? 'wow' : 'calm'); bobT(v, t, i); }); cam(V(CX + 4.5 - p * .5, 3.4, 0), V(CX - 6, 3.0, 0), 40); sunFollow(V(CX, 0, 0)); return {focusY: .45, band: .3, tilt: 3}; },
  // 7 — le retour, 1963
  return_boat(t, p){ TT(fishBoat); rock(fishBoat, t); fishBoat.position.set(12, fishBoat.position.y + .3, 165 - p * 10); fishBoat.rotation.y = Math.PI; cam(V(30, 15, 200 - p * 8), V(6, 18, 60), 42); sunFollow(V(10, 0, 120)); return {lower: ['1963', 'le retour'], focusY: .5, band: .3, tilt: 4}; },
  smile_face(t, p){ TT(islanders[4]); putT(islanders[4], 10, YP, 80, 0, 'round'); faceT(islanders[4], .5, 1.5 - p * .15); sunFollow(V(10, 0, 80)); return {focusY: .45, band: .3, tilt: 3}; },
  island_return(t, p){ const g = [islanders[2], islanders[5], kids[1], islanders[1]]; TT(...g); g.forEach((v, i) => { putT(v, 14 + i * 1.3, YP, 88 - p * 3 - (i % 2) * .8, Math.PI + (i - 1.5) * .15, i === 2 ? 'round' : 'calm'); bobT(v, t, i); }); cam(V(26, 7.5, 108 - p * 2), V(16, 3.4, 84), 42); sunFollow(V(16, 0, 86)); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — Calshot Harbour
  harbour_sign(t, p){ TT(harbourSign); harbourSign.position.set(16, 2, 88); harbourSign.rotation.set(0, 0, 0); cam(V(16.4, 5.4, 101 - p * .6), V(16, 5.0, 88), 40); sunFollow(V(16, 0, 88)); return {focusY: .45, band: .3, tilt: 3}; },
  harbour_wide(t, p){ TT(harbourSign); harbourSign.position.set(16, 2, 88); cam(V(55 - p * 5, 30, 150), V(18, 0, 92), 40); sunFollow(V(18, 0, 92)); return {lower: ['CALSHOT HARBOUR', 'le port de Tristan'], focusY: .5, band: .3, tilt: 5}; },
  elder_face(t, p){ TT(islanders[3], harbourSign); harbourSign.position.set(16, 2, 88); putT(islanders[3], 12, YP, 84, .2, 'calm'); faceT(islanders[3], .5, 1.5 - p * .15); sunFollow(V(12, 0, 84)); return {focusY: .45, band: .3, tilt: 3}; },
  // 9 — question
  q_face(t, p){ TT(islanders[1]); putT(islanders[1], -24, YP, 72, 0, 'round'); faceT(islanders[1], -.5, 1.5 - p * .15); sunFollow(V(-24, 0, 72)); return {focusY: .45, band: .3, tilt: 3}; },
  brand_tr(t, p){ TT(); cam(V(-120, 140, 380 + p * 10), V(0, 20, -20), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
