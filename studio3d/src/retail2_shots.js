// ===================== RETAILLEAU PARTIE 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const T0 = (...x) => { thawLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; snow.visible = false; feathers.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position, s = p.scale.y; cam(V(h.x + dx, 3.4 * s + dy + h.y, h.z + dz), V(h.x, 3.3 * s + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
const sweat = (p, t) => { p.position.x += Math.sin(t * 30) * .02; p.userData.armR.rotation.x = -2.2 + Math.sin(t * 8) * .5; };
const noSleeves = (...ps) => ps.forEach(p => showSleeves(p, false));
const SHOTS = {
  // 1 — le dégel
  town_thaw(t, p){ T0(piles, ...citizens.slice(0, 8), ...cars); cloudsMove(t); noSleeves(...citizens.slice(0, 8)); piles.position.set(0, 0, -8); melt(1 - p * .5); citizens.slice(0, 8).forEach((q, i) => { place(q, (i % 2 ? 7.4 : -7.4), -30 + ((i * 7 + t * 2) % 50), i % 2 ? Math.PI : 0, 'neutral'); bWalk(q, t + i, .9); });
    cars.forEach((q, i) => { q.position.set(i % 2 ? 2.4 : -2.4, 0, -60 + ((t * 6 + i * 30) % 120)); q.rotation.y = i % 2 ? Math.PI : 0; }); cam(V(lerp(28, 18, p), lerp(34, 22, p), 44), V(0, 2, -8), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '☀️ PARTIE 2 : LE DÉGEL'}; },
  sweat_face(t, p){ T0(citizens[1]); noSleeves(citizens[1]); place(citizens[1], 0, 4, 0, 'shock'); sweat(citizens[1], t); faceC(citizens[1], .4, 6.2 - p * .5); return {bubble: '« Il fait chaud ?! »'}; },
  thermo(t, p){ T0(thermoBoard); atB(thermoBoard, 0, 0); cam(V(.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; },
  // 2 — l'objet interdit
  pile_sleeve(t, p){ T0(bigPile, lostSleeve, citizens[2]); noSleeves(citizens[2]); bigPile.position.set(0, 0, 0); bigPile.scale.set(1, .55 * (1 - p * .4), 1); lostSleeve.position.set(.4, .3 + p * .5, .6); lostSleeve.rotation.set(-.5, 0, -.4); place(citizens[2], -2.2, 1.4, .9, 'shock');
    cam(V(2.6, 4.4, 10.5 - p * .6), V(-.8, 2.0, .6), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧊 DANS LA NEIGE QUI FOND…'}; },
  gasp_face(t, p){ T0(citizens[2]); noSleeves(citizens[2]); place(citizens[2], 0, 4, 0, 'shock'); citizens[2].userData.armL.rotation.x = citizens[2].userData.armR.rotation.x = -2.7; faceC(citizens[2], -.5, 6.2 - p * .5, .3, 38 * punch(p)); return {bubble: '« UNE MANCHE ! »'}; },
  sleeve_close(t, p){ T0(lostSleeve, citizens[2]); noSleeves(citizens[2]); place(citizens[2], 0, 0, 0, 'happy'); const a = citizens[2].userData.armR; a.rotation.x = -1.6; lostSleeve.position.set(.98, 3.2, 1.6); lostSleeve.rotation.set(Math.PI / 2 + Math.sin(t * 3) * .1, 0, 0);
    cam(V(-.6, 3.6, 6.8 - p * .5), V(.3, 3.1, .8), 40); sunFollow(V(0, 0, 0)); return {stamp: 'OBJET INTERDIT'}; },
  // 3 — tout le monde veut des manches
  crowd_sleeves(t, p){ T0(...citizens.slice(0, 6)); citizens.slice(0, 6).forEach((f, i) => { showSleeves(f, true); place(f, (i % 3 - 1) * 2.6, 3 + Math.floor(i / 3) * 2.6, 0, 'happy'); f.userData.armL.rotation.x = f.userData.armR.rotation.x = -2.8 + Math.sin(t * 10 + i) * .3; f.position.y = Math.abs(Math.sin(t * 8 + i)) * .35; });
    cam(V(0, 6, 21 - p), V(0, 3, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🧥 AVEC MANCHES !'}; },
  retail_doubt(t, p){ T0(retail); showSleeves(retail, false); place(retail, 0, 4, .15, 'neutral'); retail.userData.armR.rotation.x = -1.9; retail.userData.armR.rotation.z = -.5; faceC(retail, .6, 6.2 - p * .5); return {bubble: '« Des manches ?… »'}; },
  choice_board(t, p){ T0(choiceBoard); atB(choiceBoard, 0, 0); cam(V(-.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 4 — il consulte les adhérents
  urn_vote(t, p){ T0(urnR, citizens[3], ballotR); showSleeves(citizens[3], false); atB(urnR, 0, 0); place(citizens[3], -1.8, .2, Math.PI / 2, 'happy'); citizens[3].userData.armR.rotation.x = -1.4; ballotR.position.set(-.5, 3.4 - Math.max(0, p - .5) * 1.2, 0); ballotR.rotation.set(0, 0, .2);
    cam(V(2, 4.2, 7.4 - p * .6), V(-.4, 2.6, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: 'VOTE DES ADHÉRENTS LR'}; },
  vote_board(t, p){ T0(voteBoard); atB(voteBoard, 0, 0); cam(V(.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: 'C\'EST ARRIVÉ EN VRAI'}; },
  retail_proud(t, p){ T0(retail); showSleeves(retail, false); place(retail, 0, 4, 0, 'smug'); retail.userData.armR.rotation.x = -2.8 + Math.sin(t * 6) * .15; faceC(retail, -.5, 6.2 - p * .5); return {bubble: '« Pas besoin de primaire ! »'}; },
  // 5 — les sondages
  poll_board(t, p){ T0(pollBoard); atB(pollBoard, 0, 0); cam(V(-.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {chipOverride: 'AVEC OU SANS MANCHES'}; },
  retail_sad(t, p){ T0(retail); showSleeves(retail, p > .5); place(retail, 0, 4, -.15, 'scared'); faceC(retail, .5, 6.2 - p * .5); return {bubble: '« Même avec les manches ? »'}; },
  // 6 — la primaire
  prim_table(t, p){ T0(primTable, retail, attal, lisnard); atB(primTable, 0, 0); place(retail, -3.3, -1.8, 0, 'smug'); place(attal, -1.1, -1.8, 0, 'happy'); place(lisnard, 1.1, -1.8, 0, 'happy'); showSleeves(retail, false);
    cam(V(.5, 6.4, 19 - p), V(0, 3.8, -1.5), 44); sunFollow(V(0, 0, 0)); return {chipOverride: 'COMME DÉBUT NOVEMBRE'}; },
  attal_yes(t, p){ T0(attal); place(attal, 0, 4, 0, 'happy'); attal.userData.armR.rotation.x = -2.9 + Math.sin(t * 7) * .1; faceC(attal, .5, 6.2 - p * .5); return {chipOverride: 'GABRIEL ATTAL : OUI'}; },
  lisnard_yes(t, p){ T0(lisnard); place(lisnard, 0, 4, 0, 'happy'); lisnard.userData.armL.rotation.x = -2.9 + Math.sin(t * 7) * .1; faceC(lisnard, -.5, 6.2 - p * .5); return {chipOverride: 'DAVID LISNARD : OUI'}; },
  // 7 — un seul refuse
  philippe_arrive(t, p){ T0(primTable, retail, attal, lisnard, philippe); atB(primTable, 0, 0); place(retail, -3.3, -1.8, .3, 'neutral'); place(attal, -1.1, -1.8, .3, 'neutral'); place(lisnard, 1.1, -1.8, .3, 'neutral'); showSleeves(retail, false);
    const px = lerp(7.2, 3.6, p); place(philippe, px, 1.2, -Math.PI / 2 + .5, 'smug'); bWalk(philippe, t, 1 - p); cam(V(.5, 5.4, 15), V(3.4, 3.6, -.5), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '😏 ÉDOUARD PHILIPPE'}; },
  philippe_no(t, p){ T0(philippe); place(philippe, 0, 4, 0, 'smug'); philippe.userData.armL.rotation.x = philippe.userData.armR.rotation.x = -1.3; philippe.userData.armL.rotation.z = .9; philippe.userData.armR.rotation.z = -.9; faceC(philippe, .5, 7 - p * .5, .3); return {stamp: 'NON'}; },
  prim_board(t, p){ T0(primBoard); atB(primBoard, 0, 0); cam(V(.3, 4.4, 12 - p * .6), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  retail_shock(t, p){ T0(retail); showSleeves(retail, false); place(retail, 0, 4, .2, 'shock'); retail.userData.armL.rotation.x = retail.userData.armR.rotation.x = -2.8; faceC(retail, -.6, 6.2 - p * .5, .3, 38 * punch(p)); return {bubble: '« Mais il est devant ! »'}; },
  // 8 — la doudoune se déchire
  tug_wide(t, p){ T0(retail, philippe, bigVest); showSleeves(retail, false); place(retail, -2.2, 4, Math.PI / 2 - .6, 'angry'); place(philippe, 2.2, 4, -Math.PI / 2 + .6, 'smug'); retail.userData.armR.rotation.x = philippe.userData.armL.rotation.x = -1.5;
    bigVest.position.set(0, 2.4, 4); bigVest.scale.setScalar(.5); bigVest.userData.halves.forEach((h, i) => { h.position.x = (i ? 1 : -1) * Math.sin(t * 10) * .05; }); retail.position.x += Math.sin(t * 10) * .1; philippe.position.x += Math.sin(t * 10) * .1;
    cam(V(0, 4.4, 19 - p), V(0, 3, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: 'L\'ORDRE CONTRE LE CENTRE'}; },
  tug_close(t, p){ T0(bigVest, retail, philippe); place(retail, -2.2, 4, Math.PI / 2 - .6, 'angry'); place(philippe, 2.2, 4, -Math.PI / 2 + .6, 'angry'); showSleeves(retail, false); bigVest.position.set(0, 2.4, 4); bigVest.scale.setScalar(.5); bigVest.userData.halves.forEach((h, i) => { h.position.x = (i ? 1 : -1) * (.05 + p * .15); h.rotation.z = (i ? -1 : 1) * Math.sin(t * 14) * .05; });
    cam(V(.4, 3.6, 12 - p * .6), V(0, 2.8, 4), 40); sunFollow(V(0, 0, 4)); return {}; },
  rip(t, p){ T0(bigVest, retail, philippe, feathers); place(retail, -2.2 - p * 1.2, 4, Math.PI / 2, 'shock'); place(philippe, 2.2 + p * 1.2, 4, -Math.PI / 2, 'shock'); showSleeves(retail, false); bigVest.position.set(0, 2.4, 4); bigVest.scale.setScalar(.5); bigVest.userData.halves.forEach((h, i) => { h.position.x = (i ? 1 : -1) * (.2 + p * 2.4); h.rotation.z = (i ? -1 : 1) * p * .6; });
    burst(V(0, 2.6, 4), p * 1.4); cam(V(0, 4.4, 19 - p), V(0, 2.8, 4), 42 * punch(p)); sunFollow(V(0, 0, 4)); return {stamp: 'CRAC'}; },
  feathers_fall(t, p){ T0(feathers, ...citizens.slice(0, 5)); citizens.slice(0, 5).forEach((f, i) => { showSleeves(f, true); place(f, (i - 2) * 2.2, 5 + (i % 2) * 1.4, 0, 'shock'); f.userData.armL.rotation.x = f.userData.armR.rotation.x = -2.5; }); burst(V(0, 4, 4), 1.4 + p * .5);
    cam(V(0, 4.4, 16 - p), V(0, 3.4, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: 'TOUT LE MONDE EST SANS DOUDOUNE'}; },
  // 9 — question
  q_face(t, p){ T0(me); place(me, 0, 4, 0, 'smug'); me.userData.armR.rotation.x = -1.3; faceC(me, .4, 6.2 - p * .5); return {bubble: '« Et toi, tu dis quoi ? »'}; },
  end_card(t, p){ T0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
