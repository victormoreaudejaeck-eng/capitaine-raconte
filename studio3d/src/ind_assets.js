// ===================== USS INDIANAPOLIS (1945) : assets =====================
const HAZE = vstd(0x8a939c, {roughness: .7}), HAZED = vstd(0x5a636d, {roughness: .7}), DECKI = vstd(0x6f6a5e, {roughness: .9}), BOOT = vstd(0x1c1f24, {roughness: .8});
// ---- le croiseur (figurine) : proue vers +z ----
const cruiser = new THREE.Group(); scene.add(cruiser);
{ const s = new THREE.Shape(); s.moveTo(-3.2, 28); s.lineTo(3.2, 28); s.lineTo(3.5, -8); s.quadraticCurveTo(2.8, -24, 0, -33); s.quadraticCurveTo(-2.8, -24, -3.5, -8); s.closePath();
  const hg = new THREE.ExtrudeGeometry(s, {depth: 6, bevelEnabled: false}); hg.rotateX(-Math.PI / 2); const hull = new THREE.Mesh(hg, HAZE); hull.position.y = -4; hull.castShadow = true; cruiser.add(hull);
  const bt = new THREE.Mesh(new THREE.ExtrudeGeometry(s, {depth: .5, bevelEnabled: false}).rotateX(-Math.PI / 2), BOOT); bt.scale.set(1.01, 1, 1.002); bt.position.y = -.25; cruiser.add(bt);
  const dk = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), DECKI); dk.position.y = 2.02; dk.receiveShadow = true; cruiser.add(dk);
  const box = (w, h, d, x, y, z, m = HAZE) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; cruiser.add(b); return b; };
  box(5, 2.6, 16, 0, 3.3, 3); box(4, 2.4, 6, 0, 5.8, 7); box(3, 2, 3.4, 0, 8, 8); box(3.4, .3, 1.2, 0, 9.1, 9.6, HAZED);
  for (let i = 0; i < 6; i++){ const w = new THREE.Mesh(new THREE.BoxGeometry(.4, .3, .05), vstd(0x1a2430)); w.position.set(-1.2 + i * .48, 8.3, 9.72); cruiser.add(w); }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(.18, .28, 11, 8), HAZED); mast.position.set(0, 13, 6.4); cruiser.add(mast); box(2.6, .15, .15, 0, 16, 6.4, HAZED); box(1.4, .8, 1.4, 0, 11.4, 6.4, HAZED);
  for (const z of [1.2, -4.6]){ const f = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 5.2, 16), HAZE); f.position.set(0, 7, z); f.rotation.x = -.08; f.castShadow = true; cruiser.add(f); const cap = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, .4, 16), BOOT); cap.position.set(0, 9.6, z - .2); cruiser.add(cap); }
  const turret = (z, y, back) => { const g = new THREE.Group(); const tb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 3.6), HAZE); tb.castShadow = true; g.add(tb); const fr = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, .6), HAZE); fr.position.set(0, -.1, 1.9); g.add(fr);
    for (const x of [-.9, 0, .9]){ const b = new THREE.Mesh(new THREE.CylinderGeometry(.13, .17, 5.5, 8), HAZED); b.rotation.x = Math.PI / 2 - .04; b.position.set(x, .1, 4.6); g.add(b); } g.position.set(0, y, z); if (back) g.rotation.y = Math.PI; cruiser.add(g); };
  turret(18, 2.9, false); turret(13, 4.3, false); turret(-15, 2.9, true);
  box(1.6, 1.2, 1.6, 2.6, 4.9, -9, HAZE); box(1.6, 1.2, 1.6, -2.6, 4.9, -9, HAZE);
  
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .9), new THREE.MeshBasicMaterial({map: canvasTex(140, 90, (c) => { for (let i = 0; i < 13; i++){ c.fillStyle = i % 2 ? '#fff' : '#b22234'; c.fillRect(0, i * 90 / 13, 140, 90 / 13 + 1); } c.fillStyle = '#3c3b6e'; c.fillRect(0, 0, 60, 48); }), side: THREE.DoubleSide})); flag.position.set(.75, 15.4, 6.4); flag.rotation.y = Math.PI / 2; cruiser.add(flag); cruiser.userData.flag = flag;
  const crate = new THREE.Group(); const wood = vstd(0x9a7442, {roughness: .9}); const cb = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.9), wood); cb.castShadow = true; crate.add(cb);
  for (const z of [-.7, .7]){ const st = new THREE.Mesh(new THREE.BoxGeometry(1.46, 1.16, .14), vstd(0x6a4a26)); st.position.z = z; crate.add(st); } crate.position.set(-1.2, 2.6, -11.5); cruiser.add(crate); cruiser.userData.crate = crate; }
