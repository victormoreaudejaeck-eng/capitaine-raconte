// ===================== « ET C'EST VRAI » : Oïmiakon, le village habité le plus froid =====================
let oys = 57; const oyr = () => (oys = (oys * 16807) % 2147483647) / 2147483647;
const OG = new THREE.Group(); scene.add(OG);
const OSNOW = noiseTex(512, 512, '#eef3f8', ['#dde6f0', '#ffffff', '#d2dcea'], 6000, 3); OSNOW.wrapS = OSNOW.wrapT = THREE.RepeatWrapping; OSNOW.repeat.set(140, 140);
const M_OSNOW = vstd(0xffffff, {map: OSNOW, roughness: .75});
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), M_OSNOW); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; OG.add(g);
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(260, 7), vstd(0xd6dce6, {roughness: .8})); rd.rotation.x = -Math.PI / 2; rd.position.set(0, .03, 0); OG.add(rd);
  for (const z of [-1.6, 1.6]){ const tr = new THREE.Mesh(new THREE.PlaneGeometry(260, .5), vstd(0xbfc8d4)); tr.rotation.x = -Math.PI / 2; tr.position.set(0, .05, z); OG.add(tr); }
  // montagnes qui ferment la vallée (le froid y reste piégé)
  for (let i = 0; i < 30; i++){ const a = i / 30 * Math.PI * 2 + oyr() * .2, r = 520 + oyr() * 320; const h = 90 + oyr() * 110, w = 140 + oyr() * 120;
    const g = new THREE.ConeGeometry(w, h, 9, 4); const pa = g.attributes.position; const col = [];
    for (let k = 0; k < pa.count; k++){ const y = pa.getY(k); const c = y > h * .05 ? new THREE.Color(0xf4f7fb) : (Math.sin(k * 1.9) > .3 ? new THREE.Color(0x7d8698) : new THREE.Color(0xdfe5ee)); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .9, flatShading: true})); m.position.set(Math.cos(a) * r, h / 2 - 8, Math.sin(a) * r); OG.add(m); }
  // mélèzes / épicéas
  const tm = vstd(0x2e4a3c, {roughness: .9}), tsn = vstd(0xf2f6fa, {roughness: .7});
  for (let i = 0; i < 150; i++){ const a = oyr() * Math.PI * 2, r = 75 + oyr() * 320; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x - 80) < 20 && Math.abs(z + 50) < 20) continue; if (Math.abs(x) < 20 && Math.abs(z - 40) < 14) continue;
    const s = .7 + oyr() * .8; const t = new THREE.Mesh(new THREE.ConeGeometry(1.6 * s, 7 * s, 7), tm); t.position.set(x, 3.5 * s, z); t.castShadow = true; OG.add(t);
    const c = new THREE.Mesh(new THREE.ConeGeometry(1.0 * s, 2.4 * s, 7), tsn); c.position.set(x, 6.2 * s, z); OG.add(c); } }
// fumée des cheminées (matériaux partagés par phase)
const OSM = [0, 1, 2, 3, 4].map(() => new THREE.MeshStandardMaterial({color: 0xf4f6fa, transparent: true, opacity: .5, roughness: 1, depthWrite: false}));
const oPuffs = [];
function oSmoke(parent, x, y, z, big = 1){ for (let k = 0; k < 5; k++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.5 * big, 10, 8), OSM[k]); s.userData = {x, y, z, k, big}; parent.add(s); oPuffs.push(s); } }
function oSmokeAnim(t){ OSM.forEach((m, k) => { const a = (t * .22 + k / 5) % 1; m.opacity = .55 * (1 - a); });
  for (const s of oPuffs){ const u = s.userData, a = (t * .22 + u.k / 5) % 1; s.position.set(u.x + a * 2.2 * u.big, u.y + a * 6 * u.big, u.z + a * .6); s.scale.setScalar(.6 + a * 2.2); } }
