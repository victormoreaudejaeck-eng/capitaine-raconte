// ===================== RETAILLEAU PARTIE 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const F0 = (...x) => { freezeLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; snow.visible = false; feathers.visible = false; r3Crown.visible = false; r3Spot.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position, s = p.scale.y; cam(V(h.x + dx, 3.4 * s + dy + h.y, h.z + dz), V(h.x, 3.3 * s + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const atB = (b, x, z, ry = 0) => { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); };
const shiver = (p, t, a = .03) => { p.position.x += Math.sin(t * 40) * a; };
const brd = (b, p, x = .3) => { F0(b); atB(b, 0, 0); cam(V(x, 4.4, 12 - p * .6), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); };
const atTable = (moods = ['neutral', 'neutral', 'neutral']) => { atB(r3Table, 0, 0); [[attal, -3.6], [retail, -1.2], [lisnard, 1.2]].forEach(([q, x], i) => place(q, x, -2.0, 0, moods[i])); showSleeves(retail, false); };
const SHOTS = {
  // 1 — le regel
  town_freeze(t, p){ F0(...citizens.slice(0, 8), ...cars); snowAt(V(0, 0, -6), t); cloudsMove(t); noSl(...citizens.slice(0, 8)); citizens.slice(0, 8).forEach((q, i) => { place(q, (i % 2 ? 7.4 : -7.4), -30 + ((i * 7 + t * 1.2) % 50), i % 2 ? Math.PI : 0, 'scared'); bWalk(q, t + i, .6); shiver(q, t + i); });
    cars.forEach((q, i) => { q.position.set(i % 2 ? 2.4 : -2.4, 0, -60 + ((t * 3 + i * 30) % 120)); q.rotation.y = i % 2 ? Math.PI : 0; }); cam(V(lerp(28, 18, p), lerp(34, 22, p), 44), V(0, 2, -8), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥶 PARTIE 3 : ÇA REGÈLE'}; },
  shiver_face(t, p){ F0(citizens[1]); snowAt(V(0, 0, 4), t); noSl(citizens[1]); place(citizens[1], 0, 4, 0, 'scared'); shiver(citizens[1], t, .05); citizens[1].userData.armL.rotation.set(-1.2, 0, .9); citizens[1].userData.armR.rotation.set(-1.2, 0, -.9); faceC(citizens[1], .4, 6.2 - p * .5); return {bubble: '« Rendez-nous la doudoune ! »'}; },
  thermo3(t, p){ brd(r3Thermo, p); snowAt(V(0, 0, 4), t); return {}; },
  // 2 — la primaire proposée
  retail_idea(t, p){ F0(retail); snowAt(V(0, 0, 4), t); showSleeves(retail, false); place(retail, 0, 4, 0, 'happy'); retail.userData.armR.rotation.x = -2.9 + Math.sin(t * 6) * .1; faceC(retail, .5, 6.2 - p * .5); return {bubble: '« Recousons la droite ! »'}; },
  dates_board(t, p){ brd(r3Dates, p, -.3); return {chipOverride: 'ÇA, C\'EST VRAI'}; },
  retail_hope(t, p){ F0(retail); showSleeves(retail, false); place(retail, 0, 4, -.2, 'smug'); retail.userData.armL.rotation.set(-1.4, 0, .4); retail.userData.armR.rotation.set(-1.4, 0, -.4); faceC(retail, -.6, 6.4 - p * .6, .3); return {bubble: '« Deux tours, cet hiver. »'}; },
  // 3 — la table et la chaise vide
  table_wide(t, p){ F0(r3Table, attal, retail, lisnard); atTable(['happy', 'smug', 'happy']); r3Spot.visible = p > .4; cam(V(.4, 6.2, 19 - p), V(0, 3.6, -1.6), 46); sunFollow(V(0, 0, 0)); return {chipOverride: 'RÉUNION DU 17 NOVEMBRE'}; },
  empty_chair(t, p){ F0(r3Table, lisnard); atTable(); place(lisnard, 1.2, -2.0, .4, 'neutral'); r3Spot.visible = true; cam(V(3.3, 5.6, 4.4 - p * .5), V(3.6, 1.7, -2.0), 40); sunFollow(V(3.6, 0, -2)); return {chipOverride: 'LA CHAISE D\'ÉDOUARD PHILIPPE', stamp: 'VIDE'}; },
  attal_glance(t, p){ F0(attal); place(attal, 0, 4, -.5 + Math.sin(t * 2) * .1, 'side'); faceC(attal, .6, 6.2 - p * .5); return {bubble: '« Il vient pas ? »'}; },
  lisnard_glance(t, p){ F0(lisnard); place(lisnard, 0, 4, .5, 'neutral'); lisnard.userData.armR.rotation.x = -1.8; faceC(lisnard, -.5, 6.2 - p * .5); return {bubble: '« On garde sa place… au cas où. »'}; },
  // 4 — deux euros
  price_board(t, p){ brd(r3Price, p); return {}; },
  coin_face(t, p){ F0(citizens[4], r3Coin); noSl(citizens[4]); place(citizens[4], 0, 4, 0, 'shock'); citizens[4].userData.armR.rotation.x = -1.7; r3Coin.position.set(.7, 3.4, 5.1); r3Coin.rotation.set(0, Math.sin(t * 3) * .4, 0); faceC(citizens[4], .2, 6.4 - p * .5, .1); return {bubble: '« Deux euros ?! »'}; },
  bonnet_tag(t, p){ F0(r3Bonnet); snowAt(V(0, 0, 0), t); r3Bonnet.position.set(0, 2.4, 0); r3Bonnet.rotation.y = Math.sin(t) * .25; cam(V(.9, 3.6, 7.0 - p * .5), V(.6, 2.4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: 'MÊME PAS LE PRIX D\'UN BONNET'}; },
  // 5 — on frappe à la porte
  door_knock(t, p){ F0(r3Door); atB(r3Door, 0, 0); const pv = r3Door.userData.pivot; pv.rotation.y = 0; pv.position.x = -1.1 + (Math.sin(t * 30) > .6 ? .03 : 0); cam(V(.4, 3.2, 8 - p * .6), V(0, 2.6, 0), 42 * punch(p, .05)); sunFollow(V(0, 0, 0)); return {bubble: '« TOC TOC TOC ! »'}; },
  lisnard_open(t, p){ F0(r3Door, lisnard); atB(r3Door, 0, 0); const pv = r3Door.userData.pivot; pv.rotation.y = -p * 1.1; place(lisnard, 1.6, 1.6, -.5, 'happy'); lisnard.userData.armL.rotation.x = -1.5; lisnard.userData.armR.rotation.x = -2.7; cam(V(2.4, 3.8, 9.5 - p * .6), V(.8, 3, .6), 42); sunFollow(V(0, 0, 0)); return {bubble: '« On ouvre ? »', chipOverride: 'DAVID LISNARD'}; },
  attal_no(t, p){ F0(attal); place(attal, 0, 4, 0, 'angry'); attal.userData.armL.rotation.x = attal.userData.armR.rotation.x = -1.6; faceC(attal, .5, 6.2 - p * .5, .3, 38 * punch(p)); return {stamp: 'NON', chipOverride: 'GABRIEL ATTAL'}; },
  retail_no(t, p){ F0(retail); showSleeves(retail, false); place(retail, 0, 4, 0, 'angry'); retail.userData.armR.rotation.set(-1.6, 0, -.3); retail.userData.armR.rotation.y = Math.sin(t * 12) * .3; faceC(retail, -.5, 6.2 - p * .5); return {stamp: 'NON', chipOverride: 'BRUNO RETAILLEAU'}; },
  zem_board(t, p){ brd(r3Zem, p, -.3); return {chipOverride: 'C\'EST LEUR VRAI DÉSACCORD'}; },
  // 6 — le dîner chez Larcher
  dinner_wide(t, p){ F0(r3Dinner, larcher, attal, retail, lisnard, philippe); atB(r3Dinner, 0, 0); [[attal, -4], [retail, -2], [larcher, 0], [lisnard, 2], [philippe, 4]].forEach(([q, x]) => place(q, x, -2.0, 0, q === larcher ? 'happy' : (q === philippe ? 'smug' : 'neutral'))); showSleeves(retail, false); larcher.userData.armL.rotation.x = larcher.userData.armR.rotation.x = -2.6;
    cam(V(.4, 6.4, 20 - p), V(0, 3.6, -1.6), 46); sunFollow(V(0, 0, 0)); return {chipOverride: 'FIN NOVEMBRE'}; },
  larcher_face(t, p){ F0(larcher); place(larcher, 0, 4, 0, 'happy'); larcher.userData.armR.rotation.x = -2.2 + Math.sin(t * 5) * .2; faceC(larcher, .5, 7 - p * .5, .4); return {bubble: '« Un candidat unique ! »', chipOverride: 'GÉRARD LARCHER'}; },
  philippe_eat(t, p){ F0(philippe, r3Dinner); atB(r3Dinner, -4, 2.2); place(philippe, 0, 0, 0, 'smug'); philippe.userData.armR.rotation.x = -1.2 + Math.sin(t * 8) * .3; r3Dinner.userData.food[4].scale.setScalar(Math.max(.05, 1 - p)); faceC(philippe, .5, 7 - p * .5, .3); return {bubble: '« Toujours non. »'}; },
  dinner_end(t, p){ F0(r3Dinner, larcher, attal, retail, lisnard); atB(r3Dinner, 0, 0); [[attal, -4], [retail, -2], [larcher, 0], [lisnard, 2]].forEach(([q, x]) => place(q, x, -2.0, 0, 'scared')); showSleeves(retail, false); r3Dinner.userData.food.forEach(f => f.scale.setScalar(.05));
    cam(V(-.4, 5.6, 15 - p), V(0, 3.2, -1.6), 44 * punch(p)); sunFollow(V(0, 0, 0)); return {stamp: 'RIEN', chipOverride: 'ET PHILIPPE EST REPARTI'}; },
  // 7 — les sondages
  poll3_board(t, p){ brd(r3Poll, p, -.3); return {}; },
  retail_sad3(t, p){ F0(retail); snowAt(V(0, 0, 4), t); showSleeves(retail, false); place(retail, 0, 4, -.15, 'scared'); shiver(retail, t, .03); faceC(retail, .5, 6.2 - p * .5); return {bubble: '« Quatre pour cent… »'}; },
  chair_glow(t, p){ F0(r3Table); atB(r3Table, 0, 0); r3Spot.visible = true; r3Crown.visible = true; r3Crown.rotation.y = t; cam(V(3.2, 5.4, 4.0 - p * .4), V(3.6, 1.8, -2.0), 40 * punch(p, .05)); sunFollow(V(3.6, 0, -2)); return {stamp: '×2', chipOverride: 'CELUI QUI N\'EST PAS LÀ'}; },
  // 8 — le RN bien au chaud
  rn_house(t, p){ F0(r3RN, ...citizens.slice(5, 9)); snowAt(V(0, 0, 4), t); atB(r3RN, 0, 0); r3SmokeAnim(t); noSl(...citizens.slice(5, 9)); citizens.slice(5, 9).forEach((q, i) => { place(q, [-6.5, -4.4, 4.4, 6.5][i], 6.5, Math.PI, 'scared'); shiver(q, t + i); });
    cam(V(lerp(-3, 2, p), 6.4, 21), V(0, 3.6, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🔥 PENDANT CE TEMPS, AU CHAUD'}; },
  chair_tug(t, p){ F0(retail, attal, r3Chair2); snowAt(V(0, 0, 4), t); showSleeves(retail, false); r3Chair2.position.set(0, Math.abs(Math.sin(t * 9)) * .2, 4); r3Chair2.rotation.set(0, Math.sin(t * 9) * .3, 0); place(retail, -2.4, 4, Math.PI / 2 - .4, 'angry'); place(attal, 2.4, 4, -Math.PI / 2 + .4, 'angry'); retail.userData.armR.rotation.x = attal.userData.armL.rotation.x = -1.4; retail.position.x += Math.sin(t * 9) * .15; attal.position.x += Math.sin(t * 9) * .15;
    cam(V(0, 4.8, 19 - p), V(0, 2.8, 4), 42); sunFollow(V(0, 0, 4)); return {chipOverride: 'ILS SE DISPUTENT… LA CHAISE'}; },
  // 9 — question
  q_face(t, p){ F0(me); snowAt(V(0, 0, 4), t); place(me, 0, 4, 0, 'smug'); me.userData.armR.rotation.x = -1.3; faceC(me, .4, 6.2 - p * .5); return {bubble: '« Et toi, tu dis quoi ? »'}; },
  end_card(t, p){ F0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
function noSl(...ps){ ps.forEach(q => showSleeves(q, false)); }
