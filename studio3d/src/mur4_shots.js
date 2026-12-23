// ===================== La ville coupée en deux, partie 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; wall.position.set(0, 0, 0); wall.rotation.y = 0; wallH(6.2); };
const O0 = (...x) => { townLook(); only(ovenRoom, ...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.3; sunFollow(V(0, 0, 500)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const brdS = (b, p) => { M0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 4.4, 12.4 - p * .5), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
const CMP = (upL, upR, t = 0) => { cmpTable.position.set(0, 0, 0); delL.forEach((d, i) => { place(d, -2.4, -7.5 + i * 2.5, Math.PI / 2, upL ? 'angry' : 'side'); if (upL) d.userData.armR.rotation.x = -2.9 + Math.sin(t * 6 + i) * .1; }); delR.forEach((d, i) => { place(d, 2.4, -7.5 + i * 2.5, -Math.PI / 2, upR ? 'angry' : 'smug'); if (upR) d.userData.armL.rotation.x = -2.9 + Math.sin(t * 6 + i) * .1; }); };
const VOTE = (upL, upR, t) => { delL.slice(0, 4).forEach((d, i) => { place(d, -5.6 + i * 1.5, (i % 2) * .8, .15, upL ? 'angry' : 'side'); if (upL) d.userData.armR.rotation.x = -2.9 + Math.sin(t * 6 + i) * .15; }); delR.slice(0, 4).forEach((d, i) => { place(d, 1.1 + i * 1.5, (i % 2) * .8, -.15, upR ? 'angry' : 'smug'); if (upR) d.userData.armL.rotation.x = -2.9 + Math.sin(t * 6 + i) * .15; }); return [...delL.slice(0, 4), ...delR.slice(0, 4)]; };
const holdMotion = (m, p, side = 1) => { const h = p.position, ry = p.rotation.y; m.position.set(h.x + Math.sin(ry) * 1.2 + Math.cos(ry) * .3 * side, 2.75, h.z + Math.cos(ry) * 1.2 - Math.sin(ry) * .3 * side); m.rotation.set(-.15, ry, 0); };
const SHOTS = {
  // 1 — le four tourne
  oven_on4(t, p){ O0(baker2); ovenGlow.visible = true; ovenGlow.material.color.setHSL(.07, 1, .5 + Math.sin(t * 8) * .05); breadsOn(); place(baker2, 1.6, 500 + .4, -.4, 'happy'); cam(V(.4, 3.4, 500 + 7 - p * .6), V(0, 2.4, 500 - 2.2), 42); return {chipOverride: '🔥 PARTIE 4 : LE FOUR TOURNE'}; },
  baker_proud(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'happy'); baker2.userData.armR.rotation.x = -1.5; faceC(baker2, .4, 6.2 - p * .5, .5); return {bubble: '« Merci le 49.3 ! »'}; },
  bread4(t, p){ O0(baker2); ovenGlow.visible = true; breadsOn(); place(baker2, -1.4, 500 + .6, .3, 'happy'); cam(V(-2.6 + p * .6, 3.6, 500 + 9), V(-3.6, 2.8, 500 - 3), 44); return {chipOverride: '🥖 LE PAIN EST REVENU'}; },
  mayors_grr(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'angry'); place(mayorR, 1.1, 4, -.35, 'angry'); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« GRRR… »'}; },
  // 2 — deux motions
  motion_L(t, p){ M0(mayorL, motions[0]); place(mayorL, 0, 4, .2, 'angry'); mayorL.userData.armR.rotation.x = -1.3; holdMotion(motions[0], mayorL, 1); faceC(mayorL, .5, 6.6 - p * .5); return {chipOverride: 'LE MAIRE LFI DÉPOSE…'}; },
  motion_R(t, p){ M0(mayorR, motions[1]); place(mayorR, 0, 4, -.2, 'smug'); mayorR.userData.armL.rotation.x = -1.3; holdMotion(motions[1], mayorR, -1); faceC(mayorR, -.5, 6.6 - p * .5); return {chipOverride: '…ET LE MAIRE RN AUSSI'}; },
  seuil_board(t, p){ return Object.assign(brdS(seuilBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  baker_worry(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'scared'); faceC(baker2, -.4, 6.2 - p * .5, .5); return {bubble: '« Aïe. »'}; },
  // 3 — chacun sa motion
  vote_L(t, p){ M0(...VOTE(true, false, t)); cam(V(.4, 4.8, 15 - p), V(0, 3.2, 0), 46); sunFollow(V(0, 0, 0)); return {chipOverride: '✋ MOTION LFI : LA GAUCHE SEULE'}; },
  vote_R(t, p){ M0(...VOTE(false, true, t)); cam(V(-.4, 4.8, 15 - p), V(0, 3.2, 0), 46); sunFollow(V(0, 0, 0)); return {chipOverride: '✋ MOTION RN : LE RN SEUL'}; },
  dec_board(t, p){ return Object.assign(brdS(decBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  mayorR_face4(t, p){ M0(mayorR); place(mayorR, 0, 4, -.2, 'smug'); faceC(mayorR, -.5, 6.2 - p * .5); return {bubble: '« Voter avec eux ? Jamais. »'}; },
  baker_smug4(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'smug'); faceC(baker2, .4, 6.2 - p * .5, .5); return {stamp: 'REJETÉES'}; },
  // 4 — le boulanger s'habitue
  knob_b(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, .9, 500 - .7, -.5, 'smug'); baker2.userData.armR.rotation.x = -1.5; ovenRoom.userData.knob.rotation.z = -Math.min(1, p * 1.6) * Math.PI * .8; cam(V(-.6, 3.3, 500 + 4.6 - p * .4), V(.1, 2.7, 500 - 1.75), 42); return {stamp: '49.3 BAGUETTE'}; },
  knob_c(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, .9, 500 - .7, -.5, 'smug'); baker2.userData.armR.rotation.x = -1.5; ovenRoom.userData.knob.rotation.z = -Math.min(1, p * 1.6) * Math.PI * .8; cam(V(.8, 3.6, 500 + 5.2 - p * .4), V(.3, 2.8, 500 - 1.75), 40); return {stamp: '49.3 CROISSANT'}; },
  knob_h(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'happy'); baker2.userData.armR.rotation.x = -2.6; faceC(baker2, .4, 6.2 - p * .5, .5); return {stamp: '49.3 HORAIRES'}; },
  borne_board(t, p){ return Object.assign(brdS(borneBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  // 5 — le record
  rocard_board(t, p){ return brdS(rocardBoard, p); },
  baker_ambition(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'smug'); baker2.userData.armL.rotation.x = baker2.userData.armR.rotation.x = -2.8; faceC(baker2, -.4, 6.2 - p * .5, .5); return {bubble: '« 29, ça sonne bien. »'}; },
  // 6 — la même motion
  mayors_together(t, p){ M0(mayorL, mayorR, motions[0]); place(mayorL, -1, 4, .3, 'smug'); place(mayorR, 1, 4, -.3, 'smug'); mayorL.userData.armR.rotation.x = mayorR.userData.armL.rotation.x = -1.3; motions[0].position.set(0, 3.0, 4.9); motions[0].rotation.set(-.15, 0, 0); cam(V(0, 3.9, 11.6 - p * .6), V(0, 3.2, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '🤝 POUR UNE FOIS, ENSEMBLE'}; },
  vote_all(t, p){ M0(...VOTE(true, true, t)); cam(V(0, 4.8, 15 - p), V(0, 3.2, 0), 46); sunFollow(V(0, 0, 0)); return {stamp: 'ADOPTÉE'}; },
  barnier_board(t, p){ return Object.assign(brdS(barnierBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  baker_shock4(t, p){ O0(baker2); ovenGlow.visible = true; place(baker2, 0, 500 + 1, 0, 'shock'); faceC(baker2, .4, 6.2 - p * .5, .5); return {bubble: '« Renversé ?! »'}; },
  // 7 — plus personne ne sait allumer le four
  baker_leave(t, p){ M0(borderBakery, baker2); borderBakery.position.set(0, 0, -6); borderBakery.rotation.set(0, 0, 0); place(baker2, .3, lerp(-2, 4, p), 0, 'scared'); bWalk(baker2, t, 1); cam(V(2.4, 4, 13), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👋 LE BOULANGER S\'EN VA'}; },
  mayors_cheer(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'happy'); place(mayorR, 1.1, 4, -.35, 'happy'); [mayorL, mayorR].forEach((m, i) => { m.position.y = Math.abs(Math.sin(t * 8 + i)) * .35; m.userData.armL.rotation.x = m.userData.armR.rotation.x = -2.8; }); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« VICTOIRE ! »'}; },
  oven_cold4(t, p){ O0(mayorL, mayorR); ovenGlow.visible = false; breads3.forEach(b => b.visible = false); place(mayorL, -1.4, 500 + .2, .4, 'shock'); place(mayorR, 1.4, 500 + .2, -.4, 'shock'); cam(V(.2, 3.8, 500 + 9.5 - p * .6), V(0, 2.8, 500 - 1), 42); return {chipOverride: 'ON ALLUME COMMENT ?'}; },
  mayorL_face4(t, p){ O0(mayorL); ovenGlow.visible = false; place(mayorL, 0, 500 + 1, .2, 'scared'); faceC(mayorL, .5, 6.2 - p * .5, .5); return {bubble: '« Quelqu\'un sait ? »'}; },
  // 8 — question
  q4(t, p){ return brdS(q4Board, p); },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