// maisons en rondins (fenêtres à cadres bleus, intérieur chaud)
const LOG = (col) => canvasTex(256, 256, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 21){ c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, y, 256, 4); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, y + 6, 256, 3); } });
const OLOGS = ['#7a5434', '#6a4a30', '#8a6440', '#5e4632'].map(LOG);
const M_OWIN = new THREE.MeshStandardMaterial({color: 0xffe2a8, emissive: 0xffb860, emissiveIntensity: .5});
const oHouses = [];
function oHouse(x, z, ry, w, d, h, k, frame){ const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OG.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(0xffffff, {map: OLOGS[k % 4]})); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; g.add(b);
  const rf = new THREE.Mesh(roofGeo(w + .6, d + .6, 2.4), vstd(0x4a4a52, {side: THREE.DoubleSide})); rf.position.y = h; rf.castShadow = true; g.add(rf);
  const sr = new THREE.Mesh(roofGeo(w + .5, d + .5, 2.35), vstd(0xf6f9fc, {side: THREE.DoubleSide, roughness: .6})); sr.position.y = h + .1; g.add(sr);
  for (const wx of [-w * .27, w * .27]){ const f = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.9), vstd(frame)); f.position.set(wx, h * .55, d / 2 + .02); g.add(f); const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), M_OWIN); wn.position.set(wx, h * .55, d / 2 + .03); g.add(wn); }
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), vstd(0x4a3020)); dr.position.set(0, 1.2, d / 2 + .02); g.add(dr);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(.8, 2.2, .8), vstd(0x8a8a8a)); ch.position.set(w * .25, h + 2.0, 0); g.add(ch); oSmoke(g, w * .25, h + 3.3, 0);
  const drift = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8), M_OSNOW); drift.scale.set(w * .5, 1.0, 1.6); drift.position.set(w * .1, -.3, d / 2 + 1.4); g.add(drift);
  oHouses.push(g); return g; }
{ const FR = [0x3a7ac0, 0xffffff, 0x2e9a8a, 0x3a7ac0];
  [-62, -48, -34, 22, 36, 50, 64].forEach((x, i) => oHouse(x, -13, 0, 8, 7, 3.6, i, FR[i % 4]));
  [-62, -48, -34, -20, -6, 8, 22, 36, 50, 64].forEach((x, i) => oHouse(x + 3, 13, Math.PI, 8, 7, 3.6, i + 1, FR[(i + 1) % 4]));
  for (let i = 0; i < 18; i++){ const x = -90 + oyr() * 180, z = (oyr() < .5 ? -1 : 1) * (32 + oyr() * 40); if (Math.abs(x) < 16 && z > 20 && z < 56) continue; oHouse(x, z, oyr() * .6 - .3 + (z > 0 ? Math.PI : 0), 7, 6, 3.2, i, FR[i % 4]); } }
