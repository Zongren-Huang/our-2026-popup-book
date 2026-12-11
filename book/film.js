// 《2026 的我们》 the film of a page: the camera's five beats and the things that keep moving (Reference Study, rules 2 to 5).
// Origin: Claude. Uses the kit's camera controller (motion.md 11) and moves pieces by their hinge group; the kit is not changed.
//
// createFilm(H, { wide, shots, open, close })
//   wide   the view from the table: the whole setting, small, seen through the well
//   shots  the views inside, in a loop. Each: { dur, t, az, pitch, dist, band, blur }: the camera travels to this view in `dur` seconds.
//          t = [x, y, z] the point it looks at, or a function that returns one (a shot that follows somebody);
//          az = degrees round that point (0 = from the reader's side), pitch = degrees down, dist = how far,
//          band / blur = the lens (a narrow band and a strong blur read as small and close)
//          until = a function: the shot stays (and still follows) until it returns true; cap = the caption while this shot is on;
//          enter = a function called each time the camera turns to this shot (a scene that starts again each time round)
//   loopFrom  after the last shot the loop goes on from this shot (the shots before it tell the way there, one time)
//   open / close  raise and fold the cards
// The camera never holds: it chases the shot's view through a soft filter and drifts a little on top.
import { table, setCaption } from './shell.js';

const Q = new URLSearchParams(location.search);
const smooth = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const F = ['x', 'y', 'z', 'az', 'pitch', 'dist', 'band', 'blur'];
const view = (s) => { const t = typeof s.t === 'function' ? s.t() : s.t; return { x: t[0], y: t[1], z: t[2], az: s.az ?? 0, pitch: s.pitch ?? 40, dist: s.dist ?? 50, band: s.band ?? 0.4, blur: s.blur ?? 11 }; };
const mix = (a, b, k) => { const o = {}; for (const f of F) o[f] = a[f] + (b[f] - a[f]) * k; return o; };

export function createFilm(H, { wide, shots, open, close, tableHold = 1.5, dive = 3.6, rise = 2.6, loopFrom = 0 }) {
  const KEY = Q.has('key') ? Number(Q.get('key')) : null;       // ?key=2 holds shot 2 (to tune a shot); ?key=-1 holds the table view
  let phase = 'table', t0 = 0, shot = 0, from = null, cur = null, k = 0, kFrom = 0, opened = false, capOf = -1;
  const next = (i) => (i + 1 < shots.length ? i + 1 : loopFrom);
  const cap = (i) => { if (i !== capOf) { capOf = i; if (shots[i].cap) setCaption(shots[i].cap); } };
  const want = (time) => {
    if (KEY != null) { k = KEY < 0 ? 0 : 1; if (KEY >= 0) cap(KEY % shots.length); return view(KEY < 0 ? wide : shots[KEY % shots.length]); }
    const u = time - t0;
    if (phase === 'table') { k = 0; if (u >= tableHold) { phase = 'dive'; t0 = time; opened = true; open(); } return view(wide); }
    if (phase === 'dive') { const e = smooth(u / dive); k = e; cap(0); if (u >= dive) { phase = 'in'; t0 = time; shot = 1 % shots.length; from = view(shots[0]); shots[shot].enter?.(); } return mix(view(wide), view(shots[0]), e); }
    if (phase === 'in') { const s = shots[shot]; k = 1;
      if (u > s.dur * 0.5) cap(shot);
      if (u >= s.dur && (!s.until || s.until())) { from = view(s); shot = next(shot); t0 = time; shots[shot].enter?.(); return from; }
      return mix(from, view(s), Math.min(1, u / s.dur)); }
    const e = smooth(u / rise); k = kFrom * (1 - e); return mix(from, view(wide), e);          // 'out': up to the table again
  };
  H.setCameraController((time, dt, ctx) => {
    const w = want(time);
    if (!cur) cur = { ...w };
    const a = 1 - Math.exp(-dt / (phase === 'in' ? 0.9 : 0.35));
    for (const f of F) cur[f] += (w[f] - cur[f]) * a;
    const az = (cur.az + Math.sin(time * 0.23) * 1.4) * Math.PI / 180, p = (cur.pitch + Math.sin(time * 0.31 + 1) * 0.5) * Math.PI / 180, d = cur.dist * (1 + Math.sin(time * 0.19 + 2) * 0.012);
    ctx.target.set(cur.x, cur.y, cur.z);
    ctx.camera.position.set(cur.x + Math.sin(az) * Math.cos(p) * d, cur.y + Math.sin(p) * d, cur.z + Math.cos(az) * Math.cos(p) * d);
    ctx.camera.lookAt(ctx.target);
    ctx.setFocus(cur.x, cur.y, cur.z);
    ctx.post.o.focusBand = cur.band; ctx.post.o.maxBlur = cur.blur;
    if (ctx.target.distanceTo(ctx.shadowAt) > 2) { ctx.shadowAt.copy(ctx.target); ctx.fitShadow(ctx.lights, ctx.shadowAt); }
    table.set(k);
  });
  const film = {
    get phase() { return phase; }, get opened() { return opened; }, get state() { return { phase, shot, k: +k.toFixed(2), ...Object.fromEntries(F.map((f) => [f, +(cur?.[f] ?? 0).toFixed(2)])) }; },
    /** fold the cards and lift the camera out of the well; returns the time it takes (ms) */
    leave() { if (phase === 'out') return 0; if (opened) close(); opened = false; from = { ...cur }; kFrom = k; phase = 'out'; t0 = H.time ?? film._time; return rise * 1000 + 150; },
    /** a click on the scene: fold flat, or rise again (the camera stays) */
    cutTo(i) { if (phase !== 'in' || !opened) return; from = { ...cur }; shot = i; t0 = film._time; shots[shot].enter?.(); },      // the camera turns to shot i now (a page's 下一幕)
    toggle() { if (phase !== 'in') return; (opened ? close : open)(); opened = !opened; if (opened && loopFrom) { from = { ...cur }; shot = 0; t0 = film._time; } },      // raised again: the story starts again
    _time: 0,
  };
  H.onStep((t) => { film._time = t; });
  return film;
}

