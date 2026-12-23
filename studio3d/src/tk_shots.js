// ===================== Talkeetna : plans =====================
const TE = (...x) => { tkLook(); only(sky, TK, ...x); cat.userData.sash.visible = false; catMood('calm'); };
const SE2 = (...x) => { look('day'); only(SHOP, ...x); scene.background = new THREE.Color(0xd8c4a0); scene.fog = null; renderer.toneMappingExposure = .55; sunLight.intensity = 1.4; hemi.intensity = 2.6; hemi.color.set(0xfff4e4); hemi.groundColor.set(0x9a7650); scene.environment = null; cat.userData.sash.visible = false; catMood('calm'); };
const TDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceT = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putT(p, x, z, ry, mood){ p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
function catAt(x, y, z, ry){ cat.position.set(x, y, z); cat.rotation.set(0, ry, 0); cat.userData.head.rotation.set(0, 0, 0); }
function catFace(pr, side = .25, d = 1.7){ const c = cat.position, ry = cat.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry); const hx = c.x + fx * .52, hz = c.z + fz * .52, hy = c.y + .97; cam(V(hx + fx * (d - pr * .15) + Math.cos(ry) * side, hy + .12, hz + fz * (d - pr * .15) - Math.sin(ry) * side), V(hx, hy, hz), 40); sunFollow(V(hx, 0, hz)); }
const docT = (d, p) => { TDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkT = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GT = 'rgba(255,210,160,.12)';
const SHOTS = {
  // 1 — accroche
  aerial_tk(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cam(V(46 - p * 10, 30, 58), V(-4, 2, -2), 40); sunFollow(V(0, 0, 0)); return {lower: ['TALKEETNA', 'Alaska'], focusY: .5, band: .25, tilt: 5, grade: GT}; },
  store_front(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cam(V(8 - p, 3.6, 7), V(-6, 2.6, 0), 42); sunFollow(V(-6, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  cat_face(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cat.userData.sash.visible = true; catFace(p); return {focusY: .45, band: .3, tilt: 3, grade: GT}; },
  // 2 — la ville
  map_doc(t, p){ return docT(tkMap, p); },
  street_wide(t, p){ TE(...townsfolk.slice(0, 3)); townsfolk.slice(0, 3).forEach((f, i) => { putT(f, (i % 2 ? 2 : -2), 18 - i * 5 - p * 2, Math.PI, 'calm'); walkT(f, t, i); }); cam(V(1.5, 3.2, 34), V(-1, 3, -20), 42); sunFollow(V(0, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  town_doc(t, p){ return docT(docTown, p); },
  // 3 — 1997, un chaton
  kitten_arrive(t, p){ TE(cat); catAt(-1 - p * 2.2, .02, 1.5 - p * .8, -Math.PI / 2 - .3); cat.position.y += Math.abs(Math.sin(t * 9)) * .04; cam(V(3.5, 1.8, 6), V(-2.6, .8, 1), 40); sunFollow(V(-2, 0, 1)); return {date: '1997', recon: true, focusY: .55, band: .3, tilt: 3, grade: GT}; },
  clerk_face(t, p){ TE(clerk); putT(clerk, -4, .5, Math.PI / 2 - .3, 'calm'); faceT(clerk, .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GT}; },
  cat_face2(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2 + .3); catFace(p, -.25); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GT}; },
  // 4 — maire d'honneur (et la légende)
  vote_legend(t, p){ TE(cat, ...townsfolk); townsfolk.forEach((f, i) => { putT(f, -1.4 + (i % 3) * 1.6, 4 + Math.floor(i / 3) * 1.8, .9 - i * .08, i % 2 ? 'wow' : 'calm'); }); catAt(-4.4, .3, 4.8, Math.PI / 2); cat.userData.sash.visible = true; cam(V(6, 3.4, 13 - p), V(-2, 1.6, 5), 42); sunFollow(V(-2, 0, 5)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GT}; },
  townsfolk_face(t, p){ TE(townsfolk[1]); putT(townsfolk[1], 1, 6, -Math.PI / 2 + .3, 'wow'); faceT(townsfolk[1], -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GT}; },
  cat_sash(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cat.userData.sash.visible = true; cam(V(-1.2 - p * .3, 1.4, 1.6), V(-4.2, .8, 0), 40); sunFollow(V(-4, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  // 5 — le bureau, le verre
  shop_inside(t, p){ SE2(cat, clerk); catAt(400.6, 1.4, -.5, .2); putT(clerk, 399, -2, .1, 'calm'); cam(V(402.6 - p * .5, 3, 6), V(400, 1.8, -1), 42); sunFollow(V(400, 0, 0)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GT}; },
  glass_close(t, p){ SE2(cat, glass); catAt(400.2, 1.4, -.5, .5); cat.userData.head.rotation.x = .25; glass.position.set(400.75, 1.4, .25); cam(V(401.4 - p * .2, 2.3, 2.4), V(400.6, 1.9, 0), 40); sunFollow(V(400, 0, 0)); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GT}; },
  clerk_smile(t, p){ SE2(clerk); putT(clerk, 399.6, -1.2, 0, 'calm'); faceT(clerk, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GT}; },
  // 6 — touristes, 2013
  tourists_arrive(t, p){ TE(cat, ...tourists); catAt(-4.4, .3, 0, Math.PI / 2); tourists.forEach((f, i) => { putT(f, 4 - p * 2 - i * .3, -2.4 + i * 2.2, -Math.PI / 2, 'wow'); walkT(f, t, i); }); cam(V(7, 3.6, 10), V(-1, 1.6, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  tourist_face(t, p){ TE(tourists[1]); putT(tourists[1], -1.2, 0, -Math.PI / 2 + .25, 'wow'); faceT(tourists[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GT}; },
  photo_cat(t, p){ TE(cat, tourists[0]); catAt(-4.4, .3, 0, Math.PI / 2); putT(tourists[0], -1.3, 2.4, -Math.PI / 2 - .6, 'calm'); cam(V(-.2, 2.4, 6.2), V(-3, 1.3, .8), 42); sunFollow(V(-3, 0, 0)); return {stamp: '📸', focusY: .5, band: .3, tilt: 3, grade: GT}; },
  dog_2013(t, p){ TE(cat, dog); catAt(-2.3, 0, 3, Math.PI / 2 + .5); dog.position.set(.5 - p * .6, 0, 3.4); dog.rotation.set(0, -Math.PI / 2, 0); cam(V(-1, 2.4, 12.5), V(-1, .9, 3.2), 44); sunFollow(V(-1, 0, 3)); return {date: '2013', recon: true, focusY: .55, band: .3, tilt: 3, grade: GT}; },
  // 7 — 20 ans
  stubbs_doc(t, p){ return docT(docStubbs, p); },
  cat_sleep(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2 + .4); catMood('sleep'); catFace(p, .15, 1.6); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  store_dusk(t, p){ TE(...townsfolk.slice(0, 2)); putT(townsfolk[0], -3, 1.2, Math.PI / 2 - .4, 'calm'); putT(townsfolk[1], -3, -1.2, Math.PI / 2 + .4, 'calm'); cam(V(10 - p * 1.5, 4, 2), V(-6, 2.6, 0), 42); sunFollow(V(-6, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GT}; },
  // 8 — question
  q_cat(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cat.userData.sash.visible = true; catFace(p, .2, 1.5); return {focusY: .45, band: .3, tilt: 3, grade: GT}; },
  vrai_tk(t, p){ TE(cat); catAt(-4.4, .3, 0, Math.PI / 2); cam(V(60 - p * 15, 42, 100), V(-6, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GT}; },
  brand_tk(t, p){ TE(); cam(V(120, 90, 220 + p * 10), V(0, 0, -20), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GT}; },
};
