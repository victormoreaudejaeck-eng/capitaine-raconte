// ===================== « ET C'EST VRAI » : Nagoro (Japon), le village des poupées =====================
let ngs = 29; const ngr = () => (ngs = (ngs * 16807) % 2147483647) / 2147483647;
const NG = new THREE.Group(); scene.add(NG);
const NGT = noiseTex(256, 256, '#7a9a4a', ['#6a8a3e', '#8aa85a', '#5e7e36'], 4000, 3); NGT.wrapS = NGT.wrapT = THREE.RepeatWrapping; NGT.repeat.set(120, 120);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), vstd(0xffffff, {map: NGT, roughness: 1})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; NG.add(g);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(5, 180), vstd(0x8a8a86)); road.rotation.x = -Math.PI / 2; road.position.set(0, .02, 0); road.receiveShadow = true; NG.add(road);
  // montagnes boisées, loin du village
  for (let i = 0; i < 22; i++){ const a = -Math.PI * .15 - i / 21 * Math.PI * 1.25, r = 280 + ngr() * 90, h = 70 + ngr() * 50, w = 90 + ngr() * 50; const m = new THREE.Mesh(new THREE.ConeGeometry(w, h, 7, 2), vstd([0x7a9a66, 0x86a470, 0x6e8e5c][i % 3], {flatShading: true})); m.position.set(Math.cos(a) * r, h / 2 - 6, Math.sin(a) * r); NG.add(m); }
  // maisons japonaises
  for (const [x, z, ry] of [[-14, -8, .1], [-16, 12, -.1], [-29, 0, .05], [14, -26, 0], [16, 30, .1], [-14, 36, 0], [30, -34, -.1], [-30, -30, .1], [32, 22, 0]]){ const h = new THREE.Group(); h.position.set(x, 0, z); h.rotation.y = ry; NG.add(h);
    const base = new THREE.Mesh(new THREE.BoxGeometry(7, 1, 5.6), vstd(0x6a4a30)); base.position.y = .5; h.add(base); const wall = new THREE.Mesh(new THREE.BoxGeometry(7, 2.6, 5.6), vstd(0xefe8d8)); wall.position.y = 2.3; wall.castShadow = true; h.add(wall);
    for (const xx of [-2.2, 0, 2.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 3.6, .2), vstd(0x5a3a22)); p.position.set(xx, 1.8, 2.85); h.add(p); }
    const roof = new THREE.Mesh(roofGeo(7.6, 6.2, 2.2), vstd(0x3a4250, {side: THREE.DoubleSide})); roof.position.y = 3.6; roof.rotation.y = Math.PI / 2; roof.castShadow = true; h.add(roof); } }
