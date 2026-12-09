// ===================== Macron 2 : le maire « en même temps » ne peut pas se représenter =====================
const m2Sign = (lines, bg, fg = '#fff', w = 1024, h = 400) => canvasTex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.textAlign = 'center'; lines.forEach(([t, sz, y, col]) => { c.fillStyle = col || fg; c.font = `900 ${sz}px Inter, sans-serif`; const k = Math.min(1, (w - 60) / c.measureText(t).width); c.font = `900 ${sz * k}px Inter, sans-serif`; c.fillText(t, w / 2, y); }); });
const m2Plane = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, {map: tex}));
// les deux héritiers
const oldAdj = makeBlocky({shirt: 0x26324a, pants: 0x26324a, hair: 0x8a8a8a, suit: true, tie: 0x3a6ea5, mood: 'smug'});
{ const beard = new THREE.Mesh(new THREE.BoxGeometry(1.0, .16, .08), toon(0x8a8a8a)); beard.position.set(0, 2.84, .59); oldAdj.add(beard); }
const youngAdj = makeBlocky({shirt: 0x1d1d2b, pants: 0x1d1d2b, hair: 0x2a1d14, slick: true, suit: true, tie: 0x1d1d2b, mood: 'happy'});
const tagOld = m2Plane(1.3, .42, m2Sign([["L'ANCIEN", 120, 140]], '#3a6ea5', '#fff', 640, 220)); tagOld.position.set(0, 2.55, .42); oldAdj.add(tagOld);
const tagYoung = m2Plane(1.3, .42, m2Sign([['LE JEUNE', 120, 140]], '#7a4cc2', '#fff', 640, 220)); tagYoung.position.set(0, 2.55, .42); youngAdj.add(tagYoung);
// panneau Constitution
const m2Const = new THREE.Group(); scene.add(m2Const); { const b = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.6, .2), toon(0x222222)); m2Const.add(b); const t = m2Plane(5.9, 3.3, m2Sign([['CONSTITUTION · ART. 6', 74, 90, '#ffd84d'], ['PAS PLUS DE', 96, 205, '#fff'], ['2 MANDATS', 130, 335, '#ff6b6b'], ['CONSÉCUTIFS', 96, 440, '#fff']], '#1f2a44', '#fff', 1024, 480)); t.position.z = .11; m2Const.add(t); }
// valise
const m2Case = new THREE.Group(); scene.add(m2Case); { const b = new THREE.Mesh(new THREE.BoxGeometry(.9, .65, .3), toon(0x3a2a20)); m2Case.add(b); const h = new THREE.Mesh(new THREE.TorusGeometry(.16, .04, 6, 12, Math.PI), toon(0x111111)); h.position.y = .33; m2Case.add(h); }
// affiches de candidature
function m2Poster(lines, bg){ const g = new THREE.Group(); const p = m2Plane(3.4, 2.2, m2Sign(lines, bg, '#fff', 900, 580)); p.position.y = 4.4; g.add(p); const back = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.4, .1), toon(0x222222)); back.position.set(0, 4.4, -.07); g.add(back); const pole = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.3, .14), toon(0x555555)); pole.position.set(0, 1.65, -.1); g.add(pole); scene.add(g); return g; }
const posterOld = m2Poster([['CANDIDAT', 120, 150], ['DEPUIS', 90, 270], ['SEPT. 2024', 140, 430, '#ffd84d']], '#3a6ea5');
const posterYoung = m2Poster([['CANDIDAT', 120, 150], ['DEPUIS', 90, 270], ['MAI 2026', 140, 430, '#ffd84d']], '#7a4cc2');
// deux estrades côte à côte, une seule place
function m2Podium(col, txt){ const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.4, 1), toon(col)); b.position.y = .7; g.add(b); const l = m2Plane(1.4, .5, m2Sign([[txt, 130, 150]], '#ffffff', '#111', 700, 220)); l.position.set(0, .9, .51); g.add(l); const mic = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .9, 6), toon(0x222222)); mic.position.set(0, 1.85, .2); mic.rotation.x = -.4; g.add(mic); scene.add(g); return g; }
const podOld = m2Podium(0x3a6ea5, "L'HÉRITIER"), podYoung = m2Podium(0x7a4cc2, "L'HÉRITIER");
const m2Banner = m2Plane(9, 1.5, m2Sign([['EN MÊME TEMPS 2027', 110, 130]], '#f28c28', '#fff', 1024, 190)); scene.add(m2Banner);
// panneau « → LISNARD »
const m2Exit = new THREE.Group(); scene.add(m2Exit); { const s = m2Plane(3.6, 1.2, m2Sign([['LISNARD ➡', 140, 190]], '#ffffff', '#0a3d91', 900, 300)); s.position.y = 3.8; m2Exit.add(s); const p = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.2, .14), toon(0x555555)); p.position.set(0, 1.6, -.08); m2Exit.add(p); }
const m2Date = m2Plane(4.4, 1.0, m2Sign([['6 DÉCEMBRE 2026', 110, 140]], '#111', '#fff', 1024, 220)); scene.add(m2Date);
// sondage
const m2PollTex = canvasTex(1024, 720, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 1024, 720); c.textAlign = 'center'; c.fillStyle = '#ffd84d'; c.font = '900 70px Inter'; c.fillText('SONDAGES · DÉC. 2026', 512, 95);
  const rows = [['LISNARD', '#0a3d91', 520, '⬆'], ["L'ANCIEN", '#3a6ea5', 380, '⬇'], ['LE JEUNE', '#7a4cc2', 300, '⬇']];
  rows.forEach(([n, col, w, a], i) => { const y = 230 + i * 170; c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '900 58px Inter'; c.fillText(n, 50, y); c.fillStyle = col; c.fillRect(50, y + 22, w * 1.2, 64); c.textAlign = 'right'; c.fillStyle = a === '⬆' ? '#3ddc84' : '#ff6b6b'; c.font = '900 90px Inter'; c.fillText(a, 980, y + 80); }); });
const m2Poll = new THREE.Group(); scene.add(m2Poll); { const b = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.6, .2), toon(0x222222)); m2Poll.add(b); const t = m2Plane(6, 4.2, m2PollTex); t.position.z = .11; m2Poll.add(t); }
// voiture du maire sortant
const m2Car = car(0x1d1d2b); scene.add(m2Car); m2Car.traverse(o => { if (o.geometry && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters.width === 1.4) o.visible = false; });
ALL.push(oldAdj, youngAdj, m2Const, m2Case, posterOld, posterYoung, podOld, podYoung, m2Banner, m2Exit, m2Date, m2Poll, m2Car);
