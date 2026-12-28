// ===================== CHOCOLATINE PARTIE 6 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const C6 = (...extra) => { cLook(); only(sky, town, clouds, statue, ...extra); alarm(false, 0); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; butter.userData.ice.visible = true; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
function cu6(p, t, pr, mood, d = 6.3, dx = .4){ place(p, 0, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.95, 4 + d - pr * .3), V(0, 3.6, 4), 40); sunFollow(V(0, 0, 4)); }
function brd6(b, pr, who, mood){ C6(b, ...(who ? [who] : [])); atB(b, 0, 0); if (who){ place(who, 2.6, 2.6, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(-.3, 4.4, 12 - pr * .6), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); }
function juryShot(p, who, moods){ atB(juryTable, 0, 0); who.forEach((c, i) => place(c, -2 + i * 2, -1.2, 0, moods[i])); }
const SHOTS = {
  // 1 — la règle
  rule_board(t, p){ brd6(ruleBoard, p, mayorC, 'happy'); cloudsMove(t); return {chipOverride: '🥐 PARTIE 6 : APPLIQUER LE TRAITÉ'}; },
  jury_real(t, p){ const fs = folk.slice(0, 3); C6(juryTable, ...fs); juryShot(p, fs, ['happy', 'side', 'happy']); for (let i = 0; i < 3; i++) juryTable.userData['c' + i].visible = false; cam(V(.4, 4.2, 10 - p * .6), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👅 DES GOÛTEURS INDÉPENDANTS'}; },
  me_face6(t, p){ C6(me); cu6(me, t, p, 'happy'); return {bubble: 'ÇA, C\'EST JUSTE'}; },
  // 2 — les cousins
  mayorB_smug(t, p){ C6(mayorB); cu6(mayorB, t, p, 'smug'); mayorB.userData.armR.rotation.x = -2.4; return {bubble: 'J\'AI UN MEILLEUR JURY'}; },
  jury_cousins(t, p){ C6(juryTable, ...cousins); juryShot(p, cousins, ['smug', 'smug', 'smug']); for (let i = 0; i < 3; i++){ const c = juryTable.userData['c' + i]; c.visible = true; c.position.y = 3.6 + Math.max(0, Math.sin(t * 4 + i)) * .2; } cam(V(.4, 4.4, 10.5 - p * .6), V(0, 3.2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👨‍👨‍👦 LE NOUVEAU JURY'}; },
  cousin_face(t, p){ C6(cousins[1]); cu6(cousins[1], t, p, 'smug'); cousins[1].userData.armR.rotation.x = -2.6; return {bubble: 'VINGT SUR VINGT !'}; },
  score_board(t, p){ brd6(scoreBoard, p, cousins[0], 'smug'); return {chipOverride: '🏆 TOUS SES CROISSANTS'}; },
  mayorC_shock(t, p){ C6(mayorC); cu6(mayorC, t, p, 'shock', 6.3, -.4); return {bubble: 'SES COUSINS ?!'}; },
  // 3 — la cour
  court_wide(t, p){ C6(court6, judge6, mayorB, gavel6); atB(court6, 0, 0); place(judge6, 0, -.9, 0, 'angry'); judge6.position.y = .9; place(mayorB, 1.8, 4, Math.PI - .3, 'scared'); gavel6.position.set(-1.2, 3.1 + Math.abs(Math.sin(t * 5)) * .4, 0); cam(V(-3.4, 4.6, 12 - p * .6), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⚖️ LES AUTRES VILLES PORTENT PLAINTE'}; },
  pl_board(t, p){ brd6(plBoard, p, judge6, 'angry'); return {chipOverride: '🇵🇱 ÇA S\'EST VRAIMENT PASSÉ'}; },
  judge_face6(t, p){ C6(judge6, court6); atB(court6, 0, -2); cu6(judge6, t, p, 'angry'); return {bubble: 'UN MILLION PAR JOUR'}; },
  // 4 — la Hongrie
  hu_board6(t, p){ brd6(huBoard6, p, mayorP, 'shock'); return {chipOverride: '🇭🇺 ET PAS QU\'UNE FOIS'}; },
  mayorP_face6(t, p){ C6(mayorP); cu6(mayorP, t, p, 'smug'); return {bubble: 'ET ÇA TOURNE, CHAQUE JOUR'}; },
  mayorB_shock6(t, p){ C6(mayorB); cu6(mayorB, t, p, 'shock', 6.3, -.4); return {bubble: 'UN MILLION ?!'}; },
  // 5 — l'astreinte
  ast_board(t, p){ brd6(astBoard, p, mayorC, 'smug'); return {chipOverride: '🥐 ICI, C\'EST EN CROISSANTS'}; },
  croissant_wait(t, p){ C6(mayorC, basket6); place(mayorC, 0, 4, 0, 'angry'); basket6.position.set(.9, 2.4, 5.2); cam(V(.4, 3.95, 10.3 - p * .3), V(0, 3.2, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'TOUJOURS RIEN…'}; },
  mayorB_refuse(t, p){ C6(mayorB); cu6(mayorB, t, p, 'angry'); mayorB.userData.armR.rotation.x = -1.5; mayorB.userData.armR.rotation.z = Math.sin(t * 8) * .4; return {bubble: 'PAS UN CROISSANT !'}; },
  // 6 — le beurre gelé
  trucks_stop(t, p){ C6(...trucks.slice(0, 3), iceSign, couqueSign); trucks.slice(0, 3).forEach((tr, i) => { tr.position.set(-4 + i * 4, 0, 6); tr.rotation.y = 0; }); iceSign.position.set(0, 6.4, 9.5); couqueSign.position.set(5.5, 0, -2); cam(V(6, 6, 22 - p), V(0, 3, 6), 42); sunFollow(V(0, 0, 6)); return {chipOverride: '🚚 LIVRAISONS DE BEURRE : STOP'}; },
  butter_ice(t, p){ C6(butter, iceSign); atB(butter, 0, 0); iceSign.position.set(0, 3.4, .5); cam(V(.4, 2.6, 7 - p * .5), V(0, 1.6, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  freeze_board(t, p){ brd6(freezeBoard, p, mayorP, 'smug'); return {chipOverride: '❄️ COMME LES FONDS EUROPÉENS'}; },
  baker_sad6(t, p){ C6(baker); cu6(baker, t, p, 'scared'); return {bubble: 'SANS BEURRE, PAS DE CROISSANT'}; },
  // 7 — le dégel
  mayorB_promise(t, p){ C6(mayorB); cu6(mayorB, t, p, 'happy'); mayorB.userData.armR.rotation.x = -2.8; return {bubble: 'PROMIS : UNE RÉFORME !'}; },
  unfreeze(t, p){ C6(butter, mayorC, mayorP); atB(butter, 0, 0); butter.userData.ice.visible = false; place(mayorC, -3, 2, .4, 'happy'); place(mayorP, 3, 2, -.4, 'happy'); cam(V(.4, 4, 11 - p * .6), V(0, 2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '☀️ ON DÉGÈLE LE BEURRE'}; },
  puddle_close(t, p){ C6(puddle, mayorB); puddle.position.set(0, .04, 0); puddle.scale.setScalar(.6 + p * .4); place(mayorB, 0, -3.2, 0, 'shock'); cam(V(.4, 5.2, 8.5 - p * .4), V(0, 2.2, -1.4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🫠 TROP TARD : FONDU'}; },
  me_shrug6(t, p){ C6(me); cu6(me, t, p, 'side'); const u = me.userData; u.armL.rotation.z = .9; u.armR.rotation.z = -.9; return {bubble: 'BON… ON FAIT DES TARTINES'}; },
  // 8 — question
  q6(t, p){ C6(summit, mayorC, mayorB, mayorP); atB(summit, 0, 0); place(mayorC, -2.4, -1.6, .15, 'side'); place(mayorB, 0, -1.9, 0, 'scared'); place(mayorP, 2.4, -1.6, -.15, 'side'); cam(V(1.2, 5.4, 10.5 - p), V(0, 3.4, -2), 42); sunFollow(V(0, 0, 0)); return {bubble: 'COUPER LES FONDS ?'}; },
  end_card(t, p){ C6(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
