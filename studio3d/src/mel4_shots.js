// ===================== Mélenchon partie 4 : plans =====================
const M4 = (...x) => { mLook(false); only(sky, town, clouds, ...x); rich.scale.setScalar(1); setDest('milieu'); setDays('d182'); cars.forEach((c, i) => { c.position.set(i % 2 ? 7.6 : -7.6, 0, [-6, 14, 46, 58][i]); c.rotation.set(0, 0, 0); }); };
const cloudsMove4 = t => clouds.children.forEach(c => { c.position.x = ((c.userData.x0 ?? (c.userData.x0 = c.position.x)) + t * 3) % 500 - 250; });
function pl(p, x, z, ry = 0, mood){ bRest(p); p.position.set(x, 0, z); p.rotation.set(0, ry, 0); if (mood) bMood(p, mood); }
function cu4(p, t, pr, mood, x = 0, z = 20, d = 6.3, ry = 0){ const hat = tops.includes(p), ty = hat ? 3.95 : 3.6; if (hat) d = Math.max(d, 7.8); pl(p, x, z, ry, mood); p.userData.head.rotation.y = Math.sin(t * 2) * .08; cam(V(x + .4, ty + .35, z + d - pr * .3), V(x, ty, z), 40); sunFollow(V(x, 0, z)); }
function brd4(k, pr, z = 2){ board3.position.set(0, 0, z); board3.rotation.y = 0; setB3(k); cam(V(.3, 4.6, z + 16.5 - pr * .6), V(0, 4.4, z), 40); sunFollow(V(0, 0, z + 2)); }
function tops4(n, cx, cz, ry, mood, gap = 2.1){ tops.slice(0, n).forEach((b, i) => pl(b, cx + (i % 3 - 1) * gap, cz + Math.floor(i / 3) * 1.8, ry, mood)); }
function bus4(z){ bus.position.set(2.2, 0, z); bus.rotation.y = 0; }
const SHOTS = {
  // 1 — la ville marche
  town_wide4(t, p){ M4(milieu, rich, bakerW, nurse); cloudsMove4(t); milieu.position.set(-4, 0, 40); milieu.rotation.y = 0; pl(rich, -1.4, 43 + p * 2, 0, 'happy'); bWalk(rich, t, .7); pl(bakerW, 2, 44, -.3, 'happy'); pl(nurse, 4, 44.5, -.4, 'happy'); cam(V(26 - p * 6, 22 - p * 4, 80), V(-2, 3, 38), 42); sunFollow(V(0, 0, 40)); return {chipOverride: '⚖️ PARTIE 4 : 182 JOURS'}; },
  trio4(t, p){ M4(bakerW, nurse, rich); [bakerW, rich, nurse].forEach((f, i) => { pl(f, -2.2 + i * 2.2, 20 + (i === 1 ? .4 : 0), [.3, 0, -.3][i], 'happy'); f.position.y = Math.abs(Math.sin(t * 6 + i)) * .2; }); cam(V(.3, 4.4, 29.5 - p * .6), V(0, 3.4, 20), 40); sunFollow(V(0, 0, 20)); return {bubble: 'ÇA MARCHE !'}; },
  bern_proud4(t, p){ M4(rich); cu4(rich, t, p, 'happy'); rich.userData.armR.rotation.x = -1.4; return {bubble: 'CHACUN SELON SES MOYENS !'}; },
  // 2 — le bus revient
  bus_arrive4(t, p){ M4(bus); bus4(76 - p * 24); bus.rotation.y = Math.PI; cam(V(-3.5, 4.2, 30), V(1.5, 2.6, 56), 42); sunFollow(V(0, 0, 50)); return {chipOverride: '🚌 LE BUS REVIENT'}; },
  tops_love(t, p){ M4(...tops); tops4(6, 0, 18.5, 0, 'happy'); tops.forEach((b, i) => { b.userData.armL.rotation.x = b.userData.armR.rotation.x = -2.2 - Math.sin(t * 6 + i) * .3; }); cam(V(0, 4.6, 31 - p * .8), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '😍 ILS ADORENT'}; },
  top_face4(t, p){ M4(tops[0]); cu4(tops[0], t, p, 'happy'); tops[0].userData.armR.rotation.x = -1.5; return {bubble: 'ON PREND TOUT !'}; },
  // 3 — 182 jours
  counter_wide(t, p){ M4(dayCounter, ...tops.slice(0, 3)); dayCounter.position.set(0, 0, 14); dayCounter.rotation.y = 0; pl(tops[0], -3, 19.5, Math.PI - .4, 'smug'); pl(tops[1], 3, 19.5, Math.PI + .4, 'smug'); pl(tops[2], 0, 20, 0, 'happy'); tops[2].visible = false; cam(V(.4, 6.4, 31 - p), V(0, 4.4, 15), 40); sunFollow(V(0, 0, 16)); return {chipOverride: '📅 UNE SEULE CONDITION'}; },
  counter_close(t, p){ M4(dayCounter); dayCounter.position.set(0, 0, 14); dayCounter.rotation.y = 0; cam(V(.2, 4.4, 21 - p * .6), V(0, 4.4, 14), 40); sunFollow(V(0, 0, 14)); return {stamp: 'PAS UN DE PLUS'}; },
  bern_shock4(t, p){ M4(rich); cu4(rich, t, p, 'shock'); return {bubble: '182 JOURS ?!'}; },
  // 4 — le domicile fiscal
  days_board(t, p){ M4(board3); brd4('days', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  tops_whisper4(t, p){ M4(tops[4], tops[5]); pl(tops[4], -1.1, 20, .5, 'smug'); pl(tops[5], 1.1, 20, -.5, 'happy'); tops[4].userData.head.rotation.y = .3; cam(V(.3, 4.3, 28.4 - p * .4), V(0, 3.9, 20), 40); sunFollow(V(0, 0, 20)); return {bubble: '183, ON PAIE. 182, ON PROFITE.'}; },
  top_count(t, p){ M4(tops[3]); cu4(tops[3], t, p, 'smug'); tops[3].userData.armL.rotation.x = -1.5 - Math.abs(Math.sin(t * 6)) * .2; return {bubble: '182… PILE.'}; },
  // 5 — le code des impôts
  bern_book(t, p){ M4(rich, cgi); cu4(rich, t, p, 'smug'); cgi.position.set(.75, 2.9, 20.7); cgi.rotation.set(-.15, -.2, 0); rich.userData.armR.rotation.x = -1.2; return {bubble: 'PAS SI VITE.'}; },
  crit_board(t, p){ M4(board3); brd4('crit', p); return {}; },
  tops_shock4(t, p){ M4(...tops); tops4(6, 0, 18.5, 0, 'shock'); cam(V(0, 4.6, 30 - p * .4), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '😱 UN SEUL SUFFIT'}; },
  bern_point(t, p){ M4(rich); cu4(rich, t, p, 'angry'); rich.userData.armR.rotation.x = -1.6 + Math.sin(t * 7) * .15; return {bubble: 'UN SEUL CRITÈRE SUFFIT !'}; },
  // 6 — la menace
  top_threat(t, p){ M4(tops[2]); cu4(tops[2], t, p, 'angry'); tops[2].userData.armR.rotation.x = -2.4 + Math.sin(t * 8) * .2; return {bubble: 'ALORS ON PART !'}; },
  cae_board(t, p){ M4(board3); brd4('cae', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  bern_smile4(t, p){ M4(rich); cu4(rich, t, p, 'smug'); return {bubble: '350. AU PIRE.'}; },
  tops_angry(t, p){ M4(...tops); tops4(6, 0, 18.5, 0, 'angry'); tops.forEach((b, i) => { b.userData.armR.rotation.x = -2.2 + Math.sin(t * 9 + i) * .3; }); cam(V(0, 4.6, 31 - p * .8), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🧳 MENACE DE DÉPART'}; },
  // 7 — le budget 2027
  tops_phone(t, p){ M4(tops[1], phone4); cu4(tops[1], t, p, 'side'); tops[1].userData.armR.rotation.x = -2.5; tops[1].userData.armR.rotation.z = .35; phone4.position.set(.62, 3.85, 20.35); phone4.rotation.set(0, -.3, 0); return {bubble: 'ALLÔ, PARIS ?'}; },
  ps_board(t, p){ M4(board3); brd4('ps', p); return {}; },
  budget_board(t, p){ M4(board3); brd4('budget', p); return {chipOverride: '✅ C\'EST VRAI'}; },
  tops_cheer4(t, p){ M4(...tops); tops4(6, 0, 18.5, 0, 'happy'); tops.forEach((b, i) => { b.position.y = Math.abs(Math.sin(t * 8 + i)) * .5; b.userData.armL.rotation.x = b.userData.armR.rotation.x = -2.8; }); cam(V(0, 4.6, 31 - p * .8), V(0, 3.6, 19.5), 40); sunFollow(V(0, 0, 20)); return {chipOverride: '🥳 SANS LA TAXE'}; },
  // 8 — départ, et ceux qui restent
  tops_bus4(t, p){ M4(bus, ...tops.slice(0, 4)); bus4(30); tops.slice(0, 4).forEach((b, i) => { pl(b, -.2 - i * 1.6, 34 - p * 2 + i * .8, Math.PI / 2 + .3, 'smug'); bWalk(b, t + i, .8); }); cam(V(-10, 5, 49 - p), V(-1, 3.4, 34), 42); sunFollow(V(0, 0, 33)); return {chipOverride: '🚌 RETOUR AU BUS'}; },
  bus_leave4(t, p){ M4(bus, driver); bus.position.set(2.2, 0, 26 - p * 12); bus.rotation.y = Math.PI; pl(driver, -2.2, 36, Math.PI * .8, 'neutral'); cam(V(-5, 4.2, 46), V(0, 2.6, 28), 42); sunFollow(V(0, 0, 30)); return {chipOverride: '👋 À DEMAIN… POUR UN JOUR'}; },
  counter365(t, p){ M4(dayCounter, bakerW); dayCounter.position.set(0, 0, 14); dayCounter.rotation.y = 0; setDays('d365'); pl(bakerW, 3.4, 16.5, -.4, 'happy'); cam(V(.8, 4.6, 28 - p * .6), V(.6, 4, 14.5), 40); sunFollow(V(0, 0, 15)); return {chipOverride: '🥖 LA BOULANGÈRE : 365'}; },
  baker_face4(t, p){ M4(bakerW); cu4(bakerW, t, p, 'happy'); return {bubble: 'ET MOI, JE PAIE.'}; },
  // 9 — question
  q4(t, p){ M4(board3, rich); brd4('question4', p); pl(rich, 3.4, 7.5, -.5, 'side'); return {}; },
  end_card(t, p){ M4(); cloudsMove4(t); cam(V(40 + p * 10, 50, 70), V(0, 0, 0), 40); sunFollow(V(0, 0, 0)); return {endcard: true}; },
};
