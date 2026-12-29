// ===================== Impôts 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const I0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; museum5.position.set(0, 0, -8); museum5.rotation.y = 0; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function brdI(k, t, p, who, mood){ I0(i2Board, ...(who ? [who] : [])); i2Set(k); i2Board.position.set(0, 0, 0); i2Board.rotation.y = 0; if (who){ place(who, 2.3, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(0, 4.8, 17.5 - p * .8), V(0, 4.8, 0), 40); sunFollow(V(0, 0, 0)); }
function faceI(who, t, p, mood, dx = .3){ I0(who); place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
const R = i2Rich;
const SHOTS = {
  // 1 — le musée
  museum_wide(t, p){ I0(museum5, ...R.slice(0, 3)); cloudsMove(t); R.slice(0, 3).forEach((r, i) => place(r, -3 + i * 3, 1.4 + (i % 2) * .5, (1 - i) * .2, 'smug')); cam(V(lerp(-4, 4, p), 7, 24), V(0, 5.6, -6), 42); sunFollow(V(0, 0, -6)); return {chipOverride: '🏛️ PARTIE 5 : LE MUSÉE'}; },
  rich_face5(t, p){ faceI(R[0], t, p, 'smug'); R[0].userData.armR.rotation.x = -2.4; return {bubble: 'POUR LA CULTURE !'}; },
  inside_museum(t, p){ I0(museum5, R[0], R[1]); place(R[0], -1.05, -5.6, .3, 'smug'); place(R[1], 1.05, -5.8, -.3, 'happy'); cam(V(.4, 4.6, 3 - p * .6), V(0, 3.2, -8), 42); sunFollow(V(0, 0, -8)); return {chipOverride: '✨ 100 % FINANCÉ… À 60 % PAR L\'ÉTAT'}; },
  me_face5i(t, p){ faceI(me, t, p, 'side', -.3); return {bubble: 'UN MUSÉE… DE LA BAGUETTE ?'}; },
  giant_close(t, p){ I0(museum5); cam(V(0, 4, .6 - p * .6), V(0, 3.4, -8), 40); sunFollow(V(0, 0, -8)); return {chipOverride: '🥖 LA PIÈCE MAÎTRESSE'}; },
  // 2 — 60 %
  m60_5(t, p){ brdI('M60', t, p, mayor, 'side'); return {chipOverride: '✅ TOUJOURS LA MÊME RÈGLE'}; },
  citizen_60b(t, p){ faceI(citizens[2], t, p, 'shock'); return {bubble: 'ENCORE 60 % ?!'}; },
  // 3 — le plafond
  plaf_board(t, p){ brdI('PLAF', t, p, R[1], 'smug'); return {chipOverride: '📏 LA LIMITE… ET SON REPORT'}; },
  rich_smug5(t, p){ faceI(R[1], t, p, 'happy', -.3); return {bubble: '5 ‰ ? PARFAIT !'}; },
  taxman5(t, p){ faceI(taxman, t, p, 'scared'); return {bubble: 'LE RESTE ? L\'AN PROCHAIN'}; },
  // 4 — les horaires
  mayor_door(t, p){ I0(museum5, hours5, mayor); hours5.position.set(1.6, 2.4, -3.4); place(mayor, -.6, -.4, .1, 'happy'); cam(V(.4, 4, 9 - p * .5), V(.4, 2.8, -3), 42); sunFollow(V(0, 0, -4)); return {chipOverride: '🚪 LE MAIRE VEUT VISITER'}; },
  hours_close(t, p){ I0(museum5, hours5); hours5.position.set(1.6, 2.4, -3.4); cam(V(1.6, 2.5, .6 - p * .3), V(1.6, 2.4, -3.4), 40); sunFollow(V(0, 0, -4)); return {}; },
  citizen_door(t, p){ I0(museum5, rope5, citizens[3]); rope5.position.set(0, 0, -2.4); place(citizens[3], .4, 0, Math.PI, 'side'); cam(V(-3, 4, 6 - p * .5), V(0, 2.4, -2.6), 42); sunFollow(V(0, 0, -2)); return {chipOverride: '🚫 FERMÉ AUJOURD\'HUI'}; },
  mayor_shock5i(t, p){ faceI(mayor, t, p, 'shock', -.3); return {bubble: 'DEUX HEURES PAR MOIS ?!'}; },
  // 5 — complet
  queue5i(t, p){ const cs = citizens.slice(0, 6); I0(museum5, rope5, full5, ...cs); rope5.position.set(0, 0, -2.4); full5.position.set(0, 3, -3.3); cs.forEach((c, i) => place(c, -.4 + (i % 2) * .8, 0 + i * 1.5, Math.PI, 'scared')); cam(V(7, 6, 17 - p), V(0, 2.6, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📅 LE BON MARDI'}; },
  rich_wave(t, p){ I0(museum5, ...R.slice(0, 3)); R.slice(0, 3).forEach((r, i) => { place(r, -3 + i * 3, -4, (1 - i) * .15, 'happy'); r.userData.armR.rotation.x = -2.8 + Math.sin(t * 6 + i) * .2; }); cam(V(.4, 4.6, 8 - p * .6), V(0, 3.4, -4), 42); sunFollow(V(0, 0, -4)); return {bubble: 'ENTRE AMIS 🥂'}; },
  me_sad5i(t, p){ faceI(me, t, p, 'scared'); return {bubble: 'JE L\'AI PAYÉ À 60 %, MOI !'}; },
  // 6 — 40 % au-delà de 2 M€
  p40_board(t, p){ brdI('P40', t, p, mayor, 'happy'); return {chipOverride: '🙂 UN PETIT FREIN'}; },
  rich_laugh5(t, p){ faceI(R[2], t, p, 'happy', -.3); R[2].userData.armL.rotation.x = -2.4; return {bubble: 'ALORS ON EN FAIT DEUX !'}; },
  mayor_calc5(t, p){ faceI(mayor, t, p, 'shock'); return {bubble: 'DEUX FOIS 2 MILLIONS ?!'}; },
  two_museums(t, p){ I0(museum5, museum5b); museum5.position.set(-10, 0, -12); museum5b.position.set(10, 0, -12); museum5b.rotation.y = 0; cam(V(30 - p * 2, 26, 30), V(0, 4, -12), 42); sunFollow(V(0, 0, -12)); return {chipOverride: '🏛️🏛️ 2 MUSÉES = 2 × 2 M€'}; },
  // 7 — question
  q5(t, p){ brdI('Q5', t, p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ I0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
