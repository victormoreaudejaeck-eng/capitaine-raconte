// ===================== « ET C'EST VRAI » : Coober Pedy, la ville qui vit sous terre (Australie) =====================
const CP = new THREE.Group(); scene.add(CP);
const sandTex = noiseTex(512, 512, '#c8743c', ['#a85a2a', '#e09a5a', '#8a4a22', '#d88a4a'], 6000, 3); sandTex.wrapS = sandTex.wrapT = THREE.RepeatWrapping; sandTex.repeat.set(30, 30);
const rockTex = canvasTex(512, 512, (c) => { const cols = ['#d98a5a', '#e8b48a', '#c8704a', '#f0caa0', '#b8603a', '#e0a070']; let y = 0; const r = rng(7); while (y < 512){ const h = 8 + r() * 30; c.fillStyle = cols[Math.floor(r() * cols.length)]; c.fillRect(0, y, 512, h + 2); y += h; }
  c.strokeStyle = 'rgba(90,40,20,.25)'; c.lineWidth = 3; for (let i = 0; i < 90; i++){ const x = r() * 512, yy = r() * 512; c.beginPath(); c.arc(x, yy, 14 + r() * 20, .3, 2.4); c.stroke(); } });
rockTex.wrapS = rockTex.wrapT = THREE.RepeatWrapping;
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), vstd(0xffffff, {map: sandTex})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; CP.add(g); }
// terrils blancs + puits de mine (« mullock heaps »)
const holes = []; { const r = rng(11); for (let i = 0; i < 200; i++){ const a = r() * 6.28, d = 45 + r() * 240, x = Math.cos(a) * d, z = Math.sin(a) * d - 40; if (Math.abs(x) < 30 && z > -60 && z < 30) continue; const s = 2 + r() * 4;
    const m = new THREE.Mesh(new THREE.ConeGeometry(s, s * .8, 9), vstd([0xeee2c8, 0xe2d2b0, 0xf4ead6][i % 3], {flatShading: true})); m.position.set(x, s * .4, z); m.castShadow = true; m.receiveShadow = true; CP.add(m);
    const h = new THREE.Mesh(new THREE.CircleGeometry(.9, 14), vstd(0x140c08)); h.rotation.x = -Math.PI / 2; h.position.set(x + s + 1.2, .03, z); CP.add(h); holes.push([x + s + 1.2, z]); } }
// la colline et ses maisons creusées (portes, fenêtres, cheminées d'aération)
const hill = new THREE.Group(); CP.add(hill);
{ const rt = rockTex.clone(); rt.repeat.set(4, 1); rt.needsUpdate = true; const b = new THREE.Mesh(new THREE.BoxGeometry(60, 9, 24), vstd(0xffffff, {map: rt})); b.position.set(0, 4.5, -32); b.castShadow = true; b.receiveShadow = true; hill.add(b);
  const top = new THREE.Mesh(new THREE.BoxGeometry(56, 2, 20), vstd(0xc8743c, {flatShading: true})); top.position.set(0, 9.6, -33); hill.add(top);
  const doorCols = [0x2a5a8a, 0x8a2a2a, 0x2a6a4a, 0xe0b030, 0x5a3a8a];
  for (let i = 0; i < 5; i++){ const x = -22 + i * 11; const fr = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.4, .3), vstd(0xf2e6d0)); fr.position.set(x, 1.7, -19.9); hill.add(fr);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.8), vstd(doorCols[i])); d.position.set(x, 1.4, -19.7); hill.add(d);
    for (const wx of [-3, 3]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.1), vstd(0xbfd8e8, {roughness: .2})); w.position.set(x + wx, 2.4, -19.98); hill.add(w); const wf = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.4), vstd(0xf2e6d0)); wf.position.set(x + wx, 2.4, -19.99); hill.add(wf); }
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 3, 12), vstd(0xf4f4f0, {roughness: .4})); pipe.position.set(x + 1, 11.5, -26); pipe.castShadow = true; hill.add(pipe); const cap = new THREE.Mesh(new THREE.ConeGeometry(.55, .5, 12), vstd(0xd8d8d4)); cap.position.set(x + 1, 13.2, -26); hill.add(cap); } }
// petites maisons en surface + panneau de la ville
const town = new THREE.Group(); CP.add(town);
{ const r = rng(3); for (let i = 0; i < 10; i++){ const g = new THREE.Group(); const w = 6 + r() * 3; const b = new THREE.Mesh(new THREE.BoxGeometry(w, 3, 5), vstd([0xf0e0c4, 0xe8d4b0, 0xd8e0e4][i % 3])); b.position.y = 1.5; g.add(b); const rf = new THREE.Mesh(new THREE.BoxGeometry(w + .6, .2, 5.6), vstd(0xb8bcc0, {metalness: .5, roughness: .4})); rf.position.y = 3.1; rf.rotation.x = .08; g.add(rf);
    g.traverse(o => { if (o.isMesh){ o.castShadow = true; o.receiveShadow = true; } }); g.position.set((i % 2 ? 1 : -1) * (40 + r() * 30), 0, -10 + i * 9 - r() * 4); g.rotation.y = r() * .4; town.add(g); } }
