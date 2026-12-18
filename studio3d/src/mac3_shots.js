// ===================== Macron 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const D0 = (...x) => { townLook(); only(m3Room, m3Table, ...x); scene.background = new THREE.Color(0xf2e2c4); scene.fog = null; m3Table.position.set(-400, 0, -1); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function face(who, t, p, mood, dx = .3){ place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
function sit(p){ p.userData.legL.rotation.x = p.userData.legR.rotation.x = -1.45; p.position.y = .5; }
const DINERS = () => [guest4, oldAdj, host3, youngAdj, guest3];
function seatAll(t, moods){ DINERS().forEach((d, i) => { place(d, -403.6 + i * 1.8, -3.2, 0, moods[i]); sit(d); d.userData.head.rotation.y = Math.sin(t * 1.5 + i) * .12; }); }
function quoteShot(q, t, p){ M0(q); q.position.set(0, 7.2, -4); cam(V(0, 7, 17 - p * .8), V(0, 7, -4), 40); sunFollow(V(0, 0, -4)); }
const SHOTS = {
  // 1 — qui se retire ?
  town_m3(t, p){ const cs = citizens.slice(0, 6); M0(...cs, ...cars, oldAdj, youngAdj); cloudsMove(t); cs.forEach((c, i) => { place(c, (i % 2 ? 6.4 : -6.4), -24 + ((i * 8 + t * 2.4) % 40), i % 2 ? Math.PI : 0, 'neutral'); bWalk(c, t + i, .9); }); cars.forEach((c, i) => { c.position.set(i % 2 ? 2.4 : -2.4, 0, -60 + ((t * 8 + i * 30) % 120)); c.rotation.y = i % 2 ? Math.PI : 0; });
    place(oldAdj, -1.4, 6, -Math.PI / 2, 'angry'); place(youngAdj, 1.4, 6, Math.PI / 2, 'angry'); cam(V(lerp(24, 14, p), lerp(24, 14, p), 40), V(0, 2, 4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔁 LES DEUX HÉRITIERS · PARTIE 3'}; },
  heirs_face_off(t, p){ M0(oldAdj, youngAdj); place(oldAdj, -1.3, 0, Math.PI / 2 - .55, 'angry'); place(youngAdj, 1.3, 0, -Math.PI / 2 + .55, 'angry'); oldAdj.userData.armR.rotation.x = -1.4 - Math.sin(t * 6) * .2; youngAdj.userData.armL.rotation.x = -1.4 - Math.sin(t * 6 + 1) * .2; cam(V(.2, 3.9, 9.6 - p * .5), V(0, 3.1, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'RETIRE-TOI !'}; },
  old_face3(t, p){ M0(oldAdj); face(oldAdj, t, p, 'smug'); return {bubble: 'TOI D\'ABORD'}; },
  young_face3(t, p){ M0(youngAdj); face(youngAdj, t, p, 'smug', -.3); return {bubble: 'NON, TOI !'}; },
  // 2 — le dîner du 30 novembre
  dinner_sign(t, p){ D0(...DINERS()); seatAll(t, ['neutral', 'smug', 'happy', 'smug', 'neutral']); cam(V(-400, 7.4, 11 - p * .8), V(-400, 9.4, -7.9), 42); sunFollow(V(-400, 0, -2)); return {chipOverride: '🍽️ COMME CHEZ GÉRARD LARCHER'}; },
  dinner_wide(t, p){ D0(...DINERS()); seatAll(t, ['neutral', 'smug', 'happy', 'smug', 'neutral']); cam(V(-398.5 - p * 2, 6.2, 12 - p), V(-400, 3, -2), 42); sunFollow(V(-400, 0, -2)); return {chipOverride: '🍽️ 30 NOVEMBRE 2026'}; },
  dinner_guests(t, p){ D0(...DINERS()); seatAll(t, ['side', 'angry', 'happy', 'angry', 'side']); const x = -400 + lerp(-3.2, 3.2, p); cam(V(x, 4.4, 3.6), V(x, 3.7, -3.2), 40); sunFollow(V(-400, 0, -2)); return {}; },
  // 3 — rien du tout
  plates_close(t, p){ D0(...DINERS()); seatAll(t, ['side', 'neutral', 'happy', 'neutral', 'side']); cam(V(-399.4, 3.1, 2.8 - p * .3), V(-400, 2.5, -1.5), 40); sunFollow(V(-400, 0, -2)); return {stamp: 'RIEN DU TOUT'}; },
  quote_retailleau(t, p){ quoteShot(quoteRet, t, p); return {}; },
  guest_face(t, p){ M0(guest3); face(guest3, t, p, 'angry'); return {bubble: 'ON EST VENUS POUR ÇA ?'}; },
  // 4 — primaire : oui / non
  primary_board(t, p){ M0(m3Prim, oldAdj, youngAdj); m3Prim.position.set(0, 0, -3); place(youngAdj, -2.6, 1, .3, 'happy'); youngAdj.userData.armR.rotation.x = -2.6; place(oldAdj, 2.6, 1, -.3, 'angry'); oldAdj.userData.armL.rotation.x = -1.4; cam(V(0, 5, 15 - p), V(0, 4.3, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ ATTAL : OUI · PHILIPPE : NON'}; },
  old_no(t, p){ M0(oldAdj); face(oldAdj, t, p, 'angry'); oldAdj.userData.armR.rotation.x = -1.6; oldAdj.userData.armR.rotation.z = Math.sin(t * 8) * .3; return {bubble: 'PAS DE PRIMAIRE !'}; },
  young_shrug(t, p){ M0(youngAdj); face(youngAdj, t, p, 'side', -.3); youngAdj.userData.armL.rotation.z = .9; youngAdj.userData.armR.rotation.z = -.9; return {bubble: 'ALORS… PAS DE PRIMAIRE'}; },
  quote_attal(t, p){ quoteShot(quoteAtt, t, p); return {}; },
  // 5 — les ego ont tué la primaire
  ego_balloons(t, p){ M0(egoOld, egoYoung, m3Urn); egoOld.position.set(-3.4, 10 + Math.sin(t * 1.4) * .4, -4); egoYoung.position.set(3.4, 10.4 + Math.sin(t * 1.4 + 1) * .4, -4); egoOld.rotation.set(0, .15, Math.sin(t) * .05); egoYoung.rotation.set(0, -.15, -Math.sin(t) * .05); m3Urn.position.set(0, 0, -3); m3Urn.scale.set(1, 1, 1); cam(V(0, 7.5, 20 - p), V(0, 6.8, -4), 44); sunFollow(V(0, 0, -3)); return {chipOverride: '🎈 14 DÉC. : « LES EGO ONT TUÉ LA PRIMAIRE »'}; },
  urn_squash(t, p){ M0(egoOld, egoYoung, m3Urn); const k = easeOut(Math.min(1, p * 1.5)); egoOld.position.set(lerp(-3.4, -1.3, k), lerp(10, 4.9, k), -3); egoYoung.position.set(lerp(3.4, 1.3, k), lerp(10.4, 4.9, k), -3); egoOld.rotation.set(0, .15, 0); egoYoung.rotation.set(0, -.15, 0); m3Urn.position.set(0, 0, -1); m3Urn.scale.set(1 + k * .3, lerp(1, .18, k), 1 + k * .3); cam(V(.4, 4.2, 9.5 - p * .5), V(0, 3.2, -2), 44); sunFollow(V(0, 0, -2)); return {stamp: 'PRIMAIRE ÉCRASÉE'}; },
  ego_close(t, p){ M0(egoYoung); egoYoung.position.set(0, 6, -2); egoYoung.rotation.set(0, Math.sin(t) * .1, 0); cam(V(.4, 6.2, 8.5 - p * .6), V(0, 6, -2), 40); sunFollow(V(0, 0, -2)); return {}; },
  young_stays(t, p){ M0(youngAdj, posterYoung); posterYoung.position.set(0, 0, -3); face(youngAdj, t, p, 'smug'); return {bubble: 'JE RESTE CANDIDAT'}; },
  // 6 — pile ou face
  coin_flip(t, p){ const cs = citizens.slice(0, 4); M0(m3Coin, oldAdj, youngAdj, ...cs); place(oldAdj, -2.2, 1.5, .4, 'shock'); place(youngAdj, 2.2, 1.5, -.4, 'shock'); cs.forEach((c, i) => place(c, [-4.6, -3.6, 3.6, 4.6][i], -1.5, [.6, .4, -.4, -.6][i], 'neutral'));
    m3Coin.position.set(0, 3 + Math.sin(p * Math.PI) * 4, 0); m3Coin.rotation.set(t * 14, 0, 0); cam(V(0, 4.6, 11 - p * .5), V(0, 4.4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🪙 PILE OU FACE'}; },
  coin_air(t, p){ M0(m3Coin); m3Coin.position.set(0, 9, 0); m3Coin.rotation.set(t * 10, .3, 0); cam(V(1.6, 8.4, 5.8), V(0, 9, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  coin_edge(t, p){ M0(m3Coin); const w = Math.sin(t * 9) * .06 * (1 - p); m3Coin.position.set(0, 1.5, 0); m3Coin.rotation.set(w, .55, Math.PI / 2); cam(V(2.4, 1.9, 3.8 - p * .4), V(0, 1.4, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'SUR LA TRANCHE'}; },
  heirs_shock3(t, p){ M0(oldAdj, youngAdj, m3Coin); m3Coin.position.set(0, 1.5, -1.8); m3Coin.rotation.set(0, .55, Math.PI / 2); place(oldAdj, -1.4, 0, .3, 'shock'); place(youngAdj, 1.4, 0, -.3, 'shock'); oldAdj.userData.head.rotation.x = youngAdj.userData.head.rotation.x = .25; cam(V(0, 3.8, 7.6 - p * .4), V(0, 3.0, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'EN MÊME TEMPS ?!'}; },
  // 7 — question
  question_m3(t, p){ M0(oldAdj, youngAdj, citizens[0], m3Prim); m3Prim.position.set(0, 0, -5); place(oldAdj, -2.4, 3.6, .3, 'angry'); place(youngAdj, 2.4, 3.6, -.3, 'smug'); place(citizens[0], 0, 4.4, 0, 'side'); cam(V(0, 4.8, 18 - p), V(0, 3.8, 3), 40); sunFollow(V(0, 0, 3)); return {bubble: 'PRIMAIRE OU 1ER TOUR ?'}; },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
