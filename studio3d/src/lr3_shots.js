// ===================== LR partie 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const L0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function closeL(p, t, pr, mood, dx = .4){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.8, 5 - pr * .3), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); }
function sitL(p){ p.userData.legL.rotation.x = p.userData.legR.rotation.x = -1.45; p.position.y = .5; }
const M1 = lrMayors[0];
const SHOTS = {
  // 1 — trois prétendants
  town_lr3(t, p){ L0(M1, nextMayorL, centreMayorL); cloudsMove(t); place(M1, 0, 4, 0, 'angry'); place(nextMayorL, -3, 2, .5, 'smug'); place(centreMayorL, 3, 2, -.5, 'smug'); cam(V(lerp(18, 10, p), lerp(16, 8, p), 26), V(0, 2.5, 2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔵 VILLE LR · PARTIE 3'}; },
  m1_face3(t, p){ L0(M1); closeL(M1, t, p, 'scared'); return {bubble: 'EUX AUSSI ?!'}; },
  rivals(t, p){ L0(nextMayorL, centreMayorL); place(nextMayorL, -1.2, 0, .25, 'smug'); place(centreMayorL, 1.2, 0, -.25, 'smug'); cam(V(0, 3.8, 8.6 - p * .4), V(0, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'LE FAUTEUIL EST À NOUS'}; },
  // 2 — le dîner du doyen
  dinner_l3(t, p){ const ds = [nextMayorL, M1, elderL, lrMayors[1], centreMayorL]; L0(l3Table, ...ds); l3Table.position.set(0, 0, -1); ds.forEach((d, i) => { place(d, -4 + i * 2, -3.2, 0, i === 2 ? 'happy' : 'neutral'); sitL(d); d.userData.head.rotation.y = Math.sin(t * 1.5 + i) * .15; }); cam(V(1, 6.4, 12 - p), V(0, 3.4, -2), 42); sunFollow(V(0, 0, -2)); return {chipOverride: '🍽️ COMME CHEZ GÉRARD LARCHER'}; },
  elder_host(t, p){ L0(elderL); closeL(elderL, t, p, 'happy'); elderL.userData.armR.rotation.x = -1.8; return {bubble: 'METTEZ-VOUS D\'ACCORD'}; },
  // 3 — la primaire en deux tours
  cal_ret(t, p){ L0(calRet, M1); calRet.position.set(0, 5.6, -2); place(M1, 3.4, 0, -.4, 'happy'); M1.userData.armR.rotation.x = -2.4; cam(V(.3, 4.8, 15 - p * .6), V(0, 4.6, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ COMME RETAILLEAU'}; },
  m1_happy(t, p){ L0(M1); closeL(M1, t, p, 'happy'); M1.userData.armL.rotation.x = M1.userData.armR.rotation.x = -2.6; return {bubble: 'UNE PRIMAIRE !'}; },
  // 4 — le voisin refuse
  no_prim(t, p){ L0(noPrim, nextMayorL); noPrim.position.set(0, 5.6, -2); place(nextMayorL, 3.4, 0, -.4, 'angry'); nextMayorL.userData.armR.rotation.x = -1.6; cam(V(.3, 4.8, 15 - p * .6), V(0, 4.6, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🙅 COMME ÉDOUARD PHILIPPE'}; },
  next_face(t, p){ L0(nextMayorL); closeL(nextMayorL, t, p, 'angry'); nextMayorL.userData.armR.rotation.x = -1.6; nextMayorL.userData.armR.rotation.z = Math.sin(t * 8) * .3; return {bubble: 'PAS DE PRIMAIRE !'}; },
  next_smug(t, p){ L0(nextMayorL, centreMayorL); place(nextMayorL, -1.1, 0, .2, 'smug'); place(centreMayorL, 1.1, .3, -.2, 'side'); nextMayorL.userData.armL.rotation.x = -1.2; cam(V(0, 3.8, 8.4 - p * .4), V(0, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'JE DÉCIDERAI EN FÉVRIER'}; },
  elder_sad(t, p){ L0(elderL); closeL(elderL, t, p, 'scared'); return {bubble: 'DESSERT, QUELQU\'UN ?'}; },
  // 5 — rien du tout
  empty_plates(t, p){ const ds = [nextMayorL, M1, elderL, lrMayors[1], centreMayorL]; L0(l3Table, ...ds); l3Table.position.set(0, 0, -1); ds.forEach((d, i) => { place(d, -4 + i * 2, -3.2, 0, 'side'); sitL(d); }); cam(V(.4, 3.8, 3.8 - p * .3), V(0, 2.6, -1.6), 40); sunFollow(V(0, 0, -2)); return {stamp: 'RIEN DU TOUT'}; },
  quote_ret3(t, p){ L0(quoteRetL); quoteRetL.position.set(0, 5.6, -2); cam(V(0, 5.4, 15 - p * .6), V(0, 5.4, -2), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 6 — débat sans vote
  debate_board(t, p){ L0(debateBoard); debateBoard.position.set(0, 5.6, -2); cam(V(.3, 5.2, 14 - p * .6), V(0, 5.2, -2), 40); sunFollow(V(0, 0, 0)); return {}; },
  debate_wide(t, p){ L0(l3Podiums, M1, nextMayorL, centreMayorL); l3Podiums.position.set(0, 0, -1); place(M1, -4, -2.2, 0, 'angry'); place(nextMayorL, 0, -2.2, 0, 'smug'); place(centreMayorL, 4, -2.2, 0, 'smug'); [M1, nextMayorL, centreMayorL].forEach((c, i) => c.userData.armR.rotation.x = -1.8 - Math.sin(t * 6 + i) * .5); cam(V(0, 5.2, 20 - p), V(0, 3, -1), 46); sunFollow(V(0, 0, 0)); return {chipOverride: '🎤 ET À LA FIN… PERSONNE NE GAGNE'}; },
  // 7 — le RN attend
  rn_wait(t, p){ L0(gateRN, rnCand, l3Chair); gateRN.position.set(0, 4.6, -10); gateRN.rotation.set(0, 0, 0); l3Chair.position.set(0, 0, -6); l3Chair.rotation.set(0, 0, 0); place(rnCand, 0, -6, 0, 'smug'); sitL(rnCand); rnCand.position.y = .65; cam(V(3, 4.6, 6 - p), V(0, 3, -7), 42); sunFollow(V(0, 0, -6)); return {chipOverride: '⏳ PENDANT CE TEMPS…'}; },
  rn_face(t, p){ L0(rnCand, l3Chair); l3Chair.position.set(0, 0, 0); place(rnCand, 0, 0, 0, 'smug'); sitL(rnCand); rnCand.position.y = .65; rnCand.userData.head.rotation.y = Math.sin(t * 1.5) * .1; cam(V(.4, 4.1, 4.6 - p * .3), V(0, 3.8, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'PRENEZ VOTRE TEMPS'}; },
  // 8 — question
  question_lr3(t, p){ L0(M1, nextMayorL, centreMayorL, elderL); place(M1, -3, 3, .35, 'angry'); place(nextMayorL, 0, 3.6, 0, 'smug'); place(centreMayorL, 3, 3, -.35, 'smug'); place(elderL, 0, 1, 0, 'side'); cam(V(0, 4.6, 19 - p), V(0, 3.6, 2.4), 40); sunFollow(V(0, 0, 2)); return {bubble: 'PRIMAIRE OU CHACUN POUR SOI ?'}; },
  end_card(t, p){ L0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
