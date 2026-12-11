// 《2026 的我们》 scene 2: Lake Geneva. A jet ski on the lake by day, 寿喜烧 and a film in the cabin by evening.
// Origin: Claude, built on the papercraft kit (harness.js as it is). All pieces here are written for this scene.
// The two people are George's own figure art (figures.js), placed as cutouts with imageCard.
//
// PAPER SPEC
// BRIEF    a weekend at a lake: the two of them on one jet ski, then a rented cabin, a 寿喜烧 pot and a film. Mood: open, bright, then warm and close.
// SUBJECT  the lake fills the left and the top; the cabin room stands open on the right. First look: the jet ski.
// STOCK    cardstock, quiet fibre (kit default); kraft backs.
// PALETTE  ground #d3d2ae (pale sage lawn) / sand #ecdcb8; water #8fbcc0 / deep #6a9fa8; lead family: cabin woods #a8683f #7c4a2c #c98f5a
//          and pine greens #4f7a5c #3c6150 #9fb56a; accents: coral #e0563f (jet ski, buoys), gold #e9b54a, cream #f3e6cc; ink #3a2a20.
// LIGHT    the kit's golden hour for the lake; it blends to the kit's dusk as the cabin rises (lit panes, a lamp, the fire).
// LENS     fov 26, pitch 47, dist 52 (the same lens as scene 1, so the people are the same size on every page).
// FORMAT   16:9 laptop first (her device).
// GROUND   lawn with washes; a torn sand strip along the shore; the lake printed with ripples; a plank dock; one pale path to the cabin; plank floor and a rug.
// LAYOUT   lake left and top, far shore along the top edge; dock in the middle; cabin room (two walls meeting in a corner) right; pines, bushes, rocks, reeds between.
// MOTION   one map: the shore and the lake rise with the dive; the two ride, come in to the dock and walk to the cabin, which rises as they come.
// LIFE     a flock crossing, a few leaves, steam over the pot, two ducks, cloud shadows.
// TYPES    card, cross (pines, trees, posts), drawn pieces for vehicles, furniture and props.
// SOUND    the kit's flaps only.
// BANNED   the tells of look.md 12; no people drawn by Claude; no place name beyond "Lake Geneva" (the state is not confirmed).
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { imageCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { FIG } from './figures.js';
import { mountShell, PAGE } from './shell.js';
import { createFilm, walker, runner, drifter, poppers, blinker } from './film.js';


const C = {
  ground: '#d3d2ae', w1: '#c3c897', w2: '#d9d0a4', w3: '#b9c49a', sand: '#ecdcb8', path: '#efe4c8',
  water: '#8fbcc0', deep: '#6a9fa8', foam: '#f6f0de',
  wood: '#a8683f', woodD: '#7c4a2c', woodL: '#c98f5a', plank: '#d6b385',
  pine: '#4f7a5c', pineD: '#3c6150', leaf: '#7f9a58', leafL: '#9fb56a', leafG: '#d8b94e',
  coral: '#e0563f', coralD: '#b23f30', gold: '#e9b54a', cream: '#f3e6cc', ink: '#3a2a20',
  rock: '#a9a59a', rockD: '#85827a', steel: '#8f9aa0', steelD: '#5f6a70', pane: '#ffd27a', navy: '#35456e', ember: '#e2733a',
  rug: '#b5564a', teal: '#3f8c8a',
};
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
const D = P2.draw2, PI = Math.PI;
const rnd = P2.rng(627);
const between = (a, b) => a + rnd() * (b - a);

const H = createHarness({ ground: C.ground, mood: 'golden', autoOpen: false, roam: true, crossTurn: 40,
  lens: { focusBand: 0.4, ramp: 0.5, maxBlur: 11 },
  view: { pitch: 47, dist: 52, target: [1.6, 1.5, -4.2] }, bounds: { x0: -52, x1: 52, z0: -50, z1: 30 } });
const SETS = { shore: [], lake: [], cabin: [], dinner: [] };
let SET = 'shore';
const popup = (pts, paint, o = {}) => { const h = H.popup(pts, paint, o); SETS[SET].push(h); return h; };

// ---- helpers -----------------------------------------------------------------------------------------------------
function txt(g, s, x, y, size, color, weight = 700) {      // text in a y-up print: flip it back
  g.save(); g.translate(x, y); g.scale(size / 100, -size / 100);
  g.font = `${weight} 100px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, 0, 0); g.restore();
}
const arch = (w, h, r, n = 8) => { const p = [[-w / 2, 0], [w / 2, 0]];
  for (let i = 0; i <= n; i++) { const a = (i / n) * PI / 2; p.push([w / 2 - r + Math.cos(a) * r, h - r + Math.sin(a) * r]); }
  for (let i = 0; i <= n; i++) { const a = PI / 2 + (i / n) * PI / 2; p.push([-w / 2 + r + Math.cos(a) * r, h - r + Math.sin(a) * r]); }
  return p; };
const rr = (g, x, y, w, h, r = 0.08) => D.rect(g, x, y, w, h, r);
const GLOW = '#6a6a6a';
const glowOn = (P, fn, k = GLOW) => P.glow((g) => { g.fillStyle = k; fn(g); });
const withGlow = ([pts, paint], glow) => [pts, (P) => { paint(P); glowOn(P, glow); }];
const person = (key, x, z, { flip = false, height = 4.4 } = {}) =>
  popup(null, null, { node: imageCard(FIG[key], { height, paper: H.paper, flipX: flip, back: 'mirror' }), x, z, height });

// ---- the printed ground: lawn, sand, the lake, the dock, the cabin floor ---------------------------------------------
const SHORE = P2.pathLine([[2, -29], [3, -24], [0, -16], [-3, -10], [-7, -5], [-13, -1], [-22, 2], [-34, 3], [-56, 5]]).pts;
const LAKE = [[-56, -29], ...SHORE];
// the cabin room: two walls meet at CORNER. wall 1 runs back-left (yaw 28), wall 2 runs right toward the camera (yaw -52).
const CORNER = [13, -14], Y1 = 28 * PI / 180, Y2 = -52 * PI / 180, W1 = 12, W2 = 9;
const dir1 = [-Math.cos(Y1), Math.sin(Y1)], dir2 = [Math.cos(Y2), -Math.sin(Y2)];
const room = (a, b) => [CORNER[0] + dir1[0] * a + dir2[0] * b, CORNER[1] + dir1[1] * a + dir2[1] * b];
// the dock: from the sand out over the water
const DOCK0 = [-3.4, -7.4], DOCKD = [-0.78, -0.62], DOCKL = 8.5, DOCKW = 1.15;
const dock = (t, s) => [DOCK0[0] + DOCKD[0] * t - DOCKD[1] * s, DOCK0[1] + DOCKD[1] * t + DOCKD[0] * s];   // t along, s across
const PATH = P2.pathLine([[-2.6, -6.6], [0.5, -3.2], [4.5, -2.0], [8.2, -3.4], [9.4, -5.4]]).pts;
const JET = [-11.5, -8.2];
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, bandOf, line, drifts, water }) => {
  washes([C.w1, C.w2, C.w1, C.w3, C.w2]);
  torn(bandOf(SHORE, 2.6), C.sand);
  water(LAKE, { colors: [C.water, C.deep], rim: null, flow: 0.25, markColor: 'rgba(246,240,222,0.75)', foam: 'rgba(246,240,222,0.8)' });
  // the jet ski's wake: two pale spreading lines behind it and a churned patch
  g.lineCap = 'round';
  if (0) {      // the wake is not printed: the jet ski moves now
  for (const s of [-1, 1]) { g.strokeStyle = P2.rgba(C.foam, 0.8); g.lineWidth = 0.22 * ppu; g.beginPath();
    g.moveTo(X(JET[0] + 2.4), Z(JET[1] + 0.2)); g.quadraticCurveTo(X(JET[0] + 6), Z(JET[1] + s * 0.9 - 0.4), X(JET[0] + 10.5), Z(JET[1] + s * 2.4 - 1.6)); g.stroke(); }
  for (let k = 0; k < 46; k++) { const t = r(), x = JET[0] + 2.2 + t * 8, z = JET[1] - t * 1.4 + (r() - 0.5) * (0.6 + t * 3.2);
    g.fillStyle = P2.rgba(C.foam, 0.75 - t * 0.4); g.beginPath(); g.ellipse(X(x), Z(z), (0.16 + r() * 0.2) * ppu, (0.1 + r() * 0.1) * ppu, 0, 0, 7); g.fill(); }
  }
  // the dock: planks over the water, a darker edge on the shade side
  const dq = [dock(-1.2, -DOCKW), dock(DOCKL, -DOCKW), dock(DOCKL, DOCKW), dock(-1.2, DOCKW)];
  g.fillStyle = P2.rgba('#2c4a55', 0.28); g.beginPath(); dq.forEach(([x, z], i) => (i ? g.lineTo(X(x + 0.35), Z(z + 0.4)) : g.moveTo(X(x + 0.35), Z(z + 0.4)))); g.closePath(); g.fill();
  g.fillStyle = C.plank; g.beginPath(); dq.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.fill();
  g.strokeStyle = P2.rgba(C.woodD, 0.55); g.lineWidth = 0.08 * ppu; g.stroke();
  for (let t = -0.7; t < DOCKL; t += 0.62) { const a = dock(t, -DOCKW), b = dock(t, DOCKW); g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); }
  // the path from the dock to the cabin door
  torn(bandOf(PATH, 1.15), C.path); line(PATH, 0.45, P2.rgba('#fbf3df', 0.5));
  {
  // cabin floor: warm planks, and the rug under the low table
  const floor = [room(W1 + 0.5, -0.4), room(-0.4, -0.4), room(-0.4, W2 + 0.4), room(W1 + 0.5, W2 + 0.4)];
  torn(floor, '#d9b386');
  g.save(); g.beginPath(); floor.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.clip();
  for (let b = 0; b < W2 + 1; b += 0.9) { const p0 = room(-1, b), p1 = room(W1 + 1, b);
    g.strokeStyle = P2.rgba(C.woodD, 0.36); g.lineWidth = 0.09 * ppu; g.beginPath(); g.moveTo(X(p0[0]), Z(p0[1])); g.lineTo(X(p1[0]), Z(p1[1])); g.stroke();
    for (let k = 0; k < 4; k++) { const a = r() * W1, q0 = room(a, b), q1 = room(a, b + 0.9); g.beginPath(); g.moveTo(X(q0[0]), Z(q0[1])); g.lineTo(X(q1[0]), Z(q1[1])); g.stroke(); } }
  g.restore();
  const [mx, mz] = room(6.0, 6.2);
  torn([[mx - 4.4, mz - 1.7], [mx + 4.4, mz - 2.0], [mx + 4.7, mz + 1.9], [mx - 4.2, mz + 2.1]], C.rug, 'rgba(250,235,210,0.8)');
  g.strokeStyle = P2.rgba(C.cream, 0.75); g.lineWidth = 0.11 * ppu;
  for (const k of [-1.25, 1.35]) { g.beginPath(); g.moveTo(X(mx - 3.9), Z(mz + k)); g.lineTo(X(mx + 4.1), Z(mz + k - 0.2)); g.stroke(); }
  for (let k = -3; k <= 3; k++) { g.fillStyle = P2.rgba(C.gold, 0.8); g.beginPath(); g.ellipse(X(mx + k * 1.15), Z(mz + 0.05), 0.2 * ppu, 0.2 * ppu, 0, 0, 7); g.fill(); }
  }
  // a beach towel by the dock
  torn([[-8.6, 0.6], [-5.4, 0.2], [-5.1, 2.0], [-8.3, 2.4]], '#f0c9a0', 'rgba(255,248,230,0.8)');
  g.strokeStyle = P2.rgba(C.coral, 0.75); g.lineWidth = 0.22 * ppu; for (const k of [0.45, 1.0, 1.55]) { g.beginPath(); g.moveTo(X(-8.5), Z(0.6 + k)); g.lineTo(X(-5.25), Z(0.2 + k)); g.stroke(); }
  drifts((x, y) => { g.fillStyle = P2.rgba(r() < 0.6 ? '#a9b382' : '#efe6c4', 0.6); g.beginPath(); g.ellipse(x, y, 1.6 + r() * 1.4, 1.1 + r(), r() * 3, 0, 7); g.fill(); }, { n: 5000 });
});

// ---- the pieces: each kind returns [outline, print] ------------------------------------------------------------------
const K = {
  pine: () => { const h = between(7.4, 9.6), w = h * 0.5, n = 4;
    const tiers = Array.from({ length: n }, (_, i) => { const y0 = h * (0.16 + i * 0.19), tw = w * (1 - i * 0.2), th = h * 0.34; return [[-tw / 2, y0], [tw / 2, y0], [0, Math.min(h, y0 + th)]]; });
    const pts = P2.fromDrawing((g) => { rr(g, -w * 0.07, 0, w * 0.14, h * 0.3, 0); for (const t of tiers) D.poly(g, t); }, { w: w * 1.15, h: h * 1.04, name: 'pine' });
    return [pts, (P) => {
      P.gradient(P2.shade(C.pine, 0.08), P2.shade(C.pineD, -0.08), 0.5); P.felt();
      P.layer((g) => rr(g, -w * 0.07, 0, w * 0.14, h * 0.22, 0), C.woodD);
      tiers.forEach((t, i) => P.layer((g) => D.poly(g, t), i % 2 ? C.pine : C.pineD));
      P.layer((g) => { for (const [a, b, c] of tiers) { const y = a[1] + 0.12; for (let k = 0; k < 3; k++) { const x = a[0] + (b[0] - a[0]) * (0.25 + k * 0.25); P2.fillLeaf(g, x, y + 0.5, 0.9, PI / 2 + (k - 1) * 0.25, 0.4); } } }, C.leafL);
      P.layer((g) => { for (const [a, b] of tiers) D.ell(g, (a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.3, a[1] + 0.3, 0.16, 0.16); }, C.cream, { depth: 0.3 });
      P.innerShade('#1c3024', { alpha: 0.3, blurPx: 8 });
    }]; },
  tree: () => { const h = between(6.6, 8.0), w = h * 0.66, r = P2.rng(Math.floor(rnd() * 9999));
    const blobs = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * PI * 2; return [Math.cos(a) * w * 0.26 * (0.7 + r() * 0.5), h * 0.66 + Math.sin(a) * h * 0.17, w * (0.22 + r() * 0.08)]; });
    const leaves = Array.from({ length: 20 }, () => { const a = r() * PI * 2, k = 0.2 + r() * 0.78; return [Math.cos(a) * w * 0.4 * k, h * 0.66 + Math.sin(a) * h * 0.26 * k, w * 0.15 * (0.8 + r() * 0.4), r() * PI * 2, r()]; });
    const pts = P2.fromDrawing((g) => { rr(g, -w * 0.07, 0, w * 0.14, h * 0.6); D.ell(g, 0, h * 0.66, w * 0.36, h * 0.24); for (const [x, y, rad] of blobs) D.ell(g, x, y, rad, rad); }, { w: w * 1.2, h: h * 1.05, name: 'tree' });
    return [pts, (P) => {
      P.gradient(P2.shade(C.leaf, 0.1), P2.shade(C.leaf, -0.14), 0.5); P.felt();
      P.layer((g) => { P2.fillLimb(g, 0, 0, 0, h * 0.3, 0, h * 0.62, w * 0.14, w * 0.07);
        for (const s of [-1, 1]) P2.fillLimb(g, 0, h * 0.42, s * w * 0.12, h * 0.56, s * w * 0.26, h * 0.72, w * 0.06, w * 0.025); }, '#e9e0cc');   // a birch: pale limbs
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t < 0.5) P2.fillLeaf(g, x, y, l, a, 0.42); }, C.leafL);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.5 && t < 0.8) P2.fillLeaf(g, x, y, l, a, 0.42); }, C.leafG);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.8) P2.fillLeaf(g, x, y, l * 0.8, a, 0.5); }, C.cream);
      P.innerShade('#26351c', { alpha: 0.28, blurPx: 8 });
    }]; },
  bush: () => { const r = P2.rng(Math.floor(rnd() * 9999)); const tufts = Array.from({ length: 6 }, (_, i) => [-1.1 + i * 0.44, 0.7 + r() * 0.35, 0.5 + r() * 0.2]);
    const dots = Array.from({ length: 8 }, () => [-1.1 + r() * 2.2, 0.6 + r() * 0.7, r()]);
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.pineD); rr(g, -1.4, 0, 2.8, 0.6, 0.2); for (const [x, y, rad] of tufts) D.ell(g, x, y, rad, rad);
      g.fillStyle = ink(C.leaf); for (const [x, y, rad] of tufts) D.ell(g, x + 0.1, y - 0.08, rad * 0.68, rad * 0.68);
      for (const [x, y, t] of dots) { g.fillStyle = ink(t < 0.5 ? C.cream : C.gold); D.ell(g, x, y, 0.12, 0.12); }
    }, { w: 3.4, h: 1.9, name: 'bush' }); },
  rock: () => { const s = between(0.8, 1.25); return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.rockD); D.poly(g, [[-1.3 * s, 0], [1.4 * s, 0], [1.1 * s, 0.8 * s], [0.3 * s, 1.25 * s], [-0.8 * s, 1.0 * s]]);
      g.fillStyle = ink(C.rock); D.poly(g, [[-1.0 * s, 0.1], [0.2 * s, 0.1], [0.3 * s, 1.1 * s], [-0.7 * s, 0.9 * s]]);
      g.fillStyle = ink(C.leaf); D.ell(g, 0.7 * s, 0.22, 0.42 * s, 0.22);
    }, { w: 3.2, h: 1.8, name: 'rock' }); },
  reeds: () => { const r = P2.rng(Math.floor(rnd() * 9999)); const L = Array.from({ length: 7 }, (_, i) => [-0.75 + i * 0.25 + (r() - 0.5) * 0.12, 1.5 + r() * 1.1, PI / 2 + (i - 3) * 0.09]);
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.leaf); rr(g, -1.0, 0, 2.0, 0.45, 0.18);
      L.forEach(([x, l, a], i) => { g.fillStyle = ink(i % 2 ? C.leafL : C.leaf); P2.fillLeaf(g, x, 0.3, l, a, 0.2); });
      g.fillStyle = ink(C.woodD); for (const i of [1, 3, 5]) { const [x, l] = L[i]; rr(g, x - 0.13, 0.3 + l - 0.25, 0.26, 0.7, 0.12); }
    }, { w: 2.4, h: 3.7, name: 'reeds' }); },
  farShore: (w, h, col) => [arch(w, h, Math.min(h * 0.8, w * 0.3)), (P) => {
    P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.12), 0.5); P.marks('dab', { color: P2.shade(col, -0.25), alpha: 0.45, size: 0.09 }); P.felt();
    P.layer((g) => { for (let i = 0; i < Math.floor(w / 2.2); i++) D.poly(g, [[-w / 2 + 1 + i * 2.2, 0.2], [-w / 2 + 2.4 + i * 2.2, 0.2], [-w / 2 + 1.7 + i * 2.2, 1.9 + (i % 3) * 0.5]]); }, P2.shade(col, -0.22));
    P.layer((g) => rr(g, -w / 2, 0, w, 0.35, 0), C.sand);
  }],
  jetski: (body) => P2.drawnPiece((g, ink) => {          // heading left
    g.fillStyle = ink(C.foam); D.ell(g, 2.7, 0.42, 0.62, 0.4); D.ell(g, 3.25, 0.75, 0.42, 0.36); D.ell(g, 3.5, 0.3, 0.4, 0.26); D.ell(g, -2.55, 0.3, 0.5, 0.26);
    rr(g, -2.9, 0, 6.5, 0.3, 0.12);
    g.fillStyle = ink(body); D.poly(g, [[-2.7, 0.95], [-1.7, 0.22], [2.2, 0.22], [2.5, 1.0], [1.2, 1.2], [-0.5, 1.4], [-2.0, 1.3]]);
    g.fillStyle = ink(C.cream); D.poly(g, [[-2.45, 0.8], [-1.75, 0.3], [2.2, 0.3], [2.3, 0.62], [-1.5, 0.62]]);
    g.fillStyle = ink(C.ink); rr(g, -0.1, 1.15, 2.2, 0.36, 0.14); D.poly(g, [[-1.5, 1.3], [-1.05, 1.3], [-0.85, 2.0], [-1.2, 2.0]]); rr(g, -1.5, 1.92, 0.85, 0.2, 0.08);
    g.fillStyle = ink(C.gold, 'print'); rr(g, -1.2, 0.74, 2.6, 0.12);
  }, { w: 7.2, h: 2.3, name: 'jetski' }),
  buoy: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.foam); rr(g, -0.6, 0, 1.2, 0.22, 0.1);
    g.fillStyle = ink(C.coral); D.ell(g, 0, 0.62, 0.5, 0.5); g.fillStyle = ink(C.cream); rr(g, -0.5, 0.52, 1.0, 0.2, 0.02);
    g.fillStyle = ink(C.ink); rr(g, -0.07, 1.05, 0.14, 0.5, 0.03); g.fillStyle = ink(C.gold); D.ell(g, 0, 1.62, 0.15, 0.15);
  }, { w: 1.4, h: 1.9, name: 'buoy' }),
  sailboat: (sail) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.foam); rr(g, -1.9, 0, 3.8, 0.22, 0.1);
    g.fillStyle = ink(C.woodD); D.poly(g, [[-1.8, 0.75], [1.8, 0.75], [1.3, 0.15], [-1.3, 0.15]]); rr(g, -0.08, 0.7, 0.16, 3.9, 0.03);
    g.fillStyle = ink(C.cream); D.poly(g, [[0.12, 0.95], [0.12, 4.5], [1.7, 0.95]]);
    g.fillStyle = ink(sail); D.poly(g, [[-0.12, 0.95], [-0.12, 3.9], [-1.4, 0.95]]);
    g.fillStyle = ink(C.cream, 'print'); rr(g, -1.5, 0.48, 3.0, 0.1);
  }, { w: 4.0, h: 4.8, name: 'sailboat' }),
  duck: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#f1e9d6'); D.ell(g, 0, 0.36, 0.6, 0.32); D.ell(g, -0.42, 0.78, 0.26, 0.26); D.poly(g, [[0.35, 0.4], [0.85, 0.75], [0.5, 0.2]]);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.62, 0.82], [-0.95, 0.72], [-0.62, 0.66]]);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.46, 0.84, 0.05, 0.05);
  }, { w: 2.0, h: 1.2, name: 'duck' }),
  post: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -0.2, 0, 0.4, 1.7, 0.06); g.fillStyle = ink(C.cream); rr(g, -0.24, 1.25, 0.48, 0.2, 0.04); g.fillStyle = ink(C.wood); rr(g, -0.26, 1.6, 0.52, 0.22, 0.08);
  }, { w: 0.7, h: 1.9, name: 'post' }),
  kayak: (body) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(body); D.poly(g, [[-2.6, 0.55], [-1.6, 0.05], [1.6, 0.05], [2.6, 0.55], [1.5, 0.8], [-1.5, 0.8]]);
    g.fillStyle = ink(C.ink); D.ell(g, 0, 0.72, 0.7, 0.2); g.fillStyle = ink(C.cream, 'print'); rr(g, -2.0, 0.36, 4.0, 0.1);
    g.fillStyle = ink(C.woodL); D.poly(g, [[-1.9, 0.9], [-1.7, 0.8], [1.9, 1.5], [1.7, 1.6]]); g.fillStyle = ink(C.cream); D.ell(g, 2.0, 1.6, 0.36, 0.2); D.ell(g, -2.0, 0.82, 0.36, 0.2);
  }, { w: 5.4, h: 1.9, name: 'kayak' }),
  lounge: (col) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -0.95, 0, 0.2, 0.85, 0.04); rr(g, 0.6, 0, 0.2, 0.85, 0.04);
    g.fillStyle = ink(col); D.poly(g, [[-1.2, 0.7], [0.9, 0.7], [0.9, 0.98], [-1.2, 0.98]]); D.poly(g, [[0.55, 0.9], [0.95, 0.9], [1.45, 2.6], [1.05, 2.6]]);
    g.fillStyle = ink(C.cream, 'print'); for (let i = 0; i < 3; i++) rr(g, 0.78 + i * 0.16, 1.2 + i * 0.5, 0.42, 0.1);
    g.fillStyle = ink(C.wood); rr(g, -0.2, 0.98, 1.0, 0.5, 0.06);
  }, { w: 3.0, h: 2.7, name: 'lounge' }),
  firepit: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.rockD); for (let i = 0; i < 5; i++) D.ell(g, -1.0 + i * 0.5, 0.3, 0.34, 0.3);
    g.fillStyle = ink(C.woodD); D.poly(g, [[-0.8, 0.45], [-0.6, 0.35], [0.7, 1.0], [0.5, 1.12]]); D.poly(g, [[0.8, 0.45], [0.6, 0.35], [-0.7, 1.0], [-0.5, 1.12]]);
    g.fillStyle = ink(C.ember); D.poly(g, [[-0.5, 0.55], [0.5, 0.55], [0.42, 1.2], [0.12, 0.95], [0, 1.75], [-0.2, 1.05], [-0.42, 1.3]]);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.25, 0.6], [0.25, 0.6], [0.1, 1.0], [0, 1.3], [-0.14, 0.95]]);
  }, { w: 2.4, h: 1.9, name: 'firepit' }), (g) => D.poly(g, [[-0.5, 0.55], [0.5, 0.55], [0.42, 1.2], [0, 1.75], [-0.42, 1.3]])),
  sign: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -1.7, 0, 0.26, 2.5, 0.05); rr(g, 1.44, 0, 0.26, 2.5, 0.05);
    g.fillStyle = ink(C.woodL); rr(g, -2.2, 1.2, 4.4, 1.5, 0.14);
    g.fillStyle = ink(C.cream, 'print'); rr(g, -1.9, 1.36, 3.8, 0.07);
    txt(g, 'Lake Geneva', 0, 2.02, 0.56, ink(C.ink, 'print'));
  }, { w: 4.6, h: 2.8, name: 'sign' }),
  car: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); D.ell(g, -1.5, 0.48, 0.5, 0.48); D.ell(g, 1.5, 0.48, 0.5, 0.48);
    g.fillStyle = ink('#5b7f9a'); D.poly(g, [[-2.6, 0.45], [2.6, 0.45], [2.6, 1.3], [1.7, 1.45], [1.1, 2.3], [-1.5, 2.3], [-2.1, 1.4], [-2.6, 1.3]]);
    g.fillStyle = ink('#cfe4e6'); D.poly(g, [[-1.75, 1.45], [-1.3, 2.1], [-0.25, 2.1], [-0.25, 1.45]]); D.poly(g, [[0, 1.45], [0, 2.1], [0.95, 2.1], [1.4, 1.45]]);
    g.fillStyle = ink(C.steel, 'print'); D.ell(g, -1.5, 0.48, 0.2, 0.2); D.ell(g, 1.5, 0.48, 0.2, 0.2);
    g.fillStyle = ink(C.pane); rr(g, 2.3, 0.95, 0.3, 0.26, 0.06); g.fillStyle = ink(C.coral); rr(g, -2.6, 0.95, 0.26, 0.26, 0.06);
    g.fillStyle = ink(C.woodL); rr(g, -1.2, 2.3, 2.2, 0.2, 0.06);
  }, { w: 5.4, h: 2.6, name: 'car' }), (g) => rr(g, 2.3, 0.95, 0.3, 0.26, 0.06)),
  cooler: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.teal); rr(g, -0.8, 0, 1.6, 0.9, 0.08); g.fillStyle = ink(C.cream); rr(g, -0.86, 0.85, 1.72, 0.3, 0.08);
    g.fillStyle = ink(C.ink, 'print'); rr(g, -0.3, 0.42, 0.6, 0.12); g.fillStyle = ink(C.steel); rr(g, -0.5, 1.1, 1.0, 0.14, 0.06);
  }, { w: 1.9, h: 1.3, name: 'cooler' }),
  lightPole: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -0.12, 0, 0.24, 4.6, 0.05); rr(g, -0.45, 0, 0.9, 0.24, 0.08); rr(g, -1.1, 4.3, 2.2, 0.18, 0.06);
    for (const [x, c] of [[-0.95, C.pane], [-0.32, C.coral], [0.32, C.pane], [0.95, C.gold]]) { g.fillStyle = ink(c); D.ell(g, x, 4.0, 0.24, 0.3); }
  }, { w: 2.4, h: 4.7, name: 'lightPole' }), (g) => { for (const x of [-0.95, -0.32, 0.32, 0.95]) D.ell(g, x, 4.0, 0.22, 0.28); }),
  // cabin wall 1: logs, a gable, a big window on the lake, a shelf of mugs, a string of lights
  wallA: () => { const pts = [[-6, 0], [6, 0], [6, 5.5], [0, 8.5], [-6, 5.5]];
    return [pts, (P) => {
      P.gradient(P2.shade(C.wood, 0.1), P2.shade(C.wood, -0.14), 0.5);
      P.marks('stripe', { color: C.woodD, alpha: 0.45, size: 0.07 }); P.felt();
      P.layer((g) => rr(g, -6, 0, 12, 0.6, 0), C.woodD);
      P.layer((g) => { D.poly(g, [[-6, 5.2], [0, 8.2], [0, 8.5], [-6, 5.5]]); D.poly(g, [[6, 5.2], [0, 8.2], [0, 8.5], [6, 5.5]]); }, C.woodD);
      P.layer((g) => rr(g, -4.9, 1.4, 5.2, 3.5, 0.1), '#f0e2c6');                                          // window frame
      P.layer((g) => { rr(g, -4.65, 1.65, 2.25, 3.0, 0.05); rr(g, -2.2, 1.65, 2.25, 3.0, 0.05); }, C.pane, { depth: 0.5 });
      P.draw((g) => { g.fillStyle = P2.rgba(C.pineD, 0.55); for (const x of [-4.2, -3.3, -1.5, -0.6]) D.poly(g, [[x - 0.4, 1.65], [x + 0.4, 1.65], [x, 2.9]]); });
      P.layer((g) => rr(g, 1.2, 3.3, 3.9, 0.2, 0.03), C.woodL);                                             // shelf
      P.layer((g) => { for (let i = 0; i < 4; i++) rr(g, 1.5 + i * 0.85, 3.5, 0.5, 0.55, 0.08); }, C.cream, { depth: 0.5 });
      P.layer((g) => { rr(g, 1.6, 1.0, 1.4, 1.6, 0.06); rr(g, 3.4, 1.2, 1.2, 1.2, 0.06); }, C.woodD);        // two frames
      P.layer((g) => { rr(g, 1.75, 1.15, 1.1, 1.3, 0.04); rr(g, 3.55, 1.35, 0.9, 0.9, 0.04); }, C.cream, { depth: 0.4 });
      P.draw((g) => { g.fillStyle = C.coral; D.ell(g, 2.3, 1.8, 0.3, 0.3); g.fillStyle = C.pine; D.poly(g, [[3.65, 1.4], [4.35, 1.4], [4.0, 2.1]]); });
      P.layer((g) => { for (let i = 0; i < 9; i++) D.ell(g, -4.8 + i * 1.2, 5.75 - Math.abs(i - 4) * 0.0 + Math.sin(i * 1.3) * 0.12, 0.17, 0.2); }, C.gold, { depth: 0.3 });
      P.layer((g) => D.ell(g, 0, 6.9, 0.55, 0.55), C.pineD); P.layer((g) => D.ell(g, 0, 6.9, 0.3, 0.3), C.wood, { depth: 0.3, shadow: 0 });   // a wreath in the gable
      P.innerShade('#3a1c10', { alpha: 0.28, blurPx: 10 });
      glowOn(P, (g) => { rr(g, -4.65, 1.65, 2.25, 3.0, 0.05); rr(g, -2.2, 1.65, 2.25, 3.0, 0.05); for (let i = 0; i < 9; i++) D.ell(g, -4.8 + i * 1.2, 5.75 + Math.sin(i * 1.3) * 0.12, 0.17, 0.2); });
    }]; },
  // cabin wall 2: boards, the door, a small window, coats on hooks
  wallB: () => [P2.shape.rect(W2, 5.5), (P) => {
    P.gradient(P2.shade(C.woodL, 0.08), P2.shade(C.woodL, -0.12), 0.5); P.marks('panel', { color: C.wood, alpha: 0.45, size: 0.14 }); P.felt();
    P.layer((g) => rr(g, -4.5, 0, 9, 0.6, 0), C.woodD);
    P.layer((g) => rr(g, 1.6, 0, 2.3, 4.5, 0.1), C.pineD);                                               // door
    P.layer((g) => rr(g, 1.95, 2.5, 1.6, 1.6, 0.08), C.pane, { depth: 0.5 });
    P.layer((g) => D.ell(g, 1.9, 2.0, 0.14, 0.14), C.gold, { depth: 0.3 });
    P.layer((g) => rr(g, -3.9, 2.2, 2.4, 2.2, 0.1), '#f0e2c6'); P.layer((g) => rr(g, -3.7, 2.4, 2.0, 1.8, 0.05), C.pane, { depth: 0.5 });
    P.layer((g) => rr(g, -0.9, 3.9, 2.0, 0.16, 0.04), C.woodD);                                           // hooks
    P.layer((g) => D.poly(g, [[-0.8, 3.9], [-0.1, 3.9], [0.05, 2.0], [-0.95, 2.0]]), '#7aa7d6', { depth: 0.5 });   // his blue hoodie
    P.layer((g) => D.poly(g, [[0.2, 3.9], [0.85, 3.9], [0.95, 2.4], [0.1, 2.4]]), C.cream, { depth: 0.5 });
    P.innerShade('#3a1c10', { alpha: 0.25, blurPx: 10 });
    glowOn(P, (g) => { rr(g, 1.95, 2.5, 1.6, 1.6, 0.08); rr(g, -3.7, 2.4, 2.0, 1.8, 0.05); });
  }],
  // the low table with the 寿喜烧 pot
  hotpot: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -2.0, 0, 0.34, 1.0, 0.05); rr(g, 1.66, 0, 0.34, 1.0, 0.05);
    g.fillStyle = ink(C.woodL); rr(g, -2.4, 0.9, 4.8, 0.36, 0.1);
    g.fillStyle = ink(C.steelD); rr(g, -0.75, 1.24, 1.5, 0.3, 0.06); g.fillStyle = ink(C.ember); rr(g, -0.5, 1.3, 1.0, 0.14, 0.04);
    g.fillStyle = ink(C.ink); D.poly(g, [[-1.15, 2.05], [1.15, 2.05], [0.9, 1.5], [-0.9, 1.5]]); rr(g, -1.45, 1.92, 0.4, 0.16, 0.06); rr(g, 1.05, 1.92, 0.4, 0.16, 0.06);
    g.fillStyle = ink('#8a4a2a'); D.ell(g, 0, 2.06, 1.05, 0.2);
    g.fillStyle = ink(C.coralD); D.ell(g, -0.5, 2.14, 0.3, 0.16); D.ell(g, 0.1, 2.18, 0.26, 0.15);
    g.fillStyle = ink(C.cream); rr(g, 0.4, 2.06, 0.3, 0.22, 0.04); g.fillStyle = ink(C.leafL); D.ell(g, -0.1, 2.06, 0.2, 0.12); D.ell(g, 0.78, 2.12, 0.18, 0.11);
    g.fillStyle = ink(C.cream); D.ell(g, -1.8, 1.36, 0.42, 0.16); D.ell(g, 1.8, 1.36, 0.42, 0.16);                 // two bowls, an egg in each
    g.fillStyle = ink(C.gold); D.ell(g, -1.8, 1.44, 0.16, 0.1); D.ell(g, 1.8, 1.44, 0.16, 0.1);
  }, { w: 5.0, h: 2.5, name: 'hotpot' }), (g) => rr(g, -0.5, 1.3, 1.0, 0.14, 0.04)),
  cushion: (col) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(col); rr(g, -0.8, 0, 1.6, 0.5, 0.2); g.fillStyle = ink(C.cream, 'print'); D.ell(g, 0, 0.26, 0.12, 0.1);
  }, { w: 1.7, h: 0.6, name: 'cushion' }),
  tv: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -2.2, 0, 4.4, 1.2, 0.08); g.fillStyle = ink(C.woodL); rr(g, -2.0, 0.2, 1.9, 0.8, 0.05); rr(g, 0.1, 0.2, 1.9, 0.8, 0.05);
    g.fillStyle = ink(C.ink); rr(g, -0.5, 1.2, 1.0, 0.2, 0.04); rr(g, -2.0, 1.35, 4.0, 2.5, 0.12);
    g.fillStyle = ink(C.navy); rr(g, -1.85, 1.5, 3.7, 2.2, 0.06);
    g.fillStyle = ink(C.cream, 'print'); D.ell(g, 1.0, 3.1, 0.34, 0.34);                                         // the film: a moon over two hills
    g.fillStyle = ink('#5a6f9a', 'print'); D.ell(g, -0.9, 1.5, 1.4, 0.75); g.fillStyle = ink('#46598a', 'print'); D.ell(g, 0.9, 1.5, 1.3, 0.55);
    g.fillStyle = ink(C.cream, 'print'); rr(g, -1.6, 1.62, 3.2, 0.06); g.fillStyle = ink(C.coral, 'print'); rr(g, -1.6, 1.62, 1.2, 0.06);
  }, { w: 4.6, h: 3.9, name: 'tv' }), (g) => rr(g, -1.85, 1.5, 3.7, 2.2, 0.06)),
  floorLamp: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); rr(g, -0.45, 0, 0.9, 0.2, 0.08); rr(g, -0.08, 0.1, 0.16, 3.4, 0.03);
    g.fillStyle = ink(C.pane); D.poly(g, [[-0.75, 3.4], [0.75, 3.4], [0.48, 4.5], [-0.48, 4.5]]);
  }, { w: 1.6, h: 4.6, name: 'floorLamp' }), (g) => D.poly(g, [[-0.75, 3.4], [0.75, 3.4], [0.48, 4.5], [-0.48, 4.5]])),
  plant: () => { const r = P2.rng(Math.floor(rnd() * 999)); const L = Array.from({ length: 9 }, (_, i) => [(-0.9 + i * 0.22) + (r() - 0.5) * 0.2, 1.0 + r() * 0.3, 1.1 + r() * 0.8, PI / 2 + (i - 4) * 0.2]);
    return P2.drawnPiece((g, ink) => {
      L.forEach(([x, y, l, a], i) => { g.fillStyle = ink(i % 3 ? C.pine : C.leafL); P2.fillLeaf(g, x, y, l, a, 0.34); });
      g.fillStyle = ink(C.cream); D.poly(g, [[-0.75, 1.2], [0.75, 1.2], [0.55, 0], [-0.55, 0]]);
      g.fillStyle = ink(C.coral, 'print'); rr(g, -0.72, 0.9, 1.44, 0.14);
    }, { w: 2.6, h: 3.2, name: 'plant' }); },
  bags: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.navy); rr(g, -1.1, 0, 1.3, 1.7, 0.14); g.fillStyle = ink(C.steel); rr(g, -0.75, 1.65, 0.6, 0.4, 0.08);
    g.fillStyle = ink(C.coral); rr(g, 0.1, 0, 1.3, 0.85, 0.3); g.fillStyle = ink(C.cream, 'print'); rr(g, -0.9, 0.7, 0.9, 0.1); rr(g, 0.3, 0.4, 0.9, 0.08);
  }, { w: 2.6, h: 2.1, name: 'bags' }),
};

// ---- set 1: the shore ------------------------------------------------------------------------------------------------
SET = 'shore';
[[-30, -33.5, 12, 3.6, '#8fa58a'], [-18, -34.5, 11, 4.4, '#9aa890'], [-7, -33.5, 10, 3.4, '#86a08c'], [-41, -34.5, 11, 4.0, '#94a68c']]
  .forEach(([x, z, w, h, col]) => popup(...K.farShore(w, h, col), { x, z, yaw: 0, res: 0.7 }));
// nothing tall stands between the reader and this page's place
const FOCI = [[-21, -11.5], [-9, -8], [3, -4], [10.8, -7.5]], clear = ([x, z]) => !FOCI.some((f) => z > f[1] && Math.abs(x - f[0]) < 14);
for (const [x, z, s] of [[7.2, -24.5, 1.05], [11.5, -21.5, 0.95], [19.5, -19.5, 1.1], [23.2, -10.5, 1], [-20.5, 6.8, 1.1], [-9.5, 9.6, 1.15], [3.4, 9.4, 1.05], [16.5, 8.6, 1.1], [24, 3.5, 1], [5.6, -18.2, 0.85]].filter(clear))
  popup(...K.pine(), { x, z, cross: true, sway: 0.4, scale: s });
for (const [x, z, s] of [[15.6, -22.5, 1], [-15.2, 4.6, 1.05], [21.5, -3.4, 0.95], [9.5, 6.4, 1.05], [-3.2, 11.4, 1.15]].filter(clear))
  popup(...K.tree(), { x, z, cross: true, sway: 0.5, scale: s });
for (const [x, z] of [[1.6, -10.4], [-10.6, 3.4], [6.2, 2.0], [20.4, 0.6], [-1.6, 5.6], [13.6, 3.6], [8.2, -19.6], [-24.6, 8.4]]) popup(...K.bush(), { x, z });
for (const [x, z] of [[-1.2, -12.6], [-9.2, -1.2], [-17.6, 2.6], [4.2, -21.4], [12.8, 6.2], [-4.6, 2.6]]) popup(...K.rock(), { x, z });
for (const [x, z] of [[1.4, -18.6], [0.2, -14.6], [-5.2, -5.6], [-10.8, -2.2], [-15.6, 0.2], [-20.6, 1.6], [2.4, -22.6], [-26.4, 2.4]]) popup(...K.reeds(), { x, z, sway: 0.5 });
popup(...K.sign(), { x: 2.6, z: 0.4 });
H.glowing(popup(...K.car(), { x: 17.6, z: 2.6 }).group);
popup(...K.lounge(C.coral), { x: -11.4, z: 5.2 }); popup(...K.lounge(C.teal), { x: -7.6, z: 6.0 });
popup(...K.cooler(), { x: -4.4, z: 0.9 });
popup(...K.kayak('#e9a23a'), { x: -15.4, z: 1.6 });
H.glowing(popup(...K.firepit(), { x: 0.8, z: 3.6 }).group); H.lamp(0.8, 1.6, 3.9, 0.8, 7);
for (const [x, z] of [[4.4, -7.4], [8.6, 0.2]].filter(clear)) { H.glowing(popup(...K.lightPole(), { x, z, sway: 0.2 }).group); H.lamp(x, 4.0, z + 0.3, 0.7, 7); }

// ---- the lake: boats, buoys, the dock, ducks (on both pages) -------------------------------------------------------------
SET = 'lake';
drifter(H, popup(...K.sailboat(C.coral), { x: -24.5, z: -22.5, scale: 1.1 }), { dx: 4, dz: 1, period: 24, bob: 0.08, roll: 0.05 });
drifter(H, popup(...K.sailboat(C.gold), { x: -8.5, z: -25.5 }), { dx: 3, dz: 0.8, period: 30, bob: 0.08, roll: 0.05, phase: 2 });
for (const [x, z] of [[-18.5, -13.5], [-3.6, -18.4], [-25.5, -4.6]]) popup(...K.buoy(), { x, z, sway: 0.3 });
for (const [t, s] of [[1.2, -1], [1.2, 1], [4.6, -1], [4.6, 1], [8.2, -1], [8.2, 1]]) { const [x, z] = dock(t, s * (DOCKW + 0.1)); popup(...K.post(), { x, z }); }
{ const [x, z] = dock(6.6, 2.6); popup(...K.jetski(C.teal), { x, z, scale: 0.85 }); }                  // one tied to the dock
const DUCKS = [popup(...K.duck(), { x: -6.4, z: -15.6, yaw: 0.3 }), popup(...K.duck(), { x: -4.8, z: -14.4, yaw: -0.2, scale: 0.85 })];

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 27, wind: [0.9, 0.3] });
const mid = (a, b, y = 2.3) => () => { const p = a.pos(), q = b.pos(); return [(p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2]; };

// the day's clock: seconds since the cards rose. The ride ends by it; the cabin rises as the two come ashore
const day = { t: 0 };
const RIDE = 28, PARK = [-9.6, -8.6];

// -- the lake: the two of them on one jet ski: he drives, she sits behind. It rides a slow loop, then comes in beside the dock
const LOOP = [-21, -11.5, 6.5, 2.6];                 // centre x, z; half width, half depth
const parts = [[person('georgeSide', JET[0] - 0.35, JET[1] - 0.3, { height: 3.9 }), -0.35, -0.3], [person('cookieSide', JET[0] + 1.05, JET[1] - 0.25, { height: 3.9 }), 1.05, -0.25],
  [(([pts, paint]) => popup(pts, paint, { x: JET[0], z: JET[1] + 0.25, yaw: 0, order: -99, materials: H.printed(pts, paint, { cross: true }) }))(K.jetski(C.coral)), 0, 0.25]].map(([h, ox, oz]) => ({ h, ox, oz, y0: h.group.position.y, yaw0: h.group.rotation.y }));   // the jet ski is printed on both faces: it turns around
let jx = LOOP[0] + LOOP[2], jz = LOOP[1], turn = 0, landed = false;
const place = (t) => { const f = Math.cos(turn);
  for (const { h, ox, oz, y0, yaw0 } of parts) { h.group.position.set(jx + ox * f, y0 + 0.05 * Math.sin(t * 3.1), jz + oz); h.group.rotation.y = yaw0 + turn; h.group.rotation.z = 0.03 * Math.sin(t * 2.3); } };
place(0);
const jet = { pos: () => [jx, jz] };

// -- the cabin
SET = 'cabin';
const Cq = room(8.1, 5.9), POT = room(6.0, 6.5), G = [2 * POT[0] - Cq[0], Cq[1]];      // one at each end of the table, both in front of it
const at = (a, b, kind, o = {}) => { const [x, z] = room(a, b); return popup(...kind, { x, z, ...o }); };
{ const c1 = room(W1 / 2, 0), c2 = room(0, W2 / 2);
  H.glowing(popup(...K.wallA(), { x: c1[0], z: c1[1], yaw: Y1 }).group);
  H.glowing(popup(...K.wallB(), { x: c2[0], z: c2[1], yaw: Y2 }).group);
  at(11.2, 1.3, K.plant()); at(0.9, 7.6, K.bags());
  { const h = at(11.0, 4.4, K.floorLamp()); H.glowing(h.group); const [x, z] = room(11.0, 4.4); H.lamp(x, 3.8, z + 0.4, 0.9, 8); }
}
SET = 'dinner';
{ const h = at(2.6, 1.7, K.tv()); H.glowing(h.group); blinker(H, h.group, { period: 1.7, lo: 0.55, hi: 1.4 }); const [x, z] = room(2.6, 1.7); H.lamp(x, 2.6, z + 0.8, 0.6, 6); }   // the film flickers
const pot = popup(...K.hotpot(), { x: POT[0], z: POT[1] }); H.glowing(pot.group);
at(5.6, 9.3, K.cushion(C.teal)); at(7.2, 9.2, K.cushion(C.gold));
life.puffs({ at: [{ object: pot.group, offset: [0, 2.4, 0] }], perEmitter: 4, life: 3.6, rise: 0.4, size: [0.16, 0.34], colors: ['#f6eedc', '#efe4cc'], night: 1 });

// -- the two on foot: from the dock along the path to the pot. They show when the jet ski is in
SET = 'lake';
const g = person('george34', dock(2.2, 0)[0], dock(2.2, 0)[1]), c = person('cookie34', dock(1.0, 0)[0], dock(1.0, 0)[1], { flip: true });
const wc = walker(H, c, { path: [dock(1.0, 0), [-2.6, -6.6], [0.5, -3.2], [4.5, -2.0], [8.0, -3.2], Cq], faces: -1, once: true, speed: 2.5, endFace: 1,
  stops: [{ i: 0, leave: () => landed }] });
const wg = walker(H, g, { path: [dock(2.2, 0), [-2.6, -6.6], [0.5, -3.2], [4.5, -2.0], [9.5, -2.6], [13.6, -5.0], G], faces: 1, once: true, speed: 2.5, endFace: -1,
  stops: [{ i: 0, leave: () => landed && wc.pos()[0] > -3.2 }] });
const home = () => wg.done && wc.done;

let dusk = -1;                        // the evening comes as the two walk to the cabin
H.onStep((t, dt) => { const h0 = parts[2].h, up = h0.p > 0.9 && (h0.open || h0.pending);
  if (h0.p < 0.05) { day.t = 0; landed = false; turn = 0; jx = LOOP[0] + LOOP[2]; jz = LOOP[1]; place(t); }
  else if (up) { day.t += dt;
    if (day.t < RIDE) { const th = day.t * 0.3; jx = LOOP[0] + LOOP[2] * Math.cos(th); jz = LOOP[1] + LOOP[3] * Math.sin(th);
      const want = Math.sin(th) > 0 ? 0 : Math.PI; turn += Math.max(-dt * 5, Math.min(dt * 5, want - turn)); }      // the art faces left
    else if (!landed) { const dx = PARK[0] - jx, dz = PARK[1] - jz, d = Math.hypot(dx, dz), v = Math.min(d, 3.4 * dt);
      if (d < 0.15) landed = true; else { jx += (dx / d) * v; jz += (dz / d) * v; const want = dx > 0 ? Math.PI : 0; turn += Math.max(-dt * 5, Math.min(dt * 5, want - turn)); } }
    place(t); }
  parts[0].h.group.visible = parts[1].h.group.visible = !landed; g.group.visible = c.group.visible = landed;
  if (film.opened && landed && !UP.cabin) { UP.cabin = true; raise('cabin', 0.6, 0.8); raise('dinner', 1.3, 0.8); }
  const want = up && landed && wc.pos()[0] > 1 ? 1 : 0, k = dusk < 0 ? 0 : Math.max(0, Math.min(1, dusk + Math.sign(want - dusk) * dt / 3));
  if (k !== dusk) { dusk = k; const e = k * k * (3 - 2 * k); H.mixMood('golden', 'dusk', e); life.setNight(e * 0.5); } });

const WIDE = { t: [-6, 1.5, -9], az: 0, pitch: 50, dist: 98, band: 0.2, blur: 16 };
const SHOTS = [
  { dur: 5, t: [-13, 2, -9], az: -4, pitch: 34, dist: 56, band: 0.42, blur: 10, cap: '湖上' },                               // the lake and the shore
  { dur: 9, t: mid(jet, jet, 2), az: 6, pitch: 18, dist: 30, band: 0.3, blur: 12 },                                          // close: beside the jet ski
  { dur: 7, t: [-16, 2.5, -19], az: -8, pitch: 23, dist: 46, band: 0.36, blur: 11 },                                         // the sailboats and the far shore
  { dur: 7, t: mid(jet, jet, 1.8), az: -3, pitch: 26, dist: 36, band: 0.32, blur: 12, until: () => landed },                 // with the two, in to the dock
  { dur: 6, t: mid(wg, wc, 2.3), az: 4, pitch: 25, dist: 36, band: 0.36, blur: 11, until: home },                            // along the path with them
  { dur: 9, t: mid(wg, wc, 2.3), az: -6, pitch: 19, dist: 28, band: 0.3, blur: 12, cap: '小木屋的晚饭' },                    // the cabin: close, the two at the pot
  { dur: 7, t: [9, 3, -10.5], az: 8, pitch: 23, dist: 40, band: 0.36, blur: 11 },                                            // the film on the wall
  { dur: 7, t: mid(wg, wc, 2.1), az: 4, pitch: 26, dist: 33, band: 0.32, blur: 12 },                                         // back to the pot
  { dur: 8, t: [8, 2, -7], az: -9, pitch: 39, dist: 58, band: 0.46, blur: 9 },                                               // crane up: the cabin by the lake
];
life.fallers({ count: 22, cut: 'leaf', colors: [C.leafL, C.leafG, C.leaf], size: [0.18, 0.26], land: 9 });
life.flock({ size: 5, height: 3.4, colors: ['#f6f1e6', '#e9e2d4'] });
life.cloudShadows({ count: 2, alpha: 0.1 });
for (const d of DUCKS) life.critter(d.group, { behaviour: 'float', roam: 0.5 });
life.reset(H.target);
H.onStep((t, dt) => { life.update(dt, H.target); });
H.onRestart(() => life.reset(H.target));

// ---- the page plays: the shore and the lake rise as the camera dives; the cabin rises as the two come ashore ------------------
const UP = {};
function raise(set, t0, spread) { const hs = SETS[set].slice().sort((a, b) => a.order - b.order);
  hs.forEach((h, i) => H.fold(h, true, t0 + (i / Math.max(1, hs.length - 1)) * spread)); }
function openAll() { UP.cabin = false; raise('shore', 0, 1.3); raise('lake', 0.8, 1.4); }
function closeAll() {
  ['shore', 'lake', 'cabin', 'dinner'].forEach((set, n) => { const hs = SETS[set].slice().sort((a, b) => b.order - a.order);
    hs.forEach((h, i) => H.fold(h, false, (3 - n) * 0.2 + (i / Math.max(1, hs.length - 1)) * 0.7)); }); }
H.cue(0, () => { for (const h of H.hinges) H.fold(h, false, 0); });
const film = createFilm(H, { wide: WIDE, shots: SHOTS, open: openAll, close: closeAll, loopFrom: 5 });
window.__sets = () => Object.fromEntries(Object.entries(SETS).filter(([, hs]) => hs.length).map(([k, hs]) => [k, +(hs.reduce((t, h) => t + h.p, 0) / hs.length).toFixed(2)]));
window.__film = () => ({ ...film.state, day: +day.t.toFixed(1), landed });
H.start();
// 下一幕: the ride ends now and the jet ski comes in to the dock; after that there is no next place
const skip = () => { if (!film.opened || day.t >= RIDE) return; day.t = RIDE; film.cutTo(3); };
mountShell({ close: () => film.leave(), skip });
const skipBtn = document.querySelector('.pb-skip'); H.onStep(() => { if (skipBtn) skipBtn.hidden = !film.opened || day.t >= RIDE; });
let press = null;
H.renderer.domElement.addEventListener('pointerdown', (e) => { press = [e.clientX, e.clientY]; });
addEventListener('pointerup', (e) => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) < 6) film.toggle(); press = null; });
