// 《2026 的我们》 Japan: three pages from one file. 伊豆 and its 温泉; 镰仓 with beer and 海鲜丼; the hotel room in Tokyo where she said it first.
// Origin: Claude, built on the papercraft kit (harness.js as it is). All pieces here are written for these scenes.
// The two people are George's own figure art (figures.js), placed as cutouts with imageCard.
// One page = one setting (Reference Study, rule 1): the page's `place` in shell.js says which of the three is built.
//
// PAPER SPEC
// BRIEF    one trip, three settings, one for each page: a hot spring under Fuji, a seaside town with a tram, a hotel room at night.
//          Mood: travel-bright, then quiet and close. On the last page the two walk to each other, and paper hearts rise.
// SUBJECT  伊豆: the pool, the inn, Fuji. 镰仓: the tram, the 海鮮丼 shop, the sea, the Buddha behind a torii. 东京: the room open to the reader, the city and the tower behind it.
// STOCK    cardstock, quiet fibre (kit default); kraft backs.
// PALETTE  ground #ddd6b6 (pale straw green) / sand #ecdcb8 / stone #c4bfb2; water #9ccbc6 (the spring) and #8fbcc0 / #6a9fa8 (the sea);
//          lead family: vermilion #d9482f, maple #d2553f #e08a3a, tram green #4f8f6a, bronze #7fa08f; night: navy #27335c, pane #ffd27a; ink #3a2a20.
// LIGHT    the kit's golden hour for 伊豆 and 镰仓; 东京 blends to the kit's dusk as the room rises (lit panes, the tower, the bedside lamp).
// LENS     fov 26; the camera is on a film (film.js): the table, a dive, slow shots that change between close and wide, and out again.
// FORMAT   16:9 laptop first (her device).
// GROUND   straw lawn with washes; stone paving round the spring; a rail line; sand and sea; carpet and a rug; a road with a crossing.
// MOTION   hinge rise as the camera dives. The two walk (a hop for each step). 镰仓: the tram comes, waits and goes; the crossing blinks; a boat drifts.
//          伊豆: clouds pass Fuji. 东京: a taxi passes; hearts pop when the two meet.
// LIFE     maple leaves falling, steam over the spring, a flock, cloud shadows.
// TYPES    card, cross (pines, maples, bamboo), drawn pieces for buildings, vehicles, furniture and props.
// SOUND    the kit's flaps only.
// BANNED   the tells of look.md 12; no people drawn by Claude, and no new poses: she "holds his face" is told by the two side views standing close.
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { imageCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { FIG } from './figures.js';
import { mountShell, PAGE } from './shell.js';
import { createFilm, walker, runner, drifter, poppers, blinker } from './film.js';

const PLACE = PAGE.place;                 // 'izu' | 'kamakura' | 'tokyo': the one setting of this page

const C = {
  ground: '#ddd6b6', w1: '#cfd0a2', w2: '#e2d8b2', w3: '#c6cf9f', sand: '#ecdcb8', path: '#efe4c8', stone: '#c4bfb2', stoneD: '#9d988c',
  spring: '#9ccbc6', springD: '#7fb3b0', water: '#8fbcc0', deep: '#6a9fa8', foam: '#f6f0de',
  wood: '#a8683f', woodD: '#7c4a2c', woodL: '#c98f5a', straw: '#c9a86a',
  pine: '#4f7a5c', pineD: '#3c6150', leaf: '#7f9a58', leafL: '#9fb56a',
  maple: '#d2553f', mapleD: '#b23f30', mapleL: '#e08a3a', gold: '#e9b54a',
  verm: '#d9482f', coral: '#e0563f', coralD: '#b23f30', cream: '#f3e6cc', ink: '#3a2a20',
  rock: '#a9a59a', rockD: '#85827a', steel: '#8f9aa0', steelD: '#5f6a70', slate: '#55606b', slateD: '#3f4852',
  bronze: '#7fa08f', bronzeD: '#5d8071', tram: '#4f8f6a', tramD: '#3b6f52', glass: '#cfe4e6',
  pane: '#ffd27a', navy: '#27335c', navyD: '#1a2244', wall: '#d8c8b4', wallD: '#c7b29a', carpet: '#c4ae97', rug: '#35456e',
  hyd: '#7f8fd0', hydL: '#b3a2dc', road: '#a39e94',
};
const FONT = '"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
const D = P2.draw2, PI = Math.PI;
const rnd = P2.rng(1127);
const between = (a, b) => a + rnd() * (b - a);

const H = createHarness({ ground: C.ground, mood: 'golden', autoOpen: false, roam: true, crossTurn: 40, lens: { focusBand: 0.4, ramp: 0.5, maxBlur: 11 },
  view: { pitch: 47, dist: 68, target: { izu: [-12, 1.5, -19], kamakura: [-4, 1.5, -8], tokyo: [18, 1.5, -10] }[PLACE] }, bounds: { x0: -52, x1: 52, z0: -50, z1: 30 } });
const SETS = { main: [], confess: [] };
let SET = 'main';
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
const person = (key, x, z, { flip = false, height = 4.4, order } = {}) =>
  popup(null, null, { node: imageCard(FIG[key], { height, paper: H.paper, flipX: flip, back: 'mirror' }), x, z, height, ...(order == null ? {} : { order }) });

// ---- the printed ground ----------------------------------------------------------------------------------------------
// 伊豆: the spring
const POOLC = [-13, -17];
const blob = (k) => Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * PI * 2, w = 1 + 0.11 * Math.sin(a * 3 + 1);
  return [POOLC[0] + Math.cos(a) * 5.2 * w * k, POOLC[1] + Math.sin(a) * 3.1 * w * k]; });
