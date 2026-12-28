// ===================== Île des Faisans : plans =====================
const FE = (...x) => { faLook(); only(sky, FA, ...x); FA.userData.trees.forEach(o => o.visible = true); };
const noTrees = () => FA.userData.trees.forEach(o => o.visible = false);
const FDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceF = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putF(p, x, z, ry, mood, y = 1){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docF = (d, p) => { FDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GF = 'rgba(255,220,170,.10)';
const SHOTS = {
  // 1 — accroche
  aerial_fa(t, p){ FE(faPole, faFlag); faFlagSet(Math.sin(t * .8) > 0, 6, 6.6, 0, t); cam(V(60 - p * 14, 40, 70), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['ÎLE DES FAISANS', 'France / Espagne'], focusY: .5, band: .25, tilt: 5, grade: GF}; },
  flag_swap(t, p){ FE(faPole, faFlag); noTrees(); faFlagSet(p < .5, 6, 6.6, 0, t); cam(V(9, 6, 7 - p), V(6.8, 5.8, 0), 40); sunFollow(V(6, 0, 0)); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  local_face(t, p){ FE(locals[0]); putF(locals[0], 0, 54, Math.PI, 'wow', 1); faceF(locals[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  // 2 — la Bidassoa
  map_fa(t, p){ return docF(faMap, p); },
  river_wide(t, p){ FE(...locals); locals.forEach((l, i) => putF(l, -4 + i * 1.3, 42 + (i % 2) * .6, Math.PI, 'calm', 1)); cam(V(-2 + p * 3, 6, 34), V(0, 1, -10), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GF}; },
  no_entry(t, p){ FE(noEntry); noEntry.position.set(8, 1, 6); noEntry.rotation.y = .3; cam(V(9.6, 3.2, 11 - p * .5), V(8, 2.8, 6), 40); sunFollow(V(8, 0, 6)); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  // 3 — 1659
  pavil_1659(t, p){ FE(pavil, diploFR, diploES); noTrees(); pavil.position.set(0, 1, 0); putF(diploFR, -1.4, .9, Math.PI / 2 - .3, 'calm', 1.3); putF(diploES, 1.4, .9, -Math.PI / 2 + .3, 'calm', 1.3); cam(V(.4, 4.6, 11 - p * .6), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {date: '1659', recon: true, focusY: .5, band: .3, tilt: 3, grade: GF}; },
  diplo_fr(t, p){ FE(diploFR, pavil); noTrees(); pavil.position.set(0, 1, 0); putF(diploFR, -1.4, .9, .5, 'side', 1.3); faceF(diploFR, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GF}; },
  treaty_doc(t, p){ return docF(docTreaty, p); },
  diplo_es(t, p){ FE(diploES, pavil); noTrees(); pavil.position.set(0, 1, 0); putF(diploES, 1.4, .9, -.5, 'wow', 1.3); faceF(diploES, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GF}; },
  // 4 — le calendrier
  cal_doc(t, p){ return docF(docCal, p); },
  flag_es(t, p){ FE(faPole, faFlag); noTrees(); faFlagSet(false, 6, 6.6, 0, t); cam(V(13, 4, 10 - p), V(6.8, 5, 0), 40); sunFollow(V(6, 0, 0)); return {date: '1er FÉVRIER', focusY: .45, band: .3, tilt: 3, grade: GF}; },
  flag_fr(t, p){ FE(faPole, faFlag); noTrees(); faFlagSet(true, 6, 6.6, 0, t); cam(V(-1, 4, 10 - p), V(6.8, 5, 0), 40); sunFollow(V(6, 0, 0)); return {date: '1er AOÛT', focusY: .45, band: .3, tilt: 3, grade: GF}; },
  island_side(t, p){ FE(faPole, faFlag); faFlagSet(true, 6, 6.6, 0, t); cam(V(-50 + p * 10, 8, 30), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GF}; },
  // 5 — les officiers
  boats(t, p){ FE(boatFR, boatES, offFR, offES); boatFR.position.set(-16 + p * 4, 0, 14); boatFR.rotation.y = Math.PI / 2; boatES.position.set(16 - p * 4, 0, -14); boatES.rotation.y = -Math.PI / 2; putF(offFR, boatFR.position.x - .8, 14, Math.PI * .1, 'calm', .7); putF(offES, boatES.position.x + .8, -14, Math.PI * .9, 'calm', .7); cam(V(0, 14, 38 - p * 2), V(0, 1, 0), 42); sunFollow(V(0, 0, 0)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GF}; },
  off_fr_face(t, p){ FE(offFR); putF(offFR, -2, 10.6, .2, 'calm', 1); faceF(offFR, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  off_es_face(t, p){ FE(offES); putF(offES, 2, 10.6, -.2, 'wow', 1); faceF(offES, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  // 6 — condominium
  monument(t, p){ FE(); cam(V(-2.2, 3.6, 6 - p * .4), V(-6, 3, 0), 40); sunFollow(V(-6, 0, 0)); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  condo_doc(t, p){ return docF(docCondo, p); },
  local_face2(t, p){ FE(locals[2]); putF(locals[2], 0, -54, 0, 'calm', 1); faceF(locals[2], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  // 7 — question
  q_face_fa(t, p){ FE(locals[1]); putF(locals[1], 2, 54, Math.PI, 'side', 1); faceF(locals[1], -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GF}; },
  vrai_fa(t, p){ FE(faPole, faFlag); faFlagSet(true, 6, 6.6, 0, t); cam(V(70 - p * 15, 48, 80), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GF}; },
  brand_fa(t, p){ FE(faPole, faFlag); faFlagSet(false, 6, 6.6, 0, t); cam(V(150, 110, 220 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GF}; },
};