// palissades
{ const fm = vstd(0x5e4632); for (const z of [-8.8, 8.8]) for (let x = -66; x < 70; x += 1.1){ if (z < 0 && Math.abs(x) < 15) continue; const p = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.4, .1), fm); p.position.set(x, .7, z); OG.add(p); } }
// l'école (ШКОЛА)
const oSchool = new THREE.Group(); oSchool.position.set(0, 0, -16); OG.add(oSchool);
{ const w = 26, d = 10, h = 7.6; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(0xe8d27a)); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; oSchool.add(b);
  const band = new THREE.Mesh(new THREE.BoxGeometry(w + .1, .4, d + .1), vstd(0xffffff)); band.position.y = h / 2; oSchool.add(band);
  const rf = new THREE.Mesh(roofGeo(w + .8, d + .8, 2.2), vstd(0x6a2a2a, {side: THREE.DoubleSide})); rf.position.y = h; oSchool.add(rf);
  const sr = new THREE.Mesh(roofGeo(w + .7, d + .7, 2.15), vstd(0xf6f9fc, {side: THREE.DoubleSide})); sr.position.y = h + .1; oSchool.add(sr);
  for (const fy of [h * .27, h * .74]) for (let i = 0; i < 7; i++){ const x = -w / 2 + 2 + i * (w - 4) / 6; if (fy < 3 && Math.abs(x) < 2) continue; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), vstd(0xffffff)); f.position.set(x, fy, d / 2 + .02); oSchool.add(f); const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), M_OWIN); wn.position.set(x, fy, d / 2 + .03); oSchool.add(wn); }
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.8), vstd(0x6a3a2a)); dr.position.set(0, 1.4, d / 2 + .03); oSchool.add(dr);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.4), vstd(0xffffff, {map: canvasTex(700, 140, (c) => { c.fillStyle = '#1f4a8a'; c.fillRect(0, 0, 700, 140); c.fillStyle = '#fff'; c.font = '700 96px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('ШКОЛА', 350, 106); })})); sg.position.set(0, h - 1.0, d / 2 + .06); oSchool.add(sg);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(1, 2.6, 1), vstd(0x8a8a8a)); ch.position.set(-8, h + 2.2, 0); oSchool.add(ch); oSmoke(oSchool, -8, h + 3.6, 0, 1.3); }
// la station météo
const oStation = new THREE.Group(); oStation.position.set(0, 0, 40); OG.add(oStation);
{ const scr = new THREE.Group(); scr.position.set(0, 0, 0); oStation.add(scr); const wm = vstd(0xffffff, {roughness: .5});
  for (const x of [-.5, .5]) for (const z of [-.35, .35]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.3, .1), wm); l.position.set(x, .65, z); scr.add(l); }
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.0, .9), wm); box.position.set(0, 1.8, -.05); scr.add(box); const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, .1, 1.1), wm); top.position.y = 2.35; scr.add(top);
  const sn = new THREE.Mesh(new THREE.BoxGeometry(1.45, .12, 1.05), vstd(0xf8fbff)); sn.position.y = 2.45; scr.add(sn);
  const th = new THREE.Mesh(new THREE.PlaneGeometry(.62, .96), vstd(0xffffff, {map: canvasTex(256, 400, (c) => { c.fillStyle = '#f3ecd8'; c.fillRect(0, 0, 256, 400); c.fillStyle = '#2a2018'; c.font = '700 30px "DejaVu Serif", serif'; c.textAlign = 'center';
    for (let i = 0; i <= 8; i++){ const y = 40 + i * 38; c.fillRect(150, y, i % 2 ? 18 : 30, 3); if (i % 2 === 0) c.fillText(String(-i * 10 + 0).replace('-', '−'), 208, y + 10); }
    c.fillStyle = '#c9d6e6'; c.fillRect(112, 30, 20, 330); c.fillStyle = '#c8102e'; c.fillRect(115, 300, 14, 62); c.beginPath(); c.arc(122, 370, 20, 0, 7); c.fill();
    c.fillStyle = '#c8102e'; c.font = '900 50px "DejaVu Sans", sans-serif'; c.fillText('−67,7', 128, 395 - 0); })})); th.position.set(0, 1.8, .41); scr.add(th);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 7), vstd(0x9a9aa2, {metalness: .5})); mast.position.set(3.4, 3.5, -1); oStation.add(mast);
  const vane = new THREE.Mesh(new THREE.BoxGeometry(1.4, .3, .05), vstd(0xc8102e)); vane.position.set(3.7, 6.9, -1); oStation.add(vane);
  const hut = new THREE.Mesh(new THREE.BoxGeometry(5, 3.2, 4), vstd(0xffffff, {map: OLOGS[2]})); hut.position.set(-5.5, 1.6, -2); hut.castShadow = true; oStation.add(hut);
  const hr = new THREE.Mesh(roofGeo(5.6, 4.6, 1.8), vstd(0xf6f9fc, {side: THREE.DoubleSide})); hr.position.set(-5.5, 3.2, -2); oStation.add(hr);
  const hs = new THREE.Mesh(new THREE.PlaneGeometry(4.2, .7), vstd(0xffffff, {map: canvasTex(600, 100, (c) => { c.fillStyle = '#f3ede0'; c.fillRect(0, 0, 600, 100); c.fillStyle = '#222'; c.font = '700 60px "DejaVu Sans", sans-serif'; c.textAlign = 'center'; c.fillText('МЕТЕОСТАНЦИЯ', 300, 74); })})); hs.position.set(-5.5, 2.6, .02); oStation.add(hs);
  const hw = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), M_OWIN); hw.position.set(-4.4, 1.5, .02); oStation.add(hw); }
