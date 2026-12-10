// ===================== LR partie 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const L0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function closeL(p, t, pr, mood, dx = .4){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.8, 5 - pr * .3), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); }
const M1 = lrMayors[0], M2 = lrMayors[1];
const SHOTS = {
  // 1 — il faut UN candidat
  town_lr2(t, p){ L0(...lrMayors.slice(0, 10)); cloudsMove(t); lrMayors.slice(0, 10).forEach((c, i) => { place(c, (i % 2 ? 6.4 : -6.4), -24 + ((i * 6 + t * 2.4) % 40), i % 2 ? Math.PI : 0, 'smug'); bWalk(c, t + i, .9); }); cam(V(lerp(26, 16, p), lerp(26, 16, p), 30), V(0, 2, -4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔵 VILLE LR · PARTIE 2'}; },
  mayors_line2(t, p){ L0(...lrMayors); lrMayors.forEach((c, i) => { place(c, -13 + i * 2, 0, 0, i % 3 ? 'smug' : 'happy'); c.userData.armR.rotation.x = -2.6 * Math.max(0, Math.sin(t * 3 + i)); }); cam(V(lerp(-8, 8, p), 4, 10), V(lerp(-8, 8, p), 3, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'UN SEUL CANDIDAT ? MOI !'}; },
  mayor_close2(t, p){ L0(lrMayors[5]); closeL(lrMayors[5], t, p, 'smug'); return {bubble: 'MOI, LE N°6 !'}; },
  // 2 — le vote des adhérents
  vote_box(t, p){ const cs = lrMayors.slice(2, 7); L0(l2Urne, ...cs); l2Urne.position.set(0, 0, -2); cs.forEach((c, i) => place(c, 0, 1 + i * 1.6 - p * 1.6, Math.PI, 'neutral')); l2Urne.userData.env.position.y = 3.5 - (p % .5) * 2; cam(V(2.2, 4.4, -8.5 + p * .5), V(0, 2.8, 2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ VOTE DES ADHÉRENTS'}; },
  desig_board(t, p){ L0(desigBoard, M1); desigBoard.position.set(0, 5.2, 0); desigBoard.rotation.set(0, 0, 0); place(M1, 3.6, 3, -.3, 'happy'); M1.userData.armR.rotation.x = -2.8; cam(V(.3, 4.6, 15.5 - p * .6), V(0, 4.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📋 COMME RETAILLEAU, 19 AVRIL 2026'}; },
  winner_face(t, p){ L0(M1); closeL(M1, t, p, 'happy'); M1.userData.armR.rotation.x = -2.8; M1.userData.armL.rotation.x = -2.8; return {bubble: 'ENCORE 74 % !'}; },
  // 3 — le vote blanc
  blank_vote(t, p){ L0(M2, l2Urne, blankBallot); l2Urne.position.set(0, 0, -1.6); place(M2, 0, 0, Math.PI, 'angry'); M2.userData.armR.rotation.x = -1.6; blankBallot.position.set(1.4, 2.6 - p * .3, -1.0); blankBallot.rotation.set(0, Math.PI, 0); cam(V(1.6, 4.6, -6.5 + p * .3), V(0, 3.6, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'VOTE BLANC'}; },
  dupes_face(t, p){ L0(M2); closeL(M2, t, p, 'angry'); return {bubble: '« UN JEU DE DUPES » !'}; },
  others_look(t, p){ const cs = lrMayors.slice(2, 6); L0(...cs); cs.forEach((c, i) => place(c, -3 + i * 2, 0, [.4, .2, -.2, -.4][i], i % 2 ? 'side' : 'shock')); cam(V(0, 4.3, 12 - p * .5), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ COMME WAUQUIEZ'}; },
  // 4 — « savoir se retirer »
  whisper(t, p){ L0(M1, M2); place(M1, -1.1, 0, .6, 'smug'); place(M2, 1.1, 0, -.6, 'side'); M2.userData.armR.rotation.x = -1.4; cam(V(.4, 4, 8 - p * .5), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'IL FAUT SAVOIR SE RETIRER…'}; },
  hand_next(t, p){ L0(M2, nextMayorL); place(M2, -1.4, 0, Math.PI / 2.4, 'happy'); place(nextMayorL, 1.4, 0, -Math.PI / 2.4, 'smug'); M2.userData.armR.rotation.x = -1.4; nextMayorL.userData.armR.rotation.x = -1.4 + Math.sin(t * 8) * .15; cam(V(.3, 4.2, 11 - p * .5), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🤝 COMME AVEC PHILIPPE, JUILLET 2026'}; },
  winner_shock(t, p){ L0(M1); closeL(M1, t, p, 'shock'); return {bubble: 'ME RETIRER ? JAMAIS !'}; },
  // 5 — sous les 10 %
  poll_board(t, p){ L0(pollBoard, M1); pollBoard.position.set(0, 5.2, 0); pollBoard.rotation.set(0, 0, 0); place(M1, 3.6, 3, -.3, 'scared'); cam(V(.3, 4.6, 17.5 - p * .6), V(0, 4.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📉 LES SONDAGES'}; },
  sad_face(t, p){ L0(M1); closeL(M1, t, p, 'scared'); M1.userData.head.rotation.x = .2; return {}; },
  // 6 — le doyen propose une primaire
  elder_prop(t, p){ L0(podium, elderL, ...lrMayors.slice(2, 6)); place(elderL, 0, -14.4, 0, 'happy'); elderL.position.y = 1; elderL.userData.armR.rotation.x = -2.4; lrMayors.slice(2, 6).forEach((c, i) => place(c, [-6.5, -4, 4, 6.5][i], -9, Math.PI, 'neutral')); cam(V(0, 5.4, -2 - p), V(0, 4.4, -14), 42); sunFollow(V(0, 0, -12)); return {bubble: 'UNE PRIMAIRE !'}; },
  elder_face(t, p){ L0(elderL); closeL(elderL, t, p, 'happy'); return {chipOverride: '👴 COMME GÉRARD LARCHER'}; },
  // 7 — 14 candidats
  all_hands(t, p){ L0(...lrMayors); lrMayors.forEach((c, i) => { place(c, -13 + i * 2, (i % 2) * 1.2, 0, 'happy'); c.userData.armR.rotation.x = -2.9; c.position.y = Math.abs(Math.sin(t * 7 + i)) * .25; }); cam(V(0, 7, 24 - p * 2), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {stamp: '14 CANDIDATS'}; },
  prim_board(t, p){ L0(primBoard); primBoard.position.set(0, 5.2, 0); primBoard.rotation.set(0, 0, 0); cam(V(.3, 4.8, 13.5 - p * .6), V(0, 4.6, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  ballot_long(t, p){ L0(primBallot); primBallot.position.set(0, 4, 0); primBallot.rotation.set(0, 0, 0); cam(V(0, lerp(5.0, 3.0, p), 4.4), V(0, lerp(4.9, 3.0, p), 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 8 — le RN attend
  gate_rn(t, p){ L0(gateRN, ...lrMayors.slice(0, 6)); gateRN.position.set(2.6, 4.6, -10); gateRN.rotation.set(0, -.15, 0); lrMayors.slice(0, 6).forEach((c, i) => { place(c, -6.5 + (i % 3) * 2.4, 1 + Math.floor(i / 3) * 2.2, (i % 2 ? 1 : -1) * .5, 'angry'); c.userData.armR.rotation.x = -2.4 - Math.sin(t * 9 + i) * .4; }); cam(V(.5, 5.6, 17 - p), V(-.5, 3, -3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📊 PENDANT CE TEMPS…'}; },
  fight_face(t, p){ L0(lrMayors[7]); closeL(lrMayors[7], t, p, 'angry'); return {bubble: 'C\'EST MOI !'}; },
  // 9 — question
  question_lr2(t, p){ L0(M1, M2, elderL); place(M1, -2.6, 3, .35, 'smug'); place(M2, 2.6, 3, -.35, 'angry'); place(elderL, 0, 1.6, 0, 'side'); cam(V(0, 4.4, 19 - p), V(0, 3.4, 2.4), 40); sunFollow(V(0, 0, 2)); return {bubble: 'PRIMAIRE OU UN SEUL CHEF ?'}; },
  end_card(t, p){ L0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