const cpSign = new THREE.Group(); scene.add(cpSign);
{ const tex = canvasTex(1024, 512, (c) => { c.fillStyle = '#1f5a3a'; c.fillRect(0, 0, 1024, 512); c.strokeStyle = '#fff'; c.lineWidth = 16; c.strokeRect(24, 24, 976, 464); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 140px Inter'; c.fillText('COOBER PEDY', 512, 230); c.font = '700 64px Inter'; c.fillText('OPAL CAPITAL OF THE WORLD', 512, 360); });
  const p = new THREE.Mesh(new THREE.BoxGeometry(5, 2.5, .15), [vstd(0x1f5a3a), vstd(0x1f5a3a), vstd(0x1f5a3a), vstd(0x1f5a3a), vstd(0xffffff, {map: tex}), vstd(0x1f5a3a)]); p.position.y = 3; p.castShadow = true; cpSign.add(p);
  for (const x of [-2, 2]){ const post = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 3, 8), vstd(0x888888, {metalness: .5})); post.position.set(x, 1.5, -.1); cpSign.add(post); } }
// thermomètre géant (colonne animable)
function thermo(label){ const g = new THREE.Group(); const board = new THREE.Mesh(new THREE.BoxGeometry(1.4, 4, .12), vstd(0xffffff, {map: canvasTex(256, 732, (c) => { c.fillStyle = '#f6f0e1'; c.fillRect(0, 0, 256, 732); c.fillStyle = '#1e1e1e'; c.font = '700 34px Inter'; c.textAlign = 'right'; for (let k = 0; k <= 5; k++){ const y = 620 - k * 105; c.fillRect(150, y - 3, 40, 6); c.fillText((k * 10) + '°', 140, y + 12); } })})); board.position.y = 2; g.add(board);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, 3.2, 14), vstd(0xffffff, {transparent: true, opacity: .45, roughness: .1})); tube.position.set(.32, 2.1, .12); g.add(tube);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), vstd(0xd61f1f, {emissive: 0x5a0000})); bulb.position.set(.32, .4, .14); g.add(bulb);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1, 10), vstd(0xd61f1f, {emissive: 0x5a0000})); col.position.set(.32, .5, .14); g.add(col); g.userData.col = col; return g; }
function setThermo(th, deg){ const h = Math.max(.05, (deg / 50) * 3.0 * .96 + .25); th.userData.col.scale.y = h; th.userData.col.position.y = .4 + h / 2; }
const thHot = thermo(); scene.add(thHot); const thCool = thermo(); scene.add(thCool);
// l'opale
const opalTex = canvasTex(256, 256, (c) => { c.fillStyle = '#dff6ff'; c.fillRect(0, 0, 256, 256); const cols = ['#3af2ff', '#ff3ad2', '#5aff6a', '#ffd23a', '#3a7aff', '#ff6a3a']; for (let i = 0; i < 160; i++){ c.fillStyle = cols[i % 6]; c.globalAlpha = .7; c.beginPath(); c.arc(Math.random() * 256, Math.random() * 256, 6 + Math.random() * 16, 0, 7); c.fill(); } c.globalAlpha = 1; });
const opal = new THREE.Mesh(new THREE.IcosahedronGeometry(.16, 1), new THREE.MeshStandardMaterial({map: opalTex, emissive: 0xffffff, emissiveMap: opalTex, emissiveIntensity: .55, roughness: .15, metalness: .1, flatShading: true})); opal.scale.set(1.3, .8, 1); scene.add(opal);
// treuil au-dessus d'un puits + pioche
const hoist = new THREE.Group(); scene.add(hoist);
{ const wood = vstd(0x8a5a32); for (const x of [-1.2, 1.2]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.2, 2.6, .2), wood); p.position.set(x, 1.3, 0); hoist.add(p); } const bar = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 2.8, 10), wood); bar.rotation.z = Math.PI / 2; bar.position.y = 2.4; hoist.add(bar);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.6, 6), vstd(0xd8c8a0)); rope.position.y = 1.6; hoist.add(rope); const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.35, .28, .5, 14), vstd(0x6a6a6a, {metalness: .6, roughness: .4})); bucket.position.y = .6; hoist.add(bucket); hoist.userData.bucket = bucket; hoist.userData.rope = rope;
  const hole = new THREE.Mesh(new THREE.CircleGeometry(.8, 16), vstd(0x0c0806)); hole.rotation.x = -Math.PI / 2; hole.position.y = .02; hoist.add(hole); const heap = new THREE.Mesh(new THREE.ConeGeometry(2, 1.6, 9), vstd(0xeee2c8, {flatShading: true})); heap.position.set(3, .8, -1); hoist.add(heap); }
