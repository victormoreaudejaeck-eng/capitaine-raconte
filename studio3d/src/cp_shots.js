// ===================== Coober Pedy : plans =====================
const C0 = (...x) => { cpLook(); only(sky, CP, ...x); };
const P0 = (...x) => { cpLook(); only(...x); scene.background = new THREE.Color(0x15110c); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const U0 = (...x) => { cpLook(); only(...x); scene.background = new THREE.Color(0x2a1a10); scene.fog = null; sunLight.intensity = 0; hemi.intensity = 1.6; hemi.color.set(0xffe2c0); hemi.groundColor.set(0x6a3a20); };
const N0 = (...x) => { cpLook(); setSky('cpn', -4, 30, 2, 2.5, .003); only(sky, CP, ...x); renderer.toneMappingExposure = 1.35; sunLight.intensity = 1.6; sunLight.color.set(0xb0c8ff); hemi.intensity = 1.8; hemi.color.set(0x7a98d8); hemi.groundColor.set(0x3a2a20); scene.fog = new THREE.Fog(0x1a2238, 60, 400); bloom.strength = .5; };
const HEAT = 'rgba(255,150,70,.24)', COOL = 'rgba(255,190,120,.22)', SEP = 'rgba(190,140,70,.5)';
const stand = (p, x, z, ry = 0, m = 'calm') => { p.position.set(x, 0, z); p.rotation.set(0, ry, 0); oldMood(p, m); };
const faceCam = (p, dx, dy, dz, fov = 38) => { p.updateMatrixWorld(true); const s = p.scale.x; const h = p.localToWorld(V(0, 2.2, .3)); cam(V(h.x + dx * s, h.y + dy * s, h.z + dz * s), h, fov); return h; };
const lieDown = (pp) => { pp.rotation.order = 'YXZ'; pp.position.set(3.0, .9, 2.6); pp.rotation.set(-Math.PI / 2, -Math.PI / 2, 0); };
const SHOTS = {
  // 1 — accroche
  aerial_cp(t, p){ C0(); cam(V(90 - p * 20, 70 - p * 12, 110 - p * 15), V(0, 4, -25), 40); sunFollow(V(0, 0, -20)); return {focusY: .52, band: .2, tilt: 8, grade: HEAT}; },
  heat_face(t, p){ C0(cpPeople[0]); stand(cpPeople[0], 0, 6, 0, 'wow'); cpPeople[0].position.y = Math.sin(t * 9) * .01; faceCam(cpPeople[0], .5, .1, 2.4 - p * .3); sunFollow(V(0, 0, 6)); return {focusY: .45, band: .3, tilt: 3, grade: HEAT}; },
  door_hill(t, p){ C0(cpPeople[1]); stand(cpPeople[1], -.4, -10 - p * 9, Math.PI, 'calm'); cam(V(4, 3.2, -1), V(0, 2, -18), 42); sunFollow(V(0, 0, -18)); return {focusY: .52, band: .25, tilt: 5, grade: HEAT}; },
  vrai_cp(t, p){ C0(cpPeople[1]); stand(cpPeople[1], 1.6, -18.2, -.3, 'side2'); cam(V(-.6, 2.6, -11 - p * .8), V(.4, 1.9, -19.5), 40); sunFollow(V(0, 0, -18)); return {vrai: true, focusY: .55, band: .25, tilt: 3, grade: HEAT}; },
  // 2 — où, quelle chaleur
  sign_cp(t, p){ C0(cpSign, cpPeople[2]); cpSign.position.set(0, 0, 10); cpSign.rotation.y = 0; stand(cpPeople[2], 3.4, 11.6, -.4, 'side2'); cam(V(-.6 + p * 1.2, 3.0, 26 - p * 1.5), V(.2, 2.8, 10), 40); sunFollow(V(0, 0, 10)); return {lower: ['COOBER PEDY', 'Australie-Méridionale · ~850 km d\'Adélaïde'], focusY: .5, band: .22, tilt: 5, grade: HEAT}; },
  mounds_wide(t, p){ C0(); cam(V(-120 + p * 25, 22, 120), V(-60, 2, 40), 40); sunFollow(V(-60, 0, 40)); return {focusY: .55, band: .2, tilt: 7, grade: HEAT}; },
  thermo_hot(t, p){ C0(thHot); thHot.position.set(0, 0, -19.6); thHot.rotation.y = 0; setThermo(thHot, 22 + easeOut(clamp(p * 1.3, 0, 1)) * 24); cam(V(.4, 2.2, -14.6 + p * .3), V(.2, 2.1, -19.6), 40); sunFollow(V(0, 0, -19)); return {lower: ['+ DE 40 °C', 'souvent, en été'], focusY: .45, band: .3, tilt: 2, grade: HEAT}; },
  sun_squint(t, p){ C0(cpPeople[3]); stand(cpPeople[3], 0, 4, .3, 'side'); faceCam(cpPeople[3], -.8, .5, 2.2 - p * .3); sunFollow(V(0, 0, 4)); return {focusY: .45, band: .3, tilt: 3, grade: HEAT}; },
  // 3 — 1915, l'opale
  boy_walk(t, p){ C0(boy); stand(boy, -2 + p * 3, 30, .7, 'calm'); cam(V(1.5, 2.0, 35), V(0, 1.3, 30), 40); sunFollow(V(0, 0, 30)); return {date: 'FÉVRIER 1915', focusY: .55, band: .22, tilt: 5, grade: SEP}; },
  opal_find(t, p){ C0(opal); opal.position.set(.2, .09, 29.2); opal.rotation.set(t * .3, t * .5, 0); cam(V(.6, .7 - p * .15, 28.0), V(.2, .1, 29.2), 38); sunFollow(V(0, 0, 29)); return {lower: ['UNE OPALE', 'trouvée à même le sol'], focusY: .55, band: .25, tilt: 3, grade: SEP}; },
  boy_face(t, p){ C0(boy, opal); stand(boy, 0, 30, 0, 'wow'); opal.position.set(0, .09, 31); faceCam(boy, .3, -.1, 2.3 - p * .3); sunFollow(V(0, 0, 30)); return {lower: ['WILLIE HUTCHISON', 'un jeune garçon'], focusY: .45, band: .3, tilt: 3, grade: SEP}; },
  // 4 — mineurs, puis maisons creusées
  miners_dig(t, p){ C0(hoist, miners[0], miners[1]); hoist.position.set(10, 0, 20); hoist.rotation.y = 0; const k = (t * .6) % 1; hoist.userData.bucket.position.y = .4 + k * 1.4; stand(miners[0], 8.6, 20.4, Math.PI / 2, 'side'); stand(miners[1], 11.5, 21, -Math.PI / 2 + .3, 'side2'); cam(V(9 + p * 2, 3.4, 28), V(10, 1.8, 20), 40); sunFollow(V(10, 0, 20)); return {lower: ['LES CHERCHEURS D\'OPALE', 'affluent'], focusY: .52, band: .25, tilt: 5, grade: SEP}; },
  miner_face(t, p){ C0(hoist, miners[0]); hoist.position.set(10, 0, 20); stand(miners[0], 8.6, 21, .5, 'calm'); faceCam(miners[0], .6, .1, 2.3 - p * .3); sunFollow(V(10, 0, 20)); return {focusY: .45, band: .3, tilt: 3, grade: SEP}; },
  carve(t, p){ C0(miners[2], pick); stand(miners[2], 6, -18.3, Math.PI, 'calm'); const sw = Math.sin(t * 6) * .6; pick.position.set(6.5, 1.0, -18.9); pick.rotation.set(-.6 + sw, 0, -.3); cam(V(9, 2.8, -11.5 - p * .8), V(6, 2, -19.5), 42); sunFollow(V(6, 0, -19)); return {date: 'APRÈS 1918', focusY: .5, band: .25, tilt: 4, grade: SEP}; },
  dugout_doors(t, p){ C0(); cam(V(-20 + p * 14, 3.6, -4), V(-6 + p * 10, 2.6, -20), 42); sunFollow(V(0, 0, -20)); return {lower: ['LES « DUGOUTS »', 'des maisons creusées dans la roche'], focusY: .5, band: .25, tilt: 5, grade: HEAT}; },
  // 5 — 23 degrés
  inside_wide(t, p){ U0(dugout, cpPeople[0], cpPeople[1]); dugout.position.set(0, 0, 0); stand(cpPeople[0], -.8, -3.4, 0, 'calm'); cpPeople[0].position.y = .25; stand(cpPeople[1], 1.2, -1.6, -.5, 'side2'); cam(V(3.6 - p * .6, 2.6, 3.4), V(0, 1.4, -2.6), 44); return {focusY: .5, band: .3, tilt: 3, grade: COOL}; },
  thermo_cool(t, p){ U0(dugout, thCool); dugout.position.set(0, 0, 0); thCool.position.set(-4.4, 0, -4.9); thCool.rotation.y = 0; setThermo(thCool, 40 - easeOut(clamp(p * 1.3, 0, 1)) * 17); cam(V(-4.0, 2.2, -.2 + p * .2), V(-4.2, 2.1, -4.9), 40); return {lower: ['ENVIRON 23 °C', 'toute l\'année'], focusY: .45, band: .3, tilt: 2, grade: COOL}; },
  inside_face(t, p){ U0(dugout, cpPeople[1]); dugout.position.set(0, 0, 0); stand(cpPeople[1], 1.2, -1.6, -.5, 'calm'); faceCam(cpPeople[1], -.7, .1, 2.2 - p * .3); return {focusY: .45, band: .3, tilt: 2, grade: COOL}; },
  // 6 — l'église
  church_wide(t, p){ U0(church, cpPeople[2], cpPeople[3]); church.position.set(0, 0, 0); stand(cpPeople[2], -2.4, -1.6, Math.PI, 'calm'); stand(cpPeople[3], 2.6, .6, Math.PI, 'calm'); cam(V(0, 3.4, 9 - p * 1.5), V(0, 2.2, -8), 42); return {lower: ['UNE ÉGLISE SOUS TERRE', 'creusée en 1993 par des mineurs serbes'], focusY: .45, band: .3, tilt: 3, grade: COOL}; },
  church_face(t, p){ U0(church, cpPeople[2]); church.position.set(0, 0, 0); stand(cpPeople[2], -.6, -5.4, .2, 'wow'); faceCam(cpPeople[2], .5, .2, 2.4 - p * .3); return {focusY: .45, band: .3, tilt: 2, grade: COOL}; },
  // 7 — golf de nuit
  golf_wide(t, p){ N0(golf, golfer, gBall); golf.position.set(0, 0, 15); stand(golfer, 0, 15.3, -Math.PI / 2, 'calm'); gBall.position.set(.5, .14, 15.4); cam(V(3 - p * 1, 2.6, 23 - p), V(-.5, 1.2, 10), 44); sunFollow(V(0, 0, 15)); return {lower: ['UN GOLF', 'sans un brin d\'herbe'], focusY: .5, band: .25, tilt: 4, grade: COOL}; },
  golf_face(t, p){ N0(golf, golfer, gBall); golf.position.set(0, 0, 15); stand(golfer, 0, 15.3, .4, 'side'); gBall.position.set(.5, .14, 15.4); const fh = faceCam(golfer, .4, .1, 2.3 - p * .3); fill.position.set(fh.x + .6, fh.y + .6, fh.z + 1.6); fill.intensity = 6; sunFollow(V(0, 0, 15)); return {focusY: .45, band: .3, tilt: 2, grade: COOL}; },
  ball_glow(t, p){ N0(golf, gBall); golf.position.set(0, 0, 15); const q = easeOut(p); gBall.position.set(lerp(.4, 0, q), .1, lerp(5.5, 1.15, q)); cam(V(.9, .9, 8.2 - p * 1.5), V(0, .3, 1.5), 42); sunFollow(V(0, 0, 3)); return {lower: ['LA NUIT', 'avec des balles lumineuses'], focusY: .55, band: .3, tilt: 3, grade: COOL}; },
  // 8 — le nom
  holes_aerial(t, p){ C0(); cam(V(-20 - p * 15, 26, 150), V(-70, 0, 70), 40); sunFollow(V(-70, 0, 70)); return {focusY: .5, band: .22, tilt: 7, grade: HEAT}; },
  hole_close(t, p){ C0(cpPeople[3]); const [hx, hz] = holes[4]; const cx = hx + 4.2, cz = hz + 4.6; stand(cpPeople[3], hx + 1.4, hz - 1.0, Math.atan2(cx - hx - 1.4, cz - hz + 1.0), 'wow'); cam(V(cx, 2.6 + p * .3, cz - p * .5), V(hx + .7, .9, hz - .3), 42); sunFollow(V(hx, 0, hz)); return {lower: ['« KUPA PITI »', 'souvent traduit « le trou de l\'homme blanc »'], focusY: .5, band: .25, tilt: 4, grade: HEAT}; },
  // 9 — question
  bed_ug(t, p){ U0(dugout, cpPeople[0]); dugout.position.set(0, 0, 0); lieDown(cpPeople[0]); oldMood(cpPeople[0], 'calm'); cam(V(1.4, 3.4, 4.6 - p * .4), V(4, .8, 2.6), 42); return {focusY: .5, band: .3, tilt: 2, grade: COOL}; },
  bed_face(t, p){ U0(dugout, cpPeople[0]); dugout.position.set(0, 0, 0); lieDown(cpPeople[0]); oldMood(cpPeople[0], 'side'); cpPeople[0].updateMatrixWorld(true); const h = cpPeople[0].localToWorld(V(0, 2.2, .4)); cam(V(h.x - 1.0, h.y + 1.3, h.z + .3), h, 40); return {focusY: .5, band: .3, tilt: 2, grade: COOL}; },
  brand_cp(t, p){ C0(); cam(V(100 + p * 10, 60, 120), V(0, 4, -25), 38); sunFollow(V(0, 0, -20)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: HEAT}; },
};
