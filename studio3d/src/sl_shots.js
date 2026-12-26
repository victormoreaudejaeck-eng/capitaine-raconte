// ===================== Sealand : plans =====================
const SE = (...x) => { slLook(); only(sky, SL, ...x); };
const SDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceS = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putS(p, x, z, ry, mood, y){ p.position.set(x, y ?? DECK, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docS = (d, p) => { SDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GS = 'rgba(200,225,255,.10)';
const seaMove = t => { SLSEA.offset.set(t * .01, t * .006); };
const flagUp = t => flagAt(-8.8, DECK + 6, 5, t);
const SHOTS = {
  // 1 — accroche
  aerial_sl(t, p){ SE(slFlag); seaMove(t); flagUp(t); cam(V(60 - p * 14, 34, 70), V(0, 14, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['SEALAND', 'mer du Nord'], focusY: .5, band: .25, tilt: 5, grade: GS}; },
  deck_wide(t, p){ SE(slFlag, roy, joan); seaMove(t); flagUp(t); putS(roy, -1.6, 3, .3, 'calm'); putS(joan, .4, 3.4, -.3, 'calm'); cam(V(2, DECK + 4, 15 - p), V(-1, DECK + 2, 2), 42); sunFollow(V(0, 0, 2)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  resident_face(t, p){ SE(mike); putS(mike, 2, 3, .3, 'calm'); faceS(mike, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 2 — le fort
  map_sl(t, p){ return docS(slMap, p); },
  ww2_fort(t, p){ SE(...soldiers); seaMove(t); soldiers.forEach((s, i) => putS(s, -1.2 + i * 1.2, 3 + (i % 2) * .9, Math.PI * .08 * (1 - i), 'calm')); cam(V(.3, DECK + 3.4, 12.5 - p * .6), V(0, DECK + 2, 3.3), 42); sunFollow(V(0, 0, 2)); return {date: '1942', recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  soldier_face(t, p){ SE(soldiers[1]); putS(soldiers[1], 0, 3, 0, 'side'); faceS(soldiers[1], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  fort_doc(t, p){ return docS(docFort, p); },
  empty_fort(t, p){ SE(); seaMove(t); cam(V(-52 + p * 6, 20, 44), V(0, 12, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GS}; },
  // 3 — 1967
  boat_arrive(t, p){ SE(slBoat, roy); seaMove(t); slBoat.position.set(14 - p * 4, 0, 12); slBoat.rotation.set(0, -Math.PI / 2 - .3, Math.sin(t * 2) * .03); putS(roy, slBoat.position.x + 2.6 * .955, slBoat.position.z + 2.6 * .296, .9, 'wow', 1.1); cam(V(26, 5, 24), V(slBoat.position.x, 3, 10), 42); sunFollow(V(10, 0, 10)); return {date: '1967', recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  roy_face(t, p){ SE(roy); putS(roy, 0, 3, .2, 'wow'); faceS(roy, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  flag_raise(t, p){ SE(slFlag, roy); flagAt(-8.8, DECK + 2 + p * 4, 5, t); putS(roy, -8.2, 3.6, .7, 'wow'); cam(V(-3.2, DECK + 4.2, 12 - p * .6), V(-8.6, DECK + 3.8, 5), 42); sunFollow(V(-8, 0, 4)); return {date: '2 SEPT. 1967', recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  joan_face(t, p){ SE(joan); putS(joan, 0, 3, -.2, 'wow'); faceS(joan, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 4 — 1968, le procès
  court_wide(t, p){ only(court, judge, mike); look('day'); scene.background = new THREE.Color(0xe8dcc4); scene.fog = null; court.position.set(0, 0, 0); putS(judge, 0, -3.4, 0, 'side', 1.0); putS(mike, 1.6, 3, Math.PI - .2, 'calm', 0); cam(V(-2.6, 4.2, 9 - p * .6), V(0, 2.6, -2), 42); sunFollow(V(0, 0, 0)); return {date: '1968', recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  judge_face(t, p){ only(court, judge); look('day'); scene.background = new THREE.Color(0xe8dcc4); scene.fog = null; putS(judge, 0, -3.4, 0, 'side2', 1.0); faceS(judge, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  court_doc(t, p){ return docS(docCourt, p); },
  // 5 — 1978
  mercs_land(t, p){ SE(slBoat, ...mercs); seaMove(t); slBoat.position.set(13, 0, 6); slBoat.rotation.set(0, -Math.PI / 2, 0); mercs.forEach((m, i) => putS(m, 6 + i * 2, 4 + (i % 2), .5, 'side')); cam(V(16, DECK + 4, 20 - p), V(6, DECK + 1.6, 3), 42); sunFollow(V(6, 0, 4)); return {date: '1978', recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  mike_hostage(t, p){ SE(mike); putS(mike, 0, 3, .2, 'wow'); faceS(mike, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  heli_fly(t, p){ SE(heli); seaMove(t); heli.position.set(-40 + p * 34, DECK + 10 - p * 4, 18 - p * 14); heli.rotation.set(-.08, Math.PI / 2 - .4, 0); heli.userData.rot.rotation.y = t * 30; cam(V(heli.position.x - 6, heli.position.y + 3, heli.position.z + 22), V(heli.position.x + 2, heli.position.y - 1, heli.position.z), 42); sunFollow(V(0, 0, 0)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  heli_land(t, p){ SE(heli, roy, ...mercs); heli.position.set(6, DECK + 1.6 + (1 - p) * 3, 1); heli.rotation.set(0, Math.PI / 2, 0); heli.userData.rot.rotation.y = t * 30; putS(roy, 2.2, 3.6, .4, 'side2'); mercs.forEach((m, i) => putS(m, -4 + i * 1.6, 4.2 - (i % 2), .3, 'wow')); cam(V(-3, DECK + 5, 16 - p), V(1, DECK + 2.2, 2), 42); sunFollow(V(0, 0, 2)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  roy_win(t, p){ SE(roy, slFlag); flagAt(-8.8, DECK + 6, 5, t); putS(roy, -6.6, 4, .5, 'calm'); faceS(roy, .3, 1.8 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 6 — aujourd'hui
  status_doc(t, p){ return docS(docStatus, p); },
  coast_far(t, p){ SE(coastSL); seaMove(t); coastSL.position.set(0, 0, -130); cam(V(18, DECK + 4, 34 - p * 4), V(0, 10, -60), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4, grade: GS}; },
  buyer_face(t, p){ SE(buyer); putS(buyer, 0, 3, .2, 'wow'); faceS(buyer, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 7 — question
  q_face(t, p){ SE(roy, slFlag); flagUp(t); putS(roy, -7, 3, .4, 'side'); faceS(roy, -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  vrai_sl(t, p){ SE(slFlag); seaMove(t); flagUp(t); cam(V(70 - p * 15, 40, 80), V(0, 12, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GS}; },
  brand_sl(t, p){ SE(slFlag); seaMove(t); flagUp(t); cam(V(150, 100, 220 + p * 10), V(0, 10, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GS}; },
};
