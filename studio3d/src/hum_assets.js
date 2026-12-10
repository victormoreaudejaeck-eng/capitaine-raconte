// ===================== « ET C'EST VRAI » : Hum (Istrie, Croatie), « la plus petite ville du monde » =====================
let hs = 11; const hr = () => (hs = (hs * 16807) % 2147483647) / 2147483647;
const HUM_GRASS = noiseTex(256, 256, '#7ea456', ['#6e9446', '#8eb466', '#5f8840', '#9cc070'], 4000, 4); HUM_GRASS.wrapS = HUM_GRASS.wrapT = THREE.RepeatWrapping; HUM_GRASS.repeat.set(40, 40);
const HUM_STONE = noiseTex(256, 256, '#cbbfa8', ['#b8ab92', '#d8ccb6', '#a89a82', '#e0d6c2'], 5000, 5); HUM_STONE.wrapS = HUM_STONE.wrapT = THREE.RepeatWrapping;
const stoneM = (rx = 1, ry = 1) => { const t = HUM_STONE.clone(); t.needsUpdate = true; t.repeat.set(rx, ry); return vstd(0xffffff, {map: t}); };
const HUMG = new THREE.Group(); scene.add(HUMG);
{ // colline + campagne
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), vstd(0xffffff, {map: HUM_GRASS})); ground.rotation.x = -Math.PI / 2; ground.position.y = -17.6; ground.receiveShadow = true; HUMG.add(ground);
  const hill = new THREE.Mesh(new THREE.SphereGeometry(70, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0xffffff, {map: HUM_GRASS})); hill.scale.y = .25; hill.position.y = -17.5; hill.receiveShadow = true; HUMG.add(hill);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(15.5, 15.5, .3, 40), stoneM(6, 6)); top.position.y = .02; top.receiveShadow = true; HUMG.add(top);
  for (let i = 0; i < 14; i++){ const h = new THREE.Mesh(new THREE.SphereGeometry(60 + hr() * 50, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0x6f9a52)); h.scale.y = .3 + hr() * .15; const a = i / 14 * Math.PI * 2; h.position.set(Math.cos(a) * (440 + hr() * 120), -18, Math.sin(a) * (440 + hr() * 120)); HUMG.add(h); }
  for (let i = 0; i < 70; i++){ const a = hr() * Math.PI * 2, r = 22 + hr() * 120; const x = Math.cos(a) * r, z = Math.sin(a) * r; const d = Math.hypot(x, z); const y = d < 70 ? -17.5 + 17.5 * Math.sqrt(Math.max(0, 1 - (d / 70) ** 2)) : -17.6;
    const f = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8 + hr() * 1.2, 0), vstd(0x3f7a3a, {flatShading: true})); f.position.set(x, y + 2.2, z); f.castShadow = true; HUMG.add(f); const tr = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, 1.6, 6), vstd(0x5a3e26)); tr.position.set(x, y + .7, z); HUMG.add(tr); }
  // remparts (ouverture de la porte vers +z)
  for (let i = 0; i < 28; i++){ const a = (i + .5) / 28 * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < .16) continue; const w = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.2, 1), stoneM(2, 2)); w.position.set(Math.cos(a) * 15, 2.1, Math.sin(a) * 15); w.rotation.y = -a + Math.PI / 2; w.castShadow = true; w.receiveShadow = true; HUMG.add(w); }
  const gate = new THREE.Group(); for (const s of [-1, 1]){ const pil = new THREE.Mesh(new THREE.BoxGeometry(1.4, 5.4, 1.6), stoneM(1, 2)); pil.position.set(s * 2, 2.7, 0); gate.add(pil); } const lint = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.4, 1.6), stoneM(2, 1)); lint.position.y = 6; gate.add(lint);
  for (const s of [-1, 1]){ const door = new THREE.Mesh(new THREE.BoxGeometry(1.25, 4.6, .15), vstd(0x6a4428)); door.position.set(s * 1.85, 2.3, .9); door.rotation.y = s * -1.1; gate.add(door); }
  gate.position.set(0, 0, 15); HUMG.add(gate); HUMG.userData.gate = gate;
  // maisons serrées
  const houses = [[-8, -6], [-4, -9], [1, -10], [6, -8], [9, -3], [-10, 0], [-10.5, 6], [11, 2], [10, 8], [-7, -1.5]];
  houses.forEach(([x, z], i) => { const w = 4 + (i % 3) * .6, h = 4 + (i % 4) * .7; const hg = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 4), stoneM(2, 2)); b.position.y = h / 2; b.castShadow = true; b.receiveShadow = true; hg.add(b);
    const r = new THREE.Mesh(roofGeo(w + .2, 4.2, 1.3), vstd([0xb0563a, 0xa04a32, 0xc06a44][i % 3])); r.position.y = h; hg.add(r);
    for (const sx of [-1, 1]){ const wi = new THREE.Mesh(new THREE.PlaneGeometry(.7, .9), vstd(0x3a4a3a)); wi.position.set(sx * w / 4, h * .66, 2.01); hg.add(wi); const sh = new THREE.Mesh(new THREE.PlaneGeometry(.3, .9), vstd(0x4a7a5a)); sh.position.set(sx * w / 4 + .5, h * .66, 2.02); hg.add(sh); }
    const d = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.8), vstd(0x5a3a22)); d.position.set(0, .9, 2.01); hg.add(d);
    hg.position.set(x, 0, z); hg.rotation.y = Math.atan2(-x, -z) + Math.PI; HUMG.add(hg); });
  // clocher (campanile) + église
  const tw = new THREE.Mesh(new THREE.BoxGeometry(2.6, 16, 2.6), stoneM(1, 5)); tw.position.set(-3.5, 8, -1.5); tw.castShadow = true; HUMG.add(tw);
  const bel = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 2.8), vstd(0x3a3228)); bel.position.set(-3.5, 14.6, -1.5); HUMG.add(bel); for (let k = 0; k < 4; k++){ const op = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.6, .9), stoneM(1, 1)); op.position.set(-3.5, 14.6, -1.5); op.rotation.y = k * Math.PI / 2; HUMG.add(op); }
  const sp = new THREE.Mesh(new THREE.ConeGeometry(2.1, 3, 4), vstd(0xa04a32)); sp.rotation.y = Math.PI / 4; sp.position.set(-3.5, 17.5, -1.5); HUMG.add(sp);
  const ch = new THREE.Mesh(new THREE.BoxGeometry(5, 6, 9), stoneM(2, 3)); ch.position.set(2, 3, -3); ch.castShadow = true; HUMG.add(ch); const chr = new THREE.Mesh(roofGeo(5.2, 9.2, 2), vstd(0xa04a32)); chr.position.set(2, 6, -3); HUMG.add(chr);
  // loggia communale
  const lg = new THREE.Group(); const roof = new THREE.Mesh(roofGeo(5, 3.6, 1.2), vstd(0xa04a32)); roof.position.y = 3.4; lg.add(roof); const slab = new THREE.Mesh(new THREE.BoxGeometry(5.6, .3, 4), stoneM(2, 1)); slab.position.y = 3.3; lg.add(slab);
  for (const [x, z] of [[-2.4, -1.6], [2.4, -1.6], [-2.4, 1.6], [2.4, 1.6]]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.22, .26, 3.2, 10), stoneM(1, 1)); c.position.set(x, 1.6, z); lg.add(c); }
  const tb = new THREE.Mesh(new THREE.BoxGeometry(2.8, .3, 1.2), stoneM(1, 1)); tb.position.y = 1.15; lg.add(tb); const tl = new THREE.Mesh(new THREE.BoxGeometry(.5, 1.1, .5), stoneM(1, 1)); tl.position.y = .55; lg.add(tl);
  lg.position.set(5.2, 0, 4.2); lg.rotation.y = -1.25; HUMG.add(lg); HUMG.userData.loggia = lg;
}
// ---- l'allée des Glagolitiques (en contrebas, au loin) ----
const GLAG = new THREE.Group(); scene.add(GLAG);
const GL_CH = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function glagShape(c, i, x, y, s){ c.save(); c.translate(x, y); c.lineWidth = s * .1; c.lineCap = 'round'; c.lineJoin = 'round'; const L = (a, b, d, e) => { c.beginPath(); c.moveTo(a * s, b * s); c.lineTo(d * s, e * s); c.stroke(); }; const O = (a, b, r) => { c.beginPath(); c.arc(a * s, b * s, r * s, 0, 7); c.stroke(); };
  [() => { L(0, -.45, 0, .45); L(-.35, -.2, .35, -.2); O(-.35, .3, .12); O(.35, .3, .12); }, () => { c.strokeRect(-.3 * s, -.05 * s, .6 * s, .5 * s); O(0, -.3, .2); }, () => { O(0, -.22, .2); O(0, .22, .2); L(-.35, 0, .35, 0); },
   () => { O(-.12, -.15, .22); L(.1, -.1, .3, .45); L(-.3, .45, .3, .45); }, () => { L(-.35, .4, 0, -.4); L(0, -.4, .35, .4); L(-.35, .4, .35, .4); O(0, .1, .12); }, () => { O(0, 0, .3); L(0, -.45, 0, .45); },
   () => { O(-.3, 0, .14); O(0, 0, .14); O(.3, 0, .14); L(-.3, -.4, .3, .4); }, () => { L(-.3, -.4, .3, -.4); L(.3, -.4, 0, 0); L(0, 0, -.3, -.4); L(-.3, .4, .3, .4); L(.3, .4, 0, 0); L(0, 0, -.3, .4); }, () => { O(0, 0, .32); L(-.32, 0, .32, 0); L(0, -.32, 0, .32); },
   () => { L(0, -.45, 0, .45); O(-.22, -.1, .14); O(.22, .2, .14); }, () => { c.strokeRect(-.3 * s, -.3 * s, .6 * s, .6 * s); L(-.3, .3, .3, -.3); O(0, -.42, .08); }][i](); c.restore(); }
{ const road = new THREE.Mesh(new THREE.PlaneGeometry(5, 200), vstd(0x9a8f7a)); road.rotation.x = -Math.PI / 2; road.position.set(0, -17.55, 0); road.receiveShadow = true; GLAG.add(road);
  for (let i = 0; i < 6; i++){ const z = 60 - i * 22; const s = i % 2 ? 1 : -1; const m = new THREE.Group(); const blk = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3.2 + (i % 3) * .6, 1.2), stoneM(1, 2)); blk.position.y = 1.6 + (i % 3) * .3; blk.castShadow = true; m.add(blk);
    const lt = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), vstd(0xffffff, {map: canvasTex(256, 256, (c) => { c.fillStyle = '#cbbfa8'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#4a3a2a'; glagShape(c, i, 128, 128, 200); }), transparent: false})); lt.position.set(0, 2.2 + (i % 3) * .3, .61); m.add(lt);
    m.position.set(s * 4, -17.6, z); m.rotation.y = s > 0 ? -.5 : .5; GLAG.add(m); }
  GLAG.position.set(200, 0, 0); }
// ---- figurines ----
function humFig(coat, hair, o = {}){ const p = ancien({coat}); p.userData.skin = o.skin || '#e8c3a0'; if (o.skin){ p.userData.head.material[0].color.set(o.skin); p.userData.faceM.map = oldFace('calm', o.skin); }
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.42, .44, .22, 18), vstd(o.cap)); h.position.y = 2.75; p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.5, .05, .3), vstd(o.cap)); v.position.set(0, 2.66, .4); p.add(v); }
  if (o.scarf){ const s = new THREE.Mesh(new THREE.TorusGeometry(.34, .1, 8, 18), vstd(o.scarf)); s.rotation.x = Math.PI / 2; s.position.y = 1.85; p.add(s); }
  scene.add(p); return p; }
function humMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const humLocals = [humFig(0x5a6a4a, 0xb8b8b8, {scarf: 0xa83a2a}), humFig(0x8a4a3a, 0x3a2614, {skin: '#d8a880'}), humFig(0x3a5a7a, 0x6a3a1a), humFig(0x6a5a3a, 0x8a8a8a, {scarf: 0x2a5a8a}), humFig(0x7a3a5a, 0x2a1d14, {skin: '#c89a74'}), humFig(0x2a5a4a, 0xd8d8d8)];
const humMen = [humFig(0x2a2a30, 0x5a4030, {cap: 0x1a1a1a}), humFig(0x4a3a2a, 0x8a8a8a, {cap: 0x3a2a1a}), humFig(0x3a4a3a, 0x2a1d14, {cap: 0x1a1a1a}), humFig(0x5a4a5a, 0xb8b8b8, {cap: 0x2a2a2a}), humFig(0x6a3a2a, 0x3a2614, {cap: 0x1a1a1a, skin: '#d8a880'})];
const humTourists = [humFig(0xd62828, 0x2a1d14), humFig(0xf2b705, 0x6a3a1a, {skin: '#c08a62'})];
// le bâton de vote (raboš) + couteau
const rabos = new THREE.Group(); scene.add(rabos); { const st = new THREE.Mesh(new THREE.BoxGeometry(2.4, .18, .18), vstd(0xb88a52, {roughness: .9})); rabos.add(st);
  const notches = []; for (let i = 0; i < 14; i++){ const n = new THREE.Mesh(new THREE.BoxGeometry(.035, .2, .1), vstd(0x3a2412)); n.position.set(-1.05 + i * .15, 0, .06); rabos.add(n); notches.push(n); } rabos.userData.notches = notches;
  const knife = new THREE.Group(); const bl = new THREE.Mesh(new THREE.BoxGeometry(.06, .5, .02), vstd(0xd8dde2, {metalness: .8, roughness: .3})); bl.position.y = -.25; knife.add(bl); const hd = new THREE.Mesh(new THREE.BoxGeometry(.1, .45, .08), vstd(0x5a3a22)); hd.position.y = .22; knife.add(hd); rabos.add(knife); rabos.userData.knife = knife; }
