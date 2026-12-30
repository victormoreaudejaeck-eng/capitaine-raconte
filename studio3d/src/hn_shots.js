// ===================== Île Hans : plans =====================
const HE = (...x) => { hnLook(); only(sky, HN, ...x); };
const HDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceH = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putH(p, x, z, ry, mood, y = 8){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docH = (d, p) => { HDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GH = 'rgba(210,228,255,.10)';
const wave = (f, t) => { f.userData.f.rotation.y = Math.sin(t * 5) * .25; };
const setFlag = (g, x, z, t) => { g.position.set(x, 8, z); g.rotation.set(0, 0, 0); wave(g, t); };
const setBottle = (b, x, z) => { b.position.set(x, 8, z); b.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — accroche
  aerial_h(t, p){ HE(flagCA, flagDK); setFlag(flagCA, -3, 0, t); setFlag(flagDK, 3, 0, t); cam(V(60 - p * 20, 55, 110), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['ÎLE HANS', 'détroit de Nares'], focusY: .5, band: .25, tilt: 5, grade: GH}; },
  bottles_h(t, p){ HE(whisky, schnaps, cairn); cairn.position.set(0, 8, 0); setBottle(whisky, -.45, .5); setBottle(schnaps, .45, .5); cam(V(.6, 9.6, 3.2 - p * .4), V(0, 8.5, .4), 40); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3, grade: GH}; },
  soldier_face(t, p){ HE(soldiers[0], flagCA); putH(soldiers[0], 0, 0, .2, 'wow'); setFlag(flagCA, -1.6, -1, t); faceH(soldiers[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  // 2 — l'île
  map_h(t, p){ return docH(hMap, p); },
  isl_low(t, p){ HE(); cam(V(-70 + p * 20, 6, 50), V(0, 6, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  doc_isl(t, p){ return docH(docIsl, p); },
  inuit_face(t, p){ HE(inuit); putH(inuit, 8, 6, -.4, 'calm'); faceH(inuit, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  // 3 — 1984 : le Canada
  ship_84(t, p){ HE(ship); ship.position.set(60, 0, 40 - p * 8); ship.rotation.y = .4; cam(V(110, 18, 90), V(40, 4, 20), 40); sunFollow(V(50, 0, 30)); return {date: '1984', focusY: .5, band: .3, tilt: 3, grade: GH}; },
  soldiers_flag(t, p){ HE(...soldiers, flagCA, whisky, cairn); setFlag(flagCA, 0, 0, t); flagCA.position.y = 8 + Math.min(1, p * 1.5) * 0; soldiers.forEach((s, i) => putH(s, -1.4 + i * 2.8, 1.2, (i ? -1 : 1) * .5, 'wow')); cairn.position.set(.9, 8, 1.4); setBottle(whisky, .9, 1.9); cam(V(.5, 11, 9.5 - p * .6), V(0, 9.4, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  whisky_close(t, p){ HE(whisky, cairn, flagCA); cairn.position.set(0, 8, 0); setBottle(whisky, 0, .5); setFlag(flagCA, -1.4, -1.6, t); cam(V(.4, 9.4, 2.6 - p * .3), V(0, 8.6, .4), 40); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3, grade: GH}; },
  // 4 — 1984 : le Danemark
  minister_dk(t, p){ HE(ministerDK, flagDK); putH(ministerDK, 0, 0, -.2, 'side'); setFlag(flagDK, 1.5, -1, t); faceH(ministerDK, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GH}; },
  ship_dk(t, p){ HE(ship); ship.position.set(-60, 0, 50 - p * 8); ship.rotation.y = -.5; cam(V(-110, 16, 100), V(-40, 4, 20), 40); sunFollow(V(-50, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  swap_flag(t, p){ HE(ministerDK, flagDK, flagCA, schnaps, cairn); setFlag(flagDK, 0, 0, t); flagCA.position.set(-2.4, 8, 1.6); flagCA.rotation.set(0, 0, Math.PI / 2 - .1); flagCA.position.y = 8.1; putH(ministerDK, 1.6, 1.2, -.5, 'wow'); cairn.position.set(-.6, 8, 1.3); setBottle(schnaps, -.6, 1.8); cam(V(.4, 11, 9.5 - p * .6), V(0, 9.4, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  schnaps_close(t, p){ HE(schnaps, cairn, flagDK); cairn.position.set(0, 8, 0); setBottle(schnaps, 0, .5); setFlag(flagDK, 1.4, -1.6, t); cam(V(-.4, 9.4, 2.6 - p * .3), V(0, 8.6, .4), 40); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3, grade: GH}; },
  // 5 — à tour de rôle
  doc_war(t, p){ return docH(docWar, p); },
  flags_turn(t, p){ const ca = Math.floor(t * 1.6) % 2 === 0; HE(ca ? flagCA : flagDK, cairn, whisky, schnaps); setFlag(ca ? flagCA : flagDK, 0, 0, t); cairn.position.set(1.2, 8, 1); setBottle(whisky, .9, 1.6); setBottle(schnaps, 1.5, 1.7); cam(V(4, 10.5, 7 - p * .5), V(0, 9.2, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  cairn_wide(t, p){ HE(cairn, whisky, schnaps, flagCA, flagDK); cairn.position.set(0, 8, 0); setBottle(whisky, -.4, .6); setBottle(schnaps, .4, .6); setFlag(flagCA, -2.2, -1.4, t); setFlag(flagDK, 2.2, -1.4, t); cam(V(1.5 + p, 10.4, 6.5 - p * .6), V(0, 9.4, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  soldier_face2(t, p){ HE(soldiers[1], flagDK); putH(soldiers[1], 0, 0, -.3, 'side2'); setFlag(flagDK, 1.6, -1, t); faceH(soldiers[1], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  // 6 — 2022
  table_22(t, p){ HE(hTable, minCA, minDK, minGL); hTable.position.set(200, 0, 200); hTable.rotation.y = 0; [minCA, minGL, minDK].forEach((m, i) => putH(m, 198.4 + i * 1.6, 201.6, 0, 'calm', 0)); cam(V(200.4, 3.6, 215 - p * .8), V(200, 2.8, 200.5), 42); sunFollow(V(200, 0, 200)); return {date: '14 JUIN 2022', focusY: .5, band: .3, tilt: 3, grade: GH}; },
  doc_deal(t, p){ return docH(docDeal, p); },
  border_h(t, p){ HE(border, flagCA, flagDK); border.position.set(0, 8, 0); setFlag(flagCA, -4, 0, t); setFlag(flagDK, 4, 0, t); cam(V(0, 26 - p * 4, 34), V(0, 8, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GH}; },
  swap_bottles(t, p){ HE(minCA, minDK, whisky, schnaps, hTable); hTable.position.set(200, 0, 200); putH(minCA, 199.1, 201.8, .5, 'wow', 0); putH(minDK, 200.9, 201.8, -.5, 'wow', 0); setBottle(whisky, 199.8, 202.2); whisky.position.y = 1.5; setBottle(schnaps, 200.25, 202.2); schnaps.position.y = 1.5; cam(V(200, 3, 207.6 - p * .5), V(200, 2.3, 201.6), 40); sunFollow(V(200, 0, 200)); return {focusY: .5, band: .3, tilt: 3, grade: GH}; },
  minca_face(t, p){ HE(minCA, hTable); hTable.position.set(200, 0, 200); putH(minCA, 200, 201.6, 0, 'wow', 0); faceH(minCA, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  mingl_face(t, p){ HE(minGL, hTable); hTable.position.set(200, 0, 200); putH(minGL, 200, 201.6, 0, 'wow', 0); faceH(minGL, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  // 7 — question
  q_face_h(t, p){ HE(inuit, flagCA, flagDK, border); border.position.set(0, 8, 0); putH(inuit, .8, 3, .2, 'side'); setFlag(flagCA, -3, -2, t); setFlag(flagDK, 3, -2, t); faceH(inuit, -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GH}; },
  vrai_h(t, p){ HE(border, flagCA, flagDK); border.position.set(0, 8, 0); setFlag(flagCA, -4, 0, t); setFlag(flagDK, 4, 0, t); cam(V(70 - p * 10, 50, 90), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GH}; },
  brand_h(t, p){ HE(); cam(V(160, 120, 240 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GH}; },
};
