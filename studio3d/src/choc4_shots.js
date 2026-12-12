// ===================== CHOCOLATINE PARTIE 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const C4 = (...extra) => { cLook(); only(sky, town, clouds, statue, ...extra); alarm(false, 0); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
function cu4(p, t, pr, mood, d = 6.3){ place(p, 0, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.4, 3.95, 4 + d - pr * .3), V(0, 3.6, 4), 40); sunFollow(V(0, 0, 4)); }
function brd4(b, pr){ C4(b); atB(b, 0, 0); cam(V(-.3, 4.4, 12 - pr * .6), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); }
function table3(t, moods = ['neutral', 'neutral', 'neutral']){ atB(summit, 0, 0); place(mayorC, -2.4, -1.6, .15, moods[0]); place(mayorB, 0, -1.9, 0, moods[1]); place(mayorP, 2.4, -1.6, -.15, moods[2]); }
const SHOTS = {
  // 1 — une troisième ville
  couque_sign(t, p){ C4(couqueSign, mayorB); cloudsMove(t); atB(couqueSign, 0, 29); place(mayorB, 2.9, 33.5 - p * 1.5, -.2, 'smug'); bWalk(mayorB, t, .7); cam(V(1.6, 5, 52 - p), V(.8, 4, 30), 42); sunFollow(V(0, 0, 30)); return {chipOverride: '🍫 PARTIE 4 : UNE 3e VILLE'}; },
  face_b(t, p){ C4(mayorB); cu4(mayorB, t, p, 'smug'); mayorB.userData.armR.rotation.x = -1.5; return {bubble: 'ICI : COUQUE AU CHOCOLAT !'}; },
  face_c4(t, p){ C4(mayorC); cu4(mayorC, t, p, 'shock'); return {chipOverride: 'VILLE CHOCOLATINE'}; },
  face_p4(t, p){ C4(mayorP); cu4(mayorP, t, p, 'shock'); return {chipOverride: 'VILLE PAIN AU CHOCOLAT'}; },
  // 2 — sommet à trois, unanimité
  summit3_wide(t, p){ C4(summit, mayorC, mayorB, mayorP, unanimBoard); table3(t); atB(unanimBoard, 0, -7); cam(V(1.5, 6.4, 12.5 - p), V(0, 3.4, -2.5), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '🤝 SOMMET À TROIS'}; },
  unanim_board(t, p){ brd4(unanimBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  me_worried(t, p){ C4(me); cu4(me, t, p, 'scared'); return {bubble: 'À L\'UNANIMITÉ ?!'}; },
  // 3 — la Belgique sait attendre
  record_board(t, p){ brd4(recordBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayors_wait(t, p){ C4(summit, mayorC, mayorB, mayorP, clock4); table3(t, ['side', 'smug', 'side']); clock4.position.set(0, 6.6, -5); clockAt(t * 3); mayorC.userData.head.rotation.z = Math.sin(t * 2) * .2; mayorP.userData.head.rotation.z = -Math.sin(t * 2) * .2; cam(V(0, 5.6, 11 - p), V(0, 4, -2.5), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⏳ JOUR 1… JOUR 541…'}; },
  face_b2(t, p){ C4(mayorB); cu4(mayorB, t, p, 'happy'); return {bubble: 'ON A LE TEMPS !'}; },
  // 4 — un quartier bloque tout
  quarter_non(t, p){ const g = folk.slice(0, 4); C4(nonBoard, ...g); atB(nonBoard, 0, 18); g.forEach((f, i) => { place(f, -3.3 + i * 2.2, 20.5, [.3, .1, -.1, -.3][i], 'angry'); f.userData.armR.rotation.x = -2.6 - Math.abs(Math.sin(t * 6 + i)) * .3; }); cam(V(0, 4.6, 33 - p), V(0, 3.4, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🏘️ UN SEUL QUARTIER'}; },
  ceta_board(t, p){ brd4(cetaBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  face_c_angry(t, p){ C4(mayorC); cu4(mayorC, t, p, 'angry'); mayorC.userData.armR.rotation.x = -1.6 + Math.sin(t * 9) * .2; return {bubble: 'UN SEUL QUARTIER ?!'}; },
  folk_non(t, p){ C4(folk[2]); cu4(folk[2], t, p, 'angry'); folk[2].userData.armR.rotation.x = -2.8; return {bubble: 'NON.'}; },
  // 5 — 4 jours, 4 nuits… et un café
  s2020_board(t, p){ brd4(s2020Board, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayors_tired(t, p){ C4(summit, mayorC, mayorB, mayorP, clock4); table3(t, ['scared', 'smug', 'scared']); clock4.position.set(0, 6.6, -5); clockAt(t * 8 + 20); [mayorC, mayorP].forEach((m, i) => { m.userData.head.rotation.x = .25 + Math.sin(t * 3 + i) * .1; }); cam(V(-1.5, 5, 9.5 - p), V(0, 3.6, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥱 4 JOURS, 4 NUITS'}; },
  coffee_idea(t, p){ C4(mayorP); cu4(mayorP, t, p, 'smug'); mayorP.userData.armR.rotation.x = -2.6; return {bubble: 'ET SI ON LUI OFFRAIT UN CAFÉ ?'}; },
  mayorB_coffee(t, p){ C4(mayorB, cup4, summit, mayorC, mayorP); atB(summit, 0, -2); place(mayorC, -2.4, -3.6, .15, 'happy'); place(mayorP, 2.4, -3.6, -.15, 'happy'); place(mayorB, 1.2 + p * 2, .5 + p * 2, .7, 'happy'); bWalk(mayorB, t, .6); mayorB.userData.armR.rotation.x = -1.2; cup4.position.set(mayorB.position.x + .5, 2.6, mayorB.position.z + 1.1); cam(V(0, 4.6, 12.5), V(3, 3, 2.5), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '☕ PAUSE CAFÉ'}; },
  cafe_board(t, p){ brd4(cafeBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  // 6 — signé à l'aube
  sign_dawn(t, p){ C4(summit, mayorC, mayorP, clock4); atB(summit, 0, 0); place(mayorC, -1.6, -1.6, .2, 'neutral'); place(mayorP, 1.6, -1.6, -.2, 'neutral'); mayorC.userData.armR.rotation.x = mayorP.userData.armL.rotation.x = -1.1; clock4.position.set(0, 6.6, -5); clockAt(10.5); cam(V(.6, 5.4, 9.5 - p * .8), V(0, 3.2, -1.5), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌅 SIGNÉ À L\'AUBE'}; },
  treaty4_board(t, p){ brd4(treaty4Board, p); return {}; },
  all_unhappy(t, p){ const g = folk.slice(0, 5); C4(...g); g.forEach((f, i) => place(f, -4.4 + i * 2.2, 20 - Math.abs(i - 2) * .5, [.3, .15, 0, -.15, -.3][i], i % 2 ? 'angry' : 'neutral')); cam(V(0, 4.4, 33 - p * .6), V(0, 3.4, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '😒 PERSONNE N\'EST CONTENT'}; },
  // 7 — battu… mais pas seul
  vote_out(t, p){ C4(urn3, folk[1], ballot, mayorB); atB(urn3, 0, 0); place(folk[1], -1.8, .2, Math.PI / 2, 'happy'); folk[1].userData.armR.rotation.x = -1.4; ballot.position.set(-.5, 3.4 - Math.max(0, p - .4) * 1.2, 0); ballot.rotation.set(0, 0, .2); place(mayorB, 2.4, 1.8, -.6, 'shock'); cam(V(1.4, 4.6, 13.5 - p * .6), V(.8, 3, .6), 40); sunFollow(V(0, 0, 0)); return {stamp: 'BATTU'}; },
  hu_board(t, p){ brd4(huBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  pfe_board(t, p){ brd4(pfeBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  face_b_smug(t, p){ C4(mayorB, cup4); cu4(mayorB, t, p, 'smug'); mayorB.userData.armR.rotation.x = -1.3; cup4.position.set(.9, 2.95, 5); return {bubble: 'J\'AI DES AMIS…'}; },
  // 8 — question
  q4(t, p){ brd4(q4Board, p); return {}; },
  end_card(t, p){ C4(couqueSign); atB(couqueSign, -3.5, 30); cloudsMove(t); cam(V(30 + p * 10, 40, 110), V(0, 0, 40), 40); sunFollow(V(0, 0, 40)); return {endcard: true}; },
};
