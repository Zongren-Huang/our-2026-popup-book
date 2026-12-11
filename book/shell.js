// 《2026 的我们》 the book's shell: which page is which, the paper table with its wells and red route, the caption strip and the two page tabs.
// One page = one outing: one well, one connected map. The places of one day stand on the same map and the camera travels between them;
// a new well opens only for a new outing. A scene file can hold more than one outing; `place` says which one this page builds.
// A scene calls mountShell({ close }) after H.start(); close() folds its world flat, lifts the camera out of the well and returns how long that takes (ms).
// Captions are PLACEHOLDERS until George writes his own.
export const PAGES = [
  { n: 1, file: './scene1.js', place: 'day', date: '5月1日', title: '串店 · 网吧 · KTV', ground: '#cfc3b6', tint: '#8f86a6' },
  { n: 2, file: './scene2.js', place: 'lake', date: 'Lake Geneva', title: '湖上 · 小木屋', ground: '#d3d2ae', tint: '#e3c9a0' },
  { n: 3, file: './scene3.js', place: 'japan', date: '日本', title: '伊豆 · 镰仓 · 东京', ground: '#ddd6b6', tint: '#e6cf9f' },
];
export const pageNumber = () => { const n = Number(new URLSearchParams(location.search).get('p')) || 1; return PAGES.some((p) => p.n === n) ? n : 1; };
export const PAGE = PAGES.find((p) => p.n === pageNumber());
const Q = new URLSearchParams(location.search), CAPTURE = Q.has('capture');

const CSS = `
.pb-ui { position: fixed; inset: 0; pointer-events: none; z-index: 30; font-family: "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif; color: #4a3020; }
.pb-cap { position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%) rotate(-0.6deg); background: #f6ecd6; padding: 9px 22px 10px;
  border-radius: 3px; box-shadow: 0 1px 0 #fffaf0 inset, 0 3px 10px rgba(58,36,18,.35); text-align: center; white-space: nowrap; opacity: 0; }
.pb-cap b { display: block; font-size: 17px; letter-spacing: .12em; }
.pb-cap span { font-size: 12px; letter-spacing: .08em; opacity: .7; }
.pb-tab { position: absolute; top: 50%; width: 46px; height: 92px; margin-top: -46px; border: 0; cursor: pointer; pointer-events: auto;
  background: #f6ecd6; color: #8a4a32; font-size: 24px; box-shadow: 0 1px 0 #fffaf0 inset, 0 3px 10px rgba(58,36,18,.35); transition: transform .18s; }
.pb-tab:focus-visible { outline: 2px solid #b8553e; outline-offset: 2px; }
.pb-prev { left: 0; border-radius: 0 10px 10px 0; } .pb-next { right: 0; border-radius: 10px 0 0 10px; }
.pb-prev:hover { transform: translateX(3px); } .pb-next:hover { transform: translateX(-3px); }
.pb-tab[disabled] { opacity: 0; pointer-events: none; }
.pb-hint { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); font-size: 13px; color: #6a4a34; opacity: .75; letter-spacing: .05em; }
.pb-skip { position: absolute; left: 50%; bottom: 84px; transform: translateX(-50%); border: 0; cursor: pointer; pointer-events: auto; background: #f6ecd6; color: #8a4a32;
  font: inherit; font-size: 13px; letter-spacing: .1em; padding: 6px 16px; border-radius: 14px; box-shadow: 0 1px 0 #fffaf0 inset, 0 2px 8px rgba(58,36,18,.3); }
.pb-skip:hover { background: #fff6e2; } .pb-skip[hidden] { display: none; }
.pb-count { position: absolute; right: 16px; bottom: 16px; font-size: 12px; color: #6a4a34; opacity: .75; }
.pb-table { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 20; pointer-events: none; }
.pb-table text { font-family: "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif; fill: #4a3020; text-anchor: middle; }
`;

