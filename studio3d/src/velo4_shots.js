// ===================== Vélo 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const W0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; fumes.forEach(m => m.visible = false); sweat.forEach(m => m.visible = false); driver.scale.setScalar(.7); deputies[1].scale.setScalar(1); kids.forEach(k => k.scale.setScalar(.5)); bikes.forEach(b => b.userData.rider.visible = true); v4School.position.set(0, 0, -16); v4School.rotation.y = 0; v4Barrier.position.set(0, 0, 4); v4Barrier.rotation.y = 0; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cheer(p, t, i = 0){ p.userData.armL.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; p.userData.armR.rotation.x = -2.8 - Math.sin(t * 8 + i) * .3; }
function run(p, t, i = 0){ const a = t * 9 + i; p.userData.legL.rotation.x = Math.sin(a) * .7; p.userData.legR.rotation.x = -Math.sin(a) * .7; p.userData.armL.rotation.x = -Math.sin(a) * .7; p.userData.armR.rotation.x = Math.sin(a) * .7; }
function v2PanelShot(k, t, p, who, mood){ W0(v2Panel, ...(who ? [who] : [])); v2Set(k); v2Panel.position.set(0, 0, 0); v2Panel.rotation.y = 0; if (who){ place(who, 2.1, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(.4, 4.6, 14.5 - p * .8), V(0, 4.7, 0), 40); sunFollow(V(0, 0, 0)); }
function sFace(d, t, p, mood, s = 1, dx = .3){ place(d, 0, 0, 0, mood); d.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx * s, 3.55 * s, (5.0 - p * .4) * s), V(0, 3.3 * s, 0), 40); sunFollow(V(0, 0, 0)); }
const kidsRun = (t, z0) => kids.forEach((k, i) => { place(k, -3 + i * 1.2 + Math.sin(t + i) * .4, z0 + ((i * 1.7 + t * 1.5) % 6), (i % 2 ? .4 : -.4), 'happy'); run(k, t, i); });
const SHOTS = {
  // 1 — la rue aux écoles
  town_v4(t, p){ W0(v4School, v4Barrier, ...kids); kidsRun(t, -11); cloudsMove(t); cam(V(lerp(22, 14, p), lerp(22, 14, p), 26), V(0, 2, -6), 42); sunFollow(V(0, 0, -6)); return {chipOverride: '🚲 VILLE DU VÉLO · PARTIE 4'}; },
  school_street(t, p){ W0(v4School, v4Barrier, ...kids); kidsRun(t, -11); cam(V(1.2, 3.0, 2.5 - p), V(0, 1.6, -9), 42); sunFollow(V(0, 0, -6)); return {chipOverride: '🚸 ZÉRO VOITURE DEVANT L\'ÉCOLE'}; },
  barrier_close(t, p){ W0(v4Barrier, v4School); cam(V(.3, 2.4, 13 - p * .6), V(0, 2.0, 4), 40); sunFollow(V(0, 0, 4)); return {}; },
  kid_face(t, p){ W0(kids[0], v4School); v4School.position.set(0, 0, -12); sFace(kids[0], t, p, 'happy', .5); run(kids[0], t); return {bubble: 'ON PEUT COURIR ! 🏃'}; },
  // 2 — Paris
  rues_board(t, p){ v2PanelShot('RUES', t, p, citizens[2], 'happy'); return {chipOverride: '📍 LA VRAIE VIE'}; },
  kids_play(t, p){ W0(v4School, ...kids.slice(0, 4), citizens[3]); kids.slice(0, 4).forEach((k, i) => { place(k, -2.4 + i * 1.6, -7 + (i % 2) * 1.4, Math.sin(t + i) * .6, 'happy'); k.position.y = Math.abs(Math.sin(t * 5 + i)) * .5; }); place(citizens[3], 3.6, -5, -.5, 'happy'); cam(V(-1.5, 3.4, 4 - p * .6), V(0, 1.6, -7), 42); sunFollow(V(0, 0, -7)); return {}; },
  parent_face(t, p){ W0(citizens[3]); sFace(citizens[3], t, p, 'happy'); return {bubble: 'ENFIN DU CALME 😌'}; },
  // 3 — le vélo-cargo
  cargo_ride(t, p){ W0(cargo, driver, ...kids.slice(0, 4), v4School); cargoRig(0, -2 - p * 5, Math.PI, t); cam(V(8, 4.2, -1 - p * 5), V(0, 1.2, -3.5 - p * 5), 42); sunFollow(V(0, 0, -4)); return {chipOverride: '🚲 LE BUS DES ENFANTS'}; },
  cargo_close(t, p){ W0(cargo, driver, ...kids.slice(0, 4)); cargoRig(0, 0, 0, t); cam(V(1.6, 2.6, 5.4 - p * .4), V(0, 1.4, .6), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '⛽ 0 L DE GAZOLE'}; },
  cargo_aerial(t, p){ W0(cargo, driver, ...kids.slice(0, 4), v4School, v4Barrier); cargoRig(0, 10 - p * 6, Math.PI, t); cam(V(12, 14, 18 - p * 4), V(0, 0, 4 - p * 4), 42); sunFollow(V(0, 0, 4)); return {}; },
  driver_face4(t, p){ W0(driver); driver.scale.setScalar(.7); sFace(driver, t, p, 'happy', .7); driver.userData.armR.rotation.x = -2.6; return {bubble: 'TOUS À BORD ! 🚲'}; },
  // 4 — le député
  deputy_face4(t, p){ W0(deputies[1]); sFace(deputies[1], t, p, 'angry'); deputies[1].userData.armR.rotation.x = -2.6 - Math.sin(t * 6) * .2; return {bubble: 'DICTATURE À PÉDALES !'}; },
  zfe_board4(t, p){ v2PanelShot('ZFE4', t, p, deputies[1], 'shock'); return {chipOverride: '🏛️ SA LOI ANTI-ZFE'}; },
  deputy_grr4(t, p){ W0(deputies[1]); sFace(deputies[1], t, p, 'angry', 1, -.3); return {bubble: 'ILS ONT FAIT TRAÎNER !'}; },
  // 5 — le Grand Paris
  gp_board(t, p){ v2PanelShot('GP', t, p, citizens[4], 'side'); return {chipOverride: '🚗 ET DANS LA VRAIE VIE ?'}; },
  citizen_shrug4(t, p){ W0(citizens[4]); sFace(citizens[4], t, p, 'side'); const u = citizens[4].userData; u.armL.rotation.z = .9; u.armR.rotation.z = -.9; return {bubble: 'INTERDIT… MAIS PAS PUNI 🤷'}; },
  deputy_smug4(t, p){ W0(deputies[1]); sFace(deputies[1], t, p, 'smug', 1, .35); return {bubble: 'MÊME EUX N\'Y CROIENT PAS'}; },
  // 6 — le 4x4
  suv_drive(t, p){ W0(suv, v4Barrier, v4School); suv.position.set(0, 0, 20 - p * 7); suv.rotation.y = Math.PI; fumesAt(V(.8, 1, suv.position.z + 2.8), t); cam(V(-9, 4.2, 12 - p * 5), V(0, 1.4, 20 - p * 7), 42); sunFollow(V(0, 0, 10)); return {chipOverride: '🚙 POUR LE PRINCIPE'}; },
  suv_barrier(t, p){ W0(suv, v4Barrier, v4School); suv.position.set(0, 0, 8.2); suv.rotation.y = Math.PI; cam(V(-13, 6.5, 1 - p * .6), V(0, 1.4, 6.6), 42); sunFollow(V(0, 0, 6)); return {stamp: 'RUE FERMÉE'}; },
  deputy_shock4(t, p){ W0(deputies[1]); sFace(deputies[1], t, p, 'shock'); return {bubble: 'UNE BARRIÈRE ?!'}; },
  bikes_behind(t, p){ W0(suv, ...bikes.slice(0, 8)); suv.position.set(0, 0, 0); suv.rotation.y = Math.PI; bikes.slice(0, 8).forEach((b, i) => { b.position.set(-2.2 + (i % 3) * 2.2, 0, 4.6 + Math.floor(i / 3) * 2.6); b.rotation.y = Math.PI; bMood(b.userData.rider, i % 2 ? 'side' : 'smug'); }); cam(V(9, 5.5, -3 + p), V(0, 1.8, 6), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🚲 40 PARENTS DERRIÈRE'}; },
  // 7 — la fille du député
  daughter_face(t, p){ W0(kids[5], v4School); v4School.position.set(0, 0, -12); sFace(kids[5], t, p, 'happy', .5, -.3); kids[5].userData.armR.rotation.x = -2.6; return {bubble: 'PAPA ! LE VÉLO-CARGO !'}; },
  kids_wave(t, p){ W0(v4School, ...kids); kids.forEach((k, i) => { place(k, -3 + i * 1.2, -9 + (i % 2) * .8, 0, 'happy'); cheer(k, t, i); }); cam(V(.4, 2.4, 1 - p * .6), V(0, 1.4, -9), 42); sunFollow(V(0, 0, -9)); return {}; },
  deputy_pedal(t, p){ W0(cargo, deputies[1], ...kids.slice(0, 4), v4School, v4Barrier); cargoRig(0, 6 - p * 4, Math.PI, t, deputies[1], .806); bMood(deputies[1], 'angry'); cam(V(-5.5, 3.2, 2 - p * 4), V(0, 1.8, 5.4 - p * 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: '🚲 LE LENDEMAIN…'}; },
  deputy_pedal_face(t, p){ W0(cargo, deputies[1], ...kids.slice(0, 4)); cargoRig(0, 0, 0, t, deputies[1], .806); bMood(deputies[1], 'angry'); cam(V(.5, 3.3, 2.7 - p * .2), V(0, 2.9, -.95), 40); sunFollow(V(0, 0, 0)); return {bubble: 'C\'EST POUR MA FILLE !'}; },
  // 8 — question
  question_v4(t, p){ W0(v4School, cargo, driver, ...kids.slice(0, 4), deputies[1]); cargoRig(-1.8, -4, .3, t); place(deputies[1], 1.5, -2.2, -.4, 'side'); cam(V(.3, 3.4, 5.5 - p), V(.1, 2.0, -3.2), 42); sunFollow(V(0, 0, 1)); return {bubble: 'BONNE IDÉE OU GALÈRE ?'}; },
  end_card(t, p){ W0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