// ---- marins (figurines avec bras, gilet de sauvetage, bachi blanc) ----
function sailorFig(o = {}){ const p = ancien({coat: o.shirt ?? 0x8fb0d0}); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius;
    if (r === .16) c.visible = false; if (c.material && c.material.color && c.material.color.getHex() === 0xd8d8d8) c.material = vstd(o.hair ?? 0x3a2614); });
  const arms = []; for (const s of [-1, 1]){ const pv = new THREE.Group(); pv.position.set(s * .5, 1.72, 0); const a = new THREE.Mesh(new THREE.CapsuleGeometry(.12, .6, 4, 8), vstd(o.shirt ?? 0x8fb0d0)); a.position.y = -.42; a.castShadow = true; pv.add(a);
    const hnd = new THREE.Mesh(new THREE.SphereGeometry(.13, 10, 8), vstd(0xe8c3a0)); hnd.position.y = -.82; pv.add(hnd); pv.rotation.z = s * .18; p.add(pv); arms.push(pv); }
  if (o.vest !== false){ const v = new THREE.Mesh(new THREE.CylinderGeometry(.52, .5, .85, 18), vstd(o.vestCol ?? 0xd9963a, {roughness: .95})); v.position.y = 1.42; v.castShadow = true; p.add(v);
    const col = new THREE.Mesh(new THREE.TorusGeometry(.4, .12, 8, 18), vstd(o.vestCol ?? 0xd9963a, {roughness: .95})); col.rotation.x = Math.PI / 2; col.position.y = 1.86; p.add(col);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(.08, .8, .04), vstd(0x3a3020)); strap.position.set(0, 1.42, .52); p.add(strap); }
  if (o.cap === 'pilot'){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.42, .4, .22, 18), vstd(0x8a7a52)); cr.position.y = 2.72; p.add(cr); const vz = new THREE.Mesh(new THREE.BoxGeometry(.5, .05, .3), vstd(0x2a2418)); vz.position.set(0, 2.63, .45); p.add(vz); }
  else if (o.cap !== false){ const cr = new THREE.Mesh(new THREE.CylinderGeometry(.3, .35, .22, 16), vstd(0xf6f6f2)); cr.position.y = 2.75; p.add(cr); const br = new THREE.Mesh(new THREE.TorusGeometry(.34, .07, 8, 18), vstd(0xf6f6f2)); br.rotation.x = Math.PI / 2; br.position.y = 2.66; p.add(br); }
  p.userData.arms = arms; return p; }
