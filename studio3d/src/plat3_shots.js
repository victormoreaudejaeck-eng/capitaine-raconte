// ===================== Plateau télé partie 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const P0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const PR = (...x) => { townLook(); only(podRoom, ...x); scene.background = new THREE.Color(0x15121a); scene.fog = null; hemi.intensity = 2.0; sunLight.intensity = .7; sunFollow(V(0, 0, 1300)); };
const PA = (...x) => { townLook(); only(parlRoom, ...x); scene.background = new THREE.Color(0x2a2018); scene.fog = null; hemi.intensity = 2.3; sunLight.intensity = 1.0; sunFollow(V(0, 0, 1500)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); };
const bShot = (b, p, extra = {}) => { P0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return extra; };
const pod4 = () => [citizens[0], reds[0], citizens[1], reds[1]];
function seatPod(t, mood = 'angry', tired = false){ pod4().forEach((c, i) => { const a = Math.PI - .78 + i * .52; const x = Math.sin(a) * 4.0, z = 1300 - .5 + Math.cos(a) * 4.0; place(c, x, z, a + Math.PI, typeof mood === 'function' ? mood(i) : mood); wearPhones(c, i); podMics[i].position.set(Math.sin(a) * 2.7, 1.6, 1300 - .5 + Math.cos(a) * 2.7); podMics[i].rotation.set(0, a + Math.PI, 0);
  if (tired){ c.userData.head.rotation.x = .35; } else { c.userData.armR.rotation.x = -1.6 + Math.sin(t * 8 + i) * .4; c.position.y = Math.abs(Math.sin(t * 6 + i)) * .12; } }); }