// banc, arrêt de bus, champ
const bench = new THREE.Group(); NG.add(bench); bench.position.set(-5, 0, 4); bench.rotation.y = Math.PI / 2;
{ const s = new THREE.Mesh(new THREE.BoxGeometry(4.4, .12, .7), vstd(0x8a6a44)); s.position.y = .6; bench.add(s); const f = new THREE.Mesh(new THREE.BoxGeometry(4.4, .55, .08), vstd(0x7a5a38)); f.position.set(0, .3, .34); bench.add(f); }
const stop = new THREE.Group(); NG.add(stop); stop.position.set(-5, 0, 20); stop.rotation.y = Math.PI / 2;
{ const back = new THREE.Mesh(new THREE.BoxGeometry(5, 2.8, .15), vstd(0xb8a888)); back.position.set(0, 1.4, -1.2); stop.add(back); const roof = new THREE.Mesh(new THREE.BoxGeometry(5.6, .15, 2.8), vstd(0x6a4a30)); roof.position.set(0, 2.9, -.1); stop.add(roof);
  for (const x of [-2.5, 2.5]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.15, 2.9, .15), vstd(0x5a3a22)); p.position.set(x, 1.45, .9); stop.add(p); }
  const s = new THREE.Mesh(new THREE.BoxGeometry(4.4, .12, .7), vstd(0x8a6a44)); s.position.set(0, .6, -.6); stop.add(s); const f = new THREE.Mesh(new THREE.BoxGeometry(4.4, .55, .08), vstd(0x7a5a38)); f.position.set(0, .3, -.26); stop.add(f);
  const sg = new THREE.Mesh(new THREE.CircleGeometry(.5, 20), vstd(0xffffff, {map: canvasTex(200, 200, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 200, 200); c.fillStyle = '#1a5a9a'; c.beginPath(); c.arc(100, 100, 96, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '900 40px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('BUS', 100, 90); c.font = '700 30px "DejaVu Sans", sans-serif'; c.fillText('NAGORO', 100, 135); })})); sg.position.set(3.2, 3, 1); stop.add(sg);
  const sp = new THREE.Mesh(new THREE.BoxGeometry(.1, 3, .1), vstd(0x888888)); sp.position.set(3.2, 1.5, .95); stop.add(sp); }
const field = new THREE.Mesh(new THREE.PlaneGeometry(18, 24), vstd(0xffffff, {map: canvasTex(256, 256, (c) => { c.fillStyle = '#7a5a3a'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 16; i++){ c.fillStyle = i % 2 ? '#6a4a2e' : '#5a8a3a'; c.fillRect(i * 16, 0, 8, 256); } }), roughness: 1})); field.rotation.x = -Math.PI / 2; field.position.set(21, .03, 0); NG.add(field);
// école
const school = new THREE.Group(); NG.add(school); school.position.set(-24, 0, -18); school.rotation.y = Math.PI / 2 - .3;
{ const b = new THREE.Mesh(new THREE.BoxGeometry(16, 7, 7), vstd(0xf2efe6)); b.position.y = 3.5; b.castShadow = true; school.add(b); const r = new THREE.Mesh(new THREE.BoxGeometry(16.8, .4, 7.8), vstd(0x2a4a6a)); r.position.y = 7.2; school.add(r);
  for (let i = 0; i < 6; i++) for (const y of [2, 5]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.3), vstd(0x6a8aa8)); w.position.set(-6.2 + i * 2.5, y, 3.52); school.add(w); }
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.1), vstd(0xffffff, {map: canvasTex(700, 110, (c) => { c.fillStyle = '#f6f0e1'; c.fillRect(0, 0, 700, 110); c.fillStyle = '#2a2018'; c.font = '700 64px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('ÉCOLE DE NAGORO', 350, 80); })})); sg.position.set(0, 6.5, 3.53); school.add(sg); }
// bus qui part
const nbus = new THREE.Group(); scene.add(nbus);
{ const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.8, 8), vstd(0xf2f2ea)); b.position.y = 1.9; b.castShadow = true; nbus.add(b); const st = new THREE.Mesh(new THREE.BoxGeometry(2.64, .5, 8.04), vstd(0x2e8a5a)); st.position.y = 1.2; nbus.add(st);
  for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.BoxGeometry(.04, .9, 6.6), vstd(0x3a4a5a)); w.position.set(s * 1.32, 2.5, 0); nbus.add(w); }
  for (const [x, z] of [[-1.3, 2.8], [1.3, 2.8], [-1.3, -2.8], [1.3, -2.8]]){ const wh = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .3, 16), vstd(0x1a1a1a)); wh.rotation.z = Math.PI / 2; wh.position.set(x, .5, z); nbus.add(wh); } }
