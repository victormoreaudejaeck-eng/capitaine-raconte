// ===================== « ET C'EST VRAI » : Y (Somme), le village au nom d'une seule lettre =====================
let ys = 41; const yr = () => (ys = (ys * 16807) % 2147483647) / 2147483647;
const YV = new THREE.Group(); scene.add(YV);
const YFIELD = noiseTex(256, 256, '#9ab060', ['#8aa050', '#aac070', '#c8c070'], 4000, 3); YFIELD.wrapS = YFIELD.wrapT = THREE.RepeatWrapping; YFIELD.repeat.set(60, 60);
const YBRICK = noiseTex(256, 256, '#a8553a', ['#984a30', '#b8654a', '#8a4028'], 3000, 2); YBRICK.wrapS = YBRICK.wrapT = THREE.RepeatWrapping; YBRICK.repeat.set(2, 2);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), vstd(0xffffff, {map: YFIELD, roughness: 1})); g.rotation.x = -Math.PI / 2; YV.add(g);
  // deux routes en Y
  const roadM = vstd(0x6a6a6a); const r1 = new THREE.Mesh(new THREE.PlaneGeometry(5, 120), roadM); r1.rotation.x = -Math.PI / 2; r1.position.set(0, .02, 50); YV.add(r1);
  for (const s of [-1, 1]){ const r = new THREE.Mesh(new THREE.PlaneGeometry(5, 120), roadM); r.rotation.set(-Math.PI / 2, 0, s * .5); r.position.set(s * 28, .02, -50); YV.add(r); }
  // maisons de brique picardes
  for (let i = 0; i < 18; i++){ const side = i % 2 ? 1 : -1; const z = -14 + Math.floor(i / 2) * 7 + yr() * 2; const x = side * (8 + yr() * 3); const w = 5 + yr() * 2, h = 3.5 + yr() * 1.5;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 5), vstd(0xffffff, {map: YBRICK})); b.position.set(x, h / 2, z); b.castShadow = true; YV.add(b); const rf = new THREE.Mesh(roofGeo(w, 5, 1.8), vstd([0x5a5a6a, 0x8a4a3a][i % 2], {side: THREE.DoubleSide})); rf.position.set(x, h, z); YV.add(rf);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2), vstd(0x3a5a3a)); d.position.set(x - side * (w / 2 + .01), 1, z); d.rotation.y = -side * Math.PI / 2; YV.add(d); }
  // église
  const ch = new THREE.Mesh(new THREE.BoxGeometry(7, 7, 12), vstd(0xffffff, {map: YBRICK})); ch.position.set(-16, 3.5, -22); YV.add(ch); const chr = new THREE.Mesh(roofGeo(7, 12, 3), vstd(0x5a5a6a, {side: THREE.DoubleSide})); chr.position.set(-16, 7, -22); YV.add(chr);
  const tw = new THREE.Mesh(new THREE.BoxGeometry(3, 13, 3), vstd(0xffffff, {map: YBRICK})); tw.position.set(-16, 6.5, -15); YV.add(tw); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.3, 6, 4), vstd(0x4a4a5a)); sp.position.set(-16, 16, -15); sp.rotation.y = Math.PI / 4; YV.add(sp);
  for (let i = 0; i < 30; i++){ const tr = new THREE.Mesh(new THREE.SphereGeometry(2 + yr(), 8, 6), vstd(0x4a7a3a)); const a = yr() * Math.PI * 2, r = 40 + yr() * 80; tr.position.set(Math.cos(a) * r, 2.5, Math.sin(a) * r); YV.add(tr); } }
// panneau d'entrée « Y »
const ySign = new THREE.Group(); scene.add(ySign); { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), vstd(0xffffff, {map: canvasTex(640, 320, (c) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, 640, 320); c.strokeStyle = '#c8102e'; c.lineWidth = 26; c.strokeRect(20, 20, 600, 280); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 210px "DejaVu Sans", sans-serif'; c.fillText('Y', 320, 240); })}));
  p.position.y = 2.4; ySign.add(p); const bk = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), vstd(0xdddddd)); bk.position.set(0, 2.4, -.02); bk.rotation.y = Math.PI; ySign.add(bk);
  for (const x of [-1.2, 1.2]){ const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 8), vstd(0xcccccc)); pole.position.set(x, 1.2, -.05); ySign.add(pole); } }