const POOL = blob(1), PAVE = blob(1.34);
// 镰仓: the rail line, the sea in the near left corner, the path from the spring down to the table
const T0 = [-24, -10.5], T1 = [5.5, -9.2], TL = Math.hypot(T1[0] - T0[0], T1[1] - T0[1]), TD = [(T1[0] - T0[0]) / TL, (T1[1] - T0[1]) / TL];
const track = (t, s) => [T0[0] + TD[0] * t - TD[1] * s, T0[1] + TD[1] * t + TD[0] * s];     // t along, s across
const TYAW = -Math.atan2(TD[1], TD[0]), R0 = -30, R1 = TL + 48;      // the rails' two ends, along the track
const COAST = P2.pathLine([[-56, -5.5], [-30, -5], [-19, -3.6], [-14.5, 0.2], [-13.2, 5], [-14, 12], [-15, 30]]).pts;
const SEA = [...COAST, [-56, 30]];
const PATH = P2.pathLine([[-7.6, -14.6], [-7.2, -11.6], [-8.4, -7.6], [-7.6, -4.4], [-6.2, -2.4]]).pts;
const TABLE = [-5.6, -1.6];
// 东京: the room. two walls meet at CORNER. wall 1 runs left toward the reader (yaw 28), wall 2 runs right toward the reader (yaw -52).
const CORNER = [16, -14], Y1 = 28 * PI / 180, Y2 = -52 * PI / 180, W1 = 11, W2 = 9;
const dir1 = [-Math.cos(Y1), Math.sin(Y1)], dir2 = [Math.cos(Y2), -Math.sin(Y2)];
const room = (a, b) => [CORNER[0] + dir1[0] * a + dir2[0] * b, CORNER[1] + dir1[1] * a + dir2[1] * b];
const ROAD = [[-14, 6.7], [48, -9.1], [48, -0.4], [-14, 15.6]];
const roadAt = (x) => [x, 11.1 - (x + 14) * 0.257];     // the middle of the road
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, bandOf, line, drifts, water }) => {
  const fillQ = (q, col) => { g.fillStyle = col; g.beginPath(); q.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.fill(); };
  washes([C.w1, C.w2, C.w1, C.w3, C.w2]);
  if (PLACE === 'kamakura') {
  // the sea and its sand
  torn(bandOf(COAST, 2.8), C.sand);
  water(SEA, { colors: [C.water, C.deep], rim: null, flow: 0.25, markColor: 'rgba(246,240,222,0.75)', foam: 'rgba(246,240,222,0.8)' });
  }
  if (PLACE === 'izu') {
  // the spring: stone paving, then milky water
  torn(PAVE, C.stone, 'rgba(250,246,236,0.8)');
  for (let k = 0; k < 60; k++) { const a = r() * PI * 2, d = 1.06 + r() * 0.24, x = POOLC[0] + Math.cos(a) * 5.2 * d, z = POOLC[1] + Math.sin(a) * 3.1 * d;
    g.fillStyle = P2.rgba(r() < 0.5 ? C.stoneD : '#d6d1c4', 0.55); g.beginPath(); g.ellipse(X(x), Z(z), (0.3 + r() * 0.3) * ppu, (0.2 + r() * 0.2) * ppu, r() * 3, 0, 7); g.fill(); }
  water(POOL, { colors: [C.spring, C.springD], rim: null, flow: 0.08, markColor: 'rgba(250,250,240,0.7)', foam: 'rgba(250,250,240,0.85)' });
  }
  if (PLACE !== 'tokyo') {
  // the path down from the spring, over the rails, to the table
  torn(bandOf(PATH, 1.1), C.path); line(PATH, 0.4, P2.rgba('#fbf3df', 0.5));
  }
  if (PLACE === 'kamakura') {
  // the rail line: ballast, sleepers, two rails; it runs off the page at each end
  torn(bandOf([track(R0, 0), track(R1, 0)], 1.7), '#cdc3ab');
  g.lineCap = 'butt'; g.strokeStyle = P2.rgba(C.woodD, 0.7); g.lineWidth = 0.24 * ppu;
  for (let t = R0 + 0.5; t < R1 - 0.5; t += 0.85) { const a = track(t, -0.95), b = track(t, 0.95); g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); }
  g.strokeStyle = C.steelD; g.lineWidth = 0.13 * ppu;
  for (const s of [-0.55, 0.55]) { const a = track(R0, s), b = track(R1, s); g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); }
  // where the path crosses the rails: boards between them
  { const t = (PATH.reduce((best, p) => { const tt = (p[0] - T0[0]) * TD[0] + (p[1] - T0[1]) * TD[1], dd = Math.abs((p[0] - T0[0]) * -TD[1] + (p[1] - T0[1]) * TD[0]); return dd < best[1] ? [tt, dd] : best; }, [0, 99]))[0];
    fillQ([track(t - 1.0, -1.0), track(t + 1.0, -1.0), track(t + 1.0, 1.0), track(t - 1.0, 1.0)], C.woodL);
    g.strokeStyle = C.steelD; for (const s of [-0.55, 0.55]) { const a = track(t - 1.0, s), b = track(t + 1.0, s); g.beginPath(); g.moveTo(X(a[0]), Z(a[1])); g.lineTo(X(b[0]), Z(b[1])); g.stroke(); } }
  // a picnic cloth under the table
  torn([[TABLE[0] - 3.6, TABLE[1] - 1.5], [TABLE[0] + 3.7, TABLE[1] - 1.7], [TABLE[0] + 3.9, TABLE[1] + 1.7], [TABLE[0] - 3.4, TABLE[1] + 1.9]], '#e9dcc0', 'rgba(255,250,236,0.8)');
  }
  if (PLACE === 'tokyo') {
  // the road in front of the hotel, with a zebra crossing
  torn(ROAD, C.road);
  g.save(); g.beginPath(); ROAD.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.clip();
  for (let k = 0; k < 7; k++) { const x = 17.2 + k * 1.05; fillQ([[x, -2.4 - k * 0.26], [x + 0.6, -2.55 - k * 0.26], [x + 1.3, 6.4 - k * 0.26], [x + 0.7, 6.55 - k * 0.26]], P2.rgba(C.cream, 0.85)); }
  g.strokeStyle = P2.rgba(C.gold, 0.8); g.lineWidth = 0.14 * ppu; g.setLineDash([1.1 * ppu, 0.9 * ppu]); g.beginPath(); g.moveTo(X(25.4), Z(roadAt(25.4)[1])); g.lineTo(X(48), Z(roadAt(48)[1])); g.moveTo(X(-14), Z(roadAt(-14)[1])); g.lineTo(X(16), Z(roadAt(16)[1])); g.stroke(); g.setLineDash([]);
  g.restore();
  // the room: carpet, and a rug where they stand
  const floor = [room(W1 + 0.5, -0.4), room(-0.4, -0.4), room(-0.4, W2 + 0.4), room(W1 + 0.5, W2 + 0.4)];
  torn(floor, C.carpet);
  g.save(); g.beginPath(); floor.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z)))); g.closePath(); g.clip();
  for (let k = 0; k < 900; k++) { const p = room(r() * (W1 + 1), r() * (W2 + 1)); g.fillStyle = P2.rgba(r() < 0.5 ? '#b39b83' : '#d3c0aa', 0.5); g.beginPath(); g.ellipse(X(p[0]), Z(p[1]), 0.07 * ppu, 0.05 * ppu, 0, 0, 7); g.fill(); }
  g.restore();
  const [mx, mz] = room(5.4, 6.3);
  torn([[mx - 3.6, mz - 1.5], [mx + 3.6, mz - 1.8], [mx + 3.9, mz + 1.6], [mx - 3.4, mz + 1.8]], C.rug, 'rgba(250,235,210,0.8)');
  g.strokeStyle = P2.rgba(C.cream, 0.7); g.lineWidth = 0.1 * ppu;
  for (const k of [-1.1, 1.15]) { g.beginPath(); g.moveTo(X(mx - 3.2), Z(mz + k)); g.lineTo(X(mx + 3.4), Z(mz + k - 0.25)); g.stroke(); }
  }
  drifts((x, y) => { g.fillStyle = P2.rgba(r() < 0.6 ? '#b3b888' : '#f0e8c8', 0.6); g.beginPath(); g.ellipse(x, y, 1.6 + r() * 1.4, 1.1 + r(), r() * 3, 0, 7); g.fill(); }, { n: 5000 });
});