const SKIN = [0xe8c3a0, 0xd9a882, 0xc68f62, 0x9a6a48, 0xe3b896];
const sailors = Array.from({length: 14}, (_, i) => { const p = sailorFig({shirt: [0x8fb0d0, 0x7a9cc0, 0xa8bfd8, 0x6f8fb0][i % 4], hair: [0x3a2614, 0x1a1410, 0x6a3a1a, 0x8a6a4a, 0x2a1d14][i % 5], cap: i % 3 !== 2}); return p; });
const deckHands = [0, 1].map(i => sailorFig({shirt: 0x8fb0d0, vest: false, hair: [0x3a2614, 0x1a1410][i]}));
const marks = sailorFig({shirt: 0xa08a5a, vest: false, cap: 'pilot', hair: 0x3a2614});
// ---- requin océanique (pointes blanches) ----
function makeShark(){ const g = new THREE.Group(); const skin = vstd(0x6f7a86, {roughness: .5}), white = vstd(0xf2f2f2, {roughness: .5});
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), skin); body.scale.set(.55, .5, 2.2); body.castShadow = true; g.add(body);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), vstd(0xd8dde2)); belly.scale.set(.5, .38, 2.05); belly.position.y = -.12; g.add(belly);
  const tri = (pts, m) => { const s = new THREE.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(q => s.lineTo(...q)); s.closePath(); return new THREE.Mesh(new THREE.ExtrudeGeometry(s, {depth: .08, bevelEnabled: false}), m); };
  const dorsal = tri([[0, 0], [-.9, 0], [-.55, 1.5], [-.2, 1.4]], skin); dorsal.rotation.y = Math.PI / 2; dorsal.position.set(-.04, .4, .1); g.add(dorsal);
  const tip = tri([[-.55, 1.2], [-.62, 1.52], [-.14, 1.42], [-.22, 1.15]], white); tip.rotation.y = Math.PI / 2; tip.position.set(-.05, .4, .1); g.add(tip);
  const tail = new THREE.Group(); tail.position.z = -2.1; g.add(tail); const tu = tri([[0, 0], [-.3, .1], [-1.2, 1.1], [-.9, 1.2]], skin); tu.rotation.y = Math.PI / 2; tu.position.x = -.04; tail.add(tu); const tl = tri([[0, 0], [-.3, -.1], [-.9, -.7], [-.7, -.75]], skin); tl.rotation.y = Math.PI / 2; tl.position.x = -.04; tail.add(tl);
  for (const sd of [-1, 1]){ const pf = new THREE.Mesh(new THREE.BoxGeometry(1.6, .06, .5), skin); pf.position.set(sd * 1.1, -.25, .6); pf.rotation.set(0, sd * .5, sd * -.25); g.add(pf); const pt = new THREE.Mesh(new THREE.BoxGeometry(.4, .07, .45), white); pt.position.set(sd * 1.85, -.42, .2); pt.rotation.set(0, sd * .5, sd * -.25); g.add(pt); }
  for (const sd of [-1, 1]){ const e = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), vstd(0x080808)); e.position.set(sd * .36, .12, 1.55); g.add(e); }
  g.userData.tail = tail; scene.add(g); return g; }
const sharks = [makeShark(), makeShark(), makeShark()];
function swimShark(s, t, cx, cz, r, y, sp = .35, ph = 0){ const a = t * sp + ph; s.position.set(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r); s.rotation.set(0, -a, 0); s.userData.tail.rotation.y = Math.sin(t * 6 + ph) * .35; }
// ---- sous-marin, torpille, explosion ----
const sub = new THREE.Group(); scene.add(sub);
{ const m = vstd(0x2a2e33, {roughness: .6}); const h = new THREE.Mesh(new THREE.CapsuleGeometry(1.5, 26, 8, 16), m); h.rotation.x = Math.PI / 2; h.position.y = -1; sub.add(h); const sl = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, 5), m); sl.position.set(0, 1.4, 2); sub.add(sl);
  const per = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 5, 8), m); per.position.set(0, 4.5, 2.6); sub.add(per); const ph = new THREE.Mesh(new THREE.BoxGeometry(.25, .35, .4), m); ph.position.set(0, 7, 2.7); sub.add(ph); }
const torp = new THREE.Group(); scene.add(torp);
{ const b = new THREE.Mesh(new THREE.CapsuleGeometry(.28, 3.4, 6, 12), vstd(0x6a6f76, {roughness: .4, metalness: .4})); b.rotation.x = Math.PI / 2; torp.add(b);
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 40), new THREE.MeshBasicMaterial({map: canvasTex(64, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 512); for (let i = 0; i < 400; i++){ c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(Math.random() * 64, Math.random() * 512, 3, 3); } }), transparent: true, depthWrite: false}));
  wake.rotation.x = -Math.PI / 2; wake.position.set(0, .45, -20); torp.add(wake); }
