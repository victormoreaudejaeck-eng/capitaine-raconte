// ===================== CHOCOLATINE PARTIE 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const C0 = (...extra) => { cLook(); only(sky, town, clouds, statue, ...extra); alarm(false, 0); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
const SHOTS = {
  // 1 — la guerre
  border_wide(t, p){ C0(border, mayorC, mayorP, ...folk.slice(0, 3), ...guards); cloudsMove(t); place(mayorC, -1.2, 64, 0, 'angry'); place(mayorP, 1.2, 76, Math.PI, 'smug');
    folk.slice(0, 3).forEach((f, i) => place(f, -4 + i * 2.2, 60, 0, 'angry')); place(guards[0], 4.4, 77.5, Math.PI, 'angry'); place(guards[1], -4.4, 78, Math.PI, 'angry');
    cam(V(7 - p * 2, 10, 44 - p * 2), V(0, 3, 70), 42); sunFollow(V(0, 0, 70)); return {chipOverride: 'PARTIE 3 : LA GUERRE'}; },
  face_c(t, p){ C0(mayorC); place(mayorC, 0, 4, 0, 'angry'); mayorC.userData.armR.rotation.x = -1.6 + Math.sin(t * 9) * .2; faceC(mayorC, .5, 6.2 - p * .5); return {chipOverride: 'VILLE CHOCOLATINE'}; },
  face_p(t, p){ C0(mayorP); place(mayorP, 0, 4, 0, 'smug'); faceC(mayorP, -.5, 6.2 - p * .5); return {chipOverride: 'VILLE PAIN AU CHOCOLAT'}; },
  me_scared(t, p){ C0(me); place(me, 0, 4, 0, 'scared'); faceC(me, .3, 6.2 - p * .5, .2, 38 * punch(p)); return {bubble: '« C\'est ma faute ?! »'}; },
  // 2 — l'amendement de 2018
  council_hands(t, p){ C0(...folk.slice(0, 6), mayorC); folk.slice(0, 6).forEach((f, i) => { place(f, (i % 3 - 1) * 2.4, 6 + Math.floor(i / 3) * 2.4, Math.PI, 'happy'); f.userData.armR.rotation.x = -Math.min(1, p * 3 + i * .1) * 3; }); place(mayorC, 0, 0, 0, 'happy');
    cam(V(3, 6, -9 + p), V(0, 3, 6), 44); sunFollow(V(0, 0, 3)); return {stamp: 'VOTÉ'}; },
  amend_board(t, p){ C0(amendBoard); atB(amendBoard, 0, 0); cam(V(.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: 'C\'EST ARRIVÉ EN VRAI'}; },
  amend_close(t, p){ C0(amendBoard); atB(amendBoard, 0, 0); cam(V(-.3, 4.4, 11 - p * .4), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {stamp: 'REJETÉ'}; },
  c_shock(t, p){ C0(mayorC); place(mayorC, 0, 4, .2, 'shock'); mayorC.userData.armL.rotation.x = mayorC.userData.armR.rotation.x = -2.8; faceC(mayorC, -.6, 6.2 - p * .5); return {bubble: '« Rejeté ?! »'}; },
  // 3 — le mur payé par les autres
  wall_rise(t, p){ C0(border, bwall, mayorC); bwall.position.set(0, 0, 60); wallUp(.15 + p * .85); place(mayorC, 3, 52, .3, 'smug'); cam(V(16, 7, 40 - p * 2), V(0, 3, 58), 42); sunFollow(V(0, 0, 58)); return {}; },
  c_speech(t, p){ C0(mayorC, bwall); bwall.position.set(0, 0, -4); wallUp(1); place(mayorC, 0, 4, 0, 'happy'); mayorC.userData.armR.rotation.x = -2.6; faceC(mayorC, .6, 6.2 - p * .5); return {bubble: '« Et c\'est eux qui paieront ! »'}; },
  wall_sign(t, p){ C0(bwall, wallSign); bwall.position.set(0, 0, -1); wallUp(1); atB(wallSign, 0, 1.2); cam(V(-.4, 4.4, 13 - p * .6), V(0, 3.4, 1.2), 40); sunFollow(V(0, 0, 1)); return {chipOverride: 'COMME TRUMP AVEC LE MEXIQUE'}; },
  p_laugh(t, p){ C0(mayorP); place(mayorP, 0, 4, 0, 'happy'); mayorP.userData.armL.rotation.x = -.4 + Math.sin(t * 12) * .2; faceC(mayorP, -.4, 6.2 - p * .5); return {bubble: '« Jamais de la vie. »'}; },
  // 4 — droits de douane
  price_board(t, p){ C0(priceBoard, border); atB(priceBoard, -2, 64, .25); cam(V(-1, 4.4, 76 - p * .6), V(-2, 3.4, 64), 40); sunFollow(V(0, 0, 64)); return {chipOverride: 'COMME TRUMP, AVRIL 2025'}; },
  baker_shock(t, p){ C0(bakery, baker); place(baker, -16, 30, Math.PI / 2, 'shock'); baker.userData.armL.rotation.x = baker.userData.armR.rotation.x = -2.6; faceC(baker, 6.2 - p * .5, .4); return {bubble: '« 2,40 € ?! »'}; },
  guard_tax(t, p){ C0(guards[0], bag, border); place(guards[0], 2, 66, 0, 'angry'); bag.position.set(2.9, 2.1, 66.7); bag.rotation.set(0, 0, 0); guards[0].userData.armR.rotation.x = -1.2; cam(V(1, 3.9, 71.4 - p * .4), V(2.3, 3, 66), 40); sunFollow(V(2, 0, 66)); return {stamp: 'TAXÉ'}; },
  folk_wallet(t, p){ C0(folk[3]); place(folk[3], 0, 4, 0, 'shock'); faceC(folk[3], .4, 6.2 - p * .5); return {bubble: '« Mon goûter… »'}; },
  // 5 — le référendum
  urn_vote(t, p){ C0(urn3, folk[1], ballot); atB(urn3, 0, 0); place(folk[1], -1.8, .2, Math.PI / 2, 'happy'); folk[1].userData.armR.rotation.x = -1.4; ballot.position.set(-.5, 3.4 - Math.max(0, p - .5) * 1.2, 0); ballot.rotation.set(0, 0, .2); cam(V(2, 4.2, 7.4 - p * .6), V(-.4, 2.6, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  result_board(t, p){ C0(resultBoard); atB(resultBoard, 0, 0); cam(V(.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: 'COMME LE BREXIT (2016)'}; },
  folk_cheer(t, p){ C0(...folk.slice(0, 5)); folk.slice(0, 5).forEach((f, i) => { place(f, (i - 2) * 2.2, 4 + (i % 2) * 1.6, 0, 'happy'); f.userData.armL.rotation.x = f.userData.armR.rotation.x = -2.8 + Math.sin(t * 10 + i) * .3; f.position.y = Math.abs(Math.sin(t * 8 + i)) * .4; }); cam(V(0, 4.6, 16 - p), V(0, 3, 4), 42); sunFollow(V(0, 0, 4)); return {}; },
  me_doubt(t, p){ C0(me); place(me, 0, 4, .2, 'neutral'); faceC(me, -.6, 6.2 - p * .5); return {bubble: '« Et maintenant ? »'}; },
  // 6 — les camions bloqués
  truck_queue(t, p){ C0(border, ...trucks); trucks.forEach((tr, i) => { tr.position.set(3.8, 0, 80 + i * 9.5); tr.rotation.set(0, Math.PI, 0); }); cam(V(-6, 9 - p * 2, 116 - p * 4), V(3, 2, 82), 42); sunFollow(V(0, 0, 90)); return {chipOverride: 'COMME À DOUVRES APRÈS LE BREXIT'}; },
  driver_face(t, p){ C0(driver, trucks[0]); trucks[0].position.set(3.8, 0, 80); trucks[0].rotation.set(0, Math.PI, 0); place(driver, 0, 76.4, -.3, 'neutral'); faceC(driver, -.8, -6.2 + p * .5); driver.rotation.y = Math.PI - .2; return {bubble: '« Ça fait des heures… »'}; },
  truck_aerial(t, p){ C0(border, ...trucks); trucks.forEach((tr, i) => { tr.position.set(3.8, 0, 80 + i * 9.5); tr.rotation.set(0, Math.PI, 0); }); cam(V(30 - p * 6, 40, 96), V(2, 0, 84), 42); sunFollow(V(0, 0, 84)); return {}; },
  // 7 — le compromis
  summit_wide(t, p){ C0(summit, mayorC, mayorP, treatyBoard); atB(summit, 0, 0); place(mayorC, -2.2, -1.6, 0, 'neutral'); place(mayorP, 2.2, -1.6, 0, 'neutral'); atB(treatyBoard, 0, -6); cam(V(2, 6, 11 - p), V(0, 3, -2), 44); sunFollow(V(0, 0, 0)); return {chipOverride: 'APRÈS UNE NUIT DE NÉGOCIATIONS'}; },
  treaty_board(t, p){ C0(treatyBoard); atB(treatyBoard, 0, 0); cam(V(-.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  handshake(t, p){ C0(mayorC, mayorP, summit); atB(summit, 0, -3); place(mayorC, -1.1, 0, Math.PI / 2, 'neutral'); place(mayorP, 1.1, 0, -Math.PI / 2, 'neutral'); mayorC.userData.armR.rotation.x = -1.4; mayorP.userData.armL.rotation.x = -1.4;
    const sh = Math.sin(t * 12) * .1; mayorC.userData.armR.rotation.x += sh; mayorP.userData.armL.rotation.x += sh; cam(V(.4, 5.2, 9 - p * .5), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  both_unhappy(t, p){ C0(mayorC, mayorP); place(mayorC, -1.1, 4, .2, 'angry'); place(mayorP, 1.1, 4, -.2, 'angry'); cam(V(0, 3.8, 11 - p * .6), V(0, 3.3, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: 'TOUT LE MONDE EST MÉCONTENT'}; },
  me_meh(t, p){ C0(me); place(me, 0, 4, -.2, 'smug'); faceC(me, .6, 6.2 - p * .5); return {bubble: '« Un vrai compromis, donc. »'}; },
  // 8 — question
  q_face(t, p){ C0(me); place(me, 0, 4, 0, 'smug'); me.userData.armR.rotation.x = -1.3; faceC(me, .4, 6.2 - p * .5); return {bubble: '« Et toi, tu dis quoi ? »'}; },
  end_card(t, p){ C0(border); cloudsMove(t); cam(V(30 + p * 10, 40, 110), V(0, 0, 40), 40); sunFollow(V(0, 0, 40)); return {endcard: true}; },
};
