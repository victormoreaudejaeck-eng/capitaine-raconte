// ===================== « ET C'EST VRAI » : Rjukan, la ville qui a installé des miroirs pour voir le soleil =====================
let rs = 77; const rr = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
const RJ_SNOW = noiseTex(256, 256, '#eef2f6', ['#dfe6ee', '#ffffff', '#d4dde8'], 3000, 3); RJ_SNOW.wrapS = RJ_SNOW.wrapT = THREE.RepeatWrapping; RJ_SNOW.repeat.set(50, 50);
const RJ_PAVE = noiseTex(256, 256, '#b8b0a4', ['#a8a094', '#c8c0b4', '#9a9286'], 2500, 4); RJ_PAVE.wrapS = RJ_PAVE.wrapT = THREE.RepeatWrapping; RJ_PAVE.repeat.set(6, 6);
const RJ_ROCK = noiseTex(256, 256, '#6a6e72', ['#5a5e62', '#7a7e82', '#4e5256', '#8a8e90'], 3500, 5); RJ_ROCK.wrapS = RJ_ROCK.wrapT = THREE.RepeatWrapping; RJ_ROCK.repeat.set(6, 6);
const RJ_WOOD = (col) => canvasTex(128, 128, (c) => { c.fillStyle = col; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(0,0,0,.14)'; for (let x = 0; x < 128; x += 12) c.fillRect(x, 0, 2, 128); });
// vallée : fond enneigé, deux murs de montagne, sommets éclairés
const RG = new THREE.Group(); scene.add(RG);
{ const g = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), vstd(0xffffff, {map: RJ_SNOW})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; RG.add(g);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7, 400), vstd(0x8a8e92, {roughness: .95})); road.rotation.x = -Math.PI / 2; road.position.set(0, .03, 0); RG.add(road);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(6, 400), vstd(0x5a7a8a, {roughness: .2})); river.rotation.x = -Math.PI / 2; river.position.set(-14, .04, 0); RG.add(river);
  for (const side of [-1, 1]) for (let i = 0; i < 9; i++){ const z = -180 + i * 45 + rr() * 10; const h = 70 + rr() * 30, r = 34 + rr() * 8;
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), vstd(0xffffff, {map: RJ_ROCK, flatShading: true})); m.position.set(side * (64 + rr() * 8), h / 2 - 4, z); m.rotation.y = rr() * 3; m.castShadow = true; RG.add(m);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(r * .36, h * .36, 7), vstd(0xfff0d8, {emissive: 0xffc070, emissiveIntensity: .35, flatShading: true})); cap.position.set(m.position.x, h - 4 - h * .18 + .3, z); cap.rotation.y = m.rotation.y; RG.add(cap); }
  // forêt de sapins sur les pentes basses
  for (let i = 0; i < 120; i++){ const side = i % 2 ? 1 : -1; const x = side * (19 + rr() * 12), z = -180 + rr() * 360; const tr = new THREE.Mesh(new THREE.ConeGeometry(1.4, 4.5, 6), vstd(0x2f4a3a, {flatShading: true})); tr.position.set(x, 2.25, z); tr.castShadow = true; RG.add(tr); } }
// maisons norvégiennes en bois
function rhouse(x, z, ry, col, roof = 0x3a3030){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 7), vstd(0xffffff, {map: RJ_WOOD(col)})); b.position.y = 2.5; g.add(b); const rf = new THREE.Mesh(roofGeo(6.4, 7.4, 2.8), vstd(roof)); rf.position.y = 5; g.add(rf);
  const snowR = new THREE.Mesh(roofGeo(6.5, 7.5, 2.85), vstd(0xf4f8fc)); snowR.position.y = 5.08; snowR.scale.set(.98, .98, .98); g.add(snowR);
  for (const wx of [-1.5, 1.5]) for (const wy of [1.6, 3.6]){ const w = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.2), new THREE.MeshBasicMaterial({color: 0xffe2a0})); w.position.set(wx, wy, 3.51); g.add(w); }
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1, 2), vstd(0x3a2a1a)); door.position.set(0, 1.0, 3.52); g.add(door);
  g.traverse(o => { if (o.isMesh){ o.castShadow = true; o.receiveShadow = true; } }); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; }