// ---- the pieces: each kind returns [outline, print] ------------------------------------------------------------------
const GREEN = { base: C.leaf, a: C.leafL, b: '#d8b94e', c: C.cream, limb: '#e9e0cc', shade: '#26351c' };
const MAPLE = { base: C.maple, a: C.mapleL, b: C.mapleD, c: C.gold, limb: C.woodD, shade: '#4a1a10' };
const K = {
  pine: () => { const h = between(7.2, 9.2), w = h * 0.5, n = 4;
    const tiers = Array.from({ length: n }, (_, i) => { const y0 = h * (0.16 + i * 0.19), tw = w * (1 - i * 0.2), th = h * 0.34; return [[-tw / 2, y0], [tw / 2, y0], [0, Math.min(h, y0 + th)]]; });
    const pts = P2.fromDrawing((g) => { rr(g, -w * 0.07, 0, w * 0.14, h * 0.3, 0); for (const t of tiers) D.poly(g, t); }, { w: w * 1.15, h: h * 1.04, name: 'pine' });
    return [pts, (P) => {
      P.gradient(P2.shade(C.pine, 0.08), P2.shade(C.pineD, -0.08), 0.5); P.felt();
      P.layer((g) => rr(g, -w * 0.07, 0, w * 0.14, h * 0.22, 0), C.woodD);
      tiers.forEach((t, i) => P.layer((g) => D.poly(g, t), i % 2 ? C.pine : C.pineD));
      P.layer((g) => { for (const [a, b] of tiers) { const y = a[1] + 0.12; for (let k = 0; k < 3; k++) { const x = a[0] + (b[0] - a[0]) * (0.25 + k * 0.25); P2.fillLeaf(g, x, y + 0.5, 0.9, PI / 2 + (k - 1) * 0.25, 0.4); } } }, C.leafL);
      P.innerShade('#1c3024', { alpha: 0.3, blurPx: 8 });
    }]; },
  tree: (pal) => { const h = between(6.2, 7.6), w = h * 0.7, r = P2.rng(Math.floor(rnd() * 9999));
    const blobs = Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * PI * 2; return [Math.cos(a) * w * 0.26 * (0.7 + r() * 0.5), h * 0.66 + Math.sin(a) * h * 0.17, w * (0.22 + r() * 0.08)]; });
    const leaves = Array.from({ length: 22 }, () => { const a = r() * PI * 2, k = 0.2 + r() * 0.78; return [Math.cos(a) * w * 0.4 * k, h * 0.66 + Math.sin(a) * h * 0.26 * k, w * 0.15 * (0.8 + r() * 0.4), r() * PI * 2, r()]; });
    const pts = P2.fromDrawing((g) => { rr(g, -w * 0.07, 0, w * 0.14, h * 0.6); D.ell(g, 0, h * 0.66, w * 0.36, h * 0.24); for (const [x, y, rad] of blobs) D.ell(g, x, y, rad, rad); }, { w: w * 1.2, h: h * 1.05, name: 'tree' });
    return [pts, (P) => {
      P.gradient(P2.shade(pal.base, 0.1), P2.shade(pal.base, -0.14), 0.5); P.felt();
      P.layer((g) => { P2.fillLimb(g, 0, 0, 0, h * 0.3, 0, h * 0.62, w * 0.14, w * 0.07);
        for (const s of [-1, 1]) P2.fillLimb(g, 0, h * 0.42, s * w * 0.12, h * 0.56, s * w * 0.26, h * 0.72, w * 0.06, w * 0.025); }, pal.limb);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t < 0.5) P2.fillLeaf(g, x, y, l, a, 0.42); }, pal.a);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.5 && t < 0.8) P2.fillLeaf(g, x, y, l, a, 0.42); }, pal.b);
      P.layer((g) => { for (const [x, y, l, a, t] of leaves) if (t >= 0.8) P2.fillLeaf(g, x, y, l * 0.8, a, 0.5); }, pal.c);
      P.innerShade(pal.shade, { alpha: 0.28, blurPx: 8 });
    }]; },
  bamboo: () => { const r = P2.rng(Math.floor(rnd() * 9999)); const S = Array.from({ length: 4 }, (_, i) => [-0.75 + i * 0.5 + (r() - 0.5) * 0.15, 4.8 + r() * 1.5]);
    return P2.drawnPiece((g, ink) => {
      for (const [x, h] of S) { g.fillStyle = ink(C.leaf); rr(g, x - 0.1, 0, 0.2, h, 0.05); g.fillStyle = ink(C.pineD, 'print'); for (let y = 0.9; y < h; y += 0.95) rr(g, x - 0.12, y, 0.24, 0.07, 0); }
      for (const [x, h] of S) for (let k = 0; k < 5; k++) { g.fillStyle = ink(k % 2 ? C.leafL : C.pine); P2.fillLeaf(g, x, h * (0.5 + k * 0.1), 0.95, (k % 2 ? 0.5 : PI - 0.5) + (r() - 0.5) * 0.5, 0.3); }
    }, { w: 4.0, h: 6.8, name: 'bamboo' }); },
  bush: (dots = [C.cream, C.gold]) => { const r = P2.rng(Math.floor(rnd() * 9999)); const tufts = Array.from({ length: 6 }, (_, i) => [-1.1 + i * 0.44, 0.7 + r() * 0.35, 0.5 + r() * 0.2]);
    const ds = Array.from({ length: 9 }, () => [-1.1 + r() * 2.2, 0.55 + r() * 0.75, r()]);
    return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.pineD); rr(g, -1.4, 0, 2.8, 0.6, 0.2); for (const [x, y, rad] of tufts) D.ell(g, x, y, rad, rad);
      g.fillStyle = ink(C.leaf); for (const [x, y, rad] of tufts) D.ell(g, x + 0.1, y - 0.08, rad * 0.68, rad * 0.68);
      for (const [x, y, t] of ds) { g.fillStyle = ink(t < 0.5 ? dots[0] : dots[1]); D.ell(g, x, y, dots[0] === C.cream ? 0.12 : 0.24, dots[0] === C.cream ? 0.12 : 0.22); }
    }, { w: 3.4, h: 1.9, name: 'bush' }); },
  rock: () => { const s = between(0.8, 1.25); return P2.drawnPiece((g, ink) => {
      g.fillStyle = ink(C.rockD); D.poly(g, [[-1.3 * s, 0], [1.4 * s, 0], [1.1 * s, 0.8 * s], [0.3 * s, 1.25 * s], [-0.8 * s, 1.0 * s]]);
      g.fillStyle = ink(C.rock); D.poly(g, [[-1.0 * s, 0.1], [0.2 * s, 0.1], [0.3 * s, 1.1 * s], [-0.7 * s, 0.9 * s]]);
      g.fillStyle = ink(C.leaf); D.ell(g, 0.7 * s, 0.22, 0.42 * s, 0.22);
    }, { w: 3.2, h: 1.8, name: 'rock' }); },
  hill: (w, h, col) => [arch(w, h, Math.min(h * 0.8, w * 0.3)), (P) => {
    P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.12), 0.5); P.marks('dab', { color: P2.shade(col, -0.25), alpha: 0.45, size: 0.09 }); P.felt();
    P.layer((g) => { for (let i = 0; i < Math.floor(w / 2.2); i++) D.poly(g, [[-w / 2 + 1 + i * 2.2, 0.2], [-w / 2 + 2.4 + i * 2.2, 0.2], [-w / 2 + 1.7 + i * 2.2, 1.9 + (i % 3) * 0.5]]); }, P2.shade(col, -0.22));
  }],
  fuji: () => { const w = 19, h = 8.2, pts = [[-w / 2, 0], [w / 2, 0], [w * 0.2, h * 0.62], [w * 0.075, h], [-w * 0.075, h], [-w * 0.2, h * 0.62]];
    return [pts, (P) => {
      P.gradient('#9fb1c6', '#7d93ad', 0.5); P.marks('dab', { color: '#62799a', alpha: 0.35, size: 0.1 }); P.felt();
      P.layer((g) => D.poly(g, [[-w * 0.075, h], [w * 0.075, h], [w * 0.2, h * 0.62], [w * 0.13, h * 0.55], [w * 0.07, h * 0.66], [0.2, h * 0.5], [-w * 0.06, h * 0.64], [-w * 0.13, h * 0.54], [-w * 0.2, h * 0.62]]), '#f6f1e6', { depth: 0.4 });
      P.layer((g) => { D.ell(g, -5.5, 0.9, 3.4, 0.8); D.ell(g, 4.8, 1.3, 3.0, 0.7); D.ell(g, -1, 0.5, 3.6, 0.6); }, '#f3ecdc', { depth: 0.4 });      // low cloud
    }]; },
  fence: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.straw); rr(g, -3, 0, 6, 2.2, 0.04);
    g.fillStyle = ink('#b08f52', 'print'); for (let x = -2.8; x < 3; x += 0.36) rr(g, x, 0, 0.05, 2.2, 0);
    g.fillStyle = ink(C.woodD); rr(g, -3, 0.5, 6, 0.14, 0); rr(g, -3, 1.6, 6, 0.14, 0); rr(g, -3.1, 0, 0.26, 2.5, 0.04); rr(g, 2.84, 0, 0.26, 2.5, 0.04);
  }, { w: 6.4, h: 2.6, name: 'fence' }),
  ryokan: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#efe3c8'); rr(g, -4, 0, 8, 3.5, 0.04);
    g.fillStyle = ink(C.woodD); for (const x of [-4, -1.45, 1.2, 3.75]) rr(g, x, 0, 0.25, 3.5, 0); rr(g, -4, 3.25, 8, 0.25, 0); rr(g, -4, 0, 8, 0.3, 0);
    g.fillStyle = ink(C.pane); rr(g, -3.6, 1.0, 1.95, 1.9, 0.03); rr(g, 1.65, 1.0, 1.95, 1.9, 0.03);
    g.fillStyle = ink(C.woodD, 'print'); for (const x0 of [-3.6, 1.65]) { for (let k = 1; k < 3; k++) rr(g, x0 + k * 0.65 - 0.03, 1.0, 0.06, 1.9, 0); rr(g, x0, 1.92, 1.95, 0.06, 0); }
    g.fillStyle = ink(C.ink); rr(g, -1.05, 0.3, 2.1, 2.5, 0.03);
    g.fillStyle = ink(C.coralD); rr(g, -1.05, 1.95, 2.1, 0.85, 0.02); txt(g, '湯', 0, 2.36, 0.6, ink(C.cream, 'print'));
    g.fillStyle = ink(C.slate); D.poly(g, [[-4.9, 3.5], [4.9, 3.5], [4.0, 4.8], [-4.0, 4.8]]);
    g.fillStyle = ink(C.slateD); rr(g, -3.7, 4.75, 7.4, 0.28, 0.08); rr(g, -4.9, 3.5, 9.8, 0.16, 0);
    g.fillStyle = ink(C.slateD, 'print'); for (let x = -3.6; x <= 3.6; x += 0.6) D.poly(g, [[x * 1.16 - 0.03, 3.66], [x * 1.16 + 0.03, 3.66], [x + 0.03, 4.75], [x - 0.03, 4.75]]);
  }, { w: 10.2, h: 5.2, name: 'ryokan' }), (g) => { rr(g, -3.6, 1.0, 1.95, 1.9, 0.03); rr(g, 1.65, 1.0, 1.95, 1.9, 0.03); }),
  lantern: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.rockD); rr(g, -0.45, 0, 0.9, 0.3, 0.05); rr(g, -0.18, 0.3, 0.36, 1.3, 0.04);
    g.fillStyle = ink(C.rock); rr(g, -0.5, 1.6, 1.0, 0.75, 0.06); g.fillStyle = ink(C.pane); rr(g, -0.27, 1.74, 0.54, 0.46, 0.04);
    g.fillStyle = ink(C.rockD); D.poly(g, [[-0.85, 2.35], [0.85, 2.35], [0.2, 2.95], [-0.2, 2.95]]); D.ell(g, 0, 3.05, 0.16, 0.16);
  }, { w: 1.8, h: 3.3, name: 'lantern' }), (g) => rr(g, -0.27, 1.74, 0.54, 0.46, 0.04)),
  bucket: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodL); D.poly(g, [[-0.55, 0.8], [0.55, 0.8], [0.45, 0], [-0.45, 0]]); g.fillStyle = ink(C.woodD, 'print'); rr(g, -0.52, 0.2, 1.04, 0.08, 0); rr(g, -0.54, 0.6, 1.08, 0.08, 0);
    g.fillStyle = ink(C.cream); rr(g, 0.7, 0, 1.0, 0.36, 0.1); g.fillStyle = ink(C.coral, 'print'); rr(g, 0.7, 0.14, 1.0, 0.07, 0);
  }, { w: 3.6, h: 1.0, name: 'bucket' }),
  buddha: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.rock); rr(g, -2.8, 0, 5.6, 0.7, 0.06); g.fillStyle = ink(C.rockD); D.ell(g, 0, 0.95, 2.6, 0.42);
    g.fillStyle = ink(C.bronze); D.ell(g, 0, 1.7, 2.45, 0.8); D.poly(g, [[-1.75, 1.6], [1.75, 1.6], [1.4, 4.2], [-1.4, 4.2]]); D.ell(g, 0, 4.15, 1.62, 0.72);
    rr(g, -1.08, 4.75, 0.22, 0.95, 0.1); rr(g, 0.86, 4.75, 0.22, 0.95, 0.1); D.ell(g, 0, 5.4, 0.95, 1.05); D.ell(g, 0, 6.42, 0.42, 0.3);
    g.fillStyle = ink(C.bronzeD); D.ell(g, 0, 2.15, 0.85, 0.3); D.poly(g, [[-1.4, 4.3], [-0.2, 3.0], [0.1, 3.0], [-1.0, 4.5]]); D.ell(g, 0, 6.05, 0.9, 0.36);
    g.fillStyle = ink(C.bronzeD, 'print'); rr(g, -0.52, 5.36, 0.36, 0.06, 0); rr(g, 0.16, 5.36, 0.36, 0.06, 0); rr(g, -0.16, 4.98, 0.32, 0.05, 0);
    for (const s of [-1, 1]) D.poly(g, [[s * 1.5, 1.9], [s * 1.56, 1.9], [s * 0.72, 3.4], [s * 0.66, 3.4]]);
    g.fillStyle = ink(C.gold, 'print'); D.ell(g, 0, 5.72, 0.07, 0.07);
  }, { w: 6.0, h: 7.0, name: 'buddha' }),
  torii: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.verm); rr(g, -1.9, 0, 0.42, 4.6, 0.04); rr(g, 1.48, 0, 0.42, 4.6, 0.04); rr(g, -2.35, 3.45, 4.7, 0.34, 0.03);
    D.poly(g, [[-2.9, 4.5], [2.9, 4.5], [3.25, 5.0], [-3.25, 5.0]]); rr(g, -0.14, 3.79, 0.28, 0.71, 0);
    g.fillStyle = ink(C.ink); D.poly(g, [[-3.25, 5.0], [3.25, 5.0], [3.42, 5.22], [-3.42, 5.22]]); rr(g, -2.0, 0, 0.62, 0.36, 0.03); rr(g, 1.38, 0, 0.62, 0.36, 0.03);
  }, { w: 7.0, h: 5.4, name: 'torii' }),
  tram: () => withGlow(P2.drawnPiece((g, ink) => {           // the 江之电, heading left
    g.fillStyle = ink(C.ink); for (const x of [-2.8, -1.9, 1.9, 2.8]) D.ell(g, x, 0.34, 0.34, 0.34); rr(g, -3.4, 0.3, 6.8, 0.3, 0.05);
    g.fillStyle = ink(C.tram); rr(g, -3.9, 0.5, 7.8, 1.35, 0.2);
    g.fillStyle = ink(C.cream); rr(g, -3.9, 1.7, 7.8, 1.3, 0.28);
    g.fillStyle = ink(C.glass); for (let i = 0; i < 5; i++) rr(g, -3.5 + i * 1.44, 1.85, 1.15, 0.85, 0.06);
    g.fillStyle = ink(C.tramD); rr(g, -0.52, 0.55, 0.9, 2.2, 0.05); g.fillStyle = ink(C.glass, 'print'); rr(g, -0.4, 1.7, 0.66, 0.9, 0.04);
    g.fillStyle = ink(C.steelD); rr(g, -3.6, 2.98, 7.2, 0.16, 0.05); rr(g, -1.2, 3.14, 0.9, 0.16, 0.03);
    g.fillStyle = ink(C.ink, 'print'); D.poly(g, [[0.6, 3.14], [0.7, 3.14], [1.5, 3.85], [1.4, 3.85]]); D.poly(g, [[2.2, 3.14], [2.3, 3.14], [1.5, 3.85], [1.4, 3.85]]); rr(g, 0.9, 3.82, 1.1, 0.07, 0);
    g.fillStyle = ink(C.gold, 'print'); rr(g, -3.8, 1.56, 7.6, 0.1, 0);
    g.fillStyle = ink(C.pane); D.ell(g, -3.62, 1.0, 0.17, 0.17);
  }, { w: 8.2, h: 4.0, name: 'tram' }), (g) => D.ell(g, -3.62, 1.0, 0.17, 0.17)),
  crossing: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.gold); rr(g, -0.11, 0, 0.22, 3.9, 0.03); g.fillStyle = ink(C.ink, 'print'); for (let y = 0.3; y < 2.0; y += 0.6) rr(g, -0.11, y, 0.22, 0.28, 0);
    g.fillStyle = ink(C.gold); D.poly(g, [[-0.95, 3.0], [-0.8, 2.85], [0.95, 3.85], [0.8, 4.0]]); D.poly(g, [[0.95, 3.0], [0.8, 2.85], [-0.95, 3.85], [-0.8, 4.0]]);
    g.fillStyle = ink(C.ink); rr(g, -0.8, 2.15, 1.6, 0.5, 0.12); g.fillStyle = ink(C.verm); D.ell(g, -0.48, 2.4, 0.18, 0.18); D.ell(g, 0.48, 2.4, 0.18, 0.18);
  }, { w: 2.2, h: 4.1, name: 'crossing' }), (g) => { D.ell(g, -0.48, 2.4, 0.18, 0.18); D.ell(g, 0.48, 2.4, 0.18, 0.18); }),
  stall: () => withGlow(P2.drawnPiece((g, ink) => {          // the 海鮮丼 shop
    g.fillStyle = ink('#efe3c8'); rr(g, -3, 0, 6, 3.7, 0.04);
    g.fillStyle = ink(C.pane); rr(g, -2.5, 1.2, 5.0, 1.4, 0.03);
    g.fillStyle = ink(C.woodD); rr(g, -3, 0, 0.3, 3.7, 0); rr(g, 2.7, 0, 0.3, 3.7, 0); rr(g, -3, 0, 6, 0.3, 0);
    g.fillStyle = ink(C.woodL); rr(g, -2.75, 0.95, 5.5, 0.3, 0.04);
    g.fillStyle = ink(C.ink, 'print'); for (const x of [-1.6, -0.2, 1.3]) { rr(g, x, 1.25, 0.5, 0.4, 0.08); }                // pots and bottles on the counter
    g.fillStyle = ink(C.navy); rr(g, -2.5, 2.4, 5.0, 1.05, 0.02); g.fillStyle = ink(C.pane, 'print'); for (const x of [-0.85, 0.85]) rr(g, x - 0.02, 2.4, 0.04, 0.5, 0);
    txt(g, '海鮮丼', 0, 2.98, 0.62, ink(C.cream, 'print'));
    g.fillStyle = ink(C.slate); D.poly(g, [[-3.6, 3.7], [3.6, 3.7], [3.0, 4.7], [-3.0, 4.7]]); g.fillStyle = ink(C.slateD); rr(g, -3.6, 3.7, 7.2, 0.15, 0);
    g.fillStyle = ink(C.verm); D.ell(g, 3.25, 2.6, 0.36, 0.52); g.fillStyle = ink(C.ink); rr(g, 3.1, 3.08, 0.3, 0.1, 0); rr(g, 3.1, 2.02, 0.3, 0.1, 0); txt(g, '酒', 3.25, 2.6, 0.36, ink(C.cream, 'print'));
  }, { w: 7.6, h: 4.8, name: 'stall' }), (g) => { rr(g, -2.5, 1.2, 5.0, 1.2, 0.03); D.ell(g, 3.25, 2.6, 0.3, 0.44); }),
  // the table: two beers, two bowls of 海鲜丼
  feast: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -2.0, 0, 0.34, 1.0, 0.05); rr(g, 1.66, 0, 0.34, 1.0, 0.05);
    g.fillStyle = ink(C.woodL); rr(g, -2.4, 0.9, 4.8, 0.36, 0.1);
    for (const x of [-1.95, 1.95]) {                                                                          // beer: a mug, a head of foam
      g.fillStyle = ink(C.gold); rr(g, x - 0.28, 1.26, 0.56, 0.78, 0.06); g.fillStyle = ink(C.glass, 'print'); rr(g, x - 0.2, 1.34, 0.1, 0.56, 0.03);
      g.fillStyle = ink(C.cream); D.ell(g, x, 2.08, 0.34, 0.17); D.ell(g, x - 0.16, 2.16, 0.18, 0.13); D.ell(g, x + 0.14, 2.18, 0.16, 0.12);
      g.fillStyle = ink(C.gold); const s = x < 0 ? -1 : 1; rr(g, x + s * 0.28 - (s < 0 ? 0.2 : 0), 1.45, 0.2, 0.4, 0.08); }
    for (const x of [-0.8, 0.8]) {                                                                            // 海鲜丼: rice, tuna, salmon, roe, a leaf
      g.fillStyle = ink(C.ink); D.poly(g, [[x - 0.66, 1.8], [x + 0.66, 1.8], [x + 0.42, 1.26], [x - 0.42, 1.26]]);
      g.fillStyle = ink(C.verm, 'print'); rr(g, x - 0.56, 1.62, 1.12, 0.06, 0);
      g.fillStyle = ink('#f7f1e4'); D.ell(g, x, 1.82, 0.6, 0.17);
      g.fillStyle = ink(C.coralD); D.ell(g, x - 0.28, 1.93, 0.22, 0.12); g.fillStyle = ink('#f08a4b'); D.ell(g, x + 0.14, 1.96, 0.22, 0.12);
      g.fillStyle = ink(C.gold); D.ell(g, x + 0.4, 1.9, 0.12, 0.09); g.fillStyle = ink(C.leafL); D.ell(g, x - 0.04, 2.02, 0.13, 0.08); }
  }, { w: 5.0, h: 2.5, name: 'feast' }),
  surfboard: (col) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(col); D.ell(g, 0, 1.7, 0.5, 1.7); g.fillStyle = ink(C.cream, 'print'); rr(g, -0.04, 0.2, 0.08, 3.0, 0); g.fillStyle = ink(C.sand); D.ell(g, 0, 0.1, 0.7, 0.16);
  }, { w: 1.5, h: 3.5, name: 'surfboard' }),
  sailboat: (sail) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.foam); rr(g, -1.9, 0, 3.8, 0.22, 0.1);
    g.fillStyle = ink(C.woodD); D.poly(g, [[-1.8, 0.75], [1.8, 0.75], [1.3, 0.15], [-1.3, 0.15]]); rr(g, -0.08, 0.7, 0.16, 3.9, 0.03);
    g.fillStyle = ink(C.cream); D.poly(g, [[0.12, 0.95], [0.12, 4.5], [1.7, 0.95]]);
    g.fillStyle = ink(sail); D.poly(g, [[-0.12, 0.95], [-0.12, 3.9], [-1.4, 0.95]]);
  }, { w: 4.0, h: 4.8, name: 'sailboat' }),
  // 东京: wall 1, the long one, with the window on the city
  wallA: () => [P2.shape.rect(W1, 6.6), (P) => { const w = W1 / 2;
    P.gradient(P2.shade(C.wall, 0.06), P2.shade(C.wall, -0.1), 0.5); P.marks('panel', { color: C.wallD, alpha: 0.3, size: 0.2 }); P.felt();
    P.layer((g) => rr(g, -w, 0, W1, 0.5, 0), C.woodD);
    P.layer((g) => rr(g, -4.9, 1.3, 7.3, 4.5, 0.08), '#f0e6d2');                                             // window frame
    P.layer((g) => rr(g, -4.7, 1.5, 6.9, 4.1, 0.04), C.navy, { depth: 0.5 });
    P.draw((g) => {                                                                                          // the city in the glass
      g.fillStyle = C.navyD; for (const [x, bw, bh] of [[-4.6, 1.0, 1.9], [-3.5, 0.8, 2.7], [-2.6, 1.1, 1.5], [-1.4, 0.9, 2.3], [0.9, 1.0, 1.7], [1.4, 0.8, 2.6]]) rr(g, x, 1.5, bw, bh, 0);
      g.fillStyle = C.coral; D.poly(g, [[-0.55, 1.5], [0.35, 1.5], [0.0, 3.3], [-0.06, 4.9], [-0.14, 4.9], [-0.2, 3.3]]);
      g.fillStyle = C.cream; rr(g, -0.34, 2.75, 0.48, 0.12, 0); rr(g, -0.24, 3.6, 0.28, 0.1, 0); D.ell(g, 1.5, 4.9, 0.3, 0.3);
      g.fillStyle = C.pane; for (const [x, bw, bh] of [[-4.6, 1.0, 1.9], [-3.5, 0.8, 2.7], [-2.6, 1.1, 1.5], [-1.4, 0.9, 2.3], [0.9, 1.0, 1.7], [1.4, 0.8, 2.6]])
        for (let y = 1.75; y < 1.5 + bh - 0.2; y += 0.34) for (let xx = x + 0.14; xx < x + bw - 0.15; xx += 0.26) if (((xx * 7.3 + y * 5.1) % 1 + 1) % 1 < 0.6) rr(g, xx, y, 0.12, 0.14, 0);
    });
    P.layer((g) => { rr(g, -1.3, 1.5, 0.12, 4.1, 0); rr(g, -4.7, 3.5, 6.9, 0.1, 0); }, '#f0e6d2', { depth: 0.3, shadow: 0 });
    P.layer((g) => { D.poly(g, [[-5.3, 6.0], [-4.3, 6.0], [-4.0, 1.0], [-5.3, 1.0]]); D.poly(g, [[2.7, 6.0], [1.7, 6.0], [1.4, 1.0], [2.7, 1.0]]); }, '#b9705c', { depth: 0.6 });   // curtains
    P.layer((g) => rr(g, -5.4, 5.95, 8.2, 0.18, 0.05), C.woodD, { depth: 0.6 });
    P.layer((g) => rr(g, 3.3, 2.7, 1.7, 2.1, 0.06), C.woodD); P.layer((g) => rr(g, 3.45, 2.85, 1.4, 1.8, 0.04), C.cream, { depth: 0.4 });
    P.draw((g) => { g.fillStyle = '#8ea3b8'; D.poly(g, [[3.55, 2.95], [4.75, 2.95], [4.3, 4.0], [4.0, 4.0]]); g.fillStyle = '#f6f1e6'; D.poly(g, [[4.0, 4.0], [4.3, 4.0], [4.42, 3.72], [3.88, 3.72]]); });   // a print of Fuji
    P.innerShade('#3a2416', { alpha: 0.26, blurPx: 10 });
    glowOn(P, (g) => { for (const [x, bw, bh] of [[-4.6, 1.0, 1.9], [-3.5, 0.8, 2.7], [-2.6, 1.1, 1.5], [-1.4, 0.9, 2.3], [0.9, 1.0, 1.7], [1.4, 0.8, 2.6]])
        for (let y = 1.75; y < 1.5 + bh - 0.2; y += 0.34) for (let xx = x + 0.14; xx < x + bw - 0.15; xx += 0.26) if (((xx * 7.3 + y * 5.1) % 1 + 1) % 1 < 0.6) rr(g, xx, y, 0.12, 0.14, 0);
      D.poly(g, [[-0.55, 1.5], [0.35, 1.5], [0.0, 3.3], [-0.06, 4.9], [-0.14, 4.9], [-0.2, 3.3]]); D.ell(g, 1.5, 4.9, 0.3, 0.3); });
  }],
  // wall 2: the door, a mirror, a wall light, his jacket on a hook
  wallB: () => [P2.shape.rect(W2, 6.6), (P) => {
    P.gradient(P2.shade(C.wallD, 0.08), P2.shade(C.wallD, -0.1), 0.5); P.marks('panel', { color: '#b39b83', alpha: 0.3, size: 0.2 }); P.felt();
    P.layer((g) => rr(g, -4.5, 0, 9, 0.5, 0), C.woodD);
    P.layer((g) => rr(g, 1.7, 0, 2.3, 4.9, 0.08), C.wood); P.layer((g) => rr(g, 1.95, 0.4, 1.8, 4.2, 0.05), C.woodL, { depth: 0.3 });
    P.layer((g) => D.ell(g, 2.05, 2.3, 0.15, 0.15), C.gold, { depth: 0.4 });
    P.layer((g) => rr(g, -3.9, 1.5, 2.0, 3.8, 0.4), C.woodD); P.layer((g) => rr(g, -3.72, 1.68, 1.64, 3.44, 0.3), C.glass, { depth: 0.4 });
    P.draw((g) => { g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 0.08; g.beginPath(); g.moveTo(-3.4, 4.6); g.lineTo(-2.6, 3.6); g.moveTo(-3.3, 3.9); g.lineTo(-2.9, 3.4); g.stroke(); });
    P.layer((g) => D.poly(g, [[-0.9, 4.9], [0.1, 4.9], [-0.1, 4.2], [-0.7, 4.2]]), C.pane, { depth: 0.6 });   // wall light
    P.layer((g) => rr(g, 0.5, 4.3, 0.9, 0.14, 0.04), C.woodD);
    P.layer((g) => D.poly(g, [[0.55, 4.3], [1.35, 4.3], [1.5, 1.9], [0.4, 1.9]]), '#2f2a2c', { depth: 0.5 });  // his black jacket
    P.innerShade('#3a2416', { alpha: 0.24, blurPx: 10 });
    glowOn(P, (g) => D.poly(g, [[-0.9, 4.9], [0.1, 4.9], [-0.1, 4.2], [-0.7, 4.2]]));
  }],
  bed: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, 2.2, 0, 0.36, 2.7, 0.1); rr(g, -2.6, 0, 0.26, 0.5, 0.03); rr(g, 2.0, 0, 0.26, 0.5, 0.03);
    g.fillStyle = ink(C.wood); rr(g, -2.75, 0.35, 5.0, 0.45, 0.06);
    g.fillStyle = ink('#f7f1e4'); rr(g, -2.7, 0.78, 4.9, 0.62, 0.2);
    g.fillStyle = ink('#efe6d6'); D.poly(g, [[-2.75, 0.6], [0.9, 0.6], [1.05, 1.62], [-2.6, 1.62]]);
    g.fillStyle = ink(C.rug); D.poly(g, [[-2.75, 0.6], [-1.3, 0.6], [-1.2, 1.64], [-2.62, 1.64]]);
    g.fillStyle = ink(C.cream, 'print'); rr(g, -2.6, 1.1, 1.3, 0.07, 0);
    g.fillStyle = ink('#fbf6ea'); D.ell(g, 1.55, 1.62, 0.62, 0.3); D.ell(g, 1.5, 1.98, 0.56, 0.26);
  }, { w: 5.8, h: 2.9, name: 'bed' }),
  nightstand: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.woodD); rr(g, -0.6, 0, 1.2, 1.2, 0.05); g.fillStyle = ink(C.woodL, 'print'); rr(g, -0.45, 0.5, 0.9, 0.08, 0); rr(g, -0.1, 0.78, 0.2, 0.08, 0);
    g.fillStyle = ink(C.ink); rr(g, -0.07, 1.2, 0.14, 0.7, 0.02); rr(g, -0.26, 1.2, 0.52, 0.1, 0.03);
    g.fillStyle = ink(C.pane); D.poly(g, [[-0.6, 1.85], [0.6, 1.85], [0.36, 2.7], [-0.36, 2.7]]);
  }, { w: 1.5, h: 2.8, name: 'nightstand' }), (g) => D.poly(g, [[-0.6, 1.85], [0.6, 1.85], [0.36, 2.7], [-0.36, 2.7]])),
  bags: () => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.rug); rr(g, -1.1, 0, 1.3, 1.7, 0.14); g.fillStyle = ink(C.steel); rr(g, -0.75, 1.65, 0.6, 0.4, 0.08);
    g.fillStyle = ink(C.coral); rr(g, 0.1, 0, 1.3, 0.85, 0.3); g.fillStyle = ink(C.cream, 'print'); rr(g, -0.9, 0.7, 0.9, 0.1); rr(g, 0.3, 0.4, 0.9, 0.08);
  }, { w: 2.6, h: 2.1, name: 'bags' }),
  // the city behind the room
  tower: (w, h, col, seed) => { const r = P2.rng(seed), cols = Math.max(2, Math.floor((w - 0.5) / 0.62)), rows = Math.floor((h - 1.0) / 0.72);
    const lit = Array.from({ length: cols * rows }, () => r() < 0.55), gap = (w - 0.5) / cols;
    const panes = (g) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (lit[j * cols + i]) rr(g, -w / 2 + 0.25 + i * gap + gap * 0.18, 0.6 + j * 0.72, gap * 0.64, 0.4, 0.02); };
    return [P2.shape.rect(w, h), (P) => { P.gradient(P2.shade(col, 0.08), P2.shade(col, -0.14), 0.5); P.felt();
      P.layer((g) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (!lit[j * cols + i]) rr(g, -w / 2 + 0.25 + i * gap + gap * 0.18, 0.6 + j * 0.72, gap * 0.64, 0.4, 0.02); }, P2.shade(col, -0.3), { depth: 0.2, shadow: 0 });
      P.layer(panes, C.pane, { depth: 0.2, shadow: 0 }); P.layer((g) => rr(g, -w / 2, h - 0.25, w, 0.25, 0), P2.shade(col, -0.3));
      glowOn(P, panes); }]; },
  tokyoTower: () => { const h = 15, at = (y) => (y < 5.2 ? 2.4 - (1.45 * y) / 5.2 : y < 9.6 ? 0.95 - (0.45 * (y - 5.2)) / 4.4 : 0.5 - (0.36 * (y - 9.6)) / (h - 9.6));
    const band = (y0, y1) => [[-at(y0), y0], [at(y0), y0], [at(y1), y1], [-at(y1), y1]];
    const pts = [[-2.4, 0], [2.4, 0], [0.95, 5.2], [0.5, 9.6], [0.14, h], [-0.14, h], [-0.5, 9.6], [-0.95, 5.2]];
    return [pts, (P) => {
      P.gradient(P2.shade(C.coral, 0.1), P2.shade(C.coral, -0.1), 0.5); P.felt();
      for (const [y0, y1] of [[2.2, 3.4], [6.6, 7.8], [10.8, 11.8], [13.0, 13.9]]) P.layer((g) => D.poly(g, band(y0, y1)), '#f6efe0', { depth: 0.2, shadow: 0 });
      P.layer((g) => D.poly(g, [[-1.5, 0], [1.5, 0], [0.5, 2.0], [0, 2.3], [-0.5, 2.0]]), C.coralD);                // the arch between its legs
      P.draw((g) => { g.strokeStyle = P2.rgba(C.coralD, 0.75); g.lineWidth = 0.07;
        for (let y = 0.4; y < 13; y += 0.9) { const a = at(y), b = at(y + 0.9); g.beginPath(); g.moveTo(-a, y); g.lineTo(b, y + 0.9); g.moveTo(a, y); g.lineTo(-b, y + 0.9); g.stroke(); } });
      P.layer((g) => { rr(g, -1.25, 5.0, 2.5, 0.62, 0.05); rr(g, -0.7, 9.4, 1.4, 0.42, 0.05); }, C.cream, { depth: 0.5 });
      P.layer((g) => { rr(g, -1.1, 5.18, 2.2, 0.22, 0); rr(g, -0.58, 9.52, 1.16, 0.16, 0); }, C.pane, { depth: 0.3, shadow: 0 });
      glowOn(P, (g) => { D.poly(g, pts); }, '#3d3d3d'); glowOn(P, (g) => { rr(g, -1.1, 5.18, 2.2, 0.22, 0); rr(g, -0.58, 9.52, 1.16, 0.16, 0); });
    }]; },
  vending: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.verm); rr(g, -0.85, 0, 1.7, 3.1, 0.08); g.fillStyle = ink('#fbf3df'); rr(g, -0.68, 1.35, 1.36, 1.5, 0.04);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ink([C.tram, C.gold, C.hyd, C.coral][(i + j) % 4], 'print'); rr(g, -0.56 + i * 0.3, 1.48 + j * 0.46, 0.18, 0.32, 0.03); }
    g.fillStyle = ink(C.ink); rr(g, -0.6, 0.3, 1.2, 0.34, 0.04); g.fillStyle = ink(C.cream, 'print'); rr(g, 0.4, 0.9, 0.2, 0.28, 0.03);
  }, { w: 1.9, h: 3.2, name: 'vending' }), (g) => rr(g, -0.68, 1.35, 1.36, 1.5, 0.04)),
  taxi: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.ink); D.ell(g, -1.5, 0.48, 0.5, 0.48); D.ell(g, 1.5, 0.48, 0.5, 0.48);
    g.fillStyle = ink('#2f3a4c'); D.poly(g, [[-2.6, 0.45], [2.6, 0.45], [2.6, 1.3], [1.7, 1.45], [1.1, 2.3], [-1.5, 2.3], [-2.1, 1.4], [-2.6, 1.3]]);
    g.fillStyle = ink(C.glass); D.poly(g, [[-1.75, 1.45], [-1.3, 2.1], [-0.25, 2.1], [-0.25, 1.45]]); D.poly(g, [[0, 1.45], [0, 2.1], [0.95, 2.1], [1.4, 1.45]]);
    g.fillStyle = ink(C.gold, 'print'); rr(g, -2.5, 0.92, 5.0, 0.12, 0); g.fillStyle = ink(C.steel, 'print'); D.ell(g, -1.5, 0.48, 0.2, 0.2); D.ell(g, 1.5, 0.48, 0.2, 0.2);
    g.fillStyle = ink(C.pane); rr(g, -0.5, 2.3, 0.8, 0.34, 0.1); rr(g, -2.6, 0.98, 0.26, 0.24, 0.06);
  }, { w: 5.4, h: 2.7, name: 'taxi' }), (g) => { rr(g, -0.5, 2.3, 0.8, 0.34, 0.1); rr(g, -2.6, 0.98, 0.26, 0.24, 0.06); }),
  streetLamp: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.steelD); rr(g, -0.1, 0, 0.2, 4.8, 0.04); rr(g, -0.36, 0, 0.72, 0.22, 0.06); rr(g, -0.1, 4.6, 1.2, 0.16, 0.05);
    g.fillStyle = ink(C.pane); rr(g, 0.6, 4.3, 0.56, 0.3, 0.1);
  }, { w: 2.6, h: 4.9, name: 'streetLamp' }), (g) => rr(g, 0.6, 4.3, 0.56, 0.3, 0.1)),
  // one paper heart on a wire, for the moment she says it
  heart: () => withGlow(P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.cream); rr(g, -0.035, 0, 0.07, 5.3, 0);
    g.fillStyle = ink(C.coral); D.ell(g, -0.32, 6.02, 0.4, 0.4); D.ell(g, 0.32, 6.02, 0.4, 0.4); D.poly(g, [[-0.7, 5.9], [0.7, 5.9], [0, 5.05]]);
    g.fillStyle = ink('#f6b0a0', 'print'); D.ell(g, -0.36, 6.14, 0.13, 0.1);
  }, { w: 1.7, h: 6.5, name: 'heart' }), (g) => { D.ell(g, -0.32, 6.02, 0.4, 0.4); D.ell(g, 0.32, 6.02, 0.4, 0.4); D.poly(g, [[-0.7, 5.9], [0.7, 5.9], [0, 5.05]]); }),
};