// le monument du « pôle du froid » (pour la photo des touristes)
const oPole = new THREE.Group(); oPole.position.set(-82, 0, 2); oPole.rotation.y = Math.PI / 2; OG.add(oPole);
{ const ped = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 1.4), vstd(0xb8c4d4)); ped.position.y = .6; oPole.add(ped);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.8), vstd(0xffffff, {map: canvasTex(400, 584, (c) => { const g = c.createLinearGradient(0, 0, 0, 584); g.addColorStop(0, '#2a6ab0'); g.addColorStop(1, '#1a3a6a'); c.fillStyle = g; c.fillRect(0, 0, 400, 584);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 58px "DejaVu Sans", sans-serif'; c.fillText('OÏMIAKON', 200, 80); c.font = '700 40px "DejaVu Sans", sans-serif'; c.fillText('ПОЛЮС ХОЛОДА', 200, 135);
    c.fillStyle = '#e8f0fa'; c.fillRect(178, 175, 44, 300); c.fillStyle = '#c8102e'; c.fillRect(186, 400, 28, 75); c.beginPath(); c.arc(200, 500, 42, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText('pôle du froid', 200, 572); })})); pl.position.set(0, 3.1, .72); oPole.add(pl);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(2.9, 4.1, .2), vstd(0xe8eef6)); fr.position.set(0, 3.1, .6); oPole.add(fr); }
// la source chaude : eau libre qui fume au milieu de la neige
const oSpring = new THREE.Group(); oSpring.position.set(80, 0, -50); OG.add(oSpring);
const OSTM = [0, 1, 2, 3, 4, 5].map(() => new THREE.MeshStandardMaterial({color: 0xf6f8fc, transparent: true, opacity: .5, roughness: 1, depthWrite: false}));
{ const w = new THREE.Mesh(new THREE.CircleGeometry(7, 40), vstd(0x3a6a8a, {roughness: .15, metalness: .2})); w.rotation.x = -Math.PI / 2; w.position.y = .06; w.scale.set(1.4, 1, 1); oSpring.add(w);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(7, .5, 8, 40), vstd(0xe6eef8, {roughness: .4})); rim.rotation.x = -Math.PI / 2; rim.scale.set(1.4, 1, 1); rim.position.y = .1; oSpring.add(rim);
  const st = []; for (let i = 0; i < 18; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), OSTM[i % 6]); s.userData = {x: (oyr() - .5) * 15, z: (oyr() - .5) * 10, k: i % 6}; oSpring.add(s); st.push(s); } oSpring.userData.steam = st; }
