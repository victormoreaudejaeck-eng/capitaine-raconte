// ===================== GLUCKSMANN PARTIE 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const J0 = (...x) => { G0(); only(sky, town, clouds, ...x); candleLight.intensity = 0; bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; if (me.userData.tie) me.userData.tie.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); p.scale.setScalar(1); if (mood) gMood(p, mood); }
const NIGHT = () => { renderer.toneMappingExposure = .62; hemi.intensity = 1.5; hemi.color.set(0x9fb8f0); hemi.groundColor.set(0x3a4a6a); sunLight.intensity = .7; sunLight.color.set(0xb8ccff); scene.fog = new THREE.Fog(0x1a2440, 120, 600); };
function cLookDark(){ G0(); scene.background = new THREE.Color(0x05080f); scene.fog = null; candleLight.intensity = 0; }
function closeUp(p, t, pr, mood, y = 3.3){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(.3, y + .25, 5.0 - pr * .4), V(0, y, 0), 40); sunFollow(V(0, 0, 0)); }
function holdCandle(p, c){ p.userData.armR.rotation.x = -1.2; p.updateMatrixWorld(true); const w = p.localToWorld(V(.85, 2.2, 1.0)); c.position.copy(w); }
function needleSpin(cp, t, fast){ cp.userData.needle.rotation.z = fast ? t * 9 : Math.sin(t * 3) * 2.5; }
const SHOTS = {
  // 1 — la France dans le noir
  france_dark3(t, p){ cLookDark(); only(frMap); frMap.material.map = FR_DARK; frMap.position.set(0, 0, 0); cam(V(0, 0, 16.5 - p), V(0, -.3, 0), 42); return {chipOverride: '🔌 PARTIE 3 · LA GRANDE PANNE'}; },
  town_night(t, p){ J0(...folkG.slice(0, 8), zzz); NIGHT(); folkG.slice(0, 8).forEach((c, i) => { gMood(c, 'sleepy'); bRest(c); c.scale.setScalar(1); c.rotation.set(-Math.PI / 2, 0, i * .7); c.position.set(-9 + (i % 4) * 6, .42, 2 + Math.floor(i / 4) * 5); }); folkG.forEach(c => c.updateMatrixWorld(true)); zzzOn(folkG.slice(0, 8).map(c => c.userData.head), t);
    cam(V(0, 13 - p * 2, 22), V(0, 1, 4), 44); sunFollow(V(0, 0, 4)); return {}; },
  sleep_close(t, p){ J0(folkG[1], zzz); NIGHT(); closeUp(folkG[1], t, p, 'sleepy'); folkG[1].userData.head.rotation.x = .3; folkG[1].updateMatrixWorld(true); zzzOn([folkG[1].userData.head], t); return {}; },
  // 2 — la vraie panne ibérique
  iberia_board(t, p){ J0(iberiaBoard); NIGHT(); iberiaBoard.position.set(0, 4.6, 0); iberiaBoard.rotation.set(0, 0, 0); cam(V(.3, 4.4, 16 - p * .6), V(0, 4.3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '⚡ C\'EST ARRIVÉ EN VRAI'}; },
  candle_street(t, p){ const fs = folkG.slice(2, 6); J0(...fs, ...candles.slice(0, 4)); NIGHT(); fs.forEach((c, i) => { place(c, -4.5 + i * 3, 2 - (i % 2) * 1.5 + p * 1.2, 0, 'shock'); bWalk(c, t + i, .8); holdCandle(c, candles[i]); }); candleLight.position.set(0, 4, 4); flicker(t); cam(V(0, 4, 13 - p), V(0, 2.8, 1), 42); sunFollow(V(0, 0, 0)); return {}; },
  candle_face(t, p){ J0(folkG[4], candles[0]); NIGHT(); closeUp(folkG[4], t, p, 'scared'); holdCandle(folkG[4], candles[0]); candleLight.position.set(.6, 3.2, 2.2); flicker(t); return {bubble: 'QUELQU\'UN A UN CHARGEUR ?'}; },
  // 3 — pourtant la France exporte
  pylons_dark(t, p){ J0(pylons); NIGHT(); pylons.position.set(0, 0, 150); cam(V(20 + p * 10, 6, 168), V(100, 14, 108), 44); sunFollow(V(80, 0, 120)); return {}; },
  export_board(t, p){ J0(exportBoard, pylons); exportBoard.position.set(0, 4.6, 0); exportBoard.rotation.set(0, 0, 0); pylons.position.set(-60, 0, -40); cam(V(-.3, 4.4, 16 - p * .6), V(0, 4.3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '📈 RECORD SELON RTE'}; },
  // 4 — réveiller le maire
  wake_mayor(t, p){ J0(podium, mayor, ...folkG.slice(0, 4)); NIGHT(); place(mayor, 0, -14.4, 0, 'sleepy'); mayor.position.y = 1; mayor.userData.head.rotation.x = .35; folkG.slice(0, 4).forEach((c, i) => { place(c, [-4.2, -2.6, 2.6, 4.2][i], -10.5, Math.PI + [-.3, -.2, .2, .3][i], 'angry'); c.userData.armR.rotation.x = -2.4 - Math.sin(t * 9 + i) * .4; });
    cam(V(0, 5.6, -5.5 - p), V(0, 4.2, -14), 42); sunFollow(V(0, 0, -12)); return {bubble: 'RÉVEILLE-TOI : IL FAUT UN CAP !'}; },
  mayor_yawn(t, p){ J0(mayor); NIGHT(); closeUp(mayor, t, p, p < .5 ? 'yawn' : 'shock'); return {bubble: 'NUCLÉAIRE OU SOLAIRE ?'}; },
  compass_spin3(t, p){ J0(compass); NIGHT(); compass.position.set(0, 3, 0); compass.rotation.set(0, 0, 0); compass.scale.setScalar(1); needleSpin(compass, t, true); cam(V(0, 3, 3.2 - p * .3), V(0, 3, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  // 5 — « les deux »
  plan_board(t, p){ J0(planBoard); planBoard.position.set(0, 4.6, 0); planBoard.rotation.set(0, 0, 0); cam(V(.3, 4.4, 16 - p * .6), V(0, 4.3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🗳️ LE VRAI PLAN DU CANDIDAT'}; },
  mayor_both(t, p){ J0(mayor); closeUp(mayor, t, p, 'happy'); mayor.userData.armL.rotation.z = -2.6; mayor.userData.armR.rotation.z = 2.6; return {bubble: 'LES DEUX !'}; },
  compass_two(t, p){ J0(compass2); compass2.position.set(0, 3, 0); compass2.rotation.set(0, 0, 0); const a = lerp(t * 9, Math.PI * .25, Math.min(1, p * 2.2)), b = lerp(-t * 7, -Math.PI * .25, Math.min(1, p * 2.2)); compass2.userData.n1.rotation.z = a; compass2.userData.n2.rotation.z = b; cam(V(0, 3.5, 6.2 - p * .3), V(0, 3.5, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'CAP CLAIR (×2)'}; },
  // 6 — la ville se rallume
  turbines_shot(t, p){ J0(...turbines); turbines.forEach((w, i) => w.userData.rot.rotation.z = t * 1.6 + i); cam(V(-32 + p * 8, 9, -92), V(0, 12, -160), 44); sunFollow(V(0, 0, -150)); return {chipOverride: '🌬️ ÉOLIENNES'}; },
  solar_shot(t, p){ J0(solar, ...folkG.slice(0, 2)); place(folkG[0], 38, -113, .4, 'happy'); place(folkG[1], 43, -113, -.3, 'happy'); folkG[0].userData.armR.rotation.x = -2.6; cam(V(31 + p * 3, 9, -94), V(40, 1.5, -109), 42); sunFollow(V(40, 0, -110)); return {chipOverride: '☀️ SOLAIRE'}; },
  reactor_shot(t, p){ J0(reactor); steamOn(t); cam(V(-28 - p * 4, 12, -70), V(-56, 16, -120), 44); sunFollow(V(-60, 0, -120)); return {chipOverride: '⚛️ ET LE NUCLÉAIRE'}; },
  town_lights(t, p){ J0(...folkG.slice(0, 6)); if (p < .4) NIGHT(); folkG.slice(0, 6).forEach((c, i) => { place(c, -5 + (i % 3) * 5, 2 - Math.floor(i / 3) * 3, 0, p < .4 ? 'sleepy' : 'happy'); if (p >= .4){ c.position.y = Math.abs(Math.sin(t * 9 + i)) * .3; c.userData.armR.rotation.x = -2.8; } }); cloudsMove(t); cam(V(0, 5, 16 - p * 2), V(0, 3, 0), 44); sunFollow(V(0, 0, 0)); return {flashW: p > .4 && p < .48 ? .6 : 0, stamp: p >= .4 ? 'COURANT RÉTABLI' : null}; },
  // 7 — la ville d'à côté
  mora_board(t, p){ J0(moraBoard); NIGHT(); moraBoard.position.set(0, 4.6, 0); moraBoard.rotation.set(0, 0, 0); cam(V(.3, 4.4, 16 - p * .6), V(0, 4.3, 0), 40); sunFollow(V(0, 0, 0)); return {chipOverride: '🏛️ PENDANT CE TEMPS, À L\'ASSEMBLÉE'}; },
  gate_mora(t, p){ J0(gateMora, ...g3Neighbors, ...candles.slice(0, 3)); NIGHT(); gateMora.position.set(-2.4, 4.2, -3); gateMora.rotation.set(0, .25, 0); g3Neighbors.forEach((n, i) => { place(n, 1 + i * 2.4, 1 - i * .8, -.2, 'neutral'); holdCandle(n, candles[i]); }); candleLight.position.set(3, 4, 3); flicker(t); cam(V(0, 4.4, 17 - p), V(0, 3.4, -1), 42); sunFollow(V(0, 0, 0)); return {}; },
  neighbor_dark(t, p){ J0(g3Neighbors[0], candles[0]); NIGHT(); closeUp(g3Neighbors[0], t, p, 'side'); holdCandle(g3Neighbors[0], candles[0]); candleLight.position.set(.6, 3.2, 2.2); flicker(t); return {bubble: 'ZÉRO NOUVELLE ÉOLIENNE !'}; },
  // 8 — texte rejeté, dîner aux chandelles
  rejected_board(t, p){ J0(rejected); NIGHT(); rejected.position.set(0, 4.4, 0); rejected.rotation.set(0, 0, 0); cam(V(.3, 4.3, 13.5 - p * .4), V(0, 4.2, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  candle_dinner(t, p){ J0(dinnerTable, ...g3Neighbors.slice(0, 2), candles[0], candles[1]); NIGHT(); dinnerTable.position.set(0, 0, 0); place(g3Neighbors[0], -2.5, 0, Math.PI / 2.6, 'neutral'); place(g3Neighbors[1], 2.5, 0, -Math.PI / 2.6, 'side'); candles[0].position.set(-.5, 1.7, 0); candles[1].position.set(.5, 1.7, 0); candleLight.position.set(0, 3, 1.5); flicker(t); cam(V(.5, 4.4, 12.5 - p * .6), V(0, 2.9, 0), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🕯️ DÎNER AUX CHANDELLES'}; },
  neighbor_face(t, p){ J0(g3Neighbors[1], candles[1]); NIGHT(); closeUp(g3Neighbors[1], t, p, 'scared'); holdCandle(g3Neighbors[1], candles[1]); candleLight.position.set(.6, 3.2, 2.2); flicker(t); return {bubble: 'ON REVOTE QUAND ?'}; },
  // 9 — retour du matcha
  matcha_back(t, p){ J0(matcha, barista, ...folkG.slice(0, 4)); place(barista, -8.6, 6, Math.PI / 2, 'zen'); folkG.slice(0, 4).forEach((c, i) => place(c, -4.4, 6 - 1.6 + i * 1.6 - p * .8, -Math.PI / 2, 'zen')); cloudsMove(t); cam(V(3, 5, 20 - p), V(-6, 2.8, 6), 42); sunFollow(V(-6, 0, 6)); return {chipOverride: '🍵 LE MATCHA EST DE RETOUR'}; },
  cup_close(t, p){ J0(mayor, cupHero); closeUp(mayor, t, p, 'zen'); mayor.userData.armR.rotation.x = -1.5; mayor.updateMatrixWorld(true); cupHero.position.copy(mayor.localToWorld(V(.7, 2.75, 1.1))); cupHero.rotation.set(0, 0, 0); cupHero.scale.setScalar(1); return {bubble: 'CAP CLAIR… ET ZEN.'}; },
  // 10 — question
  question_g3(t, p){ J0(mayor, g3Neighbors[0], compass2, candles[0]); place(mayor, -2.4, 3, .35, 'happy'); place(g3Neighbors[0], 2.4, 3, -.35, 'side'); holdCandle(g3Neighbors[0], candles[0]); compass2.position.set(0, 5.2, 2); compass2.rotation.set(0, 0, 0); compass2.userData.n1.rotation.z = Math.PI * .25; compass2.userData.n2.rotation.z = -Math.PI * .25; cam(V(0, 4.4, 19 - p), V(0, 3.8, 2), 40); sunFollow(V(0, 0, 2)); return {bubble: 'ET TOI, TU CHOISIS QUOI ?'}; },
  end_card(t, p){ J0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
