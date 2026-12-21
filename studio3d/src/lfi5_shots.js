// ===================== Partie 5 (vote obligatoire) : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const R0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function carryR(p){ p.updateMatrixWorld(true); rSuitcase.position.copy(p.userData.armR.localToWorld(V(0, -1.6, 0))); rSuitcase.rotation.copy(p.rotation); }
function closeR(p, t, pr, mood){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.4, 3.7, 4.9 - pr * .3), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
function boardShot(b, pr, extra = []){ b.position.set(0, 6.6, 0); b.rotation.set(0, 0, 0); extra.forEach(([c, x, mood]) => { place(c, x, 2.2, x < 0 ? .3 : -.3, mood); c.userData.armR.rotation.x = -2.6; }); cam(V(.3, 5.6, 17 - pr * .6), V(0, 5.4, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  // 1 — cinquième ville
  me_arrive5(t, p){ R0(me, rSuitcase, obSign); cloudsMove(t); obSign.position.set(3, 0, -4); place(me, -2 + p * 3, 2 - p * 2, Math.PI * .8, 'side'); bWalk(me, t, .8); carryR(me); cam(V(-4, 4, 9), V(1, 2.8, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧳 PARTIE 5 : JE FUIS ENCORE'}; },
  me_face5(t, p){ R0(me); closeR(me, t, p, 'shock'); return {bubble: 'OBLIGATOIRE ?!'}; },
  queue5(t, p){ const vs = voters.slice(0, 8); R0(rUrn, agentV, ...vs); rUrn.position.set(0, 0, -2); place(agentV, 2.4, -1.4, -.6, 'smug'); vs.forEach((c, i) => place(c, 0, 1 + i * 1.5 - p * 1.5, Math.PI, i % 3 ? 'neutral' : 'scared')); cam(V(7.5, 6.4, 15 - p), V(0, 2.4, 1.5), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ TOUT LE MONDE VOTE (SINON…)'}; },
  // 2 — Belgique
  belg_board(t, p){ R0(belgBoard, voters[0], voters[1]); boardShot(belgBoard, p, [[voters[0], -3.4, 'shock'], [voters[1], 3.4, 'scared']]); return {chipOverride: '🇧🇪 COMME EN BELGIQUE'}; },
  voter_face5(t, p){ R0(voters[2]); closeR(voters[2], t, p, 'scared'); return {bubble: '200 € ?!'}; },
  // 3 — Australie
  aus_board(t, p){ R0(ausBoard, voters[3], voters[4]); boardShot(ausBoard, p, [[voters[3], -3.4, 'happy'], [voters[4], 3.4, 'side']]); return {chipOverride: '🇦🇺 COMME EN AUSTRALIE'}; },
  happy_voters(t, p){ const vs = voters.slice(4, 9); R0(rUrn, ...vs); rUrn.position.set(0, 0, -1.5); vs.forEach((c, i) => { place(c, -4 + i * 2, 1.6, Math.PI + (i - 2) * .15, 'happy'); c.userData.armR.rotation.x = -2.4 - Math.sin(t * 6 + i) * .3; }); cam(V(0, 4.6, 12 - p), V(0, 2.8, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'ON VOTE TOUS !'}; },
  belg_voters(t, p){ const vs = voters.slice(0, 5); R0(rUrn, agentV, ...vs); rUrn.position.set(0, 0, -1.5); place(agentV, 3.2, -.5, -.6, 'smug'); agentV.userData.armR.rotation.x = -1.4; vs.forEach((c, i) => { place(c, -4 + i * 1.6, 2, (2 - i) * .15, 'scared'); }); cam(V(0, 5, 14 - p), V(0, 2.6, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'VOTEZ, OU PAYEZ !'}; },
  aus_face(t, p){ R0(voters[4]); closeR(voters[4], t, p, 'happy'); return {bubble: '91 % ? FACILE !'}; },
  neighbor_face5(t, p){ R0(neighbor); closeR(neighbor, t, p, 'smug'); return {bubble: 'ICI, ON VOTE SI ON VEUT'}; },
  // 4 — en France : les grands électeurs
  fr_board(t, p){ R0(frBoard); boardShot(frBoard, p); return {chipOverride: '🇫🇷 ET EN FRANCE ?'}; },
  jurist_face5(t, p){ R0(jurist); closeR(jurist, t, p, 'smug'); return {bubble: 'ARTICLE L318'}; },
  // 5 — j'oublie de voter
  me_sleep(t, p){ R0(me, rUrn); rUrn.position.set(4, 0, -6); place(me, 0, 0, 0, 'happy'); me.rotation.set(-Math.PI / 2, 0, 0); me.position.set(0, .5, 2); cam(V(.4, 5.4, .2), V(0, .6, -1.2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '😴 DIMANCHE MATIN…'}; },
  agent_ticket(t, p){ R0(agentV, me, fineTicket); place(agentV, 1.2, 0, -.6, 'smug'); agentV.userData.armR.rotation.x = -1.4; place(me, -1.3, .3, .6, 'shock'); fineTicket.position.set(0, 3, 1.4); fineTicket.rotation.set(0, Math.sin(t * 2) * .1, 0); cam(V(.2, 3.8, 8.6 - p * .5), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  ticket_close(t, p){ R0(fineTicket); fineTicket.position.set(0, 3, 0); fineTicket.rotation.set(0, 0, Math.sin(t * 3) * .04); cam(V(0, 3, 3.4 - p * .3), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'RÉCIDIVE'}; },
  me_poor(t, p){ R0(me); closeR(me, t, p, 'scared'); me.userData.armL.rotation.z = .9; me.userData.armR.rotation.z = -.9; return {bubble: 'MON PORTEFEUILLE !'}; },
  // 6 — la ville voisine supprime l'obligation
  fland_board(t, p){ R0(flandBoard, neighbor); boardShot(flandBoard, p, [[neighbor, 3.4, 'smug']]); return {chipOverride: '🇧🇪 COMME LA FLANDRE'}; },
  empty_urn(t, p){ R0(rUrn, neighbor); rUrn.position.set(0, 0, -1); place(neighbor, 2.6, 1, -.5, 'side'); cam(V(-1, 3.8, 9 - p), V(0, 2, -1), 42); sunFollow(V(0, 0, 0)); return {bubble: 'Y A QUELQU\'UN ?'}; },
  // 7 — la caisse, le péage, je fuis
  cash_box(t, p){ R0(cashBox, agentV); cashBox.position.set(0, 0, -1); place(agentV, 2.8, 0, -.5, 'happy'); agentV.userData.armR.rotation.x = -2.6; cashBox.userData.coins.forEach((c, i) => c.visible = i < 10 + p * 30); cam(V(.4, 4.2, 9.5 - p * .5), V(0, 2, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '💰 LA CAISSE DE LA MAIRIE'}; },
  toll_pay(t, p){ R0(toll, me, rSuitcase, agentV); toll.position.set(0, 0, -2); toll.userData.bar.rotation.z = p > .6 ? .9 : 0; place(me, -1.4, 0, Math.PI / 2, 'scared'); carryR(me); place(agentV, -4.6, 0, Math.PI / 2 - .4, 'smug'); cam(V(-2, 5, 15.5 - p), V(-1.6, 2.4, -2), 42); sunFollow(V(0, 0, -2)); return {stamp: 'JE FUIS ENCORE'}; },
  run_face5(t, p){ R0(me, rSuitcase); place(me, 0, 0, 0, 'happy'); bWalk(me, t, 1.8); carryR(me); cam(V(.5, 3.5, 5 - p * .3), V(0, 3.1, 0), 40); sunFollow(V(0, 0, 0)); return {bubble: 'À LA PROCHAINE VILLE !'}; },
  // 8 — question
  question_ob(t, p){ R0(me, neighbor, agentV, rUrn); rUrn.position.set(0, 0, 2); place(me, -2.4, 4, .4, 'side'); place(agentV, 0, 4.6, 0, 'smug'); place(neighbor, 2.4, 4, -.4, 'smug'); cam(V(0, 4.4, 20 - p), V(0, 3.3, 3.2), 40); sunFollow(V(0, 0, 3)); return {bubble: 'POUR OU CONTRE ?'}; },
  end_card(t, p){ R0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
