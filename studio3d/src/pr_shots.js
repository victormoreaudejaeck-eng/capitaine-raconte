// ===================== Point Roberts : plans =====================
function prLook(){ look('day'); setSky('pr', 42, 200, 2.0, 1.2, .003); renderer.toneMappingExposure = .56; sunLight.intensity = 2.8; sunLight.color.set(0xfff0d8); hemi.intensity = 1.5; hemi.color.set(0xeaf0ff); hemi.groundColor.set(0x6a8a4a); scene.fog = new THREE.Fog(0xd8e4ee, 420, 1600); bloom.strength = .1; scene.environment = null; }
const PL = (...x) => { prLook(); only(sky, ...x); };
const PFIG = (...x) => { look('pocket'); only(...x); scene.fog = null; scene.background = new THREE.Color(0x6a5e50); hemi.intensity = 2.4; hemi.color.set(0xfff0d8); };
const PDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceP = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 1.55 * s, h.y + 2.4 * s, h.z + dz * 1.55 * s), V(h.x, h.y + 2.0 * s, h.z), fov); };
const putP = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); prMood(p, mood); };
const bob = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
function gate(open){ prBooth.userData.arm.rotation.z = open; }
const SHOTS = {
  // 1 — accroche
  aerial_pr(t, p){ PL(PRG); cam(V(70 - p * 10, 130 - p * 20, 140 - p * 15), V(0, 0, 8), 40); sunFollow(V(0, 0, 0)); return {lower: ['POINT ROBERTS', 'État de Washington · États-Unis'], focusY: .5, band: .22, tilt: 7}; },
  town_pr(t, p){ PL(PRG, ...prLocals); prLocals.forEach((l, i) => { putP(l, -9.5 + i * 1.4, 0, 33 + ((t * 1.1 + i * 5) % 12), 0, 'calm'); bob(l, t, i); }); cam(V(-12 + p, 4.2, 54 - p * 2), V(-8, 2.2, 32), 42); sunFollow(V(-8, 0, 32)); return {focusY: .5, band: .3, tilt: 4}; },
  map_pr(t, p){ PDOC(prMap); prMap.position.set(0, 0, 0); prMap.rotation.set(0, 0, 0); cam(V(0, -.05, 3.2 - p * .25), V(0, -.05, 0), 40); return {recon: true, tilt: 0}; },
  // 2 — le traité
  treaty_pr(t, p){ PDOC(prTreaty); prTreaty.position.set(0, 0, 0); prTreaty.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; },
  border_line(t, p){ PL(PRG); cam(V(20 - p * 4, 10, 22 - p * 3), V(2, 1, 0), 42); sunFollow(V(0, 0, 0)); return {lower: ['LE 49e PARALLÈLE', 'Canada au nord · États-Unis au sud'], focusY: .5, band: .3, tilt: 5}; },
  flags_pr(t, p){ PL(PRG); cam(V(3.2 - p * .3, 5.2, 15), V(3.7, 5.6, 0), 40); sunFollow(V(0, 0, 0)); return {focusY: .4, band: .3, tilt: 3}; },
  // 3 — les habitants
  local_face(t, p){ PL(PRG, prLocals[0]); putP(prLocals[0], -4, 0, 30, .4, 'calm'); faceP(prLocals[0], .6, 1.4 - p * .15); sunFollow(V(-4, 0, 30)); return {lower: ['≈ 1 200 HABITANTS', 'recensement de 2020'], focusY: .45, band: .3, tilt: 3}; },
  sea_pr(t, p){ PL(PRG, prLocals[1], prLocals[2]); putP(prLocals[1], -1, 0, 74, .3, 'calm'); putP(prLocals[2], 1.2, 0, 75, -.2, 'side'); cam(V(3 - p, 3.0, 84), V(0, 1.8, 70), 42); sunFollow(V(0, 0, 70)); return {focusY: .5, band: .3, tilt: 4}; },
  // 4 — le bus scolaire
  bus_booth(t, p){ PL(prBooth, prBus, prOfficer); prBooth.userData.closed.visible = false; gate(1.2); prBus.position.set(2, 0, -16 + p * 12); prBus.rotation.y = 0; putP(prOfficer, -4.2, 0, 2.8, Math.PI / 2, 'calm'); cam(V(15, 6.5, 20 - p), V(0, 2.6, -3), 42); sunFollow(V(0, 0, 0)); return {lower: ['LE BUS DE L\'ÉCOLE', 'direction Blaine, par le Canada'], focusY: .5, band: .3, tilt: 4}; },
  kid_face(t, p){ PL(prBooth, prBus, prKids[0]); prBooth.userData.closed.visible = false; gate(1.2); prBus.position.set(5.5, 0, -8); prBus.rotation.y = 0; putP(prKids[0], 2.6, 0, -2, -.3, 'calm'); faceP(prKids[0], .5, 1.5 - p * .15); sunFollow(V(2, 0, -2)); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_pr(t, p){ PL(prBooth, prBus, prOfficer, ...prKids); prBooth.userData.closed.visible = false; gate(1.2); prBus.position.set(2, 0, -2); prBus.rotation.y = 0; prKids.forEach((k, i) => { putP(k, -1.2 + (i % 2) * .7, 0, 4 + i * .9, Math.PI / 2, 'calm'); bob(k, t, i); }); putP(prOfficer, -3.2, 0, 3.4, -Math.PI / 2 + .4, 'calm'); cam(V(-12 + p, 5.5, 18), V(0, 2.2, 1), 42); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 4}; },
  officer_face(t, p){ PL(prBooth, prOfficer); prBooth.userData.closed.visible = false; gate(1.2); putP(prOfficer, -3.6, 0, 3.4, .5, 'side'); faceP(prOfficer, .7, 1.3 - p * .15); sunFollow(V(-3, 0, 3)); return {lower: ['4 CONTRÔLES', 'par jour d\'école'], focusY: .45, band: .3, tilt: 3}; },
  // 5 — les Canadiens
  gas_wide(t, p){ PL(prGas, ...prCars.slice(0, 3), prCanadian); prCars.slice(0, 3).forEach((c, i) => { c.position.set(-4.6 + i * 4.6, 0, 1.5 + (i % 2) * .4); c.rotation.y = .05 * (i - 1); }); prCars[2].position.set(10, 0, 10 - p * 6); putP(prCanadian, -1.6, 0, 3.2, .5, 'calm'); cam(V(9, 6.5, 24 - p), V(0, 2.2, 1), 42); sunFollow(V(0, 0, 0)); return {lower: ['LES CANADIENS', 'viennent faire le plein'], focusY: .5, band: .3, tilt: 4}; },
  price_close(t, p){ PL(prGas, prCanadian); putP(prCanadian, 6.4, 0, 5.2, -.6, 'wow'); cam(V(8.2, 4.6, 11 - p * .4), V(7.9, 4.4, 3), 40); sunFollow(V(8, 0, 3)); return {focusY: .45, band: .3, tilt: 3}; },
  parcel_in(t, p){ PFIG(prParcel, prClerk, prCanadian, prBox); putP(prClerk, 0, 0, -1.2, 0, 'calm'); putP(prCanadian, .4, 0, 1.6, Math.PI, 'wow'); prBox.position.set(1.6, 1.85, lerp(-.3, .2, p)); prBox.rotation.set(0, 0, 0); cam(V(3.8, 3.4, 4.8 - p * .3), V(0, 1.9, 0), 40); return {lower: ['ET LEURS COLIS', 'commandés aux États-Unis'], focusY: .45, band: .3, tilt: 3}; },
  clerk_face(t, p){ PFIG(prParcel, prClerk, prBox); putP(prClerk, 0, 0, -1.2, 0, 'calm'); prBox.position.set(-1.3, 1.85, -.1); prBox.rotation.set(0, .3, 0); faceP(prClerk, .3, 2.0 - p * .2); return {focusY: .45, band: .3, tilt: 3}; },
  // 6 — 2020
  booth_closed(t, p){ PL(prBooth, prOfficer); renderer.toneMappingExposure = .6; prBooth.userData.closed.visible = true; gate(0); putP(prOfficer, -3, 0, 3.6, .2, 'side'); cam(V(1.5, 4.2, 15 - p), V(0, 2.6, 1), 42); sunFollow(V(0, 0, 0)); return {grade: 'rgba(120,130,150,.25)', lower: ['MARS 2020', 'la frontière ferme'], focusY: .5, band: .3, tilt: 4}; },
  empty_gas(t, p){ PL(prGas, prLocals[1]); renderer.toneMappingExposure = .6; putP(prLocals[1], -2.5 + p * 3, 0, 9, Math.PI / 2, 'side'); bob(prLocals[1], t); cam(V(4, 7, 26 - p * 2), V(0, 2, 0), 42); sunFollow(V(0, 0, 0)); return {grade: 'rgba(120,130,150,.25)', focusY: .5, band: .3, tilt: 4}; },
  local_sad(t, p){ PL(prGas, prLocals[2]); renderer.toneMappingExposure = .62; putP(prLocals[2], 0, 0, 6, .3, 'side2'); faceP(prLocals[2], -.6, 1.4 - p * .15); sunFollow(V(0, 0, 6)); return {grade: 'rgba(120,130,150,.2)', lower: ['PRESQUE PLUS DE CLIENTS', 'pendant plus d\'un an et demi'], focusY: .45, band: .3, tilt: 3}; },
  // 7 — réouverture
  booth_open(t, p){ PL(prBooth, prOfficer, ...prCars.slice(0, 3)); prBooth.userData.closed.visible = false; gate(Math.min(1.2, p * 2.4)); putP(prOfficer, -3.6, 0, 3.4, .4, 'wow'); prCars.slice(0, 3).forEach((c, i) => { c.position.set(2, 0, -10 - i * 6 + p * 8); c.rotation.y = 0; }); cam(V(12, 5.5, 16 - p), V(0, 2.2, -2), 42); sunFollow(V(0, 0, 0)); return {lower: ['NOVEMBRE 2021', 'les Canadiens reviennent'], focusY: .5, band: .3, tilt: 4}; },
  cars_return(t, p){ PL(prGas, ...prCars, prCanadian); prCars.forEach((c, i) => { c.position.set(-4.6 + (i % 3) * 4.6, 0, 1.5 + Math.floor(i / 3) * 6); c.rotation.y = 0; }); putP(prCanadian, 1.6, 0, 4.6, -.3, 'wow'); cam(V(-6, 8, 26 - p * 2), V(0, 2, 2), 42); sunFollow(V(0, 0, 0)); return {focusY: .5, band: .3, tilt: 4}; },
  closed_sign(t, p){ PL(prBooth); renderer.toneMappingExposure = .6; prBooth.userData.closed.visible = true; gate(0); cam(V(.4, 2.8, 16 - p * .6), V(0, 2.5, 2.4), 40); sunFollow(V(0, 0, 0)); return {grade: 'rgba(120,130,150,.25)', focusY: .45, band: .3, tilt: 3}; },
  officer_wave(t, p){ PL(prBooth, prOfficer, prCars[0]); prBooth.userData.closed.visible = false; gate(1.2); prCars[0].position.set(2, 0, -2 + p * 4); prCars[0].rotation.y = 0; putP(prOfficer, -3.4, 0, 3.6, .5, 'wow'); prOfficer.rotation.z = Math.sin(t * 6) * .05; faceP(prOfficer, .8, 1.6 - p * .15); sunFollow(V(-3, 0, 3)); return {focusY: .45, band: .3, tilt: 3}; },
  // 8 — question
  q_kid(t, p){ PL(prBooth, prBus, prKids[1]); prBooth.userData.closed.visible = false; gate(1.2); prBus.position.set(-4, 0, -6); prBus.rotation.y = .3; putP(prKids[1], 0, 0, 2, -.2, 'calm'); faceP(prKids[1], -.5, 1.5 - p * .15); sunFollow(V(0, 0, 2)); return {focusY: .45, band: .3, tilt: 3}; },
  brand_pr(t, p){ PL(PRG); cam(V(-60, 150, 150 + p * 10), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