// ---- things that move ---------------------------------------------------------------------------------------------------
// A piece moves by its hinge group (position, turn about y, roll about its feet); its fold stays the hinge's own.

/** walker: a person hops along a path (motion.md 8: a small hop for each step, a roll about the planted foot), rests, and
 *  comes back. path: [[x, z], ...]. faces: the side the cutout looks at when it is not turned (-1 left, +1 right); the
 *  card turns round (its back is the mirror print) when it walks the other way. once: walk the path one time and stay.
 *  stops: [{ i, leave, face }]: it waits at the path's point i until leave() is true (i = 0: it does not start before that).
 *  Returns { pos() } for a camera that follows. */
export function walker(H, h, { path, speed = 2.3, rest = [1.6, 3.2], faces = -1, hop = 0.2, stride = 0.85, once = false, delay = 0, endFace = null, stops = [] }) {
  const y0 = h.group.position.y, yaw0 = h.group.rotation.y, seg = [], P = path;
  let L = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push([L, d]); L += d; }
  const at = (s) => { let i = seg.findIndex(([a, d]) => s <= a + d); if (i < 0) i = seg.length - 1; const [a, d] = seg[i], u = d ? Math.max(0, Math.min(1, (s - a) / d)) : 0;
    return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u, Math.sign(P[i + 1][0] - P[i][0])]; };
  const ST = stops.map((st) => ({ ...st, s: st.i ? seg[st.i - 1][0] + seg[st.i - 1][1] : 0 }));
  let s = 0, dir = 1, wait = delay, face = faces, turn = 0, done = false, nextStop = 0, held = null;
  const reset = () => { s = 0; dir = 1; wait = delay; done = false; face = faces; turn = 0; nextStop = 0; held = null; };
  H.onStep((t, dt) => {
    if (h.p < 0.05) { reset(); const [x, z] = at(0.001); h.group.position.set(x, y0, z); h.group.rotation.set(0, yaw0, 0); return; }   // flat: back to the start
    if (!(h.p > 0.9 && (h.open || h.pending))) { h.group.rotation.z = 0; return; }                                                   // rising or folding: it stays where it is
    let moving = false;
    if (wait > 0) wait -= dt;
    else if (held) { if (held.leave()) held = null; }
    else if (!done) { s += dir * speed * dt; moving = true;
      const st = ST[nextStop];
      if (st && s >= st.s) { s = st.s; held = st; nextStop++; moving = false; if (st.face) face = st.face; }
      else if (s >= L || s <= 0) { s = Math.max(0, Math.min(L, s)); if (once) { done = true; if (endFace) face = endFace; } else { dir = -dir; wait = rest[0] + Math.random() * (rest[1] - rest[0]); } } }
    const [x, z, sx] = at(Math.max(0.001, Math.min(L - 0.001, s)));
    if (moving && sx * dir !== 0) face = sx * dir;
    const want = face === faces ? 0 : Math.PI; turn += Math.max(-dt * 9, Math.min(dt * 9, want - turn));       // a flip in about a third of a second
    const ph = (s / stride) * Math.PI;
    h.group.position.set(x, y0 + (moving ? hop * Math.abs(Math.sin(ph)) : 0.03 * (1 + Math.sin(t * 2.1 + yaw0 * 7 + P[0][0]))), z);
    h.group.rotation.y = yaw0 + turn;
    h.group.rotation.z = moving ? 0.045 * Math.sin(ph) : 0.014 * Math.sin(t * 1.3 + P[0][0]);
  });
  return { pos: () => [h.group.position.x, h.group.position.z], get resting() { return wait > 0 || done || !!held; }, get done() { return done; }, get stage() { return nextStop; } };
}

