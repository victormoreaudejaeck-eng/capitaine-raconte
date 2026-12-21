// ===================== Slab City : plans =====================
const SE = (past, ...x) => { slLook(); only(sky, SL, past ? SLCAMP : SLNOW, ...x); };
const SDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceS = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putS = (p, x, z, ry, mood = 'calm') => { p.position.set(x, 0, z); p.rotation.set(0, ry, 0); sMood(p, mood); };
const docS = (d, p) => { SDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkS = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GS = 'rgba(255,200,150,.12)';
const SHOTS = {
  // 1 — accroche
  aerial_slab(t, p){ SE(false); cam(V(60 - p * 12, 38, 80), V(0, 2, -6), 40); sunFollow(V(0, 0, 0)); return {lower: ['SLAB CITY', 'Californie'], focusY: .5, band: .25, tilt: 5, grade: GS}; },
  sign_slab(t, p){ SE(false); cam(V(2, 3.2, 40 - p), V(0, 2.8, 30), 40); sunFollow(V(0, 0, 30)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  slabber_face(t, p){ SE(false, slabber); putS(slabber, 2, 12, .2, 'happy'); faceS(slabber, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 2 — 1942 : Camp Dunlap
  map_doc(t, p){ return docS(slMap, p); },
  camp_wide(t, p){ SE(true, ...marines); marines.forEach((m, i) => { putS(m, -4 + i * 2 + p * 4, 18 + (i % 2) * .5, Math.PI / 2, 'calm'); walkS(m, t, i); }); cam(V(14, 6, 34), V(0, 3, 4), 42); sunFollow(V(0, 0, 10)); return {date: '1942', focusY: .5, band: .3, tilt: 3, recon: true, grade: GS}; },
  marine_face(t, p){ SE(true, marines[1]); putS(marines[1], 4, 19, .3, 'calm'); faceS(marines[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true, grade: GS}; },
  camp_doc(t, p){ return docS(docCamp, p); },
  // 3 — il ne reste que les dalles
  slabs_empty(t, p){ slLook(); only(sky, SL); cam(V(-48 + p * 6, 14, 20), V(-10, 0, -10), 42); sunFollow(V(0, 0, 0)); return {lower: ['« SLABS »', 'les dalles de béton'], focusY: .5, band: .3, tilt: 4, grade: GS}; },
  slab_close(t, p){ slLook(); only(sky, SL); cam(V(-38 + p, 1.6, -21), V(-40, .2, -30), 40); sunFollow(V(-40, 0, -30)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  // 4 — le dernier endroit libre
  rvs_arrive(t, p){ SE(false, slabber2); putS(slabber2, -10 + p * 3, 14, Math.PI / 2, 'happy'); walkS(slabber2, t); cam(V(-2, 3.8, 26), V(-8, 2.4, 4), 42); sunFollow(V(-6, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  free_doc(t, p){ return docS(docFree, p); },
  slabber2_face(t, p){ SE(false, slabber2); putS(slabber2, -4, 14, .3, 'wow'); faceS(slabber2, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 5 — pas de réseau, la chaleur
  solar(t, p){ SE(false, slabber); putS(slabber, 9.2, 24, .7, 'calm'); slabber.userData.head.rotation.y = .3; cam(V(13 - p * 1.5, 3.2, 28.5), V(7, 1.2, 22), 42); sunFollow(V(7, 0, 22)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  water_jugs(t, p){ SE(false, slabber); putS(slabber, 4.4, 17.4, .2, 'side'); cam(V(9.4, 3, 23 - p * .5), V(5.8, 1.2, 15.8), 40); sunFollow(V(6, 0, 15)); return {focusY: .5, band: .3, tilt: 3, grade: GS}; },
  thermo(t, p){ SE(false, slThermo, slabber); slThermo.position.set(12, 0, 14); putS(slabber, 10.2, 14.6, .5, 'wow'); cam(V(12.6, 3.4, 21 - p * .6), V(11.6, 3.2, 14), 42); sunFollow(V(12, 0, 14)); return {focusY: .45, band: .3, tilt: 3, grade: 'rgba(255,150,80,.2)'}; },
  // 6 — été / hiver
  pop_doc(t, p){ return docS(docPop, p); },
  slabs_low(t, p){ slLook(); only(sky, SL); cam(V(-30 + p * 6, 1.1, 22), V(-10 + p * 6, .4, -10), 40); sunFollow(V(-20, 0, 0)); return {focusY: .5, band: .25, tilt: 2, grade: GS}; },
  rvs_winter(t, p){ SE(false); cam(V(-34 + p * 10, 14, 26), V(-6 + p * 10, 1, -12), 42); sunFollow(V(-10, 0, -5)); return {focusY: .5, band: .25, tilt: 3, grade: GS}; },
  snowbirds(t, p){ SE(false, ...snowbirds); snowbirds.forEach((s, i) => { putS(s, -1 + i * 1.8 - p * 2, 15 + i * .4, -Math.PI / 2 + .3, 'happy'); walkS(s, t, i); }); cam(V(-8, 3.4, 24), V(-2, 2.4, 14), 42); sunFollow(V(-2, 0, 14)); return {lower: ["L'HIVER", 'les retraités arrivent'], focusY: .5, band: .3, tilt: 3, grade: GS}; },
  snowbird_face(t, p){ SE(false, snowbirds[0]); putS(snowbirds[0], -1, 15, .3, 'happy'); faceS(snowbirds[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  // 7 — Salvation Mountain
  salv_wide(t, p){ SE(false, salv); cam(V(-80 + Math.sin(p) * 8, 6, 80 - p * 4), V(-80, 6, 40), 42); sunFollow(V(-80, 0, 40)); return {lower: ['SALVATION MOUNTAIN', "à l'entrée de Slab City"], focusY: .5, band: .3, tilt: 3, grade: GS}; },
  knight_paint(t, p){ SE(false, salv, knight); putS(knight, -78, 49.6, Math.PI - 1.2, 'calm'); cam(V(-70.5 - p * .6, 3.2, 53), V(-79, 2.4, 48), 42); sunFollow(V(-78, 0, 49)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GS}; },
  knight_face(t, p){ SE(false, salv, knight); putS(knight, -78, 50.5, -.2, 'happy'); faceS(knight, -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GS}; },
  salv_doc(t, p){ return docS(docSalv, p); },
  // 8 — question
  q_face(t, p){ SE(false, slabber2); putS(slabber2, -4, 16, -.2, 'side'); faceS(slabber2, -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GS}; },
  vrai_slab(t, p){ SE(false, salv); cam(V(-60 + p * 15, 45, 110), V(-20, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GS}; },
  brand_slab(t, p){ SE(false, salv); cam(V(120, 90, 220 + p * 10), V(0, 0, -20), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GS}; },
};
