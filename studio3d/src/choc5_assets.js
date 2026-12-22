// ===================== CHOCOLATINE PARTIE 5 : la ratification (référendums, revotes, opt-out) =====================
const ratifBoard = board3([['TRAITÉ', 90, 130], ['« VIENNOISERIE »', 70, 250], ['À RATIFIER', 84, 390], ['par chaque ville', 50, 500]], '#f6efe0', '#3a1c0e');
const tceBoard = board3([['29 MAI 2005', 66, 110], ['FRANCE : NON', 84, 230], ['54,7 %', 110, 370], ['1er juin : Pays-Bas', 50, 480], ['NON à 61,6 %', 56, 560]], '#1d3d9a', '#ffd84d');
const lisbonBoard = board3([['TRAITÉ DE LISBONNE', 56, 110], ['FÉVRIER 2008', 66, 220], ['RATIFIÉ PAR', 76, 350], ['LE PARLEMENT', 76, 450], ['sans référendum', 50, 550]], '#22223a', '#ffffff');
const ieBoard = board3([['IRLANDE', 96, 110], ['JUIN 2008 : NON', 70, 240], ['53,4 %', 100, 370], ['OCT. 2009 : OUI', 70, 480], ['à deux tiers', 50, 565]], '#2a6a3a', '#ffffff');
const dkBoard = board3([['DANEMARK', 90, 110], ['1992 : NON', 80, 230], ['à Maastricht', 54, 320], ['→ DÉROGATIONS', 74, 440], ['(« opt-outs »)', 50, 545]], '#c8102e', '#ffffff');
const titleA = board3([['TRAITÉ', 90, 150], ['« VIENNOISERIE »', 72, 300], ['article 1 : …', 46, 450], ['article 2 : …', 46, 530]], '#f6efe0', '#3a1c0e');
const titleB = board3([['TRAITÉ', 90, 150], ['« PÂTISSERIE »', 80, 300], ['article 1 : …', 46, 450], ['article 2 : …', 46, 530]], '#f6efe0', '#3a1c0e');
const q5Board = board3([['QUAND C\'EST NON,', 64, 140], ['ON REVOTE ?', 92, 280], ['OUI', 110, 430], ['ou NON', 80, 560]], '#1a1a1a', '#ffe14d');
const ouiBoard = board3([['OUI', 200, 420]], '#2a8a3e'); ouiBoard.scale.setScalar(.5);
// le croissant (objet de l'opt-out)
const croissant = new THREE.Group(); scene.add(croissant);
{ const m = new THREE.Mesh(new THREE.TorusGeometry(.55, .24, 12, 24, Math.PI * 1.25), toon(0xd9a043, {roughness: .5})); m.rotation.z = -Math.PI * .125; m.scale.set(1, 1, .8); croissant.add(m);
  for (let i = 0; i < 5; i++){ const r = new THREE.Mesh(new THREE.TorusGeometry(.25, .03, 6, 12), toon(0xb07a2a)); const a = -Math.PI * .125 + (i + .5) / 5 * Math.PI * 1.25; r.position.set(Math.cos(a) * .55, Math.sin(a) * .55, 0); r.rotation.y = Math.PI / 2; r.rotation.x = a; croissant.add(r); } }
ALL.push(ratifBoard, tceBoard, lisbonBoard, ieBoard, dkBoard, titleA, titleB, q5Board, ouiBoard, croissant);
