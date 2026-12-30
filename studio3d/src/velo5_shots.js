// ===================== Vélo 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const W0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; fumes.forEach(m => m.visible = false); sweat.forEach(m => m.visible = false); driver.scale.setScalar(.7); deputies[1].scale.setScalar(1); kids.forEach(k => k.scale.setScalar(.5)); bikes.forEach(b => b.userData.rider.visible = true); v4School.position.set(0, 0, -16); v4School.rotation.y = 0; v4Barrier.position.set(0, 0, 4); v4Barrier.rotation.y = 0; if (v5Slogan.parent) v5Slogan.parent.remove(v5Slogan); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cheer(p, t, i = 0){ p.userData.armL.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; p.userData.armR.rotation.x = -2.8 - Math.sin(t * 8 + i) * .3; }
function v2PanelShot(k, t, p, who, mood){ W0(v2Panel, ...(who ? [who] : [])); v2Set(k); v2Panel.position.set(0, 0, 0); v2Panel.rotation.y = 0; if (who){ place(who, 2.1, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(.4, 4.6, 14.5 - p * .8), V(0, 4.7, 0), 40); sunFollow(V(0, 0, 0)); }
function sFace(d, t, p, mood, s = 1, dx = .3){ place(d, 0, 0, 0, mood); d.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx * s, 3.55 * s, (5.0 - p * .4) * s), V(0, 3.3 * s, 0), 40); sunFollow(V(0, 0, 0)); }
const D = deputies[1];
const slogan = () => { cargo.userData.box.add(v5Slogan); v5Slogan.position.set(0, .95, .8); v5Slogan.rotation.set(0, 0, 0); };
const SHOTS = {
  // 1 — la présidentielle
  town_v5(t, p){ W0(cargo, D, v4School, v4Barrier); cloudsMove(t); slogan(); cargoRig(0, 6 - p * 6, Math.PI, t, D, .806); bMood(D, 'smug'); cam(V(lerp(12, 8, p), 8, 14 - p * 3), V(0, 1.5, 3 - p * 3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🚲 VILLE DU VÉLO · PARTIE 5'}; },
  deputy_face5(t, p){ W0(D); sFace(D, t, p, 'smug'); D.userData.armR.rotation.x = -2.6; return {bubble: 'OBJECTIF : L\'ÉLYSÉE !'}; },
  parr_board(t, p){ v2PanelShot('PARR', t, p, D, 'shock'); return {chipOverride: '✅ C\'EST VRAI'}; },
  deputy_count(t, p){ W0(D); sFace(D, t, p, 'shock', 1, -.3); return {bubble: 'CINQ CENTS ?!'}; },
  // 2 — la tournée en vélo-cargo
  suv_blocked5(t, p){ W0(suv, v4Barrier, v4School, D); suv.position.set(0, 0, 8.2); suv.rotation.y = Math.PI; place(D, -2.2, 10.6, -2.3, 'angry'); cam(V(-12, 7.5, 13 - p * .6), V(.6, 1.8, 6.4), 42); sunFollow(V(0, 0, 6)); return {stamp: 'RUE FERMÉE'}; },
  cargo_tour(t, p){ W0(cargo, D, ...kids.slice(0, 3), v4School); slogan(); const z0 = 2 - p * 6; cargoRig(0, z0, Math.PI, t, D, .806); bMood(D, 'angry'); cam(V(4.5, 3.6, z0 - 5.5), V(0, 2, z0 + .3), 42); sunFollow(V(0, 0, -2)); return {chipOverride: '🚲 LA TOURNÉE DES MAIRES'}; },
  slogan_close(t, p){ W0(cargo, D); slogan(); cargoRig(0, 0, Math.PI, t, D, .806); bMood(D, 'smug'); cam(V(.6, 2.8, -5.8 + p * .4), V(0, 2, -.2), 40); sunFollow(V(0, 0, 0)); return {}; },
  kid_cargo5(t, p){ W0(kids[2]); kids[2].scale.setScalar(.5); sFace(kids[2], t, p, 'happy', .5); return {bubble: 'IL PÉDALE, LE MONSIEUR !'}; },
  // 3 — le programme et la censure
  deputy_prog(t, p){ W0(D); sFace(D, t, p, 'angry'); D.userData.armR.rotation.x = -2.6 - Math.sin(t * 6) * .2; return {bubble: 'À BAS LES ZFE !'}; },
  cc26_board(t, p){ v2PanelShot('CC26', t, p); return {chipOverride: '✅ C\'EST VRAI'}; },
  deputy_grr5(t, p){ W0(D); sFace(D, t, p, 'shock', 1, -.3); return {bubble: 'UN CAVALIER ? MOI, JE PÉDALE !'}; },
  // 4 — le bonus vélo
  mom_face5(t, p){ W0(mom5); sFace(mom5, t, p, 'angry'); mom5.userData.armR.rotation.x = -2.4; return {bubble: 'ET LE BONUS VÉLO, ALORS ?'}; },
  bonus_board(t, p){ v2PanelShot('BONUS', t, p, mom5, 'side'); return {chipOverride: '✅ C\'EST VRAI'}; },
  deputy_paid(t, p){ W0(cargo, D); cargoRig(0, 0, -.5, t, D, .806); bMood(D, 'scared'); cam(V(-2.4, 3.3, 3.6 - p * .3), V(-.3, 2.8, -.6), 40); sunFollow(V(0, 0, 0)); return {bubble: 'PAYÉ PLEIN TARIF…'}; },
  // 5 — les signatures
  sign_queue(t, p){ const ps = [mom5, ...citizens.slice(0, 4)]; W0(v5Table, D, ...ps); v5Table.position.set(0, 0, 0); v5Table.rotation.y = 0; place(D, 0, -1.4, 0, 'happy'); ps.forEach((c, i) => place(c, -.4 + (i % 2) * .8, 1.6 + i * 1.4, Math.PI - .8, 'happy')); cam(V(12, 5, 3 - p), V(0, 2.4, 2.6), 42); sunFollow(V(0, 0, 1)); return {chipOverride: '✍️ ÇA SIGNE !'}; },
  sheet_close(t, p){ W0(v5Sheet); v5Sheet.position.set(0, 4.5, 0); v5Sheet.rotation.set(0, 0, Math.sin(t) * .02); cam(V(0, 3.6, 7.6 - p * .5), V(0, 3.6, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  mom_sign(t, p){ W0(mom5); sFace(mom5, t, p, 'happy', 1, -.3); mom5.userData.armR.rotation.x = -1.6; return {bubble: 'JE SIGNE, MOI !'}; },
  deputy_shock5(t, p){ W0(D); sFace(D, t, p, 'shock'); return {bubble: 'QUE DES PARENTS ?!'}; },
  // 6 — le maire de la ville du vélo
  mayor_sign5(t, p){ W0(mayor, D, v5Mairie, v5Table); v5Mairie.position.set(0, 5.2, -5); v5Table.position.set(0, 0, -1.6); v5Table.rotation.y = 0; place(mayor, -.9, -3, .2, 'smug'); place(D, 2.6, -1.4, -1.2, 'happy'); mayor.userData.armR.rotation.x = -1.2; cam(V(.4, 4.6, 9.5 - p * .6), V(.6, 2.8, -1.8), 42); sunFollow(V(0, 0, -2)); return {chipOverride: '🏛️ UNE SIGNATURE… SOUS CONDITION'}; },
  mayor_face5(t, p){ W0(mayor); sFace(mayor, t, p, 'smug'); mayor.userData.armR.rotation.x = -2.4; return {bubble: 'À PÉDALES JUSQU\'AU 1er TOUR !'}; },
  kids_cheer5(t, p){ W0(v4School, ...kids); kids.forEach((k, i) => { place(k, -3 + i * 1.2, -9 + (i % 2) * .8, 0, 'happy'); cheer(k, t, i); }); cam(V(.4, 2.4, 1 - p * .6), V(0, 1.4, -9), 42); sunFollow(V(0, 0, -9)); return {bubble: 'ALLEZ, MONSIEUR ! 🚲'}; },
  deputy_pedal5(t, p){ W0(cargo, D, ...kids.slice(0, 4), v4School, v4Barrier); slogan(); cargoRig(0, 6 - p * 4, Math.PI, t, D, .806); bMood(D, 'angry'); cam(V(-5.5, 3.2, 2 - p * 4), V(0, 1.8, 5.4 - p * 4), 42); sunFollow(V(0, 0, 4)); return {}; },
  deputy_pedal_face5(t, p){ W0(cargo, D, ...kids.slice(0, 4)); cargoRig(0, 0, 0, t, D, .806); bMood(D, 'angry'); cam(V(.5, 3.3, 2.7 - p * .2), V(0, 2.9, -.95), 40); sunFollow(V(0, 0, 0)); return {bubble: 'POUR… LES… FAMILLES…'}; },
  // 7 — question
  question_v5(t, p){ v2PanelShot('Q5V', t, p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ W0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
