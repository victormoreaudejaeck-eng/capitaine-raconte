// ===================== Oïmiakon : plans =====================
const GR = 'rgba(255,190,170,.14)';
const OE = (...x) => { oLook(); only(sky, OG, ...x); };
const ODOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceO = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.2 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putO = (p, x, z, ry, mood = 'calm', frost = false) => { p.position.set(x, 0, z); p.rotation.set(0, ry, 0); oMood(p, mood); p.userData.frost.visible = frost; };
const docO = (d, p) => { ODOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkO = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const deerAt = (d, x, z, ry, t, k, graze = false) => { d.position.set(x, 0, z); d.rotation.set(0, ry, 0); d.userData.head.rotation.z = graze ? -1.0 + Math.sin(t * 2 + k) * .08 : Math.sin(t + k) * .1; d.userData.head.position.y = graze ? 1.6 : 2.2; };
const SHOTS = {
  // 1 — accroche
  aerial_oym(t, p){ OE(); oSmokeAnim(t); cam(V(120 - p * 16, 55 - p * 4, 130), V(0, 3, -5), 40); sunFollow(V(0, 0, 0)); return {lower: ['OÏMIAKON', 'Iakoutie · Russie'], focusY: .5, band: .25, tilt: 5, grade: GR}; },
  lashes_face(t, p){ OE(villager); oSmokeAnim(t); putO(villager, -6, -3, .2, 'wow', true); faceO(villager, .25, 1.75 - p * .12); return {cold: true, breath: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  breath_street(t, p){ OE(villager, ...oVill); oSmokeAnim(t); putO(villager, -10 + p * 3, -2, Math.PI / 2, 'side', true); walkO(villager, t);
    putO(oVill[0], -2 - p * 2, 2.2, -Math.PI / 2, 'calm'); walkO(oVill[0], t, 1); cam(V(-3, 2.6, 6.5), V(-7.5, 1.8, -1.5), 40); sunFollow(V(-6, 0, 0)); return {cold: true, focusY: .5, band: .3, tilt: 3, grade: GR}; },
  // 2 — où ?
  map_doc(t, p){ return docO(oMap, p); },
  village_wide(t, p){ OE(...oVill); oSmokeAnim(t); oVill.forEach((v, i) => { putO(v, -20 + i * 9 + p * 2, (i % 2 ? 2 : -2), Math.PI / 2, 'calm'); walkO(v, t, i); }); cam(V(-58 + p * 4, 20, 27), V(8, 2, -4), 40); sunFollow(V(-20, 0, 0)); return {lower: ['≈ 500 HABITANTS', 'le village habité le plus froid'], focusY: .5, band: .3, tilt: 4, grade: GR}; },
  elder_face(t, p){ OE(elder); oSmokeAnim(t); putO(elder, 14, 5, -.3, 'calm', true); faceO(elder, -.25, 1.75 - p * .12); return {cold: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  // 3 — le record de 1933
  station_wide(t, p){ OE(observer); putO(observer, 1.9, 41.4, Math.PI + .35, 'side'); cam(V(5.5 - p, 3.2, 31), V(-.5, 2, 40), 42); sunFollow(V(0, 0, 40)); return {date: '1933', focusY: .5, band: .3, tilt: 3, recon: true, grade: GR}; },
  thermo_close(t, p){ OE(observer); putO(observer, 1.9, 41.4, Math.PI + .35, 'side'); cam(V(.12, 1.52, 42.7 - p * .12), V(0, 1.5, 40.41), 34); sunFollow(V(0, 0, 40)); return {focusY: .5, band: .25, tilt: 3, recon: true, cold: true, grade: GR}; },
  record_doc(t, p){ return docO(docRec, p); },
  // 4 — l'hiver, les voitures
  winter_doc(t, p){ return docO(docWin, p); },
  car_running(t, p){ OE(oCar); oSmokeAnim(t); oExhaust(t); oCar.position.set(10, 0, 3); oCar.rotation.set(0, 0, 0); oCar.position.y = Math.sin(t * 40) * .01; cam(V(2 - p, 2.4, 7.6), V(9.5, 1.4, 2.6), 42); sunFollow(V(10, 0, 3)); return {lower: ['MOTEUR ALLUMÉ', 'toute la journée'], cold: true, focusY: .5, band: .3, tilt: 3, grade: GR}; },
  driver_face(t, p){ OE(oCar, driver); oExhaust(t); oCar.position.set(10, 0, 3); oCar.rotation.set(0, 0, 0); putO(driver, 7.2, 5.6, .55, 'side', true); faceO(driver, .3, 1.75 - p * .12); return {cold: true, breath: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  // 5 — l'école
  school_ext(t, p){ OE(...okids); oSmokeAnim(t); okids.forEach((k, i) => { putO(k, -3 + i * 1.6, -6.5 - p * 2, Math.PI, 'calm'); walkO(k, t, i); }); cam(V(4, 3.2, 7.6 - p * 1.2), V(0, 4.4, -15), 48); sunFollow(V(0, 0, -12)); return {lower: ['L\'ÉCOLE', 'du village'], focusY: .5, band: .3, tilt: 3, grade: GR}; },
  kids_walk(t, p){ OE(...okids); oSmokeAnim(t); okids.forEach((k, i) => { putO(k, -9 + p * 3 + i * 1.5, -3.6 + (i % 2) * .6, Math.PI / 2, i === 1 ? 'side' : 'calm', true); walkO(k, t, i); }); cam(V(-1, 2.0, 4.6), V(-6.5, 1.3, -3.4), 42); sunFollow(V(-6, 0, -3)); return {cold: true, focusY: .5, band: .3, tilt: 3, grade: GR}; },
  kid_face(t, p){ OE(okids[0]); oSmokeAnim(t); putO(okids[0], -3, -5, .25, 'wow', true); faceO(okids[0], .25, 1.75 - p * .12); return {cold: true, breath: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  school_doc(t, p){ return docO(docSch, p); },
  // 6 — le nom : « l'eau qui ne gèle pas »
  name_doc(t, p){ return docO(docName, p); },
  spring(t, p){ OE(...deers); oSteam(t); deers.forEach((d, i) => deerAt(d, 74 + i * 3.4, -42.5 + (i % 2) * 1.6, -Math.PI / 2 + (i - 1.5) * .3, t, i, true)); cam(V(66 + p * 2, 6, -28), V(80, .6, -47), 42); sunFollow(V(80, 0, -48)); return {lower: ['LA SOURCE', 'qui ne gèle pas'], focusY: .5, band: .3, tilt: 3, recon: true, grade: GR}; },
  reindeer(t, p){ OE(...deers); oSteam(t); deers.forEach((d, i) => deerAt(d, 74 + i * 3.4, -42.5 + (i % 2) * 1.6, -Math.PI / 2 + (i - 1.5) * .3, t, i, i !== 2)); cam(V(84 + p, 2.6, -34.5), V(78.5, 1.6, -42.5), 40); sunFollow(V(79, 0, -42)); return {focusY: .5, band: .3, tilt: 3, recon: true, grade: GR}; },
  herder_face(t, p){ OE(herder, ...deers); oSteam(t); deers.forEach((d, i) => deerAt(d, 74 + i * 3.4, -42.5 + (i % 2) * 1.6, -Math.PI / 2 + (i - 1.5) * .3, t, i, true)); putO(herder, 86, -38, -.5, 'calm', true); faceO(herder, -.25, 1.75 - p * .12); return {cold: true, focusY: .45, band: .3, tilt: 3, recon: true, grade: GR}; },
  // 7 — aujourd'hui : les touristes
  tourist_photo(t, p){ OE(...otour); putO(otour[0], -71, 2.4, -Math.PI / 2 - .1, 'calm'); putO(otour[1], -78.3, 1.0, Math.PI / 2, 'wow', true); putO(otour[2], -78.3, 3.4, Math.PI / 2 - .2, 'wow', true);
    otour[1].position.y = Math.abs(Math.sin(t * 5)) * .08; cam(V(-65.5, 3.1, 9.5 - p), V(-78.5, 2.4, 2.2), 42); sunFollow(V(-78, 0, 2)); return {lower: ['AUJOURD\'HUI', 'des touristes viennent exprès'], cold: true, focusY: .5, band: .3, tilt: 3, grade: GR}; },
  tourist_face(t, p){ OE(otour[1]); putO(otour[1], -78.3, 1.0, Math.PI / 2, 'wow', true); faceO(otour[1], -.25, 1.75 - p * .12); return {cold: true, breath: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  // 8 — question
  q_face(t, p){ OE(okids[1]); oSmokeAnim(t); putO(okids[1], 3, -5.5, -.2, 'side', true); faceO(okids[1], -.25, 1.75 - p * .12); return {cold: true, breath: true, focusY: .45, band: .3, tilt: 3, grade: GR}; },
  vrai_oym(t, p){ OE(); oSmokeAnim(t); cam(V(-140 + p * 20, 80, 150), V(0, 0, -10), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GR}; },
  brand_oym(t, p){ OE(); oSmokeAnim(t); cam(V(200, 150, 360 + p * 10), V(0, 0, -40), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GR}; },
};
