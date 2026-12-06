// ===================== Koursk : plans =====================
const KSEA = (t, ...x) => { look('day'); setSky('kou', 18, 200, 6, 1.4, .005); renderer.toneMappingExposure = .5; sunLight.intensity = 2.2; sunLight.color.set(0xeef2f8); hemi.intensity = 1.0; hemi.color.set(0xdfe8f2); hemi.groundColor.set(0x2a4a5a); only(sky, water, ...x); water.material.uniforms.waterColor.value.set(0x123a4e); water.material.uniforms.sunDirection.value.copy(sunDir); water.material.uniforms.time.value = t * .5; scene.fog = new THREE.Fog(0xc8d2da, 200, 1400); bloom.strength = .1; };
const UND = (...x) => { look('under'); only(kSeabed, kRocks, motes, rays, ...x); kSeabed.position.y = -14; kRocks.position.y = -14; rays.position.y = 18; scene.fog = new THREE.FogExp2(0x1f5f7e, .011); scene.background = new THREE.Color(0x1f5f7e); hemi.intensity = 2.0; renderer.toneMappingExposure = .62; sunLight.intensity = .9; };
const INT = (...x) => { look('pocket'); only(...x); scene.fog = null; scene.background = new THREE.Color(0x15110c); hemi.intensity = 1.8; hemi.color.set(0xfff0d8); hemi.groundColor.set(0x3a3028); bloom.strength = .05; };
const FIG = (...x) => { look('pocket'); only(...x); scene.fog = null; scene.background = new THREE.Color(0x6a5a48); hemi.intensity = 2.4; hemi.color.set(0xfff0d8); };
const DOC = (...x) => { look('pocket'); only(...x); scene.fog = null; scene.background = new THREE.Color(0x15110c); hemi.intensity = 2.2; hemi.color.set(0xfff0d8); };
const faceS = (p, dx, dz, fov = 40) => { const h = p.position; cam(V(h.x + dx * 1.55, h.y + 2.4, h.z + dz * 1.55), V(h.x, h.y + 2.0, h.z), fov); };
const putK = (p, x, y, z, ry, mood = 'calm') => { p.position.set(x, y, z); p.rotation.set(0, ry, 0); oldMood(p, mood); if (p.userData.arms) p.userData.arms.forEach((a, k) => a.rotation.set(0, 0, (k ? 1 : -1) * .18)); };
const paperK = (m) => { m.position.set(0, 0, 0); m.rotation.set(0, 0, 0); };
const subAt = (x, y, z, rx = 0, ry = 0, rz = 0) => { kSub.position.set(x, y, z); kSub.rotation.set(rx, ry, rz); kSub.userData.lid.rotation.set(0, 0, 0); kSub.userData.lid.position.set(0, 4.15, -22); };
const COLD = 'rgba(80,140,190,.22)', SEP = 'rgba(190,140,70,.35)', FIRE = 'rgba(255,140,60,.28)';
const SHOTS = {
  // 1 — accroche
  surf_sub(t, p){ KSEA(t, kSub); subAt(0, -3.4 + Math.sin(t * .8) * .1, 0, 0, -.4); cam(V(62 - p * 8, 10, 52), V(0, 3, 0), 38); sunFollow(V(0, 0, 0)); return {date: 'AOÛT 2000', tilt: 4, focusY: .55, band: .25}; },
  sub_dive(t, p){ UND(kSub); subAt(0, -2 - p * 2, 0, .03); cam(V(46 - p * 4, -4, -14 + p * 16), V(0, -2, 4 + p * 6), 44); sunFollow(V(0, 0, 0)); return {lower: ['LE KOURSK', 'sous-marin nucléaire russe'], grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  crew_wide(t, p){ const C = kCrew.slice(0, 5); INT(kTorpRoom, ...C); C.forEach((c, i) => putK(c, i % 2 ? .9 : -.9, 0, 2000 - 2 + i * 1.4, (i % 2 ? -.4 : .4) + Math.PI * (i === 4 ? 1 : 0) * 0, i % 3 === 1 ? 'side' : 'calm')); cam(V(.4, 3.4, 2000 + 6.4 - p * .6), V(0, 2.0, 2000 - 1), 50); return {lower: ['118 HOMMES', 'à bord'], tilt: 3, focusY: .5, band: .3}; },
  sailor_face(t, p){ INT(kTorpRoom, kCrew[1]); putK(kCrew[1], .6, 0, 2000 + 2, -.25, 'calm'); faceS(kCrew[1], .45, 2.3 - p * .2); return {vrai: true, tilt: 3, focusY: .45, band: .3}; },
  // 2 — la fuite
  torp_room(t, p){ INT(kTorpRoom, kCrew[2], kCrew[3]); putK(kCrew[2], -.9, 0, 2000 - 2.2, .5, 'calm'); putK(kCrew[3], 1.7, 0, 2000 - .8, -.6, 'side'); cam(V(-1.0, 2.8, 2000 + 3.5 - p * .6), V(.8, 1.6, 2000 - 4), 44); return {lower: ['TORPILLE D\'EXERCICE', 'carburant : peroxyde d\'hydrogène'], recon: true, tilt: 3, focusY: .5, band: .3}; },
  leak_close(t, p){ INT(kTorpRoom, ...kBubbles); kBubblesAt(1.1, 1.55, 2000 - 2.0, t, .15, 1.2); cam(V(-.1, 2.1, 2000 + .4 - p * .3), V(1.1, 1.5, 2000 - 2.6), 40); return {recon: true, grade: SEP, tilt: 2, focusY: .5, band: .3}; },
  blast_in(t, p){ INT(kTorpRoom, kFlash, kFlashL); kFlash.position.set(1.1, 1.4, 2000 - 4.6); kFlash.scale.setScalar(.6 + p * 4.5); kFlash.material.opacity = .9 - p * .3; kFlashL.position.copy(kFlash.position); kFlashL.intensity = 60; cam(V(-.6, 2.4, 2000 + 4.5), V(.6, 1.8, 2000 - 4), 44); return {recon: true, grade: FIRE, tilt: 2}; },
  // 3 — deuxième explosion, naufrage
  blast_out(t, p){ UND(kSub, kFlash, kFlashL); subAt(0, -5, 0, .05); kFlash.position.set(0, -5, 33); kFlash.scale.setScalar(3 + p * 12); kFlash.material.opacity = .85 - p * .4; kFlashL.position.set(0, -2, 36); kFlashL.intensity = 300; cam(V(52, -1, 46), V(0, -5, 14), 44); return {lower: ['2 MIN PLUS TARD', 'une seconde explosion'], grade: FIRE, tilt: 3, focusY: .5, band: .25}; },
  sub_sink(t, p){ UND(kSub); subAt(0, -3 - p * 6, 0, .14 + p * .04, .2); cam(V(-42, -1, 22), V(0, -6, 0), 44); return {grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  seabed_rest(t, p){ UND(kSub); subAt(0, -10.4, 0, .04, .3, .06); cam(V(34 - p * 4, -5, 42), V(0, -10, 0), 42); return {lower: ['PLUS DE 100 MÈTRES', 'de fond'], grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  // 4 — le 9e compartiment
  comp9_wide(t, p){ const C = kCrew.slice(0, 6); INT(kComp9, ...C); C.forEach((c, i) => putK(c, i % 2 ? 1.0 : -1.0, 0, 2200 - 3.6 + i * 1.3, i % 2 ? -.7 : .7, i % 3 === 0 ? 'side2' : 'calm')); cam(V(.3, 3.6, 2200 + 6.4 - p * .6), V(0, 2.0, 2200 - 1.6), 50); return {lower: ['9e COMPARTIMENT', '23 marins à l\'arrière'], tilt: 3, focusY: .5, band: .3}; },
  kol_face(t, p){ INT(kComp9, kKol); putK(kKol, 0, 0, 2200 + 1.5, .1, 'calm'); kKol.userData.arms[1].rotation.set(-1.0, 0, .3); faceS(kKol, .45, 2.3 - p * .2); return {lower: ['DMITRI KOLESNIKOV', 'officier du Koursk'], tilt: 3, focusY: .45, band: .3}; },
  note_paper(t, p){ DOC(kNote); paperK(kNote); cam(V(0, .05 - p * .15, 2.6 - p * .2), V(0, .05 - p * .15, 0), 40); return {recon: true, tilt: 0, grade: SEP}; },
  // 5 — les secours
  rescue_try(t, p){ UND(kSub, kRescue); subAt(0, -10.4, 0); kRescue.position.set(4 - p * 3, -3.4 + Math.sin(t * 1.4) * .2, -20); kRescue.rotation.set(0, -.6, Math.sin(t) * .05); cam(V(20, -2, -2), V(2, -6, -20), 44); return {lower: ['SECOURS RUSSES', 'plusieurs tentatives ratées'], grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  map_help(t, p){ DOC(kMap); paperK(kMap); cam(V(0, 0, 3.1 - p * .4), V(.02, 0, 0), 40); return {recon: true, tilt: 0, grade: SEP}; },
  officer_face(t, p){ FIG(kOfficer); putK(kOfficer, 0, 0, 0, .15, 'side2'); faceS(kOfficer, .45, 2.3 - p * .2); return {tilt: 3, focusY: .45, band: .3}; },
  // 6 — 21 août
  divers_swim(t, p){ UND(kSub, ...kDivers); subAt(0, -10.4, 0); kDivers.forEach((d, i) => { putK(d, i ? 1.7 : -1.5, -5.4 + Math.sin(t * 1.2 + i) * .25, -22 + (i ? .6 : -.4), i ? -.8 : .7, 'calm'); d.userData.arms.forEach((a, k) => a.rotation.set(-.6, 0, (k ? 1 : -1) * .6)); }); cam(V(7, -2.4, -12.5 - p), V(0, -4.6, -22), 42); return {date: '21 AOÛT', grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  hatch_close(t, p){ UND(kSub, kDivers[0]); subAt(0, -10.4, 0); const L = kSub.userData.lid; L.position.set(0, 4.15 + Math.min(1, p * 1.4) * .7, -22 + Math.min(1, p * 1.4) * .9); L.rotation.x = -Math.min(1, p * 1.4) * 1.1; putK(kDivers[0], 1.6, -5.6, -22.4, -.9, 'calm'); kDivers[0].userData.arms[0].rotation.set(-1.2, 0, -.4); cam(V(5.6, -2.2, -14.0), V(.6, -5.4, -22), 42); return {lower: ['L\'ÉCOUTILLE', 'enfin ouverte'], grade: COLD, tilt: 2, focusY: .5, band: .3}; },
  sea_calm(t, p){ KSEA(t); renderer.toneMappingExposure = .4; cam(V(62 - p * 6, 9, 52), V(0, 3, 0), 38); sunFollow(V(0, 0, 0)); return {lower: ['AUCUN', 'survivant'], grade: COLD, tilt: 5, focusY: .55, band: .25}; },
  // 7 — « Il a coulé »
  studio_wide(t, p){ INT(kStudio, kHost, kPutin); hemi.intensity = 2.2; putK(kHost, -1.3, 0, 2400 - .4, Math.PI / 2 - .7, 'calm'); putK(kPutin, 1.3, 0, 2400 - .4, -Math.PI / 2 + .7, 'calm'); cam(V(.3, 2.9, 2400 + 7.4 - p * .5), V(0, 1.9, 2400 - .6), 42); return {lower: ['VLADIMIR POUTINE', 'interview télévisée · sept. 2000'], tilt: 3, focusY: .5, band: .3}; },
  putin_face(t, p){ INT(kStudio, kPutin); hemi.intensity = 2.2; putK(kPutin, 0, 0, 2400, -.1, 'calm'); faceS(kPutin, -.4, 2.3 - p * .2); return {tilt: 3, focusY: .45, band: .3}; },
  quote_paper(t, p){ DOC(kQuote); paperK(kQuote); cam(V(0, .05, 2.6 - p * .25), V(0, .05, 0), 40); return {tilt: 0, grade: SEP}; },
  // 8 — renflouement, question
  barge_raise(t, p){ KSEA(t, kBarge); kBarge.position.set(0, 1.2 + Math.sin(t * .7) * .1, 0); kBarge.rotation.set(0, -.5, 0); cam(V(66 - p * 6, 16, 64), V(0, 4, 0), 38); sunFollow(V(0, 0, 0)); return {date: 'OCT. 2001', tilt: 5, focusY: .55, band: .25}; },
  raise_under(t, p){ UND(kSub, kCables); subAt(0, -10 + p * 3, 0); kCablesAt(18, kSub.position.y + 4); cam(V(42, -4, 30), V(0, -6, 0), 44); return {lower: ['L\'ÉPAVE', 'remontée à la surface'], grade: COLD, tilt: 3, focusY: .5, band: .25}; },
  q_face(t, p){ FIG(kCrew[4]); putK(kCrew[4], 0, 0, 0, -.15, 'side'); faceS(kCrew[4], -.45, 2.3 - p * .2); return {tilt: 3, focusY: .45, band: .3}; },
  brand_s(t, p){ KSEA(t, kSub); subAt(0, -3.4 + Math.sin(t * .8) * .1, 0, 0, .3); cam(V(80 + p * 10, 40, 70), V(0, 0, 0), 38); sunFollow(V(0, 0, 0)); return {brand: true, tilt: 7, focusY: .5, band: .2}; },
};
