// ===================== Dubaï 5 : plans =====================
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
  // 1 — installation, recours annoncé
  mairie_d5(t, p){ E0(d2Mairie, ...crew()); cloudsMove(t); d2Mairie.material.map = dSign([['MAIRIE', 130, 150, '#1f3d7a'], ['conseil des métiers', 70, 270, '#2b8a3e']], '#ffffff', '#111', 900, 310); d2Mairie.material.needsUpdate = true; d2Mairie.position.set(0, 5.2, -6); crew().forEach((c, i) => { place(c, -2.2 + i * 2.2, -1 + p * 2, 0, 'happy'); bWalk(c, t + i, .6); }); cam(V(lerp(-3, 3, p), 5, 15), V(0, 3.4, -3), 42); sunFollow(V(0, 0, -3)); return {chipOverride: '🌴 VILLE DE DUBAÏ · PARTIE 5'}; },
  crew_desk(t, p){ E0(d3Council, ...crew()); councilSet(['happy', 'happy', 'happy']); cam(V(.3, 4.4, 9.5 - p * .6), V(0, 3.2, 0), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '🥖🩺🗑️ AUX COMMANDES'}; },
  baker_face5(t, p){ E0(baker); face(baker, t, p, 'happy'); return {bubble: 'PREMIER DOSSIER : LE BUDGET !'}; },
  mayor_live5(t, p){ E0(mayor); mayorGlasses.visible = mayorPhone.visible = true; face(mayor, t, p, 'angry', -.3); selfie(mayor); return {bubble: 'RECOURS ! (EN LIVE)'}; },
  // 2 — 5 jours
  r119_board(t, p){ boardShot('R119', t, p, mayor, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  clock_close(t, p){ E0(d5Clock); d5Clock.position.set(0, 4, 0); d5Clock.rotation.set(0, 0, 0); cam(V(0, 4, 4.6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  mayor_run5(t, p){ E0(mayor, d5Court); d5Court.position.set(0, 0, -16); d5Court.rotation.y = 0; place(mayor, 0, 6 - p * 10, Math.PI, 'angry'); bWalk(mayor, t * 2.2, 1.3); mayorGlasses.visible = true; cam(V(6, 4.6, 16 - p * 6), V(0, 3.4, -6 - p * 4), 44); sunFollow(V(0, 0, -8)); return {chipOverride: '🏃 DERNIÈRE MINUTE'}; },
  mayor_proud5(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'happy', -.3); return {bubble: '17 H 59. PILE.'}; },
  court_door(t, p){ E0(d5Court, mayor); d5Court.position.set(0, 0, -6); d5Court.rotation.y = 0; place(mayor, -.2, .6, Math.PI, 'smug'); mayor.userData.armR.rotation.x = -2.6; mayorGlasses.visible = true; cam(V(-1.2, 4.6, 13.5 - p * .6), V(0, 3.8, -3), 42); sunFollow(V(0, 0, -4)); return {chipOverride: '📨 PROTESTATION DÉPOSÉE'}; },
  // 3 — conseil à 5 h
  council_5am(t, p){ const cs = citizens.slice(9, 12); E0(d3Council, d5Coffee, d5Hours, ...crew(), ...cs); councilSet(['side', 'scared', 'happy']); d5Coffee.position.set(0, 0, 0); d5Hours.position.set(0, 8.4, -1.7); cs.forEach((c, i) => place(c, [-5.2, 5.2, 6.4][i], [3, 3, 5][i], [-2.4, 2.4, 2.6][i], 'side')); cam(V(.4, 7, 16 - p * .6), V(0, 4.4, 0), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '☕ AVANT LE FOURNIL'}; },
  nurse_yawn(t, p){ E0(nurse); face(nurse, t, p, 'scared'); nurse.userData.armL.rotation.x = -2.4; return {bubble: 'JE SORS D\'UNE GARDE DE NUIT…'}; },
  binman_tired(t, p){ E0(binman); face(binman, t, p, 'side'); return {bubble: 'MA TOURNÉE COMMENCE À 6 H'}; },
  baker_flour(t, p){ E0(baker); face(baker, t, p, 'side', -.3); return {bubble: 'ET MOI, JE RETOURNE AU FOUR'}; },
  // 4 — statut de l'élu
  statut_board(t, p){ boardShot('STATUT', t, p, binman, 'happy'); return {chipOverride: '✅ C\'EST VRAI'}; },
  baker_calc5(t, p){ E0(baker); face(baker, t, p, 'shock'); baker.userData.armR.rotation.x = -2.2; return {bubble: 'JE GARDE MON FOURNIL !'}; },
  binman_face5(t, p){ E0(binman); face(binman, t, p, 'happy'); return {bubble: 'ET MOI, MA TOURNÉE !'}; },
  // 5 — l'opposition
  oppo_board(t, p){ boardShot('OPPO', t, p, mayor, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayor_smug5(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'smug'); return {bubble: 'MON ESPACE, MA PUB'}; },
  bull_close(t, p){ E0(d5Bull); d5Bull.scale.setScalar(1); d5Bull.position.set(0, 4, 0); d5Bull.rotation.set(0, Math.sin(t) * .05, 0); cam(V(0, 3, 9.6 - p * .8), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📰 LA TRIBUNE DE L\'OPPOSITION'}; },
  baker_read(t, p){ E0(baker, d5Bull); d5Bull.position.set(0, 3.4, .9); d5Bull.scale.setScalar(.4); d5Bull.rotation.set(-.3, Math.PI, 0); face(baker, t, p, 'angry'); return {bubble: 'DANS NOTRE JOURNAL ?!'}; },
  citizen_read(t, p){ E0(citizens[4]); face(citizens[4], t, p, 'shock'); return {bubble: 'UN CODE PROMO ?!'}; },
  // 6 — griefs tardifs, rejet
  mayor_newgrief(t, p){ E0(bigPhone); bigPhone.position.set(0, 4, 0); bigPhone.rotation.set(0, 0, Math.sin(t) * .02); const m = bigPhone.userData.s.material; m.map = D4_LIVE; m.needsUpdate = true; cam(V(0, 4, 8.6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📱 JOUR 9 : « ET AUSSI… »'}; },
  grief_board(t, p){ boardShot('GRIEF', t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  court_reject(t, p){ E0(d5Court); d5Court.position.set(0, 0, -6); d5Court.rotation.y = 0; cam(V(lerp(-5, 5, p), 6, 22), V(0, 4.4, -6), 42); sunFollow(V(0, 0, -6)); return {stamp: 'PROTESTATION REJETÉE'}; },
  mayor_shock5(t, p){ E0(mayor); mayorGlasses.visible = mayorPhone.visible = true; face(mayor, t, p, 'shock'); selfie(mayor); return {bubble: 'JE VAIS FAIRE UN LIVE !'}; },
  crew_cheer5(t, p){ E0(...crew(), ...d4Conf); crew().forEach((c, i) => { place(c, -2 + i * 2, 0, [.3, 0, -.3][i], 'happy'); c.position.y = Math.abs(Math.sin(t * 6 + i)) * .5; c.userData.armL.rotation.z = 2.6; c.userData.armR.rotation.z = -2.6; }); confetti(t); cam(V(.3, 4.0, 10 - p * .6), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'AU TRAVAIL ! 🥖'}; },
  // 7 — question
  question_d5(t, p){ boardShot('Q5D', t, p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ E0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
