// ===================== 49.3 PARTIE 4 : le référendum pour l'interdire… adopté au 49.3 ? =====================
const q4Art89 = q2Board([['SUPPRIMER LE 49.3 ?', 66, 110], ['RÉVISER', 104, 230, '#ffcc33'], ['LA CONSTITUTION', 76, 330], ['2 assemblées d\'accord, puis', 46, 440], ['référendum ou Congrès 3/5', 50, 530]], '#1a1f2e');
const q4Senat = q2Board([['RÉVISION', 110, 130], ['LE SÉNAT', 110, 270, '#ffcc33'], ['DOIT VOTER AUSSI', 74, 400], ['le 49.3 ne l\'impose pas', 50, 530]], '#2a1f3a');
const q4Count = q2Board([['DEPUIS 1958', 84, 130], ['≈ 130', 200, 330, '#ff6b6b'], ['49.3', 110, 460], ['(127 au 17/12/2026)', 46, 560]], '#1a1f2e');
const q4Dec18 = q2Board([['18 DÉCEMBRE 2026', 70, 120], ['BUDGET 2027', 96, 250], ['ADOPTÉ', 130, 400, '#7dff9a'], ['après 49.3', 70, 530]], '#1a1f2e');
const q4Cc = q2Board([['21 DÉCEMBRE 2026', 66, 110], ['CONSEIL', 104, 220, '#ffcc33'], ['CONSTITUTIONNEL', 70, 310], ['saisi par députés,', 50, 420], ['sénateurs… et Matignon', 50, 500]], '#3a1f1f');
const q4Verdict = q2Board([['VERDICT', 120, 140], ['ARTICLE 49', 96, 290, '#ffcc33'], ['ALINÉA 3', 96, 400, '#ffcc33'], ['dans le texte depuis 1958', 46, 530]], '#1f3a2a');
const q4Q = q2Board([['SUPPRIMER LE 49.3', 74, 130], ['PAR RÉFÉRENDUM ?', 70, 250, '#ffcc33'], ['OUI', 120, 410], ['ou NON', 84, 540]], '#1a1a1a', '#fff');
// pancarte de pétition
const q4Petition = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), toon(0xffffff, {map: qSign([['PÉTITION', 130, 150], ['RÉFÉRENDUM', 100, 270, '#c40012'], ['CONTRE LE 49.3', 90, 370]], '#fbf7ee', '#1a1a1a', 900, 600), side: THREE.DoubleSide})); scene.add(q4Petition);
const q4Signs = Array.from({length: 3}, () => { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1), toon(0xffffff, {map: qSign([['NON', 200, 260], ['AU 49.3', 90, 360]], '#c40012', '#fff', 640, 400), side: THREE.DoubleSide})); s.position.y = 1.0; g.add(s); const st = new THREE.Mesh(new THREE.BoxGeometry(.08, 1.4, .08), toon(0x8a6a44)); g.add(st); scene.add(g); return g; });
// la lettre au Conseil
const q4Letter = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.2), toon(0xffffff, {map: qSign([['AU CONSEIL', 70, 120], ['CONSTITUTIONNEL', 54, 200], ['mon tampon', 50, 320], ['est-il légal ?', 50, 400]], '#fbf7ee', '#1a1a1a', 600, 600), side: THREE.DoubleSide})); scene.add(q4Letter);
ALL.push(q4Art89, q4Senat, q4Count, q4Dec18, q4Cc, q4Verdict, q4Q, q4Petition, ...q4Signs, q4Letter);
