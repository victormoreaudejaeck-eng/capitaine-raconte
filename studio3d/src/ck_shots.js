// ===================== Chicken : plans =====================
const CE = (...x) => { ckLook(); only(sky, CK, ...x); combs.forEach(m => m.visible = false); };
const CDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceC = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putC(p, x, z, ry, mood, y = 0){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
const docC = (d, p) => { CDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GC = 'rgba(255,236,200,.10)';
const postAt = () => { ckPost.position.set(0, 0, -6); ckPost.rotation.y = 0; ckSign.position.set(3.4, 0, -3.6); ckSign.rotation.y = -.2; };
const SHOTS = {
  // 1 — accroche
  aerial_c(t, p){ CE(bigChick, ckPost, ckSign); postAt(); ckName('c'); bigChick.position.set(-8, 0, 6); bigChick.rotation.y = .6; cam(V(40 - p * 14, 34, 60), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['CHICKEN', 'Alaska'], focusY: .5, band: .25, tilt: 5, grade: GC}; },
  sign_c(t, p){ CE(ckSign, ckPost); postAt(); ckName('c'); cam(V(3.9, 2.5, -.6 - p * .3), V(3.4, 2.4, -3.6), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  local_face_c(t, p){ CE(ckLocals[0], ckSign, ckPost); postAt(); ckName('c'); putC(ckLocals[0], 2.2, -1.2, -.3, 'wow'); faceC(ckLocals[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  // 2 — la ruée vers l'or
  map_c(t, p){ return docC(ckMap, p); },
  creek_wide(t, p){ CE(...miners); miners.forEach((m, i) => putC(m, -40 + (i - 1.5) * 4 * .36 + 6.5, (i - 1.5) * 4, 1.1, 'calm')); cam(V(-24, 4.6, 12 - p * 2), V(-35, 1.4, 0), 42); sunFollow(V(-36, 0, 0)); return {date: 'FIN DES ANNÉES 1890', focusY: .5, band: .3, tilt: 3, grade: GC}; },
  pan_close(t, p){ CE(ckPan, miners[0]); putC(miners[0], -33, 0, -1.6, 'wow'); ckPan.position.set(-33.9, 1.25, .5); ckPan.rotation.set(.2, t, 0); cam(V(-32.4, 2.4, 2.4 - p * .3), V(-33.8, 1.3, .4), 40); sunFollow(V(-33, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  miner_face(t, p){ CE(miners[1]); putC(miners[1], -30, 4, -1.2, 'wow'); faceC(miners[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  // 3 — la légende
  post_wide(t, p){ CE(ckPost, ckSign, postman, ...miners.slice(0, 3)); postAt(); ckName('q'); putC(postman, 0, -3.2, 0, 'side'); miners.slice(0, 3).forEach((m, i) => putC(m, -2.4 + i * 2.4, 1.2 + (i % 2), Math.PI + (1 - i) * .3, 'side')); cam(V(2.4, 4.4, 11 - p * .8), V(0, 2, -2.4), 42); sunFollow(V(0, 0, -2)); return {date: 'DÉBUT DES ANNÉES 1900', focusY: .5, band: .3, tilt: 3, grade: GC}; },
  postman_face(t, p){ CE(postman, ckPost); postAt(); putC(postman, 0, -3.2, 0, 'calm'); faceC(postman, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  ptarm_close(t, p){ CE(ptarm); ptarm.position.set(6, 0, 8); ptarm.rotation.set(0, .35 + Math.sin(t) * .15, 0); cam(V(6.9, 1.3, 10.8 - p * .2), V(6, .8, 8), 40); sunFollow(V(6, 0, 8)); return {focusY: .55, band: .3, tilt: 3, grade: GC}; },
  doc_leg(t, p){ return docC(docLeg, p); },
  sign_ptarm(t, p){ CE(ckSign, ckPost, miners[2]); postAt(); ckName('p'); putC(miners[2], 2.2, -2.2, .6, 'side2'); cam(V(4.4, 2.6, 2 - p * .3), V(3, 2.2, -3.2), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  miner_scratch(t, p){ CE(miners[2]); putC(miners[2], 2.2, -2.2, .2, 'side2'); faceC(miners[2], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  sign_chicken(t, p){ CE(ckSign, ckPost); postAt(); ckName('c'); cam(V(3.6, 2.5, -1.2 - p * .2), V(3.4, 2.4, -3.6), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  // 4 — les historiens
  doc_hist(t, p){ return docC(docHist, p); },
  creek_gold(t, p){ CE(ckPan, ckCorn); ckPan.position.set(-36, .3, 6); ckPan.rotation.set(0, t * .3, 0); ckCorn.position.set(-34.6, .1, 6.4); cam(V(-35.3, 2, 8.8 - p * .3), V(-35.4, .2, 6.2), 40); sunFollow(V(-35, 0, 6)); return {date: '1896', focusY: .55, band: .3, tilt: 3, grade: GC}; },
  local_face_c2(t, p){ CE(ckLocals[1]); putC(ckLocals[1], 4, 6, -.4, 'side'); faceC(ckLocals[1], -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GC}; },
  // 5 — aujourd'hui
  doc_now(t, p){ return docC(docNow, p); },
  chick_statue(t, p){ CE(bigChick, ckLocals[2]); bigChick.position.set(0, 0, 0); bigChick.rotation.y = .4; putC(ckLocals[2], 4, 6, -.6, 'wow'); cam(V(9 - p * 2, 5, 16), V(0, 4.6, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  local_face_c3(t, p){ CE(ckLocals[2], bigChick); bigChick.position.set(0, 0, 0); bigChick.rotation.y = .4; putC(ckLocals[2], 4, 6, -.6, 'wow'); faceC(ckLocals[2], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  chick_head(t, p){ CE(bigChick); bigChick.position.set(0, 0, 0); bigChick.rotation.y = 0; cam(V(1.4, 7.6, 7.6 - p * .5), V(0, 7.2, 2), 40); sunFollow(V(0, 0, 0)); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  // 6 — Chickenstock
  stage_wide(t, p){ const L = ckLocals.slice(0, 5); CE(ckStage, ...L); combs.forEach(m => m.visible = true); ckStage.position.set(0, 0, -6); ckStage.rotation.y = 0; L.forEach((l, i) => { putC(l, -4 + i * 2, 1 + (i % 2) * 1.4, Math.PI, 'wow'); l.position.y = Math.abs(Math.sin(t * 5 + i)) * .3; }); cam(V(7, 6, 14 - p), V(0, 2.6, -3), 42); sunFollow(V(0, 0, -3)); return {date: 'JUIN', focusY: .5, band: .3, tilt: 3, grade: GC}; },
  stage_crowd(t, p){ const L = ckLocals.slice(0, 5); CE(ckStage, ...L); combs.forEach(m => m.visible = true); ckStage.position.set(0, 0, -6); ckStage.rotation.y = 0; L.forEach((l, i) => { putC(l, -4 + i * 2, 1 + (i % 2) * 1.4, Math.PI, 'wow'); l.position.y = Math.abs(Math.sin(t * 5 + i)) * .3; }); cam(V(.4, 3.2, -4 + p * .5), V(0, 2.2, 3), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GC}; },
  comb_face(t, p){ CE(ckLocals[3]); combs.forEach(m => m.visible = true); putC(ckLocals[3], 0, 4, 0, 'wow'); ckLocals[3].position.y = Math.abs(Math.sin(t * 5)) * .15; faceC(ckLocals[3], .25, 1.8 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  // 7 — question
  q_face_c(t, p){ CE(ckLocals[5], ckSign, ckPost); postAt(); ckName('c'); putC(ckLocals[5], 2.4, -1.4, -.2, 'side'); faceC(ckLocals[5], -.3, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GC}; },
  vrai_c(t, p){ CE(bigChick, ckPost, ckSign); postAt(); ckName('c'); bigChick.position.set(-8, 0, 6); bigChick.rotation.y = .6; cam(V(30 - p * 6, 26, 44), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GC}; },
  brand_c(t, p){ CE(); cam(V(140, 110, 220 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GC}; },
};
