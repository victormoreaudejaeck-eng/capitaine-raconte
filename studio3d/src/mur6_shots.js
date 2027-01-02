// ===================== La ville coupée en deux, partie 6 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; wall.position.set(0, 0, 0); wall.rotation.y = 0; wallH(6.2); };
const Z = 600;
const OF = (...x) => { townLook(); only(office6, chair6, ...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.3; sunFollow(V(0, 0, Z)); chair6.position.set(0, 0, Z - .6); chair6.rotation.set(0, 0, 0); chair6.userData.seat.rotation.set(0, 0, 0); chair6.userData.seat.position.y = 1.05; chair6.userData.back.rotation.set(0, 0, 0); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const brdS = (b, p, who, mood) => { M0(b, ...(who ? [who] : [])); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); if (who){ place(who, 2.6, 2.6, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.4, 12.4 - p * .5), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; };
const cl6 = (p, t, pr, mood, dx = .4) => { place(p, 3, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(3 + dx, 3.85, 10.3 - pr * .3), V(3, 3.4, 4), 40); sunFollow(V(3, 0, 4)); };
const SHOTS = {
  // 1 — la proposition
  mayorN_arrive(t, p){ M0(mayorN, mayorL, mayorR); cloudsMove(t); place(mayorN, 0, 6 - p * 2, Math.PI, 'happy'); bWalk(mayorN, t, .6); place(mayorL, -3, 3, .6, 'side'); place(mayorR, 3, 3, -.6, 'side'); cam(V(-6, 5, 14 - p), V(0, 3, 3), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🤝 PARTIE 6 : LA GRANDE COALITION'}; },
  mayorN_face6(t, p){ M0(mayorN); cl6(mayorN, t, p, 'happy'); mayorN.userData.armR.rotation.x = -2.6; return {bubble: 'UN BUREAU POUR DEUX !'}; },
  mayorR_face6b(t, p){ M0(mayorR); cl6(mayorR, t, p, 'shock', -.4); return {bubble: 'UNE SEULE ?!'}; },
  office_wide6(t, p){ OF(mayorL, mayorR); place(mayorL, -2.2, Z + 1.2, .6, 'shock'); place(mayorR, 2.2, Z + 1.2, -.6, 'shock'); cam(V(.3, 5.2, Z + 13 - p * .6), V(0, 2.6, Z - .4), 42); return {chipOverride: '🪑 UNE SEULE CHAISE'}; },
  chair_close6(t, p){ OF(); cam(V(1.2, 2.8, Z + 4.6 - p * .3), V(0, 1.5, Z - .8), 40); return {}; },
  // 2 — vrai : l'Allemagne, 171 jours
  de2018_board(t, p){ return Object.assign(brdS(de2018, p, mayorN, 'smug'), {chipOverride: '🇩🇪 ÇA S\'EST VRAIMENT PASSÉ'}); },
  contract_close(t, p){ OF(contract6); contract6.position.set(0, 1.7, Z - 2.4); cam(V(.5, 4, Z + 1.2 - p * .3), V(0, 2, Z - 2.4), 40); return {chipOverride: '📜 300 PAGES'}; },
  planning_close(t, p){ OF(planning6); planning6.position.set(0, 4, Z - 4.9); cam(V(0, 4, Z + 3.2 - p * .3), V(0, 4, Z - 4.9), 40); return {}; },
  mayorL_face6(t, p){ M0(mayorL); cl6(mayorL, t, p, 'angry'); return {bubble: 'DEUX HEURES ?! C\'EST TOUT ?'}; },
  // 3 — vrai : Merz 2025
  merz_board(t, p){ return Object.assign(brdS(merz25, p, mayorR, 'shock'), {chipOverride: '✅ C\'EST VRAI'}); },
  vote_fail6(t, p){ const cs = citizens.slice(0, 5); M0(voteBoard6, ...cs); voteBoard6.position.set(0, 0, 0); voteBoard6.rotation.set(0, 0, 0); cs.forEach((c, i) => { place(c, -3.4 + i * 1.7, 4.2, Math.PI, 'shock'); }); cam(V(.4, 8, 14 - p * .5), V(0, 4, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ LE CONSEIL VOTE…'}; },
  mayorR_face6(t, p){ M0(mayorR); cl6(mayorR, t, p, 'shock', -.4); return {bubble: 'RATÉ ?!'}; },
  vote_ok6(t, p){ const cs = citizens.slice(0, 5); M0(...cs); cs.forEach((c, i) => { place(c, -3.4 + i * 1.7, 3.4, (2 - i) * .15, 'happy'); c.userData.armR.rotation.x = -2.8; }); cam(V(.4, 4.2, 12 - p * .5), V(0, 3.2, 3.4), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '✋ 2e TOUR : ADOPTÉ'}; },
  // 4 — vrai : le socle commun
  socle_board(t, p){ return Object.assign(brdS(socle24, p, citizens[3], 'side'), {chipOverride: '🇫🇷 ET EN FRANCE'}); },
  citizen_face6(t, p){ M0(citizens[3]); cl6(citizens[3], t, p, 'side', -.4); return {bubble: 'JUSTE POUR NE PAS SE RENVERSER'}; },
  // 5 — la chaise
  chair_fight(t, p){ OF(mayorL, mayorR); const k = Math.sin(t * 5) * .4; place(mayorL, -1 + k, Z + .2, .9, 'angry'); place(mayorR, 1 + k, Z + .2, -.9, 'angry'); mayorL.userData.armR.rotation.x = -1.6; mayorR.userData.armR.rotation.x = -1.6; chair6.position.x = k; cam(V(.3, 4, Z + 8 - p * .6), V(0, 2.4, Z - .4), 42); return {chipOverride: '⏰ 12 H 05 : À QUI LE TOUR ?'}; },
  half_sit(t, p){ OF(mayorL, mayorR); place(mayorL, -.55, Z - .5, 0, 'scared'); place(mayorR, .55, Z - .5, 0, 'scared'); mayorL.position.y = mayorR.position.y = .4; cam(V(.3, 3.6, Z + 6.5 - p * .4), V(0, 2.6, Z - .6), 42); return {chipOverride: '🍑 UNE DEMI-CHAISE CHACUN'}; },
  chair_break(t, p){ OF(mayorL, mayorR); const k = Math.min(1, p * 2.5); chair6.userData.seat.rotation.z = k * .5; chair6.userData.back.rotation.z = -k * .6; place(mayorL, -.9, Z - .3, .3, 'shock'); place(mayorR, .9, Z - .3, -.3, 'shock'); mayorL.position.y = mayorR.position.y = .4 - k * .4; cam(V(.3, 3.4, Z + 6.5 - p * .4), V(0, 2.2, Z - .6), 42); return {stamp: 'CRAC'}; },
  // 6 — la chute
  chair_pieces(t, p){ OF(); chair6.userData.seat.rotation.z = .5; chair6.userData.back.rotation.z = -.6; chair6.userData.seat.position.y = .3; cam(V(.8, 1.8, Z + 2.6 - p * .2), V(0, .6, Z - .6), 40); return {}; },
  mayorN_sits(t, p){ OF(mayorN, mayorL, mayorR); place(mayorN, 0, Z - .6, 0, 'happy'); mayorN.position.y = .45; place(mayorL, -2.6, Z + 1.2, .6, 'shock'); place(mayorR, 2.6, Z + 1.2, -.6, 'shock'); cam(V(.3, 4, Z + 9 - p * .6), V(0, 2.6, Z - .2), 42); return {chipOverride: '🪑 ET LUI, IL A APPORTÉ SA CHAISE'}; },
  mayorN_face6b(t, p){ M0(mayorN); cl6(mayorN, t, p, 'happy', -.4); return {bubble: 'ON COMMENCE ?'}; },
  mayors_shock6(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'shock'); place(mayorR, 1.1, 4, -.35, 'shock'); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« HEIN ?! »'}; },
  // 7 — question
  q6(t, p){ return Object.assign(brdS(q6Board, p, me, 'side'), {chipOverride: '🗳️ À TOI DE DIRE'}); },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
