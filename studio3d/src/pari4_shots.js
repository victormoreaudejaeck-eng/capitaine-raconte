// ===================== Parisiens partie 4 : plans =====================
const V4 = (...extra) => { pLook(); only(sky, town, clouds, ...extra); alarm(false, 0); setLight(false); border.userData.bar.rotation.z = 0; bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const cloudsMove4 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl4(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cl4(p, t, pr, mood, z = 20, x = 0, d = 5.8){ pl4(p, x, z, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + .4, 3.8, z + d - pr * .3), V(x, 3.45, z), 40); sunFollow(V(x, 0, z)); }
function brd4(k, pr){ board.position.set(0, 0, 2); board.rotation.y = 0; setBoard(k); cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const SHOTS = {
  // 1 — adopté
  me_face4(t, p){ V4(me); cl4(me, t, p, 'happy'); return {chipOverride: '🏡 PARTIE 4 : LE NOUVEAU DU VILLAGE'}; },
  cafe_stool(t, p){ V4(cafe, me, cup, ...folk.slice(0, 2)); pl4(me, -10.4, 7.5, Math.PI / 2 + .5, 'happy'); pl4(folk[0], -10.6, 4.4, Math.PI / 2 + .3, 'happy'); pl4(folk[1], -10.4, 10.6, Math.PI / 2 - .4, 'happy'); cup.position.set(-11.8, 1.2, 7.4); cam(V(-1 - p, 5, 13), V(-11, 3.4, 7.4), 44); sunFollow(V(-11, 0, 7)); return {bubble: 'MON TABOURET !'}; },
  baker_bread(t, p){ V4(baker, bakery); pl4(baker, -15.6, 30, Math.PI / 2, 'happy'); baker.userData.armR.rotation.x = -1.5; cam(V(-8.4 - p * .4, 4, 32.5), V(-15.6, 3.2, 30), 40); sunFollow(V(-15, 0, 30)); return {bubble: 'TA BAGUETTE, LE NOUVEAU !'}; },
  // 2 — un autre Parisien
  car_arrive(t, p){ V4(cars[1], newbie); cars[1].position.set(2.4, 0, 54 - p * 14); cars[1].rotation.y = Math.PI; pl4(newbie, -3, 30, .3, 'happy'); newbie.visible = p > .7; cam(V(-8, 4.6, 26), V(1, 1.8, 42), 42); sunFollow(V(0, 0, 40)); return {chipOverride: '🚗 CE MATIN…'}; },
  newbie_face(t, p){ V4(newbie); cl4(newbie, t, p, 'happy'); return {bubble: 'HELLO ! JE SUIS EN CALL.'}; },
  me_shock4(t, p){ V4(me); cl4(me, t, p, 'shock'); return {bubble: 'UN AUTRE PARISIEN ?!'}; },
  // 3 — le télétravail
  tele_board(t, p){ V4(board); brd4('tele', p); cloudsMove4(t); return {chipOverride: '✅ C\'EST VRAI'}; },
  newbie_laptop(t, p){ V4(newbie, cafe); pl4(newbie, -10.6, 7.4, Math.PI / 2 + .4, 'smug'); newbie.userData.armR.rotation.x = -.5; cam(V(-4.6, 3.9, 11 - p * .5), V(-10.4, 2.8, 7.4), 40); sunFollow(V(-10, 0, 7)); return {chipOverride: '💻 BUREAU : LA TERRASSE'}; },
  folk_whisper(t, p){ const g = folk.slice(2, 5); V4(...g); pl4(g[0], -2, 20, .5, 'side'); pl4(g[1], 0, 19.6, 0, 'shock'); pl4(g[2], 2, 20, -.5, 'side'); g[0].userData.head.rotation.y = .4; g[2].userData.head.rotation.y = -.4; cam(V(.3, 4.2, 29 - p * .6), V(0, 3.1, 20), 40); sunFollow(V(0, 0, 20)); return {bubble: 'PSST… UN TÉLÉTRAVAILLEUR.'}; },
  // 4 — la maison du boulanger
  sale_sign(t, p){ V4(bakery, newbie); pl4(newbie, -13.6, 27.4, -Math.PI / 2 - .7, 'smug'); cam(V(-6.5 + p * .5, 4.2, 37), V(-17.5, 3, 31), 42); sunFollow(V(-16, 0, 31)); return {chipOverride: '🏠 LA MAISON DU BOULANGER'}; },
  cash_case(t, p){ V4(cashCase, newbie); pl4(newbie, 0, 18.4, 0, 'smug'); cashCase.position.set(0, 1.3, 20.3); cashCase.rotation.set(0, 0, 0); cashCase.children[1].rotation.x = -2.0; cam(V(.2, 4.8, 26 - p * .4), V(0, 2.8, 19.6), 40); sunFollow(V(0, 0, 19)); return {bubble: 'CASH. SANS VISITER.'}; },
  baker_face4(t, p){ V4(baker); cl4(baker, t, p, 'smug', 20, 0, 6.8); return {bubble: 'J\'AI VU LES PRIX…'}; },
  // 5 — les prix
  safer_board(t, p){ V4(board); brd4('safer', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  folk_shock4(t, p){ const g = folk.slice(0, 5); V4(...g); g.forEach((f, i) => pl4(f, -4.4 + i * 2.2, 20 - Math.abs(i - 2) * .6, [.3, .15, 0, -.15, -.3][i], 'shock')); cam(V(0, 4.2, 33 - p * .6), V(0, 3, 19.5), 40); sunFollow(V(0, 0, 20)); return {stamp: '+9 %'}; },
  // 6 — le détecteur
  mayor_hand(t, p){ V4(mayorV); cl4(mayorV, t, p, 'smug'); mayorV.userData.armR.rotation.x = -1.4; return {bubble: 'TOI, TU SAIS LES RECONNAÎTRE.'}; },
  me_detector(t, p){ V4(detector, me); pl4(me, -.4, 67.6, .5, 'smug'); cam(V(-4.5, 3.8, 76 - p), V(1.4, 3, 66.4), 42); sunFollow(V(1, 0, 66)); return {chipOverride: '🚨 L\'INTERROGATOIRE'}; },
  // 7 — tu vas la laisser vide ?
  me_ask(t, p){ V4(me); cl4(me, t, p, 'angry'); me.userData.armR.rotation.x = -1.4; return {bubble: 'TU VAS LA LAISSER VIDE ?'}; },
  tlv_board(t, p){ V4(board); brd4('tlv', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  newbie_answer(t, p){ V4(newbie); cl4(newbie, t, p, 'happy'); return {bubble: 'NON. J\'Y VIS TOUTE L\'ANNÉE.'}; },
  folk_relief(t, p){ const g = folk.slice(3, 7); V4(...g); g.forEach((f, i) => pl4(f, -3.3 + i * 2.2, 20, [.3, .1, -.1, -.3][i], 'happy')); cam(V(0, 4.2, 31 - p * .6), V(0, 3, 20), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '😮‍💨 OUF'}; },
  // 8 — il passe le portique
  newbie_pass(t, p){ V4(detector, newbie); pl4(newbie, 2.5, 65.6 - p * 3, Math.PI, 'happy'); bWalk(newbie, t, .5); cam(V(1.2, 4, 56.5), V(2.5, 3, 64.5), 42); sunFollow(V(2, 0, 66)); return {chipOverride: '✔ RIEN. PAS D\'ALARME.'}; },
  newbie_hello(t, p){ V4(newbie, ...folk.slice(0, 2)); pl4(newbie, 0, 20, 0, 'happy'); newbie.userData.armR.rotation.x = -2.6 + Math.sin(t * 10) * .3; pl4(folk[0], -2.8, 22.5, 2.6, 'happy'); pl4(folk[1], 2.8, 22.5, -2.6, 'happy'); cam(V(.3, 4, 27.5 - p * .5), V(0, 3.2, 20.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'BONJOUR ! BONJOUR !'}; },
  folk_impressed(t, p){ const g = folk.slice(0, 5); V4(...g); g.forEach((f, i) => pl4(f, -4.4 + i * 2.2, 20 - Math.abs(i - 2) * .6, [.3, .15, 0, -.15, -.3][i], i % 2 ? 'happy' : 'smug')); cam(V(0, 4.2, 33 - p * .6), V(0, 3, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🐢 50 KM/H · ZÉRO « EN VRAI »'}; },
  // 9 — l'alarme… sur moi
  me_pass(t, p){ V4(detector, me); pl4(me, 2.5, 65.8 - p * 2.6, Math.PI, 'smug'); bWalk(me, t, .5); cam(V(1.2, 4, 56.5), V(2.5, 3, 64.5), 42); sunFollow(V(2, 0, 66)); return {chipOverride: '😎 MONTRER L\'EXEMPLE'}; },
  alarm_me4(t, p){ V4(detector, me); alarm(true, t); pl4(me, 2.5, 66.4, -.3, 'shock'); cam(V(-1, 3.8, 74.5 - p), V(2.5, 3, 66), 42); sunFollow(V(2, 0, 66)); return {alarmFx: true, stamp: 'PARISIEN DÉTECTÉ'}; },
  me_caught(t, p){ V4(me, detector); alarm(true, t); cl4(me, t, p, 'scared'); return {alarmFx: true, bubble: '« C\'EST TROP MIGNON, ICI. »'}; },
  // 10 — le vote
  vote4(t, p){ const g = folk.slice(0, 6); V4(...g); g.forEach((f, i) => { pl4(f, -4.6 + i * 1.85, 20 + (i % 2) * .8, 0, i % 3 ? 'smug' : 'happy'); f.userData.armR.rotation.x = -2.9 * Math.min(1, p * 3 + i * .1); }); cam(V(0, 4.4, 33 - p), V(0, 3.4, 20), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '✋ LE VILLAGE VOTE'}; },
  newbie_keys(t, p){ V4(newbie, keys); cl4(newbie, t, p, 'happy'); keys.position.set(.45, 2.6 + Math.sin(t * 5) * .05, 21); keys.rotation.set(0, 0, Math.sin(t * 4) * .3); newbie.userData.armR.rotation.x = -1.3; return {stamp: 'LA MAISON EST À LUI'}; },
  coop_me(t, p){ V4(coop, me, ...hens); coop.position.set(0, 0, 18); coop.rotation.y = 0; pl4(me, 2.2, 22.6, -.35, 'scared'); hens.forEach((h, i) => { h.position.set(-2 + i * .9, 0, 21.6 + (i % 2) * .4); h.rotation.y = Math.sin(t * 3 + i) * .6; }); cam(V(1.2, 4, 32 - p * .6), V(1, 2.6, 20.5), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '🐔 ET MOI… LE POULAILLER'}; },
  hen_close4(t, p){ V4(coop, ...hens); coop.position.set(0, 0, 16); hens.forEach((h, i) => { h.position.set(-1.2 + i * .8, 0, 20 + (i % 2) * .4); h.rotation.y = Math.sin(t * 3 + i) * .5; }); cam(V(.2, 1.8, 25.5 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'BIENVENUE, COLOC !'}; },
  // 11 — question
  q4(t, p){ V4(me, newbie, board); board.position.set(0, 0, -2); setBoard('safer'); pl4(me, -2.4, 4.6, .35, 'side'); pl4(newbie, 2.4, 4.6, -.35, 'happy'); cam(V(0, 4.8, 21 - p), V(0, 3.8, 2.5), 40); sunFollow(V(0, 0, 4)); return {bubble: 'SAUVEURS OU FLAMBEURS ?'}; },
  end_card(t, p){ V4(); cloudsMove4(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