const rHouses = []; { const cols = ['#a8322a', '#e8c860', '#f2efe6', '#3a5a7a', '#b8562a', '#e8e0d0']; for (let i = 0; i < 26; i++){ const side = i % 2 ? 1 : -1; const row = Math.floor(i / 2); const zz = -90 + row * 12; if (Math.abs(zz) < 12) continue; rHouses.push(rhouse(side * (8 + (row % 2) * 7), zz, side > 0 ? -Math.PI / 2 : Math.PI / 2, cols[i % 6])); } }
// la place du marché (Torget) et la tache de soleil
const square = new THREE.Group(); scene.add(square);
{ const pv = new THREE.Mesh(new THREE.PlaneGeometry(22, 18), vstd(0xffffff, {map: RJ_PAVE})); pv.rotation.x = -Math.PI / 2; pv.position.y = .05; pv.receiveShadow = true; square.add(pv);
  for (const [x, z] of [[-6, -4], [6, -4], [-6, 5], [6, 5]]){ const b = new THREE.Mesh(new THREE.BoxGeometry(3, .5, .9), vstd(0x6a4a2a)); b.position.set(x, .5, z); b.castShadow = true; square.add(b); for (const lx of [-1.2, 1.2]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.15, .5, .6), vstd(0x333333)); l.position.set(x + lx, .25, z); square.add(l); } }
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.12, .15, 4.5, 8), vstd(0x2a2a2a)); lamp.position.set(9, 2.25, -7); square.add(lamp); }
const sunPatch = new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshBasicMaterial({color: 0xffd27a, transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending})); sunPatch.rotation.x = -Math.PI / 2; sunPatch.scale.set(1.3, 1, 1); sunPatch.position.y = .09; square.add(sunPatch);
const patchLight = new THREE.PointLight(0xffd090, 0, 26); patchLight.position.set(0, 7, 0); square.add(patchLight);
function patchOn(k){ sunPatch.visible = k > 0; sunPatch.material.opacity = .55 * k; patchLight.intensity = 140 * k; }
// les trois miroirs, sur la paroi, à 450 m au-dessus de la place (échelle réduite)
const mirrors = new THREE.Group(); scene.add(mirrors);
{ const crag = new THREE.Mesh(new THREE.BoxGeometry(14, 40, 18), vstd(0xffffff, {map: RJ_ROCK, flatShading: true})); crag.position.set(0, -21, -10); mirrors.add(crag); const ledge = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 6), vstd(0xffffff, {map: RJ_ROCK})); ledge.position.y = -1; mirrors.add(ledge);
  const panels = []; for (let i = 0; i < 3; i++){ const g = new THREE.Group(); g.position.set(-5 + i * 5, 0, 0); const post = new THREE.Mesh(new THREE.CylinderGeometry(.25, .3, 2.6, 8), vstd(0x7a7e82, {metalness: .5})); post.position.y = 1.3; g.add(post);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(4.2, 4.2, .25), vstd(0x3a3e44, {metalness: .6})); fr.position.y = 4.4; g.add(fr); const gl = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 3.9), new THREE.MeshStandardMaterial({color: 0xdfefff, metalness: 1, roughness: .05, emissive: 0xfff2c8, emissiveIntensity: .55})); gl.position.set(0, 4.4, .14); g.add(gl);
    const sol = new THREE.Mesh(new THREE.BoxGeometry(1.2, .05, .8), vstd(0x1a2a5a, {metalness: .3})); sol.position.set(0, 6.9, 0); sol.rotation.x = -.4; g.add(sol);
    g.traverse(o => { if (o.isMesh) o.castShadow = true; }); mirrors.add(g); panels.push(g); } mirrors.userData.panels = panels; }
function mirrorTrack(t){ mirrors.userData.panels.forEach((g, i) => { g.rotation.set(-.35 + Math.sin(t * .4) * .03, .25 + Math.sin(t * .3 + i) * .04, 0); }); }
const rjBeam = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 6, 1, 24, 1, true), new THREE.MeshBasicMaterial({color: 0xffe0a0, transparent: true, opacity: .26, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending})); scene.add(rjBeam);
function rjBeamBetween(a, b){ const d = b.clone().sub(a); rjBeam.position.copy(a).add(b).multiplyScalar(.5); rjBeam.scale.set(1, d.length(), 1); rjBeam.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); }
// téléphérique de 1928 (Krossobanen)
const cable = new THREE.Group(); scene.add(cable);
{ const A = V(0, 3, 0), B = V(60, 62, 0); const d = B.clone().sub(A); for (const off of [-.6, .6]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, d.length(), 6), vstd(0x222222)); c.position.copy(A).add(B).multiplyScalar(.5); c.position.z += off; c.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); cable.add(c); }
  const st = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 5), vstd(0xffffff, {map: RJ_WOOD('#8a3a2a')})); st.position.set(-2, 2.5, 0); cable.add(st); const top = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 5), vstd(0xffffff, {map: RJ_WOOD('#8a3a2a')})); top.position.set(62, 61, 0); cable.add(top);
  const summit = new THREE.Mesh(new THREE.CylinderGeometry(14, 22, 60, 8), vstd(0xffffff, {map: RJ_ROCK, flatShading: true})); summit.position.set(72, 29, 0); cable.add(summit); const sumTop = new THREE.Mesh(new THREE.CylinderGeometry(14.2, 14.2, .6, 8), vstd(0xfff4e2, {emissive: 0xffc070, emissiveIntensity: .25})); sumTop.position.set(72, 59.3, 0); cable.add(sumTop);
  cable.userData = {A, B}; }
