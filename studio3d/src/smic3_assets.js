// ===================== SMIC PARTIE 3 : le camping devant le Journal officiel (vraies hausses 2026) =====================
// kiosque « Journal officiel »
const joKiosk = new THREE.Group(); scene.add(joKiosk); {
  const b = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.2, 3.2), toon(0xf2efe6)); b.position.y = 2.1; b.castShadow = true; joKiosk.add(b);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.8, .35, 3.8), toon(0x1f3d7a)); roof.position.y = 4.4; joKiosk.add(roof);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), toon(0xffffff, {map: canvasTex(1024, 256, (c) => { c.fillStyle = '#1f3d7a'; c.fillRect(0, 0, 1024, 256); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 92px Inter'; c.fillText('JOURNAL OFFICIEL', 512, 120); c.font = '800 48px Inter'; c.fillStyle = '#ffd84a'; c.fillText('lois · décrets · SMIC', 512, 205); c.fillStyle = '#1f3d9a'; c.fillRect(0, 236, 341, 20); c.fillStyle = '#fff'; c.fillRect(341, 236, 342, 20); c.fillStyle = '#e1000f'; c.fillRect(683, 236, 341, 20); })}));
  sign.position.set(0, 5.25, 1.62); joKiosk.add(sign);
  const post = new THREE.Mesh(new THREE.BoxGeometry(5.2, .22, .3), toon(0x1f3d7a)); post.position.set(0, 4.58, 1.62); joKiosk.add(post);
  const win = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.8), toon(0xffffff, {map: canvasTex(600, 320, (c) => { c.fillStyle = '#cfe3f2'; c.fillRect(0, 0, 600, 320); c.fillStyle = '#fff'; for (let i = 0; i < 4; i++){ c.fillRect(30 + i * 142, 40, 120, 160); c.fillStyle = '#111'; c.fillRect(42 + i * 142, 60, 96, 10); c.fillRect(42 + i * 142, 84, 70, 8); c.fillRect(42 + i * 142, 104, 88, 8); c.fillStyle = '#fff'; } c.fillStyle = '#1f3d7a'; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('FERMÉ', 300, 280); })}));
  win.position.set(0, 2.4, 1.61); joKiosk.add(win);
}
// tentes de camping
function makeTent(col){ const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.9, 4), toon(col)); t.rotation.y = Math.PI / 4; t.position.y = .95; t.castShadow = true; g.add(t); const d = new THREE.Mesh(new THREE.PlaneGeometry(.7, 1), toon(0x2a2a2a)); d.position.set(0, .55, 1.03); d.rotation.x = -.42; g.add(d); scene.add(g); return g; }
const tents = [0xff8a3d, 0x3a9a5a, 0x2a7ad8, 0xd83a5a, 0xe8c43a, 0x7a4ad8].map(makeTent);
// tableau des 3 hausses (une texture par étape)
const CAL = [
  [['JANVIER 2026', 80, 130], ['12,02 €', 190, 360, '#ffd84a'], ['de l\'heure', 56, 470], ['revalorisation annuelle', 44, 560, '#cfe8d8']],
  [['JUIN 2026', 80, 130], ['12,31 €', 190, 360, '#ffd84a'], ['inflation > 2 %', 56, 470], ['= hausse AUTOMATIQUE', 46, 560, '#cfe8d8']],
  [['DÉCEMBRE 2026', 80, 130], ['12,51 €', 190, 360, '#ffd84a'], ['COUP DE POUCE', 62, 475], ['le 1er depuis 2012', 46, 560, '#cfe8d8']],
].map(l => sSign(l, '#0f6b4a', '#fff', 720, 650));
const calBoard = board6([['SMIC', 80, 120]], '#0f6b4a'); function setCal(i){ calBoard.children[0].material[4].map = CAL[i]; calBoard.children[0].material[4].needsUpdate = true; } setCal(0);
const lawBoard = board6([['CHAQUE ANNÉE', 74, 120], ['LE 1er JANVIER', 86, 250, '#ffd84a'], ['le SMIC est', 56, 370], ['revalorisé', 74, 450], ['(Code du travail)', 46, 560, '#cfd8e8']], '#1f3d7a');
// le groupe d'experts (personnages fictifs)
const experts = [0x3a3a44, 0x4a3a2a, 0x2a3a4a].map((s, i) => makeBlocky({shirt: s, pants: 0x22242a, hair: [0x8a8a8a, 0x2a1d14, 0xb0a080][i], suit: true, tie: [0x7a1f1f, 0x1f3d7a, 0x2a6a3a][i], slick: true, mood: 'neutral'}));
const expSign = new THREE.Group(); scene.add(expSign); { const p = new THREE.Mesh(new THREE.BoxGeometry(.12, 3.2, .12), toon(0x555)); p.position.y = 1.6; expSign.add(p); const s = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.2, .1), [toon(0x333), toon(0x333), toon(0x333), toon(0x333), toon(0xffffff, {map: sSign([['GROUPE D\'EXPERTS', 92, 150], ['SMIC', 120, 320, '#1f3d7a']], '#ffffff', '#111', 1024, 400)}), toon(0x333)]); s.position.y = 3.6; expSign.add(s); }
const formulaBoard = board6([['LA FORMULE', 86, 120], ['inflation', 70, 250, '#ffd84a'], ['+ ½ du gain de', 56, 340], ['pouvoir d\'achat', 56, 405], ['des salaires', 56, 470], ['À REVOIR ?', 84, 590, '#ff6b6b']], '#3a2a5a');
// Gérard (fictif) et la jauge du tassement
const gerard = makeBlocky({shirt: 0x5a8ad8, pants: 0x2a3040, hair: 0x3a2614, mood: 'neutral'});
const gauge = new THREE.Group(); scene.add(gauge); {
  const bg = new THREE.Mesh(new THREE.BoxGeometry(5.4, 6.4, .2), toon(0x2a2e3a)); bg.position.y = 3.4; gauge.add(bg);
  const mk = (x, col, txt) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1, .3), toon(col)); bar.position.set(x, .9, .15); gauge.add(bar); const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .7), toon(0xffffff, {map: sSign([[txt, 150, 140]], '#2a2e3a', '#fff', 640, 200)})); lab.position.set(x, .7, .27); gauge.add(lab); return bar; };
  gauge.userData.smic = mk(-1.25, 0xffd84a, 'SMIC'); gauge.userData.ger = mk(1.25, 0x5a8ad8, 'GÉRARD');
}
function gaugeAt(s, g){ const u = gauge.userData; u.smic.scale.y = s; u.smic.position.y = 1.1 + s / 2; u.ger.scale.y = g; u.ger.position.y = 1.1 + g / 2; }
// la page du Journal officiel
const joPage = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.1), toon(0xffffff, {map: canvasTex(480, 620, (c) => { c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, 480, 620); c.fillStyle = '#1f3d7a'; c.textAlign = 'center'; c.font = '900 40px Inter'; c.fillText('JOURNAL OFFICIEL', 240, 60); c.fillRect(30, 80, 420, 5); c.fillStyle = '#111'; c.font = '800 30px Inter'; c.fillText('1er janvier 2027', 240, 130); c.font = '900 60px Inter'; c.fillText('SMIC', 240, 220); c.font = '800 30px Inter'; c.fillText('hausse de janvier :', 240, 290); c.fillStyle = '#c40012'; c.font = '900 50px Inter'; c.fillText('DÉJÀ VERSÉE', 240, 360); c.fillStyle = '#111'; c.font = '700 28px Inter'; c.fillText('(avancée au', 240, 420); c.fillText('1er décembre 2026)', 240, 455); c.fillStyle = '#bbb'; for (let i = 0; i < 4; i++) c.fillRect(60, 500 + i * 26, 360 - (i % 2) * 80, 10); })}));
scene.add(joPage);
// le cadeau (vide)
const gift = new THREE.Group(); scene.add(gift); {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.1, 1.4), toon(0xd83a4a)); box.position.y = .55; box.castShadow = true; gift.add(box);
  const rib = new THREE.Mesh(new THREE.BoxGeometry(.24, 1.12, 1.42), toon(0xffd84a)); rib.position.y = .55; gift.add(rib);
  const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), toon(0x5a1a20)); inside.rotation.x = -Math.PI / 2; inside.position.y = 1.11; gift.add(inside);
  const lid = new THREE.Group(); lid.position.set(0, 1.1, -.7); gift.add(lid); const l = new THREE.Mesh(new THREE.BoxGeometry(1.5, .2, 1.5), toon(0xd83a4a)); l.position.set(0, .1, .75); lid.add(l); const lr = new THREE.Mesh(new THREE.BoxGeometry(.26, .22, 1.52), toon(0xffd84a)); lr.position.set(0, .1, .75); lid.add(lr); gift.userData.lid = lid;
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .6), toon(0xffffff, {map: sSign([['HAUSSE DE JANVIER', 64, 90], ['ouvert le 1er déc.', 50, 165, '#c40012']], '#fffdf2', '#111', 640, 200)})); tag.position.set(0, .55, .72); gift.add(tag);
}
const giftBoard = board6([['CADEAU DE', 80, 130], ['NOUVEL AN', 96, 250, '#ffd84a'], ['déjà ouvert', 66, 390], ['à Noël', 66, 470]], '#7a1f2a');
ALL.push(joKiosk, ...tents, calBoard, lawBoard, ...experts, expSign, formulaBoard, gerard, gauge, joPage, gift, giftBoard);
