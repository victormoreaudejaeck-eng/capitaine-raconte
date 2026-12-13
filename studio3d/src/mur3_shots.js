// ===================== La ville coupée en deux, partie 3 : plans =====================
const cloudsMove = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
const M0 = (...x) => { townLook(); only(sky, town, clouds, ...x); bakery.position.set(-22, 0, 30); bakery.rotation.y = Math.PI / 2; wall.position.set(0, 0, 0); wall.rotation.y = 0; wallH(6.2); };
const O0 = (...x) => { townLook(); only(ovenRoom, ...x); scene.background = new THREE.Color(0x2a2420); scene.fog = null; hemi.intensity = 2.3; sunFollow(V(0, 0, 500)); };
function place(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
const punch = (p, a = .06) => 1 - Math.min(1, p * 4) * a;
const faceC = (p, dx, dz, dy = .3, fov = 38) => { const h = p.position; cam(V(h.x + dx, 3.4 + dy + h.y, h.z + dz), V(h.x, 3.3 + h.y, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const brdS = (b, p) => { M0(b); b.position.set(0, 0, 0); b.rotation.set(0, 0, 0); cam(V(.3, 4.4, 12.4 - p * .5), V(0, 3.4, 0), 40 * punch(p, .04)); sunFollow(V(0, 0, 0)); return {}; };
const BK = () => { borderBakery.position.set(0, 0, -6); borderBakery.rotation.set(0, 0, 0); conclaveSign.position.set(0, 3.7, -2.9); padlock.position.set(.55, 1.5, -2.85); chimneyM.position.set(2.4, 7, -7); };
const SMOKE_BASE = V(2.4, 8.2, -7);
const CMP = () => { cmpTable.position.set(0, 0, 0); delL.forEach((d, i) => place(d, -2.4, -7.5 + i * 2.5, Math.PI / 2, 'angry')); delR.forEach((d, i) => place(d, 2.4, -7.5 + i * 2.5, -Math.PI / 2, 'smug')); };
const SHOTS = {
  // 1 — plus de pain
  queue3(t, p){ M0(borderBakery, ...reds.slice(0, 4), ...citizens.slice(0, 4)); cloudsMove(t); BK(); reds.slice(0, 4).forEach((c, i) => place(c, -1.4, 0 + i * 1.7, Math.PI, 'scared')); citizens.slice(0, 4).forEach((c, i) => place(c, 1.4, 0 + i * 1.7, Math.PI, 'scared')); cam(V(0, 7.8, 21 - p), V(0, 3.2, -3), 44); sunFollow(V(0, 0, 0)); return {chipOverride: '🥖 PARTIE 3 : TOUJOURS 0 BAGUETTE'}; },
  baker_sad(t, p){ O0(baker2); place(baker2, 0, 500 + 1, 0, 'scared'); faceC(baker2, .4, 6.2 - p * .5, .5); return {bubble: '« Je fais quoi, moi ? »'}; },
  oven_cold(t, p){ O0(mayorL, mayorR); ovenGlow.visible = false; place(mayorL, -2.6, 500 - .6, .6, 'angry'); place(mayorR, 2.6, 500 - .6, -.6, 'angry'); cam(V(.2, 3.4, 500 + 7 - p * .6), V(0, 2.6, 500 - 2), 42); return {stamp: 'BLOQUÉ', chipOverride: 'IL FAUT UN ACCORD'}; },
  // 2 — le conclave
  lock_door(t, p){ M0(borderBakery, conclaveSign, padlock, mayorL, mayorR); cloudsMove(t); BK(); place(mayorL, -1.2, lerp(3, -1.6, p), Math.PI, 'angry'); place(mayorR, 1.2, lerp(3, -1.6, p), Math.PI, 'smug'); bWalk(mayorL, t); bWalk(mayorR, t + .5); cam(V(2, 5.2, 15 - p), V(0, 3.6, -3), 42); sunFollow(V(0, 0, -3)); return {chipOverride: 'COMME BAYROU EN 2025'}; },
  padlock_close(t, p){ M0(borderBakery, conclaveSign, padlock); BK(); padlock.rotation.z = Math.sin(t * 8) * .15 * (1 - p); cam(V(.3, 2.9, 4.6 - p * .4), V(.3, 2.7, -3), 40); sunFollow(V(0, 0, -3)); return {stamp: 'ON NE SORT PAS'}; },
  smoke_black(t, p){ M0(borderBakery, conclaveSign, padlock, chimneyM, puff3); cloudsMove(t); BK(); smoke3(SMOKE_BASE, t, false); cam(V(-4, 6, 16 - p), V(1, 6, -5), 42); sunFollow(V(0, 0, -5)); return {chipOverride: '⚫ FUMÉE NOIRE : PAS D\'ACCORD'}; },
  // 3 — le vrai conclave de 2025
  conf_board(t, p){ return Object.assign(brdS(confBoard, p), {chipOverride: 'ÇA, C\'EST VRAI'}); },
  delegate_leave(t, p){ M0(borderBakery, conclaveSign, delL[0]); BK(); place(delL[0], .3, lerp(-2.4, 3, p), 0, 'angry'); bWalk(delL[0], t, 1.2); delL[0].userData.armR.rotation.x = -2.6; cam(V(2.4, 4, 11), V(0, 3, -1), 42); sunFollow(V(0, 0, 0)); return {bubble: '« Je claque la porte ! »'}; },
  mayorL_face(t, p){ M0(mayorL); place(mayorL, 0, 4, .2, 'angry'); mayorL.userData.armL.rotation.x = -2.4 + Math.sin(t * 8) * .2; faceC(mayorL, .5, 6.2 - p * .5); return {bubble: '« C\'est leur faute ! »', chipOverride: 'LE MAIRE LFI'}; },
  mayorR_face(t, p){ M0(mayorR); place(mayorR, 0, 4, -.2, 'smug'); faceC(mayorR, -.5, 6.2 - p * .5); return {bubble: '« Non, la leur ! »', chipOverride: 'LE MAIRE RN'}; },
  // 4 — plan B : la CMP
  cmp_board(t, p){ return brdS(cmpBoard, p); },
  cmp_wide(t, p){ M0(cmpTable, ...delL, ...delR); CMP(); cam(V(.4, 9.5, 17 - p), V(0, 2.2, -1), 46); sunFollow(V(0, 0, 0)); return {chipOverride: 'PLAN B : 7 + 7'}; },
  delL_face(t, p){ M0(cmpTable, delL[3]); CMP(); place(delL[3], -2.4, 0, Math.PI / 2 - .5, 'angry'); delL[3].userData.armR.rotation.x = -1.8 + Math.sin(t * 9) * .3; faceC(delL[3], 2.6, 4.6 - p * .4, .3); return {bubble: '« Jamais ! »'}; },
  delR_face(t, p){ M0(cmpTable, delR[3]); CMP(); place(delR[3], 2.4, 0, -Math.PI / 2 + .5, 'smug'); delR[3].userData.armL.rotation.set(-1.2, 0, .6); faceC(delR[3], -2.6, 4.6 - p * .4, .3); return {bubble: '« Plutôt mourir ! »'}; },
  // 5 — les vraies CMP ratées
  cmp26_board(t, p){ return brdS(cmp26Board, p); },
  cmp27_board(t, p){ return Object.assign(brdS(cmp27Board, p), {chipOverride: 'LE 9 DÉCEMBRE DERNIER'}); },
  chrono_close(t, p){ M0(chrono, cmpTable, ...delL.slice(0, 3), ...delR.slice(0, 3)); CMP(); chrono.position.set(0, 4.4, 4); chrono.rotation.set(0, 0, 0); chrono.userData.hand.rotation.z = -p * Math.PI * 1.2; cam(V(.3, 5.2, 14 - p * .5), V(0, 3.6, 3), 42); sunFollow(V(0, 0, 4)); return {}; },
  rec_board(t, p){ return Object.assign(brdS(recBoard, p), {stamp: 'ÉCHEC'}); },
  // 6 — le 49.3 du boulanger
  baker_mad(t, p){ O0(baker2); place(baker2, 0, 500 + 1, 0, 'angry'); baker2.userData.armL.rotation.x = baker2.userData.armR.rotation.x = -2.8 + Math.sin(t * 10) * .2; faceC(baker2, -.4, 6.2 - p * .5, .5); return {bubble: '« Ça suffit ! »'}; },
  baker_knob(t, p){ O0(baker2); ovenGlow.visible = p > .6; place(baker2, .9, 500 - .7, -.5, 'angry'); baker2.userData.armR.rotation.x = -1.5; ovenRoom.userData.knob.rotation.z = -Math.min(1, p * 1.6) * Math.PI * .8; cam(V(-.6, 3.3, 500 + 4.6 - p * .4), V(.1, 2.7, 500 - 1.75), 42); return {stamp: '49.3'}; },
  oven_on(t, p){ O0(baker2); ovenGlow.visible = true; ovenGlow.material.color.setHSL(.07, 1, .5 + Math.sin(t * 8) * .05); place(baker2, 1.6, 500 + .4, -.4, 'happy'); cam(V(.4, 3.4, 500 + 7 - p * .6), V(0, 2.4, 500 - 2.2), 42); return {chipOverride: '🔥 LE FOUR S\'ALLUME'}; },
  // 7 — fumée blanche, et les maires crient
  smoke_white(t, p){ M0(borderBakery, conclaveSign, chimneyM, puff3, ...reds.slice(0, 3), ...citizens.slice(0, 3)); cloudsMove(t); BK(); smoke3(SMOKE_BASE, t, true); reds.slice(0, 3).forEach((c, i) => { place(c, -2.6 - i * 1.4, 2, 0, 'happy'); c.position.y = Math.abs(Math.sin(t * 8 + i)) * .3; }); citizens.slice(0, 3).forEach((c, i) => { place(c, 2.6 + i * 1.4, 2, 0, 'happy'); c.position.y = Math.abs(Math.sin(t * 8 + i)) * .3; });
    cam(V(-3, 6, 18 - p), V(1, 5, -4), 44); sunFollow(V(0, 0, -4)); return {chipOverride: '⚪ FUMÉE BLANCHE'}; },
  mayors_shout(t, p){ M0(mayorL, mayorR); place(mayorL, -1.1, 4, .35, 'shock'); place(mayorR, 1.1, 4, -.35, 'shock'); mayorL.userData.armL.rotation.x = mayorL.userData.armR.rotation.x = -2.8; mayorR.userData.armL.rotation.x = mayorR.userData.armR.rotation.x = -2.8; cam(V(0, 3.9, 12.8 - p * .6), V(0, 3.1, 4), 40 * punch(p)); sunFollow(V(0, 0, 4)); return {bubble: '« DÉNI DE DÉMOCRATIE ! »'}; },
  bread_back(t, p){ O0(baker2); ovenGlow.visible = true; breadsOn(); place(baker2, -1.4, 500 + .6, .3, 'happy'); cam(V(-2.6 + p * .6, 3.6, 500 + 9), V(-3.6, 2.8, 500 - 3), 44); return {chipOverride: '🥖 LE PAIN EST REVENU'}; },
  // 8 — question
  q_face(t, p){ M0(me); place(me, 0, 4, 0, 'smug'); me.userData.armR.rotation.x = -1.3; faceC(me, .4, 6.2 - p * .5); return {bubble: '« Et toi, tu dis quoi ? »'}; },
  end_card(t, p){ M0(); cloudsMove(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
