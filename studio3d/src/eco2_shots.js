// ===================== Ville écolo 2 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const E0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function face(who, t, p, mood, dx = .3){ place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
const kid = (k, x, z, ry, mood) => { place(k, x, z, ry, mood); k.scale.setScalar(.65); };
const SHOTS = {
  // 1 — le Père Noël arrive en mars
  santa_arrive(t, p){ E0(santaBike, ...kidsWait, plantPot); plantPot.position.set(-3, 0, -6); santaBike.position.set(0, 0, lerp(-20, -4, p)); santaBike.rotation.set(0, 0, 0); pedal(santaBike, t, .4); bMood(santaBike.userData.rider, 'happy'); kidsWait.forEach((k, i) => kid(k, -2.2 + i * 4.4, 0, Math.PI, 'happy')); cloudsMove(t); cam(V(1.5, 4.2, 9 - p), V(0, 1.6, -8), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌱 VILLE ÉCOLO · PARTIE 2 · MI-MARS'}; },
  kids_cheer(t, p){ E0(...kidsWait); kidsWait.forEach((k, i) => { kid(k, -.8 + i * 1.6, 0, 0, 'happy'); k.userData.armL.rotation.x = k.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; k.position.y = Math.abs(Math.sin(t * 6 + i)) * .3; }); cam(V(0, 2.3, 6.6 - p * .3), V(0, 1.8, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'ENFIN !'}; },
  santa_face2(t, p){ E0(santaBike); santaBike.position.set(0, 0, 0); santaBike.rotation.set(0, 0, 0); pedal(santaBike, t, .3); bMood(santaBike.userData.rider, 'happy'); cam(V(3, 3.4, 2.4 - p * .3), V(0, 2.9, -.4), 40); sunFollow(V(0, 0, 0)); return {bubble: 'JOYEUX NOËL… EN MARS !'}; },
  // 2 — les élections
  gate_signs(t, p){ E0(gateEco, gateNext); gateEco.position.set(-3, 0, 0); gateNext.position.set(3, 0, -4); gateEco.rotation.y = .2; gateNext.rotation.y = -.2; cam(V(0, 4, 20 - p), V(0, 3, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: "🗳️ MARS : ÉLECTIONS CHEZ LES VOISINS"}; },
  ballot_n(t, p){ const cs = citizens.slice(0, 5); E0(ecoUrne, ...cs); ecoUrne.position.set(0, 0, -2); cs.forEach((c, i) => place(c, 0, 1 + i * 1.6 - p * 1.6, Math.PI, 'neutral')); ecoUrne.userData.env.position.y = 3.3 - (p % .5) * 2; cam(V(2.2, 4.4, -8.5 + p * .5), V(0, 2.8, 2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ LA VILLE D\'À CÔTÉ VOTE'}; },
  ballot_close(t, p){ E0(ecoUrne, citizens[2]); ecoUrne.position.set(0, 0, -1.6); place(citizens[2], 0, 0, Math.PI, 'happy'); citizens[2].userData.armR.rotation.x = -1.6; ecoUrne.userData.env.position.y = 3.3 - p * 1.6; cam(V(1.4, 4.0, -5.2 + p * .3), V(0, 3.0, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'A VOTÉ'}; },
  // 3 — Bordeaux 2026
  result_board(t, p){ E0(resBoard, nextMayor, ecoMayor); resBoard.position.set(0, 4.6, 0); place(nextMayor, -3.3, 3.4, .3, 'happy'); place(ecoMayor, 3.3, 3.4, -.3, 'shock'); cam(V(0, 4.4, 17.5 - p * .8), V(0, 4.1, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🏛️ COMME BORDEAUX, 22 MARS 2026'}; },
  newmayor_face(t, p){ E0(nextMayor); face(nextMayor, t, p, 'happy'); nextMayor.userData.armR.rotation.x = -2.6; return {bubble: 'LE VRAI SAPIN REVIENT !'}; },
  ecomayor_sad(t, p){ E0(ecoMayor); face(ecoMayor, t, p, 'scared'); ecoMayor.userData.head.rotation.x = .25; return {stamp: 'BATTU'}; },
  // 4 — l'arbre mort de 2020
  glass_tree(t, p){ E0(glassTree, glassSign, ecoMayor); glassTree.position.set(0, 0, -1); glassSign.position.set(0, 8.6, -1); place(ecoMayor, 3, 2, -.4, 'smug'); cam(V(-6, 4.4, 18 - p), V(0, 5, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🪟 BORDEAUX, 2020 : SAPIN EN VERRE'}; },
  dead_quote(t, p){ E0(deadSign, ecoMayor); deadSign.position.set(0, 6.2, -1); place(ecoMayor, 0, 1, 0, 'smug'); ecoMayor.userData.armR.rotation.x = -2.4; cam(V(.3, 4.8, 10 - p * .5), V(0, 4.6, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🌲 « UN ARBRE MORT » (2020)'}; },
  citizen_face(t, p){ E0(citizens[3]); face(citizens[3], t, p, 'side'); return {bubble: 'ET LES BOULES DE NOËL ?'}; },
  // 5 — le sapin revient
  truck_tree(t, p){ E0(treeTruck); treeTruck.position.set(2.4, 0, lerp(-30, 0, easeOut(p))); treeTruck.rotation.y = 0; cam(V(-1.2, 3.6, 13), V(2.4, 2.2, -8), 42); sunFollow(V(0, 0, -6)); return {chipOverride: '🚚 UN SAPIN NATUREL DE CORRÈZE'}; },
  cal_17nov(t, p){ E0(cal17, peyBerland); cal17.position.set(0, 4.8, 0); peyBerland.position.set(0, 2.4, .1); cam(V(.2, 4.0, 11.5 - p * .5), V(0, 3.8, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'ENGAGEMENT TENU'}; },
  big_tree_rise(t, p){ E0(bigTree, peyBerland, nextMayor); bigTree.position.set(0, 0, -2); bigTree.scale.setScalar(lerp(.4, 1, easeOut(Math.min(1, p * 1.6)))); peyBerland.position.set(-4.5, 2.6, 3); place(nextMayor, 3.2, 3, -.4, 'happy'); nextMayor.userData.armR.rotation.x = -2.8; cam(V(0, 7, 26 - p * 2), V(0, 7, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🎄 PLUS DE 15 MÈTRES'}; },
  tree_lights(t, p){ E0(bigTree); bigTree.position.set(0, 0, 0); bigTree.scale.setScalar(1); cam(V(Math.sin(p * 1.2) * 12, 9 + p * 4, Math.cos(p * 1.2) * 12), V(0, 9, 0), 42); sunFollow(V(0, 0, 0)); return {}; },
  // 6 — tout le monde part chez le voisin
  kids_run(t, p){ E0(gateNext, ...kidsWait, ...citizens.slice(5, 8)); gateNext.position.set(0, 0, -10); gateNext.rotation.y = 0; [...kidsWait, ...citizens.slice(5, 8)].forEach((c, i) => { if (i < 2) kid(c, -1 + i * 2, lerp(4, -6, p) + i * .6, Math.PI, 'happy'); else place(c, -3 + (i - 2) * 3, lerp(6, -4, p) + i * .5, Math.PI, 'happy'); bWalk(c, t * 1.4 + i, 1.4); }); cam(V(5, 4.5, 13), V(0, 2.4, -3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: "🏃 DIRECTION LA VILLE D'À CÔTÉ"}; },
  kid_face(t, p){ E0(kidsWait[0], bigTree); bigTree.position.set(0, 0, -14); bigTree.scale.setScalar(1); kid(kidsWait[0], 0, 0, 0, 'happy'); cam(V(.3, 2.5, 3.6 - p * .3), V(0, 2.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'IL EST GÉANT !'}; },
  santa_leave(t, p){ E0(santaBike, bigTree, gateNext); bigTree.position.set(0, 0, -34); bigTree.scale.setScalar(1); gateNext.position.set(-4, 0, -16); gateNext.rotation.y = 0; santaBike.position.set(0, 0, lerp(2, -16, p)); santaBike.rotation.set(0, Math.PI, 0); pedal(santaBike, t, .6); bMood(santaBike.userData.rider, 'happy'); cam(V(3, 5, 14), V(0, 5, -18), 42); sunFollow(V(0, 0, -10)); return {chipOverride: '🎅 LE PÈRE NOËL AUSSI'}; },
  // 7 — il reste la plante verte
  plant_alone(t, p){ E0(plantPot, ecoMayor); plantPot.position.set(0, 0, 0); plantPot.scale.setScalar(1.4); place(ecoMayor, 1.6, -.5, -.4, 'scared'); cam(V(-.4, 3.4, 10.5 - p * .6), V(.6, 2.6, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'TOUT SEUL'}; },
  protest(t, p){ E0(bigTree, ...protesters); bigTree.position.set(0, 0, -10); bigTree.scale.setScalar(1); protesters.forEach((q, i) => { place(q, -3 + i * 3, 2, 0, 'angry'); q.userData.armR.rotation.x = -.9 - Math.sin(t * 5 + i) * .25; }); cam(V(0, 4.4, 15 - p), V(0, 4.5, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '📢 DES OPPOSANTS DÉNONCENT « UN ARBRE MORT »'}; },
  protester_face(t, p){ E0(protesters[1]); face(protesters[1], t, p, 'angry'); protesters[1].userData.armR.rotation.x = -.9 - Math.sin(t * 5) * .25; return {bubble: 'ARBRE MORT !'}; },
  // 8 — question
  question_e2(t, p){ E0(protesters[0], nextMayor, santaBike); place(protesters[0], -2.6, 4, .4, 'angry'); place(nextMayor, 2.6, 4, -.4, 'happy'); santaBike.position.set(0, 0, 3.4); santaBike.rotation.set(0, 0, 0); pedal(santaBike, 0); bMood(santaBike.userData.rider, 'side'); cam(V(0, 3.8, 18 - p), V(0, 3.0, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'TRADITION OU ARBRE MORT ?'}; },
  end_card(t, p){ E0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
