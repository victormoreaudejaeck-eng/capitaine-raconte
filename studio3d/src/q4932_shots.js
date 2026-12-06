// ===================== 49.3 partie 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const P0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const QR = (z, bg, ...x) => { townLook(); only(...x); scene.background = new THREE.Color(bg); scene.fog = null; hemi.intensity = 2.2; sunLight.intensity = .9; sunFollow(V(0, 0, z)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); };
const bShot = (b, p) => { P0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
function q2Pocket(p){ p.updateMatrixWorld(true); q2Mini.position.copy(p.localToWorld(V(.42, 2.2, .5))); q2Mini.rotation.set(0, p.rotation.y, .15); q2Mini.scale.setScalar(.3); q2Mini.visible = true; }
const SHOTS = {
  // 1 — le tampon a disparu
  desk_empty(t, p){ QR(1100, 0x2a2018, q2Office); cam(V(1.4, 4.8, 1100 + 5.2 - p * .5), V(.3, 2.1, 1098), 42); return {chipOverride: '🔎 PARTIE 2 : LE TAMPON A DISPARU', stamp: 'VOLÉ !'}; },
  mayor_search(t, p){ QR(1100, 0x2a2018, q2Office, newMayor); place(newMayor, 0, 1100 + .6, 0, 'shock'); newMayor.userData.armR.rotation.x = newMayor.userData.armL.rotation.x = -2.6 + Math.sin(t * 9) * .3; faceC(newMayor, .5, 8.4 - p * .5, .4, 38 * punch(p)); return {bubble: 'MON TAMPON !'}; },
  wanted_poster(t, p){ P0(q2Notice, citizens[3], citizens[6]); cloudsMove(t); q2Notice.position.set(0, 0, 0); q2Notice.rotation.set(0, 0, 0); place(citizens[3], -1.9, 1.8, .6, 'shock'); place(citizens[6], 1.9, 2.0, -.6, 'scared'); cam(V(.3, 3.9, 9.4 - p * .5), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔎 AVIS DE RECHERCHE'}; },
  // 2 — plus personne ne sait voter
  council_lost(t, p){ P0(...citizens.slice(0, 8)); cloudsMove(t); citizens.slice(0, 8).forEach((c, i) => { place(c, -3.6 + (i % 4) * 2.4 + Math.floor(i / 4) * 1.2, -1 + Math.floor(i / 4) * 3, (i % 2 ? .3 : -.3), 'side'); c.userData.armR.rotation.x = -2.7; c.userData.armR.rotation.z = -.3 + Math.sin(t * 6 + i) * .15; }); cam(V(0, 4.6, 15 - p), V(0, 3.2, 1), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🤔 UN VRAI VOTE ?'}; },
  borne_board(t, p){ return bShot(q2BorneBoard, p); },
  lost_face(t, p){ P0(citizens[2]); place(citizens[2], 0, 4, .15, 'side'); citizens[2].userData.armR.rotation.x = -2.7; citizens[2].userData.armR.rotation.z = -.3; faceC(citizens[2], .5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: '« On vote… comment ? »'}; },
  // 3 — l'urne au grenier
  attic_wide(t, p){ QR(1300, 0x1a120c, q2Attic, me, q2UrnDusty); q2UrnDusty.position.set(1.6, 0, 1300 - 2.4); q2UrnDusty.rotation.set(0, -.3, 0); place(me, -1.6, 1300 - 2.0, 1.4, 'shock'); q2UrnDusty.position.set(1.4, 0, 1300 - 2.6); cam(V(.6, 4.6, 1300 + 9.5 - p), V(0, 2.8, 1300 - 2.0), 44); return {chipOverride: '🏚️ AU GRENIER'}; },
  urn_close(t, p){ QR(1300, 0x1a120c, q2Attic, q2UrnDusty); q2UrnDusty.position.set(0, 0, 1300 - 2); q2UrnDusty.rotation.set(0, 0, 0); cam(V(.4, 2.3, 1300 - 2 + 4.6 - p * .4), V(0, 1.1, 1300 - 2), 40); return {stamp: 'POUSSIÈRE'}; },
  manual_face(t, p){ QR(1300, 0x1a120c, q2Attic, me); place(me, 0, 1300, 0, 'scared'); me.userData.armR.rotation.x = -1.4; faceC(me, .5, 8.2 - p * .5); return {bubble: 'LE MODE D\'EMPLOI ?'}; },
  // 4 — commission mixte
  cmp_wide(t, p){ const L = citizens.slice(0, 7), R = reds.slice(0, 7); QR(1500, 0x2a2018, q2Cmp, ...L, ...R); L.forEach((c, i) => { place(c, -2.0, 1500 - 5 + i * 1.45, Math.PI / 2 - .55, 'angry'); c.userData.armR.rotation.x = -1.8 + Math.sin(t * 7 + i) * .5; }); R.forEach((c, i) => { place(c, 2.0, 1500 - 5 + i * 1.45, -Math.PI / 2 + .55, 'angry'); c.userData.armR.rotation.x = -1.8 + Math.sin(t * 7 + i + 1) * .5; }); cam(V(0, 6.0, 1500 + 10.5 - p), V(0, 2.6, 1500 - 1.0), 48); return {chipOverride: '🤝 COMMISSION MIXTE'}; },
  cmp_board(t, p){ return bShot(q2CmpBoard, p); },
  cmp_face(t, p){ QR(1500, 0x2a2018, q2Cmp, reds[0]); place(reds[0], 0, 1500 + 2.5, 0, 'angry'); reds[0].userData.armR.rotation.x = -2.4; faceC(reds[0], .5, 8.2 - p * .5); return {bubble: '« Jamais ! »'}; },
  // 5 — le vrai vote
  vote_queue(t, p){ P0(q2UrnTable, q2Urn, ...citizens.slice(0, 6)); cloudsMove(t); q2UrnTable.position.set(0, 0, 0); q2UrnTable.rotation.set(0, 0, 0); q2Urn.position.set(0, 1.68, 0); q2Urn.rotation.set(0, 0, 0); citizens.slice(0, 6).forEach((c, i) => { place(c, 2.4 + i * 1.5 - (t * .7) % 1.5, 1.6, -Math.PI / 2 + .3, 'happy'); bWalk(c, t + i, .6); }); cam(V(3.2, 5.0, 14.5 - p), V(2.6, 2.6, 0), 46); sunFollow(V(1, 0, 0)); return {chipOverride: '🗳️ UN VRAI VOTE'}; },
  ballot_close(t, p){ P0(q2UrnTable, q2Urn, ...q2Ballots); q2UrnTable.position.set(0, 0, 0); q2UrnTable.rotation.set(0, 0, 0); q2Urn.position.set(0, 1.68, 0); q2Urn.rotation.set(0, 0, 0); q2Ballots.forEach((b, i) => { const ph = (t * 1.1 + i * .27) % 1; b.position.set(-.15 + (i % 2) * .3, 3.45 + 1.8 * (1 - ph), .02); b.rotation.set(-.3, 0, Math.sin(t * 5 + i) * .25); b.visible = ph < .92; }); cam(V(.5, 4.4, 6.2 - p * .3), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'A VOTÉ !'}; },
  vote_board(t, p){ return bShot(q2VoteBoard, p); },
  happy_face(t, p){ P0(citizens[3]); place(citizens[3], 0, 4, 0, 'happy'); citizens[3].userData.armR.rotation.x = citizens[3].userData.armL.rotation.x = -2.8; citizens[3].position.y = Math.abs(Math.sin(t * 7)) * .25; faceC(citizens[3], .4, 8.8 - p * .5, .6); sunFollow(V(0, 0, 4)); return {bubble: 'ÇA PASSE !'}; },
  // 6 — une première
  first_board(t, p){ return bShot(q2FirstBoard, p); },
  party_wide(t, p){ P0(q2Conf, me, ...citizens.slice(0, 8)); q2ConfAt(t, 0, 1); place(me, 0, 3, 0, 'happy'); me.position.y = Math.abs(Math.sin(t * 7)) * .4; me.userData.armR.rotation.x = me.userData.armL.rotation.x = -2.9; citizens.slice(0, 8).forEach((c, i) => { place(c, -6 + (i % 4) * 4, -1 + Math.floor(i / 4) * 2.5, 0, 'happy'); c.position.y = Math.abs(Math.sin(t * 7 + i)) * .35; c.userData.armR.rotation.x = -2.8; }); cam(V(0, 4.6, 15 - p), V(0, 3.2, 1), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🎉 LA VILLE DÉCOUVRE LE DÉBAT'}; },
  debate_face(t, p){ P0(citizens[0], reds[1]); place(citizens[0], -1.1, 4, .4, 'happy'); place(reds[1], 1.1, 4, -.4, 'happy'); citizens[0].userData.armR.rotation.x = -1.6 + Math.sin(t * 5) * .3; cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« Et si on amendait ? »'}; },
  // 7 — la chute
  mayor_walk(t, p){ P0(newMayor, q2Mini); cloudsMove(t); place(newMayor, -3.5 + p * 5, 4, Math.PI / 2 - .5, 'smug'); bWalk(newMayor, t, 1); q2Pocket(newMayor); cam(V(1.2, 3.8, 13.5 - p * .5), V(newMayor.position.x * .6, 2.9, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🌅 UN MATIN…'}; },
  pocket_close(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, 0, 'smug'); q2Pocket(newMayor); cam(V(.9, 3.3, 4 + 7.4 - p * .4), V(.3, 3.0, 4.3), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '🔎 TROUVÉ !'}; },
  mayor_smug(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, -.1, 'smug'); newMayor.userData.armL.rotation.x = -1.2; q2Pocket(newMayor); faceC(newMayor, .5, 8.6 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: '« Pour le prochain budget… »'}; },
  // 8 — question
  q_face(t, p){ P0(newMayor, citizens[0], q2Mini); place(newMayor, -1.1, 4, .4, 'smug'); place(citizens[0], 1.1, 4, -.4, 'angry'); q2Pocket(newMayor); cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'DÉMOCRATIE OU BLOCAGE ?'}; },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
