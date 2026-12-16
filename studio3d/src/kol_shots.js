// ===================== Kolmanskop : plans =====================
const KRX = 900, KRZ = 900; KR.position.set(KRX, 0, KRZ);
const KE = (present, ...x) => { klLook(); only(sky, KL, ...x); klNow(present); };
const KRE = (...x) => { klLook(); only(sky, KL, KR, ...x); klNow(true); sunFollow(V(KRX, 0, KRZ)); };
const KDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceK = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putK = (p, x, z, ry, mood = 'calm', y = 0) => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); kMood(p, mood); };
const docK = (d, p) => { KDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkK = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .07; };
const rcam = (x, y, z, tx, ty, tz, fov) => cam(V(KRX + x, y, KRZ + z), V(KRX + tx, ty, KRZ + tz), fov);
const gem = (t) => { klDia.userData.gem.rotation.y = t * 1.6; const s = .8 + .35 * Math.abs(Math.sin(t * 3.1)); klDia.userData.sp.scale.setScalar(s); klDia.userData.sp.lookAt(camera.position); };
const SHOTS = {
  // 1 — accroche
  aerial_kol(t, p){ KE(true); cam(V(110 - p * 16, 62 - p * 4, 120), V(0, 3, -8), 40); sunFollow(V(0, 0, 0)); return {lower: ['KOLMANSKOP', 'Namibie'], focusY: .5, band: .25, tilt: 5}; },
  sand_room(t, p){ KRE(); rcam(.6, 2.9, 7.4 - p * .9, 0, 1.3, -3, 52); return {focusY: .5, band: .3, tilt: 3}; },
  visitor_face(t, p){ KRE(tourists[0]); putK(tourists[0], KRX - 1.4, KRZ + 2.6, .25, 'wow', .3); faceK(tourists[0], .3, 1.5 - p * .15); sunFollow(V(KRX, 0, KRZ)); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — 1908 : le diamant
  map_doc(t, p){ return docK(klMap, p); },
  rail_wide(t, p){ KE(false, lewala, ...rails2); putK(lewala, 8, 62.6, .2); putK(rails2[0], 3, 62.2, .5, 'side'); putK(rails2[1], 13, 62.8, -.4, 'side2'); cam(V(12.5, 3.4, 71 - p * 1.2), V(7.5, 1.9, 61), 42); sunFollow(V(8, 0, 62)); return {date: 'avril 1908', focusY: .5, band: .3, tilt: 3, recon: true}; },
  lewala_face(t, p){ KE(false, lewala, rails2[0]); putK(lewala, 8, 62.6, .15, 'wow'); putK(rails2[0], 3, 61.6, .5, 'side'); faceK(lewala, .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  diamond_close(t, p){ KE(false, klDia, lewala); putK(lewala, 8.6, 62.1, 0, 'wow'); klDia.position.set(8.6, .04, 63.6); cam(V(9.0, .95, 65.6 - p * .25), V(8.6, .15, 63.6), 34); gem(t); sunFollow(V(8.6, 0, 63.6)); return {focusY: .55, band: .25, tilt: 4, recon: true}; },
  // 3 — Stauch, la ruée
  stauch_face(t, p){ KE(false, stauch, klDia); putK(stauch, 10, 63, -.1, 'wow'); klDia.position.set(10 + .1, 1.55, 63 + .75); faceK(stauch, .3, 1.5 - p * .15); gem(t); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  find_doc(t, p){ return docK(docFind, p); },
  rush_dig(t, p){ KE(false, klTents, ...diggers, ...sieves); diggers.forEach((d, i) => { putK(d, -28.5 + i * 2.2, 92 + (i % 2) * 2.2, Math.PI, i % 2 ? 'side' : 'calm', -.5); d.rotation.set(-.35, Math.PI + (i - 2) * .12, 0); sieves[i].position.set(d.position.x, .55 + Math.sin(t * 5 + i) * .05, d.position.z - 1.1); });
    cam(V(-25 + p * 2, 5.5, 75), V(-24, 1, 94), 44); sunFollow(V(-22, 0, 94)); return {lower: ['LA RUÉE', 'vers le diamant'], focusY: .5, band: .3, tilt: 3, recon: true}; },
  // 4 — une ville allemande dans le désert
  town_wide(t, p){ KE(false, ...towns); towns.forEach((w, i) => { putK(w, -30 + i * 6, -3 + (i % 3) * 2.4, i % 2 ? Math.PI / 2 : -Math.PI / 2, 'calm'); walkK(w, t, i); w.position.x += (i % 2 ? 1 : -1) * p * 2; }); cam(V(-52 + p * 3, 4.5, .5), V(-14, 2, 0), 40); sunFollow(V(-10, 0, 0)); return {lower: ['KOLMANSKOP', 'la ville du diamant'], focusY: .5, band: .3, tilt: 3, recon: true}; },
  kasino(t, p){ KE(false, towns[0], towns[1], towns[5], towns[2]); putK(towns[0], 14.4, -4.4, .2, 'side'); putK(towns[1], 15.8, -4.8, -.3, 'calm'); putK(towns[5], 18.2, -4.2, -.2, 'side2'); putK(towns[2], 12.4, -3.4, .4, 'calm'); cam(V(16 + p, 4.4, 13 - p * .8), V(16, 4.4, -8), 46); sunFollow(V(16, 0, -6)); return {lower: ['LE KASINO', 'salle de bal, théâtre, quilles'], focusY: .5, band: .3, tilt: 3, recon: true}; },
  town_doc(t, p){ return docK(docTown, p); },
  nurse_face(t, p){ KE(false, nurse); putK(nurse, 2.6, 7.2, Math.PI + .15, 'calm'); faceK(nurse, -.3, 1.5 - p * .15); return {lower: ['L\'HÔPITAL', 'équipé de rayons X'], focusY: .45, band: .3, tilt: 3, recon: true}; },
  // 5 — l'apogée, la glace
  peak_doc(t, p){ return docK(docPeak, p); },
  ice_deliver(t, p){ KE(false, iceman, iceCart, towns[3]); putK(iceman, -21 - p * 3, -5, -Math.PI / 2, 'calm'); walkK(iceman, t); iceCart.position.set(-16.5, 0, -4.2); iceCart.rotation.set(0, .2, 0); putK(towns[3], -18.6, -2.4, -.6, 'wow'); cam(V(-31, 3.6, 4.5 - p * .6), V(-22, 2, -5), 42); sunFollow(V(-22, 0, -5)); return {date: 'années 1920', focusY: .5, band: .3, tilt: 3, recon: true}; },
  kid_face(t, p){ KE(false, towns[3], iceCart); iceCart.position.set(-16.5, 0, -4.2); iceCart.rotation.set(0, .2, 0); putK(towns[3], -18.6, -2.4, .3, 'wow'); faceK(towns[3], .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  // 6 — 1928, 1956 : la fin
  end_doc(t, p){ return docK(docEnd, p); },
  train_leave(t, p){ KE(false, klTrain, towns[0], towns[4], towns[6]); klTrain.position.set(13 + p * 10, .35, 60); klTrain.rotation.set(0, 0, 0); putK(towns[0], 1, 63.4, .7, 'side'); putK(towns[4], 3, 64, .9, 'side'); putK(towns[6], 2, 64.8, .8, 'side'); cam(V(-6 + p, 5, 84), V(8, 2.2, 62), 42); sunFollow(V(14, 0, 62)); return {date: '1956', focusY: .5, band: .3, tilt: 3, recon: true}; },
  empty_street(t, p){ KE(true); cam(V(-62 + p * 4, 2.8, .5), V(40, 3, -1), 44); sunFollow(V(-30, 0, 0)); return {focusY: .5, band: .3, tilt: 3}; },
  // 7 — aujourd'hui : le sable dans les maisons
  dune_door(t, p){ KE(true); cam(V(-24.4, 2.6, 1 - p * 1.4), V(-26, 1.7, -8.5), 42); sunFollow(V(-26, 0, -8)); return {focusY: .5, band: .3, tilt: 3}; },
  sand_room2(t, p){ KRE(); rcam(-.5, 2.6, 7 - p * .7, 3.6, .3, 1.5, 50); return {focusY: .5, band: .3, tilt: 3}; },
  tourist_walk(t, p){ KE(true, ...tourists); tourists.forEach((w, i) => { putK(w, 10 - p * 4 + i * 1.8, -1 + (i % 2) * 1.6, -Math.PI / 2, i % 2 ? 'side' : 'calm'); walkK(w, t, i); }); cam(V(-6, 3, 7), V(9, 2, 0), 42); sunFollow(V(8, 0, 0)); return {lower: ['AUJOURD\'HUI', 'visite avec permis'], focusY: .5, band: .3, tilt: 3}; },
  // 8 — question
  q_face(t, p){ KE(true, tourists[1]); putK(tourists[1], -24, -3.8, .2, 'side'); faceK(tourists[1], .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_kol(t, p){ KE(true); cam(V(-140 + p * 20, 90, 160), V(0, 0, -10), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5}; },
  brand_kol(t, p){ KE(true); cam(V(200, 160, 380 + p * 10), V(0, 0, -40), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
