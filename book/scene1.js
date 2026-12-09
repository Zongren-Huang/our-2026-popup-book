// 《2026 的我们》 scene 1: 5月1日, the first date. 串店 (友情客串) -> 网吧 -> KTV, one evening.
// Origin: Claude, built on the papercraft kit (harness.js as it is). All pieces here are written for this scene.
// The two people are George's own figure art (figures/sheet.jpeg), placed as cutouts with imageCard.
//
// PAPER SPEC
// BRIEF    a first date on a warm May evening in a city: skewers, a PC cafe, a KTV room. Mood: close, a little shy, lit by lanterns.
// SUBJECT  three small places on one street, read left to right in the order of the evening; first look: the 串店 room.
// STOCK    cardstock, quiet fibre (kit default); kraft backs.
// PALETTE  ground #cfc3b6 (pale mauve-beige paving) / path #ecdfc8; lead family: ember and lantern reds #b8553e #d5402c #e2733a;
//          accents: teal #3f8c8a (网吧) and plum #7b4a7a (KTV), gold #e9b54a, cream #f3e6cc; ink #3d2618; shadow tint: dusk violet (mood).
// LIGHT    the kit's dusk mood: low warm key from the left, violet fill, lit panes and lantern pools.
// LENS     fov 26, pitch 47, dist 46 (closer than the template: an interior scale), kit band and blur.
// FORMAT   16:9 laptop first (her device), 1600x900 review frames.
// GROUND   street paving with washes; three printed floors (planks, carpet, carpet) as torn pieces; one pale path that bends between them.
// LAYOUT   串店 room (two wall cards meeting in a corner) left and centre; 网吧 right back; KTV right front; lamps, trees, planters, scooters between.
// MOTION   hinge rise, set by set on cues: street, 串店, 网吧, KTV last (the kiss is the peak).
// LIFE     NOT DONE in this pass (grill smoke, moths at the lamps are the candidates).
// TYPES    card, cross (lamps, trees, lanterns, mic stand), drawn pieces for furniture.
// SOUND    the kit's flaps only.
// BANNED   the tells of look.md 12; no people drawn by Claude: the two figures are George's art, cut out as it is.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { imageCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';

import { FIG } from './figures.js';      // the two people: George's art, cut out of its sheet (figures.js)
import { mountShell, PAGE } from './shell.js';
import { createFilm, walker, runner, drifter, poppers, blinker } from './film.js';

const PLACE = PAGE.place;      // one place on one page

const C = {
  ground: '#cfc3b6', w1: '#c2b4ae', w2: '#bdb2b8', w3: '#dccdb8', path: '#ecdfc8',
  brick: '#b8553e', brickD: '#94402f', cream: '#f3e6cc', gold: '#e9b54a', lantern: '#d5402c', ember: '#e2733a',
  wood: '#b27a48', woodD: '#7e5231', ink: '#3d2618', steel: '#8f9aa0', steelD: '#5f6a70',
  teal: '#3f8c8a', tealD: '#285e62', screen: '#9fe0e6', plum: '#7b4a7a', plumD: '#55315a', neon: '#f59ac0',
  leaf: '#6f8f5a', leafD: '#4f7350', leafL: '#a9b874', pane: '#ffd27a', beer: '#5f8f4f', amber: '#c98a2e',
};
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
const D = P2.draw2, PI = Math.PI;
const rnd = P2.rng(2026);
const between = (a, b) => a + rnd() * (b - a);

const H = createHarness({ ground: C.ground, mood: 'dusk', autoOpen: false, roam: true, crossTurn: 40,
  lens: { focusBand: 0.4, ramp: 0.5, maxBlur: 11 },   // a wider sharp band: the near corner (the KTV) stays readable
  view: { pitch: 47, dist: 52, target: [1.6, 1.5, -4.2] }, bounds: { x0: -52, x1: 52, z0: -50, z1: 30 } });
const SETS = { street: [], bbq: [], pc: [], ktv: [] };
let SET = 'street';
const popup = (pts, paint, o = {}) => { const h = H.popup(pts, paint, o); SETS[SET].push(h); return h; };

