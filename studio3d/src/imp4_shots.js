// ===================== Impôts 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const I0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const BK = (x = 0, z = -6) => { bakery.position.set(x, 0, z); bakery.rotation.y = 0; };
function brdI(k, t, p, who, mood){ I0(i2Board, ...(who ? [who] : [])); i2Set(k); i2Board.position.set(0, 0, 0); i2Board.rotation.y = 0; if (who){ place(who, 2.3, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(0, 4.8, 17.5 - p * .8), V(0, 4.8, 0), 40); sunFollow(V(0, 0, 0)); }
function faceI(who, t, p, mood, dx = .3){ I0(who); place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40 * punch(p)); sunFollow(V(0, 0, 0)); }
const R = i2Rich;
const SHOTS = {
  // 1 — la boulangerie de la fondation
  bakery_gold4(t, p){ I0(bakery, i3Gold, i4Price, ...R.slice(0, 2), ...citizens.slice(0, 2)); cloudsMove(t); BK(); i3Gold.position.set(0, 7.6, -1.9); i4Price.position.set(3.6, 2.4, -1.85); place(R[0], -3.6, 1.6, .3, 'smug'); place(R[1], -1.6, 2.2, .1, 'smug'); citizens.slice(0, 2).forEach((c, i) => place(c, 1.8 + i * 1.8, 3.4, Math.PI - .2, 'side')); cam(V(lerp(-2, 2, p), 5.4, 20), V(0, 4.4, -3), 42); sunFollow(V(0, 0, -3)); return {chipOverride: '🥖 PARTIE 4 : LA FONDATION'}; },
  bread_face(t, p){ I0(i4Bread); i4Bread.position.set(0, 3, 0); i4Bread.rotation.set(.35, Math.sin(t) * .3 + .3, .1); cam(V(.6, 3.6, 5.2 - p * .3), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '👑 LA BAGUETTE À LEUR EFFIGIE'}; },
  price_close(t, p){ I0(bakery, i4Price); BK(); i4Price.position.set(3.6, 2.4, -1.85); cam(V(3.4, 2.5, 2.2 - p * .3), V(3.6, 2.4, -1.85), 40); sunFollow(V(0, 0, -2)); return {}; },
  rich_face4(t, p){ faceI(R[1], t, p, 'smug'); R[1].userData.armR.rotation.x = -1.6; return {bubble: 'PRIX LIBRE… OU PRESQUE.'}; },
  // 2 — 60 %
  mayor_calc(t, p){ I0(mayor); place(mayor, 0, 0, 0, 'side'); mayor.userData.armR.rotation.x = -1.4; cam(V(.4, 3.55, 5.2 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'ATTENDEZ… QUI PAIE ?'}; },
  m60_board(t, p){ brdI('M60', t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  citizen_60(t, p){ faceI(citizens[1], t, p, 'shock', -.3); return {bubble: 'L\'ÉTAT REND 60 % ?!'}; },
  // 3 — la Cour des comptes
  cdc_board(t, p){ brdI('CDC', t, p, taxman, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  me_shock4(t, p){ faceI(me, t, p, 'shock', -.3); return {bubble: '900 MILLIONS ?!'}; },
  taxman_face(t, p){ faceI(taxman, t, p, 'side'); return {bubble: 'ET PERSONNE NE CONTRÔLE.'}; },
  // 4 — une fondation
  flv_board(t, p){ brdI('FLV', t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  rich_proud4(t, p){ I0(bakery, i3Gold, R[0]); BK(); i3Gold.position.set(0, 7.6, -1.9); place(R[0], 0, 0, 0, 'smug'); R[0].userData.armR.rotation.x = -2.4; R[0].userData.armR.rotation.z = .4; cam(V(.4, 3.6, 5.6 - p * .4), V(0, 3.5, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'LA CULTURE, ÇA N\'A PAS DE PRIX.'}; },
  me_518(t, p){ faceI(me, t, p, 'scared', .3); return {bubble: '518 MILLIONS…'}; },
  // 5 — la taxe sur les fondations
  mayor_tax(t, p){ I0(mayor, i4Tax, ...citizens.slice(0, 4)); cloudsMove(t); place(mayor, 0, 2, 0, 'happy'); mayor.userData.armR.rotation.x = mayor.userData.armL.rotation.x = -2.8; i4Tax.position.set(0, 6, 1.8); citizens.slice(0, 4).forEach((c, i) => { place(c, [-4, -2.2, 2.2, 4][i], 6.5 + (i % 2), Math.PI + [.3, .15, -.15, -.3][i], 'happy'); c.userData.armR.rotation.x = -2.8; }); cam(V(.4, 5, 16 - p), V(0, 4.4, 2), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🏛️ LE MAIRE CONTRE-ATTAQUE'}; },
  rich_threat(t, p){ faceI(R[0], t, p, 'angry'); R[0].userData.armR.rotation.x = -2.6 + Math.sin(t * 8) * .2; return {bubble: 'ALORS ON FERME !'}; },
  closed_sign(t, p){ I0(bakery, i3Gold, i4Close); BK(); i3Gold.position.set(0, 7.6, -1.9); i4Close.position.set(0, 2.4, -1.85); cam(V(.3, 3.4, 7 - p * .5), V(0, 3, -2), 42); sunFollow(V(0, 0, -2)); return {}; },
  citizen_panic(t, p){ faceI(citizens[2], t, p, 'scared'); return {bubble: 'ET MON PAIN ?!'}; },
  // 6 — la piste de la Cour
  piste_board(t, p){ brdI('PISTE', t, p, mayor, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayor_50(t, p){ I0(mayor); place(mayor, 0, 0, 0, 'smug'); mayor.userData.armR.rotation.x = -2.6; cam(V(.4, 3.55, 5.2 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: '50 % AU LIEU DE 60 ?'}; },
  rich_laugh(t, p){ faceI(R[1], t, p, 'happy', -.3); R[1].userData.armL.rotation.x = -2.4; return {bubble: '50 % ? AUCUN PROBLÈME.'}; },
  // 7 — la riposte
  price3(t, p){ I0(bakery, i4Price3); BK(); i4Price3.position.set(3.6, 2.4, -1.85); cam(V(3.4, 2.5, 2.4 - p * .3), V(3.6, 2.4, -1.85), 40); sunFollow(V(0, 0, -2)); return {}; },
  bread_big(t, p){ I0(i4Bread); i4Bread.position.set(0, 3, 0); i4Bread.scale.setScalar(1 + p * .8); i4Bread.rotation.set(.35, Math.sin(t) * .3 + .3, .1); cam(V(.6, 3.6, 6.4), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '👑 PORTRAIT EN PLUS GRAND'}; },
  me_sad4(t, p){ faceI(me, t, p, 'scared', .3); return {bubble: 'ET QUI PAIE ? MOI.'}; },
  // 8 — question
  q4(t, p){ brdI('Q4', t, p); return {}; },
  end_card(t, p){ I0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