const pick = new THREE.Group(); scene.add(pick); { const h = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.6, 8), vstd(0x8a5a32)); h.position.y = .8; pick.add(h); const hd = new THREE.Mesh(new THREE.BoxGeometry(1.1, .1, .1), vstd(0x5a5a5a, {metalness: .7, roughness: .4})); hd.position.y = 1.6; pick.add(hd); }
// intérieur d'une maison creusée (salon) — murs de grès à coups de pioche
function cave(w, h, d, rep){ const t = rockTex.clone(); t.repeat.set(rep, 1); t.needsUpdate = true; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), vstd(0xffffff, {map: t, side: THREE.BackSide})); m.position.y = h / 2; m.receiveShadow = true; return m; }
const dugout = new THREE.Group(); scene.add(dugout);
{ dugout.add(cave(12, 4, 10, 3)); const rug = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), vstd(0x8a2a3a)); rug.rotation.x = -Math.PI / 2; rug.position.y = .02; dugout.add(rug);
  const sofa = new THREE.Group(); const s1 = new THREE.Mesh(new THREE.BoxGeometry(3.4, .6, 1.2), vstd(0x2a5a7a)); s1.position.y = .5; sofa.add(s1); const s2 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1, .3), vstd(0x2a5a7a)); s2.position.set(0, 1.1, -.5); sofa.add(s2); for (const x of [-1.6, 1.6]){ const a = new THREE.Mesh(new THREE.BoxGeometry(.3, .9, 1.2), vstd(0x244e6a)); a.position.set(x, .7, 0); sofa.add(a); } sofa.position.set(0, 0, -3.6); dugout.add(sofa);
  const tbl = new THREE.Mesh(new THREE.BoxGeometry(1.6, .1, .9), vstd(0x8a5a32)); tbl.position.set(0, .7, -1.4); dugout.add(tbl); const tl = new THREE.Mesh(new THREE.BoxGeometry(1.4, .6, .7), vstd(0x6a4222)); tl.position.set(0, .35, -1.4); dugout.add(tl);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.25, 14, 10), vstd(0xfff0c8, {emissive: 0xffd890, emissiveIntensity: 1.2})); lamp.position.set(-3.5, 1.8, -3.8); dugout.add(lamp); const ls = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 1.6, 6), vstd(0x333333)); ls.position.set(-3.5, .8, -3.8); dugout.add(ls);
  const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.1), vstd(0xffffff, {map: canvasTex(320, 220, (c) => { c.fillStyle = '#6a3a1a'; c.fillRect(0, 0, 320, 220); c.fillStyle = '#f0a050'; c.fillRect(14, 14, 292, 192); c.fillStyle = '#c8602a'; c.fillRect(14, 140, 292, 66); c.fillStyle = '#fff3c0'; c.beginPath(); c.arc(220, 80, 30, 0, 7); c.fill(); })})); pic.position.set(1.8, 2.4, -4.95); dugout.add(pic);
  const pl = new THREE.PointLight(0xffd8a0, 18, 14, 1.4); pl.position.set(0, 3.4, -1); dugout.add(pl);
  const bed = new THREE.Group(); const bb = new THREE.Mesh(new THREE.BoxGeometry(2.2, .6, 3.2), vstd(0xf4f0e8)); bb.position.y = .4; bed.add(bb); const bl = new THREE.Mesh(new THREE.BoxGeometry(2.25, .2, 2), vstd(0xd8a030)); bl.position.set(0, .75, .55); bed.add(bl); const pw = new THREE.Mesh(new THREE.BoxGeometry(1.6, .3, .6), vstd(0xffffff)); pw.position.set(0, .82, -1.2); bed.add(pw); bed.position.set(4, 0, 2.6); bed.rotation.y = -Math.PI / 2; dugout.add(bed); }