// ---- helpers -----------------------------------------------------------------------------------------------------
// text in a y-up print: flip it back
function txt(g, s, x, y, size, color, weight = 700) {
  g.save(); g.translate(x, y); g.scale(size / 100, -size / 100);
  g.font = `${weight} 100px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, 0, 0); g.restore();
}
const arch = (w, h, r, n = 8) => { const p = [[-w / 2, 0], [w / 2, 0]];
  for (let i = 0; i <= n; i++) { const a = (i / n) * PI / 2; p.push([w / 2 - r + Math.cos(a) * r, h - r + Math.sin(a) * r]); }
  for (let i = 0; i <= n; i++) { const a = PI / 2 + (i / n) * PI / 2; p.push([-w / 2 + r + Math.cos(a) * r, h - r + Math.sin(a) * r]); }
  return p; };
const rr = (g, x, y, w, h, r = 0.08) => D.rect(g, x, y, w, h, r);
const GLOW = '#6a6a6a';   // a grey glow mask: panes stay printed, they do not clip to white
const glowOn = (P, fn, k = GLOW) => P.glow((g) => { g.fillStyle = k; fn(g); });
// a person: a laminated cutout of George's art on its own hinge (the art has its own cut line, so no printed rim)
const person = (key, x, z, { flip = false, height = 4.4 } = {}) =>
  popup(null, null, { node: imageCard(FIG[key], { height, paper: H.paper, flipX: flip, back: 'mirror' }), x, z, height });
const withGlow = ([pts, paint], glow) => [pts, (P) => { paint(P); glowOn(P, glow); }];

// ---- the printed ground: evening paving, three floors, one path -----------------------------------------------------
// the 串店 room: two walls meet at CORNER. wall 1 runs back-left (yaw 28), wall 2 runs right toward the camera (yaw -52).
const CORNER = [-3, -13], Y1 = 28 * PI / 180, Y2 = -52 * PI / 180, W1 = 14, W2 = 10;
const dir1 = [-Math.cos(Y1), Math.sin(Y1)], dir2 = [Math.cos(Y2), -Math.sin(Y2)];           // along each wall, away from the corner
const room = (a, b) => [CORNER[0] + dir1[0] * a + dir2[0] * b, CORNER[1] + dir1[1] * a + dir2[1] * b];   // a along wall 1, b along wall 2
const PATH_A = P2.pathLine([[-9.5, 1.2], [-3, 4.6], [3.5, 2.4], [7.2, -1.6], [8.3, -4.6]]).pts;
const PATH_B = P2.pathLine([[3.5, 2.4], [7.0, 4.8], [9.8, 4.4]]).pts;
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, bandOf, line, drifts }) => {
  washes([C.w1, C.w2, C.w1, C.w3, C.w3]);
  // paving joints, sparse and broken
  g.strokeStyle = P2.rgba('#8f7f78', 0.22); g.lineWidth = 0.07 * ppu;
  for (let k = 0; k < 420; k++) { const x = -40 + r() * 80, z = -34 + r() * 56, l = 1.2 + r() * 2.2, v = r() < 0.5;
    g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x + (v ? 0 : l)), Z(z + (v ? l : 0))); g.stroke(); }
  for (const pts of [PATH_A, PATH_B]) { torn(bandOf(pts, 1.25), C.path); line(pts, 0.5, P2.rgba('#fbf3df', 0.5)); }
  if (PLACE === 'bbq') {
  // 串店 floor: warm planks
  const floorA = [room(W1 + 0.6, -0.4), room(-0.4, -0.4), room(-0.4, W2 + 0.4), room(W1 + 0.6, W2 + 0.4)];
  torn(floorA, '#d2a878');
  g.save(); g.beginPath(); floorA.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.clip();
  for (let b = 0; b < W2 + 1; b += 0.95) { const p0 = room(-1, b), p1 = room(W1 + 1, b);
    g.strokeStyle = P2.rgba(C.woodD, 0.38); g.lineWidth = 0.09 * ppu; g.beginPath(); g.moveTo(X(p0[0]), Z(p0[1])); g.lineTo(X(p1[0]), Z(p1[1])); g.stroke();
    for (let k = 0; k < 5; k++) { const a = r() * W1, q0 = room(a, b), q1 = room(a, b + 0.95);
      g.beginPath(); g.moveTo(X(q0[0]), Z(q0[1])); g.lineTo(X(q1[0]), Z(q1[1])); g.stroke(); } }
  g.restore();
  // a woven mat under the date table
  const [mx, mz] = room(5.6, 6.3);
  torn([[mx - 4.2, mz - 1.5], [mx + 4.2, mz - 1.9], [mx + 4.5, mz + 1.6], [mx - 4.0, mz + 1.9]], '#c4583f', 'rgba(250,235,210,0.8)');
  g.strokeStyle = P2.rgba(C.cream, 0.7); g.lineWidth = 0.1 * ppu;
  for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(X(mx + k * 1.1 - 0.3), Z(mz - 1.2)); g.lineTo(X(mx + k * 1.1 + 0.3), Z(mz + 1.3)); g.stroke(); }
  }
  // 网吧 floor: teal carpet tiles; KTV floor: plum carpet with dots
  if (PLACE === 'pc') {
  torn([[3.2, -13.6], [13.0, -13.9], [13.3, -5.4], [3.5, -5.1]], '#9dbdb6');
  g.fillStyle = P2.rgba(C.tealD, 0.22);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(X(3.6 + i * 0.95), Z(-13.5 + j * 1.02), 0.88 * ppu, 0.95 * ppu);
  }
  if (PLACE === 'ktv') {
  torn([[8.8, -1.6], [20.2, -2.0], [20.8, 7.6], [8.6, 7.4]], '#bf9ab6');
  for (let k = 0; k < 150; k++) { g.fillStyle = P2.rgba(k % 3 ? C.plumD : C.cream, 0.4); g.beginPath();
    g.arc(X(9.2 + r() * 10.8), Z(-1.2 + r() * 8.2), (0.08 + r() * 0.1) * ppu, 0, 7); g.fill(); }
  }
  drifts((x, y) => { g.fillStyle = P2.rgba(r() < 0.6 ? '#a8968c' : '#efe2cc', 0.6); g.beginPath(); g.ellipse(x, y, 1.6 + r() * 1.4, 1.1 + r(), r() * 3, 0, 7); g.fill(); }, { n: 5000 });
});

// ---- the pieces: each kind returns [outline, print] ------------------------------------------------------------------
const K = {
  // 串店 main wall: brick, a sign pediment, two lit windows, shelves of bottles, menu tags
  wallA: () => {
    const pts = [[-7, 0], [7, 0], [7, 6.3], [3.7, 6.3], [3.7, 7.7], [-3.7, 7.7], [-3.7, 6.3], [-7, 6.3]];
    return [pts, (P) => {
      P.gradient(P2.shade(C.brick, 0.08), P2.shade(C.brick, -0.14), 0.5);
      P.marks('brick', { color: C.brickD, alpha: 0.6, size: 0.075 }); P.felt();
      P.layer((g) => rr(g, -7, 0, 14, 0.75, 0), C.woodD);                                   // plinth
      P.layer((g) => rr(g, -3.4, 6.0, 6.8, 1.45, 0.12), C.ink);                             // sign board
      P.draw((g) => txt(g, '友情客串', 0, 6.72, 1.02, C.gold));
      P.layer((g) => { rr(g, -6.3, 1.5, 3.3, 3.3, 0.1); rr(g, 3.2, 1.5, 3.0, 3.3, 0.1); }, C.woodD);   // window frames
      P.layer((g) => { for (const x of [-6.05, -4.55]) for (const y of [1.75, 3.25]) rr(g, x, y, 1.3, 1.3, 0.05);
        for (const x of [3.42, 4.78]) for (const y of [1.75, 3.25]) rr(g, x, y, 1.2, 1.3, 0.05); }, C.pane, { depth: 0.5 });
      P.layer((g) => { rr(g, -2.4, 4.15, 5.0, 0.2, 0.03); rr(g, -2.4, 2.35, 5.0, 0.2, 0.03); }, C.wood);       // shelves
      P.layer((g) => { for (let i = 0; i < 8; i++) rr(g, -2.2 + i * 0.6, 4.35, 0.34, 0.95 + (i % 3) * 0.12, 0.12); }, C.beer, { depth: 0.6 });
      P.layer((g) => { for (let i = 0; i < 6; i++) D.ell(g, -1.95 + i * 0.82, 2.72, 0.33, 0.2); }, C.cream, { depth: 0.6 });   // bowls
      P.layer((g) => { for (let i = 0; i < 8; i++) rr(g, -2.2 + i * 0.6, 4.62, 0.34, 0.3, 0.03); }, C.cream, { depth: 0.3, shadow: 0 });
      P.layer((g) => { for (let i = 0; i < 4; i++) rr(g, -1.9 + i * 1.02, 0.95, 0.8, 1.15, 0.05); }, C.cream);  // menu tags
      P.draw((g) => { ['羊肉', '鸡翅', '茄子', '啤酒'].forEach((s, i) => txt(g, s, -1.5 + i * 1.02, 1.52, 0.3, C.lantern)); });
      P.innerShade('#3a1c10', { alpha: 0.28, blurPx: 10 });
      glowOn(P, (g) => { for (const x of [-6.05, -4.55]) for (const y of [1.75, 3.25]) rr(g, x, y, 1.3, 1.3, 0.05);
        for (const x of [3.42, 4.78]) for (const y of [1.75, 3.25]) rr(g, x, y, 1.2, 1.3, 0.05); });
    }];
  },
  // 串店 kitchen wall: plaster over tiles, a hatch with the charcoal glow, a hood, a door
  wallB: () => [P2.shape.rect(W2, 6.3), (P) => {
    P.gradient(P2.shade('#e7d2b0', 0.06), P2.shade('#e7d2b0', -0.12), 0.5); P.felt();
    P.layer((g) => rr(g, -5, 0, 10, 2.5, 0), '#c9a57c');
    P.marks('brick', { color: '#f4e6cc', alpha: 0.55, size: 0.08, region: [-5, 0, 5, 2.5] });
    P.layer((g) => D.poly(g, [[-3.9, 5.75], [0.9, 5.75], [0.4, 4.7], [-3.4, 4.7]]), C.steel);            // hood
    P.layer((g) => rr(g, -3.5, 2.5, 4.0, 2.1, 0.08), C.ink);                                           // hatch
    P.layer((g) => rr(g, -3.3, 2.65, 3.6, 0.7, 0.05), C.ember, { depth: 0.5 });                        // coals
    P.layer((g) => { for (let i = 0; i < 7; i++) rr(g, -3.15 + i * 0.5, 3.2, 0.12, 1.25, 0.04); }, '#c9a26b', { depth: 0.5 });   // skewers over the fire
    P.layer((g) => { for (let i = 0; i < 7; i++) for (let k = 0; k < 2; k++) rr(g, -3.25 + i * 0.5, 3.55 + k * 0.38, 0.32, 0.28, 0.07); }, C.brickD, { depth: 0.4 });
    P.layer((g) => rr(g, 2.0, 0, 2.3, 4.7, 0.1), C.woodD);                                             // door
    P.layer((g) => rr(g, 2.3, 2.7, 1.7, 1.6, 0.08), C.pane, { depth: 0.5 });
    P.layer((g) => rr(g, -4.7, 3.0, 0.9, 1.4, 0.05), C.cream);                                         // a poster
    P.draw((g) => { g.fillStyle = C.lantern; D.ell(g, -4.25, 3.9, 0.26, 0.26); txt(g, '营业中', 3.15, 5.25, 0.42, C.brickD); });
    P.innerShade('#3a1c10', { alpha: 0.25, blurPx: 10 });
    glowOn(P, (g) => { rr(g, -3.3, 2.65, 3.6, 0.7, 0.05); rr(g, 2.3, 2.7, 1.7, 1.6, 0.08); });
  }],
  table: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -1.85, 0, 0.32, 1.5, 0.05); rr(g, 1.53, 0, 0.32, 1.5, 0.05);
    g.fillStyle = ink(C.wood); rr(g, -2.15, 1.4, 4.3, 0.34, 0.08);
    g.fillStyle = ink(C.cream); D.ell(g, -0.55, 1.83, 1.05, 0.2);                                       // the plate
    for (let i = 0; i < 5; i++) { g.fillStyle = ink('#c9a26b'); rr(g, -1.25 + i * 0.36, 1.78, 0.09, 1.0, 0.03);
      g.fillStyle = ink(i % 2 ? C.brickD : '#c7773f'); rr(g, -1.35 + i * 0.36, 2.0, 0.29, 0.24, 0.06); rr(g, -1.35 + i * 0.36, 2.3, 0.29, 0.24, 0.06); }
    g.fillStyle = ink(C.beer); rr(g, 0.95, 1.7, 0.36, 1.05, 0.12); rr(g, 1.48, 1.7, 0.36, 0.95, 0.12);   // two bottles
    g.fillStyle = ink(C.cream, 'print'); rr(g, 0.95, 2.0, 0.36, 0.28); rr(g, 1.48, 1.95, 0.36, 0.28);
    g.fillStyle = ink(C.gold); rr(g, 0.4, 1.7, 0.36, 0.5, 0.06);                                         // a glass
  }, { w: 4.5, h: 3.0, name: 'table' }), () => {}),
  grill: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.steelD); rr(g, -1.3, 0, 0.26, 1.3, 0.04); rr(g, 1.04, 0, 0.26, 1.3, 0.04);
    g.fillStyle = ink('#4a4442'); rr(g, -1.6, 1.15, 3.2, 0.85, 0.1);
    g.fillStyle = ink(C.ember); rr(g, -1.4, 1.75, 2.8, 0.3, 0.06);
    for (let i = 0; i < 6; i++) { g.fillStyle = ink('#c9a26b'); rr(g, -1.2 + i * 0.44, 1.9, 0.09, 0.95, 0.03);
      g.fillStyle = ink(i % 2 ? '#c7773f' : C.brickD); rr(g, -1.31 + i * 0.44, 2.1, 0.3, 0.24, 0.06); rr(g, -1.31 + i * 0.44, 2.4, 0.3, 0.22, 0.06); }
    g.fillStyle = ink(C.cream, 'print'); for (let i = 0; i < 5; i++) D.ell(g, -1.2 + i * 0.6, 1.5, 0.07, 0.07);
  }, { w: 3.4, h: 3.0, name: 'grill' }), (g) => rr(g, -1.4, 1.75, 2.8, 0.3, 0.06)),
  stool: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -0.5, 0, 0.2, 1.0, 0.04); rr(g, 0.3, 0, 0.2, 1.0, 0.04);
    g.fillStyle = ink(C.lantern); rr(g, -0.66, 0.92, 1.32, 0.3, 0.12);
  }, { w: 1.4, h: 1.3, name: 'stool' }),
  lantern: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -0.1, 0, 0.2, 3.3, 0.04); rr(g, -0.5, 0, 1.0, 0.2, 0.06);
    g.fillStyle = ink(C.lantern); D.ell(g, 0, 3.6, 0.72, 0.8);
    g.fillStyle = ink(C.gold); rr(g, -0.42, 4.3, 0.84, 0.2, 0.05); rr(g, -0.42, 2.72, 0.84, 0.2, 0.05);
    g.fillStyle = ink(P2.shade(C.lantern, -0.25), 'print'); for (const x of [-0.36, 0, 0.36]) rr(g, x - 0.035, 2.95, 0.07, 1.3);
  }, { w: 1.6, h: 4.6, name: 'lantern' }), (g) => D.ell(g, 0, 3.6, 0.62, 0.7)),
  crates: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.gold); rr(g, -1.0, 0, 2.0, 1.0, 0.07); g.fillStyle = ink(C.beer); rr(g, -0.85, 1.0, 1.9, 0.95, 0.07);
    g.fillStyle = ink(P2.shade(C.gold, -0.3), 'print'); for (let i = 0; i < 4; i++) rr(g, -0.8 + i * 0.45, 0.25, 0.28, 0.5, 0.04);
    g.fillStyle = ink(P2.shade(C.beer, -0.3), 'print'); for (let i = 0; i < 4; i++) rr(g, -0.66 + i * 0.44, 1.22, 0.27, 0.5, 0.04);
    g.fillStyle = ink(C.amber); for (let i = 0; i < 4; i++) rr(g, -0.62 + i * 0.44, 1.9, 0.2, 0.42, 0.07);
  }, { w: 2.2, h: 2.4, name: 'crates' }),
  plant: (leaf = C.leaf) => { const r = P2.rng(Math.floor(rnd() * 999)); const L = Array.from({ length: 9 }, (_, i) => [(-0.9 + i * 0.22) + (r() - 0.5) * 0.2, 1.0 + r() * 0.3, 1.1 + r() * 0.8, PI / 2 + (i - 4) * 0.2]);
    return P2.drawnPiece((g, ink) => {
      L.forEach(([x, y, l, a], i) => { g.fillStyle = ink(i % 3 ? leaf : C.leafL); P2.fillLeaf(g, x, y, l, a, 0.34); });
      g.fillStyle = ink('#b56a44'); D.poly(g, [[-0.75, 1.2], [0.75, 1.2], [0.55, 0], [-0.55, 0]]);
      g.fillStyle = ink(C.cream, 'print'); rr(g, -0.72, 0.9, 1.44, 0.14);
    }, { w: 2.6, h: 3.2, name: 'plant' }); },
  // an EMPTY tag where a person will stand. No figure is drawn here: George supplies the art.
  tag: (name) => [arch(1.7, 3.5, 0.7), (P) => {
    P.gradient(P2.shade(C.cream, 0.04), P2.shade(C.cream, -0.06), 0.4);
    P.draw((g) => { g.strokeStyle = P2.rgba('#a8876a', 0.8); g.lineWidth = 0.05; g.setLineDash([0.16, 0.13]);
      g.beginPath(); g.roundRect(-0.62, 0.25, 1.24, 2.95, 0.5); g.stroke(); g.setLineDash([]);
      txt(g, name, 0, 2.0, 0.44, '#8a6a52'); txt(g, '等图', 0, 1.3, 0.3, '#b08d6f', 500); });
  }],
  sign: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); D.poly(g, [[-0.85, 0], [-0.6, 0], [-0.35, 2.3], [-0.6, 2.3]]); D.poly(g, [[0.85, 0], [0.6, 0], [0.35, 2.3], [0.6, 2.3]]);
    g.fillStyle = ink(C.ink); rr(g, -0.78, 0.5, 1.56, 1.9, 0.08);
    g.fillStyle = ink(C.cream, 'print'); rr(g, -0.5, 0.8, 1.0, 0.1); rr(g, -0.5, 1.1, 0.7, 0.1);
    g.fillStyle = ink(C.gold, 'print'); txt(g, '串', 0, 1.82, 0.72, C.gold);
  }, { w: 1.9, h: 2.5, name: 'sign' }),
  // 网吧 front: teal panels, a neon sign, one long lit window with screens inside
  pcFront: () => { const pts = [[-4.3, 0], [4.3, 0], [4.3, 5.4], [2.9, 5.4], [2.9, 6.6], [-2.9, 6.6], [-2.9, 5.4], [-4.3, 5.4]];
    return [pts, (P) => {
      P.gradient(P2.shade(C.teal, 0.08), P2.shade(C.teal, -0.16), 0.5); P.marks('panel', { color: C.tealD, alpha: 0.5, size: 0.16 }); P.felt();
      P.layer((g) => rr(g, -4.3, 0, 8.6, 0.6, 0), C.tealD);
      P.layer((g) => rr(g, -2.6, 5.2, 5.2, 1.2, 0.12), C.ink);
      P.draw((g) => txt(g, '网 吧', 0, 5.8, 0.86, C.screen));
      P.layer((g) => rr(g, -3.9, 1.1, 5.2, 3.5, 0.1), C.ink);
      P.layer((g) => rr(g, -3.7, 1.3, 4.8, 3.1, 0.06), '#2f5f78', { depth: 0.5 });
      P.layer((g) => { for (let i = 0; i < 3; i++) rr(g, -3.4 + i * 1.55, 2.0, 1.2, 0.85, 0.06); }, C.screen, { depth: 0.5 });
      P.layer((g) => { for (let i = 0; i < 3; i++) { rr(g, -2.9 + i * 1.55, 1.6, 0.2, 0.4); D.ell(g, -2.8 + i * 1.55, 3.45, 0.42, 0.4); } }, C.ink, { depth: 0.4 });
      P.layer((g) => rr(g, 1.9, 0, 1.9, 4.3, 0.1), C.tealD);
      P.layer((g) => rr(g, 2.15, 1.9, 1.4, 2.1, 0.08), C.pane, { depth: 0.5 });
      P.draw((g) => { g.fillStyle = C.gold; rr(g, -3.3, 2.5, 0.5, 0.1); g.fillStyle = C.neon; rr(g, -1.75, 2.35, 0.7, 0.1); rr(g, -0.2, 2.55, 0.6, 0.1); });
      P.innerShade('#12303a', { alpha: 0.3, blurPx: 10 });
      glowOn(P, (g) => { for (let i = 0; i < 3; i++) rr(g, -3.4 + i * 1.55, 2.0, 1.2, 0.85, 0.06); rr(g, 2.15, 1.9, 1.4, 2.1, 0.08); txt(g, '网 吧', 0, 5.8, 0.86, '#999'); });
    }]; },
  pcDesk: (tint) => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.steelD); rr(g, -1.45, 0, 0.26, 1.35, 0.04); rr(g, 1.19, 0, 0.26, 1.35, 0.04);
    g.fillStyle = ink('#e9dcc4'); rr(g, -1.7, 1.25, 3.4, 0.3, 0.07);
    g.fillStyle = ink(C.ink); rr(g, -0.16, 1.5, 0.32, 0.5, 0.04); rr(g, -0.55, 1.5, 1.1, 0.14, 0.05); rr(g, -1.15, 1.85, 2.3, 1.5, 0.12);
    g.fillStyle = ink(C.screen); rr(g, -1.0, 2.0, 2.0, 1.2, 0.06);
    g.fillStyle = ink(tint, 'print'); rr(g, -0.8, 2.75, 0.9, 0.14); rr(g, -0.8, 2.45, 1.4, 0.14); rr(g, -0.8, 2.15, 0.6, 0.14);
    g.fillStyle = ink(C.ink); rr(g, 1.25, 1.5, 0.3, 0.75, 0.08);
  }, { w: 3.5, h: 3.4, name: 'pcDesk' }), (g) => rr(g, -1.0, 2.0, 2.0, 1.2, 0.06)),
  chair: (stripe) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.steelD); rr(g, -0.09, 0.15, 0.18, 0.9, 0.03); rr(g, -0.62, 0, 1.24, 0.2, 0.08);
    g.fillStyle = ink(C.ink); rr(g, -0.72, 0.95, 1.44, 0.3, 0.1); rr(g, -0.62, 1.1, 1.24, 1.65, 0.32);
    g.fillStyle = ink(stripe); rr(g, -0.14, 1.2, 0.28, 1.45, 0.1);
    g.fillStyle = ink(C.ink); D.ell(g, 0, 2.72, 0.44, 0.3);
  }, { w: 1.6, h: 3.1, name: 'chair' }),
  vending: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c9483a'); rr(g, -0.95, 0, 1.9, 3.5, 0.14);
    g.fillStyle = ink(C.pane); rr(g, -0.72, 1.4, 1.1, 1.8, 0.06);
    g.fillStyle = ink(C.ink); rr(g, -0.72, 0.35, 1.44, 0.5, 0.06); rr(g, 0.5, 1.4, 0.26, 1.8, 0.05);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { g.fillStyle = ink([C.beer, C.gold, C.teal][(i + j) % 3], 'print'); rr(g, -0.62 + i * 0.34, 1.55 + j * 0.56, 0.22, 0.4, 0.06); }
  }, { w: 2.0, h: 3.6, name: 'vending' }), (g) => rr(g, -0.72, 1.4, 1.1, 1.8, 0.06)),
  // KTV room wall: plum panels, a neon sign, the lyric screen
  ktvWall: () => [arch(9.6, 6.2, 1.5), (P) => {
    P.gradient(P2.shade(C.plum, 0.1), P2.shade(C.plum, -0.16), 0.5); P.marks('stripe', { color: C.plumD, alpha: 0.4, size: 0.1 }); P.felt();
    P.layer((g) => rr(g, -4.8, 0, 9.6, 0.6, 0), C.plumD);
    P.layer((g) => rr(g, -3.0, 1.2, 6.0, 3.3, 0.14), C.ink);
    P.layer((g) => rr(g, -2.78, 1.42, 5.56, 2.86, 0.08), '#5a4a86', { depth: 0.5 });
    P.layer((g) => { rr(g, -2.2, 1.85, 3.0, 0.22, 0.08); rr(g, -2.2, 2.3, 4.2, 0.22, 0.08); }, C.cream, { depth: 0.4 });
    P.layer((g) => rr(g, -2.2, 2.3, 2.3, 0.22, 0.08), C.neon, { depth: 0.3, shadow: 0 });
    P.draw((g) => { txt(g, '♪', -1.6, 3.5, 0.8, C.neon); txt(g, '♫', 0.1, 3.6, 0.8, C.gold); txt(g, '♪', 1.7, 3.45, 0.8, C.neon); txt(g, 'K T V', 0, 5.2, 0.8, C.neon); });
    P.layer((g) => { rr(g, -4.3, 2.4, 0.9, 1.9, 0.08); rr(g, 3.4, 2.4, 0.9, 1.9, 0.08); }, C.ink);
    P.layer((g) => { for (const x of [-3.85, 3.85]) { D.ell(g, x, 3.75, 0.27, 0.27); D.ell(g, x, 2.95, 0.33, 0.33); } }, C.steel, { depth: 0.4 });
    P.innerShade('#22122a', { alpha: 0.3, blurPx: 10 });
    glowOn(P, (g) => { rr(g, -2.78, 1.42, 5.56, 2.86, 0.08); txt(g, 'K T V', 0, 5.2, 0.8, '#999'); });
  }],
  sofa: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#8a4f78'); rr(g, -2.6, 0.5, 5.2, 1.7, 0.3);
    g.fillStyle = ink('#a8648f'); rr(g, -2.2, 0.2, 2.15, 0.95, 0.2); rr(g, 0.05, 0.2, 2.15, 0.95, 0.2);
    g.fillStyle = ink('#7a4369'); rr(g, -2.95, 0, 0.75, 1.6, 0.26); rr(g, 2.2, 0, 0.75, 1.6, 0.26);
    g.fillStyle = ink(C.gold, 'print'); for (const x of [-1.9, -1.1, 0.4, 1.2]) D.ell(g, x + 0.3, 1.65, 0.08, 0.08);
  }, { w: 6.0, h: 2.3, name: 'sofa' }),
  lowTable: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -1.2, 0, 0.24, 0.8, 0.04); rr(g, 0.96, 0, 0.24, 0.8, 0.04);
    g.fillStyle = ink('#3f3350'); rr(g, -1.5, 0.7, 3.0, 0.3, 0.08);
    g.fillStyle = ink(C.cream); D.ell(g, -0.6, 1.08, 0.6, 0.14);
    g.fillStyle = ink(C.lantern); D.ell(g, -0.8, 1.3, 0.22, 0.22); g.fillStyle = ink(C.gold); D.ell(g, -0.42, 1.3, 0.22, 0.22);
    g.fillStyle = ink(C.beer); rr(g, 0.4, 1.0, 0.3, 0.85, 0.1); g.fillStyle = ink(C.steel); rr(g, 0.9, 1.0, 0.24, 0.55, 0.1);
    g.fillStyle = ink(C.ink); D.ell(g, 1.02, 1.62, 0.2, 0.2);
  }, { w: 3.2, h: 2.0, name: 'lowTable' }),
  mic: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -0.6, 0, 1.2, 0.22, 0.08); rr(g, -0.09, 0.1, 0.18, 3.2, 0.04);
    g.fillStyle = ink(C.steel); D.ell(g, 0, 3.55, 0.36, 0.42); g.fillStyle = ink(C.steelD, 'print'); rr(g, -0.34, 3.4, 0.68, 0.07);
  }, { w: 1.3, h: 4.1, name: 'mic' }),
  speaker: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -0.75, 0, 1.5, 2.9, 0.14);
    g.fillStyle = ink(C.steelD); D.ell(g, 0, 0.95, 0.52, 0.52); D.ell(g, 0, 2.15, 0.34, 0.34);
    g.fillStyle = ink(C.steel); D.ell(g, 0, 0.95, 0.22, 0.22); D.ell(g, 0, 2.15, 0.14, 0.14);
  }, { w: 1.6, h: 3.0, name: 'speaker' }),
  heart: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c9a26b'); rr(g, -0.09, 0, 0.18, 4.3, 0.04);
    g.fillStyle = ink(C.lantern); D.ell(g, -0.42, 4.75, 0.5, 0.5); D.ell(g, 0.42, 4.75, 0.5, 0.5); D.poly(g, [[-0.88, 4.55], [0.88, 4.55], [0, 3.6]]);
    g.fillStyle = ink('#f08a78', 'print'); D.ell(g, -0.5, 4.9, 0.16, 0.14);
  }, { w: 2.0, h: 5.4, name: 'heart' }),
  streetLamp: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -0.14, 0, 0.28, 6.2, 0.05); rr(g, -0.5, 0, 1.0, 0.3, 0.1); rr(g, -0.14, 5.9, 1.3, 0.24, 0.08);
    g.fillStyle = ink(C.pane); rr(g, 0.6, 5.2, 0.8, 0.75, 0.2);
    g.fillStyle = ink(C.ink); D.poly(g, [[0.45, 5.9], [1.55, 5.9], [1.25, 6.25], [0.75, 6.25]]);
  }, { w: 3.2, h: 6.4, name: 'streetLamp' }), (g) => rr(g, 0.6, 5.2, 0.8, 0.75, 0.2)),
  tree: () => { const h = between(7.2, 8.6), w = h * 0.62, r = P2.rng(Math.floor(rnd() * 9999));
    const blobs = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * PI * 2; return [Math.cos(a) * w * 0.26 * (0.7 + r() * 0.5), h * 0.66 + Math.sin(a) * h * 0.17, w * (0.22 + r() * 0.08)]; });
    const leaves = Array.from({ length: 20 }, () => { const a = r() * PI * 2, k = 0.2 + r() * 0.78; return [Math.cos(a) * w * 0.4 * k, h * 0.66 + Math.sin(a) * h * 0.26 * k, w * 0.15 * (0.8 + r() * 0.4), r() * PI * 2, r()]; });
    const pts = P2.fromDrawing((g) => { rr(g, -w * 0.07, 0, w * 0.14, h * 0.6); D.ell(g, 0, h * 0.66, w * 0.36, h * 0.24); for (const [x, y, rad] of blobs) D.ell(g, x, y, rad, rad); }, { w: w * 1.2, h: h * 1.05, name: 'tree' });
    return [pts, (P) => {
      P.gradient(P2.shade(C.leaf, 0.1), P2.shade(C.leafD, -0.05), 0.5); P.felt();
      P.layer((g) => { P2.fillLimb(g, 0, 0, 0, h * 0.3, 0, h * 0.62, w * 0.14, w * 0.07);
        for (const s of [-1, 1]) P2.fillLimb(g, 0, h * 0.42, s * w * 0.12, h * 0.56, s * w * 0.26, h * 0.72, w * 0.06, w * 0.025); }, C.woodD);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t < 0.55) P2.fillLeaf(g, x, y, l, a, 0.42); }, C.leafL);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.55 && t < 0.85) P2.fillLeaf(g, x, y, l, a, 0.42); }, C.cream);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.85) P2.fillLeaf(g, x, y, l * 0.8, a, 0.5); }, C.gold);
      P.innerShade('#1f3020', { alpha: 0.3, blurPx: 8 });
    }]; },
  planter: () => { const r = P2.rng(Math.floor(rnd() * 9999)); const tufts = Array.from({ length: 7 }, (_, i) => [-1.2 + i * 0.4, 0.95 + r() * 0.25, 0.42 + r() * 0.16]);
    const dots = Array.from({ length: 9 }, () => [-1.2 + r() * 2.4, 1.05 + r() * 0.5, r()]);
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.leafD); for (const [x, y, rad] of tufts) D.ell(g, x, y, rad, rad);
      g.fillStyle = ink(C.leaf); for (const [x, y, rad] of tufts) D.ell(g, x + 0.1, y - 0.05, rad * 0.7, rad * 0.7);
      for (const [x, y, t] of dots) { g.fillStyle = ink(t < 0.5 ? C.cream : C.neon); D.ell(g, x, y, 0.12, 0.12); }
      g.fillStyle = ink(C.wood); rr(g, -1.5, 0, 3.0, 0.95, 0.07);
      g.fillStyle = ink(C.woodD, 'print'); rr(g, -1.5, 0.42, 3.0, 0.07); rr(g, -0.5, 0, 0.07, 0.95); rr(g, 0.5, 0, 0.07, 0.95);
    }, { w: 4.0, h: 2.4, name: 'planter' }); },
  scooter: (body) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); D.ell(g, -1.15, 0.5, 0.5, 0.5); D.ell(g, 1.15, 0.5, 0.5, 0.5);
    g.fillStyle = ink(C.steel, 'print'); D.ell(g, -1.15, 0.5, 0.2, 0.2); D.ell(g, 1.15, 0.5, 0.2, 0.2);
    g.fillStyle = ink(body); D.poly(g, [[-1.5, 0.75], [0.3, 0.6], [0.95, 0.6], [1.35, 1.9], [0.95, 1.95], [0.55, 1.05], [-0.4, 1.25], [-1.55, 1.25]]);
    g.fillStyle = ink(C.ink); rr(g, -1.5, 1.2, 1.35, 0.28, 0.12); rr(g, 0.75, 1.9, 0.85, 0.2, 0.08);
    g.fillStyle = ink(C.pane); D.ell(g, 1.42, 1.62, 0.16, 0.16);
  }, { w: 3.5, h: 2.3, name: 'scooter' }),
  // far shop fronts along the top edge: muted, a few lit panes
  shop: (w, h, col) => [P2.shape.rect(w, h), (P) => { const r = P.r;
    P.gradient(P2.shade(col, 0.06), P2.shade(col, -0.14), 0.5); P.marks('brick', { color: P2.shade(col, -0.3), alpha: 0.35, size: 0.06 }); P.felt();
    const panes = []; for (let j = 0; j < Math.floor(h / 2.4); j++) for (let i = 0; i < Math.floor(w / 2); i++) panes.push([-w / 2 + 0.6 + i * 2, 1.2 + j * 2.4, r() < 0.6]);
    P.layer((g) => { for (const [x, y] of panes) rr(g, x - 0.1, y - 0.1, 1.2, 1.5, 0.06); }, P2.shade(col, -0.4));
    P.layer((g) => { for (const [x, y, lit] of panes) if (lit) rr(g, x, y, 1.0, 1.3, 0.04); }, C.pane, { depth: 0.4 });
    P.layer((g) => rr(g, -w / 2, h - 0.6, w, 0.6, 0), P2.shade(col, -0.3));
    glowOn(P, (g) => { for (const [x, y, lit] of panes) if (lit) rr(g, x, y, 1.0, 1.3, 0.04); });
  }],
};

// ---- the street: far shop fronts, lamps, trees, planters, scooters -------------------------------------------------
SET = 'street';
[[-21, -22, 9, 8.5, '#b9a08c'], [-11.5, -23.5, 8, 10, '#a89aa6'], [-2.5, -22.5, 9, 7.5, '#c2a48a'], [6.5, -24, 8, 9.5, '#9aa6a8'],
 [15.5, -22.5, 9, 8, '#b59a94'], [24.5, -23.5, 8, 9, '#a8a08c']].forEach(([x, z, w, h, col]) => H.glowing(popup(...K.shop(w, h, col), { x, z, yaw: 0, res: 0.7 }).group));
// nothing tall stands between the reader and this page's place
const FOCUS = { bbq: [-4, -5], pc: [8, -8], ktv: [14.5, 3] }[PLACE], clear = ([x, z]) => !(z > FOCUS[1] && Math.abs(x - FOCUS[0]) < 13);
for (const [x, z] of [[-17.5, 2.2], [4.9, -1.6], [21.4, -7.4], [-19.5, -16], [1.2, 8.8]].filter(clear)) {
  H.glowing(popup(...K.streetLamp(), { x, z, cross: true, sway: 0.2 }).group); H.lamp(x + 1, 5.4, z, 1.1); }
for (const [x, z, s] of [[-19.6, -11.2, 1], [-14.4, 6.4, 1.05], [18.2, -15.6, 0.95], [-21.5, 6.5, 1.1], [21.6, -1.6, 1], [-6.5, 10.5, 1.15], [9.8, -17, 0.9], [22.5, 7.5, 1.1]].filter(clear))
  popup(...K.tree(), { x, z, cross: true, sway: 0.5, scale: s });
for (const [x, z] of [[-13.6, 3.4], [0.4, 0.6], [5.6, 8.9], [17.4, -9.6], [-2.4, 7.6], [-18.5, -4.2], [14.5, 10.4], [1.6, -17.2]]) popup(...K.planter(), { x, z });
popup(...K.scooter('#d9a03a'), { x: -3.6, z: 1.6 }); popup(...K.scooter(C.teal), { x: 1.4, z: -2.6 }); popup(...K.scooter('#c9483a'), { x: 17.6, z: -5.6 });

// ---- one place on this page: 串店, 网吧 or KTV. The street is on all three ------------------------------------------------
K.miniHeart = (col) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(col); D.ell(g, -0.26, 0.62, 0.33, 0.33); D.ell(g, 0.26, 0.62, 0.33, 0.33); D.poly(g, [[-0.57, 0.52], [0.57, 0.52], [0, -0.02]]);
  g.fillStyle = ink('#f9c9bc', 'print'); D.ell(g, -0.3, 0.72, 0.1, 0.08);
}, { w: 1.3, h: 1.0, name: 'miniHeart' });
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 11, wind: [0.6, 0.2] });
const mid = (a, b, y = 2.3) => () => { const p = a.pos(), q = b.pos(); return [(p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2]; };
const filmRef = {};
let WIDE, SHOTS;
// a scooter passes on the street
{ const z = { bbq: 5.6, pc: -1.0, ktv: 10.2 }[PLACE]; const h = popup(...K.scooter('#7fa0b8'), { x: 0, z, yaw: 0 });
  runner(H, h, { from: [-34, z], to: [34, z], dur: 8, every: 14, delay: 5, rock: 0.01, bob: 0.03 }); }

if (PLACE === 'bbq') {
  SET = 'bbq';
  const c1 = room(W1 / 2, 0), c2 = room(0, W2 / 2);
  H.glowing(popup(...K.wallA(), { x: c1[0], z: c1[1], yaw: Y1 }).group);
  H.glowing(popup(...K.wallB(), { x: c2[0], z: c2[1], yaw: Y2 }).group);
  const at = (a, b, kind, o = {}) => { const [x, z] = room(a, b); return popup(...kind, { x, z, ...o }); };
  H.glowing(at(1.8, 4.2, K.grill()).group);
  at(1.0, 8.2, K.crates()); at(13.0, 1.2, K.plant()); at(8.6, 1.4, K.plant(C.leafD), { scale: 0.85 });
  at(11.2, 2.6, K.table(), { scale: 0.9 }); at(13.0, 3.6, K.stool()); at(9.6, 3.9, K.stool());
  at(5.6, 6.3, K.table());                                     // the date table
  // the two walk in from the street, one from each side, to the table
  const G = room(2.7, 6.1), Cq = room(8.5, 6.6);
  const g = person('george34', G[0], G[1]), c = person('cookie34', Cq[0], Cq[1], { flip: true });
  const wg = walker(H, g, { path: [[6.5, -1.5], [2.5, -4.5], G], faces: 1, once: true, delay: 1.0, endFace: 1 });
  const wc = walker(H, c, { path: [[-13, 1.0], [-9.5, -1.5], Cq], faces: -1, once: true, delay: 1.6, endFace: -1 });
  at(6.6, 8.3, K.stool()); at(4.2, 8.5, K.stool());
  for (const [a, b] of [[14.4, 4.5], [14.2, 10.2], [-0.6, 10.3]]) { const [x, z] = room(a, b);
    H.glowing(popup(...K.lantern(), { x, z, cross: true, sway: 0.3 }).group); H.lamp(x, 3.6, z, 0.9, 8); }
  at(10.4, 11.4, K.sign());
  { const [x, z] = room(1.8, 4.2); H.lamp(x, 2.2, z + 0.6, 0.7, 6);
    life.puffs({ at: [[x - 0.6, 2.3, z + 0.2], [x + 0.6, 2.3, z + 0.2]], perEmitter: 4, life: 3.6, rise: 0.5, size: [0.2, 0.42], colors: ['#efe6d6', '#e2d6c6'], night: 1 }); }
  WIDE = { t: [-4, 1.5, -6], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [-4, 2.5, -6.5], az: 3, pitch: 33, dist: 52, band: 0.42, blur: 10 },              // the whole shop
    { dur: 8, t: mid(wg, wc, 2.3), az: -6, pitch: 19, dist: 28, band: 0.3, blur: 12 },             // close: the two come to the table
    { dur: 7, t: [-3, 3.5, -10], az: 8, pitch: 23, dist: 40, band: 0.36, blur: 11 },               // the grill and the sign
    { dur: 7, t: mid(wg, wc, 2.1), az: 5, pitch: 26, dist: 33, band: 0.32, blur: 12 },             // back to the table
    { dur: 8, t: [-3, 2, -4], az: -9, pitch: 39, dist: 58, band: 0.46, blur: 9 },                  // crane up: the street
  ];
}

if (PLACE === 'pc') {
  SET = 'pc';
  H.glowing(popup(...K.pcFront(), { x: 8.0, z: -13.2, yaw: -0.14 }).group);
  const d1 = popup(...K.pcDesk(C.neon), { x: 5.9, z: -9.4 }), d2 = popup(...K.pcDesk(C.gold), { x: 10.0, z: -9.6 });
  H.glowing(d1.group); H.glowing(d2.group);
  blinker(H, d1.group, { period: 1.3, lo: 0.55, hi: 1.4 }); blinker(H, d2.group, { period: 1.9, lo: 0.55, hi: 1.4 });      // the screens flicker
  popup(...K.chair(C.lantern), { x: 6.0, z: -7.7 }); popup(...K.chair(C.teal), { x: 10.1, z: -7.9 });
  H.glowing(popup(...K.vending(), { x: 13.8, z: -11.8 }).group); H.lamp(13.8, 2.6, -11.0, 0.6, 6);
  H.lamp(8.0, 3, -8.6, 0.8, 7);
  // the two walk in, one from each side, and stop at their seats
  const g = person('george34', 3.4, -7.4), c = person('cookie34', 12.6, -7.6, { flip: true });
  const wg = walker(H, g, { path: [[-3.5, -2.6], [1.5, -5.6], [3.4, -7.4]], faces: 1, once: true, delay: 1.0, endFace: 1 });
  const wc = walker(H, c, { path: [[17.5, -3.4], [14.2, -5.8], [12.6, -7.6]], faces: -1, once: true, delay: 1.6, endFace: -1 });
  WIDE = { t: [8, 1.5, -8], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [8, 2.5, -9], az: -3, pitch: 33, dist: 50, band: 0.42, blur: 10 },                // the whole cafe
    { dur: 8, t: mid(wg, wc, 2.3), az: 6, pitch: 20, dist: 30, band: 0.34, blur: 11 },             // close: the two and the screens
    { dur: 7, t: [8, 3, -11.5], az: -8, pitch: 22, dist: 36, band: 0.36, blur: 11 },               // the sign
    { dur: 7, t: mid(wg, wc, 2.1), az: -4, pitch: 27, dist: 34, band: 0.34, blur: 11 },            // back to the two
    { dur: 8, t: [7, 2, -7], az: 9, pitch: 39, dist: 56, band: 0.46, blur: 9 },                    // crane up: the street
  ];
}

if (PLACE === 'ktv') {
  SET = 'ktv';
  { const h = popup(...K.ktvWall(), { x: 14.6, z: -0.8, yaw: -0.1 }); H.glowing(h.group); blinker(H, h.group, { period: 1.1, lo: 0.5, hi: 1.35 }); }   // the room's lights pulse
  popup(...K.speaker(), { x: 9.7, z: 0.4 }); popup(...K.speaker(), { x: 19.4, z: 0.1 });
  // the kiss: they walk to each other, she on the left; then the hearts
  const c = person('cookieSide', 13.75, 2.8, { flip: true }), g = person('georgeSide', 15.25, 2.85);
  const wc = walker(H, c, { path: [[9.4, 5.4], [11.8, 3.5], [13.75, 2.8]], faces: 1, once: true, delay: 2.0, speed: 1.6, endFace: 1 });
  const wg = walker(H, g, { path: [[19.8, 4.8], [17.6, 3.3], [15.25, 2.85]], faces: -1, once: true, delay: 2.8, speed: 1.5, endFace: -1 });
  popup(...K.sofa(), { x: 18.2, z: 2.6 });
  popup(...K.lowTable(), { x: 17.6, z: 4.9 }); popup(...K.mic(), { x: 10.4, z: 4.0, cross: true });
  H.lamp(14.5, 3.4, 1.6, 0.9, 8);
  const heart = H.popup(...K.heart(), { x: 14.5, z: 2.4, order: 99 });
  const minis = [C.lantern, '#f08a78', C.neon, '#f6b0a0', C.lantern].map((col, i) => H.popup(...K.miniHeart(col), { x: 14.5, z: 2.6, yaw: 0, order: 100 + i }));
  let met = false;
  const together = () => !!filmRef.film?.opened && wc.resting && wg.resting && Math.abs(wc.pos()[0] - wg.pos()[0]) < 1.7;
  poppers(H, minis, { at: [14.5, 2.8], y: 4.6, rise: 2.6, every: 0.8, spread: 1.0, active: together });
  H.onStep(() => { const now = together(); if (now !== met) { met = now; H.fold(heart, now, 0); for (const h of minis) H.fold(h, true, 0); } });
  WIDE = { t: [14, 1.5, 2], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [14.5, 2.5, 2.5], az: 3, pitch: 33, dist: 50, band: 0.42, blur: 10 },             // the whole room
    { dur: 9, t: mid(wc, wg, 2.5), az: -5, pitch: 17, dist: 27, band: 0.28, blur: 13 },            // close: the two as they meet
    { dur: 7, t: [14.6, 3.6, 0], az: 8, pitch: 21, dist: 36, band: 0.36, blur: 11 },               // the screen wall
    { dur: 8, t: mid(wc, wg, 2.8), az: 4, pitch: 22, dist: 24, band: 0.26, blur: 13 },             // closer: the hearts
    { dur: 8, t: [14, 2, 3], az: -8, pitch: 38, dist: 56, band: 0.46, blur: 9 },                   // crane up: the street
  ];
}
life.fallers({ count: 8, cut: 'leaf', colors: [C.leafL, C.cream, C.gold], size: [0.14, 0.2], land: 9 });
life.reset(H.target);
H.onStep((t, dt) => { life.update(dt, H.target); });
H.onRestart(() => life.reset(H.target));

// ---- the page plays: the cards rise as the camera dives; a click folds and raises them again ---------------------------------
const ORDER = [['street', 0, 1.2], [PLACE, 0.8, 1.2]];   // set, start (s), spread (s)
function openAll() {
  for (const [set, t0, spread] of ORDER) { const hs = SETS[set].slice().sort((a, b) => a.order - b.order);
    hs.forEach((h, i) => H.fold(h, true, t0 + (i / Math.max(1, hs.length - 1)) * spread)); } }
function closeAll() {
  ORDER.forEach(([set, , spread], n) => { const hs = SETS[set].slice().sort((a, b) => b.order - a.order);
    hs.forEach((h, i) => H.fold(h, false, (ORDER.length - 1 - n) * 0.3 + (i / Math.max(1, hs.length - 1)) * spread * 0.6)); }); }
H.cue(0, () => { for (const h of H.hinges) H.fold(h, false, 0); });   // a restart leaves no card half way
const film = filmRef.film = createFilm(H, { wide: WIDE, shots: SHOTS, open: openAll, close: closeAll });
window.__sets = () => Object.fromEntries(Object.entries(SETS).filter(([, hs]) => hs.length).map(([k, hs]) => [k, +(hs.reduce((t, h) => t + h.p, 0) / hs.length).toFixed(2)]));
window.__film = () => film.state;
H.start();
mountShell({ close: () => film.leave() });
let press = null;
H.renderer.domElement.addEventListener('pointerdown', (e) => { press = [e.clientX, e.clientY]; });
addEventListener('pointerup', (e) => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) < 6) film.toggle(); press = null; });
