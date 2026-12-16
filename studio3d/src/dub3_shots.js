// ===================== Dubaï 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const E0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; mayorPhone.visible = mayorGlasses.visible = false; d2Baton.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function selfie(p){ p.userData.armR.rotation.x = -1.9; p.userData.armR.rotation.z = .2; }
function boardShot(k, t, p, who, mood){ E0(d2Board, ...(who ? [who] : [])); d2Set(k); d2Board.position.set(0, 0, 0); d2Board.rotation.y = 0; if (who){ place(who, 2.1, 3.4, -.4, mood); who.userData.armR.rotation.x = -2.2; } cam(V(.4, 4.6, 14.5 - p * .8), V(0, 4.7, 0), 40); sunFollow(V(0, 0, 0)); }
function face(who, t, p, mood, dx = .3){ place(who, 0, 0, 0, mood); who.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, 3.55, 5.0 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); }
const crew = () => [baker, nurse, binman];
function councilSet(moods = ['happy', 'happy', 'happy']){ d3Council.position.set(0, 0, 0); d3Council.rotation.y = 0; crew().forEach((c, i) => place(c, -1.9 + i * 1.9, -1.4, 0, moods[i])); }
const SHOTS = {
  // 1 — le retour
  town_d3(t, p){ const cs = citizens.slice(0, 6); E0(...cs, ...cars); cloudsMove(t); cs.forEach((c, i) => { place(c, (i % 2 ? 6.4 : -6.4), -24 + ((i * 8 + t * 2.4) % 40), i % 2 ? Math.PI : 0, 'happy'); bWalk(c, t + i, .9); });
    cars.forEach((c, i) => { c.position.set(i % 2 ? 2.4 : -2.4, 0, -60 + ((t * 8 + i * 30) % 120)); c.rotation.y = i % 2 ? Math.PI : 0; }); cam(V(lerp(26, 16, p), lerp(28, 16, p), 40), V(0, 2, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌴 VILLE DE DUBAÏ · PARTIE 3'}; },
  jet_back(t, p){ E0(jet); cloudsMove(t); jet.position.set(40 - p * 50, 16 - p * 9, -30); jet.rotation.set(0, -Math.PI / 2, .04); cam(V(-4, 5, 22), V(jet.position.x * .6, jet.position.y * .8, -30), 46); sunFollow(V(0, 0, -20)); return {chipOverride: '✈️ RETOUR DE DUBAÏ'}; },
  mayor_back(t, p){ E0(mayor, suitcases[0]); place(mayor, 0, 6 - p * 4, 0, 'smug'); bWalk(mayor, t, .7); mayorGlasses.visible = true; mayor.userData.armR.rotation.x = 0; suitcases[0].position.set(.95, .6, mayor.position.z + .1); cam(V(1.4, 3.8, 16 - p * 3), V(0, 3, 2), 40); sunFollow(V(0, 0, 3)); return {chipOverride: '🗳️ C\'EST BIENTÔT LES ÉLECTIONS'}; },
  mayor_face3(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'smug'); return {bubble: 'JE SUIS DE RETOUR 😎'}; },
  // 2 — le conseil des métiers
  council_wide(t, p){ E0(d3Council, ...crew()); councilSet(); crew().forEach((c, i) => { c.userData.head.rotation.y = Math.sin(t * 2 + i) * .15; }); cam(V(.3, 4.4, 12.5 - p * .8), V(0, 4.0, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖🩺🚦 LA VILLE SE GÈRE TOUTE SEULE'}; },
  mayor_shock(t, p){ E0(mayor, suitcases[0], d3Council, ...crew()); councilSet(); place(mayor, 3.4, 5.5, -.5, 'shock'); mayorGlasses.visible = true; suitcases[0].position.set(4.4, .6, 5.6); cam(V(1.2, 4.6, 17 - p * .6), V(1.4, 3.8, 2), 40); sunFollow(V(0, 0, 3)); return {stamp: 'PLACE PRISE'}; },
  baker_face3(t, p){ E0(baker, bakery); bakery.position.set(0, 0, -10); bakery.rotation.y = 0; face(baker, t, p, 'happy'); return {bubble: 'ON S\'EST ORGANISÉS 🥖'}; },
  // 3 — la loi de 2002
  law02_board(t, p){ boardShot('LOI02', t, p, citizens[3], 'happy'); return {chipOverride: '⚖️ LOI DÉMOCRATIE DE PROXIMITÉ'}; },
  nurse_face3(t, p){ E0(nurse); face(nurse, t, p, 'smug', -.3); return {bubble: 'C\'EST MÊME DANS LA LOI'}; },
  // 4 — le budget participatif
  bp_board(t, p){ boardShot('BP', t, p, baker, 'happy'); return {chipOverride: '💶 BUDGET PARTICIPATIF'}; },
  citizens_vote(t, p){ const cs = citizens.slice(6, 10); E0(d3Urn, ...cs); d3Urn.position.set(0, 0, 0); d3Urn.rotation.y = 0; cs.forEach((c, i) => { place(c, 2.0 + i * 1.9 - p * .6, .4, -Math.PI / 2, 'happy'); if (i) bWalk(c, t + i, .4); }); cs[0].userData.armR.rotation.x = -1.3 - Math.sin(t * 4) * .2; cam(V(-3.6, 4.8, 12.5 - p * .6), V(2.6, 3.0, 0), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🗳️ LES HABITANTS VOTENT LES PROJETS'}; },
  voter_face(t, p){ E0(citizens[7]); face(citizens[7], t, p, 'happy'); return {bubble: 'UN PARC ICI ? JE VOTE !'}; },
  // 5 — la campagne du maire
  poster_mayor(t, p){ E0(d3Poster, mayor); d3Poster.position.set(-.9, 4.4, 0); place(mayor, 2.2, 2.6, -.3, 'smug'); mayorGlasses.visible = mayorPhone.visible = true; selfie(mayor); cam(V(.4, 4.4, 13 - p * .8), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📸 CAMPAGNE AVEC FILTRE'}; },
  live_phone(t, p){ E0(bigPhone); bigPhone.position.set(0, 4, 0); bigPhone.rotation.set(0, 0, Math.sin(t) * .02); const m = bigPhone.userData.s.material; m.map = D3_LIVE; m.needsUpdate = true; cam(V(0, 4, 8.6 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  mayor_sad3(t, p){ E0(mayor); mayorGlasses.visible = mayorPhone.visible = true; face(mayor, t, p, 'scared', -.3); selfie(mayor); return {bubble: '3 SPECTATEURS ?!'}; },
  // 6 — l'abstention
  abst_board(t, p){ boardShot('ABST', t, p, mayor, 'shock'); mayorGlasses.visible = true; return {chipOverride: '📉 MUNICIPALES 2026'}; },
  empty_booths(t, p){ E0(d3Booths, d3BureauSign, d3Urn); d3Booths.position.set(0, 0, -3); d3BureauSign.position.set(0, 6.6, -4.4); d3Urn.position.set(0, 0, 3.2); d3Urn.rotation.y = 0; cam(V(.6 + p * .8, 5, 15 - p), V(0, 3.4, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🦗 BUREAU DE VOTE… VIDE'}; },
  citizen_shrug(t, p){ E0(citizens[5]); face(citizens[5], t, p, 'side'); const u = citizens[5].userData; u.armL.rotation.z = .9 + Math.sin(t * 3) * .1; u.armR.rotation.z = -.9 - Math.sin(t * 3) * .1; return {bubble: 'VOTER ? BOF… 🤷'}; },
  // 7 — le deal
  mayor_deal(t, p){ E0(mayor, d3Council, ...crew()); councilSet(['side', 'side', 'side']); place(mayor, -.6, 3.6, Math.PI - .2, 'smug'); mayorGlasses.visible = true; mayor.userData.armR.rotation.x = -1.4; cam(V(-6.5, 4.6, 9.5 - p * .6), V(0, 3.4, 1), 40); sunFollow(V(0, 0, 1)); return {bubble: 'JE RESTE MAIRE, VOUS BOSSEZ'}; },
  council_no(t, p){ E0(d3Council, ...crew()); councilSet(['smug', 'smug', 'smug']); crew().forEach((c, i) => { c.userData.head.rotation.y = Math.sin(t * 9 + i) * .35; }); cam(V(.3, 4.0, 8.4 - p * .5), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'NON MERCI'}; },
  binman_face3(t, p){ E0(binman); face(binman, t, p, 'smug'); return {bubble: 'ET TOI, TU FAIS QUOI ?'}; },
  // 8 — la nouvelle formation
  mayor_think(t, p){ E0(mayor); mayorGlasses.visible = true; face(mayor, t, p, 'side', -.3); mayor.userData.armR.rotation.x = -2.4; mayor.userData.armR.rotation.z = .5; mayor.userData.head.rotation.z = Math.sin(t * 2) * .08; return {bubble: '🤔 …'}; },
  course3_board(t, p){ boardShot('COURS3', t, p, mayor, 'smug'); mayorGlasses.visible = mayorPhone.visible = true; selfie(mayor); return {chipOverride: '😎 LIEN EN BIO'}; },
  // 9 — question
  question_d3(t, p){ E0(mayor, d3Council, ...crew()); councilSet(['side', 'happy', 'side']); place(mayor, 2.4, 3.6, -.5, 'smug'); mayorGlasses.visible = mayorPhone.visible = true; selfie(mayor); cam(V(.6, 4.4, 15 - p), V(.4, 4.0, 1), 42); sunFollow(V(0, 0, 1)); return {bubble: 'ILS GÈRENT… OU C\'EST LE CHAOS ?'}; },
  end_card(t, p){ E0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
