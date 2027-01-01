// ===================== Parisiens partie 6 : plans =====================
const V6 = (...extra) => { pLook(); only(sky, town, clouds, ...extra); alarm(false, 0); setLight(false); border.userData.bar.rotation.z = 0; bakery.position.set(0, 0, -6); bakery.rotation.y = 0; cowSign.position.set(0, 6, -1.9); noBread.position.set(2.6, 2.4, -1.92); fsSign.position.set(-3.4, 3.4, -1.92); saleSign.visible = false; };
const cloudsMove6 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl6(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cl6(p, t, pr, mood, z = 20, x = 0, d = 5.8, dx = .4){ pl6(p, x, z, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + dx, 3.8, z + d - pr * .3), V(x, 3.45, z), 40); sunFollow(V(x, 0, z)); }
function brd6(k, pr, who, mood){ board.position.set(0, 0, 2); board.rotation.y = 0; setBoard(k); if (who){ pl6(who, 2.9, 4.2, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const hensAt6 = (t, z, x = 0) => hens.forEach((h, i) => { h.position.set(x - 1.4 + i * .9, 0, z + (i % 2) * .4); h.rotation.y = Math.sin(t * 3 + i) * .6; });
const SHOTS = {
  // 1 — ça cartonne
  queue6(t, p){ const fs = folk.slice(0, 8); V6(coop, oven, me, ...fs); cloudsMove6(t); coop.position.set(-4, 0, 6); oven.position.set(-1.6, 0, 4.4); pl6(me, -1.4, 7.4, Math.PI / 2 + .3, 'happy'); me.userData.armR.rotation.x = -1.4; fs.forEach((f, i) => pl6(f, 1 + i * 1.5, 7.6 + Math.sin(i) * .3, -Math.PI / 2 + .5, 'happy')); cam(V(-6, 5, 19 - p), V(2.6, 2.4, 7.4), 42); sunFollow(V(0, 0, 7)); return {chipOverride: '🥖 PARTIE 6 : ÇA CARTONNE'}; },
  me_face6p(t, p){ V6(me); cl6(me, t, p, 'happy'); return {bubble: 'RUPTURE DE STOCK À 8 H !'}; },
  folk_buy6(t, p){ V6(folk[0]); cl6(folk[0], t, p, 'happy', 20, 0, 5.8, -.4); return {bubble: 'TROIS BAGUETTES !'}; },
  breads6(t, p){ V6(oven, ...breads); oven.position.set(0, 0, 0); breads.forEach((b, i) => b.position.set(-.9 + (i % 4) * .6, 1.3 + Math.floor(i / 4) * .25, 1.5 + Math.floor(i / 4) * .2)); cam(V(.6, 3.4, 7 - p * .4), V(0, 1.4, .8), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 2 — vrai : 35 000 boulangeries
  boul_board(t, p){ V6(board, folk[2]); brd6('boul', p, folk[2], 'happy'); return {chipOverride: '✅ C\'EST VRAI'}; },
  folk_face6(t, p){ V6(folk[3]); cl6(folk[3], t, p, 'happy', 20, 0, 5.8, -.4); return {bubble: 'ET ZÉRO ICI… SAUF LES POULES !'}; },
  // 3 — le rachat
  newbie_offer(t, p){ V6(coop, newbie, me, cashCase); coop.position.set(-3, 0, 16); pl6(newbie, 1.6, 20, -.6, 'happy'); pl6(me, -.6, 20.6, .6, 'side'); cashCase.position.set(1.0, 1.2, 20.6); cashCase.rotation.set(0, -.6, 0); cam(V(.6, 4, 27.5 - p * .6), V(.4, 2.6, 19.5), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '💼 LE NOUVEAU VEUT RACHETER'}; },
  newbie_face6(t, p){ V6(newbie); cl6(newbie, t, p, 'happy'); return {bubble: 'ON VA DISRUPTER LA BAGUETTE !'}; },
  abo_close(t, p){ V6(abo6); abo6.position.set(0, 4, 0); abo6.rotation.set(0, Math.sin(t) * .04, 0); cam(V(0, 4, 7 - p * .5), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📱 LE PROJET'}; },
  me_doubt6(t, p){ V6(me); cl6(me, t, p, 'shock', 20, 0, 5.8, -.4); return {bubble: 'DU PAIN… EN VISIO ?!'}; },
  // 4 — la grève des poules
  hens_strike(t, p){ V6(coop, strike6, eggBasket, ...hens); coop.position.set(0, 0, 16); strike6.position.set(0, 3.1, 17.55); eggBasket.position.set(2.2, 0, 20); hensAt6(t, 20); hens.forEach((h, i) => h.position.y = Math.abs(Math.sin(t * 6 + i)) * .2); cam(V(.4, 2.6, 27 - p * .6), V(0, 1.8, 18.5), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '✊ LES POULES SE SYNDIQUENT'}; },
  hen_close6(t, p){ V6(coop, ...hens); coop.position.set(0, 0, 16); hensAt6(t, 20); cam(V(.2, 1.8, 25.5 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'PAS UN ŒUF !'}; },
  me_laugh6(t, p){ V6(me); cl6(me, t, p, 'happy', 20, 0, 5.8, -.4); return {bubble: 'ELLES ONT RAISON !'}; },
  basket_empty(t, p){ V6(eggBasket); eggBasket.position.set(0, 0, 0); cam(V(.3, 2.8, 1.8 - p * .2), V(0, .2, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🥚 ZÉRO ŒUF = ZÉRO BRIOCHE'}; },
  newbie_panic(t, p){ V6(newbie); cl6(newbie, t, p, 'shock', 20, 0, 5.8, -.4); return {bubble: 'ET MES BRUNCHS ?!'}; },
  // 5 — vrai : 1 000 cafés
  mayor_idea6(t, p){ V6(coop, mayorV); coop.position.set(-3, 0, 16); pl6(mayorV, 1, 20, -.3, 'smug'); mayorV.userData.armR.rotation.x = -2.6; cam(V(.8, 4, 26.5 - p * .6), V(.6, 3, 19.5), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '🏛️ LE MAIRE A UNE IDÉE'}; },
  cafes_board(t, p){ V6(board, mayorV); brd6('cafes', p, mayorV, 'smug'); return {chipOverride: '✅ C\'EST VRAI'}; },
  mayor_face6(t, p){ V6(mayorV); cl6(mayorV, t, p, 'smug'); return {bubble: 'UN CAFÉ-PAIN-POSTE !'}; },
  me_face6b(t, p){ V6(me); cl6(me, t, p, 'side'); return {bubble: '1 000… OU 200 ?'}; },
  // 6 — le café des poules
  cafe_wide(t, p){ const fs = folk.slice(0, 5); V6(coop, cafeSign6, me, ...hens, ...fs); coop.position.set(0, 0, 14); cafeSign6.position.set(0, 3.6, 15.55); pl6(me, -2.2, 18.4, .4, 'happy'); hensAt6(t, 17.6, 1.8); fs.forEach((f, i) => pl6(f, (i % 2 ? 1 : -1) * (3.6 + Math.floor(i / 2) * 1.4), 18.5 + Math.floor(i / 2) * 1.2, (i % 2 ? -1 : 1) * 2.2, 'happy')); cam(V(.6, 6, 29 - p), V(0, 2.6, 16.5), 42); sunFollow(V(0, 0, 17)); return {chipOverride: '☕ CAFÉ, PAIN ET POSTE'}; },
  folk_cheer6(t, p){ const fs = folk.slice(3, 7); V6(...fs); fs.forEach((f, i) => { pl6(f, -2.4 + i * 1.6, 20, (1.5 - i) * .15, 'happy'); f.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; }); cam(V(.4, 3.8, 28 - p * .6), V(0, 3, 20), 42); sunFollow(V(0, 0, 20)); return {bubble: 'UN CAFÉ ET UNE BAGUETTE !'}; },
  newbie_plug(t, p){ V6(newbie, plug6); pl6(newbie, 0, 20, 0, 'scared'); plug6.position.set(1.1, 3.5, 19.7); plug6.scale.setScalar(.8); newbie.userData.head.rotation.y = .3; cam(V(.6, 3.7, 25.6 - p * .3), V(.6, 3.4, 20), 40); sunFollow(V(0, 0, 20)); return {bubble: 'DEUX EUROS DE L\'HEURE ?!'}; },
  hen_boss(t, p){ V6(coop, ...hens); coop.position.set(0, 0, 16); hensAt6(t, 20); cam(V(-.3, 1.7, 25.2 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'LES PATRONNES, C\'EST NOUS.'}; },
  // 7 — question
  q6(t, p){ V6(board, me); brd6('q6', p, me, 'side'); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ V6(); cloudsMove6(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
