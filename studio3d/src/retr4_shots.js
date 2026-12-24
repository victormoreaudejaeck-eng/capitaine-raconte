// ===================== Retraites 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const R0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; smoke.forEach(m => m.visible = false); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function boardC(b, t, p){ R0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.6, 4.3, 13.6 - p * .8), V(.5, 4.1, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); }
function hold(k, x, z, t, mood = 'smug', ry = 0){ const c = r2Cand[k], s = r2Sign[k]; place(c, x, z, ry, mood); c.userData.armR.rotation.x = -2.75 + Math.sin(t * 4) * .08; const ox = Math.cos(ry) * .95, oz = -Math.sin(ry) * .95; s.position.set(x + ox, -.2 + Math.sin(t * 4) * .1, z + oz + .15); s.rotation.y = ry; }
function signClose(k, t, p, mood){ R0(r2Cand[k], r2Sign[k]); hold(k, 0, 0, t, mood); cam(V(.95, 4.7, 7.2 - p * .6), V(.75, 4.55, 0), 40); sunFollow(V(0, 0, 0)); }
function formIn(p, dz = 1.1){ p.updateMatrixWorld(true); p.userData.armR.rotation.x = p.userData.armL.rotation.x = -1.3; r4Form.position.copy(p.localToWorld(V(0, 2.4, dz))); r4Form.rotation.set(-.15, p.rotation.y, 0); }
const SHOTS = {
  // 1 — le doyen candidat
  poster_wide(t, p){ R0(doyen, r4Poster, ...citizens.slice(0, 4)); cloudsMove(t); r4Poster.position.set(0, 4.6, -1); r4Poster.rotation.set(0, 0, 0); place(doyen, 0, 1.4, 0, 'happy'); doyen.userData.armR.rotation.x = -2.8; citizens.slice(0, 4).forEach((c, i) => place(c, [-4.4, -2.6, 2.6, 4.4][i], 4 + (i % 2) * .6, Math.PI + [.4, .2, -.2, -.4][i], 'shock')); cam(V(.6, 5.4, 17 - p), V(0, 3.8, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👴 PARTIE 4 : LE DOYEN CANDIDAT'}; },
  doyen_face4(t, p){ R0(doyen); place(doyen, 0, 0, 0, 'happy'); doyen.userData.armR.rotation.x = -2.6; faceC(doyen, .5, 5.8 - p * .5, .3); return {bubble: 'JE ME PRÉSENTE !'}; },
  citizen_shock(t, p){ R0(citizens[1]); place(citizens[1], 0, 4, .1, 'shock'); faceC(citizens[1], -.5, 8 - p * .5); return {bubble: 'À 104 ANS ?!'}; },
  // 2 — les règles
  rules_board(t, p){ boardC(r4Rules, t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  doyen_count(t, p){ R0(doyen, r3Desk, r4Count); r3Desk.position.set(0, 0, 0); r3Desk.rotation.set(0, 0, 0); place(doyen, 0, -1.6, 0, 'neutral'); setCnt(0); r4Count.position.set(0, 6.4, -2.6); r4Count.rotation.set(0, 0, 0); cam(V(1.4, 5.0, 9.5 - p * .8), V(0, 4.0, -1.4), 42); sunFollow(V(0, 0, 0)); return {}; },
  doyen_worry(t, p){ R0(doyen); place(doyen, 0, 0, 0, 'scared'); faceC(doyen, -.5, 5.8 - p * .5, .3); return {bubble: 'CINQ CENTS ?!'}; },
  // 3 — la tournée des mairies
  mairie_walk(t, p){ R0(doyen); place(doyen, -1.4, 10 - p * 4, Math.PI, 'happy'); bWalk(doyen, t, .5); cam(V(5, 4, 2), V(-1, 3, 8), 42); sunFollow(V(0, 0, 8)); return {chipOverride: '🏛️ LA TOURNÉE DES MAIRIES'}; },
  mayor_form(t, p){ R0(mayor, doyen, r4Form); place(mayor, 1, 4, -.5, 'side'); place(doyen, -1.2, 4.4, .6, 'happy'); formIn(doyen, 1.0); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {}; },
  mayor_hesit(t, p){ R0(mayor); place(mayor, 0, 4, -.1, 'scared'); faceC(mayor, .5, 8.2 - p * .5); return {bubble: 'MON NOM SERAIT PUBLIÉ…'}; },
  pub_board(t, p){ boardC(r4Pub, t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  // 4 — les autres candidats
  cand_mel(t, p){ signClose('mel', t, p, 'smug'); return {}; },
  cand_ret(t, p){ signClose('ret', t, p, 'smug'); return {}; },
  cand_phi(t, p){ signClose('phi', t, p, 'smug'); return {}; },
  // 5 — 104 ans
  doyen_prog(t, p){ R0(doyen, r4Poster); place(doyen, -1.2, 2, .3, 'smug'); doyen.userData.armR.rotation.x = -1.8; r4Poster.position.set(1.4, 4.2, -1); r4Poster.rotation.set(0, -.1, 0); cam(V(0, 4.2, 11 - p * .6), V(0, 3.7, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'LA PREUVE ? C\'EST MOI.'}; },
  poster_close(t, p){ R0(r4Poster); r4Poster.position.set(0, 4, 0); r4Poster.rotation.set(0, 0, 0); cam(V(.2, 4, 6.8 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 6 — trois parrainages
  sign_mayor(t, p){ R0(mayor, r4Form); place(mayor, 0, 4, 0, 'side'); formIn(mayor, 1.0); faceC(mayor, .6, 9 - p * .5, .2); return {chipOverride: '✍️ PARRAIN N° 1 : LE MAIRE'}; },
  niece_face(t, p){ R0(r4Niece); place(r4Niece, 0, 4, .1, 'happy'); r4Niece.userData.armR.rotation.x = -1.6; faceC(r4Niece, .5, 8 - p * .5); return {chipOverride: '✍️ N° 2 : SA NIÈCE, ÉLUE'}; },
  senator_face(t, p){ R0(r4Senator, r4Form); place(r4Senator, 0, 4, -.1, 'happy'); formIn(r4Senator, 1.0); faceC(r4Senator, -.6, 9 - p * .5, .2); return {chipOverride: '✍️ N° 3 : UN SÉNATEUR', bubble: 'JOYEUX ANNIVERSAIRE !'}; },
  count3(t, p){ R0(r4Count, r3Desk, doyen); r3Desk.position.set(0, 0, 0); place(doyen, 0, -1.6, 0, 'happy'); setCnt(3); r4Count.position.set(0, 6.4, -2.6); r4Count.rotation.set(0, 0, 0); cam(V(.2, 5.8, 9.4 - p * .5), V(0, 6.0, -2.6), 40); sunFollow(V(0, 0, 0)); return {}; },
  mayor_oops(t, p){ R0(mayor); place(mayor, 0, 4, .1, 'shock'); faceC(mayor, -.5, 8.2 - p * .5); return {bubble: 'C\'EST PUBLIÉ ?!'}; },
  // 7 — 2022 et la date limite
  c2022_board(t, p){ boardC(r4C2022, t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  limit_board(t, p){ boardC(r4Limit, t, p); return {}; },
  doyen_calm(t, p){ R0(doyen); place(doyen, 0, 0, .1, 'smug'); faceC(doyen, .5, 5.8 - p * .5, .3); return {bubble: 'J\'AI L\'HABITUDE D\'ATTENDRE.'}; },
  // 8 — question
  q4(t, p){ boardC(r4Q, t, p); return {}; },
  end_card(t, p){ R0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
