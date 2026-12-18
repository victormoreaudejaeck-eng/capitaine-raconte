// ===================== « ET C'EST VRAI » : Hallstatt, le village autrichien copié en Chine =====================
let hls = 23; const hlr = () => (hls = (hls * 16807) % 2147483647) / 2147483647;
const HGRASS = noiseTex(256, 256, '#6f9a4a', ['#5e8a3e', '#82aa58', '#6a9446'], 4000, 3); HGRASS.wrapS = HGRASS.wrapT = THREE.RepeatWrapping; HGRASS.repeat.set(60, 60);
const HWATER = vstd(0x3f7f9a, {roughness: .12, metalness: .25});
const HCOLS = [0xf6f2ea, 0xf2e2b0, 0xeec8b8, 0xe8d8a8, 0xf4f0e0, 0xd8e4ee, 0xf0c890];
const HROOF = [0x6a4a3a, 0x5a5a62, 0x7a3a2a, 0x4a4a50];
function hVillage(copy){ const G = new THREE.Group(); scene.add(G); const R = (() => { let s = 23; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const g = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), vstd(0xffffff, {map: HGRASS, roughness: 1})); g.rotation.x = -Math.PI / 2; g.position.y = -.05; G.add(g);
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(900, 500), HWATER); lake.rotation.x = -Math.PI / 2; lake.position.set(0, .02, 258); G.add(lake);
  // quai
  const quay = new THREE.Mesh(new THREE.BoxGeometry(120, .8, 4), vstd(0xb8b0a0)); quay.position.set(0, .2, 7); G.add(quay);
  // montagnes (l'original : hautes et raides ; la copie : collines)
  const mh = copy ? .35 : 1;
  for (let i = 0; i < 16; i++){ const x = -300 + i * 40 + R() * 20, z = -150 - R() * 110; const h = (150 + R() * 130) * mh, w = 55 + R() * 35; const cg = new THREE.ConeGeometry(w, h, 7, 3); const pa = cg.attributes.position; const col = [];
    for (let k = 0; k < pa.count; k++){ const y = pa.getY(k); const c = (!copy && y > h * .28) ? new THREE.Color(0xf2f4f8) : (y > -h * .2 ? new THREE.Color(copy ? 0x5a8a4a : 0x6a7a6a) : new THREE.Color(copy ? 0x4a7a3a : 0x3e5a3a)); col.push(c.r, c.g, c.b); }
    cg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); cg.computeVertexNormals(); const m = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .9, flatShading: true})); m.position.set(x, h / 2 - 4, z); G.add(m); }
  // pente boisée derrière le village
  const slope = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12), vstd(copy ? 0x5a8a4a : 0x4a6a3a)); slope.scale.set(110, copy ? 18 : 45, 40); slope.position.set(0, -4, -75); G.add(slope);
  // maisons étagées
  const houses = []; for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++){ const x = -40 + i * 9.5 + (row % 2) * 4 + (R() - .5) * 1.5, z = 1 - row * 8, y = row * 3.2; if (row === 0 && x > -24 && x < -12) continue;
      const w = 5 + R() * 1.5, d = 5.5, h = 6 + R() * 3; const hg = new THREE.Group(); hg.position.set(x, y, z); G.add(hg);
      if (y > 0){ const t = new THREE.Mesh(new THREE.BoxGeometry(w + 1, y + .2, d + 1), vstd(0xa8a090)); t.position.y = -y / 2; hg.add(t); }
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(HCOLS[(row * 9 + i) % HCOLS.length])); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; hg.add(b);
      const rf = new THREE.Mesh(roofGeo(w + .8, d + .8, 3.4), vstd(HROOF[i % 4], {side: THREE.DoubleSide})); rf.position.y = h; rf.rotation.y = Math.PI / 2; hg.add(rf);
      for (let f = 0; f < 2; f++) for (const wx of [-w * .25, w * .25]){ const wn = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), vstd(0x5a7a9a, {roughness: .3})); wn.position.set(wx, 2.2 + f * 2.6, d / 2 + .02); hg.add(wn); const sh = new THREE.Mesh(new THREE.PlaneGeometry(.35, 1.2), vstd(0x3a6a3a)); sh.position.set(wx - .65, 2.2 + f * 2.6, d / 2 + .02); hg.add(sh); }
      const bal = new THREE.Mesh(new THREE.BoxGeometry(w * .8, .9, .5), vstd(0x7a5434)); bal.position.set(0, 3.5, d / 2 + .25); hg.add(bal);
      const fl = new THREE.Mesh(new THREE.BoxGeometry(w * .7, .3, .3), vstd(0xd8302a)); fl.position.set(0, 4.05, d / 2 + .4); hg.add(fl);
      houses.push(hg); }
  // l'église au clocher pointu, au bord de l'eau
  const ch = new THREE.Group(); ch.position.set(-18, 0, 1); G.add(ch);
  { const nave = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 10), vstd(0xf6f4ee)); nave.position.set(2.5, 3, -2); ch.add(nave); const nr = new THREE.Mesh(roofGeo(6.6, 10.6, 3), vstd(0x5a5a62, {side: THREE.DoubleSide})); nr.position.set(2.5, 6, -2); nr.rotation.y = Math.PI / 2; ch.add(nr);
    const tw = new THREE.Mesh(new THREE.BoxGeometry(3.4, 14, 3.4), vstd(0xf8f6f0)); tw.position.y = 7; tw.castShadow = true; ch.add(tw);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(2.6, 9, 4), vstd(0x3a4a5a)); sp.position.y = 18.5; sp.rotation.y = Math.PI / 4; sp.castShadow = true; ch.add(sp);
    const cl = new THREE.Mesh(new THREE.CircleGeometry(.8, 20), vstd(0x2a2a2a)); cl.position.set(0, 11, 1.72); ch.add(cl); const cf = new THREE.Mesh(new THREE.CircleGeometry(.7, 20), vstd(0xf2e0a0)); cf.position.set(0, 11, 1.73); ch.add(cf); }
  // la place du marché et sa colonne
  const sq = new THREE.Mesh(new THREE.CircleGeometry(6, 30), vstd(0xc8c0b0)); sq.rotation.x = -Math.PI / 2; sq.position.set(14, .05, 1.5); G.add(sq);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.35, .5, 6, 12), vstd(0xe8e2d4)); col.position.set(14, 3, 1.5); G.add(col); const top = new THREE.Mesh(new THREE.SphereGeometry(.6, 12, 10), vstd(0xc8a040)); top.position.set(14, 6.4, 1.5); G.add(top);
  // barques
  for (let i = 0; i < 4; i++){ const bt = new THREE.Mesh(new THREE.BoxGeometry(4, .6, 1.4), vstd(0x7a5434)); bt.position.set(-30 + i * 12, .2, 12 + (i % 2) * 3); bt.rotation.y = .3 * (i % 2 ? 1 : -1); G.add(bt); }
  // sapins
  for (let i = 0; i < 40; i++){ const x = -80 + R() * 160, z = -24 - R() * 14; const t = new THREE.Mesh(new THREE.ConeGeometry(1.6, 6, 7), vstd(copy ? 0x3a7a3a : 0x2e5a3a)); t.position.set(x, 3, z); G.add(t); }
  if (copy){ // palmiers, lanternes, tours au loin : on voit qu'on n'est plus en Autriche
    for (let i = 0; i < 12; i++){ const p = new THREE.Group(); const x = -50 + i * 9 + (i % 2) * 3, z = 9.6; const tr = new THREE.Mesh(new THREE.CylinderGeometry(.22, .32, 6, 8), vstd(0x8a6a4a)); tr.position.y = 3; p.add(tr);
      for (let k = 0; k < 6; k++){ const lf = new THREE.Mesh(new THREE.BoxGeometry(3.2, .1, .8), vstd(0x3a9a3a)); lf.position.set(Math.cos(k) * 1.4, 6.1, Math.sin(k) * 1.4); lf.rotation.set(0, -k, -.35); p.add(lf); } p.position.set(x, 0, z); G.add(p); }
    const lm = new THREE.MeshStandardMaterial({color: 0xe02020, emissive: 0xc01010, emissiveIntensity: .5}); for (let i = 0; i < 16; i++){ const l = new THREE.Mesh(new THREE.SphereGeometry(.4, 10, 8), lm); l.scale.y = 1.3; l.position.set(8 + (i % 8) * 1.6, 5.4, -2 + Math.floor(i / 8) * 7); G.add(l); }
    for (let i = 0; i < 9; i++){ const h = 50 + R() * 50; const tw = new THREE.Mesh(new THREE.BoxGeometry(14, h, 14), vstd(0xd8dce4)); tw.position.set(-140 + i * 34, h / 2, -150); G.add(tw); }
    const sg = new THREE.Group(); sg.position.set(30, 0, 9); G.add(sg); const pl = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.2), vstd(0xffffff, {map: canvasTex(700, 220, (c) => { c.fillStyle = '#8a1a1a'; c.fillRect(0, 0, 700, 220); c.fillStyle = '#f2d080'; c.textAlign = 'center'; c.font = '900 84px "DejaVu Sans", sans-serif'; c.fillText('HALLSTATT', 350, 100); c.font = '700 54px "DejaVu Sans", sans-serif'; c.fillText('HUIZHOU · CHINE', 350, 180); })}));
    pl.position.y = 3.4; sg.add(pl); for (const x of [-3.2, 3.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.25, 3.4, .25), vstd(0x6a4a2a)); p.position.set(x, 1.7, -.1); sg.add(p); } G.userData.sign = sg; }
  G.userData.church = ch; return G; }
