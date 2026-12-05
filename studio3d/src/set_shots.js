// ===================== Setenil : plans =====================
const S0 = (...x) => { sLook(); only(sky, SETG, ...x); };
const SO = (...x) => { sLook(); only(sky, SOMB, ...x); hemi.intensity = 2.6; };
const SF = (...x) => { sLook(); only(sky, ...x); };
const SP = (...x) => { sLook(); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceS = (p, dx, dz, fov = 40) => { const h = p.position; cam(V(h.x + dx * 1.55, h.y + 2.4, h.z + dz * 1.55), V(h.x, h.y + 2.0, h.z), fov); };
const putS = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); oldMood(p, mood); };
const paperS = (m) => { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); };
const walkS = (t, n, z0, x = 1.2) => locS.slice(0, n).forEach((p, i) => putS(p, i % 2 ? x + 1 : x - 1, 0, z0 + ((t * 1.1 + i * 7) % 28) - 14, i % 2 ? Math.PI : 0));
const SHOTS = {
  // 1 — accroche
  aerial_s(t, p){ S0(...locS); walkS(t, 4, 0); cam(V(38 - p * 8, 30 - p * 6, 34 - p * 6), V(-4, 3, 0), 40); sunFollow(V(-4, 0, 0)); return {lower: ['SETENIL', 'de las Bodegas · Andalousie'], focusY: .5, band: .22, tilt: 7}; },
  rock_street(t, p){ S0(...locS); walkS(t, 3, 0); cam(V(2.6, 2.4, 24 - p * 2.5), V(-3, 4.6, -6), 46); sunFollow(V(0, 0, 6)); return {focusY: .5, band: .3, tilt: 4}; },
  face_look(t, p){ S0(locS[1]); putS(locS[1], 2.2, 0, 6, -Math.PI / 2 + .4, 'wow'); locS[1].userData.head.rotation.x = -.2; faceS(locS[1], -2.2 + p * .2, 1.0); sunFollow(V(2, 0, 6)); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_s(t, p){ S0(); cam(V(3.5 - p * .4, 3.6, 10), V(-4.3, 4.6, 3), 42); sunFollow(V(-4, 0, 4)); return {vrai: true, focusY: .45, band: .3, tilt: 3}; },
  // 2 — le lieu
  sign_s(t, p){ S0(signS); signS.position.set(2.8, 0, 30); signS.rotation.set(0, -.35, 0); cam(V(5.4, 3.3, 41 - p * .6), V(2.8, 3.2, 30), 40); sunFollow(V(3, 0, 30)); return {focusY: .45, band: .3, tilt: 3}; },
  river_s(t, p){ S0(); cam(V(15, 3.4, 16 - p * 3), V(-6, 5, -2), 44); sunFollow(V(0, 0, 0)); return {lower: ['LE RÍO TREJO', 'a creusé la roche'], focusY: .5, band: .28, tilt: 5}; },
  map_p(t, p){ SP(mapP); paperS(mapP); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  // 3 — construire dessous
  houses_wide(t, p){ S0(...locS.slice(0, 2)); walkS(t, 2, 4); cam(V(7 - p, 4.2, 16 - p), V(-5, 4.4, 2), 44); sunFollow(V(-4, 0, 4)); return {focusY: .45, band: .3, tilt: 4}; },
  roof_close(t, p){ S0(); cam(V(-.6, 5.0, 5.6 - p * .4), V(-4.4, 6.0, 1.2), 40); sunFollow(V(-4, 0, 2)); return {lower: ['LA ROCHE', 'sert de plafond'], focusY: .45, band: .3, tilt: 2}; },
  face2(t, p){ S0(locS[2]); putS(locS[2], 2.0, 0, 0, -Math.PI / 2 + .5, 'calm'); faceS(locS[2], -2.1, .9 - p * .2); sunFollow(V(2, 0, 0)); return {focusY: .45, band: .3, tilt: 3}; },
  // 4 — les deux rues
  plaque_sol(t, p){ S0(plSol); plSol.position.set(-4.27, 3.0, 9.6); plSol.rotation.set(0, Math.PI / 2, 0); cam(V(1.5, 3.1, 9.6 + .3 - p * .2), V(-4.27, 3.0, 9.6), 40); sunFollow(V(-4, 0, 10)); return {focusY: .45, band: .3, tilt: 2}; },
  sol_street(t, p){ S0(...locS); walkS(t, 5, 8); cam(V(4.2, 3.6, 30 - p * 2), V(-2, 3.4, 4), 42); sunFollow(V(0, 0, 8)); return {lower: ['CUEVAS DEL SOL', 'la rue du soleil'], focusY: .5, band: .28, tilt: 5}; },
  plaque_sombra(t, p){ SO(plSombra); plSombra.position.set(-3.48, 3.2, 301); plSombra.rotation.set(0, Math.PI / 2, 0); cam(V(2.3, 3.3, 301 + .3 - p * .2), V(-3.48, 3.2, 301), 40); sunFollow(V(0, 0, 300)); return {focusY: .45, band: .3, tilt: 2}; },
  sombra_walk(t, p){ SO(...locS.slice(0, 3)); locS.slice(0, 3).forEach((q, i) => putS(q, i % 2 ? .9 : -.9, 0, 300 + 10 - ((t * 1.2 + i * 5) % 16), Math.PI)); cam(V(.4, 3.0, 300 + 17 - p * 2), V(0, 3.4, 300 - 6), 46); sunFollow(V(0, 0, 300)); return {lower: ['CUEVAS DE LA SOMBRA', 'la rue de l\'ombre'], focusY: .5, band: .3, tilt: 3}; },
  // 5 — la forteresse
  tower_s(t, p){ SF(FORT); cam(V(-15 + p * 2, 8, 600 + 21), V(0, 10.5, 600 - 6), 42); sunFollow(V(0, 0, 600)); return {date: 'XIIe SIÈCLE', focusY: .45, band: .3, tilt: 5}; },
  // 6 — 1484
  siege_s(t, p){ SF(SIEGE, ...soldiers); soldiers.forEach((s, i) => putS(s, -5 + (i % 3) * 2.4, 0, 700 + 6 + Math.floor(i / 3) * 2.6 - p * 2.5, Math.PI, 'calm')); cam(V(6, 3.4, 700 + 17 - p), V(0, 3.4, 700 + 2), 44); sunFollow(V(0, 0, 700)); return {date: '1484', focusY: .5, band: .28, tilt: 5}; },
  soldier_face(t, p){ SF(SIEGE, soldiers[1]); putS(soldiers[1], 0, 0, 700 + 4, .3, 'side'); faceS(soldiers[1], .8, 2.2 - p * .2); sunFollow(V(0, 0, 704)); return {focusY: .45, band: .3, tilt: 3}; },
  name_paper(t, p){ SP(nameP); paperS(nameP); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  // 7 — les bodegas
  vines_s(t, p){ SF(VINES, locS[3]); vinesDead(0); putS(locS[3], 1.6, 0, 800 + 3, -.3, 'calm'); cam(V(7 - p, 4.2, 800 + 13), V(0, 1.6, 800 - 2), 42); sunFollow(V(0, 0, 800)); return {date: 'XIXe SIÈCLE', focusY: .5, band: .28, tilt: 5, grade: 'rgba(200,160,90,.18)'}; },
  vines_dead(t, p){ SF(VINES, locS[3]); vinesDead(Math.min(1, p * 1.3)); putS(locS[3], 1.6, 0, 800 + 3, -.3, 'side'); cam(V(5, 3.6, 800 + 11 - p), V(0, 1.4, 800 - 2), 42); sunFollow(V(0, 0, 800)); return {lower: ['LE PHYLLOXÉRA', 'détruit les vignes'], focusY: .5, band: .28, tilt: 4, grade: 'rgba(200,160,90,.18)'}; },
  face_sad(t, p){ SF(VINES, locS[3]); vinesDead(1); putS(locS[3], 0, 0, 800 + 3, 0, 'side2'); faceS(locS[3], .5, 2.2 - p * .2); sunFollow(V(0, 0, 803)); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — aujourd'hui
  cafe_s(t, p){ S0(cafe, locS[0], locS[4]); cafe.position.set(-1.6, 0, 6); putS(locS[0], -.6, 0, 6.2, -Math.PI / 2, 'calm'); putS(locS[4], -2.6, 0, 8.8, Math.PI / 2, 'calm'); cam(V(4.2, 3.2, 15 - p), V(-2.4, 3.4, 6), 42); sunFollow(V(-2, 0, 7)); return {lower: ['AUJOURD\'HUI', 'un café sous la roche'], focusY: .5, band: .3, tilt: 4}; },
  cafe_face(t, p){ S0(cafe, locS[0]); cafe.position.set(-1.6, 0, 6); putS(locS[0], 1.4, 0, 6.2, -Math.PI / 2 + .3, 'calm'); faceS(locS[0], -2.2, .8 - p * .2); sunFollow(V(1, 0, 6)); return {focusY: .45, band: .3, tilt: 3}; },
  // 9 — question
  q_face(t, p){ S0(locS[4]); putS(locS[4], 2.2, 0, 2, -Math.PI / 2 + .3, 'calm'); faceS(locS[4], -2.1 + p * .2, .8); sunFollow(V(2, 0, 2)); return {focusY: .45, band: .3, tilt: 3}; },
  brand_s(t, p){ S0(...locS); walkS(t, 4, 0); cam(V(60 + p * 10, 45, 60), V(-4, 3, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
