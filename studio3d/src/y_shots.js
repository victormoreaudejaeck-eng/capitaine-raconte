// ===================== Y (Somme) : plans =====================
const YE = (...x) => { yLook(); only(sky, YV, ...x); YV.children.forEach(c => c.visible = true); ySign.position.set(3.4, 0, 30); ySign.rotation.y = 0; };
const YDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceY = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putY(p, x, z, ry, mood){ p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docY = (d, p) => { YDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GY = 'rgba(255,215,160,.10)';
const SHOTS = {
  // 1 — accroche
  aerial_y(t, p){ YE(ySign); cam(V(60 - p * 14, 46, 90), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['Y', 'Somme, France'], focusY: .5, band: .25, tilt: 5, grade: GY}; },
  sign_close(t, p){ YE(ySign); cam(V(3.6, 2.5, 34.5 - p * .5), V(3.4, 2.4, 30), 40); sunFollow(V(3, 0, 30)); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  villager_face(t, p){ YE(ypsi[0]); putY(ypsi[0], 1, 18, .2, 'wow'); faceY(ypsi[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  // 2 — le nom
  map_y(t, p){ return docY(yMap, p); },
  sign_wide(t, p){ YE(ySign, ypsi[1]); putY(ypsi[1], 1.2, 31.5, -.45, 'calm'); cam(V(-3, 3.2, 40 - p), V(2.4, 2.2, 30), 42); sunFollow(V(2, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GY}; },
  name_doc(t, p){ return docY(docName, p); },
  // 3 — les Ypsiloniens
  villagers(t, p){ YE(...ypsi); ypsi.forEach((f, i) => putY(f, -2.4 + i * 1.2, 16 + (i % 2) * .8, (i - 2) * -.2, i % 2 ? 'calm' : 'wow')); cam(V(.3, 3.4, 26 - p), V(0, 2.2, 16.5), 42); sunFollow(V(0, 0, 16)); return {focusY: .5, band: .3, tilt: 3, grade: GY}; },
  pop_doc_y(t, p){ return docY(docPop, p); },
  villager_face2(t, p){ YE(ypsi[3]); putY(ypsi[3], -1, 18, -.2, 'calm'); faceY(ypsi[3], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  // 4 — 1866
  farm_1866(t, p){ YE(...farmers1866); farmers1866.forEach((f, i) => putY(f, -1.2 + i * 1.2, 8 + (i % 2) * .8, (1 - i) * .25, 'calm')); cam(V(.4, 3.6, 18 - p), V(0, 2.2, 8.5), 42); sunFollow(V(0, 0, 8)); return {date: '1866', recon: true, focusY: .5, band: .3, tilt: 3, grade: GY}; },
  farmer_face(t, p){ YE(farmers1866[1]); putY(farmers1866[1], 0, 8, .1, 'wow'); faceY(farmers1866[1], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GY}; },
  village_wide(t, p){ YE(); cam(V(-40 + p * 8, 18, 40), V(0, 4, -4), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GY}; },
  // 5 — 14-18
  ruins_y(t, p){ only(sky, ruins, builders[0]); yLook(); const g = YV.children[0]; YV.visible = true; YV.children.forEach((c, i) => c.visible = i === 0); ruins.position.set(0, 0, 0); putY(builders[0], 3, 4, -.4, 'side'); cam(V(.4, 4, 16 - p), V(0, 1.6, 1), 42); sunFollow(V(0, 0, 0)); return {date: '1914-1918', recon: true, focusY: .5, band: .3, tilt: 3, grade: GY}; },
  rebuild(t, p){ only(sky, scaffold, ...builders); yLook(); YV.visible = true; YV.children.forEach((c, i) => c.visible = i === 0); scaffold.position.set(0, 0, 0); putY(builders[0], -1.6, 1.6, .3, 'calm'); putY(builders[1], 1.8, 1.4, -.3, 'wow'); cam(V(.4, 3.8, 11 - p * .6), V(0, 2.4, 0), 42); sunFollow(V(0, 0, 0)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GY}; },
  builder_face(t, p){ only(sky, builders[1]); yLook(); YV.visible = true; YV.children.forEach((c, i) => c.visible = i === 0); putY(builders[1], 0, 1, 0, 'calm'); faceY(builders[1], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GY}; },
  // 6 — l'origine du nom
  latin_doc(t, p){ return docY(docLatin, p); },
  scholar_face(t, p){ YE(scholar); YV.children.forEach(c => c.visible = true); putY(scholar, -14, -10, .4, 'side'); faceY(scholar, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  church_y(t, p){ YE(); YV.children.forEach(c => c.visible = true); cam(V(6 - p * 2, 10, 16), V(-16, 7, -18), 42); sunFollow(V(-16, 0, -18)); return {focusY: .5, band: .3, tilt: 3, grade: GY}; },
  // 7 — les touristes
  selfie_sign(t, p){ YE(ySign, ...tourY); YV.children.forEach(c => c.visible = true); tourY.forEach((f, i) => putY(f, -.4 + i * 1.15, 32.2 + (i % 2) * .4, .15, i === 1 ? 'wow' : 'calm')); cam(V(1.8, 3.2, 40 - p), V(2.0, 2.4, 31), 42); sunFollow(V(3, 0, 31)); return {focusY: .5, band: .3, tilt: 3, grade: GY}; },
  tourist_face_y(t, p){ YE(tourY[1]); YV.children.forEach(c => c.visible = true); putY(tourY[1], 0, 22, .2, 'wow'); faceY(tourY[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  car_stop(t, p){ YE(ySign, tourY[0]); YV.children.forEach(c => c.visible = true); putY(tourY[0], 4.8, 31.4, -.5, 'wow'); cam(V(-6, 4, 44 - p * 2), V(3, 2, 30), 42); sunFollow(V(3, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GY}; },
  // 8 — question
  q_face_y(t, p){ YE(ypsi[2], ySign); YV.children.forEach(c => c.visible = true); putY(ypsi[2], 1.6, 31.8, .3, 'side'); faceY(ypsi[2], -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GY}; },
  vrai_y(t, p){ YE(ySign); YV.children.forEach(c => c.visible = true); cam(V(70 - p * 15, 50, 100), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GY}; },
  brand_y(t, p){ YE(ySign); YV.children.forEach(c => c.visible = true); cam(V(150, 110, 240 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GY}; },
};
