// ===================== Parisiens partie 2 : plans =====================
const P0 = (...extra) => { pLook(); only(sky, town, clouds, ...extra); alarm(false, 0); setLight(false); border.userData.bar.rotation.z = 0; };
const Q0 = (...extra) => { pLook(); only(sky, paris, ...extra); scene.fog = new THREE.Fog(0xdfe8f0, 120, 700); };
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function punch(p, a = .06){ return 1 - Math.min(1, p * 4) * a; }
function ride(x, z, ry, mood){ scooter.position.set(x, 0, z); scooter.rotation.set(0, ry, 0); place(me, x, z, ry, mood); me.position.y = .32; me.userData.armL.rotation.x = me.userData.armR.rotation.x = -1.3; }
const runners = () => [baker, guards[0], guards[1], waiter];
function chase(t, zMe){ runners().forEach((r, i) => { place(r, [-1.5, 1.2, 3.6, -3.4][i], zMe - 6 - i * 2.2 - (i % 2) * 1.2, 0, 'angry'); bWalk(r, t + i, 1.6); }); waiter.userData.armR.rotation.x = -2.6; waiter.updateMatrixWorld(true); bill.position.copy(waiter.userData.armR.localToWorld(V(0, -1.5, .2))); bill.rotation.set(0, 0, .3); bill.scale.setScalar(1.6); }
const SHOTS = {
  // 1 — l'alarme, la trottinette
  alarm2(t, p){ P0(detector, ...folk); alarm(true, t); cloudsMove(t); folk.forEach((f, i) => place(f, (i % 2 ? 7 : -7.4), 30 - i * 4, i % 2 ? Math.PI : 0, 'shock')); cam(V(-12, 14 - p * 3, 52), V(0, 2, 18), 44); sunFollow(V(0, 0, 20)); return {alarmFx: true, chipOverride: 'PARTIE 2 : LA FUITE'}; },
  me_panic(t, p){ P0(me, detector); alarm(true, t); place(me, 2.5, 60, 0, 'shock'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -2.8; cam(V(2.9, 3.6, 64.6 - p * .4), V(2.5, 3.3, 60), 38 * punch(p)); sunFollow(V(2, 0, 60)); return {alarmFx: true}; },
  scooter_grab(t, p){ P0(scooter, me); const q = clamp(p * 1.6, 0, 1); ride(1.5, 40 + Math.max(0, p - .6) * 8, 0, 'scared'); me.position.y = lerp(0, .32, q); me.position.x = lerp(3.5, 1.5, q); cam(V(-4.5, 3, 47), V(1.5, 1.8, 41), 40); sunFollow(V(0, 0, 40)); return {bubble: p < .5 ? '« Ma trottinette ! »' : null}; },
  // 2 — la poursuite
  chase_wide(t, p){ P0(scooter, me, bill, ...runners()); cloudsMove(t); const z = lerp(30, 46, p); ride(1.5, z, 0, 'scared'); chase(t, z); cam(V(10, 5, z + 10), V(0, 2, z - 5), 44); sunFollow(V(0, 0, z)); return {}; },
  baker_face(t, p){ P0(baker); place(baker, 0, 30, 0, 'angry'); bWalk(baker, t, 1.6); baker.userData.armR.rotation.x = -2.8 + Math.sin(t * 14) * .3; cam(V(.4, 3.6, 34.6 - p * .4), V(0, 3.4, 30), 38); sunFollow(V(0, 0, 30)); return {bubble: '« Reviens, le Parisien ! »'}; },
  waiter_bill(t, p){ P0(waiter, bill); place(waiter, 0, 30, 0, 'angry'); bWalk(waiter, t, 1.6); waiter.userData.armR.rotation.x = -2.6; waiter.updateMatrixWorld(true); bill.position.copy(waiter.userData.armR.localToWorld(V(0, -1.5, .3))); bill.rotation.set(0, 0, .3); bill.scale.setScalar(2.2); cam(V(-1.2, 3.8, 35.5 - p * .5), V(.3, 3.6, 30), 40); sunFollow(V(0, 0, 30)); return {bubble: '« Et les 38 € ?! »'}; },
  me_ride_face(t, p){ P0(scooter, me); ride(0, 50 + p * 2, 0, 'scared'); cam(V(.6, 3.7, 55.6 + p * 2), V(0, 3.5, 50 + p * 2), 38); sunFollow(V(0, 0, 50)); return {}; },
  speed_close(t, p){ P0(scooter, me); ride(0, 52, 0, 'scared'); cam(V(5.5, 1.8, 52.5 - p), V(0, 1.4, 52), 40); sunFollow(V(0, 0, 52)); return {chipOverride: '25 KM/H MAX'}; },
  bar_break(t, p){ P0(border, scooter, me, guards[0], guards[1]); const z = lerp(60, 78, p); ride(-1, z, 0, 'scared'); border.userData.bar.rotation.z = Math.min(1, Math.max(0, (z - 66) / 2)) * 1.3; guards.forEach((g, i) => { place(g, [-3.4, 1.6][i], z - 7 - i, 0, 'angry'); bWalk(g, t + i, 1.6); }); cam(V(9, 4, 84), V(-1, 2.2, 70), 42); sunFollow(V(0, 0, 70)); return {stamp: 'FRONTIÈRE FRANCHIE'}; },
  // 3 — Paris
  paris_arrive(t, p){ Q0(scooter, me); const z = lerp(-380, -400, p); ride(0, z, Math.PI, 'happy'); cam(V(1.2, 4.2, z + 8), V(0, 10, -520), 50); sunFollow(V(0, 0, z)); return {chipOverride: 'PARIS'}; },
  vote_board1(t, p){ Q0(board, scooter, me); board.position.set(0, 0, -416); board.rotation.y = 0; setBoard('trott'); ride(-3.6, -407, Math.PI, 'shock'); cam(V(.6, 4.4, -404 - p * .8), V(0, 4.4, -416), 42); sunFollow(V(0, 0, -410)); return {}; },
  me_sad(t, p){ Q0(scooter, me); ride(0, -405, 0, 'scared'); cam(V(.3, 3.7, -400.4 - p * .3), V(0, 3.5, -405), 38); sunFollow(V(0, 0, -405)); return {bubble: '« Mais… elle est à moi ! »'}; },
  board_close(t, p){ Q0(folk[2]); place(folk[2], 0, -410, 0, 'smug'); folk[2].userData.armR.rotation.x = -1.5; cam(V(.5, 3.7, -405.4 - p * .4), V(0, 3.5, -410), 38); sunFollow(V(0, 0, -410)); return {bubble: '« Une trottinette ? Sérieux ? »'}; },
  scooter_lime(t, p){ Q0(scooter, me); ride(0, -405, .6, 'scared'); cam(V(4.2, 2.4, -400.5 + p * .3), V(0, 1.4, -405), 40); sunFollow(V(0, 0, -405)); return {chipOverride: 'COULEUR : LOCATION'}; },
  urn_close(t, p){ P0(urnV, slip, folk[1]); urnV.position.set(0, 0, 10); place(folk[1], 0, 12.2, Math.PI, 'smug'); folk[1].userData.armR.rotation.x = -1.5; slip.position.set(0, 3.4 - p * .6, 10.3); slip.rotation.set(-Math.PI / 2 + .3, 0, 0); cam(V(1.6, 3.6, 6.2), V(0, 2.8, 10.5), 40); sunFollow(V(0, 0, 10)); return {}; },
  // 4 — le SUV
  suv_park(t, p){ Q0(suv, meter, me); suv.position.set(-6, 0, -420); suv.rotation.y = 0; meter.position.set(-3.6, 0, -416); meter.rotation.y = -.3; place(me, -1.2, -423.5, .9, 'happy'); cam(V(6 - p, 4.5, -407), V(-4.5, 2.2, -420), 42); sunFollow(V(-4, 0, -418)); return {}; },
  meter_close(t, p){ Q0(meter); meter.position.set(-3.6, 0, -416); meter.rotation.y = 0; cam(V(-3.6, 2.95, -414.3 + p * .3), V(-3.6, 2.9, -416), 40 * punch(p, .1)); return {lower: ['VOTÉ EN 2024', 'stationnement des SUV x3'], chipOverride: '18 €/H'}; },
  suv_face(t, p){ Q0(me, suv); suv.position.set(-6, 0, -420); place(me, -2.3, -414.5, 0, 'shock'); cam(V(-2, 3.7, -409.8 - p * .4), V(-2.3, 3.4, -414.5), 38 * punch(p)); sunFollow(V(-4, 0, -416)); return {bubble: '« DIX-HUIT EUROS ?! »'}; },
  // 5 — la rue-jardin
  garden_wide(t, p){ Q0(garden, me, folk[0], folk[3], folk[5]); place(me, 0, -425 - p * 3, Math.PI, 'neutral'); bWalk(me, t, .7); place(folk[0], -1.4, -440, .3, 'happy'); place(folk[3], 1.2, -428, -.4, 'happy'); place(folk[5], 3.2, -446, 0, 'happy'); cam(V(0, 7, -411 - p * 2), V(0, 2, -438), 42); sunFollow(V(0, 0, -435)); return {lower: ['500 RUES-JARDINS', 'votées en 2025'], chipOverride: 'MA RUE'}; },
  garden_face(t, p){ Q0(garden, me); place(me, .8, -432, .4, 'scared'); cam(V(2.6, 3.8, -427.6 - p * .3), V(.8, 3.4, -432), 38); sunFollow(V(0, 0, -432)); return {bubble: '« Elle est où, ma rue ? »'}; },
  // 6 — qui a voté ?
  board_all(t, p){ Q0(board, me); board.position.set(0, 0, -416); board.rotation.y = 0; setBoard('qui'); place(me, -3.8, -409, Math.PI - .4, 'shock'); cam(V(.4, 4.4, -404.2 - p * .6), V(0, 4.4, -416), 42); sunFollow(V(0, 0, -410)); return {}; },
  me_counts(t, p){ Q0(me); place(me, 0, -405, 0, 'shock'); me.userData.armR.rotation.x = -2.2; cam(V(-.4, 3.7, -400.6 - p * .3), V(0, 3.5, -405), 38 * punch(p, .1)); sunFollow(V(0, 0, -405)); return {stamp: '4 %'}; },
  // 7 — retour au village : la votation sur moi
  back_village(t, p){ P0(border, me, scooter, ...folk.slice(0, 4)); place(me, -1, 82 - p * 6, Math.PI, 'scared'); bWalk(me, t, .6); scooter.position.set(-.2, 0, 81 - p * 6); scooter.rotation.set(0, Math.PI, 0); folk.slice(0, 4).forEach((f, i) => place(f, [-5, -3, 2, 4][i], 64, Math.PI * 0 + [-.3, -.1, .1, .3][i], 'angry')); cam(V(7, 5, 92), V(-1, 2.4, 72), 42); sunFollow(V(0, 0, 72)); return {chipOverride: 'RETOUR AU VILLAGE'}; },
  vote_me(t, p){ P0(urnV, slip, ...folk.slice(0, 6)); urnV.position.set(0, 0, 10); urnV.rotation.y = 0; folk.slice(0, 6).forEach((f, i) => { place(f, (i % 2 ? 1 : -1) * .3, 13 + i * 1.8, Math.PI, 'smug'); }); folk[0].userData.armR.rotation.x = -1.6; folk[0].updateMatrixWorld(true); slip.position.copy(folk[0].userData.armR.localToWorld(V(0, -1.5, .3))); slip.position.y -= p * .8; cam(V(8, 5, 23), V(0, 2.4, 12), 42); sunFollow(V(0, 0, 10)); return {chipOverride: 'VOTATION SUR MOI'}; },
  village_result(t, p){ P0(board, ...folk.slice(0, 4), me); board.position.set(0, 0, 2); board.rotation.y = 0; setBoard('village'); folk.slice(0, 4).forEach((f, i) => place(f, [-7, -5.2, 5.6, 7.4][i], 7 + (i % 2), Math.PI + [.3, .2, -.2, -.3][i], 'happy')); place(me, 3.6, 8.5, -.4, 'shock'); cam(V(1, 5, 21 - p), V(0, 4, 2), 42); sunFollow(V(0, 0, 4)); return {}; },
  me_relief(t, p){ P0(me); place(me, 0, 4, 0, 'happy'); me.userData.armL.rotation.x = me.userData.armR.rotation.x = -2.8 + Math.sin(t * 10) * .2; cam(V(.5, 3.6, 8.6 - p * .6), V(0, 3.4, 4), 38); sunFollow(V(0, 0, 4)); return {bubble: '« À une voix près… »'}; },
  // 8 — question
  q_face(t, p){ P0(me, board); board.position.set(0, 0, -2); setBoard('qui'); place(me, 0, 4, 0, 'smug'); cam(V(-.6, 3.7, 8.6 - p * .4), V(0, 3.5, 4), 38); sunFollow(V(0, 0, 4)); return {bubble: 'VOTATION À 4 % : ÇA COMPTE ?'}; },
  end_card(t, p){ P0(border); cloudsMove(t); cam(V(30 + p * 10, 40, 110), V(0, 0, 40), 40); sunFollow(V(0, 0, 40)); return {endcard: true}; },
};
