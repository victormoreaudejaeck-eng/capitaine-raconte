// ===================== Mélenchon partie 6 : plans =====================
const M6 = (...x) => { mLook(false); only(sky, town, clouds, ...x); rich.scale.setScalar(1); setDest('milieu'); };
const cloudsMove6 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl6(p, x, z, ry = 0, mood, y = 0){ bRest(p); p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cu6(p, t, pr, mood, x = 0, z = 20, y = 0, dx = .4){ const hat = tops.includes(p), ty = (hat ? 3.95 : 3.6) + y, d = hat ? 7.8 : 6.3; pl6(p, x, z, 0, mood, y); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + dx, ty + .35, z + d - pr * .3), V(x, ty, z), 40); sunFollow(V(x, 0, z)); }
function brd6(k, pr, who, mood){ board3.position.set(0, 0, 2); board3.rotation.y = 0; setB3(k); if (who){ pl6(who, 2.9, 4.4, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const bob6 = t => { yacht5.position.y = Math.sin(t * 1.4) * .12; yacht5.rotation.z = Math.sin(t * 1.1) * .01; };
const SHOTS = {
  // 1 — le retour à temps partiel
  yacht_dock6(t, p){ mLook(false); only(sky, clouds, seaM5, yacht5, quay, ...tops.slice(0, 3)); quay.position.set(0, 0, -8); yacht5.position.set(4, 0, 4); yacht5.rotation.set(0, Math.PI / 2, 0); bob6(t); tops.slice(0, 3).forEach((b, i) => pl6(b, -4 + i * 2.4, -7, 0, 'smug', 1.2)); cam(V(-18, 9, 26 - p * 3), V(-2, 2.6, -4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⚓ PARTIE 6 : LE RETOUR'}; },
  tops_mairie6(t, p){ M6(partTime, ...tops.slice(0, 3)); cloudsMove6(t); partTime.position.set(0, 3.6, -1.4); tops.slice(0, 3).forEach((b, i) => pl6(b, [-2.3, 2.3, 3.4][i], [1.2, 1.2, 2.8][i], [2.6, -2.6, -2.5][i], 'smug')); cam(V(.3, 4.6, 13 - p * .6), V(0, 3.2, -.2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📝 LEUR DEMANDE'}; },
  part_close(t, p){ M6(partTime); partTime.position.set(0, 4, 0); partTime.rotation.set(0, Math.sin(t) * .04, 0); cam(V(0, 4, 7.2 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  top_face6(t, p){ M6(tops[0]); cu6(tops[0], t, p, 'smug'); return {bubble: 'LE MARCHÉ, OUI !'}; },
  // 2 — IFI
  top_face6b(t, p){ M6(tops[3]); cu6(tops[3], t, p, 'happy', 0, 20, 0, -.4); return {bubble: 'ET LES IMPÔTS… LES AUTRES JOURS !'}; },
  ifi_board(t, p){ M6(board3, rich); brd6('ifi', p, rich, 'happy'); return {chipOverride: '✅ C\'EST VRAI'}; },
  bern_face6(t, p){ M6(rich); cu6(rich, t, p, 'happy'); rich.userData.armR.rotation.x = -1.4; return {bubble: 'UN YACHT, C\'EST PAS UN IMMEUBLE'}; },
  top_grin6(t, p){ M6(tops[2]); cu6(tops[2], t, p, 'happy', 0, 20, 0, -.4); return {bubble: 'ON Y DORT, POURTANT !'}; },
  // 3 — CDHR
  cdhr_board(t, p){ M6(board3, rich); brd6('cdhr', p, rich, 'side'); return {chipOverride: '✅ C\'EST VRAI'}; },
  tops_laugh6(t, p){ M6(...tops.slice(0, 4)); tops.slice(0, 4).forEach((b, i) => { pl6(b, -3.3 + i * 2.2, 20, (1.5 - i) * .15, 'happy'); b.userData.armL.rotation.x = -1.8 + Math.sin(t * 8 + i) * .2; }); cam(V(.4, 4.2, 29 - p * .6), V(0, 3.4, 20), 42); sunFollow(V(0, 0, 20)); return {bubble: 'QUELS REVENUS ?'}; },
  bern_sigh6(t, p){ M6(rich); cu6(rich, t, p, 'side', 0, 20, 0, -.4); return {bubble: 'EUX, C\'EST DU PATRIMOINE…'}; },
  // 4 — Zucman
  bern_face6b(t, p){ M6(rich); cu6(rich, t, p, 'shock'); return {bubble: 'ZÉRO REVENU… ZÉRO IMPÔT ?'}; },
  zucman_board(t, p){ M6(board3, bakerW); brd6('zucman', p, bakerW, 'shock'); return {chipOverride: '✅ C\'EST VRAI'}; },
  baker_face6(t, p){ M6(bakerW); cu6(bakerW, t, p, 'angry'); return {bubble: 'VOTÉE… PUIS ENTERRÉE ?'}; },
  // 5 — l'abonnement baguette
  tops_ouf6(t, p){ M6(...tops.slice(0, 3)); tops.slice(0, 3).forEach((b, i) => pl6(b, -2.2 + i * 2.2, 20, (1 - i) * .15, 'happy')); cam(V(.4, 4.4, 30.5 - p * .6), V(0, 3.4, 20), 42); sunFollow(V(0, 0, 20)); return {bubble: 'OUF !'}; },
  baker_idea6(t, p){ M6(bakerW); cu6(bakerW, t, p, 'smug', 0, 20, 0, -.4); bakerW.userData.armR.rotation.x = -2.6; return {bubble: 'J\'AI UNE IDÉE…'}; },
  bakery_sign6(t, p){ M6(bakery, aboBread, bakerW); bakery.position.set(0, 0, -8); bakery.rotation.y = 0; aboBread.position.set(1.5, 2.5, -1.2); pl6(bakerW, -1.4, -2, .4, 'smug'); bakerW.userData.armR.rotation.x = -2.4; cam(V(1.4, 4, 10 - p * .6), V(1.2, 2.8, -5), 42); sunFollow(V(0, 0, -5)); return {chipOverride: '🥖 SA PROPRE TAXE'}; },
  abo_close6(t, p){ M6(aboBread); aboBread.position.set(0, 4, 0); aboBread.rotation.set(0, 0, 0); cam(V(0, 4, 6.6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  top_calc(t, p){ M6(tops[1], calc6); pl6(tops[1], 0, 20, 0, 'shock'); tops[1].updateMatrixWorld(true); calc6.position.copy(tops[1].localToWorld(V(.7, 2.4, .9))); calc6.rotation.set(-.3, 0, 0); cam(V(.5, 3.9, 27.2 - p * .3), V(.3, 3.4, 20.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'DIX MILLE EUROS LA BAGUETTE ?!'}; },
  // 6 — la chute
  tops_back_yacht(t, p){ mLook(false); only(sky, clouds, seaM5, yacht5, quay, ...tops.slice(0, 3)); quay.position.set(0, 0, -8); yacht5.position.set(4 + p * 10, 0, 4); yacht5.rotation.set(0, Math.PI / 2, 0); bob6(t); tops.slice(0, 3).forEach((b, i) => pl6(b, 3 + i * 2 + p * 10, 4, Math.PI / 2, 'angry', 2.7)); cam(V(-16, 8, 26), V(6 + p * 6, 2.6, 2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⛵ ILS REPARTENT…'}; },
  tops_return6(t, p){ M6(bakery, bakerW, ...tops.slice(0, 3)); bakery.position.set(0, 0, -8); bakery.rotation.y = 0; pl6(bakerW, 0, -1.6, 0, 'happy'); tops.slice(0, 3).forEach((b, i) => pl6(b, 1.4 + i * 1.6, 1.4 + i * .5, -Math.PI / 2 - .5, 'scared')); cam(V(-6, 5, 13 - p), V(2, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⏱️ UNE HEURE PLUS TARD'}; },
  top_sad6(t, p){ M6(tops[0]); cu6(tops[0], t, p, 'scared', 0, 20, 0, -.4); return {bubble: 'À BORD, PAS DE PAIN…'}; },
  baker_win6(t, p){ M6(bakerW); cu6(bakerW, t, p, 'happy'); return {bubble: 'ABONNEMENT ANNUEL ?'}; },
  // 7 — question
  q6m(t, p){ M6(board3, me); brd6('q6m', p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ M6(); cloudsMove6(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
