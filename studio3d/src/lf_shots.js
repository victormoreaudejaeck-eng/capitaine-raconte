// ===================== Llanfair PG : plans =====================
function lfLook(){ look('day'); setSky('lf', 38, 210, 2.2, 1.2, .003); renderer.toneMappingExposure = .6; sunLight.intensity = 2.8; sunLight.color.set(0xfff0d8); hemi.intensity = 2.1; hemi.color.set(0xeaf0ff); hemi.groundColor.set(0x6a8a4a); scene.fog = new THREE.Fog(0xd8e4ee, 380, 1500); bloom.strength = .1; scene.environment = null; }
const LL = (...x) => { lfLook(); only(sky, LFG, ...x); };
const LDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceL = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 1.55 * s, h.y + 2.4 * s, h.z + dz * 1.55 * s), V(h.x, h.y + 2.0 * s, h.z), fov); };
const putL = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); lfMood(p, mood); };
const bobL = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const BX = 6; // centre de la pancarte
const SHOTS = {
  // 1 — accroche
  aerial_lf(t, p){ LL(); cam(V(BX + 40 - p * 8, 60 - p * 12, 80 - p * 10), V(BX - 6, 0, 8), 40); sunFollow(V(0, 0, 0)); return {lower: ['LLANFAIR PG', 'île d\'Anglesey · pays de Galles'], focusY: .5, band: .22, tilt: 7}; },
  sign_pan(t, p){ LL(); cam(V(BX - 9 + p * 18, 4.3, 9), V(BX - 9 + p * 18, 4.1, 0), 40); sunFollow(V(BX, 0, 0)); return {focusY: .45, band: .3, tilt: 3}; },
  tourist_back(t, p){ LL(lfTourists[0]); putL(lfTourists[0], BX, 0, 6 + p * 2.5, Math.PI, 'wow'); lfTourists[0].rotation.y = 0; faceL(lfTourists[0], .5, 1.6); sunFollow(V(BX, 0, 6)); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — le nom d'origine
  church_lf(t, p){ LL(); cam(V(6 - p * 2, 6, 62), V(24, 5, 34), 42); sunFollow(V(24, 0, 34)); return {lower: ['LLANFAIRPWLLGWYNGYLL', 'le nom d\'origine'], focusY: .45, band: .3, tilt: 4}; },
  short_card(t, p){ LDOC(lfShort); lfShort.position.set(0, 0, 0); lfShort.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  local_face(t, p){ LL(lfLocals[0]); putL(lfLocals[0], -6, 0, 18, .3, 'calm'); faceL(lfLocals[0], .6, 1.4 - p * .15); sunFollow(V(-6, 0, 18)); return {focusY: .45, band: .3, tilt: 3}; },
  // 3 — le train
  map_lf(t, p){ LDOC(lfMap); lfMap.position.set(0, 0, 0); lfMap.rotation.set(0, 0, 0); cam(V(0, -.05, 3.2 - p * .25), V(0, -.05, 0), 40); return {recon: true, tilt: 0}; },
  train_arrive(t, p){ LL(lfTrain); lfRun(lerp(-70, -10, p), t); cam(V(-6, 3.4, -20), V(lerp(-40, -14, p), 2.4, -6), 42); sunFollow(V(0, 0, -6)); return {lower: ['LE TRAIN', 'ligne Chester – Holyhead'], focusY: .5, band: .3, tilt: 4}; },
  train_pass(t, p){ LL(lfTrain, lfLocals[1]); lfRun(lerp(-20, 30, p), t); putL(lfLocals[1], -4, 1, -.5, -.6, 'side'); cam(V(-8, 3.4, 4.5), V(0, 2.4, -4), 42); sunFollow(V(0, 0, -4)); return {focusY: .5, band: .3, tilt: 4}; },
  // 4 — le nom rallongé
  village_meet(t, p){ LL(...lfOld); lfOld.forEach((o, i) => { putL(o, -4 + i * 1.5, 0, 16 + (i % 2) * .6, [0.5, 0, -0.5][i], i === 1 ? 'round' : 'calm'); bobL(o, t, i); }); cam(V(-2.5, 3.2, 22.5 - p * .6), V(-2.5, 2.4, 16), 40); sunFollow(V(-3, 0, 16)); return {lower: ['ANNÉES 1860', 'une idée pour attirer les voyageurs'], focusY: .45, band: .3, tilt: 3}; },
  old_face(t, p){ LL(lfOld[1]); putL(lfOld[1], -2.5, 0, 16, 0, 'wow'); faceL(lfOld[1], -.4, 1.5 - p * .15); sunFollow(V(-2.5, 0, 16)); return {focusY: .45, band: .3, tilt: 3}; },
  long_card(t, p){ LDOC(lfLong); lfLong.position.set(0, 0, 0); lfLong.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  sign_full(t, p){ LL(); cam(V(BX + p * 2, 14, 62 - p * 4), V(BX, 4.2, 0), 40); sunFollow(V(BX, 0, 0)); return {lower: ['58 LETTRES', 'le plus long nom de village d\'Europe'], focusY: .45, band: .3, tilt: 4}; },
  // 5 — ça marche
  shrug(t, p){ LL(lfOld[0], lfOld[2]); putL(lfOld[0], -3.4, 0, 16, .6, 'side'); putL(lfOld[2], -1.8, 0, 16.3, -.6, 'side2'); cam(V(-2.6, 3.0, 20.5 - p * .4), V(-2.6, 2.3, 16), 40); sunFollow(V(-3, 0, 16)); return {focusY: .45, band: .3, tilt: 3}; },
  tourists_photo(t, p){ LL(...lfTourists); lfTourists.forEach((u, i) => { putL(u, BX - 3 + i * 2, 0, 7 + (i % 2) * 1.2, 0, 'wow'); u.rotation.y = Math.PI; }); cam(V(BX + .5, 3.4, 19.5 - p), V(BX, 3.2, 0), 42); sunFollow(V(BX, 0, 4)); return {focusY: .45, band: .3, tilt: 3}; },
  tourist_face(t, p){ LL(lfTourists[1]); putL(lfTourists[1], BX + 3, 0, 7, 0, 'wow'); faceL(lfTourists[1], .5, 1.5 - p * .15); sunFollow(V(BX, 0, 7)); return {focusY: .45, band: .3, tilt: 3}; },
  ticket_doc(t, p){ LDOC(lfTicket); lfTicket.position.set(0, 0, 0); lfTicket.rotation.set(0, 0, 0); cam(V(lerp(-.5, .5, p), 0, 2.4), V(lerp(-.5, .5, p), 0, 0), 40); return {tilt: 0}; },
  // 6 — le musée
  museum_doc(t, p){ LDOC(lfMuseum); lfMuseum.position.set(0, 0, 0); lfMuseum.rotation.set(0, 0, 0); cam(V(0, -.2, 15.5 - p * .6), V(0, -.2, 0), 40); return {lower: ['PRÈS DE 6 MÈTRES', 'une ancienne pancarte de la gare'], tilt: 0}; },
  vrai_lf(t, p){ LL(...lfTourists.slice(0, 2)); putL(lfTourists[0], BX - 2, 0, 7, Math.PI, 'wow'); putL(lfTourists[1], BX + 2, 0, 7.6, Math.PI, 'wow'); cam(V(BX - 3, 5, 24 - p), V(BX, 3.5, 0), 42); sunFollow(V(BX, 0, 0)); return {vrai: true, focusY: .45, band: .3, tilt: 4}; },
  // 7 — Llanfair PG
  locals_pg(t, p){ LL(lfPG, lfLocals[1], lfLocals[2]); lfPG.position.set(40, 0, 12); lfPG.rotation.set(0, 0, 0); putL(lfLocals[1], 38.8, 0, 13.6, .3, 'round'); putL(lfLocals[2], 41.2, 0, 13.6, -.3, 'calm'); cam(V(40, 3.0, 22 - p * .6), V(40, 2.7, 12), 40); sunFollow(V(40, 0, 12)); return {focusY: .45, band: .3, tilt: 3}; },
  local_face2(t, p){ LL(lfLocals[1], lfPG); lfPG.position.set(41.6, 0, 10.5); putL(lfLocals[1], 40, 0, 13, .2, 'round'); faceL(lfLocals[1], .5, 1.5 - p * .15); sunFollow(V(40, 0, 13)); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — 1915
  wi_doc(t, p){ LDOC(lfWI); lfWI.position.set(0, 0, 0); lfWI.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  women_group(t, p){ LL(...lfWomen); lfWomen.forEach((w, i) => { putL(w, -14 + i * 1.5, 0, 28 + (i % 2) * .7, [.4, .15, -.15, -.4][i], i % 2 ? 'round' : 'calm'); bobL(w, t, i); }); cam(V(-11.8, 3.2, 35 - p * .6), V(-11.8, 2.4, 28), 40); sunFollow(V(-12, 0, 28)); return {lower: ['SEPTEMBRE 1915', 'le premier Women\'s Institute britannique'], focusY: .45, band: .3, tilt: 3}; },
  woman_face(t, p){ LL(lfWomen[1]); putL(lfWomen[1], -12, 0, 28, 0, 'calm'); faceL(lfWomen[1], .4, 1.5 - p * .15); sunFollow(V(-12, 0, 28)); return {focusY: .45, band: .3, tilt: 3}; },
  // 9 — question
  q_tourist(t, p){ LL(lfTourists[2]); putL(lfTourists[2], BX, 0, 7, 0, 'round'); faceL(lfTourists[2], -.5, 1.5 - p * .15); sunFollow(V(BX, 0, 7)); return {focusY: .45, band: .3, tilt: 3}; },
  brand_lf(t, p){ LL(); cam(V(-60, 110, 140 + p * 10), V(0, 0, 10), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
