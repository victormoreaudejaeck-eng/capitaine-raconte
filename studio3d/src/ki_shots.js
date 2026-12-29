// ===================== Kiruna : plans =====================
const KE = (...x) => { kiLook(); only(sky, KI, ...x); };
const KDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceK = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putK(p, x, z, ry, mood, y = 0){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docK = (d, p) => { KDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GK = 'rgba(210,225,255,.10)';
const churchOn = (x, z) => { trailerC.position.set(x, 0, z); trailerC.rotation.y = Math.PI / 2; kChurch.position.set(x, 1.8, z); kChurch.rotation.y = Math.PI / 2; };
const SHOTS = {
  // 1 — accroche
  aerial_ki(t, p){ KE(trailerC, kChurch); churchOn(40 + p * 6, 10); cam(V(10 - p * 10, 70, 110), V(40, 0, 0), 40); sunFollow(V(40, 0, 0)); return {lower: ['KIRUNA', 'Suède'], focusY: .5, band: .25, tilt: 5, grade: GK}; },
  church_roll(t, p){ KE(trailerC, kChurch); churchOn(30 + p * 3, 10); cam(V(60, 8, 40), V(30, 6, 10), 40); sunFollow(V(30, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  local_face_k(t, p){ KE(kLocals[0]); putK(kLocals[0], 50, 22, -.8, 'wow'); faceK(kLocals[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 2 — la mine
  map_k(t, p){ return docK(kMap, p); },
  mine_wide(t, p){ KE(oreTrain); oreTrain.position.set(-14, 0, -60 + p * 6); cam(V(30, 22, 30), V(-40, 18, -90), 42); sunFollow(V(-40, 0, -80)); return {focusY: .5, band: .3, tilt: 4, grade: GK}; },
  miner_face(t, p){ KE(miner); putK(miner, -30, -64, .4, 'calm'); faceK(miner, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 3 — les fissures
  cracks_k(t, p){ KE(cracks, kLocals[1]); cracks.position.set(32, 0, -14); putK(kLocals[1], 34, -8, Math.PI + .3, 'wow'); cam(V(38, 7, 4 - p), V(33, .8, -12), 42); sunFollow(V(33, 0, -12)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  cracks_close(t, p){ KE(cracks); cracks.position.set(32, 0, -14); cam(V(33, 4, -6 - p * .6), V(32, 0, -13), 40); sunFollow(V(32, 0, -12)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  move_doc(t, p){ return docK(docMove, p); },
  mayor_face_k(t, p){ KE(mayorK); putK(mayorK, 34, 2, .2, 'side'); faceK(mayorK, -.25, 1.7 - p * .12); return {date: '2004', focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 4 — la nouvelle ville
  people_doc(t, p){ return docK(docPeople, p); },
  hall_new(t, p){ KE(kHall, ...kLocals.slice(2, 5)); kHall.position.set(150, 0, 30); kLocals.slice(2, 5).forEach((l, i) => putK(l, 147 + i * 2.2, 46 + (i % 2), (1 - i) * .2, 'calm')); cam(V(152, 5.5, 56 - p * 2), V(150, 4, 38), 42); sunFollow(V(150, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  family_face(t, p){ KE(kLocals[3]); putK(kLocals[3], 148, 44, .2, 'calm'); faceK(kLocals[3], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 5 — l'église
  church_still(t, p){ KE(kChurch, kBelfry); kChurch.position.set(60, 0, 40); kChurch.rotation.y = 0; kBelfry.position.set(74, 0, 44); cam(V(84, 7, 74 - p * 2), V(62, 6, 40), 40); sunFollow(V(60, 0, 40)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  church_trailer(t, p){ KE(trailerC, kChurch, ...kLocals); churchOn(60 + p * 3, 10); kLocals.forEach((l, i) => putK(l, 52 + i * 3.4, 26 + (i % 2), Math.PI + .3, 'wow')); cam(V(84, 14, 62 - p * 2), V(60, 5, 14), 42); sunFollow(V(60, 0, 10)); return {date: 'AOÛT 2025', focusY: .5, band: .3, tilt: 3, grade: GK}; },
  church_doc(t, p){ return docK(docChurch, p); },
  wheels_close(t, p){ KE(trailerC, kChurch); churchOn(70 + p * .6, 10); cam(V(66, 2.8, 32 - p), V(70, 2, 12), 40); sunFollow(V(70, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  watcher_face(t, p){ KE(kLocals[4]); putK(kLocals[4], 64, 26, Math.PI - .3, 'wow'); faceK(kLocals[4], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 6 — 23 bâtiments
  house_move(t, p){ KE(kHouse); kHouse.position.set(90 + p * 4, 0, 10); kHouse.rotation.y = Math.PI / 2; cam(V(100, 6, 32), V(92, 4, 10), 42); sunFollow(V(92, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  mine_again(t, p){ KE(oreTrain); oreTrain.position.set(-14, 0, -60 + p * 6); cam(V(-10, 6, -30 - p * 2), V(-14, 3, -50), 42); sunFollow(V(-14, 0, -50)); return {focusY: .5, band: .3, tilt: 3, grade: GK}; },
  miner_face2(t, p){ KE(miner); putK(miner, -18, -40, -.3, 'side'); faceK(miner, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  // 7 — question
  q_face_k(t, p){ KE(kLocals[2], kChurch); kChurch.position.set(170, 0, 60); kChurch.rotation.y = 0; putK(kLocals[2], 168, 74, .3, 'side'); faceK(kLocals[2], -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GK}; },
  vrai_k(t, p){ KE(trailerC, kChurch); churchOn(80, 10); cam(V(120 - p * 15, 60, 120), V(60, 0, 0), 40); sunFollow(V(60, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GK}; },
  brand_k(t, p){ KE(); cam(V(200, 130, 260 + p * 10), V(40, 0, 0), 38); sunFollow(V(40, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GK}; },
};