function oSteam(t){ OSTM.forEach((m, k) => { const a = (t * .2 + k / 6) % 1; m.opacity = .3 * Math.sin(a * Math.PI); }); for (const s of oSpring.userData.steam){ const u = s.userData, a = (t * .2 + u.k / 6) % 1; s.position.set(u.x + a * 2, .5 + a * 7, u.z); s.scale.setScalar(.7 + a * 1.8); } }
// rennes
function reindeer(col = 0x7a5a40){ const g = new THREE.Group(); const fur = vstd(col, {roughness: .9}), lt = vstd(0xe8e0d0);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(.55, 1.6, 6, 12), fur); body.rotation.z = Math.PI / 2; body.position.y = 1.5; g.add(body);
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(.25, .7, 4, 8), lt); neck.position.set(1.2, 1.9, 0); neck.rotation.z = -.8; g.add(neck);
  const head = new THREE.Group(); head.position.set(1.6, 2.2, 0); g.add(head);
  const hd = new THREE.Mesh(new THREE.CapsuleGeometry(.2, .5, 4, 8), fur); hd.rotation.z = Math.PI / 2 - .3; head.add(hd); const ns = new THREE.Mesh(new THREE.SphereGeometry(.1, 8, 6), vstd(0x1a1a1a)); ns.position.set(.42, -.12, 0); head.add(ns);
  const am = vstd(0xd8c8a8); for (const s of [-1, 1]){ const a = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, .9), am); a.position.set(-.1, .5, s * .2); a.rotation.set(s * .35, 0, .3); head.add(a);
    for (let k = 0; k < 3; k++){ const b = new THREE.Mesh(new THREE.CylinderGeometry(.03, .035, .4), am); b.position.set(-.1 + k * .08, .55 + k * .2, s * (.3 + k * .05)); b.rotation.set(s * .9, 0, -.4); head.add(b); }
    const e = new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 6), vstd(0x111111)); e.position.set(.15, .06, s * .16); head.add(e); }
  g.userData.legs = []; for (const x of [-.8, .8]) for (const z of [-.3, .3]){ const l = new THREE.Mesh(new THREE.CapsuleGeometry(.1, 1.0, 4, 6), fur); l.position.set(x, .6, z); g.add(l); g.userData.legs.push(l); }
  g.userData.head = head; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(g); return g; }
const deers = [reindeer(0x7a5a40), reindeer(0x8a6a4a), reindeer(0x5e4632), reindeer(0x9a8a7a)];
// la voiture qui tourne toute la journée (fourgon tout-terrain)
const oCar = new THREE.Group(); scene.add(oCar);
const OEXM = [0, 1, 2, 3, 4].map(() => new THREE.MeshStandardMaterial({color: 0xeef2f8, transparent: true, opacity: .5, roughness: 1, depthWrite: false}));
{ const bm = vstd(0x5a7a4a, {roughness: .5}); const b = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.7, 2.1), bm); b.position.y = 1.55; oCar.add(b);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.0, 2.0), bm); nose.position.set(2.5, 1.2, 0); oCar.add(nose);
  const sr = new THREE.Mesh(new THREE.BoxGeometry(4.3, .2, 2.0), vstd(0xf6f9fc)); sr.position.y = 2.5; oCar.add(sr);
  for (const s of [-1, 1]){ for (const x of [-1.2, .2]){ const wn = new THREE.Mesh(new THREE.PlaneGeometry(1.0, .65), vstd(0x9ab8d0, {roughness: .2})); wn.position.set(x, 1.9, s * 1.06); wn.rotation.y = s < 0 ? Math.PI : 0; oCar.add(wn); } }
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .7), vstd(0x9ab8d0, {roughness: .2})); ws.position.set(2.21, 1.95, 0); ws.rotation.y = Math.PI / 2; oCar.add(ws);
  for (const s of [-1, 1]){ const hl = new THREE.Mesh(new THREE.CircleGeometry(.16, 12), new THREE.MeshBasicMaterial({color: 0xfff2c0})); hl.position.set(2.96, 1.25, s * .7); hl.rotation.y = Math.PI / 2; oCar.add(hl); }
  for (const x of [-1.4, 1.6]) for (const z of [-1.0, 1.0]){ const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 16), vstd(0x222222)); w.rotation.x = Math.PI / 2; w.position.set(x, .5, z); oCar.add(w); }
  const ex = []; for (let k = 0; k < 5; k++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.35, 10, 8), OEXM[k]); s.userData.k = k; oCar.add(s); ex.push(s); } oCar.userData.ex = ex;
  oCar.traverse(o => { if (o.isMesh && !o.material.transparent) o.castShadow = true; }); }
