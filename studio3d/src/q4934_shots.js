// ===================== 49.3 partie 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const P0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const QR = (z, bg, ...x) => { townLook(); only(...x); scene.background = new THREE.Color(bg); scene.fog = null; hemi.intensity = 2.2; sunLight.intensity = .9; sunFollow(V(0, 0, z)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); };
const bShot = (b, p) => { P0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
function q2Pocket(p){ p.updateMatrixWorld(true); q2Mini.position.copy(p.localToWorld(V(.42, 2.2, .5))); q2Mini.rotation.set(0, p.rotation.y, .15); q2Mini.scale.setScalar(.3); q2Mini.visible = true; }
function holdStamp(p, up){ p.updateMatrixWorld(true); p.userData.armR.rotation.x = up ? -2.9 : -1.4; q2Mini.position.copy(p.localToWorld(up ? V(.95, 5.0, .2) : V(.95, 2.9, .9))); q2Mini.rotation.set(up ? 0 : Math.PI / 2, p.rotation.y, 0); q2Mini.scale.setScalar(.45); q2Mini.visible = true; }
const SIGNS = (cs) => cs.forEach((c, i) => { const s = q4Signs[i]; c.userData.armR.rotation.x = -2.9; c.updateMatrixWorld(true); s.position.copy(c.localToWorld(V(.95, 4.6, .1))); s.rotation.set(0, c.rotation.y, Math.sin(i + performance.now() * .002) * .05); });
const SHOTS = {
  // 1 — la pétition
  mayor_stamp(t, p){ QR(1100, 0x2a2018, q2Office, newMayor, q2Mini); place(newMayor, 0, 1100 + .6, 0, 'smug'); holdStamp(newMayor, true); faceC(newMayor, .5, 8.6 - p * .5, .5); return {chipOverride: '🗳️ PARTIE 4 : LE RÉFÉRENDUM', bubble: 'IL EST DE RETOUR !'}; },
  protest(t, p){ const cs = citizens.slice(0, 3); P0(...cs, ...q4Signs); cloudsMove(t); cs.forEach((c, i) => place(c, -2.4 + i * 2.4, 4 + (i % 2) * .6, [.25, 0, -.25][i], 'angry')); SIGNS(cs); cam(V(0, 4.8, 15.5 - p), V(0, 3.6, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '📣 RÉFÉRENDUM POUR L\'INTERDIRE'}; },
  me_sign(t, p){ P0(me, q4Petition); place(me, 0, 4, 0, 'happy'); me.userData.armR.rotation.x = me.userData.armL.rotation.x = -1.3; q4Petition.position.set(0, 2.9, 5.1); q4Petition.rotation.set(-.15, 0, 0); faceC(me, .6, 8.6 - p * .5, .2); return {bubble: 'JE SIGNE !'}; },
  citizen_face4(t, p){ P0(citizens[1]); place(citizens[1], 0, 4, .1, 'angry'); citizens[1].userData.armR.rotation.x = -2.6 + Math.sin(t * 8) * .2; faceC(citizens[1], .5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'INTERDIT, LE TAMPON !'}; },
  // 2 — la Constitution
  book4(t, p){ P0(me, q3Book); cloudsMove(t); place(me, 0, 4, 0, 'side'); me.userData.armR.rotation.x = me.userData.armL.rotation.x = -1.2; me.userData.armR.rotation.z = .3; me.userData.armL.rotation.z = -.3; q3Book.position.set(0, 2.15, 5.3); q3Book.rotation.set(-.75, 0, 0); cam(V(.6, 4.9, 12.6 - p * .5), V(0, 3.0, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '📖 LE 49.3 EST DANS LA CONSTITUTION'}; },
  art89_board(t, p){ return Object.assign(bShot(q4Art89, p), {chipOverride: '✅ C\'EST VRAI'}); },
  me_worry4(t, p){ P0(me); place(me, 0, 4, 0, 'scared'); faceC(me, -.5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'TOUT ÇA ?!'}; },
  // 3 — au 49.3 ?
  mayor_grin4(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, -.1, 'smug'); holdStamp(newMayor, false); faceC(newMayor, .5, 8.6 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'JE L\'ADOPTE AU 49.3 !'}; },
  stamp_up(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, .2, 'smug'); holdStamp(newMayor, true); cam(V(1.2, 3.2, 12 - p * .6), V(0, 4, 4), 44); sunFollow(V(0, 0, 4)); return {stamp: '49.3 ?'}; },
  senat_board(t, p){ return Object.assign(bShot(q4Senat, p), {chipOverride: '✅ C\'EST VRAI'}); },
  mayor_shock4(t, p){ P0(newMayor); place(newMayor, 0, 4, -.1, 'shock'); faceC(newMayor, -.5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'MÊME PAS ?!'}; },
  // 4 — le best-seller
  count_board(t, p){ return Object.assign(bShot(q4Count, p), {chipOverride: '✅ C\'EST VRAI'}); },
  dec18_board(t, p){ return bShot(q4Dec18, p); },
  stamp_slam(t, p){ QR(1100, 0x2a2018, q2Office, newMayor, q2Mini); place(newMayor, 0, 1100 + .6, 0, 'happy'); const k = Math.abs(Math.sin(t * 7)); newMayor.userData.armR.rotation.x = -1.2 - k * 1.2; newMayor.updateMatrixWorld(true); q2Mini.position.copy(newMayor.localToWorld(V(.95, 2.3 + k * 1.4, 1))); q2Mini.rotation.set(0, 0, 0); q2Mini.scale.setScalar(.45); q2Mini.visible = true; cam(V(1.4, 4.4, 1100 + 6.4 - p * .5), V(.2, 2.9, 1100 + .6), 42); return {chipOverride: '🔁 BOUM. BOUM. BOUM.'}; },
  me_count(t, p){ P0(me); place(me, 0, 4, 0, 'shock'); faceC(me, .5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: '130 FOIS ?!'}; },
  // 5 — le Conseil constitutionnel
  opp4(t, p){ P0(q3Bench, ...q3Opp); cloudsMove(t); q3Bench.position.set(0, 0, 0); q3Bench.rotation.set(0, 0, 0); q3Opp.forEach((c, i) => { place(c, -3.3 + i * 2.2, .1, 0, 'angry'); c.position.y = .1; c.userData.legL.rotation.x = c.userData.legR.rotation.x = -1.45; c.userData.armR.rotation.x = -2.6; }); cam(V(.3, 4.4, 14 - p * .6), V(0, 3.4, 0), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '⚖️ DERNIER RECOURS'}; },
  cc_board(t, p){ return Object.assign(bShot(q4Cc, p), {chipOverride: '✅ C\'EST VRAI'}); },
  opp_face4(t, p){ P0(q3Opp[1]); place(q3Opp[1], 0, 4, .1, 'smug'); faceC(q3Opp[1], .5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'MÊME MATIGNON A SAISI !'}; },
  mayor_idea(t, p){ P0(newMayor); place(newMayor, 0, 4, .1, 'smug'); newMayor.userData.armR.rotation.x = -2.4; faceC(newMayor, -.5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'BONNE IDÉE, ÇA…'}; },
  // 6 — le maire saisit les sages
  mayor_letter(t, p){ QR(1100, 0x2a2018, q2Office, newMayor, q4Letter); place(newMayor, 0, 1100 + .6, 0, 'smug'); newMayor.userData.armR.rotation.x = newMayor.userData.armL.rotation.x = -1.3; q4Letter.position.set(.15, 2.25, 1100 + 1.75); q4Letter.rotation.set(-.15, 0, 0); faceC(newMayor, .6, 9.8 - p * .5, .6); return {chipOverride: '✉️ LE MAIRE SAISIT LES SAGES'}; },
  verdict_board(t, p){ return Object.assign(bShot(q4Verdict, p), {chipOverride: '✅ CONFORME'}); },
  me_sad4(t, p){ P0(me); place(me, 0, 4, 0, 'scared'); me.userData.head.rotation.x = .2; faceC(me, .5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'DEPUIS 1958…'}; },
  // 7 — on range
  petition_down(t, p){ const cs = citizens.slice(0, 3); P0(...cs, ...q4Signs); cs.forEach((c, i) => place(c, -2.4 + i * 2.4, 4 + (i % 2) * .6, [.25, 0, -.25][i], 'scared')); q4Signs.forEach((s, i) => { s.position.set(-2.4 + i * 2.4 + .8, 0, 4.6 + (i % 2) * .6); s.rotation.set(0, 0, -1.2 - p * .3); }); cam(V(0, 4.8, 15.5 - p), V(0, 3, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '📦 ON RANGE LA PÉTITION'}; },
  mayor_pocket(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, -.1, 'happy'); q2Pocket(newMayor); faceC(newMayor, .5, 8.6 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'DANS LA POCHE.'}; },
  me_shrug4(t, p){ P0(me); place(me, 0, 4, 0, 'side'); me.userData.armL.rotation.z = -.6; me.userData.armR.rotation.z = .6; faceC(me, -.5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'ET LE RÉFÉRENDUM ?'}; },
  senat_face(t, p){ P0(q3Opp[2]); place(q3Opp[2], 0, 4, -.1, 'smug'); q3Opp[2].userData.armR.rotation.x = -1.5; faceC(q3Opp[2], -.5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {chipOverride: '🏛️ LE SÉNAT', bubble: 'NON MERCI.'}; },
  budget_party(t, p){ QR(1100, 0x2a2018, q2Office, newMayor, q2Mini); place(newMayor, 0, 1100 + .6, 0, 'happy'); newMayor.position.y = Math.abs(Math.sin(t * 8)) * .3; holdStamp(newMayor, true); cam(V(.4, 4, 1100 + 8.4 - p * .5), V(0, 3.6, 1100 + .6), 42); return {bubble: 'ET UN DE PLUS !'}; },
  citizens_sad(t, p){ const cs = citizens.slice(0, 3); P0(...cs); cs.forEach((c, i) => { place(c, -2.4 + i * 2.4, 4 + (i % 2) * .6, [.25, 0, -.25][i], 'scared'); c.userData.head.rotation.x = .25; }); cam(V(0, 4.6, 14.5 - p), V(0, 3.2, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '😶 LA VILLE SE TAIT'}; },
  // 8 — question
  q4(t, p){ return bShot(q4Q, p); },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
