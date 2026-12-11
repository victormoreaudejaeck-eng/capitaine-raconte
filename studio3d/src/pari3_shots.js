// ===================== Parisiens partie 3 : plans =====================
const V3 = (...extra) => { pLook(); only(sky, town, clouds, ...extra); alarm(false, 0); setLight(false); border.userData.bar.rotation.z = 0; };
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function close3(p, t, pr, mood, z = 20, x = 0, d = 5.8){ place(p, x, z, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + .4, 3.8, z + d - pr * .3), V(x, 3.45, z), 40); sunFollow(V(x, 0, z)); }
function boardAt(k, pr){ board.position.set(0, 0, 2); board.rotation.y = 0; setBoard(k); cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const SHOTS = {
  // 1 — la période d'essai
  essai_board(t, p){ V3(board); boardAt('essai', p); cloudsMove(t); return {chipOverride: '🧳 PARTIE 3 : LA PÉRIODE D\'ESSAI'}; },
  me_face3(t, p){ V3(me); close3(me, t, p, 'scared'); return {bubble: '30 JOURS ?!'}; },
  detector3(t, p){ V3(detector, me); place(me, 2.5, 66.6, -.3, 'side'); cam(V(-1, 3.8, 76 - p), V(2.5, 3, 66), 42); sunFollow(V(2, 0, 66)); return {chipOverride: '🚨 LE DÉTECTEUR VEILLE'}; },
  // 2 — la lenteur
  slow_car(t, p){ V3(me, sign50, cars[0]); cars[0].position.set(2.4, 0, 34 + p * 2); cars[0].rotation.y = 0; sign50.position.set(-4.4, 0, 42); sign50.rotation.y = 0; place(me, -2.6, 37 + p * .8, 0, 'side'); bWalk(me, t, .25); cam(V(5, 4.4, 52), V(-.5, 2.4, 39), 42); sunFollow(V(0, 0, 40)); return {chipOverride: '🐢 ÉPREUVE 1 : LA LENTEUR'}; },
  sign50_close(t, p){ V3(sign50); sign50.position.set(0, 0, 30); sign50.rotation.y = 0; cam(V(0, 3.6, 34.4 - p * .3), V(0, 3.6, 30), 40); sunFollow(V(0, 0, 30)); return {}; },
  alarm_face3(t, p){ V3(me, detector); alarm(true, t); close3(me, t, p, 'happy'); return {alarmFx: true, bubble: '« COMME SUR LE PÉRIPH’ ! »'}; },
  periph_board(t, p){ V3(board); boardAt('periph', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  cars_jam(t, p){ V3(sign50, ...cars.slice(0, 3)); cars.slice(0, 3).forEach((c, i) => { c.position.set(2.4, 0, 30 + i * 6 + p * 1.5); c.rotation.y = 0; }); sign50.position.set(-3.6, 0, 46); cam(V(-6, 5, 58), V(1, 1.8, 38), 42); sunFollow(V(0, 0, 40)); return {stamp: '50 KM/H'}; },
  guard_face3(t, p){ V3(guards[0]); close3(guards[0], t, p, 'angry'); return {bubble: 'ICI, C\'EST PAS PARIS !'}; },
  // 3 — l'apéro
  apero_wide(t, p){ const g = folk.slice(0, 4); V3(apero, me, ...g); apero.position.set(0, 0, 10); apero.rotation.y = 0; g.forEach((f, i) => place(f, [-3.2, -1.1, 1.1, 3.2][i], 7.6, [.3, .1, -.1, -.3][i], 'happy')); place(me, 0, 13, Math.PI, 'smug'); cam(V(4, 7.5, 21 - p), V(0, 2.6, 9), 42); sunFollow(V(0, 0, 10)); return {chipOverride: '🫒 ÉPREUVE 2 : L\'APÉRO'}; },
  apero_me(t, p){ V3(me, apero); apero.position.set(0, 0, 17.6); apero.rotation.y = 0; close3(me, t, p, 'smug'); return {chipOverride: '⏱️ 27 MINUTES SANS « EN VRAI »'}; },
  envrai_alarm(t, p){ V3(me, detector, ...folk.slice(0, 2)); alarm(true, t); place(folk[0], -2.6, 17.5, .4, 'shock'); place(folk[1], 2.6, 17.5, -.4, 'shock'); close3(me, t, p, 'shock'); cam(V(.4, 4, 27 - p * .5), V(0, 3.3, 19), 40); return {alarmFx: true, bubble: '« EN VRAI… »'}; },
  // 4 — 2020
  exode_board(t, p){ V3(board); boardAt('exode', p); return {chipOverride: '📅 ÉPREUVE 3 : 2020'}; },
  baker_face3(t, p){ V3(baker); close3(baker, t, p, 'angry', 20, 0, 6.8); return {bubble: 'ON S\'EN SOUVIENT !'}; },
  folk_stare(t, p){ const g = folk.slice(2, 7); V3(...g); g.forEach((f, i) => { place(f, -4.4 + i * 2.2, 20 - Math.abs(i - 2) * .6, [.3, .15, 0, -.15, -.3][i], i % 2 ? 'angry' : 'side'); }); cam(V(0, 4.2, 34 - p * .6), V(0, 3, 19.5), 40); sunFollow(V(0, 0, 20)); return {}; },
  // 5 — le conseil municipal
  council_wide(t, p){ const g = folk.slice(0, 6); V3(board, mayorV, ...g); board.position.set(0, 0, -2); board.rotation.y = 0; setBoard('surtaxe'); place(mayorV, 0, 3, 0, 'smug'); g.forEach((f, i) => place(f, [-3.6, 3.6, -1.6, 1.6, -5, 5][i], [9, 9, 10, 10, 8, 8][i], Math.PI, 'neutral')); cam(V(0, 5.6, 18.5 - p), V(0, 3.9, 2), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🏛️ CONSEIL MUNICIPAL'}; },
  surtaxe_board(t, p){ V3(board); boardAt('surtaxe', p); return {}; },
  mayor_face3(t, p){ V3(mayorV); close3(mayorV, t, p, 'smug'); mayorV.userData.armR.rotation.x = -1.5; return {bubble: 'ON VOTE LA SURTAXE !'}; },
  me_sweat(t, p){ V3(me); close3(me, t, p, 'scared'); return {bubble: 'GLOUPS.'}; },
  // 6 — la question du maire
  mayor_ask(t, p){ V3(mayorV); close3(mayorV, t, p, 'side'); mayorV.userData.armR.rotation.x = -1.4; mayorV.userData.armR.rotation.z = .3; return {bubble: 'UNE RÉSIDENCE SECONDAIRE ?'}; },
  folk_wait(t, p){ const g = folk.slice(0, 4); V3(...g); g.forEach((f, i) => place(f, -3.3 + i * 2.2, 20, [.3, .1, -.1, -.3][i], 'shock')); cam(V(0, 4.2, 31 - p * .6), V(0, 3, 20), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🤫 SILENCE'}; },
  me_answer(t, p){ V3(me); close3(me, t, p, 'side'); return {bubble: 'JUSTE 9 M² À PARIS…'}; },
  council_vote(t, p){ const g = folk.slice(0, 6); V3(...g); g.forEach((f, i) => { place(f, -4.6 + i * 1.85, 20 + (i % 2) * .8, 0, i % 3 ? 'smug' : 'happy'); f.userData.armR.rotation.x = -2.9 * Math.min(1, p * 3 + i * .1); }); cam(V(0, 4.4, 33 - p), V(0, 3.4, 20), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '✋ VOTE À MAIN LEVÉE'}; },
  hen_close(t, p){ V3(coop, ...hens); coop.position.set(0, 0, 16); hens.forEach((h, i) => { h.position.set(-1.2 + i * .8, 0, 20 + (i % 2) * .4); h.rotation.y = Math.sin(t * 3 + i) * .5; }); cam(V(.2, 1.8, 25.5 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'COT COT ?'}; },
  // 7 — adopté
  laugh_wide(t, p){ const g = folk.slice(0, 6); V3(mayorV, me, baker, ...g); place(mayorV, .9, 3.5, -.2, 'happy'); place(me, -2.4, 7, .5, 'shock'); place(baker, 3.2, 4.2, -.4, 'happy'); g.forEach((f, i) => { place(f, -5 + i * 2, .5 + (i % 2) * .8, 0, 'happy'); f.position.y = Math.abs(Math.sin(t * 9 + i)) * .35; }); mayorV.position.y = Math.abs(Math.sin(t * 9)) * .3; cam(V(0, 5.4, 19 - p), V(0, 3.2, 3.5), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '😂 TOUT LE VILLAGE RIT'}; },
  coop_close(t, p){ V3(coop, ...hens); coop.position.set(0, 0, 20); coop.rotation.y = 0; hens.forEach((h, i) => { h.position.set(-1.8 + i * 1.2, 0, 22.6 + (i % 2) * .5); h.rotation.y = Math.sin(t * 2 + i) * .6; }); cam(V(.3, 3, 29 - p * .5), V(0, 1.6, 21), 40); sunFollow(V(0, 0, 21)); return {chipOverride: '🐔 LA TAILLE DU POULAILLER'}; },
  me_happy3(t, p){ V3(me); close3(me, t, p, 'happy'); return {stamp: 'ADOPTÉ'}; },
  // 8 — question
  q3(t, p){ V3(me, mayorV, board); board.position.set(0, 0, -2); setBoard('surtaxe'); place(me, -2.4, 4.6, .35, 'side'); place(mayorV, 2.4, 4.6, -.35, 'smug'); cam(V(0, 4.8, 21 - p), V(0, 3.8, 2.5), 40); sunFollow(V(0, 0, 4)); return {bubble: 'ON SURTAXE ?'}; },
  end_card(t, p){ V3(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
