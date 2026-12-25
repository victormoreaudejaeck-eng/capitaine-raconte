// ===================== Dubaï 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const E0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; mayorPhone.visible = mayorGlasses.visible = false; d2Baton.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function selfie(p){ p.userData.armR.rotation.x = -1.9; p.userData.armR.rotation.z = .2; }
function boardShot(k, t, p, who, mood){ E0(d2Board, ...(who ? [who] : [])); d2Set(k); d2Board.position.set(0, 0, 0); d2Board.rotation.y = 0; if (who){ place(who, 2.1, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(.4, 4.6, 14.5 - p * .8), V(0, 4.7, 0), 40); sunFollow(V(0, 0, 0)); }
function face(who, t, p, mood, dx = .3){ place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
const crew = () => [baker, nurse, binman];
function councilSet(moods = ['happy', 'happy', 'happy']){ d3Council.position.set(0, 0, 0); d3Council.rotation.y = 0; crew().forEach((c, i) => place(c, -1.9 + i * 1.9, -1.4, 0, moods[i])); }
function confetti(t){ d4Conf.forEach((m, i) => { const ph = (t * .35 + i / d4Conf.length) % 1; m.position.set(-4 + (i * 37 % 80) / 10, 8 - ph * 8, -1 + (i * 13 % 30) / 10); m.rotation.set(t * 3 + i, t * 2 + i, 0); }); }
const SHOTS = {
  // 1 — l'élection
  town_d4(t, p){ const cs = citizens.slice(0, 6); E0(...cs, d3Poster); cloudsMove(t); d3Poster.position.set(-6.5, 4.4, -4); cs.forEach((c, i) => { place(c, (i % 2 ? 6.4 : -6.4) * .6, -20 + ((i * 8 + t * 2.4) % 34), i % 2 ? Math.PI : 0, 'happy'); bWalk(c, t + i, .9); }); cam(V(lerp(24, 14, p), lerp(24, 12, p), 34), V(0, 2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌴 VILLE DE DUBAÏ · PARTIE 4'}; },
  mayor_face4(t, p){ E0(mayor); mayorGlasses.visible = mayorPhone.visible = true; face(mayor, t, p, 'smug'); selfie(mayor); return {bubble: '2 MILLIONS D\'ABONNÉS 😎'}; },
  council_wide4(t, p){ E0(d3Council, ...crew()); councilSet(); crew().forEach((c, i) => { c.userData.head.rotation.y = Math.sin(t * 2 + i) * .15; }); cam(V(.3, 4.4, 12.5 - p * .8), V(0, 4.0, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖🩺🗑️ LISTE « CONSEIL DES MÉTIERS »'}; },
  baker_face4(t, p){ E0(baker); face(baker, t, p, 'happy'); baker.userData.armR.rotation.x = -1.6; return {bubble: 'NOUS : UN PROGRAMME 📋'}; },
  // 2 — la loi de 2025
  loi25_board(t, p){ boardShot('LOI25', t, p, citizens[3], 'happy'); return {chipOverride: '⚖️ NOUVEAU MODE DE SCRUTIN'}; },
  booth_vote(t, p){ const c = citizens[8]; E0(d3Booths, d3BureauSign, d3Urn, c); d3Booths.position.set(0, 0, -3); d3BureauSign.position.set(0, 6.6, -4.4); d3Urn.position.set(2.2, 0, 3.0); d3Urn.rotation.y = 0; place(c, -.6, 3.6, .5, 'happy'); c.userData.armR.rotation.x = -1.3; cam(V(.2, 4.8, 14 - p), V(.4, 3.4, 1.5), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🗳️ ON VOTE POUR TOUTE LA LISTE'}; },
  nurse_face4(t, p){ E0(nurse); face(nurse, t, p, 'smug', -.3); return {bubble: 'PARITÉ OBLIGATOIRE ✔'}; },
  // 3 — la liste du maire
  mayor_list(t, p){ E0(mayor, d2Board); d2Set('LISTE'); d2Board.position.set(0, 0, 0); d2Board.rotation.y = 0; place(mayor, 2.0, 3.4, -.4, 'smug'); mayorGlasses.visible = mayorPhone.visible = true; selfie(mayor); cam(V(.4, 4.6, 15.5 - p * .8), V(.1, 4.6, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📲 COLISTIERS RECRUTÉS EN DM'}; },
  liste_close(t, p){ E0(d2Board); d2Set('LISTE'); d2Board.position.set(0, 0, 0); d2Board.rotation.y = 0; cam(V(.2, 5.6, 13.2 - p * .5), V(0, 5.0, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'AUCUN N\'HABITE ICI'}; },
  mayor_shock4(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'shock', -.3); return {bubble: 'IL FAUT HABITER LÀ ?!'}; },
  // 4 — Saillans
  saill_board(t, p){ boardShot('SAILL', t, p, binman, 'happy'); return {chipOverride: '📍 L\'EXEMPLE DE SAILLANS'}; },
  council_meet(t, p){ const cs = citizens.slice(9, 13); E0(d3Council, ...crew(), ...cs); councilSet(['happy', 'side', 'happy']); cs.forEach((c, i) => { place(c, (i < 2 ? -2.6 : 2.6) + (i % 2 ? 0 : (i < 2 ? -.6 : .6)), 3.4 + (i % 2) * 1.6, i < 2 ? Math.PI / 2 + .3 : -Math.PI / 2 - .3, 'happy'); c.userData.armR.rotation.x = i % 2 ? -2.6 : 0; }); cam(V(.4, 5.6, 14.5 - p * .6), V(0, 3.4, 0), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🙋 RÉUNIONS OUVERTES À TOUS'}; },
  binman_face4(t, p){ E0(binman); face(binman, t, p, 'happy'); return {bubble: 'ON DÉCIDE ENSEMBLE'}; },
  // 5 — le tirage au sort
  mayor_lottery(t, p){ E0(mayor, d3Urn); d3Urn.position.set(-1.4, 0, 0); d3Urn.rotation.y = 0; place(mayor, 1.3, .9, -.6, 'smug'); mayorGlasses.visible = true; mayor.userData.armR.rotation.x = -2.0 - Math.sin(t * 6) * .25; mayor.userData.armR.rotation.z = .5; cam(V(.4, 4.4, 10.5 - p * .6), V(.1, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'TIRAGE AU SORT ! 🎲'}; },
  ccc_board(t, p){ boardShot('CCC', t, p, nurse, 'side'); return {chipOverride: '🎲 DÉJÀ ESSAYÉ (2019-2020)'}; },
  mayor_smug4(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'smug', .35); mayor.userData.head.rotation.z = Math.sin(t * 2) * .06; return {bubble: 'ET JE GARDE CE QUE JE VEUX'}; },
  citizen_angry4(t, p){ E0(citizens[4]); face(citizens[4], t, p, 'angry'); return {bubble: 'DÉJÀ VU… 🤨'}; },
  // 6 — le débat
  live_phone4(t, p){ E0(bigPhone); bigPhone.position.set(0, 4, 0); bigPhone.rotation.set(0, 0, Math.sin(t) * .02); const m = bigPhone.userData.s.material; m.map = D4_LIVE; m.needsUpdate = true; cam(V(0, 4, 8.6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  bilan_board(t, p){ boardShot('BILAN', t, p, baker, 'happy'); return {chipOverride: '📋 EUX : LEUR BILAN'}; },
  baker_bread4(t, p){ E0(baker, bakery); bakery.position.set(0, 0, -10); bakery.rotation.y = 0; face(baker, t, p, 'smug', -.3); return {bubble: 'LE PAIN, C\'EST NOUS 🥖'}; },
  nurse_proud4(t, p){ E0(nurse); face(nurse, t, p, 'happy', .3); return {bubble: 'ON L\'A DÉJÀ FAIT'}; },
  // 7 — le résultat
  urn_count(t, p){ const cs = citizens.slice(0, 3); E0(d3Urn, ...cs); d3Urn.position.set(0, 0, 0); d3Urn.rotation.y = 0; cs.forEach((c, i) => { place(c, [-2.6, 0, 2.6][i], [.4, -1.8, .4][i], [Math.PI / 2 - .3, 0, -Math.PI / 2 + .3][i], 'shock'); }); cs[1].userData.armR.rotation.x = -1.5 - Math.sin(t * 8) * .3; cam(V(.4, 5.4, 12.5 - p * .8), V(0, 3.0, 0), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🔢 DÉPOUILLEMENT'}; },
  result_board(t, p){ boardShot('RESULT', t, p, null); return {chipOverride: '🏆 À QUELQUES VOIX PRÈS'}; },
  crew_cheer(t, p){ E0(...crew(), ...d4Conf); crew().forEach((c, i) => { place(c, -2 + i * 2, 0, [.3, 0, -.3][i], 'happy'); c.position.y = Math.abs(Math.sin(t * 6 + i)) * .5; c.userData.armL.rotation.z = 2.6; c.userData.armR.rotation.z = -2.6; }); confetti(t); cam(V(.3, 4.0, 10 - p * .6), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'ON A GAGNÉ ! 🎉'}; },
  mayor_contest(t, p){ E0(mayor); mayorGlasses.visible = mayorPhone.visible = true; face(mayor, t, p, 'angry', -.3); selfie(mayor); return {bubble: 'JE CONTESTE ! (EN LIVE)'}; },
  // 8 — question
  question_d4(t, p){ E0(mayor, d3Council, ...crew()); councilSet(['happy', 'smug', 'happy']); place(mayor, 2.6, 3.6, -.5, 'side'); mayorGlasses.visible = mayorPhone.visible = true; selfie(mayor); cam(V(.6, 4.4, 15 - p), V(.4, 4.0, 1), 42); sunFollow(V(0, 0, 1)); return {bubble: 'DÉMOCRATIE OU BRICOLAGE ?'}; },
  end_card(t, p){ E0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
