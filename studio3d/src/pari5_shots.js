// ===================== Parisiens partie 5 : plans =====================
const V5 = (...extra) => { pLook(); only(sky, town, clouds, ...extra); alarm(false, 0); setLight(false); border.userData.bar.rotation.z = 0; bakery.position.set(0, 0, -6); bakery.rotation.y = 0; cowSign.position.set(0, 6, -1.9); noBread.position.set(2.6, 2.4, -1.92); fsSign.position.set(-3.4, 3.4, -1.92); saleSign.visible = false; };
const cloudsMove5 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl5(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cl5(p, t, pr, mood, z = 20, x = 0, d = 5.8, dx = .4){ pl5(p, x, z, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + dx, 3.8, z + d - pr * .3), V(x, 3.45, z), 40); sunFollow(V(x, 0, z)); }
function brd5(k, pr, who, mood){ board.position.set(0, 0, 2); board.rotation.y = 0; setBoard(k); if (who){ pl5(who, 2.9, 4.2, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const hensAt = (t, z, x = 0) => hens.forEach((h, i) => { h.position.set(x - 1.4 + i * .9, 0, z + (i % 2) * .4); h.rotation.y = Math.sin(t * 3 + i) * .6; });
const SHOTS = {
  // 1 — le poulailler
  coop_wide5(t, p){ V5(coop, me, ...hens); coop.position.set(0, 0, 18); coop.rotation.y = 0; pl5(me, 2.2, 22.6, -.35, 'scared'); hensAt(t, 21.6); cam(V(1.2, 4, 32 - p * .6), V(1, 2.6, 20.5), 42); sunFollow(V(0, 0, 20)); return {chipOverride: '🐔 PARTIE 5 : LE POULAILLER'}; },
  me_face5p(t, p){ V5(me); cl5(me, t, p, 'scared'); return {bubble: 'RÉVEIL : 5 H DU MATIN'}; },
  hen_close5(t, p){ V5(coop, ...hens); coop.position.set(0, 0, 16); hensAt(t, 20); cam(V(.2, 1.8, 25.5 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'COCORICO, COLOC !'}; },
  coop_dawn(t, p){ V5(coop, ...hens); coop.position.set(0, 0, 16); hensAt(t, 20); cloudsMove5(t); cam(V(10 - p * 2, 9, 32), V(0, 1.6, 18), 42); sunFollow(V(0, 0, 18)); return {}; },
  // 2 — le coworking
  cowork_front(t, p){ V5(bakery, cowSign, newbie); pl5(newbie, 1.4, 1.6, -.2, 'happy'); newbie.userData.armR.rotation.x = -2.4; cloudsMove5(t); cam(V(.4, 4.8, 16 - p), V(0, 4.2, -2), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '💻 L\'ANCIENNE BOULANGERIE'}; },
  newbie_face5(t, p){ V5(newbie); cl5(newbie, t, p, 'smug'); return {bubble: 'WIFI FIBRE, CAFÉ EN CAPSULES'}; },
  workers(t, p){ const ws = folk.slice(4, 7); V5(desk, ...ws); desk.position.set(0, 0, 0); desk.rotation.y = 0; ws.forEach((w, i) => { pl5(w, -2 + i * 2, -1.3, 0, i === 1 ? 'smug' : 'happy'); w.userData.armL.rotation.x = w.userData.armR.rotation.x = -1.3 + Math.sin(t * 9 + i) * .08; }); cam(V(.4, 4.2, 7.5 - p * .5), V(0, 2.6, -.6), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '☕ ZÉRO BAGUETTE'}; },
  // 3 — les tiers-lieux
  tiers_board(t, p){ V5(board, newbie); brd5('tiers', p, newbie, 'smug'); return {chipOverride: '📈 « C\'EST L\'AVENIR »'}; },
  newbie_proud(t, p){ V5(newbie); cl5(newbie, t, p, 'happy', 20, 0, 5.8, -.4); newbie.userData.armR.rotation.x = -2.6; return {bubble: 'UN TIERS-LIEU, MON PETIT'}; },
  // 4 — plus de pain
  no_bread(t, p){ V5(bakery, cowSign, noBread, ...folk.slice(0, 3)); folk.slice(0, 3).forEach((f, i) => pl5(f, 1.4 + i * 1.5, 1.4 + (i % 2) * .6, Math.PI + (i - 1) * .3, 'scared')); cam(V(-1.4, 4.0, 13 - p * .6), V(2.0, 2.6, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖 ET LE PAIN ?'}; },
  nobread_close(t, p){ V5(bakery, noBread); cam(V(2.6, 2.5, 3.0 - p * .3), V(2.6, 2.4, -1.9), 40); sunFollow(V(0, 0, 0)); return {}; },
  insee_board(t, p){ V5(board, folk[2]); brd5('insee', p, folk[2], 'scared'); return {chipOverride: '📉 LA VRAIE VIE'}; },
  folk_sad5(t, p){ V5(folk[1]); cl5(folk[1], t, p, 'scared'); return {bubble: 'ON VA AU SUPERMARCHÉ… À 20 KM'}; },
  // 5 — France Services
  mayor_fs(t, p){ V5(bakery, cowSign, fsSign, mayorV); pl5(mayorV, -1.2, 1.8, -.3, 'smug'); mayorV.userData.armR.rotation.x = -2.6; cam(V(-1.6, 4.0, 13 - p * .6), V(-2.2, 3.0, -1), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🏛️ LE MAIRE A UNE IDÉE'}; },
  fs_board(t, p){ V5(board, mayorV); brd5('fs', p, mayorV, 'smug'); return {chipOverride: '🗂️ FRANCE SERVICES'}; },
  mayor_face5(t, p){ V5(mayorV); cl5(mayorV, t, p, 'happy'); return {bubble: 'CARTE GRISE : OUI. BAGUETTE : NON'}; },
  // 6 — l'UNESCO
  unesco_board(t, p){ V5(board, baker); brd5('unesco', p, baker, 'scared'); return {chipOverride: '🏆 PATRIMOINE DE L\'HUMANITÉ'}; },
  baker_wide(t, p){ V5(bakery, cowSign, baker); pl5(baker, 0, 2.2, 0, 'scared'); cam(V(.4, 4.4, 12 - p * .6), V(0, 3.6, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👨‍🍳 L\'ANCIEN BOULANGER'}; },
  baker_face5(t, p){ V5(baker); cl5(baker, t, p, 'scared', 20, 0, 5.8, -.4); return {bubble: 'PATRIMOINE… DISPARU'}; },
  // 7 — le four du poulailler
  me_oven(t, p){ V5(coop, oven, me, ...hens); coop.position.set(-3, 0, 16); oven.position.set(1.4, 0, 18.6); pl5(me, 3.2, 20.4, -.6, 'happy'); me.userData.armR.rotation.x = -1.4; hensAt(t, 21, -1.5); cam(V(3, 4.2, 30 - p * .6), V(1.8, 2.4, 19.5), 42); sunFollow(V(0, 0, 19)); return {chipOverride: '🔥 LE FOUR DU POULAILLER'}; },
  breads_close(t, p){ V5(oven, ...breads); oven.position.set(0, 0, 0); breads.forEach((b, i) => b.position.set(-.9 + (i % 4) * .6, 1.25 + Math.floor(i / 4) * .25, 1.9 + (i % 2) * .1)); cam(V(.3, 3.0, 6.6 - p * .3), V(0, 1.5, 1), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖 PAIN MAISON'}; },
  hen_proud(t, p){ V5(oven, ...hens); oven.position.set(-2.4, 0, 16); hensAt(t, 20); cam(V(.2, 1.8, 25.5 - p * .3), V(0, 1.2, 19.5), 40); sunFollow(V(0, 0, 20)); return {bubble: 'LES BOULANGÈRES, C\'EST NOUS'}; },
  queue5(t, p){ const fs = folk.slice(0, 7); V5(coop, me, ...fs); coop.position.set(-4, 0, 6); pl5(me, -1.4, 7.4, Math.PI / 2 + .3, 'happy'); me.userData.armR.rotation.x = -1.4; fs.forEach((f, i) => pl5(f, 1 + i * 1.5, 7.6 + Math.sin(i) * .3, -Math.PI / 2 + .5, 'happy')); cam(V(-5, 4.6, 17 - p), V(2.4, 2.4, 7.4), 42); sunFollow(V(0, 0, 7)); return {chipOverride: '🥖 LA QUEUE VA JUSQU\'AU COWORKING'}; },
  newbie_zoom(t, p){ V5(zoomPhone); zoomPhone.position.set(0, 4, 0); zoomPhone.rotation.set(0, 0, Math.sin(t) * .02); cam(V(0, 4, 8 - p * .4), V(0, 4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 8 — question
  q5(t, p){ V5(bakery, cowSign, me, newbie); pl5(me, -1.6, 2, .3, 'side'); pl5(newbie, 1.6, 2, -.3, 'smug'); cam(V(.3, 4.4, 12 - p), V(0, 3.4, 0), 42); sunFollow(V(0, 0, 0)); return {bubble: 'COWORKING OU BOULANGERIE ?'}; },
  end_card(t, p){ V5(); cloudsMove5(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
