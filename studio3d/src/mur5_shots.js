// ===================== La ville coupée en deux, partie 5 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; wall.position.set(0, 0, 0); wall.rotation.y = 0; wallH(6.2); };
const O0 = (...x) => { townLook(); only(ovenRoom, ...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.3; sunFollow(V(0, 0, 500)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const brdS = (b, p, who, mood) => { M0(b, ...(who ? [who] : [])); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); if (who){ place(who, 2.6, 2.6, -.4, mood); who.userData.armR.rotation.x = -2.4; } cam(V(.3, 4.4, 12.4 - p * .5), V(0, 3.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; };
const cl5 = (p, t, pr, mood, dx = .4) => { place(p, 3, 4, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(3 + dx, 3.85, 10.3 - pr * .3), V(3, 3.4, 4), 40); sunFollow(V(3, 0, 4)); };
const SHOTS = {
  // 1 — le four froid
  oven_cold5(t, p){ O0(mayorL, mayorR); ovenGlow.visible = false; breads3.forEach(b => b.visible = false); place(mayorL, -1.4, 500.2, .4, 'scared'); place(mayorR, 1.4, 500.2, -.4, 'scared'); cam(V(.2, 3.8, 509.5 - p * .6), V(0, 2.8, 499), 42); return {chipOverride: '❄️ PARTIE 5 : LE FOUR EST FROID'}; },
  post_board(t, p){ brdS(postBoard, p, mayorL, 'side'); cloudsMove(t); return {chipOverride: '📋 IL FAUT UN BOULANGER'}; },
  mayors_look(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'side'); place(mayorR, 1.1, 4, -.35, 'side'); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« QUI ? »'}; },
  bakery_empty(t, p){ M0(borderBakery, dayBoard); borderBakery.position.set(0, 0, -6); borderBakery.rotation.set(0, 0, 0); dayBoard.visible = false; cam(V(1.8 - p, 4, 13), V(0, 3, -3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🚪 PERSONNE DERRIÈRE LE COMPTOIR'}; },
  // 2 — les refus
  candL_show(t, p){ M0(mayorL, candL, mayorR, nonR); place(mayorL, -3.2, 3, .5, 'happy'); place(candL, -1.4, 3.4, .2, 'happy'); place(mayorR, 2.2, 3.4, -.5, 'angry'); mayorR.updateMatrixWorld(true); nonR.position.copy(mayorR.userData.armR.localToWorld(V(0, -1.5, .4))); nonR.position.y = Math.max(nonR.position.y, 4.6); nonR.visible = p > .45; mayorR.userData.armR.rotation.x = p > .45 ? -2.8 : 0; cam(V(-.4, 4.8, 17 - p * .5), V(-.4, 3.3, 3), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🌹 LA CANDIDATE DE GAUCHE'}; },
  mayorR_no(t, p){ M0(mayorR); cl5(mayorR, t, p, 'angry'); return {bubble: 'NON.'}; },
  candR_show(t, p){ M0(mayorR, candR, mayorL, nonL); place(mayorR, 3.2, 3, -.5, 'happy'); place(candR, 1.4, 3.4, -.2, 'happy'); place(mayorL, -2.2, 3.4, .5, 'angry'); mayorL.updateMatrixWorld(true); nonL.position.copy(mayorL.userData.armR.localToWorld(V(0, -1.5, .4))); nonL.position.y = Math.max(nonL.position.y, 4.6); nonL.visible = p > .45; mayorL.userData.armR.rotation.x = p > .45 ? -2.8 : 0; cam(V(.4, 4.8, 17 - p * .5), V(.4, 3.3, 3), 42); sunFollow(V(0, 0, 3)); return {chipOverride: '🔵 LE CANDIDAT DE DROITE'}; },
  mayorL_no(t, p){ M0(mayorL); cl5(mayorL, t, p, 'angry', -.4); return {bubble: 'NON PLUS.'}; },
  // 3 — Barnier
  barnier5(t, p){ brdS(barnier5, p, citizens[2], 'side'); return {chipOverride: '🇫🇷 ÇA VOUS RAPPELLE ?'}; },
  citizen_face5(t, p){ M0(citizens[2]); cl5(citizens[2], t, p, 'side'); return {bubble: 'DEUX MOIS POUR NOMMER ?'}; },
  mayorL_face5(t, p){ M0(mayorL); cl5(mayorL, t, p, 'side', -.4); return {bubble: 'TROIS MOIS ? C\'EST COURT'}; },
  // 4 — Bayrou
  bayrou5(t, p){ brdS(bayrou5, p, mayorR, 'smug'); return {chipOverride: '🔁 PUIS LE SUIVANT…'}; },
  mayorR_smug5(t, p){ M0(mayorR); cl5(mayorR, t, p, 'smug'); return {bubble: 'ET HOP, RENVERSÉ'}; },
  candR_out(t, p){ M0(candR, borderBakery); borderBakery.position.set(0, 0, -6); place(candR, .3, lerp(-1, 5, p), 0, 'scared'); bWalk(candR, t, 1); cam(V(2.4, 4, 13), V(0, 3, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '👋 RENVERSÉ À SON TOUR'}; },
  // 5 — Lecornu
  lecornu5(t, p){ brdS(lecornu5, p, mayorL, 'shock'); return {chipOverride: '⏱️ ET LE RECORD'}; },
  candL_quit(t, p){ M0(candL); cl5(candL, t, p, 'scared'); candL.userData.armR.rotation.x = -2.6; return {bubble: 'JE DÉMISSIONNE !'}; },
  candL_back(t, p){ M0(candL); cl5(candL, t, p, 'happy', -.4); return {bubble: '… ET JE REVIENS.'}; },
  // 6 — 30 jours
  day_board(t, p){ brdS(dayBoard, p, citizens[4], 'scared'); return {chipOverride: '🥖 TOUJOURS PERSONNE'}; },
  folk_wait(t, p){ const cs = citizens.slice(4, 9); M0(borderBakery, ...cs); borderBakery.position.set(0, 0, -6); cs.forEach((c, i) => place(c, -.4 + (i % 2) * .5, 1 + i * 1.6, Math.PI, 'scared')); cam(V(5.5, 4.4, 13 - p), V(0, 2.8, 2), 42); sunFollow(V(0, 0, 2)); return {chipOverride: '🧍 LA FILE… POUR RIEN'}; },
  van_arrive(t, p){ M0(van5, ...citizens.slice(0, 4)); van5.position.set(4, 0, 14 - p * 8); van5.rotation.y = Math.PI; citizens.slice(0, 4).forEach((c, i) => place(c, -3.6 + i * 1.6, 2.4 + (i % 2) * .6, .4, 'happy')); cam(V(-7, 5.2, 24 - p), V(2, 2.4, 8), 42); sunFollow(V(0, 0, 6)); return {chipOverride: '🚐 LE PAIN DE LA VILLE D\'À CÔTÉ'}; },
  bread_close5(t, p){ M0(...bread5, citizens[1]); place(citizens[1], 0, 4, 0, 'happy'); bread5.forEach((b, i) => b.position.set(-1.1 + (i % 3) * 1.1, 1.5 + Math.floor(i / 3) * .35, 5.2)); cam(V(.4, 3.4, 10.6 - p * .4), V(0, 3, 4.6), 40); sunFollow(V(0, 0, 4)); return {bubble: 'MMMH… DÉLICIEUX'}; },
  // 7 — la chute
  folk_idea(t, p){ const cs = citizens.slice(0, 5); M0(...cs); cs.forEach((c, i) => { place(c, -3.4 + i * 1.7, 3 + (i % 2) * .5, (2 - i) * .15, 'happy'); c.userData.armR.rotation.x = -2.6 - Math.sin(t * 6 + i) * .2; }); cam(V(.3, 4.3, 13 - p * .6), V(0, 3.1, 3), 42); sunFollow(V(0, 0, 3)); return {bubble: 'ET SI ON PRENAIT LEUR MAIRE ?'}; },
  mayorN_face(t, p){ M0(mayorN, van5); van5.position.set(5.6, 0, 1); van5.rotation.y = Math.PI; cl5(mayorN, t, p, 'happy'); return {bubble: 'BONJOUR LES VOISINS !'}; },
  mayors_shock5(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'shock'); place(mayorR, 1.1, 4, -.35, 'shock'); cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40); sunFollow(V(0, 0, 4)); return {bubble: '« HEIN ?! »'}; },
  // 8 — question
  q5(t, p){ brdS(q5Board, p); return {chipOverride: '🗳️ À TOI DE DIRE'}; },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
