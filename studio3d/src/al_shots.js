// ===================== Alert : plans =====================
const AE = (...x) => { alLook(); only(sky, AG, ...x); };
const ADOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceA = (p, dx, dz, fov = 40) => { const s = p.scale.x, h = p.position; cam(V(h.x + dx * 2.5 * s, h.y + 2.45 * s, h.z + dz * 2.5 * s), V(h.x, h.y + 2.05 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putA = (p, x, z, ry, mood = 'calm', y = 0) => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); rMood(p, mood); };
const docA = (d, p) => { ADOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const ST = () => { station.position.set(0, 0, 0); signpost.position.set(4, 0, 34); signpost.rotation.set(0, -.25, 0); };
const SHIP = () => { ship.position.set(60, 0, -150); ship.rotation.set(0, .6, 0); };
const WX = () => { wx.position.set(-60, 0, 70); wx.rotation.set(0, .3, 0); };
const RUN = () => { strip.position.set(-80, .04, 0); };
const SUN = () => { sunDisc.position.set(-40, 26, -420); sunDisc.lookAt(0, 5, 60); };
const walkA = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .07; };
const SHOTS = {
  // 1 — accroche
  aerial_al(t, p){ AE(station, signpost); ST(); cam(V(70 - p * 12, 46 - p * 4, 120), V(4, 4, 0), 40); sunFollow(V(0, 0, 0)); return {lower: ['ALERT', 'Nunavut, Canada'], focusY: .55, band: .25, tilt: 5}; },
  crew_walk(t, p){ AE(station, ...crew.slice(0, 3)); ST(); crew.slice(0, 3).forEach((c, i) => { putA(c, -3 + i * 2.4, 40 - p * 2.5 + (i % 2), Math.PI, i === 1 ? 'side' : 'calm'); walkA(c, t, i); }); cam(V(2, 4.2, 26 + p), V(0, 1.8, 39), 42); sunFollow(V(0, 0, 38)); return {focusY: .55, band: .3, tilt: 3}; },
  crew_face(t, p){ AE(station, crew[0]); ST(); putA(crew[0], 0, 40, 0, 'side2'); faceA(crew[0], .3, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  // 2 — à 817 km du pôle Nord
  map_doc(t, p){ return docA(alMap, p); },
  sign_wide(t, p){ AE(station, signpost, crew[1], crew[2]); ST(); putA(crew[1], 1.4, 35.6, 0, 'calm'); putA(crew[2], 6.6, 35.2, -.2, 'wow'); cam(V(5 - p, 4.2, 47 - p), V(4, 3, 34), 42); sunFollow(V(4, 0, 34)); return {focusY: .5, band: .3, tilt: 3}; },
  sign_close(t, p){ AE(signpost); ST(); cam(V(5.8 - p * .6, 3.9, 39.2), V(4.9, 3.9, 34), 40); sunFollow(V(4, 0, 34)); return {focusY: .45, band: .35, tilt: 2}; },
  // 3 — le HMS Alert (1875-1876)
  ship_wide(t, p){ AE(ship); SHIP(); cam(V(30 - p * 6, 14, -110), V(60, 6, -150), 42); sunFollow(V(60, 0, -150)); return {date: '1875', focusY: .5, band: .3, tilt: 4, recon: true}; },
  sailor_face(t, p){ AE(ship, sailors[0], sailors[1]); SHIP(); putA(sailors[0], 50, -136, -.4, 'side'); putA(sailors[1], 48.4, -137.2, .2, 'calm'); faceA(sailors[0], -.35, 1.5 - p * .15); return {lower: ['HMS ALERT', 'navire britannique, pris dans les glaces'], focusY: .45, band: .3, tilt: 3, recon: true}; },
  ship_close(t, p){ AE(ship, ...sailors); SHIP(); sailors.forEach((s, i) => putA(s, 51 + i * 1.6, -137 + (i % 2), -.5 + i * .3, i === 2 ? 'wow' : 'calm')); cam(V(44 + p * 2, 6, -124), V(58, 4.5, -146), 42); sunFollow(V(56, 0, -142)); return {focusY: .5, band: .3, tilt: 3, recon: true}; },
  // 4 — 1950 : la météo ; 1958 : l'armée
  wx_1950(t, p){ AE(wx, meteo); WX(); balloonAt(0); putA(meteo, -57.6, 74.6, .3, 'calm'); cam(V(-50 - p * 2, 6, 92), V(-58, 2.6, 72), 42); sunFollow(V(-58, 0, 72)); return {date: '1950', focusY: .55, band: .3, tilt: 3, recon: true}; },
  meteo_face(t, p){ AE(wx, meteo); WX(); balloonAt(0); putA(meteo, -57.6, 74.6, .2, 'side'); faceA(meteo, .35, 1.5 - p * .15); return {lower: ['STATION MÉTÉO', 'Canada et États-Unis'], focusY: .45, band: .3, tilt: 3, recon: true}; },
  balloon_up(t, p){ AE(wx, meteo); WX(); balloonAt(.15 + p * .5); putA(meteo, -57.6, 74.6, .2, 'wow'); meteo.rotation.x = -.2; cam(V(-46, 4, 96), V(-56, 9 + p * 10, 72), 46); sunFollow(V(-58, 0, 72)); return {focusY: .45, band: .35, tilt: 3, recon: true}; },
  station_1958(t, p){ AE(station, signpost); ST(); cam(V(-60 + p * 10, 22, 60), V(0, 4, -4), 40); sunFollow(V(0, 0, 0)); return {date: '1958', focusY: .55, band: .3, tilt: 4}; },
  // 5 — zéro habitant, toujours du monde
  pop_doc(t, p){ return docA(docPop, p); },
  crew_group(t, p){ AE(station, ...crew); ST(); crew.forEach((c, i) => { const a = (i / crew.length) * Math.PI * 1.2 - .6; putA(c, Math.sin(a) * 4.4, 42 + Math.cos(a) * 1.4 - 1, Math.PI + a * .3, ['calm', 'side', 'wow', 'calm', 'side2', 'calm'][i]); }); cam(V(0, 3.6, 53 - p * 1.5), V(0, 1.8, 41), 42); sunFollow(V(0, 0, 41)); return {focusY: .55, band: .3, tilt: 3}; },
  crew_face2(t, p){ AE(station, crew[3]); ST(); putA(crew[3], -2, 42, 0, 'calm'); faceA(crew[3], -.3, 1.45 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  // 6 — le soleil
  sun_doc(t, p){ return docA(docSun, p); },
  midnight_sun(t, p){ AE(station, sunDisc, ...crew.slice(0, 2)); ST(); SUN(); putA(crew[0], -2.6, 54, Math.PI - .15, 'calm'); putA(crew[1], -.4, 54.4, Math.PI + .1, 'calm'); cam(V(-1, 7.5, 62 - p * 2), V(-36, 24, -420), 44); sunFollow(V(0, 0, 40)); return {lower: ['EN ÉTÉ', 'le soleil ne se couche pas'], focusY: .5, band: .3, tilt: 3}; },
  sun_face(t, p){ AE(station, crew[4]); ST(); putA(crew[4], 2, 44, .3, 'side'); crew[4].rotation.x = -.12; faceA(crew[4], .35, 1.45 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  // 7 — Opération Boxtop
  plane_land(t, p){ AE(station, strip, alPlane); ST(); RUN(); propsSpin(t); alPlane.position.set(-80, 2.4 + (1 - p) * 9, 70 - p * 70); alPlane.rotation.set(-(1 - p) * .06, Math.PI, 0); const pp = alPlane.position; cam(V(-34, 9, 4 - p * 6), V(pp.x, pp.y + 1, pp.z), 50); sunFollow(V(-80, 0, 20)); return {lower: ['OPÉRATION BOXTOP', 'le ravitaillement'], focusY: .5, band: .3, tilt: 3}; },
  box_doc(t, p){ return docA(docBox, p); },
  drums_wide(t, p){ AE(strip, alPlane, drums, crew[0], crew[3], crew[5]); RUN(); propsSpin(t * .2); alPlane.position.set(-80, 2.4, 10); alPlane.rotation.set(0, Math.PI, 0); drums.position.set(-74.5, 0, -6); putA(crew[0], -72, -3, -.8, 'calm'); putA(crew[3], -74, -1.4, .4, 'side'); putA(crew[5], -70.6, -6, -1.4, 'wow'); walkA(crew[3], t); cam(V(-62, 6, 10 - p * 2), V(-74, 1.6, -4), 42); sunFollow(V(-74, 0, -4)); return {focusY: .55, band: .3, tilt: 3}; },
  crew_face3(t, p){ AE(strip, alPlane, crew[5]); RUN(); alPlane.position.set(-80, 2.4, 10); alPlane.rotation.set(0, Math.PI, 0); putA(crew[5], -71, -6, -.3, 'wow'); faceA(crew[5], .35, 1.45 - p * .12); return {focusY: .45, band: .3, tilt: 3}; },
  vrai_al(t, p){ AE(station, signpost, sunDisc); ST(); SUN(); cam(V(40 - p * 8, 26, 110), V(-4, 6, -20), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5}; },
  // 8 — question
  q_face(t, p){ AE(station, signpost, crew[2]); ST(); putA(crew[2], 1.2, 37.6, -.1, 'side'); faceA(crew[2], .4, 1.5 - p * .15); return {focusY: .45, band: .3, tilt: 3}; },
  brand_al(t, p){ AE(station, signpost); ST(); cam(V(-80, 90, 220 + p * 10), V(0, 4, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7}; },
};