// la salle de classe (intérieur, à l'écart)
const CLASS = new THREE.Group(); scene.add(CLASS); CLASS.position.set(400, 0, 0);
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), vstd(0xb08a5a)); fl.rotation.x = -Math.PI / 2; CLASS.add(fl);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), vstd(0xe8e0cc)); bw.position.set(0, 3, -6); CLASS.add(bw);
  const bb = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.6), vstd(0xffffff, {map: canvasTex(700, 260, (c) => { c.fillStyle = '#2f4a3a'; c.fillRect(0, 0, 700, 260); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.font = '700 56px "DejaVu Serif", serif'; c.fillStyle = 'rgba(255,255,255,.85)'; c.textAlign = 'center'; c.fillText('1 + 1 = 2', 220, 120); c.beginPath(); c.arc(520, 120, 50, 0, 7); c.stroke(); for (let i = 0; i < 8; i++){ c.beginPath(); c.moveTo(520 + Math.cos(i) * 60, 120 + Math.sin(i) * 60); c.lineTo(520 + Math.cos(i) * 80, 120 + Math.sin(i) * 80); c.stroke(); } })})); bb.position.set(0, 3.2, -5.95); CLASS.add(bb);
  const sw = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), vstd(0xe8e0cc)); sw.rotation.y = Math.PI / 2; sw.position.set(-8, 3, 1); CLASS.add(sw);
  for (let i = 0; i < 3; i++){ const w = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), new THREE.MeshBasicMaterial({color: 0xfff6dc})); w.rotation.y = Math.PI / 2; w.position.set(-7.95, 3, -3 + i * 4); CLASS.add(w); }
  CLASS.userData.desks = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++){ const d = new THREE.Group(); d.position.set(-3 + i * 3, 0, -1 + j * 3.2); CLASS.add(d); const top = new THREE.Mesh(new THREE.BoxGeometry(1.6, .1, 1), vstd(0xc8a070)); top.position.y = 1.1; d.add(top); const fr = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, .08), vstd(0x9a7a50)); fr.position.set(0, .6, .46); d.add(fr); CLASS.userData.desks.push(d); } }
// figurines : visage de poupée (tissu, yeux brodés)
const DFACE = canvasTex(256, 256, (c) => { c.fillStyle = '#f2dcc0'; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(232,140,140,.55)'; for (const x of [70, 186]){ c.beginPath(); c.arc(x, 160, 22, 0, 7); c.fill(); } c.fillStyle = '#1e1a18'; for (const x of [92, 164]){ c.beginPath(); c.ellipse(x, 118, 9, 12, 0, 0, 7); c.fill(); } c.strokeStyle = '#3a2a22'; c.lineWidth = 4; for (const x of [92, 164]){ c.beginPath(); c.moveTo(x - 16, 92); c.lineTo(x + 16, 90); c.stroke(); } c.strokeStyle = '#b03a3a'; c.lineWidth = 5; c.beginPath(); c.moveTo(112, 190); c.quadraticCurveTo(128, 198, 144, 190); c.stroke(); });
function doll(coat, o = {}){ const d = ancien({coat}); d.userData.faceM.map = DFACE; d.userData.head.material[0].color.set(0xf2dcc0); d.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)){ c.material = vstd(o.hair ?? 0x3a3028); if (o.noBun && Math.abs(r - .16) < .001) c.visible = false; } });
  if (o.straw){ const h = new THREE.Mesh(new THREE.ConeGeometry(.9, .45, 20), vstd(0xd8b860)); h.position.y = 2.75; d.add(h); }
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .24, 18), vstd(o.cap)); h.position.y = 2.66; d.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.58, .45); d.add(v); }
  if (o.towel){ const t = new THREE.Mesh(new THREE.TorusGeometry(.4, .07, 8, 20), vstd(0xffffff)); t.rotation.x = Math.PI / 2; t.position.y = 2.45; d.add(t); }
  if (o.scale) d.scale.setScalar(o.scale); return d; }
