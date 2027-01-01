// ===================== Bir Tawil : plans =====================
const BE = (...x) => { btLook(); only(sky, BT, ...x); };
const BDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceB = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putB(p, x, z, ry, mood, y = 0){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docB = (d, p) => { BDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GB = 'rgba(255,230,190,.10)';
const waveB = (t) => { kFlag.userData.f.rotation.y = Math.sin(t * 5) * .25; };
const SHOTS = {
  // 1 — accroche
  aerial_bt(t, p){ BE(btSign); btSign.position.set(0, 0, 0); cam(V(40 - p * 20, 40, 70), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['BIR TAWIL', 'entre Égypte et Soudan'], focusY: .5, band: .25, tilt: 5, grade: GB}; },
  sign_bt(t, p){ BE(btSign); btSign.position.set(0, 0, 0); cam(V(.5, 2.4, 3.6 - p * .3), V(0, 2.2, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  guide_face(t, p){ BE(btGuide, btSign); btSign.position.set(-2, 0, -2); putB(btGuide, .6, 0, -.2, 'wow'); faceB(btGuide, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  // 2 — le désert
  doc_bt(t, p){ return docB(docBt, p); },
  desert_low(t, p){ BE(); cam(V(-50 + p * 20, 4, 40), V(0, 4, -40), 42); sunFollow(V(0, 0, -20)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  // 3 — 1899 / 1902
  map_0(t, p){ btMapMode(1); return Object.assign(docB(btMap, p), {date: '1899'}); },
  line_1899(t, p){ BE(line1899, btPost, ...surveyors); btPost.position.set(0, 0, -1.2); surveyors.forEach((s, i) => putB(s, -2 + i * 4, .8, (i ? -1 : 1) * .5, 'calm')); cam(V(6, 4, 12 - p), V(0, .8, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  surveyor_face(t, p){ BE(surveyors[0], line1899); putB(surveyors[0], -2, .8, .4, 'calm'); faceB(surveyors[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  map_1(t, p){ btMapMode(2); return Object.assign(docB(btMap, p), {date: '1902'}); },
  lines_both(t, p){ BE(line1899, line1902); cam(V(0, 160 - p * 20, 120), V(0, 0, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GB}; },
  // 4 — Hala'ib
  doc_hal(t, p){ return docB(docHal, p); },
  sea_hal(t, p){ BE(redSea); cam(V(360 - p * 20, 30, 80), V(440, 0, 0), 42); sunFollow(V(420, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  eg_face(t, p){ BE(offEg, btMap); putB(offEg, -1, 0, .2, 'side'); faceB(offEg, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  sd_face(t, p){ BE(offSd); putB(offSd, 1, 0, -.2, 'side2'); faceB(offSd, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  // 5 — personne n'en veut
  both_off(t, p){ BE(offEg, offSd, btSign); btSign.position.set(0, 0, -2.6); putB(offEg, -1.6, 0, .9, 'side'); putB(offSd, 1.6, 0, -.9, 'side2'); cam(V(.4, 2.6, 8 - p * .6), V(0, 1.8, -.8), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  sign_alone(t, p){ BE(btSign); btSign.position.set(0, 0, 0); cam(V(14 - p * 3, 3, 18), V(0, 1.8, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  // 6 — le royaume
  doc_king(t, p){ return docB(docKing, p); },
  flag_plant(t, p){ BE(kFlag, heaton, emily); kFlag.position.set(0, 0, 0); waveB(t); putB(heaton, -1.4, .8, .5, 'wow'); putB(emily, 1.3, .9, -.5, 'wow'); cam(V(.4, 2.8, 10 - p * .5), V(0, 1.9, 0), 42); sunFollow(V(0, 0, 0)); return {date: '2014', focusY: .5, band: .3, tilt: 3, grade: GB}; },
  heaton_face(t, p){ BE(heaton, kFlag); kFlag.position.set(1.2, 0, -1); waveB(t); putB(heaton, 0, 0, 0, 'wow'); faceB(heaton, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GB}; },
  emily_face(t, p){ BE(emily, kFlag); kFlag.position.set(-1, 0, -1.2); waveB(t); putB(emily, 0, 0, 0, 'wow'); faceB(emily, -.25, 1.8 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  flag_close(t, p){ BE(kFlag); kFlag.position.set(0, 0, 0); waveB(t); cam(V(1.3, 3, 2.6 - p * .2), V(.7, 3, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  flag_alone(t, p){ BE(kFlag); kFlag.position.set(0, 0, 0); waveB(t); cam(V(20 - p * 4, 6, 26), V(0, 2, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GB}; },
  // 7 — question
  q_face_bt(t, p){ BE(btGuide, btSign); btSign.position.set(1.8, 0, -2); putB(btGuide, -.4, 0, .2, 'side'); faceB(btGuide, -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GB}; },
  vrai_bt(t, p){ BE(btSign, kFlag); btSign.position.set(0, 0, 0); kFlag.position.set(6, 0, -4); waveB(t); cam(V(50 - p * 10, 46, 80), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GB}; },
  brand_bt(t, p){ BE(); cam(V(160, 120, 240 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GB}; },
};