// pieces that move
K.cloud = (w = 5) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#f6f1e6'); D.ell(g, 0, 0.6, w * 0.5, 0.55); D.ell(g, -w * 0.2, 1.0, w * 0.22, 0.6); D.ell(g, w * 0.14, 1.15, w * 0.26, 0.75);
  g.fillStyle = ink('#e6dfd0', 'print'); D.ell(g, 0, 0.42, w * 0.4, 0.22);
}, { w: w * 1.1, h: 2.1, name: 'cloud' });
K.miniHeart = (col) => withGlow(P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(col); D.ell(g, -0.26, 0.62, 0.33, 0.33); D.ell(g, 0.26, 0.62, 0.33, 0.33); D.poly(g, [[-0.57, 0.52], [0.57, 0.52], [0, -0.02]]);
  g.fillStyle = ink('#f9c9bc', 'print'); D.ell(g, -0.3, 0.72, 0.1, 0.08);
}, { w: 1.3, h: 1.0, name: 'miniHeart' }), (g) => { D.ell(g, -0.26, 0.62, 0.33, 0.33); D.ell(g, 0.26, 0.62, 0.33, 0.33); });
K.house = (col, roof) => withGlow(P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(col); rr(g, -2.4, 0, 4.8, 3.0, 0.04);
  g.fillStyle = ink(C.pane); rr(g, -1.8, 1.1, 1.2, 1.1, 0.03); rr(g, 0.7, 1.1, 1.2, 1.1, 0.03);
  g.fillStyle = ink(C.woodD); rr(g, -0.45, 0, 0.9, 2.0, 0.03); rr(g, -2.4, 0, 4.8, 0.2, 0);
  g.fillStyle = ink(roof); D.poly(g, [[-3.0, 3.0], [3.0, 3.0], [2.2, 4.3], [-2.2, 4.3]]); g.fillStyle = ink(P2.shade(roof, -0.25)); rr(g, -3.0, 3.0, 6.0, 0.14, 0);
}, { w: 6.4, h: 4.5, name: 'house' }), (g) => { rr(g, -1.8, 1.1, 1.2, 1.1, 0.03); rr(g, 0.7, 1.1, 1.2, 1.1, 0.03); });

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 31, wind: [0.8, 0.3] });
const mid = (a, b, y = 2.3) => () => { const p = a.pos(), q = b.pos(); return [(p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2]; };
const filmRef = {};
let WIDE, SHOTS;

// ---- 伊豆: the spring, the inn, Fuji ---------------------------------------------------------------------------------------
if (PLACE === 'izu') {
  popup(...K.fuji(), { x: -21, z: -32.5, yaw: 0, res: 0.7 });
  [[-35, -33, 12, 3.4, '#8fa58a'], [-2, -33.5, 12, 3.8, '#9aa890'], [9, -34.5, 10, 3.2, '#86a08c'], [20, -32, 12, 3.6, '#93a78c']].forEach(([x, z, w, h, col]) => popup(...K.hill(w, h, col), { x, z, yaw: 0, res: 0.7 }));
  H.glowing(popup(...K.ryokan(), { x: -14.5, z: -26 }).group);
  popup(...K.fence(), { x: -17.2, z: -22.2 }); popup(...K.fence(), { x: -10.6, z: -22.4 });
  for (const [x, z, s] of [[-24, -24.5, 1.05], [-27.5, -17, 1], [-6, -28.5, 1.05], [-30, -9, 0.95], [-22.5, -30, 0.9], [4, -27, 1], [12, -23, 1.05], [-34, -22, 1], [15, -14, 0.95]]) popup(...K.pine(), { x, z, cross: true, sway: 0.4, scale: s });
  for (const [x, z, s] of [[-21.6, -19.2, 1.05], [-3.6, -24.6, 1], [-25.5, -12.6, 0.95], [-8.4, -30.5, 1.05], [5.5, -18.5, 1], [9.5, -9.5, 1.05], [-1.5, -20.5, 0.9]]) popup(...K.tree(MAPLE), { x, z, cross: true, sway: 0.5, scale: s });
  popup(...K.bamboo(), { x: -20.6, z: -23.6, sway: 0.5 }); popup(...K.bamboo(), { x: -6.6, z: -21.8, sway: 0.5 }); popup(...K.bamboo(), { x: 1.4, z: -15.2, sway: 0.5 });
  for (const [x, z] of [[-18.4, -19.4], [-14.2, -20.6], [-9.6, -19.8], [-19.6, -15.6], [-7.0, -18.4], [2.6, -11.4], [-24.5, -7.6]]) popup(...K.rock(), { x, z });
  for (const [x, z] of [[-1.5, -12.2], [6.4, -13.4], [-26, -9.4], [-21, -5.6], [3.2, -6.4]]) popup(...K.bush(), { x, z });
  { const h = popup(...K.lantern(), { x: -19.4, z: -13.4 }); H.glowing(h.group); H.lamp(-19.4, 2.0, -13.0, 0.7, 6); }
  { const h = popup(...K.lantern(), { x: -4.2, z: -13.6 }); H.glowing(h.group); H.lamp(-4.2, 2.0, -13.2, 0.7, 6); }
  popup(...K.bucket(), { x: -15.6, z: -13.2 });
  // the two walk along the pool, side by side, and turn back
  const g = person('georgeSide', -19, -11.4), c = person('cookieSide', -17.4, -10.8);
  const wg = walker(H, g, { path: [[-19, -11.4], [-13, -11.0], [-7.2, -11.8]], faces: -1, rest: [2.2, 2.2], delay: 1.2 });
  const wc = walker(H, c, { path: [[-17.4, -10.8], [-11.4, -10.4], [-5.6, -11.2]], faces: -1, rest: [2.2, 2.2], delay: 1.2 });
  // clouds pass Fuji
  [[-27, 5.6, 5, 0], [-15, 6.6, 4, 2], [-20, 4.4, 3.4, 4]].forEach(([x, y, w, ph]) => { const h = popup(...K.cloud(w), { x, z: -31.4, yaw: 0, order: 20 + ph }); h.group.position.y = y; drifter(H, h, { dx: 5, period: 26 + ph * 3, phase: ph, roll: 0.01 }); });
  life.fallers({ count: 30, cut: 'leaf', colors: [C.maple, C.mapleL, C.gold], size: [0.18, 0.26], land: 9 });
  life.flock({ size: 5, height: 3.4, colors: ['#f6f1e6', '#e9e2d4'] });
  life.puffs({ at: [[POOLC[0] - 2.4, 0.5, POOLC[1] - 0.4], [POOLC[0] + 0.4, 0.5, POOLC[1] + 0.8], [POOLC[0] + 2.6, 0.5, POOLC[1] - 0.8], [POOLC[0] - 0.6, 0.5, POOLC[1] - 1.2]],
    perEmitter: 4, life: 4.2, rise: 0.45, size: [0.3, 0.6], colors: ['#f8f4ea', '#efe9da'], night: 1 });
  WIDE = { t: [-12, 1.5, -19], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [-12.5, 2, -17], az: -5, pitch: 34, dist: 54, band: 0.42, blur: 10 },             // the whole spring
    { dur: 8, t: mid(wg, wc, 2.4), az: 7, pitch: 19, dist: 31, band: 0.3, blur: 12 },              // close: beside the two as they walk
    { dur: 7, t: [-14, 3.4, -22], az: -9, pitch: 24, dist: 44, band: 0.36, blur: 11 },             // over the water to the inn and Fuji
    { dur: 7, t: mid(wg, wc, 2.2), az: 3, pitch: 27, dist: 36, band: 0.32, blur: 12 },             // back to the two
    { dur: 8, t: [-12, 2.4, -19.5], az: 9, pitch: 41, dist: 60, band: 0.46, blur: 9 },             // crane up: all of it
  ];
}