const gondola = new THREE.Group(); { const gm = vstd(0xc8202a), gw = vstd(0xcfe6f2, {roughness: .1, transparent: true, opacity: .18, depthWrite: false}); const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.4, 2.4), [gm, gm, gm, gm, gw, gm]); body.position.y = -2.2; gondola.add(body); const sill = new THREE.Mesh(new THREE.BoxGeometry(3.2, .7, .08), gm); sill.position.set(0, -3.05, 1.2); gondola.add(sill);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, 1.2, 6), vstd(0x333333)); arm.position.y = -.6; gondola.add(arm); const rf = new THREE.Mesh(new THREE.BoxGeometry(3.4, .25, 2.6), vstd(0x8a1a20)); rf.position.y = -.95; gondola.add(rf); } cable.add(gondola);
function gondolaAt(k){ const {A, B} = cable.userData; gondola.position.copy(A).lerp(B, k); }
// figurines (style maquette)
function rFig(coat, hair, o = {}){ const p = ancien({coat, beret: o.beret}); p.userData.skin = o.skin || '#e8c3a0';
  const hm = vstd(hair); p.children.forEach(c => { const r = c.geometry && c.geometry.parameters && c.geometry.parameters.radius; if (c.geometry && c.geometry.type === 'SphereGeometry' && (Math.abs(r - .37) < .001 || Math.abs(r - .16) < .001)) c.material = hm; });
  if (o.cap){ const h = new THREE.Mesh(new THREE.CylinderGeometry(.46, .48, .22, 18), vstd(o.cap)); h.position.y = 2.6; h.scale.set(.92, 1, .92); p.add(h); const v = new THREE.Mesh(new THREE.BoxGeometry(.6, .05, .4), vstd(o.cap)); v.position.set(0, 2.52, .45); p.add(v); }
  if (o.bobble){ const h = new THREE.Mesh(new THREE.SphereGeometry(.42, 16, 10, 0, Math.PI * 2, 0, 1.5), vstd(o.bobble)); h.position.y = 2.42; p.add(h); const pm = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), vstd(0xf4f4f4)); pm.position.y = 2.86; p.add(pm); }
  if (o.stache){ const s = new THREE.Mesh(new THREE.BoxGeometry(.42, .08, .06), vstd(0x6a6a6a)); s.position.set(0, 2.08, .52); p.add(s); }
  if (o.kid) p.scale.setScalar(.72);
  scene.add(p); return p; }
function rMood(p, m){ p.userData.faceM.map = oldFace(m, p.userData.skin || '#e8c3a0'); p.userData.faceM.needsUpdate = true; }
const locals = [rFig(0xc83a2a, 0x5a3a1a, {bobble: 0x2a5aa8}), rFig(0x2a5aa8, 0xa86a2a, {bobble: 0xc83a2a}), rFig(0x2f6a4a, 0x3a2614, {bobble: 0xf2b705}), rFig(0x7a5aa8, 0x1a1410, {bobble: 0xe8e8e8}), rFig(0xf2b705, 0x5a3a1a, {kid: true, bobble: 0xc83a2a}), rFig(0x8a3a5a, 0xd8d8d8, {bobble: 0x2f6a4a})];
const eyde = rFig(0x22262e, 0x8a8a8a, {stache: true}), workers = [rFig(0x4a4a3a, 0x3a2614, {cap: 0x2a2a2a}), rFig(0x5a4a3a, 0x5a3a1a, {cap: 0x3a3a3a}), rFig(0x3a4a5a, 0x1a1410, {cap: 0x2a2a2a})];
const artist = rFig(0x2a2a2a, 0xb8b8b8, {beret: true});
// bureau de 1913
const desk = new THREE.Group(); scene.add(desk);
{ const top = new THREE.Mesh(new THREE.BoxGeometry(3.6, .15, 1.8), vstd(0x5a3a22)); top.position.y = 1.4; desk.add(top); for (const [x, z] of [[-1.6, -.7], [1.6, -.7], [-1.6, .7], [1.6, .7]]){ const l = new THREE.Mesh(new THREE.BoxGeometry(.15, 1.4, .15), vstd(0x4a2a18)); l.position.set(x, .7, z); desk.add(l); }
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .8), vstd(0xffffff, {map: PAPER((c) => { c.strokeStyle = '#2a2018'; c.lineWidth = 8; c.beginPath(); c.moveTo(60, 900); c.lineTo(300, 300); c.lineTo(520, 900); c.stroke(); c.beginPath(); c.moveTo(500, 900); c.lineTo(640, 400); c.lineTo(780, 900); c.stroke(); c.fillStyle = '#c8a020'; c.fillRect(250, 330, 90, 70); c.setLineDash([16, 12]); c.strokeStyle = '#c8a020'; c.beginPath(); c.moveTo(295, 400); c.lineTo(600, 900); c.stroke(); c.setLineDash([]); c.fillStyle = '#2a2018'; c.font = 'italic 60px "DejaVu Serif", serif'; c.textAlign = 'center'; c.fillText('Solspeil ?', 410, 160); })})); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 1.49, .1); desk.add(sheet);
  const lampD = new THREE.PointLight(0xffd8a0, 6, 6); lampD.position.set(-1, 2.6, 1); desk.add(lampD); }
