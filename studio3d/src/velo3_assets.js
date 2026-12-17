// ===================== Vélo 3 : le RN relance la suppression des ZFE, la ville organise une course =====================
Object.assign(v2BTex, {
  LOIRN: canvasTex(1024, 580, (c) => { c.fillStyle = '#1f3d7a'; c.fillRect(0, 0, 1024, 580); c.textAlign = 'center'; c.fillStyle = '#ffcc33'; c.font = '900 64px Inter'; c.fillText('PROPOSITION DE LOI RN', 512, 105, 960); c.fillStyle = '#fff'; c.font = '900 110px Inter'; c.fillText('ABROGER', 512, 255); c.fillText('LES ZFE', 512, 380); c.fillStyle = '#cfd8ea'; c.font = '800 50px Inter'; c.fillText('déposée le 23 juin 2026', 512, 500); }),
  NICHE: canvasTex(1024, 580, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 580); c.textAlign = 'center'; c.fillStyle = '#ffcc33'; c.font = '900 60px Inter'; c.fillText('ASSEMBLÉE · 8 OCTOBRE 2026', 512, 95, 960); c.fillStyle = '#fff'; c.font = '900 70px Inter'; c.fillText('JOURNÉE RÉSERVÉE AU RN', 512, 200, 960); c.fillStyle = '#aaa'; c.font = '800 50px Inter'; c.fillText('amendements · suspensions', 512, 290, 960); c.fillStyle = '#ff6b6b'; c.font = '900 96px Inter'; c.fillText('MINUIT :', 512, 420); c.fillText('PAS DE VOTE', 512, 530, 960); }),
  PLAN: canvasTex(1024, 580, (c) => { c.fillStyle = '#fffdf2'; c.fillRect(0, 0, 1024, 580); c.textAlign = 'center'; c.fillStyle = '#111'; c.font = '900 62px Inter'; c.fillText('PARIS · PLAN VÉLO 2027-2032', 512, 95, 960); c.fillStyle = '#2b8a3e'; c.font = '900 190px Inter'; c.fillText('+140 KM', 512, 290, 960); c.fillStyle = '#111'; c.font = '900 64px Inter'; c.fillText('DE PISTES CYCLABLES', 512, 380, 960); c.fillStyle = '#d62828'; c.font = '900 60px Inter'; c.fillText('200 M€ · 420 CARREFOURS', 512, 480, 960); c.fillStyle = '#555'; c.font = '800 38px Inter'; c.fillText('présenté le 14 octobre 2026', 512, 545); }),
});
// horloge de l'hémicycle
const v3Clock = new THREE.Group(); scene.add(v3Clock);
{ const face = vPlane(3.2, 3.2, canvasTex(512, 512, (c) => { c.fillStyle = '#3a2a1a'; c.beginPath(); c.arc(256, 256, 256, 0, 7); c.fill(); c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(256, 256, 232, 0, 7); c.fill(); c.fillStyle = '#111'; c.textAlign = 'center'; c.font = '900 56px Inter'; for (let h = 1; h <= 12; h++){ const a = h / 12 * Math.PI * 2; c.fillText(String(h), 256 + Math.sin(a) * 180, 276 - Math.cos(a) * 180); } }));
  face.material.transparent = true; v3Clock.add(face);
  const hm = toon(0x111111); const hh = new THREE.Mesh(new THREE.BoxGeometry(.14, .8, .04), hm); hh.geometry.translate(0, .4, 0); hh.position.z = .03; v3Clock.add(hh);
  const mh = new THREE.Mesh(new THREE.BoxGeometry(.09, 1.25, .04), toon(0xd62828)); mh.geometry.translate(0, .62, 0); mh.position.z = .05; v3Clock.add(mh); v3Clock.userData = {hh, mh}; }
function clockAt(min){ v3Clock.userData.mh.rotation.z = -min / 60 * Math.PI * 2; v3Clock.userData.hh.rotation.z = -(11 + min / 60) / 12 * Math.PI * 2; }
// arche départ / arrivée
const V3_DEP = vSign([['🏁 DÉPART 🏁', 130, 165, '#111']], '#ffffff', '#111', 1200, 240), V3_ARR = vSign([['🏁 ARRIVÉE 🏁', 130, 165, '#111']], '#ffd400', '#111', 1200, 240);
const v3Arch = new THREE.Group(); scene.add(v3Arch);
{ for (const x of [-5.4, 5.4]){ const p = new THREE.Mesh(new THREE.BoxGeometry(.4, 6, .4), toon(0xd62828)); p.position.set(x, 3, 0); v3Arch.add(p); }
  const b = vPlane(10.8, 1.6, V3_DEP); b.position.set(0, 5.6, .22); v3Arch.add(b); v3Arch.userData.b = b;
  const line = new THREE.Mesh(new THREE.PlaneGeometry(10.8, .8), toon(0xffffff, {map: canvasTex(256, 32, (c) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++){ c.fillStyle = (i + j) % 2 ? '#111' : '#fff'; c.fillRect(i * 16, j * 16, 16, 16); } })})); line.rotation.x = -Math.PI / 2; line.position.y = .1; v3Arch.add(line);
  const vs = vPlane(4.4, 1.2, vSign([['🚗 VS 🚲', 140, 160, '#fff']], '#1f3d7a', '#fff', 700, 220)); vs.position.set(0, 4.3, .22); v3Arch.add(vs); v3Arch.userData.vs = vs; }
function archMode(arr){ const m = v3Arch.userData.b.material; m.map = arr ? V3_ARR : V3_DEP; m.needsUpdate = true; v3Arch.userData.vs.visible = !arr; }
// chronomètre géant
const v3Watch = new THREE.Group(); scene.add(v3Watch);
{ const body = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, .4, 32), toon(0xc0c4c8, {metalness: .3, roughness: .3})); body.rotation.x = Math.PI / 2; v3Watch.add(body);
  const face = vPlane(2.6, 2.6, canvasTex(512, 512, (c) => { c.fillStyle = '#fffdf2'; c.beginPath(); c.arc(256, 256, 256, 0, 7); c.fill(); c.fillStyle = '#111'; for (let i = 0; i < 60; i++){ const a = i / 60 * Math.PI * 2, r1 = i % 5 ? 220 : 196; c.save(); c.translate(256, 256); c.rotate(a); c.fillRect(-3, -240, 6, 240 - r1); c.restore(); } c.textAlign = 'center'; c.font = '900 54px Inter'; c.fillStyle = '#d62828'; c.fillText('RECOMPTAGE', 256, 360); }));
  face.material.transparent = true; face.position.z = .21; v3Watch.add(face);
  const btn = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .5, 12), toon(0xc0c4c8)); btn.position.y = 1.7; v3Watch.add(btn);
  const hand = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.1, .04), toon(0xd62828)); hand.geometry.translate(0, .55, 0); hand.position.z = .25; v3Watch.add(hand); v3Watch.userData.hand = hand; }
// podium des vainqueurs
const v3Pod = new THREE.Group(); scene.add(v3Pod);
[[0, 1.6, '1', 0xffd400], [-2.2, 1.1, '2', 0xd8d8d8], [2.2, .8, '3', 0xd9a066]].forEach(([x, h, n, col]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, h, 2), toon(col)); b.position.set(x, h / 2, 0); v3Pod.add(b); const l = vPlane(1, .7, vSign([[n, 160, 170, '#111']], '#ffffff', '#111', 260, 200)); l.position.set(x, h / 2, 1.01); v3Pod.add(l); });
ALL.push(v3Clock, v3Arch, v3Watch, v3Pod);