// ---- 镰仓: the tram, the 海鮮丼 shop, the sea, the Buddha ------------------------------------------------------------------
if (PLACE === 'kamakura') {
  [[-26, -31, 13, 3.6, '#8fa58a'], [-8, -33, 12, 3.2, '#9aa890'], [16, -31, 13, 3.8, '#86a08c'], [30, -29, 10, 3.2, '#93a78c']].forEach(([x, z, w, h, col]) => popup(...K.hill(w, h, col), { x, z, yaw: 0, res: 0.7 }));
  popup(...K.buddha(), { x: 3.2, z: -22.5, scale: 1.25 });
  popup(...K.torii(), { x: 3.0, z: -16.2 });
  for (const [x, z, s] of [[-1.6, -20.5, 1], [8.2, -20.4, 0.95], [-9.5, -18.5, 1.05], [14.5, -15, 1], [21, -3.5, 1.05], [-17, -15.5, 0.95]]) popup(...K.tree(GREEN), { x, z, cross: true, sway: 0.5, scale: s });
  for (const [x, z, s] of [[-13, -24, 1], [-22, -20, 1.05], [12.5, -25, 1], [22, -19, 0.95], [-28, -15, 1]]) popup(...K.pine(), { x, z, cross: true, sway: 0.4, scale: s });
  H.glowing(popup(...K.house('#efe3c8', C.slate), { x: 13.5, z: -5.6 }).group); H.glowing(popup(...K.house('#e6d2b4', C.coralD), { x: 19.5, z: -13.2 }).group);
  H.glowing(popup(...K.house('#e9dcc0', C.tramD), { x: -15.5, z: -19.5 }).group);
  const tram = popup(...K.tram(), { x: track(11.5, 0)[0], z: track(11.5, 0)[1], yaw: TYAW }); H.glowing(tram.group);
  runner(H, tram, { from: track(R1 - 6, 0), to: track(R0 + 4, 0), dur: 9, every: 15, delay: 4, stop: [0.5, 2.6] });       // it comes from the right, waits, and goes
  { const [x, z] = track(24.4, 1.5); const h = popup(...K.crossing(), { x, z }); H.glowing(h.group); blinker(H, h.group, { period: 0.55 }); }
  H.glowing(popup(...K.stall(), { x: -3.2, z: -6.4 }).group); H.lamp(-3.2, 2.4, -5.6, 0.7, 7);
  for (const [x, z] of [[-11.6, -6.4], [1.6, -5.2], [-1.2, 1.6], [-10.4, 2.2], [5.2, -1.2], [8.6, 2.6], [1.8, -12.6], [11.5, -1.4], [16.5, 1.8], [9.5, -13.2], [-6.5, 5.6]]) popup(...K.bush([C.hyd, C.hydL]), { x, z });
  for (const [x, z] of [[3.6, 3.4], [-13.4, -7.6]]) popup(...K.rock(), { x, z });
  popup(...K.surfboard(C.coral), { x: -17.2, z: -1.6 }); popup(...K.surfboard(C.gold), { x: -16.2, z: -0.9, scale: 0.9 });
  drifter(H, popup(...K.sailboat(C.coral), { x: -27, z: 0.5 }), { dx: 4, dz: 1.2, period: 22, bob: 0.08, roll: 0.05 });
  drifter(H, popup(...K.sailboat(C.gold), { x: -24, z: 9, scale: 0.8 }), { dx: 3, dz: 1, period: 28, bob: 0.08, roll: 0.05, phase: 2 });
  // the two walk to the table from each side of the shop
  const g = person('george34', TABLE[0] - 2.1, TABLE[1] - 1.0), c = person('cookie34', TABLE[0] + 2.1, TABLE[1] - 0.6, { flip: true });
  const wg = walker(H, g, { path: [[-10.6, -8.2], [-9.4, -4.4], [TABLE[0] - 2.1, TABLE[1] - 1.0]], faces: 1, once: true, delay: 1.0, endFace: 1 });
  const wc = walker(H, c, { path: [[4.4, -4.0], [0.2, -2.6], [TABLE[0] + 2.1, TABLE[1] - 0.6]], faces: -1, once: true, delay: 1.6, endFace: -1 });
  popup(...K.feast(), { x: TABLE[0], z: TABLE[1] });
  life.fallers({ count: 10, cut: 'leaf', colors: [C.leafL, C.gold], size: [0.16, 0.22], land: 9 });
  life.flock({ size: 7, height: 3.6, colors: ['#f6f1e6', '#e9e2d4'] });
  life.puffs({ at: [[-4.4, 2.6, -6.0], [-2.0, 2.6, -6.0]], perEmitter: 3, life: 3.6, rise: 0.5, size: [0.22, 0.42], colors: ['#f8f4ea', '#efe9da'], night: 1 });
  WIDE = { t: [-4, 1.5, -8], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [-4.5, 2, -6], az: 4, pitch: 34, dist: 52, band: 0.42, blur: 10 },                // the town: rails, shop, table
    { dur: 8, t: mid(wg, wc, 2.2), az: -6, pitch: 19, dist: 29, band: 0.3, blur: 12 },             // close: the two at the table
    { dur: 8, t: [4, 2.6, -11], az: 10, pitch: 23, dist: 40, band: 0.34, blur: 11 },               // along the rails: the tram, the torii, the Buddha
    { dur: 7, t: mid(wg, wc, 2.0), az: 5, pitch: 26, dist: 34, band: 0.32, blur: 12 },             // back to the table
    { dur: 8, t: [-12, 2, -3], az: -10, pitch: 38, dist: 56, band: 0.44, blur: 9 },                // crane up over the sea
  ];
}