// documents papier
const rDoc = (title, sub, rows, foot) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 56px "DejaVu Serif", serif'; c.fillText(title, 410, 140); c.font = 'italic 36px "DejaVu Serif", serif'; c.fillText(sub, 410, 195);
  rows.forEach(([n, l], i) => { const y = 360 + i * 230; c.fillStyle = '#7a2a1a'; c.font = '700 96px "DejaVu Serif", serif'; c.fillText(n, 410, y); c.fillStyle = '#2a2018'; c.font = 'italic 42px "DejaVu Serif", serif'; c.fillText(l, 410, y + 58); });
  c.font = 'italic 32px "DejaVu Serif", serif'; c.fillText(foot, 410, 1110); }), roughness: .9})); scene.add(m); return m; };
const rMap = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), vstd(0xffffff, {map: PAPER((c) => { c.textAlign = 'center'; c.fillStyle = '#2a2018'; c.font = '700 60px "DejaVu Serif", serif'; c.fillText('NORVÈGE', 410, 120); c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('carte simplifiée', 410, 165);
  c.strokeStyle = '#2a2018'; c.lineWidth = 6; c.beginPath(); c.moveTo(120, 1000); c.lineTo(170, 760); c.lineTo(260, 560); c.lineTo(420, 380); c.lineTo(560, 260); c.lineTo(700, 230); c.lineTo(640, 420); c.lineTo(560, 640); c.lineTo(520, 900); c.lineTo(400, 1020); c.closePath(); c.stroke(); c.fillStyle = 'rgba(120,90,50,.12)'; c.fill();
  c.fillStyle = '#2a2018'; c.beginPath(); c.arc(470, 880, 10, 0, 7); c.fill(); c.font = 'italic 38px "DejaVu Serif", serif'; c.fillText('Oslo', 560, 890);
  c.fillStyle = '#c8102e'; c.beginPath(); c.arc(330, 860, 18, 0, 7); c.fill(); c.font = '700 48px "DejaVu Serif", serif'; c.fillText('Rjukan', 300, 810); c.fillStyle = '#2a2018'; c.font = 'italic 34px "DejaVu Serif", serif'; c.fillText('Telemark', 300, 930); }), roughness: .9})); scene.add(rMap);
const docCal = rDoc('PAS DE SOLEIL', 'sur la ville', [['SEPT.', 'le soleil disparaît'], ['→', 'derrière les montagnes'], ['MARS', 'il revient']], 'Rjukan, au fond de la vallée');
const docMir = rDoc('2013', 'les miroirs de Rjukan', [['3', 'miroirs'], ['17 m²', 'chacun'], ['450 m', 'au-dessus de la place']], 'pilotés par ordinateur');
ALL.push(RG, ...rHouses, square, mirrors, rjBeam, cable, ...locals, eyde, ...workers, artist, desk, rMap, docCal, docMir);
function rjLook(){ look('day'); setSky('rjukan', 12, 95, 2, 1.2, .002); renderer.toneMappingExposure = .55; sunLight.intensity = 1.2; sunLight.color.set(0xdfe8ff); hemi.intensity = 2.6; hemi.color.set(0xe8f0ff); hemi.groundColor.set(0xb8c4d4); scene.fog = new THREE.Fog(0xdfe6ee, 200, 900); bloom.strength = .15; patchOn(0); rjBeam.visible = false; }