const blast = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({color: 0xffa040, transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false})); scene.add(blast);
const smoke = new THREE.Group(); scene.add(smoke); for (let i = 0; i < 14; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), new THREE.MeshStandardMaterial({color: 0x2a2a2a, transparent: true, opacity: .6, roughness: 1, depthWrite: false})); s.userData.k = i; smoke.add(s); }
function puff(cx, cy, cz, t, k = 1){ smoke.children.forEach((s, i) => { const a = ((t * .25 + i / 14) % 1); s.position.set(cx + Math.sin(i * 2.3) * 1.5 + a * 2, cy + a * 14 * k, cz + Math.cos(i * 1.7) * 1.5); s.scale.setScalar((1 + a * 3.5) * k); s.material.opacity = .55 * (1 - a); }); }
// ---- débris flottants ----
const debris = new THREE.Group(); scene.add(debris); { const r = rng(9); for (let i = 0; i < 18; i++){ const d = new THREE.Mesh(new THREE.BoxGeometry(.4 + r() * 1.6, .18, .3 + r() * .5), vstd([0x7a5a34, 0x5a4a3a, 0x8a939c][i % 3], {roughness: .9})); d.position.set(r() * 40 - 20, .02, r() * 40 - 20); d.rotation.y = r() * 6; debris.add(d); } }
// ---- avions : patrouilleur bimoteur (PV-1 Ventura) et hydravion (PBY Catalina) ----
const NAVYB = vstd(0x4a5f7a, {roughness: .55}), BELLY = vstd(0xd8dde2, {roughness: .55});
function star(g, x, y, z, ry, s = 1){ const st = new THREE.Mesh(new THREE.CircleGeometry(.7 * s, 24), new THREE.MeshBasicMaterial({map: canvasTex(128, 128, (c) => { c.fillStyle = '#1f3a7a'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 10; i++){ const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 20 : 50; c.lineTo(64 + Math.cos(a) * rr, 64 + Math.sin(a) * rr); } c.fill(); }), side: THREE.DoubleSide})); st.position.set(x, y, z); st.rotation.y = ry; g.add(st); }
const ventura = new THREE.Group(); scene.add(ventura);
{ const f = new THREE.Mesh(new THREE.CapsuleGeometry(1, 11, 8, 16), NAVYB); f.rotation.x = Math.PI / 2; ventura.add(f); const w = new THREE.Mesh(new THREE.BoxGeometry(20, .35, 3), NAVYB); w.position.set(0, -.2, 1); ventura.add(w);
  const ts = new THREE.Mesh(new THREE.BoxGeometry(7, .25, 1.8), NAVYB); ts.position.set(0, .4, -6.2); ventura.add(ts); for (const x of [-3.4, 3.4]){ const fin = new THREE.Mesh(new THREE.BoxGeometry(.2, 2.2, 1.6), NAVYB); fin.position.set(x, 1.2, -6.3); ventura.add(fin); }
  const props = []; for (const x of [-4, 4]){ const e = new THREE.Mesh(new THREE.CylinderGeometry(.8, .7, 4, 14), NAVYB); e.rotation.x = Math.PI / 2; e.position.set(x, -.2, 1.6); ventura.add(e); const d = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), new THREE.MeshBasicMaterial({color: 0x222222, transparent: true, opacity: .22, side: THREE.DoubleSide})); d.position.set(x, -.2, 3.7); ventura.add(d); props.push(d); }
  const gl = new THREE.Mesh(new THREE.SphereGeometry(.9, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), vstd(0x9fc8e8, {roughness: .1})); gl.position.set(0, .5, 4.4); gl.scale.set(.8, .7, 1.4); ventura.add(gl); star(ventura, -7, -.02, 1, 0); star(ventura, 7, -.02, 1, 0); ventura.children.filter(c => c.geometry && c.geometry.type === 'CircleGeometry' && c.position.x !== 0 && c.material.map).forEach(c => c.rotation.x = Math.PI / 2); }
