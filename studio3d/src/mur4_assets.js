// ===================== LA VILLE COUPÉE EN DEUX, PARTIE 4 : la motion de censure =====================
const seuilBoard = board5([['MOTION DE CENSURE', 66, 110], ['il faut la', 54, 210], ['MAJORITÉ', 100, 320], ['ABSOLUE', 100, 420], ['déc. 2026 : 288 voix', 52, 540, '#ffe14d']], '#2a2a2a');
const decBoard = board5([['BUDGET 2027', 84, 110], ['DÉCEMBRE 2026', 58, 200], ['MOTIONS REJETÉES', 64, 310], ['la meilleure : 169', 66, 420, '#ffe14d'], ['le RN ne les vote pas', 48, 540]], '#7a1f2a');
const borneBoard = board5([['ÉLISABETH BORNE', 66, 120], ['2022 – 2024', 56, 220], ['23 × 49.3', 130, 400, '#ffe14d'], ['à Matignon', 56, 540]], '#3a3a6a');
const rocardBoard = board5([['LE RECORD', 84, 120], ['MICHEL ROCARD', 74, 240], ['28 × 49.3', 130, 410, '#ffe14d'], ['1988 – 1991', 52, 545]], '#2a2a2a');
const barnierBoard = board5([['4 DÉCEMBRE 2024', 64, 110], ['BARNIER CENSURÉ', 70, 220], ['331 VOIX', 120, 370, '#ffe14d'], ['gauche + RN', 62, 480], ['2e fois depuis 1962', 50, 565]], '#1f3d7a');
const q4Board = board5([['49.3 À CHAQUE FOIS ?', 62, 140], ['ON CENSURE ?', 96, 290], ['OUI', 110, 440], ['ou NON', 80, 560]], '#1a1a1a', '#ffe14d');
// la motion (feuille tenue en main)
const motionTex = mSign2([['MOTION', 150, 200], ['DE CENSURE', 110, 360], ['contre le boulanger', 50, 500]], '#fbf7ee', '#7a1f2a', 640, 640);
const motions = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(.9, 1.1, .03), [toon(0xfbf7ee), toon(0xfbf7ee), toon(0xfbf7ee), toon(0xfbf7ee), toon(0xffffff, {map: motionTex}), toon(0xfbf7ee)]); scene.add(m); return m; });
ALL.push(seuilBoard, decBoard, borneBoard, rocardBoard, barnierBoard, q4Board, ...motions);