const BK = (...x) => { P0(bakery, ...x); };
const AU = (...x) => { townLook(); only(audRoom, ...x); scene.background = new THREE.Color(0x2a3040); scene.fog = null; hemi.intensity = 2.4; sunLight.intensity = 1.0; sunFollow(V(0, 0, 1700)); };
const seatPanel = (mood = 'neutral') => panel.forEach((m, i) => place(m, -3 + i * 3, 1700 - 5, 0, typeof mood === 'function' ? mood(i) : mood));
const seatCands = (moods) => pod4().forEach((c, i) => { place(c, -3.3 + i * 2.2, 1700 + 5.6, Math.PI, moods ? moods[i] : 'smug'); });
const HQ = () => { arcomHQ.position.set(0, 0, -2); arcomHQ.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — épisode 400
  pod_wide3(t, p){ PR(...pod4(), ...phonesH.slice(0, 4), ...podMics, podBoard3); seatPod(t); podBoard3.position.set(4.6, 0, 1300 + 1.5); podBoard3.rotation.set(0, -.5, 0); podBoard3.scale.setScalar(.75); cam(V(-.6 + p * .6, 6.6, 1300 + 13 - p), V(1, 3.2, 1300 - 1.5), 46); return {chipOverride: '🎙️ PARTIE 3 : LA CANDIDATURE'}; },
  chron_face3(t, p){ PR(reds[0], phonesH[1], podMics[1]); seatPod(t, 'happy'); faceC(reds[0], Math.sin(reds[0].rotation.y) * 7.6, Math.cos(reds[0].rotation.y) * 7.6, .4); return {bubble: 'ON VEUT LA TNT !'}; },
  pod_board3(t, p){ return bShot(podBoard3, p); },
  // 2 — l'appel aux candidatures
  aac_board(t, p){ return bShot(aacBoard, p); },
  deadline_board(t, p){ return bShot(deadlineBoard, p); },
  clock_close(t, p){ PR(wallClock); wallClock.position.set(0, 4.2, 1300 - 4.6); wallClock.rotation.set(0, 0, 0); cam(V(0, 4.2, 1300 + 1.4 - p * .6), V(0, 4.2, 1300 - 4.6), 40); return {stamp: '11 H 59'}; },
  // 3 — le dépôt
  run_dossier(t, p){ P0(arcomHQ, dossier, citizens[0], reds[0], citizens[1]); cloudsMove(t); HQ(); const xs = [-1.6, 0, 1.6]; [citizens[0], reds[0], citizens[1]].forEach((c, i) => { place(c, xs[i], 16 - p * 7, Math.PI, 'shock'); bWalk(c, t + i * .4, 2); c.userData.armL.rotation.x = c.userData.armR.rotation.x = -2.6; }); dossier.position.set(0, 5.4, 15 - p * 7); dossier.rotation.set(0, .1, 0); dossier.scale.setScalar(.6); cam(V(6, 4.2, 29 - p * 4), V(0, 3.6, 6), 46); sunFollow(V(0, 0, 8)); return {chipOverride: '🏃 11 H 59'}; },
  dossier_close(t, p){ P0(dossier); dossier.position.set(0, 0, 4); dossier.rotation.set(0, 0, 0); dossier.scale.setScalar(1); cam(V(.3, 2.2, 14 - p * .6), V(0, 1.7, 4), 40); sunFollow(V(0, 0, 4)); return {}; },
  arcom_desk(t, p){ P0(arcomHQ, dossier, panel[1], reds[0]); cloudsMove(t); HQ(); place(panel[1], 0, -.2, 0, 'shock'); place(reds[0], 1.6, 4.2, Math.PI + .3, 'happy'); dossier.position.set(-1.7, 1.3, 2.4); dossier.rotation.set(0, .1, 0); dossier.scale.setScalar(.55); cam(V(-3.6, 4.4, 10.4 - p * .6), V(0, 3, 1), 44); sunFollow(V(0, 0, 2)); return {stamp: 'DÉPOSÉ'}; },
  // 4 — la concurrence
  queue_cands(t, p){ P0(arcomHQ, ...citizens.slice(4, 10), ...folders); cloudsMove(t); HQ(); citizens.slice(4, 10).forEach((c, i) => { place(c, -.5 + (i % 2) * .6, 5 + i * 1.9, Math.PI, ['neutral', 'smug', 'side', 'neutral', 'smug', 'side'][i]); holdFolder(c, i); }); cam(V(9 - p, 6, 22), V(0, 3, 8), 44); sunFollow(V(0, 0, 8)); return {chipOverride: '📁 LES AUTRES CANDIDATS'}; },
  cand_board(t, p){ return bShot(candBoard, p); },
  // 5 — l'audition : le pluralisme
  panel_wide(t, p){ AU(...panel, ...pod4()); seatPanel(); seatCands(); cam(V(7 - p, 7.5, 1700 + 15), V(0, 2.6, 1700), 46); return {chipOverride: '🎤 AUDITION PUBLIQUE'}; },
  panel_face(t, p){ AU(panel[0]); place(panel[0], 0, 1700 - 3, 0, 'neutral'); panel[0].userData.armR.rotation.x = -1.4; faceC(panel[0], .4, 8.2 - p * .5); return {bubble: 'ET LE PLURALISME ?'}; },
  ce_board(t, p){ return bShot(ceBoard, p); },
  // 6 — 100 % bien cuite
  stat_board(t, p){ return bShot(statBoard, p, p > .6 ? {stamp: '0 AVIS CONTRAIRE'} : {}); },
  me_invited(t, p){ AU(me, placard, ...pod4()); seatCands(['shock', 'smug', 'side', 'smug']); place(me, 0, 1700 + 2.4, Math.PI, 'happy'); me.userData.armR.rotation.x = -2.4; me.updateMatrixWorld(true); placard.position.copy(me.localToWorld(V(.6, 5.2, .3))); placard.rotation.set(0, Math.PI, 0); cam(V(-1.2, 4.8, 1700 - 6 + p * .6), V(0, 3.4, 1700 + 3), 44); return {chipOverride: '🙋 L\'INVITÉ « PAS CUITE »'}; },
  me_talk(t, p){ AU(me); place(me, 0, 1700 + 1, Math.PI, 'happy'); me.userData.armR.rotation.x = -1.3; const h = me.position; cam(V(h.x - .5, 3.8, h.z - 8.2 + p * .5), V(h.x, 3.3, h.z), 38); return {bubble: 'MOI, JE TROUVE QUE…'}; },
  // 7 — coupé
  chron_cut(t, p){ AU(me, ...pod4()); place(me, 0, 1700 + 2.4, Math.PI, 'shock'); pod4().forEach((c, i) => { place(c, -3.6 + i * 2.4 + (i > 1 ? 1.2 : 0), 1700 + 4.4, Math.PI + (i < 2 ? .5 : -.5), 'angry'); c.userData.armR.rotation.x = -1.6 + Math.sin(t * 9 + i) * .5; c.position.y = Math.abs(Math.sin(t * 7 + i)) * .15; }); cam(V(0, 5, 1700 - 7 + p), V(0, 3, 1700 + 3.4), 46); return {bubble: 'NON MAIS ATTENDS !'}; },
  me_shock3(t, p){ AU(me); place(me, 0, 1700 + 1, Math.PI, 'shock'); const h = me.position; cam(V(h.x + .5, 3.8, h.z - 8.2 + p * .5), V(h.x, 3.3, h.z), 38 * punch(p)); return {stamp: 'COUPÉ EN 3 S'}; },
  // 8 — en attendant
  pod_late3(t, p){ PR(...pod4(), ...phonesH.slice(0, 4), ...podMics, podBoard4); seatPod(t, 'angry'); podBoard4.position.set(4.6, 0, 1300 + 1.5); podBoard4.rotation.set(0, -.5, 0); podBoard4.scale.setScalar(.75); cam(V(-.5, 7.2, 1300 + 14 - p), V(1.2, 3.2, 1300 - 1.5), 48); return {chipOverride: '⏳ DÉCISION DANS PLUSIEURS MOIS'}; },
  smug_face3(t, p){ PR(citizens[1], phonesH[2], podMics[2]); seatPod(t, 'smug'); faceC(citizens[1], Math.sin(citizens[1].rotation.y) * 7.8, Math.cos(citizens[1].rotation.y) * 7.8, .4); return {bubble: 'ON EST TRÈS PLURALISTES.'}; },
  // 9 — question
  q_face(t, p){ AU(me, panel[0]); place(me, -1.1, 1700 + 1, .4, 'angry'); place(panel[0], 1.1, 1700 + 1, -.4, 'neutral'); cam(V(0, 3.9, 1700 + 10.2 - p * .6), V(0, 3.1, 1700 + 1), 40); return {bubble: 'ELLE MÉRITE UNE FRÉQUENCE ?'}; },
  clerk_face(t, p){ P0(arcomHQ, panel[1]); HQ(); place(panel[1], 0, -.2, 0, 'shock'); faceC(panel[1], -.5, 7.4 - p * .5, .3); sunFollow(V(0, 0, 0)); return {bubble: '4 000 PAGES ?'}; },
  cand_face(t, p){ AU(citizens[0]); place(citizens[0], 0, 1700 + 5.6, Math.PI, 'scared'); const h = citizens[0].position; cam(V(h.x + .5, 3.8, h.z - 8.2 + p * .5), V(h.x, 3.3, h.z), 38); return {bubble: 'LE QUOI ?'}; },
  red_cut(t, p){ AU(reds[1]); place(reds[1], 0, 1700 + 4.4, Math.PI, 'angry'); reds[1].userData.armR.rotation.x = -1.8 + Math.sin(t * 9) * .4; const h = reds[1].position; cam(V(h.x - .5, 3.8, h.z - 8.2 + p * .5), V(h.x, 3.3, h.z), 38); return {bubble: 'C\'EST FAUX !'}; },
  me_board(t, p){ AU(me, placard); place(me, 0, 1700 + 1, Math.PI, 'happy'); me.userData.armR.rotation.x = -2.4; me.updateMatrixWorld(true); placard.position.copy(me.localToWorld(V(.6, 5.2, .3))); placard.rotation.set(0, Math.PI, 0); const h = me.position; cam(V(h.x + .4, 4.6, h.z - 9.6 + p * .5), V(h.x, 4.2, h.z), 40); return {}; },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