// documents
const humCensus = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('HUM', 410, 130); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText('habitants recensés', 410, 185);
  [['2001', 17], ['2011', 30], ['2021', 52]].forEach(([y, n], i) => { const yy = 320 + i * 250; c.font = '700 54px "DejaVu Serif", serif'; c.fillStyle = '#2a2018'; c.fillText(y, 410, yy); c.fillStyle = '#7a2a1a'; c.fillRect(160, yy + 30, n * 9, 60); c.font = '700 64px "DejaVu Serif", serif'; c.fillText(String(n), 160 + n * 9 + 70, yy + 82); });
  c.fillStyle = '#2a2018'; c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('recensements croates', 410, 1100); }), roughness: .9})); scene.add(humCensus);
const humMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 54px "DejaVu Serif", serif'; c.fillText('ISTRIE · CROATIE', 410, 110); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 155);
  c.fillStyle = '#9fc0d8'; c.fillRect(60, 200, 700, 880); c.fillStyle = '#c8d8a8'; c.strokeStyle = '#2a2018'; c.lineWidth = 4; c.beginPath(); c.moveTo(250, 240); c.lineTo(700, 230); c.lineTo(720, 520); c.lineTo(600, 760); c.lineTo(470, 1030); c.lineTo(330, 900); c.lineTo(180, 640); c.lineTo(160, 420); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = '#7a2a1a'; c.lineWidth = 6; c.setLineDash([16, 10]); c.beginPath(); c.arc(470, 420, 120, 0, 7); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#b22234'; c.beginPath(); c.arc(430, 450, 16, 0, 7); c.fill(); c.fillStyle = '#2a2018'; c.beginPath(); c.arc(520, 360, 12, 0, 7); c.fill();
  c.font = '700 44px "DejaVu Serif", serif'; c.fillStyle = '#7a2a1a'; c.fillText('Hum', 400, 520); c.fillStyle = '#2a2018'; c.font = '700 38px "DejaVu Serif", serif'; c.fillText('Buzet', 560, 330); c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText('territoire de la ville de Buzet', 470, 600); c.font = 'italic 40px "DejaVu Serif", serif'; c.fillText('mer Adriatique', 300, 1000); }), roughness: .9})); scene.add(humMap);
