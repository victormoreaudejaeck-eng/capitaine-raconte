// ===================== Llívia : plans =====================
const LE = (...x) => { llLook(); only(sky, LL, ...x); };
const LDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceL = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putL(p, x, z, ry, mood, y = 0){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docL = (d, p) => { LDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GL = 'rgba(255,236,205,.10)';
const waveL = (f, t) => { f.userData.f.rotation.y = Math.sin(t * 5) * .25; };
const setF = (f, x, z, t) => { f.position.set(x, 0, z); f.rotation.set(0, 0, 0); waveL(f, t); };
const SHOTS = {
  // 1 — accroche
  aerial_ll(t, p){ LE(llVillage, frVillages, llBorder, llRoad); cam(V(60 - p * 30, 110, 150), V(0, 0, 10), 40); sunFollow(V(0, 0, 0)); return {lower: ['LLÍVIA', 'Espagne… en France'], focusY: .5, band: .25, tilt: 5, grade: GL}; },
  flags_ll(t, p){ LE(llVillage, flagES, flagFR, llBorder); setF(flagES, -3, 30, t); setF(flagFR, 3, 36, t); cam(V(.6, 3.8, 41 - p * .8), V(0, 3.2, 33), 40); sunFollow(V(0, 0, 32)); return {focusY: .5, band: .3, tilt: 3, grade: GL}; },
  local_face_l(t, p){ LE(llLocals[0], llVillage, flagES); setF(flagES, -1.8, 24, t); putL(llLocals[0], 0, 25, 0, 'wow'); faceL(llLocals[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GL}; },
  // 2 — le village
  map_l(t, p){ return docL(llMap, p); },
  village_tower(t, p){ LE(llVillage); cam(V(26 - p * 4, 10, 34), V(0, 7, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GL}; },
  doc_ll(t, p){ return docL(docLl, p); },
  // 3 — 1659
  table_1659(t, p){ LE(llTable, dipFR, dipES); llTable.position.set(200, 0, 200); putL(dipFR, 198.6, 201.6, .3, 'calm'); putL(dipES, 201.4, 201.6, -.3, 'calm'); cam(V(200.3, 3.4, 208.5 - p * .6), V(200, 2.4, 200.5), 42); sunFollow(V(200, 0, 200)); return {date: '1659', focusY: .5, band: .3, tilt: 3, grade: GL}; },
  doc_tr(t, p){ return docL(docTr, p); },
  fr_villages(t, p){ LE(frVillages, flagFR); setF(flagFR, 92 * Math.cos(.4) - 6, 92 * Math.sin(.4) + 8, t); cam(V(104 - p * 4, 12, 66), V(80, 2.4, 38), 42); sunFollow(V(60, 0, 20)); return {focusY: .5, band: .3, tilt: 4, grade: GL}; },
  dipfr_face(t, p){ LE(dipFR, llTable); llTable.position.set(200, 0, 200); putL(dipFR, 200, 201.6, 0, 'side'); faceL(dipFR, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GL}; },
  // 4 — un seul mot
  dipes_face(t, p){ LE(dipES, llTable); llTable.position.set(200, 0, 200); putL(dipES, 200, 201.6, 0, 'calm'); faceL(dipES, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GL}; },
  border_ring(t, p){ LE(llVillage, llBorder, flagES); setF(flagES, 0, 0, t); flagES.position.y = 14.5; cam(V(0, 90 - p * 10, 70), V(0, 0, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 5, grade: GL}; },
  local_face_l2(t, p){ LE(llLocals[1], llVillage); putL(llLocals[1], 6, 26, -.4, 'calm'); faceL(llLocals[1], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GL}; },
  // 5 — la route neutre
  road_wide(t, p){ LE(llRoad, llVillage, frVillages, neutSign); neutSign.position.set(4.5, 0, 60); neutSign.rotation.y = -.3; cam(V(30, 20, 150 - p * 20), V(0, 2, 60), 42); sunFollow(V(0, 0, 80)); return {focusY: .5, band: .3, tilt: 3, grade: GL}; },
  sign_neut(t, p){ LE(neutSign, llRoad); neutSign.position.set(4.5, 0, 60); neutSign.rotation.y = -.3; cam(V(6.5, 2.4, 64 - p * .4), V(4.5, 2.3, 60), 40); sunFollow(V(4, 0, 60)); return {date: 'AVANT 1995', focusY: .5, band: .3, tilt: 3, grade: GL}; },
  // 6 — aujourd'hui
  doc_now_l(t, p){ return docL(docNow, p); },
  pharma_wide(t, p){ LE(llPharma, pharma); llPharma.position.set(300, 0, 300); putL(pharma, 301.8, 301.2, -.5, 'calm'); cam(V(300.4, 3, 307.5 - p * .5), V(300, 2.6, 300), 42); sunFollow(V(300, 0, 300)); return {focusY: .5, band: .3, tilt: 3, grade: GL}; },
  pharma_face(t, p){ LE(pharma, llPharma); llPharma.position.set(300, 0, 298.5); putL(pharma, 300, 300.6, 0, 'wow'); faceL(pharma, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GL}; },
  jars_close(t, p){ LE(llPharma); llPharma.position.set(300, 0, 300); cam(V(300.3, 2.8, 302.6 - p * .2), V(300, 2.6, 299.7), 40); sunFollow(V(300, 0, 300)); return {focusY: .5, band: .3, tilt: 3, grade: GL}; },
  // 7 — question
  q_face_l(t, p){ LE(llLocals[2], llVillage, flagES); setF(flagES, 1.8, 23, t); putL(llLocals[2], 0, 25, .2, 'side'); faceL(llLocals[2], -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GL}; },
  vrai_l(t, p){ LE(llVillage, frVillages, llBorder, llRoad); cam(V(70 - p * 10, 80, 120), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GL}; },
  brand_l(t, p){ LE(llVillage, frVillages); cam(V(160, 130, 260 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GL}; },
};
