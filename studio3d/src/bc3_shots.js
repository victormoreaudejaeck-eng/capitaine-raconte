// ===================== Centre 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const B3 = (...x) => { townLook(); only(sky, town, clouds, bcMtn, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; centerBadge.visible = true; bcHats.visible = false; tiltTown(0); };
const F3 = (...x) => { townLook(); only(sky, clouds, bc3Field, bcMtn, ...x); scene.fog = new THREE.Fog(0xbfdcf5, 500, 2000); centerBadge.visible = true; bcHats.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function face(who, t, p, mood, dx = .3, ox = 0, oz = 0){ place(who, ox, oz, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(ox + dx, 3.55, oz + 5.0 - p * .4), V(ox, 3.3, oz), 40); sunFollow(V(ox, 0, oz)); }
function carry(p, t){ bWalk(p, t, 1); bcCase.position.copy(p.position).add(V(.75, 1.15, 0)); bcCase.rotation.y = p.rotation.y; }
// salon pour la télé
const bc3Room = new THREE.Group(); scene.add(bc3Room); bc3Room.position.set(-400, 0, 0);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(0xc89a6a)); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; bc3Room.add(f);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), toon(0xf3e2c8)); w.position.set(0, 8, -9); bc3Room.add(w);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(5, 32), toon(0xf28c28)); rug.rotation.x = -Math.PI / 2; rug.position.set(0, .02, -1); bc3Room.add(rug); }
ALL.push(bc3Room);
const R3 = (...x) => { townLook(); only(bc3Room, bc3Tv, bc3Couch, ...x); scene.background = new THREE.Color(0xf3e2c8); scene.fog = null; centerBadge.visible = true; bcHats.visible = false; };
function sit(p){ p.userData.legL.rotation.x = p.userData.legR.rotation.x = -1.45; }
function sawAt(a){ bc3Saw.userData.plank.rotation.z = a; }
function onSaw(p, d, a){ const px = 600 + d * Math.cos(a), py = 1.8 + d * Math.sin(a); p.position.set(px, py, 0); p.rotation.set(0, 0, a); sit(p); }
const SHOTS = {
  // 1 — il cherche une ville
  road_bc3(t, p){ F3(mayor, bcCase); cloudsMove(t); place(mayor, 600, lerp(-40, -33, p), 0, 'side'); carry(mayor, t); cam(V(603.5, 6.2, -24), V(600, 2.2, -36), 42); sunFollow(V(600, 0, -34)); return {chipOverride: '🧳 LE MAIRE DU CENTRE · PARTIE 3'}; },
  mayor_walk3(t, p){ F3(mayor, bcCase); cloudsMove(t); place(mayor, lerp(592, 597, p), 30, Math.PI / 2, 'neutral'); carry(mayor, t); cam(V(lerp(595, 600, p), 3.4, 37.5), V(lerp(594, 599, p), 2.8, 30), 42); sunFollow(V(596, 0, 30)); return {bubble: 'IL ME FAUT UNE VILLE'}; },
  mayor_face3(t, p){ B3(mayor); cloudsMove(t); face(mayor, t, p, 'side'); return {bubble: 'QUI VEUT DE MOI ?'}; },
  // 2 — ville n° 1 : tout penche à gauche
  town_left(t, p){ B3(mayor, bcCase, bc3SignL); cloudsMove(t); tiltTown(.32 * Math.min(1, p * 2)); bc3SignL.position.set(3, 0, 66); bc3SignL.rotation.set(0, 0, .2); place(mayor, -1, 70, Math.PI, 'shock'); bcCase.position.set(-.2, .5, 70); cam(V(0, 16, 96 - p * 3), V(0, 4, 20), 50); sunFollow(V(0, 0, 20)); return {chipOverride: '⬅️ VILLE N° 1 : TOUT PENCHE À GAUCHE'}; },
  mayor_tilt_l(t, p){ B3(mayor); tiltTown(.32); face(mayor, t, p, 'shock', .3, 0, 30); mayor.userData.head.rotation.z = .3; mayor.rotation.z = .08; return {bubble: 'NON MERCI !'}; },
  // 3 — ville n° 2 : tout penche à droite
  town_right(t, p){ B3(mayor, bcCase, bc3SignR); cloudsMove(t); tiltTown(-.32 * Math.min(1, p * 2)); bc3SignR.position.set(-3, 0, 66); bc3SignR.rotation.set(0, 0, -.2); place(mayor, 1, 70, Math.PI, 'shock'); bcCase.position.set(1.8, .5, 70); cam(V(0, 16, 96 - p * 3), V(0, 4, 20), 50); sunFollow(V(0, 0, 20)); return {chipOverride: '➡️ VILLE N° 2 : TOUT PENCHE À DROITE'}; },
  mayor_tilt_r(t, p){ B3(mayor); tiltTown(-.32); face(mayor, t, p, 'angry', -.3, 0, 30); mayor.userData.head.rotation.z = -.3; mayor.rotation.z = -.08; return {bubble: 'TROP À DROITE !'}; },
  // 4 — la ville plate… vide
  flat_field(t, p){ F3(mayor, bcCase); cloudsMove(t); place(mayor, 600, 4, 0, 'happy'); bcCase.position.set(601, .5, 4.4); mayor.userData.armL.rotation.z = mayor.userData.armR.rotation.z = 0; mayor.userData.armR.rotation.x = mayor.userData.armL.rotation.x = -2.6; cam(V(610, 10, 22 - p * 2), V(600, 2.2, 0), 42); sunFollow(V(600, 0, 0)); return {chipOverride: '🎯 PILE AU MILIEU'}; },
  mayor_alone(t, p){ F3(mayor); face(mayor, t, p, 'happy', .3, 600, 4); return {bubble: 'IL Y A QUELQU\'UN ?'}; },
  field_aerial(t, p){ F3(mayor); cloudsMove(t); place(mayor, 600, 4, Math.sin(t * 2) * .8, 'side'); cam(V(632 - p * 6, 48, 64), V(600, 0, 0), 40); sunFollow(V(600, 0, 0)); return {stamp: '0 HABITANT'}; },
  // 5 — la grande primaire
  mayor_idea(t, p){ B3(mayor); face(mayor, t, p, 'smug'); mayor.userData.armR.rotation.x = -2.6; return {bubble: 'UNE GRANDE PRIMAIRE !'}; },
  primaire_board(t, p){ const cs = [...citizens.slice(0, 3), ...reds.slice(0, 3)]; B3(bc3Prim, mayor, ...cs); bc3Prim.position.set(0, 7.4, -6); bc3Prim.scale.setScalar(1); place(mayor, 4.6, -3.5, -.4, 'smug'); mayor.userData.armR.rotation.x = -2.2;
    cs.forEach((c, i) => place(c, -5 + i * 2, 4 + (i % 2) * 1.4, Math.PI, 'neutral')); cam(V(0, 7, 21 - p), V(0, 6.4, -6), 42); sunFollow(V(0, 0, -2)); return {chipOverride: '🗳️ COMME BAYROU, ÉTÉ 2026'}; },
  citizens_look(t, p){ B3(citizens[1], reds[1]); place(citizens[1], -.9, 0, .25, 'side'); place(reds[1], .9, .2, -.25, 'shock'); cam(V(0, 3.6, 6.2 - p * .3), V(0, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: '« TOUS », C\'EST QUI ?'}; },
  board_crowd(t, p){ const cs = [...citizens.slice(0, 6), ...reds.slice(0, 6)]; B3(bc3Prim, ...cs); bc3Prim.position.set(0, 7.4, -6); cs.forEach((c, i) => { place(c, -6 + (i % 6) * 2.4, 3 + Math.floor(i / 6) * 2, Math.PI, i % 3 ? 'neutral' : 'side'); }); cam(V(-9 + p * 3, 13, 22), V(0, 5, -4), 42); sunFollow(V(0, 0, 0)); return {}; },
  // 6 — les noms cités
  names_board(t, p){ B3(bc3Names, mayor); bc3Names.position.set(0, 9.6, -6); place(mayor, 4.6, -3, -.45, 'happy'); mayor.userData.armR.rotation.x = -2.3; cam(V(.5, 8, 18 - p), V(0, 8.4, -6), 44); sunFollow(V(0, 0, -4)); return {}; },
  names_close(t, p){ B3(bc3Names); bc3Names.position.set(0, 9.6, -6); const y = lerp(10.8, 7.2, p); cam(V(.1, y, 5), V(0, y, -6), 40); sunFollow(V(0, 0, -6)); return {}; },
  mayor_proud(t, p){ B3(mayor); face(mayor, t, p, 'smug', -.3); mayor.userData.armL.rotation.x = -2.4; return {bubble: 'QUE DU BEAU MONDE'}; },
  // 7 — la réponse de Breton
  letter_read(t, p){ B3(mayor, bc3Letter); place(mayor, 0, 0, 0, 'neutral'); mayor.userData.armL.rotation.x = mayor.userData.armR.rotation.x = -1.3; bc3Letter.position.set(0, 2.9, 1.5); bc3Letter.rotation.set(-.1, 2.3, 0); cam(V(2.6, 4.3, -.4 + p * .2), V(0, 2.9, 1.5), 40); sunFollow(V(0, 0, 0)); return {}; },
  letter_close(t, p){ B3(mayor, bc3Letter); place(mayor, 0, 0, 0, 'neutral'); mayor.userData.armL.rotation.x = mayor.userData.armR.rotation.x = -1.3; bc3Letter.position.set(0, 2.9, 1.5); bc3Letter.rotation.set(-.1, 2.3, 0); cam(V(1.55, 3.5, .75 - p * .1), V(0, 2.9, 1.5), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '✉️ THIERRY BRETON'}; },
  mayor_sad3(t, p){ B3(mayor); face(mayor, t, p, 'scared'); return {bubble: 'MÊME LUI ?'}; },
  // 8 — LCI, 13 décembre
  tv_room(t, p){ const cs = [citizens[2], reds[2], citizens[3]]; R3(...cs); bc3Tv.position.set(-400, 5.6, -7); bc3Tv.scale.setScalar(.8); bc3Couch.position.set(-400, 0, 2); bc3Couch.rotation.y = Math.PI;
    cs.forEach((c, i) => { place(c, -401.8 + i * 1.8, 2.2, Math.PI, 'neutral'); c.position.y = .5; sit(c); }); cam(V(-399.5, 7.6, 13 - p), V(-400, 4.6, -7), 42); sunFollow(V(-400, 0, 0)); return {}; },
  tv_close(t, p){ R3(); bc3Tv.position.set(-400, 5.6, -7); bc3Tv.scale.setScalar(.8); cam(V(-400, 5.6, 6.5 - p * .4), V(-400, 5.6, -7), 40); sunFollow(V(-400, 0, 0)); return {}; },
  viewer_face(t, p){ R3(reds[2]); place(reds[2], -400, 2, 0, 'side'); reds[2].position.y = .5; sit(reds[2]); reds[2].userData.head.rotation.y = Math.sin(t * 2) * .1; cam(V(-399.7, 4.0, 7.2 - p * .4), V(-400, 3.8, 2), 40); sunFollow(V(-400, 0, 2)); return {bubble: 'ENCORE ATTENDRE ?'}; },
  // 9 — la balançoire au centre
  seesaw_wide(t, p){ F3(bc3Saw, mayor); cloudsMove(t); bc3Saw.position.set(600, 0, 0); const a = Math.sin(t * 1.6) * .07; sawAt(a); onSaw(mayor, 0, a); bMood(mayor, 'smug'); cam(V(604, 5, 15 - p), V(600, 2.6, 0), 42); sunFollow(V(600, 0, 0)); return {chipOverride: '⚖️ PILE AU CENTRE'}; },
  seesaw_close(t, p){ F3(bc3Saw, mayor); bc3Saw.position.set(600, 0, 0); const a = Math.sin(t * 1.6) * .07; sawAt(a); onSaw(mayor, 0, a); bMood(mayor, 'side'); mayor.userData.head.rotation.y = Math.sin(t * 2.5) * .3; cam(V(600.4, 4.9, 5.6 - p * .3), V(600, 4.4, 0), 40); sunFollow(V(600, 0, 0)); return {bubble: 'J\'ATTENDS MON CANDIDAT'}; },
  seesaw_tip(t, p){ F3(bc3Saw, mayor); bc3Saw.position.set(600, 0, 0); const k = easeOut(Math.min(1, p * 1.6)); const a = .32 * k; sawAt(a); onSaw(mayor, -1.8 * k, a); bMood(mayor, 'shock'); mayor.userData.armL.rotation.x = mayor.userData.armR.rotation.x = -2.8; cam(V(602, 4.4, 13 - p), V(599, 2.8, 0), 42); sunFollow(V(600, 0, 0)); return {stamp: 'ÇA PENCHE QUAND MÊME'}; },
  // 10 — question
  question_bc3(t, p){ B3(mayor, citizens[0], reds[0]); place(citizens[0], 2.3, 4, -.4, 'angry'); place(mayor, 0, 4.3, 0, 'smug'); place(reds[0], -2.3, 4, .4, 'side'); cam(V(0, 4.6, 19 - p), V(0, 3.6, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'LA PRIMAIRE : OUI OU NON ?'}; },
  end_card(t, p){ B3(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
