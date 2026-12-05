// ===================== Plateau télé partie 2 : plans =====================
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
const SHOTS = {
  // 1 — plus de fréquence
  shop_dark(t, p){ BK(blackWin, me); cloudsMove(t); blackWin.position.set(-15.9, 2.5, 30); blackWin.rotation.set(0, Math.PI / 2, 0); place(me, -10.8, 32.6, Math.PI / 2 - .6, 'scared'); cam(V(-4.2 + p * .4, 3.9, 35.2), V(-13.8, 3.0, 30.8), 46); sunFollow(V(-16, 0, 30)); return {chipOverride: '📺 PARTIE 2 : PLUS DE FRÉQUENCE'}; },
  me_shock(t, p){ P0(me); place(me, 0, 4, 0, 'shock'); faceC(me, .5, 8.4 - p * .5, .4, 38 * punch(p)); sunFollow(V(0, 0, 4)); return {}; },
  black_close(t, p){ BK(blackWin); blackWin.position.set(-15.9, 2.5, 30); blackWin.rotation.set(0, Math.PI / 2, 0); cam(V(-9.4 + p * .5, 2.6, 30), V(-15.9, 2.5, 30), 40); sunFollow(V(-16, 0, 30)); return {stamp: 'COMME C8'}; },
  // 2 — le podcast
  pod_wide(t, p){ PR(...pod4(), ...phonesH.slice(0, 4), ...podMics); seatPod(t); cam(V(1.2 - p * .8, 6.2, 1300 + 10.5), V(0, 3.2, 1300 - 2), 44); return {chipOverride: '🎙️ LE PODCAST'}; },
  pod_board(t, p){ return bShot(podBoard, p); },
  pod_close(t, p){ PR(reds[0], phonesH[1], podMics[1]); seatPod(t); faceC(reds[0], Math.sin(reds[0].rotation.y) * 7.6, Math.cos(reds[0].rotation.y) * 7.6, .4); return {bubble: '« Heure 3 : la mie. »'}; },
  // 3 — les amendes
  trophy_wall(t, p){ PR(fineFrames, citizens[0], phonesH[0]); fineFrames.position.set(0, -1.0, 1300 - 4.8); place(citizens[0], -1.6, 1300 - 1.6, .5, 'smug'); citizens[0].userData.armR.rotation.x = -2.2; citizens[0].userData.armR.rotation.z = -.4; wearPhones(citizens[0], 0); cam(V(.8, 4.0, 1300 + 7.5 - p * .5), V(0, 3.6, 1300 - 4.2), 44); return {stamp: 'NOS TROPHÉES'}; },
  c8_board(t, p){ return bShot(c8Board, p); },
  chron_smug(t, p){ P0(citizens[1]); place(citizens[1], 0, 4, -.15, 'smug'); faceC(citizens[1], .5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: '« Même pas mal. »'}; },
  // 4 — écran noir
  window_black(t, p){ BK(blackWin, ...citizens.slice(4, 9)); cloudsMove(t); blackWin.position.set(-15.9, 2.5, 30); blackWin.rotation.set(0, Math.PI / 2, 0); citizens.slice(4, 9).forEach((c, i) => place(c, -12.4 + i * 1.5, 30 + (i % 2) * .8, -Math.PI / 2, 'neutral')); cam(V(1.5, 5.4, 43 - p), V(-12.5, 3.0, 30.4), 46); sunFollow(V(-12, 0, 30)); return {chipOverride: '⏳ ÉCRAN NOIR'}; },
  canal8_board(t, p){ return bShot(canal8Board, p); },
  wait_face(t, p){ P0(citizens[5]); place(citizens[5], 0, 4, .2, 'side'); citizens[5].userData.armR.rotation.x = -1.4; faceC(citizens[5], .5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {stamp: '3 MOIS'}; },
  // 5 — la boulangerie parlementaire
  new_sign(t, p){ BK(parlSign, ...citizens.slice(4, 7)); cloudsMove(t); parlSign.position.set(-15.85, 5.0, 30); parlSign.rotation.set(0, Math.PI / 2, 0); citizens.slice(4, 7).forEach((c, i) => place(c, -12.6 + i * 1.6, 30.6, -Math.PI / 2, 'happy')); cam(V(-.5, 5.6, 42 - p), V(-13.6, 4.0, 30.4), 46); sunFollow(V(-14, 0, 30)); return {chipOverride: '🏛️ LE 6 JUIN'}; },
  parl_wide(t, p){ PA(president, ...citizens.slice(4, 10)); place(president, 0, 1500 - 7.2, 0, 'neutral'); citizens.slice(4, 10).forEach((c, i) => { const a = -.9 + i * .36; place(c, Math.sin(a) * 7.2, 1500 - 2 + Math.cos(a) * 7.2, a + Math.PI, 'neutral'); }); cam(V(.5, 9, 1500 + 15 - p), V(0, 2, 1500 - 2), 44); return {chipOverride: '🤫 ICI, ON NE CRIE PAS'}; },
  // 6 — amendements
  amend_board(t, p){ return bShot(amendBoard, p); },
  vote_hands(t, p){ PA(...citizens.slice(4, 10)); citizens.slice(4, 10).forEach((c, i) => { const a = -.9 + i * .36; place(c, Math.sin(a) * 7.2, 1500 - 2 + Math.cos(a) * 7.2, a + Math.PI, 'happy'); c.userData.armR.rotation.x = p > .2 ? -2.9 : -1; }); cam(V(0, 3.6, 1500 - 6), V(0, 3, 1500 + 6), 46); return {stamp: 'ADOPTÉ'}; },
  president_face(t, p){ PA(president); place(president, 0, 1500 - 5, 0, 'neutral'); president.userData.armR.rotation.x = -1.8; faceC(president, .4, 8.2 - p * .5); return {bubble: '« Qui est pour ? »'}; },
  // 7 — la queue avance… le podcast continue
  queue_moves(t, p){ BK(parlSign, ...citizens.slice(4, 8), ...baguettes.slice(0, 4)); cloudsMove(t); parlSign.position.set(-15.85, 5.0, 30); parlSign.rotation.set(0, Math.PI / 2, 0); citizens.slice(4, 8).forEach((c, i) => { place(c, -14 + ((t * 2 + i * 3) % 12), 31 + (i % 2) * 1.2, Math.PI / 2, 'happy'); bWalk(c, t + i, 1.2); holdBag(c, i); }); cam(V(-4, 4.4, 40 - p), V(-10, 2.8, 30.5), 44); sunFollow(V(-10, 0, 30)); return {chipOverride: '🥖 LA QUEUE AVANCE'}; },
  pod_late(t, p){ PR(...pod4(), ...phonesH.slice(0, 4), ...podMics, podBoard2); seatPod(t, 'scared', true); podBoard2.position.set(4.6, 0, 1300 + 1.5); podBoard2.rotation.set(0, -.5, 0); podBoard2.scale.setScalar(.75); cam(V(-.5, 7.2, 1300 + 14 - p), V(1.2, 3.2, 1300 - 1.5), 48); return {stamp: 'ÉPISODE 312'}; },
  me_bread(t, p){ P0(me, baguettes[5]); place(me, 0, 4, 0, 'happy'); holdBag(me, 5); faceC(me, .5, 8.6 - p * .5, .3); sunFollow(V(0, 0, 4)); return {bubble: 'ENFIN DU PAIN !'}; },
  parl_face(t, p){ PA(citizens[6]); place(citizens[6], 0, 1500 - 1, 0, 'happy'); citizens[6].userData.armR.rotation.x = -1.2; faceC(citizens[6], .5, 8.4 - p * .5); return {bubble: '« Calme et poli. »'}; },
  tired_face(t, p){ PR(reds[1], phonesH[3], podMics[3]); seatPod(t, 'scared', true); faceC(reds[1], Math.sin(reds[1].rotation.y) * 7.8, Math.cos(reds[1].rotation.y) * 7.8, .4); return {bubble: '« Heure 4… »'}; },
  // 8 — question
  q_face(t, p){ P0(citizens[0], president); place(citizens[0], -1.1, 4, .4, 'angry'); place(president, 1.1, 4, -.4, 'neutral'); cam(V(0, 3.9, 13.2 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: 'CRIER OU ENDORMIR ?'}; },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
