// ===================== 49.3 partie 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const P0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
const CZ = 1700;
const C0 = (night, ...x) => { townLook(); only(q3Cem, ...x, ...(night ? [q3Moon] : [])); scene.fog = null;
  if (night){ scene.background = new THREE.Color(0x34418a); hemi.intensity = 2.5; hemi.color.set(0xc4d0ff); hemi.groundColor.set(0x6a7a9a); sunLight.intensity = 1.5; sunLight.color.set(0xd0dcff); q3Moon.position.set(-14, 16, CZ - 40); q3Moon.lookAt(camera.position); }
  else { scene.background = new THREE.Color(0x9fd3ff); }
  sunFollow(V(0, 0, CZ)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); };
const bShot = (b, p) => { P0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 3.4, 12.8 - p * .5), V(0, 3.0, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
function horn(c, h, t, i){ c.userData.armR.rotation.x = c.userData.armL.rotation.x = -1.5; c.updateMatrixWorld(true); h.position.copy(c.localToWorld(V(0, 3.15, .55))); h.rotation.set(-.15 + Math.sin(t * 6 + i) * .08, c.rotation.y, 0, 'YXZ'); h.visible = true; }
function shovelIn(p, mode, t){ q3Shovel.rotation.order = 'YXZ'; p.updateMatrixWorld(true);
  if (mode === 'shoulder'){ p.userData.armR.rotation.x = -2.6; q3Shovel.position.copy(p.localToWorld(V(.9, 3.6, -.2))); q3Shovel.rotation.set(-2.2, p.rotation.y, 0); }
  else { const k = Math.sin(t * 6); p.userData.armR.rotation.x = p.userData.armL.rotation.x = -1.2 + k * .4; q3Shovel.position.copy(p.localToWorld(V(0, .9 + k * .3, 1.4))); q3Shovel.rotation.set(-.5 + k * .3, p.rotation.y, 0); } }
function coffinAt(x, y, z, lidOpen = 0){ q3Coffin.position.set(x, y, z); q3Coffin.rotation.set(0, 0, 0); q3Coffin.userData.lid.rotation.set(0, 0, lidOpen); }
function stampIn(x, y, z, lying = true, s = .32){ q3Stamp.position.set(x, y, z); q3Stamp.rotation.set(lying ? Math.PI / 2 : 0, 0, 0); q3Stamp.scale.setScalar(s); }
const SHOTS = {
  // 1 — l'enterrement
  cem_wide(t, p){ const M = citizens.slice(0, 4), F = reds.slice(0, 3); C0(false, q3Coffin, q3Trestle, q3Tomb, newMayor, ...M, ...F, ...q3Horns); q3Trestle.position.set(0, 0, CZ + 3.2); coffinAt(0, 1.26, CZ + 3.2);
    place(newMayor, 1.5, CZ + .4, -.2, 'happy'); newMayor.userData.armR.rotation.x = -2.9;
    M.forEach((c, i) => place(c, (i % 2 ? 1 : -1) * (2.7 + Math.floor(i / 2) * .5), CZ + 3.6 + Math.floor(i / 2) * 2.0, (i % 2 ? -1 : 1) * 1.1, 'scared'));
    F.forEach((c, i) => { place(c, -2.4 + i * 1.6, CZ - 4.4, 0, 'happy'); horn(c, q3Horns[i], t, i); });
    cam(V(0, 6.4, CZ + 15.5 - p), V(0, 2.6, CZ + .5), 46); return {chipOverride: '⚰️ PARTIE 3 : L\'ENTERREMENT'}; },
  mayor_vow(t, p){ C0(false, newMayor, q3Tomb); place(newMayor, 0, CZ + 1.4, 0, 'happy'); newMayor.userData.armR.rotation.x = -2.9 + Math.sin(t * 4) * .1; faceC(newMayor, .5, 8.2 - p * .5, .4, 38 * punch(p)); return {bubble: '« PROMIS, JURÉ ! »'}; },
  coffin_close(t, p){ C0(false, q3Coffin, q3Trestle, q3Stamp); q3Trestle.position.set(0, 0, CZ + 4); coffinAt(0, 1.26, CZ + 4, 1.9); stampIn(.05, 2.15, CZ + 4); cam(V(.6, 5.4, CZ + 4 + 3.8 - p * .4), V(0, 1.9, CZ + 4), 40); return {stamp: 'R.I.P.'}; },
  grave_lower(t, p){ const M = citizens.slice(0, 4); C0(false, q3Coffin, ...M); coffinAt(0, .9 - p * 1.4, CZ, 0); q3Coffin.rotation.y = 0; M.forEach((c, i) => place(c, (i % 2 ? 1 : -1) * 2.6, CZ - 1 + Math.floor(i / 2) * 2.4, (i % 2 ? -1 : 1) * 1.2, 'scared'));
    cam(V(.5, 6.8, CZ + 9.5 - p * .6), V(0, 1.4, CZ), 44); return {stamp: 'ADIEU 49.3'}; },
  // 2 — juré… comme Lecornu
  lec_board(t, p){ return bShot(q3LecBoard, p); },
  jan_board(t, p){ return bShot(q3JanBoard, p); },
  doubt_face(t, p){ C0(false, citizens[2], q3Tomb); place(citizens[2], -.6, CZ + 1.6, .25, 'side'); faceC(citizens[2], .6, 8.2 - p * .5); return {bubble: '« Ça me rappelle quelqu\'un… »'}; },
  tomb_close(t, p){ C0(false); cam(V(.4, 2.3, CZ - 2.4 + 5.2 - p * .6), V(0, 1.9, CZ - 2.4), 40); return {chipOverride: '🪦 ICI REPOSE…'}; },
  // 3 — on relit la Constitution
  book_read(t, p){ P0(me, q3Book); cloudsMove(t); place(me, 0, 4, 0, 'side'); me.userData.armR.rotation.x = me.userData.armL.rotation.x = -1.2; me.userData.armR.rotation.z = .3; me.userData.armL.rotation.z = -.3; q3Book.position.set(0, 2.15, 4 + 1.3); q3Book.rotation.set(-.75, 0, 0); cam(V(.6, 4.9, 4 + 8.6 - p * .5), V(0, 3.0, 4), 40); sunFollow(V(0, 0, 4)); return {chipOverride: '📖 ON RELIT LA CONSTITUTION'}; },
  rule_board(t, p){ return bShot(q3RuleBoard, p); },
  me_shock(t, p){ P0(me); place(me, 0, 4, 0, 'shock'); me.userData.armR.rotation.x = me.userData.armL.rotation.x = -2.7 + Math.sin(t * 9) * .2; faceC(me, .5, 8.2 - p * .5, .4, 38 * punch(p)); sunFollow(V(0, 0, 4)); return {bubble: '« SAUF LES BUDGETS ?! »'}; },
  // 4 — tout s'appelle « budget »
  mayor_grin(t, p){ P0(newMayor); place(newMayor, 0, 4, -.1, 'smug'); newMayor.userData.armR.rotation.x = -2.9; faceC(newMayor, .5, 8.4 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: '« Tout est BUDGET ! »'}; },
  canteen_sign(t, p){ P0(q3Canteen, citizens[4], citizens[5]); cloudsMove(t); q3Canteen.position.set(0, 0, -6); q3Canteen.rotation.set(0, 0, 0); const k = Math.min(1, p * 4); q3Canteen.userData.st.scale.setScalar(.2 + k * .8); q3Canteen.userData.st.visible = p > .05;
    place(citizens[4], -2.2, -1, .5, 'shock'); place(citizens[5], 2.2, -.8, -.5, 'shock'); cam(V(0, 4.2, 10.5 - p * .6), V(0, 3.4, -4), 44); sunFollow(V(0, 0, -4)); return {chipOverride: '🍽️ LE « BUDGET CANTINE »'}; },
  street_sign(t, p){ P0(q3Plaque, citizens[6]); cloudsMove(t); q3Plaque.position.set(.9, 0, 1.6); place(citizens[6], -1.6, 2.8, .35, 'side'); cam(V(-.2, 4.0, 2 + 10.4 - p * .5), V(-.2, 3.5, 2), 40); sunFollow(V(0, 0, 2)); return {chipOverride: '🏷️ RUE DU BUDGET'}; },
  // 5 — la censure constructive
  elu_propose(t, p){ P0(podium, reds[2], citizens[7], citizens[8]); cloudsMove(t); podium.position.set(0, 0, -14); podium.rotation.set(0, 0, 0); place(reds[2], 0, -14 - .2, 0, 'happy'); reds[2].position.y = 1; reds[2].userData.armR.rotation.x = -2.6 + Math.sin(t * 5) * .2; place(citizens[7], -3.2, -8.5, 2.6, 'side'); place(citizens[8], 3.2, -8.5, -2.6, 'side'); cam(V(.4, 5.0, -14 + 9.4 - p * .6), V(0, 4.0, -14), 42); sunFollow(V(0, 0, -14)); return {bubble: '« Censure constructive ! »'}; },
  cc_board(t, p){ return bShot(q3CcBoard, p); },
  cc_face(t, p){ P0(citizens[7]); place(citizens[7], 0, 4, .1, 'side'); citizens[7].userData.armR.rotation.x = -1.0; faceC(citizens[7], .5, 8.2 - p * .5); sunFollow(V(0, 0, 4)); return {bubble: '« Et je nomme… qui ? »'}; },
  cands_wide(t, p){ P0(...citizens); cloudsMove(t); citizens.forEach((c, i) => { const row = Math.floor(i / 7); place(c, -6.6 + (i % 7) * 2.2 + row * 1.1, -1 + row * 2.6, 0, i % 3 ? 'angry' : 'happy'); c.userData.armR.rotation.x = -1.3 + Math.sin(t * 8 + i) * .15; c.userData.armR.rotation.z = .9; c.position.y = Math.abs(Math.sin(t * 6 + i)) * .2; }); cam(V(0, 5.0, 16.5 - p), V(0, 3.0, 1), 46); sunFollow(V(0, 0, 1)); return {chipOverride: '👥 14 CANDIDATS, 0 ACCORD', bubble: 'MOI ! MOI ! MOI !'}; },
  cand_face(t, p){ P0(citizens[1]); place(citizens[1], 0, 4, 0, 'angry'); citizens[1].userData.armR.rotation.x = -1.3; citizens[1].userData.armR.rotation.z = .9; faceC(citizens[1], .5, 8.2 - p * .5, .4, 38 * punch(p)); sunFollow(V(0, 0, 4)); return {bubble: '« Non, MOI ! »'}; },
  // 6 — l'opposition qui ne s'oppose pas
  opp_wide(t, p){ P0(q3Bench, ...q3Opp); cloudsMove(t); q3Bench.position.set(0, 0, 0); q3Bench.rotation.set(0, 0, 0); q3Opp.forEach((c, i) => { place(c, -3.3 + i * 2.2, .1, 0, 'smug'); c.position.y = .1; c.userData.legL.rotation.x = c.userData.legR.rotation.x = -1.45; c.userData.armL.rotation.x = c.userData.armR.rotation.x = -1.2; c.userData.armL.rotation.z = -.7; c.userData.armR.rotation.z = .7; }); cam(V(.3, 4.4, 14 - p * .6), V(0, 3.4, 0), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '🛋️ L\'OPPOSITION'}; },
  opp_face(t, p){ P0(q3Bench, q3Opp[1]); q3Bench.position.set(0, 0, 0); place(q3Opp[1], 0, .1, 0, 'smug'); q3Opp[1].position.y = .1; const u = q3Opp[1].userData; u.legL.rotation.x = u.legR.rotation.x = -1.45; u.armL.rotation.x = u.armR.rotation.x = -1.2; u.armL.rotation.z = -.7; u.armR.rotation.z = .7; cam(V(.5, 3.6, 7.6 - p * .5), V(0, 3.3, 0), 38 * punch(p)); sunFollow(V(0, 0, 0)); return {bubble: '« On s\'abstient. »'}; },
  rn_board(t, p){ return bShot(q3RnBoard, p); },
  // 7 — décembre : la pelle
  dec_board(t, p){ return bShot(q3DecBoard, p); },
  night_walk(t, p){ C0(true, newMayor, q3Shovel, q3Tomb); place(newMayor, -1.2, CZ + 2 + p * 3, -.15, 'smug'); bWalk(newMayor, t, .8); shovelIn(newMayor, 'shoulder', t); cam(V(.6, 4.4, CZ + 15 - p), V(-.6, 3.6, CZ + 3 + p * 3), 42); return {chipOverride: '🌙 LA NUIT TOMBE…'}; },
  dig_close(t, p){ C0(true, newMayor, q3Shovel, ...q3Dirt); place(newMayor, -1.9, CZ + .3, Math.PI / 2 - .35, 'smug'); shovelIn(newMayor, 'dig', t); q3Dirt.forEach((d, i) => { const ph = (t * 1.3 + i * .1) % 1; d.position.set(.2 + ph * 2.6, .3 + Math.sin(ph * Math.PI) * 2.0, CZ + .3 + (i % 3) * .3); }); cam(V(2.4, 3.8, CZ + 8.4 - p * .6), V(-.6, 2.2, CZ + .3), 42); return {stamp: 'CREUSE…'}; },
  stamp_rise(t, p){ C0(true, newMayor, q3Stamp, q3Glow, q3Shovel); const k = Math.min(1, p * 1.6); stampIn(0, -1.6 + k * 2.4, CZ, false, .7); q3Stamp.rotation.y = t * 1.2; q3Glow.position.set(0, 1.4, CZ - .6); q3Glow.scale.setScalar(.6 + k * .7); place(newMayor, 1.9, CZ + 1.0, -.6, 'smug'); newMayor.userData.armL.rotation.x = -2.6; newMayor.updateMatrixWorld(true); q3Shovel.rotation.order = 'YXZ'; q3Shovel.position.copy(newMayor.localToWorld(V(1.0, .2, .6))); q3Shovel.rotation.set(0, 0, .1);
    cam(V(.8, 3.4, CZ + 9.4 - p * .8), V(.8, 2.2, CZ), 42); return {stamp: 'IL EST DE RETOUR'}; },
  // 8 — question
  q_face(t, p){ C0(true, newMayor, citizens[0], q2Mini); place(newMayor, -1.1, CZ + 3, .4, 'smug'); place(citizens[0], 1.1, CZ + 3, -.4, 'angry'); citizens[0].userData.armR.rotation.x = -1.8; q2Pocket(newMayor); cam(V(0, 3.9, CZ + 3 + 9.4 - p * .6), V(0, 3.1, CZ + 3), 40); return {bubble: 'SUPPRIMER LE 49.3 ?'}; },
  end_card(t, p){ P0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
function q2Pocket(p){ p.updateMatrixWorld(true); q2Mini.position.copy(p.localToWorld(V(.42, 2.2, .5))); q2Mini.rotation.set(0, p.rotation.y, .15); q2Mini.scale.setScalar(.3); q2Mini.visible = true; }