// ---- 东京: the hotel room, the city, and the two of them --------------------------------------------------------------------
if (PLACE === 'tokyo') {
  [[9.5, -26.5, 3.6, 9.5, '#5b6a8a', 3], [13.6, -28, 4.2, 12.5, '#48587c', 7], [18.2, -26, 3.4, 8.5, '#66739a', 11], [27.4, -24.5, 4.0, 11, '#52628a', 13], [31, -21, 3.4, 8, '#5f6e94', 17],
   [4.4, -25, 3.8, 10.5, '#52628a', 19], [-0.6, -22, 3.4, 7.5, '#66739a', 23], [-5.5, -24.5, 4, 9, '#5b6a8a', 29], [35.5, -24, 3.8, 9.5, '#48587c', 31], [40, -20, 3.4, 7.5, '#5f6e94', 37], [1.5, -14.5, 3.6, 6.5, '#5f6e94', 41], [36.5, -12, 3.4, 6, '#66739a', 43]]
    .forEach(([x, z, w, h, col, seed]) => H.glowing(popup(...K.tower(w, h, col, seed), { x, z, yaw: 0, res: 0.8 }).group));
  H.glowing(popup(...K.tokyoTower(), { x: 22.8, z: -24.5, scale: 0.9 }).group); H.lamp(22.8, 6, -24.6, 0.8, 9);
  const c1 = room(W1 / 2, 0), c2 = room(0, W2 / 2);
  H.glowing(popup(...K.wallA(), { x: c1[0], z: c1[1], yaw: Y1 }).group);
  H.glowing(popup(...K.wallB(), { x: c2[0], z: c2[1], yaw: Y2 }).group);
  const at = (a, b, kind, o = {}) => { const [x, z] = room(a, b); return popup(...kind, { x, z, ...o }); };
  at(7.6, 2.3, K.bed());
  { const h = at(10.4, 3.7, K.nightstand()); H.glowing(h.group); const [x, z] = room(10.4, 3.7); H.lamp(x, 2.6, z + 0.5, 0.9, 8); }
  at(0.9, 7.7, K.bags());
  H.glowing(popup(...K.vending(), { x: 24.2, z: -4.6 }).group); H.lamp(24.2, 2.2, -4.0, 0.5, 5);
  for (const [x, z, s] of [[5.5, -4.5, 1], [30.5, -9.5, 0.95], [-3, -3, 1.05], [38, -4, 1]]) popup(...K.tree(GREEN), { x, z, cross: true, sway: 0.5, scale: s });
  for (const x of [-4, 8.6, 32]) { const z = roadAt(x)[1] - 4.9; const h = popup(...K.streetLamp(), { x, z }); H.glowing(h.group); H.lamp(x + 0.8, 4.2, z + 0.3, 0.7, 7); }
  // taxis pass on the road
  { const yaw = Math.atan2(0.257, 1), mk = (dz) => { const h = popup(...K.taxi(), { x: 22.6, z: roadAt(22.6)[1] + dz, yaw }); H.glowing(h.group); return h; };
    const p = (x, dz) => [x, roadAt(x)[1] + dz];
    runner(H, mk(-2), { from: p(46, -2), to: p(-13, -2), dur: 8, every: 13, delay: 3, rock: 0.006 });
    runner(H, mk(2), { from: p(46, 2), to: p(-13, 2), dur: 9, every: 17, delay: 9, rock: 0.006 }); }
  // the confession: they walk to each other on the rug, she on the left; then the hearts
  SET = 'confess';
  const HERE = room(5.4, 6.3);
  const c = person('cookieSide', HERE[0] - 0.74, HERE[1], { flip: true }), g = person('georgeSide', HERE[0] + 0.74, HERE[1] + 0.04);
  const wc = walker(H, c, { path: [[HERE[0] - 5.2, HERE[1] + 2.4], [HERE[0] - 2.6, HERE[1] + 0.5], [HERE[0] - 0.74, HERE[1]]], faces: 1, once: true, delay: 2.4, speed: 1.5, endFace: 1 });
  const wg = walker(H, g, { path: [[HERE[0] + 4.6, HERE[1] + 1.2], [HERE[0] + 2.4, HERE[1] + 0.3], [HERE[0] + 0.74, HERE[1] + 0.04]], faces: -1, once: true, delay: 3.4, speed: 1.3, endFace: -1 });
  const heart = H.popup(...K.heart(), { x: HERE[0], z: HERE[1] - 0.7, order: 99 }); H.glowing(heart.group);
  const minis = [C.coral, '#f08a7a', C.verm, '#f6b0a0', C.coral].map((col, i) => { const h = H.popup(...K.miniHeart(col), { x: HERE[0], z: HERE[1] - 0.4, yaw: 0, order: 100 + i }); H.glowing(h.group); return h; });
  let met = false;
  const together = () => !!filmRef.film?.opened && wc.resting && wg.resting && Math.abs(wc.pos()[0] - wg.pos()[0]) < 1.7;
  poppers(H, minis, { at: [HERE[0], HERE[1]], y: 4.4, rise: 2.6, every: 0.8, spread: 1.0, active: together });
  H.onStep(() => { const now = together(); if (now !== met) { met = now; H.fold(heart, now, 0); for (const h of minis) H.fold(h, true, 0); } });
  life.flock({ size: 4, height: 5.2, colors: ['#cfd6e6', '#b9c2d8'] });
  WIDE = { t: [17, 1.5, -9], az: 0, pitch: 50, dist: 92, band: 0.2, blur: 16 };
  SHOTS = [
    { dur: 5, t: [16.5, 3, -9], az: 3, pitch: 32, dist: 54, band: 0.42, blur: 10 },                // the room in the city
    { dur: 9, t: mid(wc, wg, 2.5), az: -5, pitch: 17, dist: 27, band: 0.28, blur: 13 },            // close: the two as they meet
    { dur: 7, t: [18, 5, -16], az: 8, pitch: 20, dist: 42, band: 0.36, blur: 11 },                 // up the window to the tower
    { dur: 8, t: mid(wc, wg, 2.8), az: 4, pitch: 22, dist: 24, band: 0.26, blur: 13 },             // closer: the hearts
    { dur: 8, t: [17, 3, -10], az: -8, pitch: 38, dist: 58, band: 0.46, blur: 9 },                 // crane up: the street, the taxis
  ];
}
life.cloudShadows({ count: 2, alpha: 0.1 });
life.reset(H.target);
H.onStep((t, dt) => { life.update(dt, H.target); });
H.onRestart(() => life.reset(H.target));

