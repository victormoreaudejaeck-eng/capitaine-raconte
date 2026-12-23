// ===================== SMIC partie 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const S0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; setScreen('q'); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bShot = (b, p, stamp) => { S0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return stamp ? {stamp} : {}; };
const K0 = () => { joKiosk.position.set(0, 0, -3); joKiosk.rotation.set(0, 0, 0); };
const midnight = () => { sky.visible = false; clouds.visible = false; scene.background = new THREE.Color(0x3c3f86); scene.fog = null; hemi.intensity = 2.2; hemi.color.set(0xdfe4ff); sunLight.intensity = 1.2; sunLight.color.set(0xffe4c8); };
const M0 = () => { machine.position.set(0, 0, 0); machine.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — 1er janvier : rien
  fireworks4(t, p){ S0(fwS, joKiosk, me); midnight(); fwSAt(t); K0(); place(me, -.6, 3.2, Math.PI, 'happy'); cam(V(1, 2.6, 14 - p), V(0, 9, -8), 50); sunFollow(V(0, 0, 0)); return {chipOverride: '🎆 PARTIE 4 : 1er JANVIER 2027'}; },
  me_open4(t, p){ S0(fwS, me, joPage); midnight(); fwSAt(t); place(me, 0, 4, 0, 'happy'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -1.5; joPage.scale.setScalar(.4); joPage.position.set(.15, 2.45, 5.5); joPage.rotation.set(-.15, .1, 0); faceC(me, .7, 8.4 - p * .4, .2); return {bubble: 'ALORS ?!'}; },
  noraise_board(t, p){ return Object.assign(bShot(noRaiseBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  me_sad4(t, p){ S0(me); place(me, 0, 4, 0, 'scared'); faceC(me, .5, 7.8 - p * .5, .3); return {bubble: 'RIEN ?'}; },
  // 2 — 12,51 €, la nouvelle formule
  smic_board(t, p){ return bShot(smicBoard4, p); },
  experts_machine(t, p){ S0(machine, experts[0], experts[2]); M0(); place(experts[0], -2.6, 2.6, .35, 'smug'); place(experts[2], 2.6, 2.6, -.35, 'smug'); experts[0].userData.armR.rotation.x = -1.6; cam(V(.6, 5, 17 - p), V(0, 2.6, 1), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🧐 LA FORMULE DES EXPERTS'}; },
  machine_close(t, p){ S0(machine); M0(); setScreen(p < .5 ? 'q' : 'calc'); machine.userData.bulb.material.color.set(Math.sin(t * 12) > 0 ? 0xff4040 : 0x601010); cam(V(.2, 2.6, 6 - p * .5), V(0, 2.3, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  expert_face4(t, p){ S0(experts[1]); place(experts[1], 0, 4, .1, 'smug'); experts[1].userData.armR.rotation.x = -1.6; faceC(experts[1], .5, 8.2 - p * .5); return {bubble: 'MOINS LES PRIX !'}; },
  // 3 — la machine regarde Gérard
  gerard_face4(t, p){ S0(gerard); place(gerard, 0, 4, .1, 'neutral'); faceC(gerard, .5, 8.2 - p * .5, .3); return {chipOverride: '👔 GÉRARD, JUSTE AU-DESSUS', bubble: 'MOI ?'}; },
  gauge4(t, p){ S0(gauge); gauge.position.set(0, 0, 0); gauge.rotation.set(0, 0, 0); gaugeAt(4.2, 4.4); cam(V(.2, 3.8, 14.4 - p * .4), V(0, 3.6, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📊 SON SALAIRE NE BOUGE PAS'}; },
  machine_zero(t, p){ S0(machine); M0(); setScreen('zero'); cam(V(.2, 2.6, 5.6 - p * .4), V(0, 2.3, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'SMIC : 0'}; },
  me_shock4(t, p){ S0(me); place(me, 0, 4, 0, 'shock'); faceC(me, -.5, 7.8 - p * .5, .3); return {bubble: 'LOGIQUE…'}; },
  // 4 — la grille de branche
  gerard_boss(t, p){ S0(gerard, boss4); place(gerard, -1.2, 4, .5, 'neutral'); place(boss4, 1.2, 4, -.5, 'smug'); boss4.userData.armR.rotation.x = -1.4; cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '🏢 CHEZ LE PATRON'}; },
  boss_face(t, p){ S0(boss4); place(boss4, 0, 4, -.1, 'smug'); boss4.userData.armR.rotation.x = -1.5; faceC(boss4, -.5, 8.2 - p * .5); return {bubble: 'VOICI LA GRILLE.'}; },
  grid_board(t, p){ return Object.assign(bShot(gridBoard, p), {chipOverride: '📉 1er ÉCHELON SOUS LE SMIC'}); },
  gerard_grid(t, p){ S0(gerard); place(gerard, 0, 4, .1, 'shock'); faceC(gerard, .5, 8.2 - p * .5, .3); return {bubble: 'SOUS LE SMIC ?!'}; },
  branch_board(t, p){ return Object.assign(bShot(branchBoard, p), {chipOverride: '✅ C\'EST VRAI'}); },
  law_board4(t, p){ return bShot(lawBoard4, p); },
  // 5 — la branche négocie
  nego_wide(t, p){ S0(nego, boss4, experts[2], ...citizens.slice(0, 2)); nego.position.set(0, 0, 0); nego.rotation.set(0, 0, 0); place(boss4, -1.3, -1.7, 0, 'smug'); place(experts[2], 1.3, -1.7, 0, 'side'); place(citizens[0], -1.3, 1.9, Math.PI, 'angry'); place(citizens[1], 1.3, 1.9, Math.PI, 'angry'); cam(V(7, 7.5, 10.5 - p), V(0, 2.4, 0), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '🤝 RÉUNION N° 1'}; },
  nego_cal(t, p){ S0(nego); nego.position.set(0, 0, 0); nego.rotation.set(0, 0, 0); cam(V(.2, 4.2, 2.6 - p * .3), V(0, 1.85, .1), 40); sunFollow(V(0, 0, 0)); return {stamp: p < .5 ? 'RÉUNION N° 2' : 'RÉUNION N° 3'}; },
  union_face(t, p){ S0(citizens[0]); place(citizens[0], 0, 4, .1, 'angry'); citizens[0].userData.armR.rotation.x = -1.8 + Math.sin(t * 8) * .2; faceC(citizens[0], .5, 8 - p * .5); return {bubble: 'ET ON SIGNE QUAND ?'}; },
  // 6 — la boucle
  machine_loop(t, p){ S0(machine, experts[0], experts[2]); M0(); setScreen('zero'); place(experts[0], -2.6, 2.6, .35, 'scared'); place(experts[2], 2.6, 2.6, -.35, 'scared'); cam(V(.6, 5, 17 - p), V(0, 2.6, 1), 44); sunFollow(V(0, 0, 1)); return {chipOverride: '🔁 SMIC → SALAIRES → SMIC'}; },
  expert_puzzled(t, p){ S0(experts[0]); place(experts[0], 0, 4, -.15, 'scared'); experts[0].userData.head.rotation.z = Math.sin(t * 2) * .15; faceC(experts[0], -.5, 8.2 - p * .5); return {bubble: 'ON TOURNE EN ROND…'}; },
  gerard_shrug(t, p){ S0(gerard); place(gerard, 0, 4, .1, 'side'); gerard.userData.armL.rotation.z = -.6; gerard.userData.armR.rotation.z = .6; faceC(gerard, .5, 8.2 - p * .5, .3); return {bubble: 'TOUJOURS JUSTE AU-DESSUS.'}; },
  me_loop(t, p){ S0(me); place(me, 0, 4, 0, 'side'); faceC(me, .5, 7.8 - p * .5, .3); return {bubble: 'DONC… ON ATTEND ?'}; },
  // 7 — question
  q4(t, p){ return bShot(q4Board, p); },
  end_card(t, p){ S0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
