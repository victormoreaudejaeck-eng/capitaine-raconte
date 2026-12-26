// ===================== Partie 6 (élus révocables) : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const R0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; meSash.visible = false; mairie6.position.set(0, 0, -6); mairie6.rotation.y = 0; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function carryR(p){ p.updateMatrixWorld(true); rSuitcase.position.copy(p.userData.armR.localToWorld(V(0, -1.6, 0))); rSuitcase.rotation.copy(p.rotation); }
function closeR(p, t, pr, mood, dx = .4){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.7, 4.9 - pr * .3), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
function boardShot(b, pr, extra = []){ b.position.set(0, 6.6, 0); b.rotation.set(0, 0, 0); extra.forEach(([c, x, mood]) => { place(c, x, 2.2, x < 0 ? .3 : -.3, mood); c.userData.armR.rotation.x = -2.6; }); cam(V(.3, 5.6, 17 - pr * .6), V(0, 5.4, 0), 40); sunFollow(V(0, 0, 0)); }
function holdPet(p){ p.updateMatrixWorld(true); petition.position.copy(p.userData.armR.localToWorld(V(0, -1.5, .3))); petition.rotation.set(-.3, p.rotation.y, 0); p.userData.armR.rotation.x = -1.2; }
function stampOn(x, y, z, t, ry = 0){ const k = Math.min(1, (t % 10) * 3); stampRev.position.set(x, y, z); stampRev.rotation.set(0, ry, -.18); stampRev.scale.setScalar(1.6 - .6 * k); }
const SHOTS = {
  // 1 — sixième ville
  me_arrive6(t, p){ R0(me, rSuitcase, revSign); cloudsMove(t); revSign.position.set(3, 0, -4); place(me, -2 + p * 3, 2 - p * 2, Math.PI * .8, 'side'); bWalk(me, t, .8); carryR(me); cam(V(-4, 4, 9), V(1, 2.8, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧳 PARTIE 6 : JE FUIS ENCORE'}; },
  me_face6(t, p){ R0(me); closeR(me, t, p, 'shock'); return {bubble: 'À TOUT MOMENT ?!'}; },
  petition_sign(t, p){ const vs = voters.slice(0, 5); R0(petition, ...vs); vs.forEach((c, i) => place(c, -2.4 + i * 1.2, 1 + (i % 2) * .8, i === 2 ? 0 : (i < 2 ? .4 : -.4), i === 2 ? 'smug' : 'happy')); holdPet(vs[2]); cam(V(.4, 5.0, 16 - p * .6), V(0, 2.6, 1), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '✍️ IL SUFFIT D\'UNE PÉTITION'}; },
  mairie_wide(t, p){ R0(mairie6, revSign, ...voters.slice(0, 4)); cloudsMove(t); revSign.position.set(-5.5, 0, 2); voters.slice(0, 4).forEach((c, i) => { place(c, -2 + i * 1.6, 1.5 + (i % 2), Math.PI + (i - 1.5) * .2, 'happy'); }); cam(V(3, 6, 18 - p), V(0, 3.4, -2), 42); sunFollow(V(0, 0, 0)); return {}; },
  // 2 — Californie
  cal_board(t, p){ R0(calBoard, voters[3]); boardShot(calBoard, p, [[voters[3], 2.4, 'shock']]); return {chipOverride: '🇺🇸 ÇA EXISTE DÉJÀ'}; },
  candidates(t, p){ const vs = voters.slice(0, 10); R0(...vs); vs.forEach((c, i) => { place(c, -4.5 + (i % 5) * 2.2, (i < 5 ? 0 : 2.4), 0, i % 2 ? 'happy' : 'smug'); c.userData.armR.rotation.x = -2.6 - Math.sin(t * 6 + i) * .2; }); cam(V(.3, 5, 14 - p), V(0, 2.6, 1), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🙋 135 CANDIDATS (2003)'}; },
  voter_face6(t, p){ R0(voters[1]); closeR(voters[1], t, p, 'shock'); return {bubble: 'MÊME TERMINATOR ?!'}; },
  newsom_board(t, p){ R0(newsomBoard, voters[4]); boardShot(newsomBoard, p, [[voters[4], -2.4, 'side']]); return {chipOverride: '🔁 2021 : RATÉ'}; },
  // 3 — Venezuela
  ven_board(t, p){ R0(venBoard, jurist); boardShot(venBoard, p, [[jurist, 2.4, 'side']]); return {chipOverride: '🇻🇪 RÉFÉRENDUM RÉVOCATOIRE'}; },
  ven_vote(t, p){ const vs = voters.slice(2, 7); R0(rUrn, ...vs); rUrn.position.set(0, 0, 2.6); vs.forEach((c, i) => place(c, -2.6 + i * 1.3, -.4 - (i % 2) * .7, (i - 2) * -.25, i % 2 ? 'happy' : 'side')); vs[2].userData.armR.rotation.x = -1.5; cam(V(.4, 4.8, 13 - p * .6), V(0, 2.6, .8), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ 2004 : LE PRÉSIDENT RESTE'}; },
  jurist_face6(t, p){ R0(jurist); closeR(jurist, t, p, 'smug', -.4); return {bubble: 'C\'ÉTAIT À MI-MANDAT'}; },
  // 4 — en France
  lfi_board(t, p){ R0(lfiBoard, gj); boardShot(lfiBoard, p, [[gj, 2.4, 'angry']]); return {chipOverride: '🇫🇷 ET CHEZ NOUS ?'}; },
  gj_face6(t, p){ R0(gj, ricPlacard); closeR(gj, t, p, 'angry'); ricPlacard.position.set(1.4, 2.4, -.6); return {bubble: 'LE RIC, ON LE DEMANDE !'}; },
  // 5 — la semaine des maires
  mayor1(t, p){ R0(mairie6, mayorsR[0], piscine, stampRev); place(mayorsR[0], 0, 1.4, 0, 'smug'); piscine.position.set(-2.4, 3.2, 1.2); stampOn(.2, 1.7, 2.8, (p - .4) * 10); stampRev.visible = p > .4; cam(V(.4, 4, 10.5 - p * .6), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📅 LUNDI'}; },
  mayor2_face(t, p){ R0(mayorsR[1]); closeR(mayorsR[1], t, p, 'happy'); return {chipOverride: '📅 MARDI', bubble: 'IL VA PLEUVOIR !'}; },
  mayor2_out(t, p){ R0(mairie6, mayorsR[1], stampRev, ...voters.slice(5, 8)); place(mayorsR[1], 2 + p * 4, 2.2, Math.PI / 2, 'scared'); bWalk(mayorsR[1], t, 1.2); voters.slice(5, 8).forEach((c, i) => { place(c, -3 + i * 1.6, 3, .3, 'angry'); c.userData.armR.rotation.x = -2.8; }); stampOn(0, 5.5, 3, t); cam(V(.4, 4.4, 13 - p * .6), V(.6, 2.8, 1), 42); sunFollow(V(0, 0, 1)); return {}; },
  empty_mairie(t, p){ R0(mairie6); cam(V(2 - p * 2, 4.6, 12), V(0, 4, -3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📅 MERCREDI : PERSONNE'}; },
  // 6 — je deviens maire
  me_sash(t, p){ R0(me, mairie6, ...voters.slice(0, 4)); place(me, 0, 1.6, 0, 'shock'); meSash.visible = true; voters.slice(0, 4).forEach((c, i) => { place(c, -3.2 + i * 2.1 + (i > 1 ? .6 : 0), 4.2, Math.PI + (i - 1.5) * .25, 'happy'); c.userData.armR.rotation.x = -1.4; }); cam(V(.4, 4.6, 12 - p * .6), V(0, 3.0, 1.5), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🕘 9 H 00 : C\'EST MOI LE MAIRE'}; },
  me_mayor_face(t, p){ R0(me); closeR(me, t, p, 'happy'); meSash.visible = true; return {bubble: 'BONJOUR À TOUS !'}; },
  neighbor_pet(t, p){ R0(neighbor, petition); place(neighbor, 0, 0, 0, 'smug'); holdPet(neighbor); cam(V(.5, 3.4, 5.6 - p * .4), V(0, 2.8, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'IL N\'A PAS SOURI.'}; },
  me_revoked(t, p){ R0(me, stampRev); closeR(me, t, p, 'scared', -.4); meSash.visible = true; stampOn(0, 4.3, 1.2, t); stampRev.scale.multiplyScalar(.5); return {chipOverride: '🕙 9 H 10'}; },
  // 7 — je fuis
  me_run6(t, p){ R0(me, rSuitcase, revSign); place(me, 2 - p * 6, 3 + p * 2, -Math.PI / 2 - .3, 'scared'); bWalk(me, t, 1.6); carryR(me); revSign.position.set(-4, 0, -3); cam(V(3 - p * 4, 3.8, 13), V(me.position.x, 2.6, 3), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🏃 JE FUIS ENCORE'}; },
  me_run_face(t, p){ R0(me, rSuitcase); closeR(me, t, p, 'scared', -.4); return {bubble: 'AVANT LA PROCHAINE PÉTITION…'}; },
  pet_pet(t, p){ const vs = voters.slice(5, 9); R0(petition, ...vs); vs.forEach((c, i) => place(c, -1.8 + i * 1.2, 1 + (i % 2) * .6, (i - 1.5) * -.2, i === 1 ? 'smug' : 'happy')); holdPet(vs[1]); cam(V(.4, 4, 9 - p * .6), V(0, 2.8, 1), 42); sunFollow(V(0, 0, 1)); return {bubble: 'RÉVOQUONS LA PÉTITION !'}; },
  // 8 — question
  question_r6(t, p){ R0(mairie6, me, rSuitcase, mayorsR[0], mayorsR[1]); place(me, 0, 3, 0, 'side'); carryR(me); place(mayorsR[0], -2.4, 1.8, .4, 'scared'); place(mayorsR[1], 2.4, 1.8, -.4, 'scared'); cam(V(.4, 4.4, 13 - p), V(0, 3.0, 1.5), 42); sunFollow(V(0, 0, 1)); return {bubble: 'DÉMOCRATIE OU CHAOS ?'}; },
  end_card(t, p){ R0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