// ---- the page plays: the cards rise as the camera dives; a click folds and raises them again ---------------------------------
const ORDER = [['main', 0, 1.8], ['confess', 1.4, 0.4]];   // set, start (s), spread (s)
function openAll() {
  for (const [set, t0, spread] of ORDER) { const hs = SETS[set].slice().sort((a, b) => a.order - b.order);
    hs.forEach((h, i) => H.fold(h, true, t0 + (i / Math.max(1, hs.length - 1)) * spread)); } }
function closeAll() {
  for (const [set, , spread] of ORDER) { const hs = SETS[set].slice().sort((a, b) => b.order - a.order);
    hs.forEach((h, i) => H.fold(h, false, (set === 'main' ? 0.35 : 0) + (i / Math.max(1, hs.length - 1)) * spread * 0.6)); } }
if (PLACE === 'tokyo') { let dusk = -1;                 // the evening follows the room: up = dusk, folded = day again
  const up = () => SETS.main.reduce((t, h) => t + h.p, 0) / SETS.main.length;
  H.onStep((t, dt) => { const want = up() > 0.4 ? 1 : 0, k = dusk < 0 ? 0 : Math.max(0, Math.min(1, dusk + Math.sign(want - dusk) * dt / 2.2));
    if (k !== dusk) { dusk = k; const e = k * k * (3 - 2 * k); H.mixMood('golden', 'dusk', e); life.setNight(e * 0.5); } }); }
H.cue(0, () => { for (const h of H.hinges) H.fold(h, false, 0); });
const film = filmRef.film = createFilm(H, { wide: WIDE, shots: SHOTS, open: openAll, close: closeAll });
window.__sets = () => Object.fromEntries(Object.entries(SETS).filter(([, hs]) => hs.length).map(([k, hs]) => [k, +(hs.reduce((t, h) => t + h.p, 0) / hs.length).toFixed(2)]));
window.__film = () => film.state;
H.start();
mountShell({ close: () => film.leave() });
let press = null;
H.renderer.domElement.addEventListener('pointerdown', (e) => { press = [e.clientX, e.clientY]; });
addEventListener('pointerup', (e) => { if (press && Math.hypot(e.clientX - press[0], e.clientY - press[1]) < 6) film.toggle(); press = null; });
