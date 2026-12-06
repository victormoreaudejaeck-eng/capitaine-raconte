// ===================== Retraites 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const R0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; smoke.forEach(m => m.visible = false); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function boardShot(k, t, p, who, mood){ R0(ageBoard, ...(who ? [who] : [])); setAge(k); ageBoard.position.set(0, 0, 0); ageBoard.rotation.y = 0; if (who){ place(who, 2.0, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(.4, 4.4, 15 - p * .8), V(0, 4.5, 0), 40); sunFollow(V(0, 0, 0)); }
const COL = {mel: '#c2273d', lp: '#1c2a52', bard: '#1c2a52', ret: '#1f4fa0', phi: '#2b6cb0'};
function hold(k, x, z, t, mood = 'smug', ry = 0){ const c = r2Cand[k], s = r2Sign[k]; place(c, x, z, ry, mood); c.userData.armR.rotation.x = -2.75 + Math.sin(t * 4) * .08; const ox = Math.cos(ry) * .95, oz = -Math.sin(ry) * .95; s.position.set(x + ox, -.2 + Math.sin(t * 4) * .1, z + oz + .15); s.rotation.y = ry; }
function stallWide(k, t, p, mood){ R0(r2Stall, r2Cand[k], r2Sign[k]); r2StallCol(COL[k]); r2Stall.position.set(0, 0, 0); r2Stall.rotation.y = 0; hold(k, -.4, -.4, t, mood); cam(V(lerp(3.6, 2.6, p), 4.7, 10.5 - p), V(0, 3.9, 0), 42); sunFollow(V(0, 0, 0)); }
function signClose(k, t, p, mood){ R0(r2Cand[k], r2Sign[k]); hold(k, 0, 0, t, mood); cam(V(.95, 4.7, 7.2 - p * .6), V(.75, 4.55, 0), 40); sunFollow(V(0, 0, 0)); }
function faceK(k, t, p, mood){ R0(r2Cand[k]); place(r2Cand[k], 0, 0, 0, mood); r2Cand[k].userData.armR.rotation.x = -1.2 - Math.max(0, Math.sin(t * 5)) * .4; r2Cand[k].userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.3, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  town_r2(t, p){ R0(...citizens.slice(0, 8), ...cars, r2Stall, r2Cand.mel, r2Sign.mel); r2StallCol('#2b8a3e'); r2Stall.position.set(9, 0, -6); r2Stall.rotation.y = -.3; hold('mel', 8.6, -6.4, t); r2Cand.mel.rotation.y = -.3; cloudsMove(t); citizens.slice(0, 8).forEach((c, i) => { place(c, (i % 2 ? 6.0 : -6.0), -30 + ((i * 7 + t * 2.4) % 50), i % 2 ? Math.PI : 0, 'neutral'); bWalk(c, t + i, .9); });
    cars.forEach((c, i) => { c.position.set(i % 2 ? 2.4 : -2.4, 0, -60 + ((t * 8 + i * 30) % 120)); c.rotation.y = i % 2 ? Math.PI : 0; }); cam(V(lerp(30, 18, p), lerp(36, 22, p), 46), V(4, 3, -6), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🛒 MARCHÉ DES RETRAITES'}; },
  mayor_carte(t, p){ R0(podium, mayor); place(mayor, 0, -14.4, 0, 'happy'); mayor.position.y = 1; mayor.userData.armL.rotation.x = -1.3 - Math.max(0, Math.sin(t * 5)) * .4; mayor.userData.armR.rotation.x = -1.3; cam(V(1.2, 4.4, -7.6 + p * .5), V(0, 3.7, -13.8), 40); sunFollow(V(0, 0, -12)); return {bubble: 'RETRAITE À LA CARTE !'}; },
  menu_board(t, p){ boardShot('CARTE', t, p, me, 'shock'); return {}; },
  mel_wide(t, p){ stallWide('mel', t, p, 'happy'); return {chipOverride: '🗳️ LFI · L\'AVENIR EN COMMUN'}; },
  mel_sign(t, p){ signClose('mel', t, p, 'happy'); return {}; },
  mel_face(t, p){ faceK('mel', t, p, 'happy'); return {bubble: '60 ANS… À TERME !'}; },
  lp_wide(t, p){ stallWide('lp', t, p, 'smug'); return {chipOverride: '🗳️ RN · PROJET 2027'}; },
  lp_sign(t, p){ signClose('lp', t, p, 'smug'); return {}; },
  bard_sign(t, p){ signClose('bard', t, p, 'side'); return {}; },
  rn_two(t, p){ R0(r2Cand.lp, r2Sign.lp, r2Cand.bard, r2Sign.bard); hold('lp', -1.6, 0, t, 'angry', .15); hold('bard', 1.0, 0, t + 1, 'side', -.15); cam(V(.6, 4.5, 13 - p * .6), V(.6, 4.2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ RN : DEUX PANCARTES'}; },
  ret_wide(t, p){ stallWide('ret', t, p, 'angry'); return {chipOverride: '🗳️ LR · RETAILLEAU'}; },
  ret_sign(t, p){ signClose('ret', t, p, 'angry'); return {}; },
  ret_face(t, p){ faceK('ret', t, p, 'smug'); return {bubble: 'TAUX PLEIN À 65 !'}; },
  phi_wide(t, p){ stallWide('phi', t, p, 'smug'); return {chipOverride: '🗳️ HORIZONS · PHILIPPE'}; },
  phi_sign(t, p){ signClose('phi', t, p, 'smug'); return {}; },
  phi_face(t, p){ faceK('phi', t, p, 'happy'); return {bubble: '45 ANNUITÉS !'}; },
  lineup(t, p){ const ks = ['mel', 'lp', 'ret', 'phi']; R0(...ks.map(k => r2Cand[k]), ...ks.map(k => r2Sign[k])); ks.forEach((k, i) => hold(k, -2.4 + i * 1.6, 3 - i * 4, t + i, 'smug', -.45)); cam(V(lerp(5.5, 4.5, p), 5.0, 11.5), V(-.4, 4.2, -3), 42); sunFollow(V(0, 0, 0)); return {}; },
  law_board(t, p){ boardShot('LOI', t, p, citizens[2], 'shock'); return {chipOverride: '📜 LA LOI ACTUELLE'}; },
  mayor_shrug(t, p){ R0(podium, mayor); place(mayor, 0, -14.4, 0, 'side'); mayor.position.y = 1; mayor.userData.armL.rotation.z = -.6 - Math.sin(t * 3) * .1; mayor.userData.armR.rotation.z = .6 + Math.sin(t * 3) * .1; cam(V(-1.0, 4.4, -7.8 + p * .5), V(0, 3.7, -13.8), 40); sunFollow(V(0, 0, -12)); return {bubble: 'APRÈS 2027, PROMIS !'}; },
  doyen_walk2(t, p){ R0(doyen, guichet, dossier); guichet.position.set(0, 0, -6); place(doyen, -1.5 + p * 1.5, 2.5 - p * 2, Math.PI - .3, 'happy'); bWalk(doyen, t, .35); dossier.position.set(doyen.position.x + .9, 2.0, doyen.position.z); cam(V(4, 4.6, 12 - p), V(0, 3, -2), 42); sunFollow(V(0, 0, -3)); return {chipOverride: '👴 TOUJOURS AU GUICHET'}; },
  doyen_look(t, p){ const ks = ['mel', 'lp', 'ret', 'phi']; R0(doyen, ...ks.map(k => r2Cand[k]), ...ks.map(k => r2Sign[k])); ks.forEach((k, i) => hold(k, -5.4 + i * 3.4, -2, t + i, 'smug')); place(doyen, lerp(-4, 4, p), 6, Math.PI, 'side'); bWalk(doyen, t, .3); doyen.userData.head.rotation.y = Math.sin(t * 3) * .3;
    cam(V(lerp(-3, 3, p), 4.2, 15), V(lerp(-2, 2, p), 3.8, 0), 42); sunFollow(V(0, 0, 0)); return {}; },
  doyen_close2(t, p){ R0(doyen); place(doyen, 0, 0, 0, 'shock'); doyen.rotation.y = Math.sin(t * 2) * .1; cam(V(.4, 3.6, 5.2 - p * .4), V(0, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'ET 102 ANS, PERSONNE ?'}; },
  guichet_note2(t, p){ R0(guichet); guichet.position.set(0, 0, -2); cam(V(0, 1.9, 8.4 - p * .5), V(0, 1.5, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  question_r2(t, p){ R0(doyen, me); place(doyen, -1.3, 4, .4, 'happy'); place(me, 1.3, 4, -.4, 'side'); cam(V(0, 3.4, 13 - p), V(0, 3.0, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'LA RETRAITE À 60 ?'}; },
  end_card(t, p){ R0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
