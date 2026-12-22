// ===================== Nagoro : plans =====================
const NE = (...x) => { nLook(); only(sky, NG, ...x); };
const CE = (...x) => { look('day'); only(CLASS, ...x); scene.background = new THREE.Color(0xe8e0cc); scene.fog = null; renderer.toneMappingExposure = .55; sunLight.intensity = 1.4; hemi.intensity = 2.6; hemi.color.set(0xfff4e4); hemi.groundColor.set(0xb08a5a); scene.environment = null; };
const NDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceN = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putN(p, x, z, ry, mood){ p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
function sitN(p, x, z, ry){ putN(p, x, z, ry); p.position.y = -.3; }
const docN = (d, p) => { NDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkN = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GN = 'rgba(255,210,160,.12)';
const benchDolls = () => { dolls.slice(0, 3).forEach((d, i) => sitN(d, -5.25, 4 - 1.4 + i * 1.4, Math.PI / 2)); return dolls.slice(0, 3); };
const fieldDolls = () => { const g = [dolls[1], dolls[5], dolls[9], dolls[13], dolls[4]]; g.forEach((d, i) => putN(d, 15 + i * 3.2, -6 + (i % 2) * 5 + i, -Math.PI / 2 + .9 - i * .15)); return g; };
const stopDolls = () => { const g = [dolls[6], dolls[7], dolls[8]]; g.forEach((d, i) => sitN(d, -5.85, 20 - 1.4 + i * 1.4, Math.PI / 2)); return g; };
const roadDolls = () => { const g = dolls.slice(10, 16); g.forEach((d, i) => putN(d, (i % 2 ? 3.2 : -3.2), 36 + i * 2.6, Math.PI + (i % 2 ? .5 : -.5))); return g; };
const SHOTS = {
  // 1 — accroche
  aerial_nag(t, p){ NE(...benchDolls(), ...fieldDolls(), ...stopDolls()); cam(V(52 - p * 10, 34, 72), V(-2, 2, 2), 40); sunFollow(V(0, 0, 0)); return {lower: ['NAGORO', 'Japon'], focusY: .5, band: .25, tilt: 5, grade: GN}; },
  dolls_bench(t, p){ NE(...benchDolls()); cam(V(3.2 - p * .4, 2.4, 6.2), V(-5, 1.9, 4), 40); sunFollow(V(-5, 0, 4)); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  doll_face(t, p){ NE(...benchDolls()); faceN(dolls[1], .2, 1.6 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  // 2 — Nagoro, 300 habitants
  map_doc(t, p){ return docN(ngMap, p); },
  village_past(t, p){ NE(...folkN); folkN.forEach((f, i) => { putN(f, (i % 2 ? 1.2 : -1.2), 8 + i * 3 - p * 2, Math.PI, 'calm'); walkN(f, t, i); }); cam(V(6, 3.6, -4), V(0, 1.6, 10), 42); sunFollow(V(0, 0, 10)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GN}; },
  elder_face(t, p){ NE(folkN[1]); putN(folkN[1], -1.2, 12, .3, 'side2'); faceN(folkN[1], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GN}; },
  // 3 — départs, retour d'Ayano
  bus_leave(t, p){ NE(nbus); nbus.position.set(1.2, 0, 6 - p * 16); nbus.rotation.y = 0; cam(V(5.5, 3.2, 17), V(0, 1.8, 2), 42); sunFollow(V(0, 0, 6)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GN}; },
  ayano_arrive(t, p){ NE(ayano, suitcase); putN(ayano, -1, 2 + p * 3, 0, 'calm'); walkN(ayano, t); suitcase.position.set(-1 + .62, .45 + ayano.position.y, ayano.position.z); suitcase.rotation.set(0, Math.PI / 2, 0); cam(V(2.6, 2.6, 13), V(-1, 1.6, 4), 40); sunFollow(V(0, 0, 4)); return {date: '2002', recon: true, focusY: .5, band: .3, tilt: 3, grade: GN}; },
  ayano_face(t, p){ NE(ayano); putN(ayano, -1, 6, .2, 'calm'); faceN(ayano, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GN}; },
  ayano_doc(t, p){ return docN(docAyano, p); },
  // 4 — les oiseaux, l'épouvantail-père
  birds_field(t, p){ NE(...birds); birds.forEach((b, i) => { const a = t * 1.6 + i * .9; b.position.set(20 + Math.cos(a) * (3 + i % 3), 2.2 + Math.sin(t * 3 + i) * .5 + (i % 3) * .5, Math.sin(a) * (3 + i % 3)); b.rotation.y = -a; b.children[1].rotation.z = Math.sin(t * 20 + i) * .7; b.children[2].rotation.z = -Math.sin(t * 20 + i) * .7; }); cam(V(9 - p, 2.2, 9), V(20, 1.4, 0), 42); sunFollow(V(20, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GN}; },
  ayano_sew(t, p){ NE(ayano, father); putN(father, 17.4, 3, -.6); putN(ayano, 15.6, 3.6, .9, 'side'); cam(V(19.8 - p * .4, 2.6, 9.6), V(16.5, 1.8, 3.2), 40); sunFollow(V(17, 0, 3)); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GN}; },
  father_face(t, p){ NE(father); putN(father, 17.4, 3, -.6); faceN(father, -.2, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  // 5 — une poupée par voisin
  dolls_field(t, p){ NE(...fieldDolls()); cam(V(8 + p * 1.5, 3.4, 14), V(21, 1.6, 0), 42); sunFollow(V(21, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GN}; },
  busstop_dolls(t, p){ NE(...stopDolls()); cam(V(3 - p * .4, 2.4, 22.4), V(-5.6, 1.7, 20), 40); sunFollow(V(-5, 0, 20)); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  ayano_place(t, p){ NE(ayano, ...stopDolls()); putN(ayano, -3.8, 23.2, .9, 'calm'); cam(V(-.2 - p * .3, 2.6, 25.6), V(-4.8, 1.9, 21.6), 40); sunFollow(V(-5, 0, 22)); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GN}; },
  road_dolls(t, p){ NE(...roadDolls()); cam(V(0, 2.6, 27 + p * 2), V(0, 1.7, 42), 40); sunFollow(V(0, 0, 42)); return {focusY: .5, band: .3, tilt: 3, grade: GN}; },
  // 6 — l'école
  school_ext(t, p){ NE(kids[0], kids[1]); putN(kids[0], -14.4, -13.8, 1.2); putN(kids[1], -13.6, -15.4, 1.3); cam(V(6 - p * 2, 5, -5), V(-22, 3.4, -17), 42); sunFollow(V(-20, 0, -16)); return {date: '2012', focusY: .5, band: .3, tilt: 3, grade: GN}; },
  school_doc(t, p){ return docN(docSchool, p); },
  class_wide(t, p){ CE(...kids); kids.forEach((k, i) => { const d = CLASS.userData.desks[i]; k.position.set(400 + d.position.x, 0, d.position.z - .55); k.rotation.set(0, 0, 0); }); cam(V(402.5 - p, 4, 9), V(400, 1.6, 0), 44); sunFollow(V(400, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GN}; },
  kid_face(t, p){ CE(...kids); kids.forEach((k, i) => { const d = CLASS.userData.desks[i]; k.position.set(400 + d.position.x, 0, d.position.z - .55); k.rotation.set(0, 0, 0); }); faceN(kids[4], .25, 1.8 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  // 7 — aujourd'hui
  pop_doc(t, p){ return docN(docPopN, p); },
  village_dolls_wide(t, p){ NE(...benchDolls(), ...fieldDolls(), ...stopDolls(), ...roadDolls()); cam(V(16 - p * 3, 9, 52), V(-1, 1.5, 18), 42); sunFollow(V(0, 0, 20)); return {focusY: .5, band: .3, tilt: 4, grade: GN}; },
  ayano_face2(t, p){ NE(ayano, ...benchDolls()); putN(ayano, -2.6, 6.4, -.4, 'side2'); faceN(ayano, -.3, 1.8 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  // 8 — question
  q_face(t, p){ NE(...stopDolls()); faceN(dolls[7], .25, 1.6 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GN}; },
  vrai_nag(t, p){ NE(...benchDolls(), ...fieldDolls(), ...stopDolls()); cam(V(60 - p * 15, 45, 110), V(-4, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GN}; },
  brand_nag(t, p){ NE(); cam(V(120, 90, 220 + p * 10), V(0, 0, -20), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GN}; },
};
