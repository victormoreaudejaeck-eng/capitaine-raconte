// ===================== Giethoorn : plans =====================
const GE = (...x) => { ghLook(); only(sky, GH, ...x); };
const PE = (...x) => { ghLook(); only(sky, PEAT, ...x); };
const GDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceG = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function putG(p, x, z, ry, mood, y = 0){ p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) oldMood(p, mood); }
function boatAt(b, x, z, ry = 0, t = 0){ b.position.set(x, Math.sin(t * 2 + x) * .04, z); b.rotation.set(Math.sin(t * 1.5) * .02, ry, 0); }
function rider(p, b, dz = 0, ry = 0, mood){ putG(p, b.position.x, b.position.z + dz, ry, mood, .5 + b.position.y); }
function poleIn(p, t){ p.updateMatrixWorld(true); pole.position.copy(p.localToWorld(V(.45, 1.3, .3))); pole.rotation.set(.35 + Math.sin(t * 2) * .1, p.rotation.y, .15); }
const docG = (d, p) => { GDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const GG = 'rgba(255,210,160,.12)';
const SHOTS = {
  // 1 — accroche
  aerial_gh(t, p){ GE(boats[0], boats[1], villagers[0], villagers[1]); boatAt(boats[0], -1.5, 10 - p * 4, 0, t); boatAt(boats[1], 1.6, -8 + p * 3, Math.PI, t); rider(villagers[0], boats[0], -1.4, 0); rider(villagers[1], boats[1], 1.4, Math.PI); cam(V(40 - p * 8, 30, 56), V(0, 1, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['GIETHOORN', 'Pays-Bas'], focusY: .5, band: .25, tilt: 5, grade: GG}; },
  boat_glide(t, p){ GE(boats[0], villagers[0], pole); boatAt(boats[0], -1, 14 - p * 3, 0, t); rider(villagers[0], boats[0], -1.6, 0, 'calm'); poleIn(villagers[0], t); cam(V(4.6, 2.4, 22), V(-1, 1.4, 12), 40); sunFollow(V(0, 0, 12)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  boater_face(t, p){ GE(boats[0], villagers[0], pole); boatAt(boats[0], -1, 12, 0, t); rider(villagers[0], boats[0], -1.6, .3, 'wow'); poleIn(villagers[0], t); faceG(villagers[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GG}; },
  // 2 — le village
  map_doc(t, p){ return docG(ghMap, p); },
  bridges_wide(t, p){ GE(boats[2], villagers[2]); boatAt(boats[2], 0, 8 - p * 4, Math.PI, t); rider(villagers[2], boats[2], 1.4, Math.PI); cam(V(1.5, 3, 34), V(0, 1.6, -10), 42); sunFollow(V(0, 0, 10)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  gh_doc(t, p){ return docG(docGH, p); },
  // 3 — la légende des cornes
  flood_1170(t, p){ GE(horns); horns.position.set(-1, Math.sin(t * 2) * .05, 12); horns.rotation.y = t * .2; cam(V(3, 2.6, 18 - p), V(-1, .3, 12), 40); sunFollow(V(0, 0, 12)); return {date: '1170', recon: true, focusY: .55, band: .3, tilt: 3, grade: GG}; },
  horns_bank(t, p){ GE(horns); horns.position.set(-5.5, 0, 6); horns.rotation.y = 0; cam(V(-1.2, 2.6, 13.5 - p * .5), V(-4.8, 1.3, 7.2), 44); sunFollow(V(-5, 0, 7)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GG}; },
  elder_gh(t, p){ GE(villagers[3]); putG(villagers[3], -5.8, 8.2, .4, 'side'); faceG(villagers[3], .25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GG}; },
  // 4 — la tourbe
  peat_dig(t, p){ PE(villagers[4], villagers[5], spade); PEAT.userData.water.visible = false; PEAT.userData.pit.visible = true; putG(villagers[4], 300 - 2, -1, .6, 'calm', -.6); putG(villagers[5], 300 + 2.4, 1.2, -.5, 'calm', -.6); villagers[4].updateMatrixWorld(true); spade.position.copy(villagers[4].localToWorld(V(.5, .4 + Math.abs(Math.sin(t * 3)) * .3, .5))); spade.rotation.set(.3, 0, .2); cam(V(304.5, 3.6, 8.5 - p * .5), V(300, .6, 0), 42); sunFollow(V(300, 0, 0)); return {recon: true, focusY: .5, band: .3, tilt: 3, grade: GG}; },
  digger_face(t, p){ PE(villagers[5]); PEAT.userData.water.visible = false; putG(villagers[5], 300 + 1, 4, .2, 'calm'); faceG(villagers[5], -.25, 1.7 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GG}; },
  pit_water(t, p){ PE(); PEAT.userData.pit.visible = p < .5; PEAT.userData.water.visible = p >= .5; cam(V(306, 6, 12 - p), V(300, 0, 0), 42); sunFollow(V(300, 0, 0)); return {stamp: p >= .5 ? 'UN CANAL' : null, focusY: .5, band: .3, tilt: 3, grade: GG}; },
  // 5 — sans voitures
  punt_pole(t, p){ GE(boats[3], villagers[1], pole); boatAt(boats[3], 1.2, 30 - p * 4, Math.PI, t); rider(villagers[1], boats[3], 1.5, Math.PI + .3, 'calm'); poleIn(villagers[1], t); cam(V(-4.6, 2.6, 18), V(1, 1.6, 27), 40); sunFollow(V(0, 0, 27)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  walk_bridge(t, p){ GE(villagers[2], villagers[0]); putG(villagers[2], -3 + p * 4, 28, Math.PI / 2, 'calm', 1.4); putG(villagers[0], 2.6 - p * 3, 28.3, -Math.PI / 2, 'calm', 1.4); villagers[2].position.y += Math.abs(Math.sin(t * 6)) * .05; cam(V(6, 2.8, 36), V(0, 2.2, 28), 40); sunFollow(V(0, 0, 28)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  villager_face(t, p){ GE(villagers[2]); putG(villagers[2], -6, 30, Math.PI / 2 + .3, 'calm'); faceG(villagers[2], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GG}; },
  // 6 — 1958
  film_1958(t, p){ GE(camera58, ...band, ...tubas); camera58.position.set(-5.8, 0, 12); camera58.rotation.set(0, Math.PI / 2 + .5, 0); band.forEach((b, i) => { putG(b, -5.4 + i * 1.3, 4 - i * .4, -.3 + i * .05, 'wow'); b.updateMatrixWorld(true); tubas[i].position.copy(b.localToWorld(V(.55, 1.15, .45))); tubas[i].rotation.set(0, b.rotation.y, Math.sin(t * 3 + i) * .1); }); cam(V(2.5, 3, 16 - p), V(-4.6, 1.8, 6), 42); sunFollow(V(-4, 0, 6)); return {date: '1958', recon: true, focusY: .5, band: .3, tilt: 3, grade: GG}; },
  band_face(t, p){ GE(band[1], tubas[1]); putG(band[1], -4, 4, .2, 'wow'); band[1].updateMatrixWorld(true); tubas[1].position.copy(band[1].localToWorld(V(.55, 1.15, .45))); tubas[1].rotation.set(0, .2, Math.sin(t * 3) * .1); faceG(band[1], .3, 1.8 - p * .12); return {recon: true, focusY: .45, band: .3, tilt: 3, grade: GG}; },
  film_doc(t, p){ return docG(docFilm, p); },
  // 7 — les touristes
  tourists_boats(t, p){ GE(...boats, ...tourGH); boats.forEach((b, i) => boatAt(b, (i % 2 ? 1.6 : -1.6), 20 - i * 7 - p * 3, i % 2 ? Math.PI : 0, t + i)); tourGH.forEach((f, i) => rider(f, boats[i], i % 2 ? 1 : -1, boats[i].rotation.y, 'wow')); cam(V(2.4, 5, 32), V(0, 1, 4), 42); sunFollow(V(0, 0, 4)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  tourist_face(t, p){ GE(boats[1], tourGH[1]); boatAt(boats[1], 1.6, 12, Math.PI, t); rider(tourGH[1], boats[1], 1, Math.PI - .3, 'wow'); faceG(tourGH[1], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GG}; },
  crowd_bridge(t, p){ GE(...tourGH); tourGH.forEach((f, i) => putG(f, -3.6 + i * 2.2, 46 + (i % 2) * .3, 0, 'wow', 1.4)); cam(V(.4, 3.6, 56 - p), V(0, 2.6, 46), 40); sunFollow(V(0, 0, 46)); return {focusY: .5, band: .3, tilt: 3, grade: GG}; },
  // 8 — question
  q_face(t, p){ GE(boats[0], villagers[0], pole); boatAt(boats[0], -1, 12, 0, t); rider(villagers[0], boats[0], -1.6, .3, 'calm'); poleIn(villagers[0], t); faceG(villagers[0], -.25, 1.6 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GG}; },
  vrai_gh(t, p){ GE(...boats.slice(0, 3)); boats.slice(0, 3).forEach((b, i) => boatAt(b, (i % 2 ? 1.6 : -1.6), 10 - i * 14, i % 2 ? Math.PI : 0, t)); cam(V(60 - p * 15, 42, 100), V(0, 2, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GG}; },
  brand_gh(t, p){ GE(); cam(V(120, 90, 220 + p * 10), V(0, 0, -20), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GG}; },
};
