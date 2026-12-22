// ===================== CHOCOLATINE PARTIE 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const C5 = (...extra) => { cLook(); only(sky, town, clouds, statue, ...extra); alarm(false, 0); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
function cu5(p, t, pr, mood, d = 6.3){ place(p, 0, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.4, 3.95, 4 + d - pr * .3), V(0, 3.6, 4), 40); sunFollow(V(0, 0, 4)); }
function brd5(b, pr){ C5(b); atB(b, 0, 0); cam(V(-.3, 4.4, 12 - pr * .6), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); }
function table5(moods = ['neutral', 'neutral', 'neutral']){ atB(summit, 0, 0); place(mayorC, -2.4, -1.6, .15, moods[0]); place(mayorB, 0, -1.9, 0, moods[1]); place(mayorP, 2.4, -1.6, -.15, moods[2]); }
function crowd5(mood, arm, n = 5){ const g = folk.slice(0, n); g.forEach((f, i) => { place(f, -4.4 + i * 2.2, 20.5 - Math.abs(i - 2) * .5, [.3, .15, 0, -.15, -.3][i], mood); if (arm) f.userData.armR.rotation.x = arm(i); }); return g; }
function urnShot(t, p, f, mood){ C5(urn3, f, ballot); atB(urn3, 0, 0); place(f, -1.8, .2, Math.PI / 2, mood); f.userData.armR.rotation.x = -1.4; ballot.position.set(-.5, 3.4 - Math.max(0, p - .4) * 1.2, 0); ballot.rotation.set(0, 0, .2); cam(V(2.6, 4.6, 9.4 - p * .6), V(-.7, 3.1, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  // 1 — reste à ratifier
  ratif_board(t, p){ brd5(ratifBoard, p); cloudsMove(t); return {chipOverride: '🥐 PARTIE 5 : LA RATIFICATION'}; },
  me_face5(t, p){ C5(me); cu5(me, t, p, 'smug'); return {bubble: 'C\'EST UNE FORMALITÉ.'}; },
  mayors3(t, p){ C5(summit, mayorC, mayorB, mayorP); table5(['smug', 'smug', 'smug']); cam(V(1.2, 5.4, 10.5 - p), V(0, 3.4, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '✍️ CHAQUE VILLE DOIT DIRE OUI'}; },
  // 2 — Chocolatine : non
  urn_c(t, p){ urnShot(t, p, folk[0], 'side'); return {chipOverride: '🗳️ VILLE CHOCOLATINE : RÉFÉRENDUM'}; },
  crowd_non(t, p){ C5(nonBoard, ...crowd5('angry', i => -2.6 - Math.abs(Math.sin(t * 6 + i)) * .3)); atB(nonBoard, 0, 17.5); cam(V(0, 4.6, 33 - p), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {stamp: 'NON'}; },
  tce_board(t, p){ brd5(tceBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  face_c5(t, p){ C5(mayorC); cu5(mayorC, t, p, 'shock'); return {bubble: 'NON ?!'}; },
  folk_face5(t, p){ C5(folk[2]); cu5(folk[2], t, p, 'angry'); folk[2].userData.armR.rotation.x = -2.8; return {bubble: 'C\'EST NON !'}; },
  // 3 — on change le titre
  face_c_smug(t, p){ C5(mayorC); cu5(mayorC, t, p, 'smug'); mayorC.userData.armR.rotation.x = -1.6; return {bubble: 'J\'AI UNE IDÉE…'}; },
  title_swap(t, p){ const b = p < .5 ? titleA : titleB; brd5(b, p); return {chipOverride: p < .5 ? '📄 LE MÊME TEXTE…' : '✏️ …NOUVEAU TITRE'}; },
  council5(t, p){ C5(...crowd5('smug', i => -2.9 * Math.min(1, p * 3 + i * .1), 6), mayorC); place(mayorC, 0, 15.5, 0, 'happy'); cam(V(0, 5, 34 - p), V(0, 3.4, 18), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🏛️ VOTE DU CONSEIL MUNICIPAL'}; },
  lisbon_board(t, p){ brd5(lisbonBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  me_shock5(t, p){ C5(me); cu5(me, t, p, 'shock'); return {bubble: 'ET LE RÉFÉRENDUM ?!'}; },
  // 4 — Couque : non, on revote
  urn_b(t, p){ urnShot(t, p, folk[3], 'angry'); return {chipOverride: '🗳️ VILLE COUQUE : RÉFÉRENDUM'}; },
  ie_board(t, p){ brd5(ieBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  face_b5(t, p){ C5(mayorB); cu5(mayorB, t, p, 'smug'); mayorB.userData.armR.rotation.x = -2.4; return {bubble: 'ON REVOTE !'}; },
  crowd_oui(t, p){ C5(ouiBoard, ...crowd5('happy', i => -2.8)); crowdBounce(t); atB(ouiBoard, 0, 17.5); cam(V(0, 4.6, 33 - p), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {stamp: 'OUI (2e ESSAI)'}; },
  // 5 — l'opt-out du croissant
  face_p5(t, p){ C5(mayorP); cu5(mayorP, t, p, 'smug'); mayorP.userData.armR.rotation.x = -1.5; return {bubble: 'OUI… SAUF LE CROISSANT.'}; },
  croissant_close(t, p){ C5(croissant, mayorP); place(mayorP, 0, 4, 0, 'smug'); croissant.position.set(1.15, 2.55, 5.1); croissant.rotation.set(.2, t * .8, 0); mayorP.userData.armR.rotation.x = -1.1; cam(V(.5, 3.5, 10 - p * .4), V(.4, 3.1, 4.4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '🥐 « OPT-OUT »'}; },
  dk_board(t, p){ brd5(dkBoard, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  // 6 — tout le monde a ratifié
  all_sign(t, p){ C5(summit, mayorC, mayorB, mayorP); table5(['happy', 'happy', 'happy']); [mayorC, mayorB, mayorP].forEach((m, i) => { m.position.y = Math.abs(Math.sin(t * 8 + i)) * .3; }); cam(V(1.2, 5.4, 10.5 - p), V(0, 3.4, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🎉 RATIFIÉ PARTOUT'}; },
  face_c_happy(t, p){ C5(mayorC); cu5(mayorC, t, p, 'happy'); mayorC.userData.armL.rotation.x = mayorC.userData.armR.rotation.x = -2.7; return {bubble: 'RATIFIÉ !'}; },
  me_puzzled(t, p){ C5(me); cu5(me, t, p, 'neutral'); return {bubble: 'IL Y AVAIT QUOI DEDANS ?'}; },
  mayors_shrug(t, p){ C5(summit, mayorC, mayorB, mayorP); table5(['side', 'side', 'side']); [mayorC, mayorB, mayorP].forEach(m => { m.userData.armL.rotation.z = -.6; m.userData.armR.rotation.z = .6; }); cam(V(-.8, 5.2, 10.6 - p * .6), V(0, 3.9, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🤷 PERSONNE NE SAIT'}; },
  // 7 — question
  q5(t, p){ brd5(q5Board, p); return {}; },
  end_card(t, p){ C5(couqueSign); atB(couqueSign, -3.5, 30); cloudsMove(t); cam(V(30 + p * 10, 40, 110), V(0, 0, 40), 40); sunFollow(V(0, 0, 40)); return {endcard: true}; },
};
function crowdBounce(t){ folk.slice(0, 5).forEach((f, i) => { f.position.y = Math.abs(Math.sin(t * 8 + i)) * .4; }); }