dugout.traverse(o => { if (o.isMesh && o.material.side !== THREE.BackSide) o.castShadow = true; });
// l'église souterraine
const church = new THREE.Group(); scene.add(church);
{ church.add(cave(14, 6, 22, 4)); for (let i = 0; i < 5; i++) for (const x of [-2.8, 2.8]){ const pew = new THREE.Mesh(new THREE.BoxGeometry(3.6, .5, .7), vstd(0x7a4a26)); pew.position.set(x, .45, -2 + i * 2.2); church.add(pew); const back = new THREE.Mesh(new THREE.BoxGeometry(3.6, .8, .12), vstd(0x6a3e1e)); back.position.set(x, .9, -1.65 + i * 2.2); church.add(back); }
  const altar = new THREE.Mesh(new THREE.BoxGeometry(3, 1.1, 1.2), vstd(0xf4ead6)); altar.position.set(0, .55, -8); church.add(altar);
  const ico = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 3.2), vstd(0xffffff, {map: canvasTex(450, 320, (c) => { c.fillStyle = '#c89a2a'; c.fillRect(0, 0, 450, 320); for (const [x, w] of [[30, 110], [170, 110], [310, 110]]){ c.fillStyle = '#7a1a1a'; c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 90); c.arc(x + w / 2, 90, w / 2, Math.PI, 0); c.lineTo(x + w, 300); c.fill(); c.fillStyle = '#f2d27a'; c.beginPath(); c.arc(x + w / 2, 110, 26, 0, 7); c.fill(); c.fillStyle = '#e8c3a0'; c.beginPath(); c.arc(x + w / 2, 112, 17, 0, 7); c.fill(); } }), emissive: 0x3a2a08})); ico.position.set(0, 3.4, -10.95); church.add(ico);
  const cr = new THREE.Group(); const v = new THREE.Mesh(new THREE.BoxGeometry(.18, 1.4, .1), vstd(0xd8b040, {metalness: .8, roughness: .3})); cr.add(v); const hz = new THREE.Mesh(new THREE.BoxGeometry(.8, .16, .1), vstd(0xd8b040, {metalness: .8, roughness: .3})); hz.position.y = .3; cr.add(hz); cr.position.set(0, 1.9, -8); church.add(cr);
  for (const x of [-1.1, 1.1]){ const cd = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .5, 8), vstd(0xfff8e0, {emissive: 0xffe0a0, emissiveIntensity: 1.5})); cd.position.set(x, 1.35, -8); church.add(cd); }
  const pl = new THREE.PointLight(0xffd8a0, 30, 22, 1.2); pl.position.set(0, 5, -3); church.add(pl); }