const HO = hVillage(false), HC = hVillage(true); HC.position.set(1500, 0, 0);
// figurines
function hFig(coat, hair, skin, o = {}){ const p = ancien({coat}); p.userData.skin = skin; const hm = vstd(hair);
  p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)){ c.material = hm; if (o.short && Math.abs(r - .16) < .001) c.visible = false; } });
  if (o.hat){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .42, 18), vstd(o.hat)); cr.position.y = 2.74; p.add(cr); const br = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, .05, 22), vstd(o.hat)); br.position.y = 2.56; p.add(br); const fe = new THREE.Mesh(new THREE.BoxGeometry(.05, .4, .1), vstd(0x2a6a3a)); fe.position.set(.3, 2.9, .1); fe.rotation.z = -.4; p.add(fe); }
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.tie){ const t = new THREE.Mesh(new THREE.BoxGeometry(.14, .5, .04), vstd(o.tie)); t.position.set(0, 1.45, .44); p.add(t); }
  if (o.apron){ const a = new THREE.Mesh(new THREE.BoxGeometry(.6, .8, .04), vstd(o.apron)); a.position.set(0, .95, .44); p.add(a); }
  if (o.cam){ const c = new THREE.Mesh(new THREE.BoxGeometry(.42, .3, .2), vstd(0x222228)); c.position.set(0, 1.75, .6); p.add(c); const l = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .14, 12), vstd(0x111111)); l.rotation.x = Math.PI / 2; l.position.set(0, 1.75, .74); p.add(l); }
  if (o.phone){ const ph = new THREE.Mesh(new THREE.BoxGeometry(.32, .52, .05), vstd(0x222228)); ph.position.set(.42, 1.5, .62); p.add(ph); }
  return p; }
function hMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const hMayor = hFig(0x2a3a4a, 0x8a6a4a, '#e8c3a0', {tie: 0xc8202a, short: true});
const hRes = [hFig(0x2a5a3a, 0xd8d8d8, '#ecc8a8', {apron: 0xc8302a}), hFig(0x5a3a2a, 0x6a4a2a, '#e8c3a0', {hat: 0x3a4a3a, short: true}), hFig(0x8a2a3a, 0xd9b060, '#f0d0b0', {apron: 0x2a5a8a})];
const hDev = hFig(0x1a1a24, 0x1a1410, '#e2c09a', {tie: 0x8a1a1a, short: true});
const hTour = [hFig(0xe86a3a, 0x1a1410, '#e2c09a', {cam: true, short: true}), hFig(0x2a8a8a, 0x1a1410, '#e8c8a0', {phone: true}), hFig(0xf2c020, 0x2a1d14, '#dcb890', {cap: 0xffffff, short: true}), hFig(0x7a4ab0, 0x1a1410, '#e8c8a0', {cam: true})];
// ruban d'inauguration
const hRibbon = new THREE.Group(); scene.add(hRibbon);
{ for (const x of [-2.6, 2.6]){ const p = new THREE.Mesh(new THREE.CylinderGeometry(.08, .1, 2, 10), vstd(0xc8a040)); p.position.set(x, 1, 0); hRibbon.add(p); }
  const L = new THREE.Mesh(new THREE.BoxGeometry(2.6, .2, .05), vstd(0xd81a1a)); L.position.set(-1.3, 1.6, 0); hRibbon.add(L); const Rr = new THREE.Mesh(new THREE.BoxGeometry(2.6, .2, .05), vstd(0xd81a1a)); Rr.position.set(1.3, 1.6, 0); hRibbon.add(Rr);
  const bow = new THREE.Mesh(new THREE.SphereGeometry(.3, 10, 8), vstd(0xd81a1a)); bow.position.set(0, 1.6, .05); hRibbon.add(bow); hRibbon.userData = {L, R: Rr, bow}; }
