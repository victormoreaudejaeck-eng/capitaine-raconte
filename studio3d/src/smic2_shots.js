// ===================== SMIC partie 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const S0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bShot = (b, p, stamp) => { S0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return stamp ? {stamp} : {}; };
const holdPhone = (q) => { q.userData.armR.rotation.x = -1.5; q.userData.armL.rotation.x = -1.5; q.updateMatrixWorld(true); const w = q.localToWorld(V(0, 2.9, 1.1)); phone.position.copy(w); phone.rotation.set(-.15, q.rotation.y + Math.PI, 0); };
const SHOTS = {
  // 1 — il manque un centime → cagnotte
  me_sad2(t, p){ S0(me); cloudsMove(t); place(me, 0, 4, 0, 'scared'); me.userData.head.rotation.x = .25; faceC(me, .4, 8.4 - p * .5); return {chipOverride: '🥐 PARTIE 2 : LA CAGNOTTE', bubble: 'UN CENTIME…'}; },
  phone_launch(t, p){ S0(me, phone); setPot(0); place(me, 0, 4, 0, 'happy'); me.userData.head.rotation.x = .2; holdPhone(me); phone.scale.setScalar(.55); phone.position.set(1.05, 2.9, 5.4); phone.rotation.set(-.2, Math.PI - .5, 0); faceC(me, .9, 8.4 - p * .5, .2); return {bubble: 'UNE CAGNOTTE !'}; },
  phone_close(t, p){ S0(phone); setPot(0); phone.scale.setScalar(1); phone.position.set(0, 3, 4); phone.rotation.set(0, 0, 0); cam(V(0, 3.1, 7.4 - p * .5), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '📱 EN LIGNE'}; },
  // 2 — la France donne
  crowd_give(t, p){ S0(coinRain, ...citizens.slice(0, 8)); coinRainAt(t); citizens.slice(0, 8).forEach((c, i) => { place(c, -5.4 + (i % 4) * 3.6, -1 + Math.floor(i / 4) * 3, 0, 'happy'); c.userData.armR.rotation.x = -2.8; c.position.y = Math.abs(Math.sin(t * 6 + i)) * .25; }); cam(V(0, 4.6, 15 - p), V(0, 3.2, 1), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🪙 TOUTE LA FRANCE DONNE'}; },
  coin_rain(t, p){ S0(coinRain, me); coinRainAt(t); place(me, 0, 0, 0, 'shock'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -2.9; faceC(me, -.4, 8.6 - p * .4, .6); return {}; },
  pot_board(t, p){ setPot(Math.min(3, 1 + Math.floor(p * 3))); return bShot(potBoard, p); },
  // 3 — le trimestre anti-inflation
  minister_tv(t, p){ S0(presser, minister); presser.position.set(0, 0, 0); presser.rotation.set(0, 0, 0); place(minister, 0, -.8, 0, 'smug'); minister.userData.armR.rotation.x = -1.2 + Math.sin(t * 4) * .3; cam(V(.4, 4.2, 12.5 - p * .8), V(0, 3.6, -.6), 42); sunFollow(V(0, 0, 0)); return {}; },
  minister_face(t, p){ S0(minister); place(minister, 0, 4, 0, 'happy'); minister.userData.armR.rotation.x = -1.6; minister.userData.armR.rotation.z = -.3; faceC(minister, -.4, 8.2 - p * .5); return {bubble: '« Prix bas garantis ! »'}; },
  list_board(t, p){ return bShot(listBoard, p); },
  // 4 — pas le croissant
  list_close(t, p){ S0(listBoard); listBoard.position.set(0, 0, 0); cam(V(.2, 3.2, 11 - p * .4), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'PAS LE CROISSANT'}; },
  me_shock(t, p){ S0(me); place(me, 0, 4, -.1, 'shock'); faceC(me, .5, 8.2 - p * .5, .4, 38 * punch(p)); return {}; },
  // 5 — le chèque
  cheque_board(t, p){ return bShot(chequeBoard, p); },
  me_cheque(t, p){ S0(me, chequeS); place(me, 0, 4, 0, 'happy'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -1.5; chequeS.scale.setScalar(.6); chequeS.position.set(1.05, 2.9, 5.4); chequeS.rotation.set(-.1, -.35, Math.sin(t * 5) * .05); faceC(me, .3, 8.6 - p * .4, .2); return {bubble: '100 € !'}; },
  tag_croissant(t, p){ S0(bakery, tagCroissant, citizens[3]); place(citizens[3], -16.6, 30, Math.PI / 2, 'smug'); citizens[3].userData.armR.rotation.x = -1.6; tagCroissant.position.set(-15.3, 3.0, 30.8); tagCroissant.rotation.set(0, Math.PI / 2, 0); cam(V(-9.5 + p * .4, 3.3, 31.0), V(-15.5, 3.0, 30.6), 42); sunFollow(V(-16, 0, 30)); return {chipOverride: '🥐 LE LENDEMAIN…'}; },
  tag_close2(t, p){ S0(tagCroissant); tagCroissant.position.set(0, 3, 4); tagCroissant.rotation.set(0, 0, 0); cam(V(0, 3, 7.4 - p * .5), V(0, 3, 4), 40); sunFollow(V(0, 0, 4)); return {stamp: '+1 CENTIME'}; },
  // 6 — la prime facultative
  prime_board(t, p){ return bShot(primeBoard, p); },
  boss_face(t, p){ S0(boss); place(boss, 0, 4, .15, 'smug'); boss.userData.armR.rotation.x = -1.8; boss.userData.armR.rotation.z = -.4; faceC(boss, .5, 8.2 - p * .5); return {bubble: '« Non. »'}; },
  me_sigh(t, p){ S0(me, boss); place(me, -1.1, 4, .45, 'scared'); place(boss, 1.1, 4, -.45, 'smug'); cam(V(0, 3.9, 13 - p * .8), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {stamp: 'FACULTATIVE'}; },
  // 7 — le vrai coup de pouce
  smic_board(t, p){ return bShot(smicBoard, p); },
  me_party(t, p){ S0(confetti, me); confettiAt(t); place(me, 0, 4, 0, 'happy'); me.position.y = Math.abs(Math.sin(t * 7)) * .3; me.userData.armR.rotation.x = me.userData.armL.rotation.x = -2.9; faceC(me, .3, 8.8 - p * .5, .6); return {bubble: '+1,6 % !!!'}; },
  // 8 — la chute
  bakery_run(t, p){ S0(bakery, me); cloudsMove(t); place(me, -6 - p * 8, 31.5 - p * .5, -Math.PI / 2, 'happy'); bWalk(me, t, 1.6); cam(V(-2, 4.2, 40 - p * 2), V(-12, 2.6, 30), 44); sunFollow(V(-12, 0, 30)); return {}; },
  minister_chart(t, p){ const r = bShot(chartBoard, p); r.chipOverride = '📈 MERCI LA CAGNOTTE'; return r; },
  minister_smug(t, p){ S0(minister); place(minister, 0, 4, -.2, 'smug'); minister.userData.armL.rotation.x = -2.9; faceC(minister, .5, 8.2 - p * .5, .4, 38 * punch(p, .04)); return {bubble: '« Le pouvoir d\'achat monte ! »'}; },
  // 9 — question
  q_face(t, p){ S0(me, minister); place(me, -1.1, 4, .4, 'angry'); place(minister, 1.1, 4, -.4, 'smug'); cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'PRIMES OU SALAIRES ?'}; },
  end_card(t, p){ S0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
