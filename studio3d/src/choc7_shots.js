// ===================== CHOCOLATINE PARTIE 7 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const C7 = (...extra) => { cLook(); only(sky, town, clouds, statue, ...extra); alarm(false, 0); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; butter.userData.ice.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
function cu7(p, t, pr, mood, d = 6.3, dx = .4){ place(p, 0, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.95, 4 + d - pr * .3), V(0, 3.6, 4), 40); sunFollow(V(0, 0, 4)); }
function brd7(b, pr, who, mood){ C7(b, ...(who ? [who] : [])); atB(b, 0, 0); if (who){ place(who, 2.6, 2.6, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(-.3, 4.4, 12 - pr * .6), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  // 1 — on s'en va
  couque_wide7(t, p){ C7(couqueSign, mayorB, ...folk.slice(0, 4)); cloudsMove(t); couqueSign.position.set(-3, 0, -2); couqueSign.rotation.y = 0; place(mayorB, 1, 1.6, -.2, 'angry'); mayorB.userData.armR.rotation.x = -2.8; folk.slice(0, 4).forEach((f, i) => place(f, (i % 2 ? 1 : -1) * (4 + Math.floor(i / 2) * 1.6), 2.4 + Math.floor(i / 2) * 1.4, (i % 2 ? -1 : 1) * 1.9, 'happy')); cam(V(.6, 5.4, 14 - p), V(0, 3, 0), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🥐 PARTIE 7 : LE « COUQUEXIT »'}; },
  folk_cheer7(t, p){ C7(folk[2]); cu7(folk[2], t, p, 'happy', 6.3, -.4); folk[2].userData.armR.rotation.x = -2.8; return {bubble: 'ON EST LIBRES !'}; },
  mayorB_face7(t, p){ C7(mayorB); cu7(mayorB, t, p, 'angry'); mayorB.userData.armR.rotation.x = -2.8; return {bubble: 'ON QUITTE L\'UNION !'}; },
  vote_sign7(t, p){ C7(voteSign7, ...folk.slice(0, 5)); voteSign7.position.set(0, 4.6, -1); folk.slice(0, 5).forEach((f, i) => { place(f, -3 + i * 1.5, 3 + (i % 2) * .6, Math.PI, 'happy'); f.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .2; }); cam(V(.4, 7, 13 - p * .6), V(0, 4, -.6), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ RÉFÉRENDUM'}; },
  // 2 — vrai : article 50
  art50_board(t, p){ brd7(art50Board, p, mayorC, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  cal_close(t, p){ C7(cal7); cal7.position.set(0, 4, 0); cal7.rotation.set(0, Math.sin(t) * .04, 0); cam(V(0, 4, 6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  mayorC_smirk7(t, p){ C7(mayorC); cu7(mayorC, t, p, 'smug'); return {bubble: 'BON COURAGE !'}; },
  mayorB_shock7(t, p){ C7(mayorB); cu7(mayorB, t, p, 'shock', 6.3, -.4); return {bubble: 'DEUX ANS ?!'}; },
  // 3 — vrai : le Brexit
  brex_board(t, p){ brd7(brexBoard, p, mayorP, 'side'); return {chipOverride: '🇬🇧 ÇA S\'EST VRAIMENT PASSÉ'}; },
  mayorP_face7(t, p){ C7(mayorP); cu7(mayorP, t, p, 'side'); return {bubble: 'TROIS REPORTS, QUAND MÊME…'}; },
  // 4 — le beurre commun et la douane
  butter_leave(t, p){ C7(butter, ...trucks.slice(0, 2)); atB(butter, 0, 0); trucks.slice(0, 2).forEach((tr, i) => { tr.position.set(-6 + i * 12, 0, -4 - p * 6); tr.rotation.y = Math.PI; }); cam(V(3.5, 3.6, 8), V(0, 1.2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧈 ADIEU LE BEURRE COMMUN'}; },
  customs_wide(t, p){ const trs = trucks.slice(2, 5); C7(customs7, ...trs); atB(customs7, 0, 0); trs.forEach((tr, i) => { tr.position.set(1.2, 0, 5 + i * 7); tr.rotation.y = Math.PI; }); cam(V(-12, 7, 17 - p), V(-1, 2, 3), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🛃 DOUANE À LA FRONTIÈRE'}; },
  forms_close(t, p){ C7(forms7); atB(forms7, 0, 0); forms7.position.y = 1; cam(V(.4, 2.6, 2.4 - p * .2), V(0, 1.2, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📄 UN FORMULAIRE PAR CROISSANT'}; },
  driver_face7(t, p){ C7(folk[4]); cu7(folk[4], t, p, 'angry', 6.3, -.4); return {bubble: 'ET MON BEURRE ?!'}; },
  baker_face7c(t, p){ C7(folk[1]); cu7(folk[1], t, p, 'scared'); return {bubble: 'TROIS HEURES POUR UN CROISSANT !'}; },
  // 5 — vrai : le regret
  poll_board(t, p){ brd7(pollBoard, p, folk[2], 'scared'); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayorB_sad7(t, p){ C7(mayorB); cu7(mayorB, t, p, 'scared'); return {bubble: 'ÇA PIQUE…'}; },
  folk_regret(t, p){ C7(folk[3]); cu7(folk[3], t, p, 'scared', 6.3, -.4); return {bubble: 'ON AURAIT DÛ RESTER…'}; },
  // 6 — le retour
  mayorB_back(t, p){ C7(mayorB, mayorC, couqueSign); couqueSign.position.set(-7, 0, -6); place(mayorB, -1.2, 1, .6, 'scared'); place(mayorC, 1.4, 1, -.6, 'smug'); mayorB.userData.armR.rotation.x = -1.4; cam(V(.4, 4, 9 - p * .6), V(0, 3, .8), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🙏 ON PEUT REVENIR ?'}; },
  mayorC_face7(t, p){ C7(mayorC); cu7(mayorC, t, p, 'smug'); mayorC.userData.armR.rotation.x = -2.4; return {bubble: 'DITES « CHOCOLATINE » !'}; },
  mayorB_gulp(t, p){ C7(mayorB); cu7(mayorB, t, p, 'scared', 6.3, -.4); return {bubble: 'CHO… CHOCO…'}; },
  folk_laugh7(t, p){ const fs = folk.slice(0, 4); C7(...fs); fs.forEach((f, i) => { place(f, -3 + i * 2, 4, (1.5 - i) * .15, 'happy'); f.userData.armL.rotation.x = -1.8 + Math.sin(t * 8 + i) * .2; }); cam(V(.4, 4.2, 16 - p * .6), V(0, 3.2, 4), 42); sunFollow(V(0, 0, 4)); return {bubble: 'CHO-CO-LA-TINE !'}; },
  me_face7c(t, p){ C7(me); cu7(me, t, p, 'happy'); return {bubble: 'C\'EST PAS GAGNÉ.'}; },
  // 7 — question
  q7c(t, p){ brd7(q7c, p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ C7(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