function oExhaust(t){ OEXM.forEach((m, k) => { const a = (t * .6 + k / 5) % 1; m.opacity = .6 * (1 - a); }); for (const s of oCar.userData.ex){ const a = (t * .6 + s.userData.k / 5) % 1; s.position.set(-2.4 - a * 2.4, .5 + a * 1.6, .7); s.scale.setScalar(.6 + a * 2.4); } }
// figurines en chapka (style maquette)
function oFig(coat, hat, skin, o = {}){ const p = ancien({coat}); p.userData.skin = skin;
  p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.visible = false; });
  const hm = vstd(hat, {roughness: .95}), fm = vstd(o.fur ?? 0xe8e0d4, {roughness: 1});
  const dome = new THREE.Mesh(new THREE.SphereGeometry(.47, 22, 14, 0, Math.PI * 2, 0, 1.35), hm); dome.position.y = 2.3; p.add(dome);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(.46, .1, 8, 24), fm); rim.rotation.x = Math.PI / 2; rim.position.y = 2.42; p.add(rim);
  for (const s of [-1, 1]){ const f = new THREE.Mesh(new THREE.BoxGeometry(.13, .46, .34), fm); f.position.set(s * .47, 2.1, -.05); p.add(f); }
  const sc = new THREE.Mesh(new THREE.TorusGeometry(.3, .1, 8, 18), vstd(o.scarf ?? 0xc0392b)); sc.rotation.x = Math.PI / 2; sc.position.y = 1.72; p.add(sc);
  const fz = new THREE.Group(); p.add(fz); const wm = new THREE.MeshStandardMaterial({color: 0xffffff, emissive: 0xdfefff, emissiveIntensity: .4});
  for (const s of [-1, 1]){ for (let k = 0; k < 4; k++){ const l = new THREE.Mesh(new THREE.BoxGeometry(.025, .055, .02), wm); l.position.set(s * .125 + (k - 1.5) * .022, 2.32, .47); l.rotation.z = (k - 1.5) * .25; fz.add(l); }
    const br = new THREE.Mesh(new THREE.BoxGeometry(.13, .03, .02), wm); br.position.set(s * .13, 2.4, .46); br.rotation.z = -s * .12; fz.add(br); }
  fz.visible = false; p.userData.frost = fz;
  if (o.phone){ const ph = new THREE.Mesh(new THREE.BoxGeometry(.32, .52, .05), vstd(0x222228)); ph.position.set(.25, 1.95, .62); p.add(ph); }
  if (o.kid) p.scale.setScalar(.72);
  return p; }
function oMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const villager = oFig(0x2a3a5a, 0x5a4030, '#d9b08c', {scarf: 0xc0392b});
const elder = oFig(0x6a4a3a, 0x8a6a4a, '#c99a74', {scarf: 0x2e86c1});
const observer = oFig(0x3a3a4a, 0x3a2a20, '#e8c3a0', {scarf: 0x8a8a8a});
const driver = oFig(0x3a4a3a, 0x2a2a2a, '#c99a74', {scarf: 0xe6b020});
const okids = [oFig(0xc0392b, 0x3a7ac0, '#d9b08c', {kid: true, scarf: 0xf1c40f}), oFig(0x2e86c1, 0xc0392b, '#e2bc98', {kid: true, scarf: 0xffffff}), oFig(0xf1c40f, 0x2e7a4a, '#c99a74', {kid: true, scarf: 0xc0392b})];
const herder = oFig(0x7a5a3a, 0x9a7a5a, '#b8865e', {scarf: 0x8e44ad});
const otour = [oFig(0xe86a3a, 0x2a2a30, '#e8c3a0', {phone: true, scarf: 0x2e86c1}), oFig(0x1e8a8a, 0xe8b020, '#d9a880', {scarf: 0xc0392b}), oFig(0x8e44ad, 0xf2ead8, '#f0d0b0', {scarf: 0xf1c40f})];
const oVill = [oFig(0x5a3a4a, 0x4a3a2a, '#c99a74'), oFig(0x2a4a3a, 0x6a5040, '#d9b08c'), oFig(0x4a4a6a, 0x3a2a20, '#e2bc98')];
// documents papier
const oDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; const s = n.length > 8 ? 70 : 96; c.font = `700 ${s}px "DejaVu Serif", serif`; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const oMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('RUSSIE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.fillStyle = 'rgba(70,120,170,.18)'; c.fillRect(0, 220, 820, 160); c.strokeStyle = '#2a2018'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 380); c.bezierCurveTo(200, 340, 400, 420, 560, 360); c.bezierCurveTo(680, 320, 760, 380, 820, 350); c.stroke();
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText('océan Arctique', 410, 290);
  c.fillStyle = 'rgba(120,160,210,.22)'; c.beginPath(); c.moveTo(430, 400); c.lineTo(760, 380); c.lineTo(790, 760); c.lineTo(470, 800); c.closePath(); c.fill(); c.strokeStyle = '#4a6a9a'; c.setLineDash([12, 8]); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#2a2018'; c.font = '700 44px "DejaVu Serif", serif'; c.fillText('IAKOUTIE', 610, 480); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('(Sibérie)', 610, 525);
  c.beginPath(); c.arc(110, 720, 12, 0, 7); c.fill(); c.textAlign = 'left'; c.font = '700 38px "DejaVu Serif", serif'; c.fillText('Moscou', 70, 790);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(680, 640, 18, 0, 7); c.fill(); c.font = '700 46px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('Oïmiakon', 640, 710);
  c.fillStyle = '#2a2018'; c.font = '700 40px "DejaVu Serif", serif'; c.fillText('Iakoutsk', 560, 590); c.beginPath(); c.arc(560, 610, 10, 0, 7); c.fill(); }), roughness: .9})); scene.add(oMap);
const docRec = oDoc('6 FÉVRIER 1933', 'relevé officiel', [['−67,7 °C', 'sous abri, à la station'], ['≈ 500', 'habitants aujourd\'hui'], ['Iakoutie', 'Sibérie, Russie']], 'station météo d\'Oïmiakon');
const docWin = oDoc('L\'HIVER', 'à Oïmiakon', [['≈ −50 °C', 'en moyenne'], ['moteurs', 'qui tournent toute la journée'], ['garages', 'chauffés, pour les autres']], 'sinon, le moteur gèle');
const docSch = oDoc('L\'ÉCOLE', 'quand ferme-t-elle ?', [['−40 °C', 'on y va'], ['≈ −52 °C', 'fermeture'], ['1 seule', 'école au village']], 'selon la presse');
const docName = oDoc('OÏMIAKON', 'en langue évène', [['« eau qui', 'ne gèle pas »'], ['source', 'chaude, qui fume'], ['rennes', 'menés boire par les éleveurs']], 'd\'où le nom du village');
ALL.push(OG, ...deers, oCar, villager, elder, observer, driver, ...okids, herder, ...otour, ...oVill, oMap, docRec, docWin, docSch, docName);
function oLook(){ look('day'); setSky('yakut', 11, 200, 2.4, 1.8, .004); renderer.toneMappingExposure = .6; sunLight.intensity = 2.4; sunLight.color.set(0xffd8bc); hemi.intensity = 2.1; hemi.color.set(0xe6eeff); hemi.groundColor.set(0xb8c4d8); scene.fog = new THREE.Fog(0xeae6f0, 260, 1500); bloom.strength = .08; scene.environment = null; }
