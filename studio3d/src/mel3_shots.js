// ===================== Mélenchon partie 3 : plans =====================
const M0 = (...x) => { mLook(false); only(sky, town, clouds, ...x); rich.scale.setScalar(1); setDest('milieu'); cars.forEach((c, i) => { c.position.set(i % 2 ? 7.6 : -7.6, 0, [-6, 14, 46, 58][i]); c.rotation.set(0, 0, 0); }); };
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cu(p, t, pr, mood, x = 0, z = 20, d = 6.3, ry = 0){ const hat = tops.includes(p), ty = hat ? 3.95 : 3.6; if (hat) d = Math.max(d, 7.8); place(p, x, z, ry, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + .4, ty + .35, z + d - pr * .3), V(x, ty, z), 40); sunFollow(V(x, 0, z)); }
function brd(k, pr, z = 2){ board3.position.set(0, 0, z); board3.rotation.y = 0; setB3(k); cam(V(.3, 4.6, z + 16.5 - pr * .6), V(0, 4.4, z), 40); sunFollow(V(0, 0, z + 2)); }
function topsAt(n, cx, cz, ry, mood, gap = 2.1){ tops.slice(0, n).forEach((b, i) => place(b, cx + (i % 3 - 1) * gap, cz + Math.floor(i / 3) * 1.8, ry, mood)); }
function busAt(z){ bus.position.set(2.2, 0, z); bus.rotation.y = 0; }
const SHOTS = {
  // 1 — taxé partout, il fonde sa ville
  town_wide3(t, p){ M0(milieu, rich); cloudsMove(t); milieu.position.set(-4, 0, 40); milieu.rotation.y = 0; place(rich, -1.4, 43 + p * 2, 0, 'neutral'); bWalk(rich, t, .7); cam(V(26 - p * 6, 22 - p * 4, 80), V(-2, 3, 38), 42); sunFollow(V(0, 0, 40)); return {chipOverride: '⚖️ PARTIE 3 : LA VILLE DU MILIEU'}; },
  bern_tired(t, p){ M0(rich); cu(rich, t, p, 'scared'); return {bubble: 'TAXÉ PARTOUT…'}; },
  sign_plant(t, p){ M0(milieu, rich); milieu.position.set(0, 0, 20); milieu.rotation.y = 0; place(rich, 3.6, 22.5, -.5, 'happy'); rich.userData.armL.rotation.x = -2.6; cam(V(1, 5, 37.5 - p), V(.6, 4.8, 20), 40); sunFollow(V(0, 0, 21)); return {}; },
  bern_proud(t, p){ M0(rich); cu(rich, t, p, 'happy'); rich.userData.armR.rotation.x = -1.4; return {bubble: 'CHACUN SELON SES MOYENS !'}; },
  bern_office(t, p){ M0(taxOffice, rich); place(rich, -1.6, -44 + p * .5, .3, 'scared'); cam(V(2, 4.6, -30 - p), V(0, 4.4, -52), 42); sunFollow(V(0, 0, -50)); return {stamp: 'TAXÉ'}; },
  // 2 — le bus des milliardaires
  bus_arrive(t, p){ M0(bus); busAt(76 - p * 24); bus.rotation.y = Math.PI; cam(V(-3.5, 4.2, 30), V(1.5, 2.6, 56), 42); sunFollow(V(0, 0, 50)); return {chipOverride: '🚌 PREMIER JOUR'}; },
  bus_door(t, p){ M0(bus, ...tops.slice(0, 3)); busAt(46); tops.slice(0, 3).forEach((b, i) => { place(b, -.4 - i * 1.9, 50.5 - i * .3 + p * .6, -.3, 'smug'); bWalk(b, t + i, .6); }); cam(V(-7, 4.6, 64 - p), V(-1.2, 3.2, 49), 42); sunFollow(V(0, 0, 50)); return {}; },
  challenges_board(t, p){ M0(board3); brd('challenges', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  tops_smug(t, p){ M0(...tops); topsAt(6, 0, 18.5, 0, 'smug'); cam(V(0, 4.6, 31 - p * .8), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {}; },
  // 3 — ils vérifient
  top_face(t, p){ M0(tops[0]); cu(tops[0], t, p, 'side', 0, 20, 6.4); return {bubble: 'IL Y A UNE EXIT TAX ?'}; },
  bern_puzzled(t, p){ M0(rich); cu(rich, t, p, 'shock'); return {bubble: 'UNE QUOI ?'}; },
  tops_inspect(t, p){ M0(milieu, ...tops.slice(0, 3)); milieu.position.set(0, 0, 18); tops.slice(0, 3).forEach((b, i) => { place(b, -2.6 + i * 2.6, 22 + (i % 2) * .6, Math.PI + [-.3, 0, .3][i], 'side'); b.userData.head.rotation.x = -.2; }); cam(V(-6, 6, 33 - p), V(0, 4, 19), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '🔍 INSPECTION'}; },
  // 4 — l'exit tax
  bern_explain(t, p){ M0(rich, ...tops.slice(0, 2)); place(rich, 0, 20, 0, 'neutral'); rich.userData.armR.rotation.x = -1.6 + Math.sin(t * 5) * .2; place(tops[0], -2.4, 22.5, Math.PI - .6, 'side'); place(tops[1], 2.4, 22.5, Math.PI + .6, 'side'); cam(V(.6, 4.6, 33 - p), V(0, 3.6, 21), 40); sunFollow(V(0, 0, 21)); return {}; },
  exit_board(t, p){ M0(board3); brd('exit', p); return {}; },
  tops_cheer(t, p){ M0(...tops); topsAt(6, 0, 18.5, 0, 'happy'); tops.forEach((b, i) => { b.position.y = Math.abs(Math.sin(t * 8 + i)) * .5; b.userData.armL.rotation.x = b.userData.armR.rotation.x = -2.8; }); cam(V(0, 4.6, 31 - p * .8), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🥳 DEUX ANS SEULEMENT'}; },
  tops_whisper(t, p){ M0(tops[4], tops[5]); place(tops[4], -1.1, 20, .5, 'smug'); place(tops[5], 1.1, 20, -.5, 'happy'); tops[4].userData.head.rotation.y = .3; cam(V(.3, 4.3, 28.4 - p * .4), V(0, 3.9, 20), 40); sunFollow(V(0, 0, 20)); return {bubble: 'DEUX ANS, ÇA PASSE VITE…'}; },
  // 5 — la taxe Zucman
  tops_clap(t, p){ M0(tops[1]); cu(tops[1], t, p, 'happy', 0, 20, 6.6); tops[1].userData.armL.rotation.x = tops[1].userData.armR.rotation.x = -1.4; tops[1].userData.armL.rotation.z = -.4 - Math.abs(Math.sin(t * 12)) * .3; tops[1].userData.armR.rotation.z = .4 + Math.abs(Math.sin(t * 12)) * .3; return {}; },
  bern_add(t, p){ M0(rich); cu(rich, t, p, 'smug'); rich.userData.armR.rotation.x = -2.6; return {bubble: 'ICI : 2 % AU-DESSUS DE 100 M€'}; },
  zucman_board(t, p){ M0(board3); brd('zucman', p); return {}; },
  calc_close(t, p){ M0(calc, tops[2]); place(tops[2], 0, 20, 0, 'shock'); calc.position.set(.55, 2.7, 21.1); calc.rotation.set(-.2, 0, 0); tops[2].userData.armR.rotation.x = -1.2; cam(V(.5, 3.7, 26.2 - p * .3), V(.2, 3.2, 20.5), 40); sunFollow(V(0, 0, 20)); return {}; },
  // 6 — le Sénat
  tops_silence(t, p){ M0(...tops); topsAt(6, 0, 18.5, 0, 'shock'); cam(V(0, 4.6, 30 - p * .4), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🤐 SILENCE'}; },
  senat_board(t, p){ M0(board3); brd('senat', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  top_smirk(t, p){ M0(tops[3]); cu(tops[3], t, p, 'smug', 0, 20, 6.4); return {bubble: 'ET LE RN A VOTÉ CONTRE AUSSI'}; },
  bern_sigh(t, p){ M0(rich); cu(rich, t, p, 'side'); return {bubble: 'ÉVIDEMMENT…'}; },
  // 7 — départ
  tops_board_bus(t, p){ M0(bus, ...tops.slice(0, 4)); busAt(30); tops.slice(0, 4).forEach((b, i) => { place(b, -.2 - i * 1.6, 34 - p * 2 + i * .8, Math.PI / 2 + .3, 'smug'); bWalk(b, t + i, .8); }); cam(V(-10, 5, 47 - p), V(0, 3, 33), 42); sunFollow(V(0, 0, 33)); return {}; },
  bus_dest(t, p){ M0(bus); busAt(20); setDest('senat'); cam(V(1.4, 3.9, 33 - p * .6), V(2.2, 3.2, 25), 40); sunFollow(V(2, 0, 25)); return {stamp: 'DIRECTION SÉNAT'}; },
  bus_leave(t, p){ M0(bus, driver); bus.position.set(2.2, 0, 26 - p * 12); bus.rotation.y = Math.PI; setDest('senat'); place(driver, -2.2, 36, Math.PI * .8, 'neutral'); cam(V(-5, 4.2, 46), V(0, 2.6, 28), 42); sunFollow(V(0, 0, 30)); return {chipOverride: '👋 SEUL LE CHAUFFEUR DESCEND'}; },
  // 8 — ceux qui restent
  trio_wide(t, p){ M0(milieu, rich, bakerW, nurse, driver); milieu.position.set(0, 0, 14); [rich, bakerW, nurse, driver].forEach((f, i) => place(f, -2.85 + i * 1.9, 20.5, [.3, .1, -.1, -.3][i], 'happy')); cam(V(0, 4.8, 37 - p), V(0, 4, 18), 40); sunFollow(V(0, 0, 18)); return {chipOverride: '🥖 LA VILLE DU MILIEU'}; },
  driver_face(t, p){ M0(driver); cu(driver, t, p, 'happy'); return {bubble: 'NOUS, ON PAIE.'}; },
  bern_happy(t, p){ M0(rich); cu(rich, t, p, 'happy'); return {}; },
  // 9 — question
  q_board(t, p){ M0(board3, rich); brd('question', p); place(rich, 3.4, 7.5, -.5, 'side'); return {bubble: 'ON DURCIT ?'}; },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