const humGlag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 50px "DejaVu Serif", serif'; c.fillText('L\'ALPHABET GLAGOLITIQUE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('le plus ancien alphabet slave', 410, 170);
  c.strokeStyle = '#4a3020'; GL_CH.slice(0, 9).forEach((ch, i) => glagShape(c, i, 180 + (i % 3) * 230, 330 + Math.floor(i / 3) * 230, 170)); c.fillStyle = '#2a2018'; c.font = 'italic 30px "DejaVu Serif", serif'; c.fillText('(lettres stylisées)', 410, 1010); c.font = '700 44px "DejaVu Serif", serif'; c.fillStyle = '#7a2a1a'; c.fillText('11 monuments de Roč à Hum', 410, 1080); }), roughness: .9})); scene.add(humGlag);
// biska : bouteille + verres
const biska = new THREE.Group(); scene.add(biska); { const gl = vstd(0xd8e8e0, {transparent: true, opacity: .35, roughness: .1}); const liq = vstd(0xc8d870, {transparent: true, opacity: .85, roughness: .2, emissive: 0x2a3010});
  const bt = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 1.4, 20), gl); bt.position.y = .7; biska.add(bt); const bl = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 1.1, 20), liq); bl.position.y = .58; biska.add(bl); const nk = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .5, 14), gl); nk.position.y = 1.65; biska.add(nk); const ck = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .2, 10), vstd(0x8a6a42)); ck.position.y = 1.95; biska.add(ck);
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(.355, .355, .5, 20, 1, true), vstd(0xffffff, {map: canvasTex(512, 160, (c) => { c.fillStyle = '#f6f0e1'; c.fillRect(0, 0, 512, 160); c.fillStyle = '#2a5a2a'; c.textAlign = 'center'; c.font = '700 70px "DejaVu Serif", serif'; c.fillText('BISKA', 256, 100); })})); lab.position.y = .7; biska.add(lab);
  for (const x of [-.9, .9]){ const g = new THREE.Mesh(new THREE.CylinderGeometry(.16, .1, .4, 14, 1, true), gl); g.position.set(x, .2, .3); biska.add(g); const l = new THREE.Mesh(new THREE.CylinderGeometry(.13, .09, .22, 14), liq); l.position.set(x, .12, .3); biska.add(l); }
  const sprig = new THREE.Group(); for (let i = 0; i < 5; i++){ const lf = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), vstd(0x6a8a3a)); lf.scale.set(1, .4, 2); lf.position.set(-.3 + i * .15, .05, -.6 + (i % 2) * .1); lf.rotation.y = i; sprig.add(lf); const be = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), vstd(0xf4f0e0)); be.position.set(-.3 + i * .15, .12, -.5); sprig.add(be); } biska.add(sprig);
  const tbl = new THREE.Mesh(new THREE.BoxGeometry(4, .1, 2.4), vstd(0x7a5a3a)); tbl.position.y = -.05; biska.add(tbl); }
ALL.push(HUMG, GLAG, ...humLocals, ...humMen, ...humTourists, rabos, humCensus, humMap, humGlag, biska);
