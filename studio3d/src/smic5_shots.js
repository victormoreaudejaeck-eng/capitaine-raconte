// ===================== SMIC partie 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const S0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; setScreen('q'); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const faceC = (p, dx, dz, dy = .4, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const bShot = (b, p, who, mood) => { S0(b, ...(who ? [who] : [])); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); if (who){ place(who, 2.6, 2.6, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 3.6, 13.6 - p * .5), V(0, 3.0, 0), 40); sunFollow(V(0, 0, 0)); return {}; };
const fc = (who, t, p, mood, dx = .5) => { S0(who); place(who, 0, 4, .1, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; faceC(who, dx, 8.2 - p * .5, .3); };
const SHOTS = {
  // 1 — l'arrêté
  mayor_sign(t, p){ S0(mayorS, desk5, stamp5); desk5.position.set(0, 0, 0); place(mayorS, 0, -1.4, 0, 'smug'); stamp5.position.set(.6, 1.79 + Math.abs(Math.sin(t * 4)) * .6, .2); mayorS.userData.armR.rotation.x = -1.2; cam(V(.4, 4.2, 7.5 - p * .5), V(0, 2.8, -.4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🖋️ PARTIE 5 : LA SANCTION'}; },
  arrete_board(t, p){ bShot(arreteBoard, p, mayorS, 'smug'); cloudsMove(t); return {chipOverride: '📜 ARRÊTÉ MUNICIPAL'}; },
  folk_cheer5(t, p){ const cs = citizens.slice(3, 8); S0(...cs); cs.forEach((c, i) => { place(c, -3.4 + i * 1.7, 3 + (i % 2) * .5, (2 - i) * .15, 'happy'); c.userData.armL.rotation.x = c.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .2; }); cam(V(.3, 4.3, 13 - p * .6), V(0, 3.1, 3), 42); sunFollow(V(0, 0, 3)); return {}; },
  gerard_cheer(t, p){ fc(gerard, t, p, 'happy'); gerard.userData.armL.rotation.x = gerard.userData.armR.rotation.x = -2.8 + Math.sin(t * 8) * .2; return {bubble: 'ENFIN !'}; },
  // 2 — la loi de 2022
  law2022(t, p){ bShot(law2022Board, p, boss4, 'scared'); return {chipOverride: '⚖️ CE QUE DIT VRAIMENT LA LOI'}; },
  gerard_face5(t, p){ fc(gerard, t, p, 'smug', -.5); return {bubble: '45 JOURS, PAS UN DE PLUS'}; },
  boss_scared5(t, p){ fc(boss4, t, p, 'scared', -.5); return {bubble: 'FUSIONNÉS ?!'}; },
  // 3 — l'agent municipal
  agent_hand(t, p){ const cs = citizens.slice(0, 3); S0(agentM, mayorS, ...cs); place(mayorS, -1.6, -1.6, .3, 'smug'); place(agentM, .6, 2.4, -.2, 'neutral'); agentM.userData.armR.rotation.x = -2.9; cs.forEach((c, i) => place(c, [-3.2, 2.8, 4.2][i], [3.6, 3.2, 4.4][i], [Math.PI * .75, -Math.PI * .75, -Math.PI * .8][i], 'neutral')); cam(V(.4, 4.6, 14 - p * .6), V(0, 3, 1), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🙋 UN AGENT MUNICIPAL LÈVE LA MAIN'}; },
  agent_face5(t, p){ fc(agentM, t, p, 'side'); agentM.userData.armR.rotation.x = -2.9; return {bubble: 'ET À LA MAIRIE ?'}; },
  citizens_turn(t, p){ const cs = citizens.slice(0, 4); S0(mayorS, ...cs); place(mayorS, 0, -1, 0, 'shock'); cs.forEach((c, i) => place(c, [-3.6, -2.2, 2.2, 3.6][i], [2.4, 3.2, 3.2, 2.4][i], [Math.PI * .7, Math.PI * .85, -Math.PI * .85, -Math.PI * .7][i], 'side')); cam(V(.4, 4.8, 12 - p * .6), V(0, 3.2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👀 TOUT LE MONDE SE RETOURNE'}; },
  mayor_shock5(t, p){ fc(mayorS, t, p, 'shock', -.5); return {bubble: '… PARDON ?'}; },
  // 4 — la fonction publique
  fp_board(t, p){ bShot(fpBoard, p, agentM, 'scared'); return {chipOverride: '🏛️ ET C\'EST VRAI'}; },
  fp_close(t, p){ fc(agentM, t, p, 'scared'); return {chipOverride: '📏 PREMIER ÉCHELON… SOUS LE SMIC', bubble: 'MOI, JE SUIS EN DESSOUS'}; },
  // 5 — l'indemnité et le point
  diff_board(t, p){ bShot(diffBoard, p, mayorS, 'side'); return {chipOverride: '🩹 LA RUSTINE'}; },
  mayor_wince(t, p){ fc(mayorS, t, p, 'side'); return {bubble: 'UNE RUSTINE, ÇA TIENT'}; },
  point_board(t, p){ bShot(pointBoard, p, agentM, 'scared'); return {chipOverride: '🧊 ET PENDANT CE TEMPS'}; },
  agent_sad5(t, p){ fc(agentM, t, p, 'scared', -.5); return {bubble: 'GELÉ COMME MOI'}; },
  gerard_point(t, p){ fc(gerard, t, p, 'smug'); gerard.userData.armR.rotation.x = -1.6; return {bubble: 'ON SANCTIONNE QUI, ALORS ?'}; },
  // 6 — la chute
  mayor_mirror(t, p){ S0(mayorS, mirrorM); mirrorM.position.set(0, 0, -1); place(mayorS, .2, 2.4, Math.PI - .15, 'shock'); cam(V(3.4, 3.9, .4 - p * .3), V(0, 3.2, 2.2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🪞 IL DOIT SE SANCTIONNER LUI-MÊME'}; },
  self_nego(t, p){ S0(nego, mayorS); nego.position.set(0, 0, 0); nego.rotation.set(0, 0, 0); place(mayorS, -1.8, .3, Math.PI / 2 - .4, 'smug'); cam(V(1.6, 4.6, 9 - p * .5), V(-.6, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🤝 NÉGOCIATION… AVEC LUI-MÊME'}; },
  cal5(t, p){ S0(nego); nego.position.set(0, 0, 0); nego.rotation.set(0, 0, 0); cam(V(.2, 4.2, 2.6 - p * .3), V(0, 1.85, .1), 40); sunFollow(V(0, 0, 0)); return {chipOverride: p < .5 ? '📅 RÉUNION N° 1' : '📅 ON FIXE LA N° 2'}; },
  gerard_laugh(t, p){ fc(gerard, t, p, 'happy', -.5); return {bubble: 'BON COURAGE, MONSIEUR LE MAIRE'}; },
  boss_relief(t, p){ fc(boss4, t, p, 'smug'); return {bubble: 'ET NOUS, ON ATTEND MARDI'}; },
  mayor_smile5(t, p){ fc(mayorS, t, p, 'happy'); return {bubble: 'PROCHAINE RÉUNION : MARDI'}; },
  // 7 — question
  q5(t, p){ bShot(q5Board, p, agentM, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ S0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