// le golf sans herbe, la nuit
const golf = new THREE.Group(); scene.add(golf);
{ const flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, 2.6, 8), vstd(0xf4f4f4)); pole.position.y = 1.3; flag.add(pole); const fl = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), vstd(0xff3a3a, {side: THREE.DoubleSide, emissive: 0x5a0a0a})); fl.position.set(.47, 2.25, 0); flag.add(fl); const cup = new THREE.Mesh(new THREE.CircleGeometry(.2, 14), vstd(0x0a0806)); cup.rotation.x = -Math.PI / 2; cup.position.y = .03; flag.add(cup); flag.position.set(0, 0, -14); golf.add(flag);
  const green = new THREE.Mesh(new THREE.CircleGeometry(4, 30), vstd(0x7a4a2a)); green.rotation.x = -Math.PI / 2; green.position.set(0, .015, -14); golf.add(green);
  const mat = new THREE.Mesh(new THREE.BoxGeometry(.7, .04, .5), vstd(0x3aa84a)); mat.position.set(.5, .03, .4); golf.add(mat);
  const club = new THREE.Group(); const sh = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.5, 6), vstd(0xc0c0c0, {metalness: .8, roughness: .3})); sh.position.y = .75; club.add(sh); const hd = new THREE.Mesh(new THREE.BoxGeometry(.25, .1, .08), vstd(0x9a9a9a, {metalness: .8})); hd.position.set(.08, 0, 0); club.add(hd); club.position.set(.7, 0, .3); golf.add(club); golf.userData.club = club; }
const gBall = new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 12), new THREE.MeshStandardMaterial({color: 0xc8ff8a, emissive: 0x9cff5a, emissiveIntensity: 3})); scene.add(gBall);
const gLight = new THREE.PointLight(0x9cff5a, 4, 4, 1.5); gBall.add(gLight);
// les habitants
function setHair(p, col){ p.children.forEach(o => { if (o.material && o.material.color && o.material.color.getHex() === 0xd8d8d8) o.material = vstd(col); }); }
function hatOn(p, col = 0x8a6a42){ const br = new THREE.Mesh(new THREE.CylinderGeometry(.66, .66, .05, 20), vstd(col)); br.position.y = 2.55; p.add(br); const cr = new THREE.Mesh(new THREE.CylinderGeometry(.36, .42, .34, 18), vstd(col)); cr.position.y = 2.74; p.add(cr); return p; }
const cpPeople = [0, 1, 2, 3].map(i => { const p = ancien({coat: [0xd62828, 0x2a5aa8, 0xf2b705, 0x2b8a3e][i]}); setHair(p, [0x3a2614, 0x6a3a1a, 0x1a1410, 0x8a6a4a][i]); return p; });
const boy = ancien({coat: 0x4a7ab8}); setHair(boy, 0x6a3a1a); boy.scale.setScalar(.78);
const miners = [0, 1, 2].map(i => { const p = ancien({coat: [0x8a6a4a, 0x5a6a7a, 0x6a5a3a][i]}); setHair(p, 0x3a2614); return hatOn(p, [0x8a6a42, 0x6a5a3a, 0x9a7a52][i]); });
const golfer = ancien({coat: 0xf2f2f2}); setHair(golfer, 0x1a1410); hatOn(golfer, 0xf2f2f2);
ALL.push(CP, cpSign, thHot, thCool, opal, hoist, pick, dugout, church, golf, gBall, boy, golfer, ...cpPeople, ...miners);
function cpLook(){ look('day'); setSky('cp', 38, 25, 3, .9, .004); renderer.toneMappingExposure = .72; sunLight.intensity = 3.3; sunLight.color.set(0xfff0d8); hemi.intensity = 1.5; hemi.color.set(0xdfeaff); hemi.groundColor.set(0x8a5a3a); scene.fog = new THREE.Fog(0xf0d8b8, 180, 900); bloom.strength = .1; scene.environment = null; }
