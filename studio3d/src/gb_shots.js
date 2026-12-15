// ===================== Gibraltar : plans =====================
const GE = (...x) => { gbLook(); only(sky, water, GB, ...x); water.position.y = 0; };
const GDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceG = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 2.5 * s, h.y + 2.45 * s, h.z + dz * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putG = (p, x, z, ry, mood = 'calm', y = RW_Y) => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); gMood(p, mood); };
const docG = (d, p) => { GDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkG = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .07; };
const carsQ = (n = 5, z0 = 36) => gbCars.slice(0, n).forEach((c, i) => { c.position.set(RD_X - 3.5, RW_Y, z0 + 5 + i * 10.5); c.rotation.set(0, Math.PI, 0); });
const WW = () => { ww2.position.set(-140, .5, -150); ww2.rotation.set(0, 0, 0); };
const PORT = () => { portal.position.set(300, .5, 90); portal.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — accroche
  aerial_gib(t, p){ GE(gateN, gateS, ...gbCars.slice(0, 5)); gates(true); carsQ(); cam(V(330 - p * 24, 170 - p * 6, 430), V(40, 20, -80), 40); sunFollow(V(60, 0, 0)); return {lower: ['GIBRALTAR', 'territoire britannique'], focusY: .55, band: .25, tilt: 5}; },
  road_wide(t, p){ GE(gateN, gateS, ...gbCars.slice(0, 5), ...walkers.slice(0, 3)); gates(true); carsQ(); walkers.slice(0, 3).forEach((w, i) => putG(w, RD_X + 6 + i * 1.3, 31.5 + (i % 2) * .9, Math.PI, 'calm')); cam(V(RD_X - 9 + p, 9, 104 - p * 5), V(RD_X, 5, 0), 42); sunFollow(V(RD_X, 0, 30)); return {focusY: .55, band: .3, tilt: 3}; },
  ped_face(t, p){ GE(gateN, walkers[0]); gates(true); putG(walkers[0], RD_X + 6.5, 31.5, .15, 'wow'); faceG(walkers[0], .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — Gibraltar
  map_doc(t, p){ return docG(gbMap, p); },
  rock_wide(t, p){ GE(); cam(V(-150 + p * 20, 14, 60), V(40, 90, -320), 44); sunFollow(V(0, 0, -100)); return {lower: ['LE ROCHER', '426 mètres de haut'], focusY: .5, band: .3, tilt: 4}; },
  area_doc(t, p){ return docG(docArea, p); },
  // 3 — la guerre, les tunnels, la roche dans la mer
  ww2_tunnel(t, p){ GE(ww2, ...sappers); WW(); sappers.forEach((s, i) => { putG(s, -141.5 + i * 1.6, -146 + p * 3 + i * 1.2, (i - 1) * .2, i === 1 ? 'side' : 'calm', .5); walkG(s, t, i); }); cam(V(-133, 5.5, -124 - p * 2), V(-140, 3.4, -146), 42); sunFollow(V(-140, 0, -146)); return {date: '1939-1945', focusY: .5, band: .3, tilt: 3, recon: true}; },
  worker_face(t, p){ GE(ww2, sappers[1]); WW(); putG(sappers[1], -138.5, -140, -.2, 'side2', .5); faceG(sappers[1], -.3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  truck_dump(t, p){ GE(truck, ...dumpRocks, sappers[0]); truck.position.set(-138, .5, 60); truck.rotation.set(0, Math.PI / 2, 0); const k = Math.min(1, p * 1.6); truck.userData.bed.rotation.x = k * .75; dumpRocks.forEach((r, i) => { const ph = (p * 1.4 + i * .09) % 1; const show = p > .25; r.visible = show; r.position.set(-148 - ph * 9, 4 - ph * ph * 7, 57 + (i % 5) * 1.4); r.rotation.set(t * 3 + i, t * 2, 0); });
    putG(sappers[0], -134, 66, Math.PI * .75, 'wow', .5); cam(V(-127, 8, 82 - p * 2), V(-143, 2.2, 60), 42); sunFollow(V(-140, 0, 60)); return {focusY: .5, band: .3, tilt: 3, recon: true}; },
  pier_sea(t, p){ GE(); cam(V(-620, 46 - p * 6, 150 - p * 24), V(-240, 0, 0), 42); sunFollow(V(-300, 0, 0)); return {lower: ['LA PISTE', 'gagnée sur la mer'], focusY: .5, band: .25, tilt: 4}; },
  // 4 — un tiers dans la baie
  run_doc(t, p){ return docG(docRun, p); },
  sea_end(t, p){ GE(); cam(V(-540 + p * 30, 7, 26), V(0, 16, -60), 44); sunFollow(V(-300, 0, 0)); return {focusY: .5, band: .3, tilt: 3}; },
  // 5 — feu rouge, barrière, on attend
  light_red(t, p){ GE(gateN, ...gbCars.slice(0, 2)); gates(true); carsQ(2); cam(V(RD_X + 12.6, 7.3, 37 - p * 1.2), V(RD_X + 11.1, 6.9, 27), 38); sunFollow(V(RD_X, 0, 27)); return {focusY: .4, band: .35, tilt: 2}; },
  barrier_down(t, p){ GE(gateN, gateS, ...gbCars.slice(0, 3)); carsQ(3); for (const g of [gateN, gateS]){ g.userData.arm.rotation.z = -1.35 * (1 - Math.min(1, p * 1.8)); g.userData.red.visible = true; g.userData.grn.visible = false; } cam(V(RD_X + 15, 4.2, 47 - p), V(RD_X + 1, 2.4, 27), 42); sunFollow(V(RD_X, 0, 30)); return {focusY: .5, band: .3, tilt: 3}; },
  cars_wait(t, p){ GE(gateN, gateS, ...gbCars); gates(true); carsQ(8); cam(V(RD_X - 4, 7, 136 - p * 4), V(RD_X, 3, 30), 40); sunFollow(V(RD_X, 0, 60)); return {focusY: .5, band: .3, tilt: 3}; },
  driver_face(t, p){ GE(gateN, ...gbCars.slice(0, 2), drivers[0]); gates(true); carsQ(2); putG(drivers[0], RD_X - 7.2, 42, .3, 'side'); faceG(drivers[0], .35, 1.45 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  // 6 — l'avion passe, on traverse
  jet_land(t, p){ GE(gateN, gateS, jet, ...walkers.slice(0, 2)); gates(true); const k = p; jet.position.set(-200 + k * 170, RW_Y + 4.3 + 22 * Math.pow(1 - k, 1.6), 0); jet.rotation.set(-.06 * (1 - k), Math.PI / 2, 0); putG(walkers[0], RD_X + 6.4, 31.5, Math.PI + .5, 'wow'); putG(walkers[1], RD_X + 8, 32.4, Math.PI + .7, 'wow'); cam(V(RD_X + 10, 4.2, 40), V(jet.position.x, jet.position.y, 0), 30); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 3}; },
  crowd_watch(t, p){ GE(gateN, ...walkers.slice(0, 5)); gates(true); walkers.slice(0, 5).forEach((w, i) => { putG(w, RD_X + 4 + i * 1.5, 31.5 + (i % 2) * 1.1, Math.PI - .5 + i * .08, ['wow', 'side', 'wow', 'calm', 'wow'][i]); w.rotation.y = Math.PI; }); walkers.slice(0, 5).forEach(w => w.lookAt(RD_X - 40, w.position.y, 0)); cam(V(RD_X + 5, 4.3, 22 + p * .6), V(RD_X + 6.5, 2.9, 32), 40); sunFollow(V(RD_X, 0, 30)); return {focusY: .45, band: .3, tilt: 3}; },
  barrier_up(t, p){ GE(gateN, gateS, ...gbCars.slice(0, 3)); carsQ(3); for (const g of [gateN, gateS]){ g.userData.arm.rotation.z = -1.35 * Math.min(1, p * 1.8); g.userData.red.visible = false; g.userData.grn.visible = true; } cam(V(RD_X + 15, 4.2, 47 - p), V(RD_X + 1, 2.4, 27), 42); sunFollow(V(RD_X, 0, 30)); return {focusY: .5, band: .3, tilt: 3}; },
  cross_walk(t, p){ GE(gateN, gateS, ...walkers.slice(0, 6), ...gbCars.slice(0, 2)); gates(false); gbCars.slice(0, 2).forEach((c, i) => { c.position.set(RD_X - 3.5, RW_Y, 40 - p * 30 + i * 12); c.rotation.set(0, Math.PI, 0); }); walkers.slice(0, 6).forEach((w, i) => { putG(w, RD_X + 5.6 + (i % 2) * 1.5, 26 - p * 22 - i * 3.2, Math.PI, i % 3 ? 'calm' : 'side'); walkG(w, t, i); }); cam(V(RD_X + 22, 8, 24), V(RD_X + 6, 1.5, 6), 42); sunFollow(V(RD_X, 0, 0)); return {lower: ['WINSTON CHURCHILL AVENUE', 'à pied, sur la piste'], focusY: .5, band: .3, tilt: 3}; },
  // 7 — 2023 : le tunnel
  tunnel_doc(t, p){ return docG(docTun, p); },
  tunnel_cars(t, p){ GE(portal, ...gbCars.slice(2, 6)); PORT(); gbCars.slice(2, 6).forEach((c, i) => { const z = 90 + 34 - (p * 26 + i * 11) % 44; c.position.set(300 - 3.5, z > 90 ? .5 : .5 - (90 - z) * .08, z); c.rotation.set(z > 90 ? 0 : -.08, Math.PI, 0); }); cam(V(310, 9, 140 - p * 3), V(298, 0, 82), 42); sunFollow(V(300, 0, 90)); return {date: '31 mars 2023', focusY: .5, band: .3, tilt: 3}; },
  bike_cross(t, p){ GE(gateN, gateS, bike, cyclist); gates(false); bike.position.set(RD_X + 2.4, RW_Y, 20 - p * 34); bike.rotation.set(0, Math.PI, 0); putG(cyclist, RD_X + 2.4, bike.position.z, Math.PI, 'calm', RW_Y + .6); cam(V(RD_X + 20, 4.6, 6), V(RD_X + 2, 2, 0), 42); sunFollow(V(RD_X, 0, 0)); return {focusY: .5, band: .3, tilt: 3}; },
  bike_face(t, p){ GE(gateS, bike, cyclist); gates(false); bike.position.set(RD_X + 2.4, RW_Y, -2); bike.rotation.set(0, .1, 0); putG(cyclist, RD_X + 2.4, -2, .1, 'side', RW_Y + .6); faceG(cyclist, .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — question
  q_face(t, p){ GE(gateN, walkers[2]); gates(true); putG(walkers[2], RD_X + 6.4, 32, -.1, 'side'); faceG(walkers[2], .35, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_gib(t, p){ GE(gateN, gateS, jet, ...gbCars.slice(0, 5)); gates(true); carsQ(); jet.position.set(-120 + p * 40, RW_Y + 4.3, 0); jet.rotation.set(0, Math.PI / 2, 0); cam(V(260 - p * 14, 120, 300), V(20, 10, -40), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5}; },
  brand_gib(t, p){ GE(gateN, gateS); gates(true); cam(V(-260, 220, 520 + p * 10), V(40, 20, -100), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