// accord d'échange culturel
const hAccord = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('ACCORD', 410, 170); c.font = 'italic 44px "DejaVu Serif", serif'; c.fillText("d'échange culturel", 410, 240);
  c.font = '700 64px "DejaVu Serif", serif'; c.fillText('Hallstatt', 410, 480); c.font = 'italic 50px "DejaVu Serif", serif'; c.fillText('(Autriche)', 410, 545); c.font = '700 70px "DejaVu Serif", serif'; c.fillText('&', 410, 650); c.font = '700 64px "DejaVu Serif", serif'; c.fillText('Hallstatt', 410, 760); c.font = 'italic 50px "DejaVu Serif", serif'; c.fillText('(Huizhou, Chine)', 410, 825);
  c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 1010); c.bezierCurveTo(220, 960, 260, 1060, 330, 990); c.stroke(); c.beginPath(); c.moveTo(500, 1000); c.bezierCurveTo(560, 960, 620, 1050, 680, 995); c.stroke(); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('juin 2012', 410, 1110); }), roughness: .9})); scene.add(hAccord);
// journal de juin 2011
const hNews = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), vstd(0xffffff, {map: canvasTex(800, 550, (c) => { c.fillStyle = '#f2ede0'; c.fillRect(0, 0, 800, 550); c.fillStyle = '#1a1a1a'; c.textAlign = 'center'; c.font = '900 52px "DejaVu Serif", serif'; c.fillText('UNSER DORF', 400, 90); c.fillText('IN CHINA ?', 400, 150); c.fillRect(40, 175, 720, 4);
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('« notre village en Chine ? »', 400, 225); c.fillStyle = '#c8c0b0'; c.fillRect(60, 260, 300, 230); for (let i = 0; i < 8; i++){ c.fillStyle = '#9a9488'; c.fillRect(400, 270 + i * 28, 340, 10); } c.fillStyle = '#1a1a1a'; c.font = '700 26px "DejaVu Serif", serif'; c.fillText('JUIN 2011', 210, 525); }), side: THREE.DoubleSide})); scene.add(hNews);
// documents papier
const hDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const hMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('AUTRICHE → CHINE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(120,160,120,.2)'; c.beginPath(); c.moveTo(40, 260); c.lineTo(780, 240); c.lineTo(790, 980); c.lineTo(60, 1000); c.fill();
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(170, 400, 16, 0, 7); c.fill(); c.font = '700 44px "DejaVu Serif", serif'; c.textAlign = 'left'; c.fillText('Hallstatt', 110, 360); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('(Autriche)', 110, 460);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(650, 820, 18, 0, 7); c.fill(); c.textAlign = 'center'; c.font = '700 44px "DejaVu Serif", serif'; c.fillText('Huizhou', 640, 890); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('(sud de la Chine)', 640, 935);
  c.strokeStyle = '#7a2a1a'; c.lineWidth = 6; c.setLineDash([18, 10]); c.beginPath(); c.moveTo(190, 420); c.bezierCurveTo(400, 360, 560, 560, 640, 795); c.stroke(); c.setLineDash([]); }), roughness: .9})); scene.add(hMap);
const docOrig = hDoc('HALLSTATT', 'Autriche · Salzkammergut', [['UNESCO', 'patrimoine mondial (1997)'], ['< 1 000', 'habitants'], ['lac', 'au pied des montagnes']], "l'original");
const docNews = hDoc('JUIN 2011', 'la nouvelle tombe', [['une copie', 'en construction en Chine'], ['Minmetals', 'le promoteur'], ['les habitants', 'pris par surprise']], 'Hallstatt, Autriche');
const docOpen = hDoc('JUIN 2012', "l'inauguration", [['Boluo', 'près de Huizhou'], ['le maire', 'fait le voyage'], ['accord', "d'échange culturel"]], 'Guangdong, Chine');
ALL.push(HO, HC, hMayor, ...hRes, hDev, ...hTour, hRibbon, hAccord, hNews, hMap, docOrig, docNews, docOpen);
function hLook(copy){ look('day'); setSky(copy ? 'hz' : 'hal', copy ? 40 : 30, 200, copy ? 3 : 2, 1.4, .004); renderer.toneMappingExposure = .6; sunLight.intensity = 2.6; sunLight.color.set(copy ? 0xfff0d0 : 0xfff4e6); hemi.intensity = 2.5; hemi.color.set(0xeef4ff); hemi.groundColor.set(copy ? 0x8aaa6a : 0x7a9a6a); scene.fog = new THREE.Fog(copy ? 0xe8e4d8 : 0xdce8f0, 300, 1800); bloom.strength = .06; scene.environment = null; }
