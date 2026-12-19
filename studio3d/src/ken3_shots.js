// ===================== Kennecott : plans =====================
const KX = 600;
const KNE = (...x) => { knLook(); only(sky, KN, ...x); };
const KDC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceK3 = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putK3 = (p, x, z, ry, mood = 'calm') => { p.position.set(x, 0, z); p.rotation.set(0, ry, 0); kMood3(p, mood); };
const docK3 = (d, p) => { KDC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkK3 = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GK = 'rgba(255,210,170,.12)';
const SHOTS = {
  // 1 — accroche
  aerial_kn(t, p){ KNE(); cam(V(70 - p * 15, 40, 95), V(0, 6, -8), 40); sunFollow(V(0, 0, 0)); return {lower: ['KENNECOTT', 'Alaska'], focusY: .5, band: .25, tilt: 5, grade: GK}; },
  mill_front(t, p){ KNE(); cam(V(10 - p * 2, 5, 26), V(6, 12, -10), 44); sunFollow(V(6, 0, -10)); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  ranger_face(t, p){ KNE(kRanger); putK3(kRanger, 0, 10, .2, 'wow'); faceK3(kRanger, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 2 — 1900 : le filon
  map_doc(t, p){ return docK3(kMap, p); },
  pros_walk(t, p){ KNE(...kPros); kPros.forEach((w, i) => { putK3(w, -74 + p * 4 + i * 1.8, 8 + i * .6, Math.PI / 2 - .4, 'calm'); walkK3(w, t, i); }); cam(V(-66, 3.4, 17), V(-72, 2.4, 8), 42); sunFollow(V(-72, 0, 8)); return {date: '4 juillet 1900', focusY: .5, band: .3, tilt: 3, recon: true, grade: GK}; },
  vein_close(t, p){ KNE(kVein, kPros[0]); kVein.position.set(-62, 0, 6); putK3(kPros[0], -64.6, 7.8, .9, 'wow'); cam(V(-60.6, 2.6, 11.6 - p * .3), V(-62, 1.0, 6.4), 38); sunFollow(V(-62, 0, 6)); return {focusY: .55, band: .25, tilt: 4, recon: true, grade: GK}; },
  pros_face(t, p){ KNE(kPros[0], kVein); kVein.position.set(-62, 0, 6); putK3(kPros[0], -64.6, 7.8, .3, 'wow'); faceK3(kPros[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true, grade: GK}; },
  find_doc(t, p){ return docK3(docFind, p); },
  // 3 — 1911 : le chemin de fer
  rail_doc(t, p){ return docK3(docRail, p); },
  train_arrive(t, p){ KNE(kTrain); kSmoke(t); kTrain.position.set(lerp(56, 26, p), .3, 18); kTrain.rotation.set(0, Math.PI, 0); cam(V(14, 6, 48), V(32, 2.6, 18), 46); sunFollow(V(20, 0, 18)); return {date: '1911', focusY: .5, band: .3, tilt: 3, recon: true, grade: GK}; },
  // 4 — la ville rouge
  town_wide(t, p){ KNE(...kMiners); kMiners.forEach((w, i) => { putK3(w, -14 + i * 2.4 + p * 3, 10 + (i % 2), Math.PI / 2, 'calm'); walkK3(w, t, i); }); cam(V(-44 + p * 4, 9, 34), V(-6, 6, -4), 42); sunFollow(V(-10, 0, 0)); return {lower: ['LA VILLE DU CUIVRE', 'bâtiments rouges et blancs'], focusY: .5, band: .3, tilt: 4, recon: true, grade: GK}; },
  mine_mouth(t, p){ KNE(kMine, ...kMiners.slice(0, 2)); kMine.position.set(60, 0, -20); putK3(kMiners[0], 58.4, -13.6, .3, 'calm'); putK3(kMiners[1], 61.8, -13.2, -.3, 'side'); cam(V(60.8, 3.6, -3 - p), V(60, 2.8, -16), 42); sunFollow(V(60, 0, -16)); return {focusY: .5, band: .3, tilt: 3, recon: true, grade: GK}; },
  miner_face(t, p){ KNE(kMiners[2], kMine); kMine.position.set(60, 0, -20); putK3(kMiners[2], 63, -12, -.2, 'calm'); faceK3(kMiners[2], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true, grade: GK}; },
  boom_doc(t, p){ return docK3(docBoom, p); },
  // 5 — le filon s'épuise
  mill_tall(t, p){ KNE(); cam(V(-6, 2.5 + p * 4, 16), V(6, 18, -16), 46); sunFollow(V(6, 0, -10)); return {focusY: .4, band: .3, tilt: 3, grade: GK}; },
  // 6 — 10 novembre 1938
  end_doc(t, p){ return docK3(docEnd, p); },
  train_leave(t, p){ KNE(kTrain, ...kMiners); kSmoke(t); kTrain.position.set(lerp(14, 44, p * p), .3, 18); kTrain.rotation.set(0, Math.PI, 0); kMiners.forEach((w, i) => putK3(w, -4 + i * 1.8, 14.2, .5, 'side')); cam(V(-8, 6.5, 48), V(16, 2.6, 17), 46); sunFollow(V(10, 0, 18)); return {date: '1938', focusY: .5, band: .3, tilt: 3, recon: true, grade: GK}; },
  empty_town(t, p){ KNE(); cam(V(-30 + p * 6, 3, 14), V(10, 4, -4), 44); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  // 7 — aujourd'hui : le parc national
  tourists(t, p){ KNE(...kTour, kRanger); kTour.forEach((w, i) => { putK3(w, -3 + i * 2 + p * 1.5, 9.5 + (i % 2) * 1.2, .5, i % 2 ? 'wow' : 'calm'); walkK3(w, t, i); }); putK3(kRanger, -5.4, 9, .8, 'calm'); kRanger.userData.head.rotation.y = .3; cam(V(4, 3.6, 22 - p), V(0, 3.6, 4), 42); sunFollow(V(0, 0, 6)); return {lower: ["AUJOURD'HUI", 'parc national Wrangell-Saint-Élie'], focusY: .5, band: .3, tilt: 3, grade: GK}; },
  tourist_face(t, p){ KNE(kTour[1]); putK3(kTour[1], 2, 11, .3, 'wow'); faceK3(kTour[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 8 — question
  q_face(t, p){ KNE(kTour[0]); putK3(kTour[0], -2, 11, -.2, 'side'); faceK3(kTour[0], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  vrai_kn(t, p){ KNE(); cam(V(-70 + p * 15, 45, 110), V(0, 6, -10), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GK}; },
  brand_kn(t, p){ KNE(); cam(V(120, 90, 220 + p * 10), V(0, 0, -30), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GK}; },
};
