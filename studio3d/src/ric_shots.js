// ===================== Référendum : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const R0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function carryR(p){ p.updateMatrixWorld(true); rSuitcase.position.copy(p.userData.armR.localToWorld(V(0, -1.6, 0))); rSuitcase.rotation.copy(p.rotation); }
function closeR(p, t, pr, mood){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.4, 3.7, 4.9 - pr * .3), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
function boardShot(b, pr, extra = []){ b.position.set(0, 6.6, 0); b.rotation.set(0, 0, 0); extra.forEach(([c, x, mood], i) => { place(c, x, 2.2, x < 0 ? .3 : -.3, mood); c.userData.armR.rotation.x = -2.6; }); cam(V(.3, 5.6, 17 - pr * .6), V(0, 5.4, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  me_arrive4(t, p){ R0(me, rSuitcase, ricSign); ricSign.position.set(3, 0, -4); place(me, -2 + p * 3, 2 - p * 2, Math.PI * .8, 'side'); bWalk(me, t, .8); carryR(me); cam(V(-4, 4, 9), V(1, 2.6, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧳 PARTIE 4 : JE FUIS ENCORE'}; },
  me_face4(t, p){ R0(me); closeR(me, t, p, 'shock'); return {bubble: 'ON VOTE SUR TOUT ?!'}; },
  ric_town(t, p){ R0(rUrn, ...voters.slice(0, 6)); rUrn.position.set(0, 0, 0); voters.slice(0, 6).forEach((c, i) => { place(c, 1.6 + i * 1.7, 2.4 + i * .3, -Math.PI / 2 + .2, i % 2 ? 'happy' : 'neutral'); bWalk(c, t + i, .5); }); cam(V(-2, 7, 12 - p), V(2, 2.4, 1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ TOUT PAR RÉFÉRENDUM'}; },
  vote_shutters(t, p){ R0(shutterBoard, voters[0], voters[1]); boardShot(shutterBoard, p, [[voters[0], -2.2, 'happy'], [voters[1], 2.2, 'angry']]); return {}; },
  vote_bread(t, p){ R0(breadBoard, voters[2], voters[3]); boardShot(breadBoard, p, [[voters[2], -2.2, 'side'], [voters[3], 2.2, 'happy']]); return {}; },
  queue_vote(t, p){ R0(rBooth, me, ...voters.slice(4, 9)); rBooth.position.set(-6, 0, 0); rBooth.rotation.y = Math.PI / 2; [...voters.slice(4, 9), me].forEach((c, i) => place(c, -3.6 + i * 1.7, 0, -Math.PI / 2 + .5, i === 5 ? 'side' : ['neutral', 'side', 'happy'][i % 3])); cam(V(-3.5, 4.4, 10 - p * .5), V(-.5, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🕒 3 VOTES PAR JOUR'}; },
  gj_sign(t, p){ R0(gj, ricPlacard, voters[5], voters[6]); place(gj, 0, 0, 0, 'angry'); gj.userData.armR.rotation.x = -2.9 + Math.sin(t * 6) * .15; gj.updateMatrixWorld(true); ricPlacard.position.copy(gj.userData.armR.localToWorld(V(0, -1.5, .1))); ricPlacard.rotation.set(0, 0, 0); place(voters[5], -2.6, -1, .3, 'angry'); place(voters[6], 2.6, -1, -.3, 'happy'); voters[5].userData.armR.rotation.x = -2.8; cam(V(.3, 4.6, 10.5 - p * .5), V(0, 4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🦺 COMME LES GILETS JAUNES, 2018'}; },
  gj_face(t, p){ R0(gj); closeR(gj, t, p, 'angry'); gj.userData.armR.rotation.x = -2.8 + Math.sin(t * 7) * .2; return {bubble: 'LE PEUPLE DÉCIDE !'}; },
  swiss_board(t, p){ R0(swissBoard); boardShot(swissBoard, p); return {chipOverride: '🇨🇭 LA SUISSE, ELLE'}; },
  tired_face(t, p){ R0(me); closeR(me, t, p, 'side'); return {bubble: 'DÉJÀ 4 VOTES…'}; },
  board_2005(t, p){ R0(board2005, voters[7], voters[8]); boardShot(board2005, p, [[voters[7], -2.2, 'angry'], [voters[8], 2.2, 'angry']]); return {chipOverride: '🇪🇺 ET EN FRANCE ?'}; },
  lisbon_stamp(t, p){ R0(lisbonBoard); boardShot(lisbonBoard, p); return p > .6 ? {stamp: 'VOTÉ AU PARLEMENT'} : {}; },
  shock_face(t, p){ R0(voters[7]); closeR(voters[7], t, p, 'shock'); return {bubble: 'ON AVAIT DIT NON !'}; },
  sig_board(t, p){ R0(sigBoard); boardShot(sigBoard, p); return {chipOverride: '✍️ LE RIP SUR ADP'}; },
  sad_face(t, p){ R0(me); closeR(me, t, p, 'scared'); return {bubble: 'IL EN MANQUAIT 3,6 MILLIONS'}; },
  rn_board(t, p){ R0(rnBoard); boardShot(rnBoard, p); return {chipOverride: '📜 PENDANT CE TEMPS…'}; },
  book_close(t, p){ R0(juristBook); juristBook.position.set(0, 3.4, 0); juristBook.rotation.set(0, Math.sin(t) * .1, 0); cam(V(0, 3.4, 3.4 - p * .3), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'ARTICLE 11 ?'}; },
  jurist_face(t, p){ R0(jurist); closeR(jurist, t, p, 'angry'); jurist.userData.armR.rotation.x = -2.6 + Math.sin(t * 6) * .2; return {bubble: 'PAS COMME ÇA !'}; },
  turnout_board(t, p){ R0(turnoutBoard); boardShot(turnoutBoard, p); return {chipOverride: '📉 UN MOIS PLUS TARD'}; },
  empty_booth(t, p){ R0(rBooth, rUrn); rBooth.rotation.y = 0; rBooth.position.set(-1.7, 0, -1); rUrn.position.set(1.8, 0, 0); cam(V(.3, 5.4, 16 - p), V(0, 2.6, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🦗 PERSONNE'}; },
  neighbor_vote(t, p){ R0(neighbor, rUrn, ...ballots); rUrn.position.set(1.4, 0, 0); place(neighbor, -.5, .6, .6, 'smug'); neighbor.userData.armR.rotation.x = -1.6 - Math.sin(t * 8) * .3; ballots.forEach((b, i) => { const k = ((t * 1.3 + i / 6) % 1); b.position.set(.2 + k * 1.2, 3.4 + Math.sin(k * Math.PI) * .6, .9); b.rotation.set(0, 0, k * 3); }); cam(V(.4, 4.2, 9.5 - p * .5), V(.5, 3.2, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ UN SEUL ÉLECTEUR'}; },
  result_board(t, p){ R0(resultBoard, neighbor); boardShot(resultBoard, p, [[neighbor, 2.4, 'smug']]); return {}; },
  me_flee4(t, p){ R0(me, rSuitcase, ricSign); ricSign.position.set(-3, 0, -2); place(me, 1 + p * 6, -1 - p * 4, Math.PI * .7, 'happy'); bWalk(me, t, 1.6); carryR(me); cam(V(-3, 4, 9), V(2, 2.4, -2), 42); sunFollow(V(0, 0, 0)); return {stamp: 'JE FUIS ENCORE'}; },
  run_face(t, p){ R0(me, rSuitcase); place(me, 0, 0, 0, 'happy'); bWalk(me, t, 1.8); carryR(me); cam(V(.5, 3.5, 5 - p * .3), V(0, 3.1, 0), 40); handheld(t, .03); sunFollow(V(0, 0, 0)); return {bubble: 'À LA PROCHAINE VILLE !'}; },
  question_r(t, p){ R0(me, neighbor, rUrn); rUrn.position.set(0, 0, 2.2); place(me, -2.1, 4, .4, 'side'); place(neighbor, 2.1, 4, -.4, 'smug'); cam(V(0, 4.4, 20 - p), V(0, 3.3, 3.2), 40); sunFollow(V(0, 0, 3)); return {bubble: 'PLUS DE RÉFÉRENDUMS ?'}; },
  ballot_close(t, p){ R0(rUrn, ballots[0]); rUrn.position.set(0, 0, 0); ballots[0].position.set(0, 4.2 - p * 1.1, .2); ballots[0].rotation.set(0, 0, Math.sin(t * 3) * .2); cam(V(.3, 5.2, 6.2 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ VOTE N°3 DE LA JOURNÉE'}; },
  voters_no(t, p){ R0(...voters.slice(0, 3)); voters.slice(0, 3).forEach((c, i) => { place(c, (i - 1) * 1.9, i === 1 ? 0 : -.6, (1 - i) * .25, 'angry'); c.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .2; }); cam(V(.3, 4, 9 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'NON !'}; },
  voters_puzzled(t, p){ R0(...voters.slice(3, 6)); voters.slice(3, 6).forEach((c, i) => { place(c, (i - 1) * 1.9, i === 1 ? 0 : -.6, (1 - i) * .25, ['side', 'shock', 'scared'][i]); c.userData.head.rotation.y = Math.sin(t * 2 + i) * .2; }); cam(V(.3, 4, 9 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'ON PEUT, OU PAS ?'}; },
  end_card(t, p){ R0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