/** runner: a vehicle crosses from `from` to `to` in `dur` seconds, again every `every` seconds; out of sight between runs.
 *  stop: [u, seconds]: it waits at the point u (0..1) of its way. back: it returns the same way, turned round. */
export function runner(H, h, { from, to, dur = 7, every = 11, delay = 0, rock = 0.012, bob = 0, stop = null, back = false }) {
  const y0 = h.group.position.y, yaw0 = h.group.rotation.y, hold = stop ? stop[1] : 0, total = dur + hold;
  H.onStep((t) => {
    const cyc = Math.floor((t - delay) / every), u0 = (t - delay) - cyc * every;
    if (h.p < 0.05) { h.group.position.set(from[0], y0, from[1]); h.group.visible = true; return; }
    if (!(h.p > 0.9 && (h.open || h.pending))) return;
    if (t < delay || u0 > total) { h.group.visible = false; return; }
    let u = u0 / dur; if (stop) { const ts = stop[0] * dur; u = u0 < ts ? u0 / dur : u0 < ts + hold ? stop[0] : (u0 - hold) / dur; }
    const rev = back && cyc % 2 === 1, e = rev ? 1 - u : u;
    h.group.visible = true;
    h.group.position.set(from[0] + (to[0] - from[0]) * e, y0 + bob * Math.sin(t * 2.2), from[1] + (to[1] - from[1]) * e);
    h.group.rotation.y = yaw0 + (rev ? Math.PI : 0);
    h.group.rotation.z = rock * Math.sin(t * 9);
  });
}

/** drifter: a piece that slides to and fro for ever (a cloud, a boat): x and z swing round their place, with a slow bob. */
export function drifter(H, h, { dx = 3, dz = 0, period = 14, bob = 0.05, roll = 0.02, phase = 0 }) {
  const { x, y, z } = h.group.position;
  H.onStep((t) => { const a = (t / period) * Math.PI * 2 + phase;
    h.group.position.set(x + Math.sin(a) * dx, y + bob * Math.sin(t * 1.7 + phase), z + Math.cos(a) * dz); h.group.rotation.z = roll * Math.sin(t * 1.1 + phase); });
}

/** poppers: small cards (hearts) that pop in (motion.md 9: Pop), rise and go, one after the other, while active() is true.
 *  hs: the cards' hinge handles, standing; at: [x, z] where they start; height: how high they start and how far they rise. */
export function poppers(H, hs, { at, y = 4.6, rise = 2.4, life = 2.6, every = 0.9, spread = 0.9, active = () => true }) {
  const born = hs.map(() => -99), off = hs.map((_, i) => ((i * 0.618) % 1 - 0.5) * 2 * spread);
  let next = 0, n = 0;
  for (const h of hs) h.group.scale.setScalar(0.001);
  H.onStep((t) => {
    if (active() && t >= next) { born[n % hs.length] = t; n++; next = t + every * (0.7 + Math.random() * 0.6); }
    hs.forEach((h, i) => { const u = (t - born[i]) / life;
      if (u < 0 || u > 1) { h.group.scale.setScalar(0.001); return; }
      const pop = u < 0.09 ? (u / 0.09) * 1.25 : u < 0.14 ? 1.25 - ((u - 0.09) / 0.05) * 0.25 : u > 0.85 ? Math.max(0.001, (1 - u) / 0.15) : 1;
      h.group.scale.setScalar(Math.max(0.001, pop));
      h.group.position.set(at[0] + off[i] + Math.sin(t * 2 + i) * 0.12, y + rise * u, at[1] - 0.3 - i * 0.05); h.group.rotation.z = Math.sin(t * 1.6 + i * 2) * 0.12; });
  });
}

/** blinker: lit panes that go on and off (a crossing's two lamps, a sign). */
export function blinker(H, group, { period = 0.9, lo = 0.05, hi = 1.3, active = () => true }) {
  const sets = []; group.traverse((o) => { if (o.userData.setGlow) sets.push(o.userData.setGlow); });
  let was = null;
  H.onStep((t) => { const on = active() && Math.floor(t / period) % 2 === 0; if (on !== was) { was = on; for (const f of sets) f(on ? hi : lo); } });
}
