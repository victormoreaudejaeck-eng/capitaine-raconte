// ===================== Partie 7 (mandat unique) : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const U0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; meSash.visible = false; mairie6.position.set(0, 0, -6); mairie6.rotation.y = 0; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function carryR(p){ p.updateMatrixWorld(true); rSuitcase.position.copy(p.userData.armR.localToWorld(V(0, -1.6, 0))); rSuitcase.rotation.copy(p.rotation); }
function closeR(p, t, pr, mood, dx = .4){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.7, 4.9 - pr * .3), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
function boardShot(b, pr, extra = []){ b.position.set(0, 6.6, 0); b.rotation.set(0, 0, 0); extra.forEach(([c, x, mood]) => { place(c, x, 2.2, x < 0 ? .3 : -.3, mood); c.userData.armR.rotation.x = -2.6; }); cam(V(.3, 5.6, 17 - pr * .6), V(0, 5.4, 0), 40); sunFollow(V(0, 0, 0)); }
const baker7 = voters[0], plumber7 = voters[1], dad7 = voters[2], old7 = voters[3];
[me, baker7, plumber7, dad7, old7, mayorsR[0]].forEach(badge7);
const SHOTS = {
  // 1 — septième ville
  me_arrive7(t, p){ U0(me, rSuitcase, uniSign); cloudsMove(t); setBadge(me, 'rien'); uniSign.position.set(3, 0, -4); place(me, -2 + p * 3, 2 - p * 2, Math.PI * .8, 'side'); bWalk(me, t, .8); carryR(me); cam(V(-4, 4, 9), V(1, 2.8, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧳 PARTIE 7 : JE FUIS ENCORE'}; },
  me_face7(t, p){ U0(me); setBadge(me, 'rien'); closeR(me, t, p, 'side'); return {bubble: 'UN SEUL MANDAT ? PAS MAL !'}; },
  sign_close7(t, p){ U0(uniSign); uniSign.position.set(0, 0, 0); cam(V(.3, 3.2, 12 - p * .5), V(0, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  guichet_wide(t, p){ U0(guichet7, me, old7); guichet7.position.set(0, 0, -2); place(old7, 0, -3.2, 0, 'smug'); setBadge(old7, 'rien'); place(me, 2.4, .4, Math.PI + .9, 'side'); cam(V(-3, 4.4, 9 - p * .6), V(.4, 2.8, -1.6), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🪪 UN MÉTIER, UN SEUL'}; },
  // 2 — vrai : France 2014
  cumul_board(t, p){ U0(cumulBoard, old7); boardShot(cumulBoard, p, [[old7, 2.4, 'smug']]); return {chipOverride: '✅ C\'EST VRAI'}; },
  old_face7(t, p){ U0(old7); closeR(old7, t, p, 'smug', -.4); return {bubble: 'ICI, ON VA PLUS LOIN.'}; },
  // 3 — vrai : 2018
  trois_board(t, p){ U0(troisBoard, voters[5]); boardShot(troisBoard, p, [[voters[5], -2.4, 'shock']]); return {chipOverride: '✅ C\'EST VRAI'}; },
  voter_face7(t, p){ U0(voters[5]); closeR(voters[5], t, p, 'shock'); return {bubble: 'JAMAIS VOTÉ ?!'}; },
  // 4 — vrai : Mexique
  mex_board(t, p){ U0(mexBoard, voters[6]); boardShot(mexBoard, p, [[voters[6], 2.4, 'happy']]); return {chipOverride: '🇲🇽 ÇA EXISTE DÉJÀ'}; },
  mex_face7(t, p){ U0(voters[6]); closeR(voters[6], t, p, 'happy', -.4); return {bubble: 'SIX ANS, ET AU REVOIR !'}; },
  me_happy7(t, p){ U0(me); setBadge(me, 'rien'); closeR(me, t, p, 'happy', -.4); return {bubble: 'ENFIN DU SANG NEUF !'}; },
  // 5 — l'absurde
  baker_face7(t, p){ U0(baker7); setBadge(baker7, 'boul'); closeR(baker7, t, p, 'scared'); return {bubble: 'PAS LE DROIT AUX GÂTEAUX !'}; },
  dad_face7(t, p){ U0(dad7); setBadge(dad7, 'papa'); closeR(dad7, t, p, 'shock', -.4); return {bubble: 'PAPA… DONC PLUS DE BOULOT ?!'}; },
  pipe_leak(t, p){ U0(pipeLeak, plumber7); pipeLeak.position.set(0, 0, 0); pipeLeak.children.slice(1).forEach((d, i) => d.position.y = 2.2 - ((t * 2 + i * .28) % 2.2)); place(plumber7, 1.6, 1.2, -.6, 'shock'); setBadge(plumber7, 'plomb'); cam(V(.4, 3, 7 - p * .5), V(.5, 2.4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔧 SON MANDAT DE PLOMBIER EST FINI'}; },
  plumber_face7(t, p){ U0(plumber7); setBadge(plumber7, 'plomb'); closeR(plumber7, t, p, 'smug'); return {bubble: 'MANDAT TERMINÉ. DÉSOLÉ !'}; },
  mayors_wall(t, p){ U0(mayorsWall); mayorsWall.position.set(0, 4, 0); mayorsWall.rotation.set(0, 0, 0); cam(V(.2, 4, 12.5 - p * .5), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🏛️ À LA MAIRIE'}; },
  // 6 — on me désigne
  me_sash7(t, p){ U0(me, mairie6, ...voters.slice(4, 8)); place(me, 0, 1.6, 0, 'shock'); meSash.visible = true; setBadge(me, 'maire'); voters.slice(4, 8).forEach((c, i) => { place(c, (i < 2 ? -1 : 1) * (2.6 + (i % 2) * 1.8), 3.4 + (i % 2) * .8, (i < 2 ? 1 : -1) * 2.4, 'happy'); c.userData.armR.rotation.x = -1.4; }); cam(V(.4, 5.6, 14 - p * .6), V(0, 2.8, 1.5), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🎖️ MAIRE… À VIE ?'}; },
  me_mayor7(t, p){ U0(me); meSash.visible = true; setBadge(me, 'maire'); closeR(me, t, p, 'happy'); return {bubble: 'À FOND !'}; },
  me_hungry(t, p){ U0(me, bakery); meSash.visible = true; setBadge(me, 'maire'); bakery.position.set(0, 0, -8); bakery.rotation.y = 0; place(me, .6, 2.6, .4, 'scared'); cam(V(-1.4, 3.8, 10.5 - p * .5), V(.3, 2.8, -1), 42); sunFollow(V(0, 0, -2)); return {bubble: 'MÊME PAS UN CROISSANT ?!'}; },
  baker_no(t, p){ U0(baker7); setBadge(baker7, 'boul'); closeR(baker7, t, p, 'smug', -.4); return {bubble: 'UN SEUL RÔLE, M\'SIEUR !'}; },
  // 7 — je fuis
  me_run7(t, p){ U0(me, rSuitcase, uniSign); setBadge(me, 'rien'); place(me, 2 - p * 6, 3 + p * 2, -Math.PI / 2 - .3, 'scared'); bWalk(me, t, 1.6); carryR(me); uniSign.position.set(-4, 0, -3); cam(V(3 - p * 4, 3.8, 13), V(me.position.x, 2.6, 3), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🏃 JE FUIS ENCORE'}; },
  voters_point7(t, p){ const vs = voters.slice(4, 8); U0(...vs); vs.forEach((c, i) => { place(c, -3 + i * 2, 0, (1.5 - i) * .15, 'angry'); c.userData.armR.rotation.x = -1.6; }); cam(V(.4, 3.8, 9 - p * .6), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'IL A VOULU DEUX RÔLES !'}; },
  me_run_face7(t, p){ U0(me, rSuitcase); setBadge(me, 'rien'); closeR(me, t, p, 'scared'); bWalk(me, t, 1.6); carryR(me); return {bubble: 'UN SEUL MANDAT… DE FUYARD !'}; },
  // 8 — question
  question_u7(t, p){ U0(q7Board, me); boardShot(q7Board, p, [[me, 2.4, 'side']]); setBadge(me, 'rien'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ U0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