const pby = new THREE.Group(); scene.add(pby);
{ const hs = new THREE.Shape(); hs.moveTo(-8, .4); hs.lineTo(-8, 1.4); hs.quadraticCurveTo(3, 2.4, 8.5, 1.6); hs.quadraticCurveTo(9.4, .6, 8, -.6); hs.lineTo(-2, -1); hs.lineTo(-8, .4);
  const hg = new THREE.ExtrudeGeometry(hs, {depth: 2.2, bevelEnabled: true, bevelSize: .3, bevelThickness: .3, bevelSegments: 3}); hg.translate(0, 0, -1.1); hg.rotateY(-Math.PI / 2); const hull = new THREE.Mesh(hg, NAVYB); hull.castShadow = true; pby.add(hull);
  const bl = new THREE.Mesh(hg.clone(), BELLY); bl.scale.set(1.01, .55, 1.005); bl.position.y = -.42; pby.add(bl);
  const py = new THREE.Mesh(new THREE.BoxGeometry(.6, 2.2, 2.4), NAVYB); py.position.set(0, 2.8, .6); pby.add(py);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(26, .4, 3), NAVYB); wing.position.set(0, 4, .6); wing.castShadow = true; pby.add(wing);
  const props = []; for (const x of [-3, 3]){ const e = new THREE.Mesh(new THREE.CylinderGeometry(.75, .65, 3.4, 14), NAVYB); e.rotation.x = Math.PI / 2; e.position.set(x, 4.3, 2.1); pby.add(e); const d = new THREE.Mesh(new THREE.CircleGeometry(1.7, 24), new THREE.MeshBasicMaterial({color: 0x222222, transparent: true, opacity: .22, side: THREE.DoubleSide})); d.position.set(x, 4.3, 3.9); pby.add(d); props.push(d); }
  for (const x of [-11.5, 11.5]){ const st = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 2.4, 6), NAVYB); st.position.set(x, 2.8, .6); pby.add(st); const fl = new THREE.Mesh(new THREE.CapsuleGeometry(.3, 1.4, 4, 8), NAVYB); fl.rotation.x = Math.PI / 2; fl.position.set(x, 1.6, .6); pby.add(fl); }
  const tf = new THREE.Mesh(new THREE.BoxGeometry(.25, 3, 2.2), NAVYB); tf.position.set(0, 2.8, -7.4); pby.add(tf); const tp = new THREE.Mesh(new THREE.BoxGeometry(6, .2, 1.6), NAVYB); tp.position.set(0, 3.6, -7.3); pby.add(tp);
  const ck = new THREE.Mesh(new THREE.BoxGeometry(1.6, .6, 1.2), vstd(0x9fc8e8, {roughness: .1})); ck.position.set(0, 2.25, 4.6); pby.add(ck); star(pby, -8, 4.21, .6, 0, 1.3); pby.children[pby.children.length - 1].rotation.x = -Math.PI / 2;
  pby.userData.props = props; }
const spray = new THREE.Group(); scene.add(spray); for (let i = 0; i < 60; i++){ const s = new THREE.Mesh(new THREE.SphereGeometry(.25, 6, 5), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .7})); s.userData = [Math.random() * 2 - 1, Math.random(), Math.random()]; spray.add(s); }
function sprayAt(x, z, t, k = 1){ spray.position.set(x, 0, z); spray.children.forEach(s => { const [a, b, c] = s.userData; const q = (t * 1.6 + c) % 1; s.position.set(a * 3 * k, Math.sin(q * Math.PI) * (1.5 + b * 2) * k, -q * 8 * k); s.scale.setScalar(.6 + b); s.material.opacity = .7 * (1 - q); }); }
ALL.push(cruiser, ...sailors, ...deckHands, marks, ...sharks, sub, torp, blast, smoke, debris, ventura, pby, spray);
function indLook(){ look('day'); setSky('ind', 36, 25, 4, 1.2, .004); renderer.toneMappingExposure = .42; sunLight.intensity = 2.4; sunLight.color.set(0xfff2dc); hemi.intensity = .8; hemi.color.set(0xdfeaff); hemi.groundColor.set(0x2a5a7a);
  water.material.uniforms.waterColor.value.set(0x0b4a66); water.material.uniforms.sunDirection.value.copy(sunDir); scene.fog = new THREE.Fog(0xcfe0ec, 220, 1400); bloom.strength = .1; }
function indNight(){ look('night'); setSky('indn', -.6, 25, 1, 3.5, .002); renderer.toneMappingExposure = 1.5; sunLight.intensity = 1.4; sunLight.color.set(0xb8ccff); hemi.intensity = 2.6; hemi.color.set(0x6a88c8); hemi.groundColor.set(0x1a2a40);
  water.material.uniforms.waterColor.value.set(0x0c2a44); water.material.uniforms.sunDirection.value.copy(sunDir); scene.fog = new THREE.Fog(0x24365c, 120, 900); bloom.strength = .35; sky.visible = false; scene.background = new THREE.Color(0x24365c); }
function indSunset(){ look('day'); setSky('inds', 6, 30, 6, 2.2, .006); renderer.toneMappingExposure = .55; sunLight.intensity = 2.4; sunLight.color.set(0xffc890); hemi.intensity = 1.0; hemi.color.set(0xffd8b0); hemi.groundColor.set(0x3a4a6a);
  water.material.uniforms.waterColor.value.set(0x0b3a56); water.material.uniforms.sunDirection.value.copy(sunDir); scene.fog = new THREE.Fog(0xf0c8a0, 200, 1200); bloom.strength = .2; }
