// ===================== Kennesaw : plans =====================
const K0 = (...x) => { kLook(); only(sky, KG, ...x); };
const KP = (...x) => { kLook(); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const KI = (...x) => { kLook(); only(...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.2; };
const faceK = (p, dx, dz, fov = 40) => { const h = p.position; cam(V(h.x + dx * 1.55, h.y + 2.4, h.z + dz * 1.55), V(h.x, h.y + 2.0, h.z), fov); };
const putK = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); oldMood(p, mood); };
const paper = (m) => { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); };
const walkK = (t, n, z0) => locK.slice(0, n).forEach((p, i) => putK(p, i % 2 ? 6.2 : -6.2, 0, z0 + ((t * 1.2 + i * 6) % 24) - 12, i % 2 ? Math.PI : 0));
const SPOT = V(-9.4, .5, -12); // porche de la maison n°3 (côté gauche)
const SHOTS = {
  // 1 — accroche
  aerial_k(t, p){ K0(...locK); walkK(t, 4, -10); cam(V(60 - p * 12, 50 - p * 10, 60 - p * 8), V(0, 3, -10), 40); sunFollow(V(0, 0, 0)); return {lower: ['KENNESAW', 'Géorgie · États-Unis'], focusY: .52, band: .2, tilt: 8}; },
  porch_face(t, p){ K0(locK[4]); putK(locK[4], SPOT.x, SPOT.y, SPOT.z, Math.PI / 2, 'calm'); faceK(locK[4], 2.3 - p * .2, .4); sunFollow(SPOT); return {focusY: .45, band: .3, tilt: 3}; },
  rifle_wall(t, p){ KI(living); cam(V(.8, 3.0, 700 + 6.4 - p * .6), V(0, 2.7, 700 - 2.9), 40); return {recon: true, tilt: 0}; },
  vrai_k(t, p){ KI(living); cam(V(-.4, 3.2, 700 + 4.2 - p * .3), V(.2, 3.1, 700 - 2.8), 40); return {vrai: true, tilt: 0}; },
  // 2 — la ville
  sign_k(t, p){ K0(signK); signK.position.set(-6.0, 0, 30); signK.rotation.set(0, .3, 0); cam(V(-2.4, 3.3, 41.5 - p * .6), V(-6.0, 3.2, 30), 40); sunFollow(V(-6, 0, 30)); return {focusY: .45, band: .3, tilt: 3}; },
  street_k(t, p){ K0(...locK); walkK(t, 5, -4); cam(V(4.5, 6, 16 - p * 2), V(0, 1.2, -6), 42); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .22, tilt: 6}; },
  // 3 — Morton Grove
  sign_mg(t, p){ K0(signMG); signMG.position.set(-6.0, 0, 30); signMG.rotation.set(0, .3, 0); scene.fog = new THREE.Fog(0xc8d0d8, 60, 400); cam(V(-2.4, 3.3, 41.5 - p * .6), V(-6.0, 3.2, 30), 40); sunFollow(V(-6, 0, 30)); return {date: '1981', focusY: .45, band: .3, tilt: 3, grade: 'rgba(150,170,200,.25)'}; },
  mg_paper(t, p){ KP(mgPaper); paper(mgPaper); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  mg_face(t, p){ K0(locK[1]); putK(locK[1], 0, 0, 0, 0, 'side'); faceK(locK[1], -.4, 2.3 - p * .2); sunFollow(V(0, 0, 0)); return {lower: ['ILLINOIS', 'armes de poing interdites'], focusY: .45, band: .3, tilt: 3, grade: 'rgba(150,170,200,.25)'}; },
  // 4 — le vote de 1982
  hall_ext(t, p){ K0(hall); hall.position.set(-20, 0, 0); hall.rotation.set(0, Math.PI / 2, 0); cam(V(2 + p, 4, 12 - p * 2), V(-20, 4, 0), 42); sunFollow(V(-20, 0, 0)); return {date: 'MARS 1982', focusY: .5, band: .25, tilt: 5}; },
  council_wide(t, p){ KI(council, ...councilors); councilors.forEach((c, i) => { putK(c, -3.2 + i * 1.6, 0, 600 - 2.6, 0, 'calm'); }); cam(V(1.2, 3.6, 600 + 7.5 - p * .6), V(0, 2.0, 600 - 2.2), 42); return {lower: ['CONSEIL MUNICIPAL', 'Kennesaw, 1982'], tilt: 0}; },
  council_face(t, p){ KI(council, councilors[2]); putK(councilors[2], 0, 0, 600 - 2.6, 0, 'calm'); faceK(councilors[2], .4, 2.4 - p * .2); return {tilt: 0}; },
  gavel_close(t, p){ KI(council); const g = council.userData.gavel; g.rotation.x = p < .5 ? -.6 + p * 1.2 : 0; g.position.y = 1.45 + (p < .5 ? (.5 - p) * .6 : 0); cam(V(1.6, 2.4, 600 + .6 - p * .2), V(.6, 1.4, 600 - 1.3), 40); return {tilt: 0}; },
  ord_paper(t, p){ KP(ordPaper); paper(ordPaper); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  // 5 — exceptions
  ex_paper(t, p){ KP(exPaper); paper(exPaper); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  porch_face2(t, p){ K0(locK[0], locK[3]); putK(locK[0], SPOT.x, SPOT.y, SPOT.z - .65, Math.PI / 2 - .3, 'side'); putK(locK[3], SPOT.x, SPOT.y, SPOT.z + .65, Math.PI / 2 + .3, 'side2'); cam(V(SPOT.x + 7.2 - p * .3, SPOT.y + 2.6, SPOT.z), V(SPOT.x, SPOT.y + 1.7, SPOT.z), 40); sunFollow(SPOT); return {focusY: .45, band: .3, tilt: 3}; },
  // 6 — personne ne vérifie
  cop_car(t, p){ K0(police); police.position.set(2.4, 0, -20 + p * 14); police.rotation.set(0, 0, 0); cam(V(5.2, 3.2, 3), V(2.4, 1, -16 + p * 12), 42); sunFollow(V(0, 0, -10)); return {focusY: .55, band: .25, tilt: 5}; },
  cop_walk(t, p){ K0(cop, locK[4]); putK(cop, -6.2, 0, -16 + p * 8, 0, 'calm'); putK(locK[4], SPOT.x, SPOT.y, SPOT.z, Math.PI / 2, 'side'); cam(V(-1.5, 3.2, -4 + p * 3), V(-7.5, 1.8, -12), 42); sunFollow(V(-7, 0, -12)); return {focusY: .5, band: .3, tilt: 4}; },
  cop_face(t, p){ K0(cop); putK(cop, 0, 0, 0, 0, 'side2'); faceK(cop, .5, 2.4 - p * .2); sunFollow(V(0, 0, 0)); return {lower: ['AUCUNE FOUILLE', 'aucune poursuite'], focusY: .45, band: .3, tilt: 3}; },
  // 7 — les chiffres
  chart_k(t, p){ KP(chartK); paper(chartK); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  doubt_face(t, p){ K0(locK[2]); putK(locK[2], 0, 0, 0, .2, 'side'); faceK(locK[2], .6, 2.3 - p * .2); sunFollow(V(0, 0, 0)); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — Nelson
  sign_n(t, p){ K0(signN); signN.position.set(-6.0, 0, 30); signN.rotation.set(0, .3, 0); cam(V(-2.4, 3.3, 41.5 - p * .6), V(-6.0, 3.2, 30), 40); sunFollow(V(-6, 0, 30)); return {date: '2013', focusY: .45, band: .3, tilt: 3}; },
  nel_paper(t, p){ KP(nelPaper); paper(nelPaper); cam(V(0, 0, 3 - p * .25), V(0, 0, 0), 40); return {recon: true, tilt: 0}; },
  // 9 — aujourd'hui
  sign_k2(t, p){ K0(signK2); signK2.position.set(-6.0, 0, 30); signK2.rotation.set(0, .3, 0); cam(V(-2.4, 3.3, 41.5 - p * .6), V(-6.0, 3.2, 30), 40); sunFollow(V(-6, 0, 30)); return {lower: ['AUJOURD\'HUI', 'la loi est toujours là'], focusY: .45, band: .3, tilt: 3}; },
  street_now(t, p){ K0(...locK, police); walkK(t, 5, -6); police.position.set(-2.4, 0, 10 - p * 10); police.rotation.set(0, Math.PI, 0); cam(V(-5, 6, 22 - p * 2), V(0, 1.6, -6), 42); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .22, tilt: 6}; },
  // 10 — question
  q_face(t, p){ K0(locK[4]); putK(locK[4], SPOT.x, SPOT.y, SPOT.z, Math.PI / 2, 'calm'); faceK(locK[4], 2.1 - p * .2, -.4); sunFollow(SPOT); return {focusY: .45, band: .3, tilt: 3}; },
  brand_k(t, p){ K0(...locK); walkK(t, 4, -6); cam(V(80 + p * 10, 55, 80), V(0, 3, -10), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
