// ===================== Civita di Bagnoregio : plans =====================
const CE = (...x) => { cvLook(); only(sky, CV, ...x); };
const CDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceV = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bY = z => TOP + .6 + (1.8) * (z - 15) / 71;
function putV(p, x, z, ry, mood, y){ p.position.set(x, y ?? TOP + .3, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docV = (d, p) => { CDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkV = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GV = 'rgba(255,205,150,.12)';
function fallRocks(t, x, z){ rocks.forEach((r, i) => { const ph = (t * .5 + i / rocks.length) % 1; r.position.set(x + Math.sin(i * 3) * 2, TOP - ph * ph * 30, z + Math.cos(i * 2) * 1.2); r.rotation.set(t * 3 + i, t * 2, 0); }); }
const SHOTS = {
  // 1 — accroche
  aerial_cv(t, p){ CE(...tourCV.slice(0, 3)); tourCV.slice(0, 3).forEach((f, i) => { const z = 40 - i * 6 - p * 3; putV(f, (i % 2 ? .5 : -.5), z, Math.PI, null, bY(z)); }); cam(V(70 - p * 12, 55, 110), V(0, 22, 20), 40); sunFollow(V(0, 0, 20)); return {lower: ['CIVITA DI BAGNOREGIO', 'Italie'], focusY: .5, band: .25, tilt: 5, grade: GV}; },
  bridge_walk(t, p){ CE(...tourCV.slice(0, 3)); tourCV.slice(0, 3).forEach((f, i) => { const z = 34 - i * 4 - p * 3; putV(f, (i % 2 ? .45 : -.45), z, Math.PI, 'calm', bY(z)); walkV(f, t, i); }); cam(V(6, bY(46) + 3, 48), V(0, bY(24) + 1.5, 24), 42); sunFollow(V(0, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  resident_face(t, p){ CE(residents[0]); putV(residents[0], 1.2, 9, .3, 'calm'); faceV(residents[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GV}; },
  // 2 — le village et les Étrusques
  map_doc(t, p){ return docV(cvMap, p); },
  plateau_wide(t, p){ CE(); cam(V(-70 + p * 10, 42, 72), V(0, 24, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .45, band: .3, tilt: 4, grade: GV}; },
  etruscans(t, p){ CE(...etrus); putV(etrus[0], -1.6, 6, .5, 'calm'); putV(etrus[1], 1.4, 6.6, -.4, 'calm'); cam(V(.4, TOP + 3.4, 14 - p * .6), V(0, TOP + 2, 6), 42); sunFollow(V(0, 0, 6)); return {date: '≈ 2 500 ANS', recon: true, focusY: .5, band: .3, tilt: 3, grade: GV}; },
  etrus_face(t, p){ CE(etrus[0]); putV(etrus[0], -1.6, 6, .3, 'side'); faceV(etrus[0], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GV}; },
  // 3 — l'érosion
  edge_house(t, p){ CE(edgeHouse, ...rocks); edgeHouse.position.set(14.5, TOP + .3, -6); edgeHouse.rotation.set(0, .5, -.05); fallRocks(t, 17, -6); cam(V(40, TOP - 4, 4 - p * 2), V(15, TOP - 4, -6), 40); sunFollow(V(15, 0, -6)); return {focusY: .45, band: .3, tilt: 3, grade: GV}; },
  rocks_fall(t, p){ CE(...rocks, ...dust); fallRocks(t, 23.5, -6); dust.forEach((d, i) => { const ph = (t * .3 + i / dust.length) % 1; d.position.set(25 + Math.sin(i) * 3, 2 + ph * 6, -6 + Math.cos(i) * 3); d.scale.setScalar(1 + ph * 2); d.material.opacity = .45 * (1 - ph); }); cam(V(48, 20, 16), V(22, 16, -6), 42); sunFollow(V(17, 0, -6)); return {stamp: 'ÉROSION', focusY: .5, band: .3, tilt: 3, grade: GV}; },
  nick_doc(t, p){ return docV(docNick, p); },
  // 4 — 1695
  quake_1695(t, p){ CE(...old95, ...dust); old95.forEach((f, i) => putV(f, -3 + i * 3, 4 + (i % 2), Math.PI * .1 * (i - 1), 'wow')); dust.forEach((d, i) => { d.position.set(-8 + i * 1.3, TOP + 1 + Math.sin(t * 3 + i) * .8, -3 + (i % 3) * 2); d.scale.setScalar(1.2); d.material.opacity = .35; }); cam(V(.4 + Math.sin(t * 40) * .15, TOP + 4 + Math.sin(t * 37) * .12, 16), V(0, TOP + 2.4, 2), 44); sunFollow(V(0, 0, 2)); return {date: '1695', recon: true, focusY: .5, band: .3, tilt: 3, grade: GV}; },
  leave_cart(t, p){ CE(cart, old95[0], old95[1]); const z = 22 + p * 10; cart.position.set(0, bY(z) - .3, z); cart.rotation.set(0, 0, 0); putV(old95[0], -.6, z - 2.4, 0, 'calm', bY(z - 2.4)); putV(old95[1], .7, z + 2.6, 0, 'calm', bY(z + 2.6)); walkV(old95[0], t); cam(V(7, bY(z) + 3, z + 12), V(0, bY(z) + 1.2, z), 42); sunFollow(V(0, 0, z)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GV}; },
  leaver_face(t, p){ CE(old95[2]); putV(old95[2], 1, 8, -.2, 'side2'); faceV(old95[2], -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GV}; },
  // 5 — aujourd'hui
  residents_now(t, p){ CE(...residents); residents.forEach((f, i) => putV(f, -2.4 + i * 2.4, 6 + (i % 2) * .6, [.3, 0, -.3][i], 'calm')); cam(V(.4, TOP + 3.6, 15 - p * .6), V(0, TOP + 2.2, 6), 42); sunFollow(V(0, 0, 6)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  pop_doc(t, p){ return docV(docPopCV, p); },
  bridge_long(t, p){ CE(residents[1]); putV(residents[1], 0, 52 + p * 4, 0, 'calm', bY(52 + p * 4)); walkV(residents[1], t); cam(V(-7, TOP + 4.5, 64 - p), V(0, bY(54) + 1.6, 54), 42); sunFollow(V(0, 0, 54)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  gate_wide(t, p){ CE(residents[0], residents[1]); putV(residents[0], -1.2, 11.5, .4, 'calm'); putV(residents[1], 1.4, 12, -.4, 'calm'); cam(V(.4, TOP + 4.2, 24 - p), V(0, TOP + 3.4, 12), 42); sunFollow(V(0, 0, 12)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  resident_face2(t, p){ CE(residents[1]); putV(residents[1], 1.4, 9, -.3, 'side2'); faceV(residents[1], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GV}; },
  // 6 — les foules et le billet
  crowd_bridge(t, p){ CE(...tourCV); tourCV.forEach((f, i) => { const z = 20 + i * 4 - p * 3; putV(f, (i % 2 ? .5 : -.5), z, Math.PI, 'wow', bY(z)); walkV(f, t, i); }); cam(V(5, bY(50) + 4, 52), V(0, bY(26) + 1.2, 26), 42); sunFollow(V(0, 0, 32)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  ticket_booth(t, p){ CE(booth, tourCV[2]); booth.position.set(3.4, TOP + 2.2, 92); booth.rotation.set(0, -Math.PI / 2 - .4, 0); putV(tourCV[2], 1.2, 89.4, -.9, 'wow', TOP + 2.2); cam(V(-3.4, TOP + 4.6, 98 - p * .5), V(2.6, TOP + 3.6, 91.5), 42); sunFollow(V(2, 0, 92)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  tourist_face(t, p){ CE(tourCV[1]); putV(tourCV[1], 0, 10, .2, 'wow'); faceV(tourCV[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GV}; },
  // 7 — double menace
  tour_doc(t, p){ return docV(docTour, p); },
  edge_tourists(t, p){ CE(...tourCV.slice(0, 4), ...rocks); tourCV.slice(0, 4).forEach((f, i) => putV(f, 9 + i * 1.6, -3 + (i % 2), Math.PI / 2 + .6, 'wow')); fallRocks(t, 17, -6); cam(V(25, TOP + 3.6, 7 - p), V(12, TOP + 1.8, -2.5), 42); sunFollow(V(12, 0, -3)); return {focusY: .5, band: .3, tilt: 3, grade: GV}; },
  // 8 — question
  q_face(t, p){ CE(residents[2]); putV(residents[2], -1, 9, .2, 'side'); faceV(residents[2], -.25, 1.6 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GV}; },
  vrai_cv(t, p){ CE(); cam(V(80 - p * 15, 60, 120), V(0, 20, 20), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GV}; },
  brand_cv(t, p){ CE(); cam(V(150, 110, 240 + p * 10), V(0, 10, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GV}; },
};