const DCOL = [0x4a6a9a, 0x9a4a4a, 0x6a8a5a, 0xb08a4a, 0x7a5a8a, 0x5a7a7a, 0xa86a4a, 0x3a4a6a];
const dolls = Array.from({length: 16}, (_, i) => doll(DCOL[i % 8], {straw: i % 4 === 1, cap: i % 4 === 3 ? [0x2a4a7a, 0xc84a3a][i % 2] : 0, towel: i % 4 === 2, hair: [0x3a3028, 0xd0d0d0, 0x5a4030][i % 3], noBun: i % 2 === 0}));
const father = doll(0x5a5a4a, {straw: true, hair: 0xd8d8d8, noBun: true});
const kids = Array.from({length: 6}, (_, i) => doll([0xc84a3a, 0x2a5a9a, 0x3a8a5a][i % 3], {cap: 0xf2c430, hair: 0x2a2018, noBun: true, scale: .72}));
// habitants d'autrefois + Ayano
const folkN = [0x4a5a7a, 0x8a5a3a, 0x5a7a5a, 0x7a4a5a, 0x6a6a7a].map(c => ancien({coat: c}));
const ayano = ancien({coat: 0x8a6a9a}); { const ap = new THREE.Mesh(new THREE.PlaneGeometry(.7, .9), vstd(0xe8d8b0, {side: THREE.DoubleSide})); ap.position.set(0, 1.05, .44); ayano.add(ap); }
const suitcase = new THREE.Mesh(new THREE.BoxGeometry(.7, .5, .25), vstd(0x7a4a2a)); scene.add(suitcase);
// oiseaux
const birds = Array.from({length: 7}, () => { const b = new THREE.Group(); const bd = new THREE.Mesh(new THREE.SphereGeometry(.18, 8, 6), vstd(0x2a2a2a)); bd.scale.set(1, .7, 1.5); b.add(bd); for (const s of [-1, 1]){ const w = new THREE.Mesh(new THREE.BoxGeometry(.5, .03, .22), vstd(0x2a2a2a)); w.position.x = s * .3; b.add(w); } scene.add(b); return b; });
// documents
const nDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const ngMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('JAPON', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,90,.35)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3;
  const isl = (pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill(); c.stroke(); };
  isl([[600, 230], [700, 260], [690, 360], [610, 360], [570, 300]]);
  isl([[560, 420], [620, 450], [600, 560], [520, 650], [430, 720], [330, 760], [250, 790], [230, 750], [320, 700], [420, 640], [500, 560], [540, 480]]);
  isl([[330, 800], [420, 790], [430, 840], [340, 860]]);
  isl([[190, 820], [250, 840], [240, 940], [170, 950], [160, 870]]);
  c.fillStyle = '#2a2018'; c.font = '700 36px "DejaVu Serif", serif'; c.beginPath(); c.arc(560, 600, 10, 0, 7); c.fill(); c.fillText('Tokyo', 640, 610); c.beginPath(); c.arc(400, 720, 10, 0, 7); c.fill(); c.fillText('Osaka', 430, 690);
  c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('Shikoku', 380, 920); c.fillStyle = '#c8102e'; c.beginPath(); c.arc(380, 828, 14, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Nagoro', 300, 1010); }), roughness: .9})); scene.add(ngMap);
const docAyano = nDoc('TSUKIMI AYANO', 'retour au village', [['2002', 'elle quitte Osaka'], ['1er épouvantail', 'à l\'image de son père'], ['grandeur nature', 'pour chaque voisin']], 'parti ou décédé');
const docSchool = nDoc('L\'ÉCOLE', 'de Nagoro', [['2012', 'fermeture'], ['2', 'derniers élèves'], ['poupées', 'dans les classes']], 'des écoliers en tissu');
const docPopN = nDoc('NAGORO', 'habitants et poupées', [['≈ 300', 'habitants autrefois'], ['< 30', "habitants aujourd'hui"], ['≈ 350', 'poupées']], 'plus de 10 poupées par habitant');
ALL.push(NG, nbus, CLASS, ...dolls, father, ...kids, ...folkN, ayano, suitcase, ...birds, ngMap, docAyano, docSchool, docPopN);
function nLook(){ look('day'); setSky('nagoro', 40, 160, 3, 1.4, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff4e0); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8aa060); scene.fog = new THREE.Fog(0xdfe8ee, 180, 900); bloom.strength = .06; scene.environment = null; }