// ruines puis reconstruction (sans scène sombre)
const ruins = new THREE.Group(); scene.add(ruins); for (let i = 0; i < 8; i++){ const h = .8 + yr() * 2; const w = new THREE.Mesh(new THREE.BoxGeometry(2 + yr() * 3, h, .6), vstd(0xffffff, {map: YBRICK})); w.position.set(-8 + i * 2.4, h / 2, (i % 2) * 2); w.rotation.y = yr() * .8; ruins.add(w); }
const scaffold = new THREE.Group(); scene.add(scaffold); { for (const x of [-2.6, 0, 2.6]) for (const z of [-1, 1]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.12, 5, .12), vstd(0x8a6a44)); p.position.set(x, 2.5, z); scaffold.add(p); } for (const y of [1.6, 3.2, 4.8]){ const pl = new THREE.Mesh(new THREE.BoxGeometry(5.6, .1, 2.2), vstd(0x9a7a54)); pl.position.y = y; scaffold.add(pl); } const half = new THREE.Mesh(new THREE.BoxGeometry(5, 2.6, 4), vstd(0xffffff, {map: YBRICK})); half.position.set(0, 1.3, -2.4); scaffold.add(half); }
// figurines
const ypsi = [0x5a4a6a, 0x3a5a4a, 0x7a5a3a, 0x4a5a7a, 0x8a3a4a].map((c, i) => ancien({coat: c, beret: i % 2 === 0}));
const farmers1866 = [0x6a5a3a, 0x5a4a2a, 0x4a4a3a].map(c => ancien({coat: c, beret: true}));
const builders = [0x6a6a6a, 0x5a5a5a].map(c => ancien({coat: c, beret: true}));
const tourY = [0xe86a3a, 0x3a9ad8, 0xe8c040].map(c => ancien({coat: c, beret: c === 0x3a9ad8}));
const scholar = ancien({coat: 0x2a2a3a, beret: true});
const phoneY = new THREE.Mesh(new THREE.BoxGeometry(.3, .55, .05), vstd(0x111111)); scene.add(phoneY);
// documents
const yDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 9 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const yMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('FRANCE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(90,130,80,.3)'; c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(380, 240); c.lineTo(560, 300); c.lineTo(700, 420); c.lineTo(660, 640); c.lineTo(720, 820); c.lineTo(560, 980); c.lineTo(300, 960); c.lineTo(180, 760); c.lineTo(120, 520); c.lineTo(220, 380); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(430, 450, 10, 0, 7); c.fill(); c.font = '700 36px "DejaVu Serif", serif'; c.fillText('Paris', 430, 500);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(470, 330, 15, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.fillText('Y (Somme)', 600, 320); }), roughness: .9})); scene.add(yMap);
const docName = yDoc('LE NOM', 'de la commune', [['Y', 'une seule lettre'], ['1 / 34 000+', 'la seule de France'], ['Ypsiloniens', 'ses habitants']], 'Somme, Hauts-de-France');
const docPop = yDoc('HABITANTS', "d'hier à aujourd'hui", [['226', 'en 1866'], ['≈ 90', "aujourd'hui"], ['1914-1918', 'village détruit']], 'source : Insee, Wikipédia');
const docLatin = yDoc('ARCHIVES', 'formes anciennes du nom', [['Iacum', 'en latin'], ['Ycium', 'autre forme'], ['?', 'origine incertaine']], 'les historiens hésitent encore');
ALL.push(YV, ySign, ruins, scaffold, ...ypsi, ...farmers1866, ...builders, ...tourY, scholar, phoneY, yMap, docName, docPop, docLatin);
function yLook(){ look('day'); setSky('y', 34, 150, 3, 1.3, .004); renderer.toneMappingExposure = .52; sunLight.intensity = 2.6; sunLight.color.set(0xfff0d8); hemi.intensity = 2.3; hemi.color.set(0xeef4ff); hemi.groundColor.set(0x8a9a60); scene.fog = new THREE.Fog(0xe8ece4, 200, 1200); bloom.strength = .06; scene.environment = null; }
