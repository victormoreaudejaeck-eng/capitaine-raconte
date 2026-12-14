// ===================== SMIC partie 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const S0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bShot = (b, p, stamp) => { S0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return stamp ? {stamp} : {}; };
const K0 = () => { joKiosk.position.set(0, 0, -3); joKiosk.rotation.set(0, 0, 0); };
const tentsAt = (n) => tents.slice(0, n).forEach((t, i) => { const s = [[2.6, 2.2], [-3.2, 4.4], [4.6, 5.6], [-5.6, 7], [1.2, 8.6], [-1.8, 10.4]][i]; t.position.set(s[0], 0, s[1]); t.rotation.y = (i % 2 ? -.3 : .25); });
const midnight = () => { sky.visible = false; clouds.visible = false; scene.background = new THREE.Color(0x3c3f86); scene.fog = null; hemi.intensity = 2.2; hemi.color.set(0xdfe4ff); sunLight.intensity = 1.2; sunLight.color.set(0xffe4c8); };
const SHOTS = {
  // 1 — on campe devant le Journal officiel
  jo_wide(t, p){ S0(joKiosk, tents[0], me); cloudsMove(t); K0(); tentsAt(1); place(me, -.6, 3.6, .15, 'happy'); me.userData.armR.rotation.x = -2.6; cam(V(3.5 - p * 1.2, 5.2, 17 - p), V(.4, 3.2, 0), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '⛺ PARTIE 3 : LE CAMPING'}; },
  me_tent(t, p){ S0(joKiosk, tents[0], me); K0(); tentsAt(1); place(me, -1.4, 3.2, .3, 'happy'); me.userData.armL.rotation.x = -1.2; faceC(me, 1.2, 7.8 - p * .5, .3); return {bubble: 'J\'ATTENDS LA HAUSSE !'}; },
  jo_sign(t, p){ S0(joKiosk); K0(); cam(V(-.8 + p * 1.2, 4.6, 9.4 - p * .5), V(0, 4.4, -1.4), 40); sunFollow(V(0, 0, -3)); return {}; },
  // 2 — trois hausses en 2026
  cal_jan(t, p){ setCal(0); return bShot(calBoard, p); },
  cal_jun(t, p){ setCal(1); return bShot(calBoard, p, p > .6 ? 'AUTOMATIQUE' : null); },
  cal_dec(t, p){ setCal(2); return bShot(calBoard, p); },
  me_party3(t, p){ S0(confetti, me); confettiAt(t); place(me, 0, 4, 0, 'happy'); me.position.y = Math.abs(Math.sin(t * 7)) * .3; me.userData.armR.rotation.x = me.userData.armL.rotation.x = -2.9; faceC(me, -.3, 8.8 - p * .5, .6); return {bubble: '3 HAUSSES EN 1 AN !'}; },
  // 3 — la quatrième : le 1er janvier
  me_count(t, p){ S0(joKiosk, me); K0(); place(me, 0, 3.6, 0, 'smug'); me.userData.armR.rotation.x = -2.2; me.userData.armR.rotation.z = -.2; faceC(me, -.5, 8 - p * .5, .3); return {bubble: 'ET DE QUATRE ?'}; },
  law_board(t, p){ return bShot(lawBoard, p); },
  tent_queue(t, p){ S0(joKiosk, ...tents, me, ...citizens.slice(0, 5)); cloudsMove(t); K0(); tentsAt(6); place(me, -1.4, 3.2, .15, 'happy'); citizens.slice(0, 5).forEach((c, i) => { const s = [[3.8, 3.6], [-4.6, 5.8], [6, 7.2], [-1.2, 7.4], [2.6, 10.2]][i]; place(c, s[0], s[1], -.2 + i * .1, 'happy'); }); cam(V(-8 + p * 3, 8.5, 22), V(0, 2.4, 3.5), 46); sunFollow(V(0, 0, 3)); return {chipOverride: '⛺ TOUTE LA VILLE CAMPE'}; },
  // 4 — le groupe d'experts
  experts_walk(t, p){ S0(joKiosk, ...experts, expSign); K0(); experts.forEach((e, i) => { place(e, -2.1 + i * 2.1, 1.6 + p * 3 + (i === 1 ? .5 : 0), 0, 'neutral'); bWalk(e, t + i * .3, .8); }); expSign.position.set(-3.7, 0, 1.4 + p * 3); expSign.rotation.set(0, .2, 0); cam(V(.6, 4.9, 17.5 - p), V(0, 3.2, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🧐 LE GROUPE D\'EXPERTS'}; },
  expert_face(t, p){ S0(experts[0]); place(experts[0], 0, 4, -.15, 'smug'); experts[0].userData.armR.rotation.x = -1.7; experts[0].userData.armR.rotation.z = .3; faceC(experts[0], -.5, 8.2 - p * .5); return {bubble: 'PAS DE COUP DE POUCE.'}; },
  formula_board(t, p){ return bShot(formulaBoard, p); },
  // 5 — Gérard, rattrapé
  gerard_face(t, p){ S0(gerard); cloudsMove(t); place(gerard, 0, 4, .1, 'scared'); gerard.userData.head.rotation.x = .1; faceC(gerard, .5, 8.2 - p * .5, .3); return {chipOverride: '👔 GÉRARD, JUSTE AU-DESSUS DU SMIC', bubble: 'ET MOI ?'}; },
  gauge_race(t, p){ S0(gauge); gauge.position.set(0, 0, 0); gauge.rotation.set(0, 0, 0); gaugeAt(1.2 + p * 3.1, 4.4); cam(V(.2, 3.8, 14.4 - p * .4), V(0, 3.6, 0), 40); sunFollow(V(0, 0, 0)); return p > .7 ? {stamp: 'RATTRAPÉ'} : {}; },
  gerard_caught(t, p){ S0(gerard, me); place(gerard, 1.1, 4, -.4, 'shock'); place(me, -1.1, 4, .4, 'happy'); me.userData.armR.rotation.x = -1.4; me.userData.armR.rotation.z = -.6; cam(V(0, 3.9, 12.6 - p * .8), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '📉 LE TASSEMENT DES SALAIRES'}; },
  // 6 — 31 décembre, minuit
  fireworks3(t, p){ S0(fwS, joKiosk, tents[0], me, ...citizens.slice(0, 4)); midnight(); fwSAt(t); K0(); tentsAt(1); place(me, -1.4, 3.2, Math.PI, 'happy'); citizens.slice(0, 4).forEach((c, i) => { place(c, 3 + i * 1.6, 4 + (i % 2), Math.PI, 'happy'); c.userData.armR.rotation.x = -2.8; }); cam(V(1, 2.6, 14 - p), V(0, 9, -8), 50); sunFollow(V(0, 0, 0)); return {chipOverride: '🎆 31 DÉCEMBRE, MINUIT'}; },
  me_open(t, p){ S0(fwS, me, joPage); midnight(); fwSAt(t); place(me, 0, 4, 0, 'happy'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -1.5; joPage.scale.setScalar(.4); joPage.position.set(.15, 2.45, 5.5); joPage.rotation.set(-.15, .1, 0); faceC(me, .7, 8.4 - p * .4, .2); return {bubble: 'ALORS ?!'}; },
  jo_page(t, p){ S0(joPage); joPage.scale.setScalar(1); joPage.position.set(0, 3, 4); joPage.rotation.set(0, 0, 0); cam(V(0, 3.05, 8.2 - p * .7), V(0, 3.05, 4), 40); sunFollow(V(0, 0, 4)); return p > .55 ? {stamp: 'DÉJÀ VERSÉE'} : {}; },
  // 7 — la chute
  me_shock3(t, p){ S0(me); place(me, 0, 4, -.1, 'shock'); faceC(me, .5, 8.2 - p * .5, .4, 38 * punch(p)); return {}; },
  gift_open(t, p){ S0(gift, me); gift.position.set(.4, 0, 6); gift.rotation.set(0, -.2, 0); gift.userData.lid.rotation.x = -1.9; place(me, -.8, 3.6, .3, 'scared'); me.userData.head.rotation.x = .45; cam(V(2.2, 4.4, 11.6 - p * .6), V(0, 2, 5.4), 40); sunFollow(V(0, 0, 5)); return {}; },
  gift_board(t, p){ return bShot(giftBoard, p); },
  me_sad3(t, p){ S0(joKiosk, tents[0], me); cloudsMove(t); K0(); tentsAt(1); place(me, -1.4, 3.6, .2, 'side'); me.userData.head.rotation.x = .3; faceC(me, .8, 8 - p * .5, .3); return {bubble: 'BON… ON REPLIE ?'}; },
  // 8 — question
  q_face(t, p){ S0(me, experts[0]); place(me, -1.1, 4, .4, 'angry'); place(experts[0], 1.1, 4, -.4, 'smug'); cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'PLUS ? OU DÉJÀ TROP ?'}; },
  end_card(t, p){ S0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
