// ===================== La ville coupée en deux, partie 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; wall.position.set(0, 0, 0); wall.rotation.y = 0; };
const O0 = (...x) => { townLook(); only(ovenRoom, ...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.3; sunFollow(V(0, 0, 500)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bidShot = (b, p) => { M0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
const paddleFace = (m, pad, mood, p, side = 1) => { M0(m, pad); place(m, 0, 4, 0, mood); holdPaddle(m, pad, 1); cam(V(.6 * side, 4.4, 4 + 9.6 - p * .5), V(0, 3.9, 4), 40); sunFollow(V(0, 0, 4)); };
const BK = () => { borderBakery.position.set(0, 0, -6); borderBakery.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — la boulangerie est à vendre
  bakery_sale(t, p){ M0(wall, borderBakery, forSale); cloudsMove(t); wallH(1.2); BK(); forSale.position.set(2.1, 2.2, -2.9); forSale.rotation.set(0, 0, Math.sin(t * 3) * .05); cam(V(1.6, 4.4, 19 - p * 1.5), V(.4, 3.4, -3), 44); sunFollow(V(0, 0, -3)); return {chipOverride: '🥖 PARTIE 2 : À VENDRE'}; },
  baker_face(t, p){ M0(baker2); place(baker2, 0, 4, .1, 'scared'); faceC(baker2, .5, 9 - p * .6, .9); return {bubble: '« Qui l\'achète ? »'}; },
  mayors_face(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .45, 'angry'); place(mayorR, 1.1, 4, -.45, 'smug'); cam(V(0, 3.9, 13.5 - p * .8), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {stamp: 'ENCHÈRES'}; },
  // 2 — LFI : SMIC 1 600 €
  bid_l1(t, p){ return bidShot(bidL1, p); },
  mayor_l_face(t, p){ paddleFace(mayorL, padL, 'angry', p, 1); return {}; },
  crowd_l(t, p){ M0(wall, banL1, ...reds.slice(0, 6)); wallH(2.4); banL1.position.set(-3.6, 5.4, -5); banL1.rotation.y = 0; reds.slice(0, 6).forEach((c, i) => { place(c, -6.4 + (i % 3) * 1.6, -1.2 + Math.floor(i / 3) * 2.2, .15, 'happy'); c.userData.armL.rotation.x = c.userData.armR.rotation.x = -2.8 + Math.sin(t * 10 + i) * .3; c.position.y = Math.abs(Math.sin(t * 8 + i)) * .3; });
    cam(V(-3.6, 4.4, 15 - p), V(-4, 3.2, -1.5), 44); sunFollow(V(-4, 0, -1)); return {stamp: '1 600 € NET'}; },
  // 3 — RN : TVA 0 %
  bid_r1(t, p){ return bidShot(bidR1, p); },
  mayor_r_face(t, p){ paddleFace(mayorR, padR, 'smug', p, -1); return {}; },
  crowd_r(t, p){ M0(wall, banR1, ...citizens.slice(0, 6)); wallH(2.4); banR1.position.set(3.6, 5.4, -5); banR1.rotation.y = 0; citizens.slice(0, 6).forEach((c, i) => { place(c, 3.2 + (i % 3) * 1.6, -1.2 + Math.floor(i / 3) * 2.2, -.15, 'happy'); c.userData.armL.rotation.x = c.userData.armR.rotation.x = -2.8 + Math.sin(t * 10 + i) * .3; c.position.y = Math.abs(Math.sin(t * 8 + i)) * .3; });
    cam(V(3.6, 4.4, 15 - p), V(4, 3.2, -1.5), 44); sunFollow(V(4, 0, -1)); return {stamp: 'TVA 0 %'}; },
  // 4 — LFI : prix bloqué
  bid_l2(t, p){ return bidShot(bidL2, p); },
  mayor_l_shout(t, p){ M0(mayorL); place(mayorL, 0, 4, 0, 'angry'); mayorL.userData.armL.rotation.x = mayorL.userData.armR.rotation.x = -2.8 + Math.sin(t * 12) * .2; faceC(mayorL, -.5, 8.4 - p * .5, .4, 38 * punch(p)); return {bubble: '« BLOQUÉ ! »'}; },
  // 5 — RN : 0 impôt pour les moins de 30 ans
  bid_r2(t, p){ return bidShot(bidR2, p); },
  baker_confused(t, p){ M0(baker2); place(baker2, 0, 4, -.15, 'shock'); baker2.userData.head.rotation.z = .18; baker2.userData.armR.rotation.x = -1.9; baker2.userData.armR.rotation.z = -.5; faceC(baker2, .6, 9 - p * .6, .9); return {bubble: '« J\'ai 52 ans… »'}; },
  // 6 — retraites
  bid_l3(t, p){ return bidShot(bidL3, p); },
  bid_r3(t, p){ return bidShot(bidR3, p); },
  mayor_r_sweat(t, p){ M0(mayorR); place(mayorR, 0, 4, .15, 'side'); mayorR.position.x += Math.sin(t * 30) * .02; mayorR.userData.armR.rotation.x = -2.2 + Math.sin(t * 8) * .5; faceC(mayorR, .5, 8.4 - p * .5, .4); return {stamp: 'UN SECOND TEMPS'}; },
  baker_eye(t, p){ M0(baker2); place(baker2, 0, 4, .25, 'side'); faceC(baker2, -.4, 8.4 - p * .4, .9, 38 * punch(p, .04)); return {chipOverride: '🤨 « DANS UN SECOND TEMPS »'}; },
  // 7 — vendue en deux, le four au milieu
  sold_half(t, p){ M0(wall, borderBakery, soldL, soldR); cloudsMove(t); wallH(lerp(1.2, 6.2, Math.min(1, p * 1.6))); BK(); soldL.position.set(-2.4, 2.2, -2.9); soldR.position.set(2.4, 2.2, -2.9); soldL.rotation.set(0, 0, 0); soldR.rotation.set(0, 0, 0); cam(V(0, 4.6, 18 - p), V(0, 3.4, -3), 44); sunFollow(V(0, 0, -3)); return {stamp: 'VENDUE… EN DEUX'}; },
  oven_mid(t, p){ O0(); cam(V(.4, 3.4, 500 + 6.4 - p * .6), V(0, 2.4, 500 - 2.8), 42); return {chipOverride: '🔥 LE FOUR : PILE AU MILIEU'}; },
  mayors_glare(t, p){ O0(mayorL, mayorR); place(mayorL, -1.5, 500 - .4, Math.PI / 2 - .5, 'angry'); place(mayorR, 1.5, 500 - .4, -Math.PI / 2 + .5, 'angry'); mayorL.userData.armR.rotation.x = -1.4 + Math.sin(t * 6) * .2; mayorR.userData.armL.rotation.x = -1.4 + Math.cos(t * 6) * .2;
    cam(V(0, 3.9, 500 + 10.5 - p * .6), V(0, 2.9, 500 - 1), 40); return {bubble: '« C\'est MON bouton ! »'}; },
  paddles_wide(t, p){ M0(wall, mayorL, mayorR, padL, padR, ...reds.slice(0, 3), ...citizens.slice(0, 3)); wallH(1.2); place(mayorL, -1.8, 2, .3, 'angry'); place(mayorR, 1.8, 2, -.3, 'smug'); holdPaddle(mayorL, padL, 1, Math.sin(t * 6) > 0 ? 1 : .8); holdPaddle(mayorR, padR, 1, Math.cos(t * 6) > 0 ? 1 : .8);
    reds.slice(0, 3).forEach((c, i) => place(c, -3.2 - i * 1.3, -1.5, .2, 'happy')); citizens.slice(0, 3).forEach((c, i) => place(c, 3.2 + i * 1.3, -1.5, -.2, 'happy')); cam(V(0, 4.6, 16 - p), V(0, 3.4, 0), 44); sunFollow(V(0, 0, 0)); return {stamp: 'QUI DIT MIEUX ?'}; },
  knob_close(t, p){ O0(mayorL, mayorR); const k = ovenRoom.userData.knob; k.rotation.z = Math.sin(t * 9) * .5; place(mayorL, -1.7, 500 - 1.2, Math.PI / 2, 'angry'); place(mayorR, 1.7, 500 - 1.2, -Math.PI / 2, 'angry'); mayorL.userData.armR.rotation.x = -1.6; mayorR.userData.armL.rotation.x = -1.6;
    cam(V(.2, 3.1, 500 + 3.8 - p * .3), V(0, 2.8, 500 - 1.75), 42); return {stamp: 'BLOQUÉ'}; },
  // 8 — plus de pain
  empty_shelves(t, p){ O0(baker2); place(baker2, -1.2, 500 + .6, -.4, "scared"); cam(V(-2.6 + p * .6, 3.6, 500 + 9), V(-4.2, 2.6, 500 - 3), 44); return {stamp: 'PLUS DE PAIN'}; },
  queue_sad(t, p){ M0(wall, borderBakery, soldL, soldR, ...reds.slice(0, 4), ...citizens.slice(0, 4)); cloudsMove(t); wallH(6.2); BK(); soldL.position.set(-2.4, 2.2, -2.9); soldR.position.set(2.4, 2.2, -2.9);
    reds.slice(0, 4).forEach((c, i) => place(c, -1.4, -1 + i * 1.7, Math.PI, 'scared')); citizens.slice(0, 4).forEach((c, i) => place(c, 1.4, -1 + i * 1.7, Math.PI, 'scared')); cam(V(0, 5.6, 17 - p), V(0, 2.8, 0), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖 0 BAGUETTE'}; },
  // 9 — question
  q_face(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'angry'); place(mayorR, 1.1, 4, -.35, 'smug'); cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'BLOQUER OU DÉTAXER ?'}; },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
