// ===================== 49.3 partie 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const P0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const QR = (z, bg, ...x) => { townLook(); only(...x); scene.background = new THREE.Color(bg); scene.fog = null; hemi.intensity = 2.2; sunLight.intensity = .9; sunFollow(V(0, 0, z)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); };
const bShot = (b, p) => { P0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
function holdStamp(p, up){ p.updateMatrixWorld(true); p.userData.armR.rotation.x = up ? -2.9 : -1.4; q2Mini.position.copy(p.localToWorld(up ? V(.95, 5.0, .2) : V(.95, 2.9, .9))); q2Mini.rotation.set(up ? 0 : Math.PI / 2, p.rotation.y, 0); q2Mini.scale.setScalar(.45); q2Mini.visible = true; }
function q2Pocket(p){ p.updateMatrixWorld(true); q2Mini.position.copy(p.localToWorld(V(.42, 2.2, .5))); q2Mini.rotation.set(0, p.rotation.y, .15); q2Mini.scale.setScalar(.3); q2Mini.visible = true; }
const Z = 1500;
const sagesRoom = (...x) => { QR(Z, 0x2a2018, q2Cmp, q5Bench, ...q5Sages, ...x); q5Bench.position.set(0, 0, Z - 3); q5Sages.forEach((s, i) => place(s, -2.4 + i * 2.4, Z - 4.2, 0, 'side')); };
const budgetAt = (x, y, z, cut) => { q5Set(cut); q5Budget.position.set(x, y, z); q5Budget.rotation.set(0, 0, 0); };
const _sc = () => q5Scissors.scale.setScalar(1);
const SHOTS = {
  // 1 — le verdict attendu
  mayor_stamp5(t, p){ QR(1100, 0x2a2018, q2Office, newMayor, q2Mini, q5Budget); place(newMayor, 1.4, 1100 + .6, -.2, 'smug'); holdStamp(newMayor, true); budgetAt(-1.3, 3.4, 1100 + .4, false); cam(V(-.5, 4.2, 1100 + 10 - p * .6), V(-.2, 3.4, 1100), 42); return {chipOverride: '⚖️ PARTIE 5 : LES SAGES', bubble: 'BUDGET ADOPTÉ !'}; },
  opp_face5(t, p){ P0(q3Opp[1]); place(q3Opp[1], 0, 4, .1, 'smug'); faceC(q3Opp[1], .5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'ON SAISIT LES SAGES !'}; },
  sages_wide(t, p){ sagesRoom(); cam(V(.4, 5.2, Z + 10 - p * .8), V(0, 3.6, Z - 3.5), 42); return {chipOverride: '🗓️ VERDICT LE 30 DÉCEMBRE'}; },
  me_wait5(t, p){ P0(me); place(me, 0, 4, 0, 'side'); faceC(me, .5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'ALORS ?'}; },
  // 2 — vrai : l'essentiel validé
  cc30_board(t, p){ return Object.assign(bShot(q5Cc30, p), {chipOverride: '✅ C\'EST VRAI'}); },
  mayor_cheer5(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, 0, 'happy'); holdStamp(newMayor, true); faceC(newMayor, .5, 8.6 - p * .5, .6); sunFollow(V(0, 0, 4)); return {bubble: 'VALIDÉ ! J\'AVAIS DIT !'}; },
  // 3 — vrai : 5 cavaliers
  cav_board(t, p){ return Object.assign(bShot(q5Cav, p), {chipOverride: '✅ C\'EST VRAI'}); },
  sage_face(t, p){ QR(Z, 0x2a2018, q2Cmp, q5Sages[0]); place(q5Sages[0], 0, Z + 1, 0, 'side'); faceC(q5Sages[0], .5, 8.2 - p * .5); return {bubble: 'RIEN À FAIRE DANS UN BUDGET.'}; },
  // 4 — la ville : statue, parking, mardi férié
  budget_close(t, p){ QR(Z, 0x2a2018, q2Cmp, q5Budget); budgetAt(0, 3.4, Z, false); cam(V(0, 3.4, Z + 6.6 - p * .4), V(0, 3.4, Z), 40); return {chipOverride: '🔎 LE BUDGET DU MAIRE'}; },
  snip_statue(t, p){ _sc(); P0(q5Statue, q5Ped, q5Scissors); cloudsMove(t); q5Ped.position.set(0, .7, 0); place(q5Statue, 0, 0, 0, 'smug'); q5Statue.position.y = 1.4; q5Scissors.position.set(1.6, 4.2, 1.4); q5Scissors.rotation.set(0, -.8, Math.PI / 2); snip(t); cam(V(.4, 4.4, 10 - p * .6), V(0, 3.6, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '✂️ STATUE : DÉCOUPÉE'}; },
  snip_park(t, p){ _sc(); P0(q5Park, q5Scissors); q5Park.position.set(0, 0, 0); q5Scissors.position.set(1.2, 2.6, .8); q5Scissors.rotation.set(0, -.8, Math.PI / 2); snip(t); cam(V(.3, 2.6, 5.4 - p * .4), V(0, 2.3, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'CAVALIER'}; },
  sage_snip(t, p){ sagesRoom(q5Scissors); q5Scissors.position.set(1.9, 1.9, Z - 2.2); q5Scissors.rotation.set(0, -.9, Math.PI / 2); q5Scissors.scale.setScalar(1.2); snip(t); cam(V(.4, 4.6, Z + 7 - p * .5), V(0, 3.0, Z - 3.6), 42); return {chipOverride: '✂️ ON DÉCOUPE'}; },
  mayor_shock5(t, p){ P0(newMayor); place(newMayor, 0, 4, 0, 'shock'); faceC(newMayor, .5, 8.6 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'MON MARDI FÉRIÉ ?!'}; },
  // 5 — vrai : censure de fond
  fond_board(t, p){ return Object.assign(bShot(q5Fond, p), {chipOverride: '✅ C\'EST VRAI'}); },
  sage_face2(t, p){ QR(Z, 0x2a2018, q2Cmp, q5Sages[1]); place(q5Sages[1], 0, Z + 1, 0, 'side'); faceC(q5Sages[1], -.5, 8.2 - p * .5); return {bubble: 'IL FAUT DES CRITÈRES.'}; },
  opp_face5b(t, p){ P0(q3Opp[2]); place(q3Opp[2], 0, 4, -.1, 'happy'); faceC(q3Opp[2], -.5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'PAS DE CHÈQUE EN BLANC !'}; },
  me_face5q(t, p){ P0(me); place(me, 0, 4, 0, 'happy'); faceC(me, -.5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'AH, QUAND MÊME !'}; },
  // 6 — l'article 7 du maire
  art7_close(t, p){ QR(Z, 0x2a2018, q2Cmp, q5Budget); budgetAt(0, 3.4, Z, false); cam(V(0, 2.6, Z + 4.6 - p * .3), V(0, 2.6, Z), 40); return {chipOverride: '✂️ ARTICLE 7'}; },
  mayor_sad5(t, p){ P0(newMayor); place(newMayor, 0, 4, 0, 'scared'); faceC(newMayor, -.5, 8.6 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'ÇA AUSSI ?!'}; },
  // 7 — le budget troué
  budget_holes(t, p){ QR(1100, 0x2a2018, q2Office, q5Budget, newMayor); budgetAt(0, 3.6, 1100 - .4, true); place(newMayor, 2, 1100 + .8, -.4, 'scared'); cam(V(.4, 3.8, 1100 + 7.4 - p * .6), V(.4, 3.4, 1100), 42); return {chipOverride: '🧀 UN BUDGET À TROUS'}; },
  mayor_pocket5(t, p){ P0(newMayor, q2Mini); place(newMayor, 0, 4, -.1, 'happy'); q2Pocket(newMayor); faceC(newMayor, .5, 8.6 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: 'LE TAMPON, LUI, EST CONFORME.'}; },
  me_shrug5(t, p){ P0(me); place(me, 0, 4, 0, 'side'); me.userData.armL.rotation.z = .8; me.userData.armR.rotation.z = -.8; faceC(me, .5, 8 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'ON N\'EN SORTIRA JAMAIS.'}; },
  // 8 — question
  q5(t, p){ return Object.assign(bShot(q5Q, p), {chipOverride: '🗳️ À TOI DE DIRE'}); },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
