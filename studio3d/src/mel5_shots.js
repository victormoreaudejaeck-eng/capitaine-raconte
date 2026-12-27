// ===================== Mélenchon partie 5 : plans =====================
const M5 = (...x) => { mLook(false); only(sky, town, clouds, ...x); rich.scale.setScalar(1); setDest('milieu'); };
const SEA5 = (...x) => { mLook(false); only(sky, clouds, seaM5, ...x); yacht5.position.set(0, 0, 0); yacht5.rotation.set(0, 0, 0); };
const cloudsMove5 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl5(p, x, z, ry = 0, mood, y = 0){ bRest(p); p.position.set(x, y, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cu5(p, t, pr, mood, x = 0, z = 20, y = 0){ const hat = tops.includes(p), ty = (hat ? 3.95 : 3.6) + y, d = hat ? 7.8 : 6.3; pl5(p, x, z, 0, mood, y); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + .4, ty + .35, z + d - pr * .3), V(x, ty, z), 40); sunFollow(V(x, 0, z)); }
function brd5(k, pr, who, mood){ board3.position.set(0, 0, 2); board3.rotation.y = 0; setB3(k); if (who){ pl5(who, 2.9, 4.4, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.6, 18.5 - pr * .6), V(0, 4.4, 2), 40); sunFollow(V(0, 0, 4)); }
const DY = 2.7;
function topsDeck(n, mood, z0 = 9){ tops.slice(0, n).forEach((b, i) => pl5(b, -2.2 + (i % 3) * 2.2, z0 + Math.floor(i / 3) * 2.2, Math.PI * .0 + (i % 3 - 1) * -.2, mood, DY)); }
const bob = t => { yacht5.position.y = Math.sin(t * 1.4) * .12; yacht5.rotation.z = Math.sin(t * 1.1) * .01; };
const SHOTS = {
  // 1 — la ville flottante
  yacht_wide(t, p){ SEA5(yacht5); bob(t); cloudsMove5(t); cam(V(46 - p * 10, 18, 50), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🛥️ PARTIE 5 : LA VILLE FLOTTANTE'}; },
  tops_deck(t, p){ SEA5(yacht5, ...tops.slice(0, 3)); topsDeck(3, 'smug'); tops.slice(0, 3).forEach((b, i) => b.userData.armR.rotation.x = -2.6 - Math.sin(t * 5 + i) * .2); cam(V(.4, DY + 5.2, 27 - p), V(0, DY + 3.6, 9.5), 42); sunFollow(V(0, 0, 9)); return {chipOverride: '🌊 RÉSIDENCE : NULLE PART'}; },
  top_face5(t, p){ SEA5(yacht5, tops[0]); cu5(tops[0], t, p, 'smug', 0, 10, DY); return {bubble: 'PLUS DE JOURS À COMPTER !'}; },
  yacht_side(t, p){ SEA5(yacht5); bob(t); cam(V(26, 4, -10 + p * 4), V(4, 2.4, -10), 40); sunFollow(V(0, 0, -10)); return {}; },
  // 2 — le pavillon
  flag_close(t, p){ SEA5(yacht5); bob(t); yacht5.userData.flag.rotation.y = Math.sin(t * 3) * .15; cam(V(5, 7, -9 - p), V(.9, 6, -14.5), 40); sunFollow(V(0, 0, -14)); return {}; },
  flags_board(t, p){ M5(board3, tops[1]); brd5('flags', p, tops[1], 'smug'); return {chipOverride: '🏴 PAVILLON PAS CHER'}; },
  top_smug5(t, p){ SEA5(yacht5, tops[1]); cu5(tops[1], t, p, 'happy', 0, 10, DY); return {bubble: 'LE PLUS ARRANGEANT, MERCI'}; },
  // 3 — Thiel
  thiel_board(t, p){ M5(board3, rich); brd5('thiel', p, rich, 'side'); return {chipOverride: '💡 L\'IDÉE EXISTE DÉJÀ'}; },
  top_dream(t, p){ SEA5(yacht5, tops[4]); cu5(tops[4], t, p, 'happy', 0, 10, DY); tops[4].userData.armR.rotation.x = -2.6; return {bubble: 'UN PAYS RIEN QU\'À NOUS !'}; },
  tops_cheer5(t, p){ SEA5(yacht5, ...tops.slice(0, 5)); topsDeck(5, 'happy'); tops.slice(0, 5).forEach((b, i) => { b.userData.armL.rotation.x = b.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; }); cam(V(.4, DY + 5.4, 29 - p), V(0, DY + 3.6, 10.5), 42); sunFollow(V(0, 0, 10)); return {}; },
  // 4 — pas de pain
  brunch_empty(t, p){ SEA5(yacht5, brunch, ...tops.slice(0, 3)); brunch.position.set(0, DY, 11); topsDeck(3, 'shock', 13.6); tops.slice(0, 3).forEach(b => b.rotation.y = Math.PI); cam(V(4.6, DY + 4.6, 5 - p * .6), V(0, DY + 2, 12), 42); sunFollow(V(0, 0, 11)); return {chipOverride: '🥐 PREMIER MATIN'}; },
  top_sad5(t, p){ SEA5(yacht5, tops[2]); cu5(tops[2], t, p, 'scared', 0, 10, DY); return {bubble: 'IL N\'Y A PAS DE PAIN ?!'}; },
  staff_list(t, p){ M5(bakerW, nurse, driver); [bakerW, nurse, driver].forEach((c, i) => pl5(c, -2.4 + i * 2.4, 2, [.3, 0, -.3][i], 'smug')); cam(V(.4, 4.2, 11 - p * .6), V(0, 3.2, 2), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🧑‍🍳🩺🚗 RECHERCHE PERSONNEL'}; },
  // 5 — le contrat
  tops_phone5(t, p){ SEA5(yacht5, tops[0], phone5); cu5(tops[0], t, p, 'happy', 0, 10, DY); tops[0].userData.armR.rotation.x = -2.6; tops[0].updateMatrixWorld(true); phone5.position.copy(tops[0].userData.armR.localToWorld(V(0, -1.5, .2))); return {bubble: 'ALLÔ LA VILLE ?'}; },
  baker_contract(t, p){ M5(bakerW, contract); cu5(bakerW, t, p, 'smug'); contract.position.set(.95, 2.7, 23.4); contract.rotation.set(0, -.2, 0); contract.scale.setScalar(.7); return {bubble: 'ON VIENT… AVEC UN CONTRAT'}; },
  contract_close(t, p){ M5(contract); contract.position.set(0, 3, 0); contract.rotation.set(0, 0, 0); contract.scale.setScalar(1); cam(V(.1, 3, 2.6 - p * .2), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  nurse_face5(t, p){ M5(nurse); cu5(nurse, t, p, 'happy'); return {bubble: 'ET NOS IMPÔTS : EN FRANCE'}; },
  // 6 — les Américains
  us_board(t, p){ M5(board3, rich); brd5('usa', p, rich, 'happy'); return {chipOverride: '🇺🇸 ET À BORD ?'}; },
  bern_face5(t, p){ M5(rich); cu5(rich, t, p, 'happy'); rich.userData.armR.rotation.x = -1.4; return {bubble: 'MÊME EN PLEINE MER'}; },
  tops_worry(t, p){ SEA5(yacht5, ...tops.slice(0, 3)); topsDeck(3, 'scared'); tops.slice(0, 3).forEach((b, i) => b.userData.head.rotation.y = Math.sin(t * 6 + i) * .4); cam(V(.4, DY + 5.2, 27 - p), V(0, DY + 3.6, 9.5), 42); sunFollow(V(0, 0, 9)); return {chipOverride: '😬 PANIQUE À BORD'}; },
  top_us_shock(t, p){ SEA5(yacht5, tops[3]); cu5(tops[3], t, p, 'shock', 0, 10, DY); return {bubble: 'MÊME ICI ?!'}; },
  // 7 — retour au port
  yacht_port(t, p){ mLook(false); only(sky, clouds, seaM5, yacht5, quay); quay.position.set(0, 0, -8); yacht5.position.set(10 - p * 6, 0, 4); yacht5.rotation.set(0, Math.PI / 2, 0); bob(t); cam(V(-30, 12, 40 - p * 4), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '⚓ « ESCALE TECHNIQUE »'}; },
  tops_queue(t, p){ M5(bakery, bakerW, ...tops.slice(0, 5)); bakery.position.set(0, 0, -8); bakery.rotation.y = 0; pl5(bakerW, 0, -1.6, 0, 'smug'); tops.slice(0, 5).forEach((b, i) => pl5(b, 1.2 + i * 1.6, 1.4 + i * .5, -Math.PI / 2 - .5, 'scared')); cam(V(-6, 5, 13 - p), V(2, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖 EN VRAI… POUR UNE BAGUETTE'}; },
  top_bread(t, p){ M5(tops[1]); cu5(tops[1], t, p, 'happy'); return {bubble: 'UNE BAGUETTE, S\'IL VOUS PLAÎT'}; },
  baker_face5(t, p){ M5(bakerW); cu5(bakerW, t, p, 'happy'); return {bubble: 'BIENVENUE EN FRANCE !'}; },
  // 8 — question
  q5(t, p){ SEA5(yacht5, ...tops.slice(0, 3)); topsDeck(3, 'side'); cam(V(.4, DY + 5.2, 27 - p), V(0, DY + 3.6, 9.5), 42); sunFollow(V(0, 0, 9)); return {bubble: 'ILS PAIENT OÙ ?'}; },
  end_card(t, p){ M5(); cloudsMove5(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
