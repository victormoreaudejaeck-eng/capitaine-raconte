// ===================== Hallstatt : plans =====================
const HX = 1500;
const HE = (copy, ...x) => { hLook(copy); only(sky, copy ? HC : HO, ...x); };
const HDOC = (...x) => { look('pocket'); only(...x); scene.background = new THREE.Color(0x2a1f16); scene.fog = null; hemi.intensity = 2.0; hemi.color.set(0xfff0d8); };
const faceH = (p, side, dist, fov = 40) => { const s = p.scale.x, h = p.position, ry = p.rotation.y; const fx = Math.sin(ry), fz = Math.cos(ry), rx = Math.cos(ry), rz = -Math.sin(ry);
  cam(V(h.x + (fx * dist + rx * side) * 2.5 * s, h.y + 2.45 * s, h.z + (fz * dist + rz * side) * 2.5 * s), V(h.x, h.y + 2.15 * s, h.z), fov); sunFollow(V(h.x, 0, h.z)); };
const putH = (p, x, z, ry, mood = 'calm') => { p.position.set(x, 0, z); p.rotation.set(0, ry, 0); hMood(p, mood); };
const docH = (d, p) => { HDOC(d); d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0}; };
const walkH = (p, t, k = 0) => { p.position.y += Math.abs(Math.sin(t * 6 + k)) * .06; };
const GRD = 'rgba(255,210,170,.12)';
const SHOTS = {
  // 1 — accroche : la copie
  aerial_copy(t, p){ HE(true); cam(V(HX + 60 - p * 14, 34, 90), V(HX, 6, -2), 40); sunFollow(V(HX, 0, 0)); return {lower: ['HUIZHOU', 'sud de la Chine'], focusY: .5, band: .25, tilt: 5, grade: GRD}; },
  sign_copy(t, p){ HE(true, hTour[0]); putH(hTour[0], HX + 27, 13, -2.6, 'wow'); cam(V(HX + 31.5, 3.8, 24 - p), V(HX + 30, 3.3, 9), 40); sunFollow(V(HX + 30, 0, 9)); return {focusY: .5, band: .3, tilt: 3, grade: GRD}; },
  tourist_face(t, p){ HE(true, hTour[1]); putH(hTour[1], HX + 8, 10.5, .2, 'wow'); faceH(hTour[1], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GRD}; },
  // 2 — l'original
  map_doc(t, p){ return docH(hMap, p); },
  aerial_orig(t, p){ HE(false); cam(V(-50 + p * 14, 30, 95), V(0, 8, -8), 40); sunFollow(V(0, 0, 0)); return {lower: ['HALLSTATT', 'Autriche · UNESCO'], focusY: .5, band: .25, tilt: 5, grade: GRD}; },
  church_lake(t, p){ HE(false); cam(V(-10 - p * 3, 4, 34), V(-18, 10, 0), 42); sunFollow(V(-18, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GRD}; },
  resident_face(t, p){ HE(false, hRes[0]); putH(hRes[0], 4, 6.2, .15, 'calm'); faceH(hRes[0], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GRD}; },
  // 3 — juin 2011 : la nouvelle
  news_doc(t, p){ return docH(docNews, p); },
  residents_read(t, p){ HE(false, hRes[1], hRes[2], hNews); putH(hRes[1], 12.4, 5.2, .25, 'side'); putH(hRes[2], 14.2, 5.4, -.25, 'wow'); hNews.position.set(13.3, 1.95, 6.15); hNews.rotation.set(-.2, 0, 0); cam(V(13.6, 3.6, 11.5 - p * .6), V(13.3, 2.4, 5.4), 40); sunFollow(V(13, 0, 5)); return {date: 'juin 2011', focusY: .5, band: .3, tilt: 3, recon: true, grade: GRD}; },
  resident_shock(t, p){ HE(false, hRes[2]); putH(hRes[2], 14.2, 5.4, -.1, 'wow'); faceH(hRes[2], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true, grade: GRD}; },
  // 4 — le maire
  mayor_face(t, p){ HE(false, hMayor); putH(hMayor, 14, 4.5, .1, 'side'); faceH(hMayor, .25, 1.7 - p * .12); return {lower: ['ALEXANDER SCHEUTZ', 'maire de Hallstatt'], focusY: .45, band: .3, tilt: 3, recon: true, grade: GRD}; },
  mayor_square(t, p){ HE(false, hMayor, hRes[0], hRes[1]); putH(hMayor, 14, 4.5, 0, 'calm'); putH(hRes[0], 11.6, 5.6, .5, 'side'); putH(hRes[1], 16.4, 5.6, -.5, 'side2'); cam(V(14.5, 3.4, 13 - p), V(14, 2.4, 4), 42); sunFollow(V(14, 0, 3)); return {focusY: .5, band: .3, tilt: 3, recon: true, grade: GRD}; },
  // 5 — la copie, à Boluo
  copy_wide(t, p){ HE(true); cam(V(HX + 40 - p * 10, 10, 60), V(HX, 6, -4), 40); sunFollow(V(HX, 0, 0)); return {lower: ['BOLUO · HUIZHOU', 'Guangdong, Chine'], focusY: .5, band: .3, tilt: 4, grade: GRD}; },
  copy_church(t, p){ HE(true); cam(V(HX - 9 + p * 3, 4, 32), V(HX - 18, 10, 0), 42); sunFollow(V(HX - 18, 0, 0)); return {focusY: .5, band: .3, tilt: 3, grade: GRD}; },
  copy_houses(t, p){ HE(true, ...hTour.slice(2)); hTour.slice(2).forEach((w, i) => { putH(w, HX - 2 + p * 3 + i * 1.8, 5.6 + i * .4, Math.PI / 2, i ? 'calm' : 'wow'); walkH(w, t, i); }); cam(V(HX + 9, 3.2, 8.8), V(HX + 2, 2.8, 5.5), 42); sunFollow(V(HX, 0, 3)); return {focusY: .5, band: .3, tilt: 3, grade: GRD}; },
  // 6 — juin 2012 : l'inauguration
  open_doc(t, p){ return docH(docOpen, p); },
  ribbon(t, p){ HE(true, hRibbon, hMayor, hDev, ...hTour.slice(0, 2)); hRibbon.position.set(HX + 14, 0, 6); const cut = p > .55; hRibbon.userData.L.rotation.z = cut ? -.9 : 0; hRibbon.userData.R.rotation.z = cut ? .9 : 0; hRibbon.userData.L.position.set(cut ? -2.2 : -1.3, cut ? 1.0 : 1.6, 0); hRibbon.userData.R.position.set(cut ? 2.2 : 1.3, cut ? 1.0 : 1.6, 0); hRibbon.userData.bow.visible = !cut;
    putH(hMayor, HX + 13, 4.6, .15, cut ? 'wow' : 'calm'); putH(hDev, HX + 15, 4.6, -.15, 'calm'); putH(hTour[0], HX + 9.5, 8.5, .6, 'wow'); putH(hTour[1], HX + 18.5, 8.5, -.6, 'wow'); cam(V(HX + 14, 3.8, 15.5 - p), V(HX + 14, 2.6, 5), 42); sunFollow(V(HX + 14, 0, 5)); return {date: 'juin 2012', focusY: .5, band: .3, tilt: 3, recon: true, grade: GRD}; },
  mayor_proud(t, p){ HE(true, hMayor); putH(hMayor, HX + 13, 4.6, .15, 'calm'); faceH(hMayor, .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, recon: true, grade: GRD}; },
  accord_close(t, p){ HDOC(hAccord); hAccord.position.set(0, 0, 0); hAccord.rotation.set(0, 0, 0); cam(V(.05, 0, 2.9 - p * .25), V(0, 0, 0), 40); return {tilt: 0, recon: true}; },
  // 7 — les touristes chez l'original
  tourists_orig(t, p){ HE(false, ...hTour); hTour.forEach((w, i) => { putH(w, -8.5 + i * 2.1 + p * 1.2, 6 + (i % 2) * 1.2, .45, i % 2 ? 'wow' : 'calm'); walkH(w, t, i); }); cam(V(-2, 3.4, 15 - p), V(-5, 2.6, 6), 42); sunFollow(V(-6, 0, 5)); return {lower: ["AUJOURD'HUI", 'les touristes viennent voir l\'original'], focusY: .5, band: .3, tilt: 3, grade: GRD}; },
  tourist_selfie(t, p){ HE(false, hTour[3]); putH(hTour[3], -12, 9, .35, 'wow'); faceH(hTour[3], .25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GRD}; },
  // 8 — question
  q_face(t, p){ HE(false, hRes[0]); putH(hRes[0], 2, 6.2, -.2, 'side'); faceH(hRes[0], -.25, 1.7 - p * .12); return {focusY: .45, band: .3, tilt: 3, grade: GRD}; },
  vrai_hal(t, p){ HE(false); cam(V(-70 + p * 15, 45, 110), V(0, 6, -10), 40); sunFollow(V(0, 0, 0)); return {vrai: true, focusY: .5, band: .3, tilt: 5, grade: GRD}; },
  brand_hal(t, p){ HE(false); cam(V(-120, 90, 220 + p * 10), V(0, 0, -30), 38); sunFollow(V(0, 0, 0)); return {brand: true, focusY: .5, band: .2, tilt: 7, grade: GRD}; },
};