// ---- the paper table: the book between scenes --------------------------------------------------------------------------
// One beige sheet over the whole screen with one round well cut in it; the scene shows through the well. table.set(k): k = 0 the
// camera is on the table (a small well, its tag below it), k = 1 it is inside the scene (the table is gone). table.slide(dir, done)
// moves along the red route to the next well. Drawn in a 1600 x 900 box that covers the screen.
const W = 1600, HH = 900, CX = 800, CY = 420, GAP = 1300, RX0 = 300, RX1 = 1500, RATIO = 0.56;
const HEART = 'M0 -5 C -7 -14 -20 -6 -13 5 L 0 17 L 13 5 C 20 -6 7 -14 0 -5 Z';
const STAR = 'M0 -13 L3.6 -4 L13 -4 L5.4 2 L8.2 11.5 L0 5.8 L-8.2 11.5 L-5.4 2 L-13 -4 L-3.6 -4 Z';
function mountTable() {
  const noop = { set() {}, slide(dir, done) { done(); } };
  if (CAPTURE || typeof document === 'undefined') return noop;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  document.body.style.background = PAGE.ground;                      // the well shows the scene's ground while the scene builds
  const i = PAGES.indexOf(PAGE), r = (() => { let s = 7 + PAGE.n * 13; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  const tag = (x, p) => `<g transform="translate(${x} ${CY + RX0 * RATIO + 62}) rotate(${p === PAGE ? -1.5 : 1.2})">
    <rect x="-118" y="-34" width="236" height="68" rx="4" fill="#f6ecd6" filter="url(#pb-drop)"/>
    <text y="-4" font-size="22" font-weight="700" letter-spacing="3">${p.date}</text><text y="22" font-size="14" letter-spacing="2" opacity=".7">${p.title}</text></g>`;
  const routeY = (x) => CY + 34 * Math.sin(x / 210) + 16 * Math.sin(x / 83 + 1);
  let route = ''; for (let x = -GAP * 1.6; x <= W + GAP * 0.6; x += 26) route += `${route ? 'L' : 'M'}${x} ${routeY(x).toFixed(1)}`;
  let pins = '';
  for (let k = 0; k < 26; k++) { const x = -GAP + r() * (W + GAP * 2 - 300), y = 60 + r() * 780, near = [-GAP, 0, GAP].some((d) => Math.hypot((x - CX - d) / 1.25, (y - CY) / 0.8) < 400);
    if (near) continue;
    pins += `<path d="${r() < 0.6 ? HEART : STAR}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(r() * 50 - 25).toFixed(0)}) scale(${(0.8 + r() * 0.7).toFixed(2)})"
      fill="${['#d9482f', '#e9b54a', '#f3e6cc', '#e08a8a'][Math.floor(r() * 4)]}" filter="url(#pb-drop)"/>`; }
  const other = (d, p) => !p ? '' : `<ellipse cx="${CX + d}" cy="${CY}" rx="${RX0}" ry="${RX0 * RATIO}" fill="${p.ground}"/>
    <ellipse cx="${CX + d}" cy="${CY}" rx="${RX0}" ry="${RX0 * RATIO}" fill="url(#pb-rim)"/>${tag(CX + d, p)}`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'pb-table'); svg.setAttribute('viewBox', `0 0 ${W} ${HH}`); svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.innerHTML = `<defs>
    <filter id="pb-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
      <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.24  0 0 0 0 0.14  0 0 0 0.5 -0.12"/></filter>
    <filter id="pb-fibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="9"/>
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.9  0 0 0 0.55 -0.2"/></filter>
    <filter id="pb-drop" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#3a2412" flood-opacity=".35"/></filter>
    <radialGradient id="pb-rim"><stop offset=".72" stop-color="#3a2412" stop-opacity="0"/><stop offset=".93" stop-color="#3a2412" stop-opacity=".16"/><stop offset="1" stop-color="#3a2412" stop-opacity=".5"/></radialGradient>
    <mask id="pb-hole" maskUnits="userSpaceOnUse" x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}">
      <rect x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}" fill="#fff"/><ellipse class="pb-h" cx="${CX}" cy="${CY}" fill="#000"/></mask></defs>
  <g class="pb-slide">
    <g mask="url(#pb-hole)">
      <rect x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}" fill="#e9dcc3"/>
      <rect x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}" filter="url(#pb-fibre)" opacity=".5"/>
      <rect x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}" filter="url(#pb-grain)" opacity=".6"/>
      <rect class="pb-tint" x="${-GAP * 2}" y="-400" width="${W + GAP * 4}" height="${HH + 800}" fill="${PAGE.tint}" opacity="0" style="mix-blend-mode:multiply"/>
      <path d="${route}" fill="none" stroke="#c9412c" stroke-width="5" stroke-linecap="round" stroke-dasharray="16 15" opacity=".9"/>
      ${pins}${other(-GAP, PAGES[i - 1])}${other(GAP, PAGES[i + 1])}
      <g class="pb-tag">${tag(CX, PAGE)}</g>
    </g>
    <ellipse class="pb-h pb-shade" cx="${CX}" cy="${CY}" fill="url(#pb-rim)"/>
    <ellipse class="pb-h pb-lip" cx="${CX}" cy="${CY}" fill="none" stroke="#fbf3e0" stroke-width="5"/>
  </g>`;
  document.body.append(svg);
  const holes = [...svg.querySelectorAll('.pb-h')], tint = svg.querySelector('.pb-tint'), tagEl = svg.querySelector('.pb-tag'), slideG = svg.querySelector('.pb-slide');
  const shade = svg.querySelector('.pb-shade'), lip = svg.querySelector('.pb-lip');
  let last = -1;
  const T = {
    k: 0,
    set(k) { k = Math.max(0, Math.min(1, k)); T.k = k; if (Math.abs(k - last) < 0.0005) return; last = k;
      svg.style.display = k >= 0.999 ? 'none' : '';
      const e = k * k * (3 - 2 * k), rx = RX0 * Math.pow(RX1 / RX0, e);              // the well grows by ratio: a dive, not a wipe
      for (const h of holes) { h.setAttribute('rx', rx.toFixed(1)); h.setAttribute('ry', (rx * RATIO).toFixed(1)); h.setAttribute('cy', (CY + 30 * e).toFixed(1)); }
      tint.setAttribute('opacity', (Math.min(1, k * 2.4) * 0.5).toFixed(3));
      tagEl.setAttribute('opacity', Math.max(0, 1 - k * 5).toFixed(3)); tagEl.setAttribute('transform', `translate(0 ${(rx - RX0) * RATIO})`);
      shade.setAttribute('opacity', (1 - e).toFixed(3)); lip.setAttribute('opacity', (1 - e).toFixed(3));
      document.querySelector('.pb-cap')?.style.setProperty('opacity', Math.max(0, k * 4 - 3).toFixed(3));
    },
    slide(dir, done) {                       // dir +1: to the next well on the right, -1: back to the one on the left
      svg.style.display = ''; const t0 = performance.now(), D = 1100;
      const step = (now) => { const u = Math.min(1, (now - t0) / D), e = u * u * u * (u * (u * 6 - 15) + 10);
        slideG.setAttribute('transform', `translate(${(-dir * GAP * e).toFixed(1)} 0)`);
        if (u < 1) requestAnimationFrame(step); else done(); };
      requestAnimationFrame(step);
    },
  };
  T.set(0);
  return T;
}
export const table = mountTable();
/** the caption's second line follows the camera: the place it is at now */
export function setCaption(title) { const el = typeof document !== 'undefined' && document.querySelector('.pb-cap span'); if (!el || el.textContent === title) return;
  el.style.transition = 'opacity .35s'; el.style.opacity = 0; setTimeout(() => { el.textContent = title; el.style.opacity = ''; }, 350); }

/** skip (optional): the page's own "go to its next place now"; the page hides `.pb-skip` itself when there is no next place */
export function mountShell({ close = () => 0, skip = null } = {}) {
  if (CAPTURE) return;      // review frames: the world only
  const i = PAGES.indexOf(PAGE), P = PAGE;
  document.title = `2026 的我们 · ${P.date}`;
  const ui = document.createElement('div'); ui.className = 'pb-ui';
  ui.innerHTML = `<div class="pb-hint">← → 翻页　　点一下 · 合上 / 打开这一页${skip ? '　　↓ 下一幕' : ''}</div>${skip ? '<button class="pb-skip">下一幕 ›</button>' : ''}
    <button class="pb-tab pb-prev" aria-label="上一页">‹</button><button class="pb-tab pb-next" aria-label="下一页">›</button>
    <div class="pb-cap"><b>${P.date}</b><span>${P.title}</span></div><div class="pb-count">${i + 1} / ${PAGES.length}</div>`;
  document.body.append(ui);
  let leaving = false;
  const go = (d) => { const to = PAGES[i + d]; if (!to || leaving) return; leaving = true;
    setTimeout(() => table.slide(d, () => { location.search = `?p=${to.n}`; }), close() || 0); };
  const prev = ui.querySelector('.pb-prev'), next = ui.querySelector('.pb-next');
  prev.disabled = i === 0; next.disabled = i === PAGES.length - 1;
  prev.onclick = () => go(-1); next.onclick = () => go(1);
  const btn = ui.querySelector('.pb-skip'), doSkip = () => { if (skip) skip(); };
  if (btn) btn.onclick = doSkip;
  addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowDown') { e.preventDefault(); doSkip(); } });
}
