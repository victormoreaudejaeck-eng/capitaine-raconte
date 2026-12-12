// ===================== Centralia : plans =====================
const CE = (...x) => { cenLook(); only(sky, CG, ...x); road61Dirt(0); };
const CDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceC = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 2.5 * s, h.y + 2.45 * s, h.z + dz * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putC = (p, x, z, ry, mood = 'calm', y = 0) => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); cMood(p, mood); };
const bobC = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const docShot = (d, p) => { CDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const SHOTS = {
  // 1 — accroche
  aerial_smoke(t, p){ CE(ventsBig, ...cHouses); smokeAnim(ventsBig, t, 14, 2.6); cam(V(90 - p * 20, 70 - p * 8, 150), V(0, 0, -10), 40); sunFollow(V(0, 0, 0)); return {lower: ['CENTRALIA', 'Pennsylvanie, États-Unis'], focusY: .5, band: .25, tilt: 5}; },
  vent_close(t, p){ CE(ventsNear, resident); ventsNear.position.set(1, 0, -7); smokeAnim(ventsNear, t, 6, .8); putC(resident, -1.2, 2, .35, 'side'); cam(V(2.4, 2.9, 12 - p * .6), V(-.3, 2, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3}; },
  resident_face(t, p){ CE(resident, ventsNear); smokeAnim(ventsNear, t, 5, .7); putC(resident, 3.5, 7, -.5, 'calm'); faceC(resident, -.4, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — 1962
  map_doc(t, p){ return docShot(cMap, p); },
  mine_cut(t, p){ cenLook(); only(sky, mineCut); mineCut.position.set(0, 0, 0); mineGlow(t); cam(V(3, -.5, 30 - p * 2), V(0, -3, 0), 42); sunFollow(V(0, 0, 0)); return {lower: ['MAI 1962', 'le feu gagne les galeries de charbon'], focusY: .55, band: .3, tilt: 3, recon: true}; },
  fire_close(t, p){ cenLook(); only(sky, mineCut); mineCut.position.set(0, 0, 0); mineGlow(t); cam(V(2 - p, -4.2, 14), V(0, -5.3, 4), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3, recon: true}; },
  danger_sign(t, p){ CE(dangerSign, ventsNear); dangerSign.position.set(0, 0, 0); dangerSign.rotation.y = 0; ventsNear.position.set(-2, 0, -6); smokeAnim(ventsNear, t, 7, 1.2); cam(V(.6, 2.8, 7.5 - p * .5), V(0, 2.4, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3}; },
  // 3 — 1981
  garden_1981(t, p){ CE(garden, todd, gardenSmoke, lastHouse); garden.position.set(0, 0, 12); gardenSmoke.position.set(0, 0, 12); smokeAnim(gardenSmoke, t, 4, .7); putC(todd, .2, 13.4, Math.PI, 'side'); cam(V(6, 5, 24 - p), V(0, 1, 12), 42); sunFollow(V(0, 0, 12)); return {lower: ['14 FÉVRIER 1981', 'un trou s\'ouvre dans un jardin'], focusY: .55, band: .3, tilt: 4, recon: true}; },
  todd_face(t, p){ CE(todd, garden, gardenSmoke); garden.position.set(0, 0, 12); gardenSmoke.position.set(0, 0, 12); smokeAnim(gardenSmoke, t, 4, .7); putC(todd, 0, 13.3, 0, 'wow', -.4 - p * .3); faceC(todd, .3, 1.5); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  cousin_pull(t, p){ CE(garden, todd, cousin, gardenSmoke); garden.position.set(0, 0, 12); gardenSmoke.position.set(0, 0, 12); smokeAnim(gardenSmoke, t, 4, .7); putC(todd, 0, 12.4, .5, 'wow', -.6 + p * .6); putC(cousin, -1.3, 12.9, .9, 'side'); cousin.rotation.x = .15; cam(V(.6, 2.4, 18 - p * .6), V(-.6, 1.1, 12.4), 40); sunFollow(V(0, 0, 12)); return {focusY: .5, band: .3, tilt: 3, recon: true}; },
  // 4 — 1983 : on rachète la ville
  buy_doc(t, p){ return docShot(docBuy, p); },
  family_leave(t, p){ CE(...cHouses, ...family, ...suitcases); family.forEach((f, i) => { putC(f, -3 + i * 1.3, -10 + p * 5 + (i % 2) * .5, 0, i === 2 ? 'side' : 'calm'); bobC(f, t, i); }); suitcases.forEach((s, i) => { s.position.set(-3 + i * 1.3 + .55, .55, -10 + p * 5 + (i % 2) * .5); }); cam(V(4, 3.4, 4 - p * 2), V(-2, 1.8, -12), 42); sunFollow(V(0, 0, -10)); return {focusY: .5, band: .3, tilt: 3, recon: true}; },
  mom_face(t, p){ CE(family[1], ...cHouses); putC(family[1], -1.7, -8, 0, 'side2'); faceC(family[1], .4, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  empty_lots(t, p){ CE(lastHouse, ventsBig); lastHouse.position.set(-9, 0, 4); lastHouse.rotation.y = Math.PI / 2; smokeAnim(ventsBig, t, 10, 2); cam(V(20, 14 - p * 2, 46), V(0, 0, 0), 42); sunFollow(V(0, 0, 0)); return {lower: ['RUES SANS MAISONS', 'il ne reste que les allées'], focusY: .5, band: .3, tilt: 4}; },
  // 5 — 2002 : plus de code postal
  zip_doc(t, p){ return docShot(docZip, p); },
  // 6 — la route 61
  road_wide(t, p){ CE(road61, ventsNear, ...visitors); road61.position.set(0, 0, 0); ventsNear.position.set(-7, 0, 4); smokeAnim(ventsNear, t, 6, 1.2); visitors.forEach((v, i) => { putC(v, -2 + i * 2, 6 - i * 3 - p * 2, Math.PI, 'side'); bobC(v, t, i); }); cam(V(8, 10, 30 - p * 2), V(0, 0, 0), 42); sunFollow(V(0, 0, 0)); return {lower: ['ROUTE 61', 'fissurée, puis fermée'], focusY: .5, band: .3, tilt: 4}; },
  graffiti_close(t, p){ CE(road61, visitors[0]); road61.position.set(0, 0, 0); putC(visitors[0], 1.6, 8, -.4, 'wow'); cam(V(-1.5, 3.2, 14 - p), V(.5, .4, 4), 42); sunFollow(V(0, 0, 4)); return {focusY: .55, band: .3, tilt: 3}; },
  visitor_face(t, p){ CE(visitors[1], road61); putC(visitors[1], 0, 10, 0, 'round'); faceC(visitors[1], .4, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  road_buried(t, p){ CE(road61); road61.position.set(0, 0, 0); road61Dirt(Math.min(1, .2 + p * 1.6)); cam(V(10, 12, 26 - p), V(0, 0, -6), 42); sunFollow(V(0, 0, 0)); return {lower: ['AVRIL 2020', 'la route est enterrée'], focusY: .5, band: .3, tilt: 4}; },
  // 7 — aujourd'hui
  census_doc(t, p){ return docShot(docCensus, p); },
  vrai_cen(t, p){ CE(ventsBig, lastHouse); lastHouse.position.set(0, 0, 0); lastHouse.rotation.y = 0; smokeAnim(ventsBig, t, 14, 2.6); cam(V(-60 + p * 10, 30, 90), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .45, band: .3, tilt: 5}; },
  last_house(t, p){ CE(lastHouse, resident, ventsNear); lastHouse.position.set(0, 0, 0); lastHouse.rotation.y = 0; ventsNear.position.set(7, 0, 8); smokeAnim(ventsNear, t, 7, 1.3); putC(resident, -1.6, 5.4, .2, 'calm'); cam(V(5, 4.4, 27 - p), V(0, 3, 2), 42); sunFollow(V(0, 0, 3)); return {focusY: .5, band: .3, tilt: 3}; },
  // 8 — question
  q_face(t, p){ CE(resident, lastHouse); lastHouse.position.set(0, 0, 0); putC(resident, -1.6, 6, 0, 'side'); faceC(resident, .5, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  brand_cen(t, p){ CE(ventsBig, ...cHouses); smokeAnim(ventsBig, t, 14, 2.6); cam(V(-110, 110, 200 + p * 10), V(0, 0, -10), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
