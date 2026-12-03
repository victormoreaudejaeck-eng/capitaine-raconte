// ===================== Mélenchon partie 2 : plans =====================
const G0 = (...x) => { gLook(); only(sky, town, clouds, ...x); rich.scale.setScalar(1); shack.position.set(14, 0, 26); shack.rotation.y = -Math.PI / 2; cars.forEach((c, i) => { c.position.set(i % 2 ? 7.6 : -7.6, 0, [-6, 14, 46, 58][i]); c.rotation.set(0, 0, 0); }); };
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function punch(p, a = .06){ return 1 - Math.min(1, p * 4) * a; }
const face = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy, h.z + dz), V(h.x, 3.3, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
function crowd(n, cx, cz, ry, mood = 'smug', gap = 2.3){ billis.slice(0, n).forEach((b, i) => place(b, cx + (i % 3 - 1) * gap, cz + Math.floor(i / 3) * gap, ry, mood)); }
const SHOTS = {
  // 1 — arrivée
  gold_wide(t, p){ G0(...cars); cloudsMove(t); cam(V(40 - p * 10, 34 - p * 6, 90), V(0, 3, 20), 42); sunFollow(V(0, 0, 20)); return {chipOverride: 'PARTIE 2 : LES MILLIARDAIRES'}; },
  sign_mil(t, p){ G0(welcome, rich); welcome.position.set(-5, 0, 66); welcome.rotation.y = 0; place(rich, -1.4, 70 - p * 1.5, Math.PI, 'neutral'); bWalk(rich, t, .7); cam(V(-3, 4.4, 83 - p), V(-5, 4.4, 66), 42); sunFollow(V(-4, 0, 66)); return {}; },
  bernard_arrive(t, p){ G0(rich); place(rich, 0, 4, 0, 'scared'); cam(V(.5, 3.7, 8.6 - p * .5), V(0, 3.4, 4), 38); sunFollow(V(0, 0, 4)); return {bubble: '« Enfin une ville normale… »'}; },
  // 2 — tout en or, Bernard seul pauvre
  gold_street(t, p){ G0(...billis.slice(0, 4), ...cars); cloudsMove(t); billis.slice(0, 4).forEach((b, i) => { place(b, (i % 2 ? 6.5 : -6.8), 26 - i * 5 - t * .6 * (i % 2 ? -1 : 1) % 3, i % 2 ? Math.PI : 0, 'smug'); bWalk(b, t + i, .5); }); cam(V(2, 5, 42 - p * 3), V(-3, 2.6, 18), 44); sunFollow(V(0, 0, 20)); return {}; },
  gold_dog(t, p){ G0(dog, billis[2]); dog.position.set(1.2, 0, 20); dog.rotation.y = .5; place(billis[2], -.4, 19, .4, 'smug'); cam(V(3.4, 2.4, 25.4 - p * .5), V(.6, 1.6, 20), 40); sunFollow(V(0, 0, 20)); return {chipOverride: 'MÊME LE CHIEN'}; },
  bernard_shack(t, p){ G0(shack, rich, ...billis.slice(0, 2)); place(rich, 11.2, 26, -Math.PI / 2 + .3, 'scared'); place(billis[0], 4, 21, .9, 'smug'); place(billis[1], 8.6, 20.4, 2.4, 'smug'); cam(V(0, 5.2, 36 - p * 2), V(12, 2, 26), 42); sunFollow(V(12, 0, 26)); return {chipOverride: 'LE SEUL PAUVRE'}; },
  bernard_face(t, p){ G0(shack, rich); place(rich, 11.2, 26, -Math.PI / 2, 'scared'); face(rich, -6.2 + p * .5, .8, .2, 40); return {}; },
  // 3 — pas d'ISF
  mayor_gold(t, p){ G0(podium, goldMayor, ...billis); place(goldMayor, 0, -14.4, 0, 'smug'); goldMayor.position.y = 1; goldMayor.userData.armR.rotation.x = -2.6; crowd(6, 0, -6, Math.PI, 'happy'); cam(V(2, 8, 9 - p * 2), V(0, 3.8, -13), 42); sunFollow(V(0, 0, -12)); return {}; },
  isf_tomb(t, p){ G0(tomb, billis[0], billis[1]); tomb.position.set(-3, 0, 8); tomb.rotation.y = 0; place(billis[0], -6, 9.4, .5, 'happy'); place(billis[1], .2, 9.6, -.5, 'happy'); billis[0].userData.armR.rotation.x = -2.8 + Math.sin(t * 10) * .3; cam(V(-2.6, 3, 15.6 - p * .8), V(-3, 2.1, 8), 40); sunFollow(V(-3, 0, 8)); return {chipOverride: 'COMME EN FRANCE EN 2018'}; },
  mayor_face(t, p){ G0(podium, goldMayor); place(goldMayor, 0, -14.4, 0, 'smug'); goldMayor.position.y = 1; cam(V(.6, 4.8, -9.6 - p * .4), V(0, 4.4, -14.4), 38); sunFollow(V(0, 0, -14)); return {bubble: '« Impôt sur la fortune ? Connais pas. »'}; },
  // 4 — l'étude IPP
  chart_wide(t, p){ G0(ippBoard, rich); ippBoard.position.set(0, 0, 0); ippBoard.rotation.y = 0; place(rich, -3.6, 3.4, Math.PI - .5, 'shock'); cam(V(.8, 4.4, 12 - p * 1.2), V(0, 4.1, 0), 42); sunFollow(V(0, 0, 0)); return {}; },
  chart_close(t, p){ G0(ippBoard); ippBoard.position.set(0, 0, 0); cam(V(0, 4.2, 7.2 - p * .5), V(0, 4.2, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; },
  billi_laugh(t, p){ G0(...billis.slice(0, 3)); crowd(3, 0, 4, 0, 'happy', 1.7); billis.forEach(b => { b.userData.armL.rotation.x = -.3 + Math.sin(t * 12) * .2; }); cam(V(.4, 3.9, 10.2 - p * .6), V(0, 3.4, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« Ha ha ha ! »'}; },
  // 5 — la taxe de 2 %
  proposer(t, p){ G0(podium, rich, ...billis); place(rich, 0, -14.4, 0, 'neutral'); rich.position.y = 1; rich.userData.armR.rotation.x = -2.6; crowd(6, 0, -6, Math.PI, 'shock'); cam(V(-3, 8, 4 - p * 2), V(0, 4, -14), 42); sunFollow(V(0, 0, -12)); return {bubble: '« Juste 2 % ? »'}; },
  board_tax(t, p){ G0(voteBoard); voteBoard.position.set(0, 0, -4); voteBoard.rotation.y = 0; setVote('tax'); cam(V(.4, 4.6, 6.2 - p * .6), V(0, 4.6, -4), 42); sunFollow(V(0, 0, -4)); return {chipOverride: 'COMME LA TAXE ZUCMAN'}; },
  // 6 — le vote
  vote_hands(t, p){ G0(...billis, goldMayor); crowd(6, 0, 2, 0, 'angry'); billis.forEach((b, i) => { b.userData.armR.rotation.x = -Math.min(1, p * 3 + i * .1) * 3.0; }); place(goldMayor, 4.6, -1, -.5, 'smug'); cam(V(3, 5.5, 14 - p), V(0, 3.4, 3), 44); sunFollow(V(0, 0, 3)); return {stamp: 'CONTRE'}; },
  vote_board(t, p){ G0(voteBoard); voteBoard.position.set(0, 0, -4); setVote('res'); cam(V(-.4, 4.6, 6.4 - p * .6), V(0, 4.6, -4), 42); sunFollow(V(0, 0, -4)); return {}; },
  billi_smug(t, p){ G0(billis[1]); place(billis[1], 0, 4, 0, 'smug'); billis[1].userData.armR.rotation.x = -1.2; face(billis[1], .5, 4.4 - p * .4); return {bubble: '« Ouf. »'}; },
  // 7 — on taxe le pauvre
  mayor_idea(t, p){ G0(podium, goldMayor); place(goldMayor, 0, -14.4, 0, 'happy'); goldMayor.position.y = 1; goldMayor.userData.armR.rotation.x = -3.0; cam(V(-.8, 4.9, -9.4 - p * .4), V(0, 4.5, -14.4), 38 * punch(p)); sunFollow(V(0, 0, -14)); return {bubble: '« J\'ai une idée : taxons le pauvre ! »'}; },
  bike_taxed(t, p){ G0(bike, taxTag, shack); bike.position.set(10.6, 0, 29); bike.rotation.y = 0; taxTag.position.set(10.6, 1.9 - Math.max(0, .3 - p) * 2, 29); taxTag.rotation.set(0, -Math.PI / 2, 0); cam(V(5.4, 2.6, 29.6 - p * .4), V(10.6, 1.3, 29), 40); sunFollow(V(10, 0, 29)); return {chipOverride: 'LUNDI'}; },
  ticket_taxed(t, p){ G0(busTicket, taxTag); busTicket.position.set(0, 2, 0); busTicket.rotation.set(0, 0, -.1); taxTag.position.set(.3, 2.1 - Math.max(0, .3 - p) * 1.5, .05); taxTag.rotation.set(0, 0, .2); taxTag.scale.setScalar(.55); taxTag.position.x = .45; cam(V(0, 2.05, 2.6 - p * .3), V(0, 2, 0), 40); return {chipOverride: 'MARDI'}; },
  bernard_shock(t, p){ G0(shack, rich); place(rich, 11.2, 26, -Math.PI / 2, 'shock'); rich.userData.armL.rotation.x = rich.userData.armR.rotation.x = -2.8; face(rich, -6.4 + p * .5, -.6, .3, 42); taxTag.scale.setScalar(1); return {}; },
  // 8 — la morale
  bernard_bench(t, p){ G0(rich, ...billis.slice(0, 4)); place(rich, 0, 10, 0, 'neutral'); billis.slice(0, 4).forEach((b, i) => { place(b, (i % 2 ? 3.6 : -3.6), 3 + i * 1.6, i % 2 ? -.5 : .5, 'smug'); }); cam(V(0, 5 - p, 19), V(0, 2.6, 8), 42); sunFollow(V(0, 0, 8)); return {}; },
  bernard_close(t, p){ G0(rich); place(rich, 0, 4, 0, 'neutral'); cam(V(-.5, 3.7, 8.4 - p * .6), V(0, 3.4, 4), 38); sunFollow(V(0, 0, 4)); return {bubble: '« C\'est toujours moi qui paie ! »'}; },
  proposer_face(t, p){ G0(podium, rich); place(rich, 0, -14.4, 0, 'neutral'); rich.position.y = 1; rich.userData.armR.rotation.x = -2.2; cam(V(-.6, 4.8, -9.6 - p * .4), V(0, 4.4, -14.4), 38 * punch(p)); sunFollow(V(0, 0, -14)); return {chipOverride: 'SUR LES FORTUNES > 100 M€'}; },
  board_close(t, p){ G0(voteBoard); voteBoard.position.set(0, 0, -4); voteBoard.rotation.y = 0; setVote('tax'); cam(V(-.3, 4.6, 3.6 - p * .4), V(0, 4.6, -4), 42); sunFollow(V(0, 0, -4)); return {}; },
  mayor_win(t, p){ G0(podium, goldMayor); place(goldMayor, 0, -14.4, 0, 'happy'); goldMayor.position.y = 1; goldMayor.userData.armR.rotation.x = -2.8 + Math.sin(t * 8) * .3; goldMayor.userData.armL.rotation.x = -2.8 - Math.sin(t * 8) * .3; cam(V(.9, 4.8, -9.8 - p * .4), V(0, 4.4, -14.4), 38); sunFollow(V(0, 0, -14)); return {bubble: '« Adopté… euh, rejeté ! »'}; },
  bernard_sad(t, p){ G0(rich); place(rich, 0, 4, .3, 'neutral'); cam(V(2.6, 3.6, 8.2 - p * .5), V(0, 3.4, 4), 38); sunFollow(V(0, 0, 4)); return {}; },
  // 9 — question
  q_face(t, p){ G0(rich, voteBoard); voteBoard.position.set(0, 0, -3); setVote('tax'); place(rich, 0, 4, 0, 'smug'); cam(V(.6, 3.8, 8.8 - p * .4), V(0, 3.5, 4), 38); sunFollow(V(0, 0, 4)); return {bubble: 'TAXER LES MILLIARDAIRES À 2 % ?'}; },
  end_card(t, p){ G0(...cars); cloudsMove(t); cam(V(30 + p * 10, 40, 110), V(0, 0, 40), 40); sunFollow(V(0, 0, 40)); return {endcard: true}; },
};
