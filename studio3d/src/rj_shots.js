// ===================== Rjukan : plans =====================
const RE = (...x) => { rjLook(); only(sky, RG, ...rHouses, square, ...x); };
const RDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceR = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 2.5 * s, h.y + 2.45 * s, h.z + dz * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putR = (p, x, z, ry, mood = 'calm', y = 0) => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); rMood(p, mood); };
const bobR = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const docR = (d, p) => { RDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const MIR = () => { mirrors.position.set(-36, 36, 2); mirrors.rotation.set(0, Math.PI / 2, 0); };
const CAB = () => { cable.position.set(14, 0, -70); cable.rotation.set(0, 0, 0); };
const beamOn = () => { rjBeam.visible = true; rjBeamBetween(V(-33, 40.4, 2), V(0, 0, 0)); };
const crowd = (t, k = 0, moods) => locals.forEach((f, i) => { const a = i / locals.length * Math.PI * 2; putR(f, Math.cos(a) * (2.6 + (i % 2)), Math.sin(a) * (2.2 + (i % 2)), -a - Math.PI / 2, moods ? moods[i % moods.length] : 'calm'); if (k) bobR(f, t, i); });
const SHOTS = {
  // 1 — accroche
  valley_aerial(t, p){ RE(); cam(V(40 - p * 10, 55 - p * 6, 140), V(0, 8, -10), 40); sunFollow(V(0, 0, 0)); return {lower: ['RJUKAN', 'Telemark, Norvège'], focusY: .55, band: .25, tilt: 5}; },
  shade_square(t, p){ RE(...locals); crowd(t, 0, ['side', 'calm', 'side2']); cam(V(6, 9 - p, 22 - p), V(0, 1.5, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3}; },
  look_up_face(t, p){ RE(locals[0]); putR(locals[0], 2, 4, 0, 'side2'); locals[0].rotation.x = -.15; faceR(locals[0], .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — la vallée
  map_doc(t, p){ return docR(rMap, p); },
  valley_side(t, p){ RE(); cam(V(-6, 6 + p * 4, 60), V(10, 22 + p * 14, -20), 42); sunFollow(V(0, 0, 0)); return {lower: ['LA VALLÉE', 'les montagnes cachent le soleil'], focusY: .5, band: .3, tilt: 4}; },
  peaks_lit(t, p){ RE(); cam(V(-20, 30, 80), V(66, 70 + p * 6, -40), 40); sunFollow(V(0, 0, 0)); return {focusY: .45, band: .35, tilt: 3}; },
  cal_doc(t, p){ return docR(docCal, p); },
  // 3 — 1913 : le rêve d'un miroir
  eyde_1913(t, p){ RE(eyde, desk); desk.position.set(0, 0, 30); putR(eyde, 0, 28.8, 0, 'calm'); cam(V(3.5, 4.6, 36 - p), V(0, 1.8, 29.6), 40); sunFollow(V(0, 0, 30)); return {date: '1913', focusY: .55, band: .3, tilt: 3, recon: true}; },
  eyde_face(t, p){ RE(eyde, desk); desk.position.set(0, 0, 30); putR(eyde, 0, 28.8, .2, 'side'); faceR(eyde, .4, 1.75 - p * .12); return {lower: ['SAM EYDE', 'industriel, fondateur de la ville'], focusY: .45, band: .3, tilt: 3, recon: true}; },
  sketch_close(t, p){ RE(desk); desk.position.set(0, 0, 30); cam(V(.2, 3.4 - p * .3, 31.4), V(0, 1.45, 30.1), 40); sunFollow(V(0, 0, 30)); return {focusY: .5, band: .3, tilt: 2, recon: true}; },
  // 4 — 1928 : le téléphérique
  cable_wide(t, p){ RE(cable); CAB(); gondolaAt(.2 + p * .25); cam(V(-30, 22, 40), V(30, 26, -70), 42); sunFollow(V(20, 0, -60)); return {date: '1928', focusY: .5, band: .3, tilt: 4, recon: true}; },
  gondola_close(t, p){ RE(cable, workers[0], workers[1]); CAB(); gondolaAt(.5); const g = V(14, 0, -70).add(gondola.position); putR(workers[0], g.x - .6, g.z + .3, 0, 'side', g.y - 3.4); putR(workers[1], g.x + .6, g.z + .3, 0, 'wow', g.y - 3.4); workers.slice(0, 2).forEach(w => w.scale.setScalar(.62)); cam(V(g.x + 1.5 - p, g.y - 1.2, g.z + 9), V(g.x, g.y - 2.0, g.z), 40); sunFollow(V(g.x, 0, g.z)); return {focusY: .5, band: .3, tilt: 2, recon: true}; },
  workers_sun(t, p){ RE(cable, ...workers); CAB(); workers.forEach((w, i) => { w.scale.setScalar(1); putR(w, 14 + 68 + (i - 1) * 1.6, -70 + 4, -.3 + i * .3, 'calm', 59.6); }); cam(V(14 + 68 + 1, 63.2, -70 + 12 - p), V(14 + 68, 61.4, -70 + 4), 42); sunFollow(V(82, 0, -66)); return {lower: ['NORSK HYDRO', 'monter chercher le soleil'], focusY: .5, band: .3, tilt: 3, recon: true}; },
  worker_face(t, p){ RE(cable, workers[2]); CAB(); workers[2].scale.setScalar(1); putR(workers[2], 82, -66, 0, 'wow', 59.6); faceR(workers[2], -.3, 1.4 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true}; },
  // 5 — 2005 : l'artiste
  artist_wide(t, p){ RE(artist, ...locals.slice(0, 2)); putR(artist, 0, 2, .3, 'calm'); putR(locals[0], -2.4, 3.4, .8, 'side'); putR(locals[1], 2.4, 3.6, -.7, 'side2'); cam(V(-2, 4.2, 13 - p), V(0, 1.8, 2.5), 42); sunFollow(V(0, 0, 2)); return {date: '2005', focusY: .55, band: .3, tilt: 3}; },
  artist_face(t, p){ RE(artist); putR(artist, 0, 2, 0, 'side'); artist.rotation.x = -.12; faceR(artist, -.35, 1.4 - p * .12); return {lower: ['MARTIN ANDERSEN', 'artiste, habitant de Rjukan'], focusY: .45, band: .3, tilt: 3}; },
  // 6 — 2013 : les miroirs
  mirror_wide(t, p){ RE(mirrors); MIR(); mirrorTrack(t); cam(V(-6, 30 + p * 2, 26), V(-34, 39, 2), 42); sunFollow(V(-30, 0, 0)); return {date: '2013', focusY: .5, band: .3, tilt: 3}; },
  mirror_close(t, p){ RE(mirrors); MIR(); mirrorTrack(t); cam(V(-24 - p, 41.5, 9), V(-35, 40.5, 2), 40); sunFollow(V(-34, 0, 2)); return {focusY: .45, band: .3, tilt: 2}; },
  mirror_doc(t, p){ return docR(docMir, p); },
  beam_wide(t, p){ RE(mirrors, ...locals); MIR(); mirrorTrack(t); beamOn(); patchOn(Math.min(1, p * 2)); crowd(t, 0); cam(V(22, 22, 48), V(-12, 16, 0), 42); sunFollow(V(0, 0, 0)); return {lower: ['FIN OCTOBRE 2013', 'la lumière arrive sur la place'], focusY: .5, band: .35, tilt: 3}; },
  // 7 — la tache de soleil
  patch_square(t, p){ RE(...locals); patchOn(1); crowd(t, 1, ['wow', 'calm', 'side']); cam(V(4, 8 - p, 17 - p), V(0, 1.2, 0), 42); sunFollow(V(0, 0, 0)); return {focusY: .55, band: .3, tilt: 3}; },
  patch_face(t, p){ RE(locals[1]); patchOn(1); putR(locals[1], 1.5, 1.5, 0, 'calm'); faceR(locals[1], .35, 1.4 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  kid_face(t, p){ RE(locals[4]); patchOn(1); putR(locals[4], -1, 2, 0, 'wow'); bobR(locals[4], t); faceR(locals[4], -.3, 1.5 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_rj(t, p){ RE(mirrors); MIR(); mirrorTrack(t); beamOn(); patchOn(1); cam(V(30 - p * 6, 34, 70), V(-8, 12, 0), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .45, band: .3, tilt: 5}; },
  // 8 — question
  q_face(t, p){ RE(locals[3]); patchOn(1); putR(locals[3], 2, 1, 0, 'side'); faceR(locals[3], .4, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  brand_rj(t, p){ RE(mirrors); MIR(); beamOn(); patchOn(1); cam(V(-60, 90, 200 + p * 10), V(0, 10, -10), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
