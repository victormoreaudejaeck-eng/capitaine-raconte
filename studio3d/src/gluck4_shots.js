// ===================== GLUCKSMANN PARTIE 4 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const J0 = (...x) => { G0(); only(sky, town, clouds, ...x); candleLight.intensity = 0; bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; if (me.userData.tie) me.userData.tie.visible = false; };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); p.scale.setScalar(1); if (mood) gMood(p, mood); }
function closeUp(p, t, pr, mood, y = 3.3, dx = .3){ place(p, 0, 0, 0, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(dx, y + .25, 5.0 - pr * .4), V(0, y, 0), 40); sunFollow(V(0, 0, 0)); }
const SHOTS = {
  // 1 — avec qui ?
  town_g4(t, p){ const cs = folkG.slice(0, 6); J0(...cs, mayor); cloudsMove(t); cs.forEach((c, i) => { place(c, (i % 2 ? 6 : -6), -20 + ((i * 8 + t * 2.4) % 36), i % 2 ? Math.PI : 0, 'happy'); bWalk(c, t + i, .9); }); place(mayor, 0, 6, 0, 'side'); cam(V(lerp(20, 12, p), lerp(20, 12, p), 34), V(0, 2, 4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🧭 VILLE GLUCKSMANN · PARTIE 4'}; },
  mayor_think(t, p){ J0(mayor); closeUp(mayor, t, p, 'side'); mayor.userData.armR.rotation.x = -2.2; mayor.userData.armR.rotation.z = .4; return {bubble: '2027… AVEC QUI ?'}; },
  // 2 — les écolos
  green_arrive(t, p){ J0(g4Green1, mayor, g4Green); g4Green.position.set(0, 6.4, -6); place(g4Green1, lerp(-6, -1.6, Math.min(1, p * 1.5)), 0, Math.PI / 2, 'happy'); bWalk(g4Green1, t, p < .66 ? 1 : 0); place(mayor, 1.6, 0, -Math.PI / 2, 'happy'); cam(V(0, 4.8, 17 - p), V(0, 4.2, -3), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌿 LES ÉCOLOS ?'}; },
  green_face(t, p){ J0(g4Green1); closeUp(g4Green1, t, p, 'happy'); g4Green1.userData.armR.rotation.x = -2.6; return {bubble: 'JE ME RALLIE !'}; },
  // 3 — les socialistes
  primary_g4(t, p){ const cs = folkG.slice(0, 5); J0(g4Prim, ...cs); g4Prim.position.set(0, 6.2, -4); cs.forEach((c, i) => { place(c, -5 + i * 2.5, 3, Math.PI, 'happy'); c.userData.armL.rotation.x = c.userData.armR.rotation.x = -2.8 + Math.sin(t * 8 + i) * .3; c.position.y = Math.abs(Math.sin(t * 6 + i)) * .3; }); cam(V(0, 5.6, 17 - p), V(0, 5.6, -4), 42); sunFollow(V(0, 0, 0)); return {chipOverride: '🌹 LES SOCIALISTES ?'}; },
  mayor_win(t, p){ J0(mayor); closeUp(mayor, t, p, 'happy'); mayor.userData.armL.rotation.x = mayor.userData.armR.rotation.x = -2.8; return {bubble: '66 % !'}; },
  // 4 — le meeting
  meeting_wide(t, p){ const cs = folkG.slice(0, 10); J0(g4Stage, mayor, ...cs); g4Stage.position.set(0, 0, -6); place(mayor, 0, -4.4, 0, 'happy'); mayor.position.y = 1.2; mayor.userData.armR.rotation.x = -2.4 - Math.sin(t * 5) * .3; cs.forEach((c, i) => { place(c, -6 + (i % 5) * 3, 3 + Math.floor(i / 5) * 2.4, Math.PI, 'happy'); c.userData.armR.rotation.x = -2.6 + Math.sin(t * 7 + i) * .3; }); cam(V(2, 10, 20 - p), V(0, 3.2, -5), 44); sunFollow(V(0, 0, -4)); return {chipOverride: '🎤 MEETING · 6 DÉCEMBRE'}; },
  mayor_speech(t, p){ J0(mayor); closeUp(mayor, t, p, 'angry'); mayor.userData.armR.rotation.x = -2.0 - Math.sin(t * 6) * .4; return {bubble: 'PAS CE 2ND TOUR-LÀ !'}; },
  // 5 — les insoumis
  lfi_gate(t, p){ J0(g4GateLfi, g4Lfi, mayor); g4GateLfi.position.set(0, 0, -6); place(g4Lfi, 1.6, -3.5, Math.PI + .3, 'smug'); g4Lfi.rotation.y = .2; place(mayor, -4, .5, Math.PI - .3, 'side'); cam(V(-2, 4.4, 12 - p), V(0, 3, -4), 42); sunFollow(V(0, 0, -3)); return {chipOverride: '✊ ET LES INSOUMIS ?'}; },
  poll_g4(t, p){ J0(g4Poll); g4Poll.position.set(0, 4.6, 0); cam(V(.3, 4.5, 15 - p * .6), V(0, 4.4, 0), 40); sunFollow(V(0, 0, 0)); return {}; },
  lfi_face(t, p){ J0(g4Lfi); closeUp(g4Lfi, t, p, 'smug'); return {bubble: 'ON EST DEVANT'}; },
  // 6 — la boussole s'emballe
  compass_g4(t, p){ J0(compass3); compass3.position.set(0, 3.4, 0); compass3.rotation.set(0, 0, 0); compass3.userData.n1.rotation.z = t * 11; compass3.userData.n2.rotation.z = -t * 8; cam(V(0, 3.3, 7.2 - p * .4), V(0, 3.3, 0), 40); sunFollow(V(0, 0, 0)); return {stamp: 'ÇA S\'EMBALLE'}; },
  mayor_dizzy(t, p){ J0(mayor); closeUp(mayor, t, p, 'shock'); mayor.userData.head.rotation.z = Math.sin(t * 6) * .25; mayor.rotation.y = Math.sin(t * 3) * .3; return {bubble: 'ON VA OÙ ?!'}; },
  // 7 — question
  question_g4(t, p){ J0(mayor, g4Green1, g4Lfi, compass3); place(g4Green1, -2.6, 3, .4, 'happy'); place(mayor, 0, 3.4, 0, 'side'); place(g4Lfi, 2.6, 3, -.4, 'smug'); compass3.position.set(0, 6.4, 2); compass3.rotation.set(0, 0, 0); compass3.userData.n1.rotation.z = t * 4; compass3.userData.n2.rotation.z = -t * 3; cam(V(0, 4.8, 19 - p), V(0, 4.2, 2), 40); sunFollow(V(0, 0, 2)); return {bubble: 'UNIE DERRIÈRE QUI ?'}; },
  end_card(t, p){ J0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
