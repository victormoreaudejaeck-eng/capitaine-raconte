// ===================== Hum : plans =====================
function humLook(){ look('day'); setSky('hum', 40, 200, 2.0, 1.2, .003); renderer.toneMappingExposure = .62; sunLight.intensity = 2.8; sunLight.color.set(0xfff0d8); hemi.intensity = 2.1; hemi.color.set(0xeaf0ff); hemi.groundColor.set(0x6a8a4a); scene.fog = new THREE.Fog(0xd8e4ee, 380, 1600); bloom.strength = .1; scene.environment = null; }
const HH = (...x) => { humLook(); only(sky, HUMG, GLAG, ...x); };
const HDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const Y0 = .17;
const faceH = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 1.55 * s, h.y + 2.4 * s, h.z + dz * 1.55 * s), V(h.x, h.y + 2.0 * s, h.z), fov); };
const putH = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); humMood(p, mood); };
const bobH = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GX = 200;
const SHOTS = {
  // 1 — accroche
  hum_aerial(t, p){ HH(); cam(V(62 - p * 10, 44 - p * 6, 88 - p * 6), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['HUM', 'Istrie · Croatie'], focusY: .5, band: .22, tilt: 7}; },
  gate_walk(t, p){ HH(humLocals[0], humLocals[1]); putH(humLocals[0], -.7, Y0, 18.5 - p * 3, Math.PI, 'calm'); putH(humLocals[1], .8, Y0, 19.3 - p * 3, Math.PI, 'side'); bobH(humLocals[0], t); bobH(humLocals[1], t, 1); cam(V(6, 3.2, 25 - p), V(0, 2.6, 16), 42); sunFollow(V(0, 0, 15)); return {focusY: .45, band: .3, tilt: 3}; },
  villager_face(t, p){ HH(humLocals[0]); putH(humLocals[0], 0, Y0, 11, 0, 'calm'); faceH(humLocals[0], .5, 1.5 - p * .15); sunFollow(V(0, 0, 11)); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — la plus petite ville du monde
  bell_tower(t, p){ HH(); cam(V(-20 + p * 3, 13, 30), V(-3.5, 11, -1.5), 42); sunFollow(V(0, 0, 0)); return {lower: ['« LA PLUS PETITE', 'VILLE DU MONDE »'], focusY: .4, band: .3, tilt: 3}; },
  villagers_group(t, p){ const g = humLocals.slice(1, 5); HH(...g); g.forEach((v, i) => { putH(v, -1.7 + i * 1.13, Y0, 2 + (i % 2) * .7, [.4, .15, -.15, -.4][i], i % 2 ? 'round' : 'calm'); bobH(v, t, i); }); cam(V(0, 3.3, 11.5 - p * .6), V(0, 2.2, 2.3), 40); sunFollow(V(0, 0, 2)); return {focusY: .45, band: .3, tilt: 3}; },
  // 3 — recensements
  census_doc(t, p){ HDOC(humCensus); humCensus.position.set(0, 0, 0); humCensus.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  villager_face2(t, p){ HH(humLocals[4]); putH(humLocals[4], 3, Y0, 6, 0, 'wow'); faceH(humLocals[4], -.5, 1.5 - p * .15); sunFollow(V(3, 0, 6)); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_hum(t, p){ HH(); cam(V(-40 + p * 8, 22, 60), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .45, band: .3, tilt: 5}; },
  // 4 — rattachée à Buzet
  map_doc(t, p){ HDOC(humMap); humMap.position.set(0, 0, 0); humMap.rotation.set(0, 0, 0); cam(V(0, -.05, 3.2 - p * .25), V(0, -.05, 0), 40); return {recon: true, tilt: 0}; },
  elders_side(t, p){ HH(humLocals[3], humLocals[5]); putH(humLocals[3], -.8, Y0, 3, .5, 'side'); putH(humLocals[5], .8, Y0, 3.3, -.5, 'side2'); cam(V(0, 3.0, 9.4 - p * .4), V(0, 2.2, 3), 40); sunFollow(V(0, 0, 3)); return {focusY: .45, band: .3, tilt: 3}; },
  // 5 — l'élection du župan
  loggia_meet(t, p){ HH(...humMen); humMen.forEach((m, i) => { const a = -1.1 + i * .55; putH(m, 5.2 - 3.3 + i * .25, Y0, 4.2 - 2.4 + i * 1.2, Math.PI / 2 + (i - 2) * .25, i === 2 ? 'round' : 'calm'); bobH(m, t, i); }); cam(V(-6, 4.8, 12.5 - p * .5), V(3.2, 2.0, 3.6), 42); sunFollow(V(4, 0, 4)); return {lower: ['CHAQUE ANNÉE, EN JUIN', 'l\'élection du župan'], focusY: .45, band: .3, tilt: 3}; },
  man_face(t, p){ HH(humMen[1]); putH(humMen[1], 1, Y0, 8, 0, 'calm'); faceH(humMen[1], .5, 1.5 - p * .15); sunFollow(V(1, 0, 8)); return {focusY: .45, band: .3, tilt: 3}; },
  men_group(t, p){ const g = humMen.slice(0, 3); HH(...g); g.forEach((m, i) => { putH(m, -1.15 + i * 1.15, Y0, 3 + (i % 2) * .5, [.35, 0, -.35][i], i === 1 ? 'wow' : 'calm'); bobH(m, t, i); }); cam(V(0, 3.1, 10.2 - p * .5), V(0, 2.2, 3), 40); sunFollow(V(0, 0, 3)); return {lower: ['UN AN ET UN JOUR', 'la durée du mandat'], focusY: .45, band: .3, tilt: 3}; },
  // 6 — le raboš
  rabos_doc(t, p){ HDOC(rabos); rabos.position.set(0, 0, 0); rabos.rotation.set(.2, -.15, 0); const n = Math.floor(4 + p * 10); rabos.userData.notches.forEach((x, i) => x.visible = i < n); const k = rabos.userData.knife; k.position.set(-1.05 + Math.min(13, n) * .15, .32 + Math.abs(Math.sin(t * 9)) * .1, .1); k.rotation.z = -.4; cam(V(.1, .35, 2.5 - p * .2), V(0, 0, 0), 40); return {lower: ['LE RABOŠ', 'une encoche par voix'], tilt: 0}; },
  carve_face(t, p){ HH(humMen[0]); putH(humMen[0], -1, Y0, 7.5, -.2, 'round'); faceH(humMen[0], -.4, 1.5 - p * .15); sunFollow(V(-1, 0, 7.5)); return {focusY: .45, band: .3, tilt: 3}; },
  men_vote(t, p){ const g = humMen.slice(2, 5); HH(...g); g.forEach((m, i) => { putH(m, -1.15 + i * 1.15, Y0, 3 + (i % 2) * .5, [.35, 0, -.35][i], i === 1 ? 'side' : 'calm'); bobH(m, t, i); }); cam(V(.6, 3.1, 10.2 - p * .5), V(0, 2.2, 3), 40); sunFollow(V(0, 0, 3)); return {focusY: .45, band: .3, tilt: 3}; },
  // 7 — l'allée des Glagolitiques
  alley_road(t, p){ HH(...humTourists); putH(humTourists[0], GX - .8, -17.55, 50 - p * 4, Math.PI, 'calm'); putH(humTourists[1], GX + .8, -17.55, 51 - p * 4, Math.PI, 'wow'); bobH(humTourists[0], t); bobH(humTourists[1], t, 1); cam(V(GX + 4, -13.2, 64 - p * 2), V(GX, -15.5, 40), 42); sunFollow(V(GX, -17, 40)); return {lower: ['L\'ALLÉE DES GLAGOLITIQUES', 'de Roč à Hum'], focusY: .45, band: .3, tilt: 4}; },
  monument_close(t, p){ HH(); cam(V(GX - 1.6 + p * .5, -15.2, 63.4), V(GX - 4, -15.3, 60), 40); sunFollow(V(GX - 4, -17, 60)); return {focusY: .45, band: .3, tilt: 3}; },
  glag_doc(t, p){ HDOC(humGlag); humGlag.position.set(0, 0, 0); humGlag.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  // 8 — la biska
  biska_doc(t, p){ HDOC(biska); biska.position.set(0, -.6, 0); biska.rotation.set(0, -.3 + p * .4, 0); cam(V(0, .7, 4.0 - p * .3), V(0, .3, 0), 40); return {lower: ['LA BISKA', 'eau-de-vie au gui'], tilt: 0}; },
  cheers_group(t, p){ HH(humTourists[0], humTourists[1], humLocals[2]); putH(humTourists[0], -1.15, Y0, 3, .5, 'round'); putH(humTourists[1], 0, Y0, 3.5, -.1, 'wow'); putH(humLocals[2], 1.15, Y0, 3, -.6, 'calm'); [humTourists[0], humTourists[1], humLocals[2]].forEach((v, i) => bobH(v, t, i)); cam(V(0, 3.2, 10.2 - p * .5), V(0, 2.2, 3.2), 40); sunFollow(V(0, 0, 3)); return {focusY: .45, band: .3, tilt: 3}; },
  tourist_face(t, p){ HH(humTourists[1]); putH(humTourists[1], .5, Y0, 8, 0, 'wow'); faceH(humTourists[1], .5, 1.5 - p * .15); sunFollow(V(.5, 0, 8)); return {focusY: .45, band: .3, tilt: 3}; },
  // 9 — question
  q_face(t, p){ HH(humLocals[1]); putH(humLocals[1], -2, Y0, 9, 0, 'round'); faceH(humLocals[1], -.5, 1.5 - p * .15); sunFollow(V(-2, 0, 9)); return {focusY: .45, band: .3, tilt: 3}; },
  brand_hum(t, p){ HH(); cam(V(-70, 70, 120 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
