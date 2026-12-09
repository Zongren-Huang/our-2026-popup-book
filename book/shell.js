// 《2026 的我们》 the book's shell: which page is which, the caption strip and the two page tabs.
// A scene calls mountShell({ page, close }) after H.start(); close() folds its world flat and returns how long that takes (ms).
// Captions are PLACEHOLDERS until George writes his own.
export const PAGES = [
  { n: 1, file: './scene1.js', date: '5月1日', title: '第一次约会' },
  { n: 2, file: './scene2.js', date: 'Lake Geneva', title: '湖边的周末' },
  { n: 3, file: './scene3.js', date: '日本', title: '伊豆 · 镰仓 · 东京' },
];
export const pageNumber = () => { const n = Number(new URLSearchParams(location.search).get('p')) || 1; return PAGES.some((p) => p.n === n) ? n : 1; };

const CSS = `
.pb-ui { position: fixed; inset: 0; pointer-events: none; font-family: "PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif; color: #4a3020; }
.pb-cap { position: absolute; left: 50%; bottom: 22px; transform: translateX(-50%) rotate(-0.6deg); background: #f6ecd6; padding: 9px 22px 10px;
  border-radius: 3px; box-shadow: 0 1px 0 #fffaf0 inset, 0 3px 10px rgba(58,36,18,.35); text-align: center; white-space: nowrap; }
.pb-cap b { display: block; font-size: 17px; letter-spacing: .12em; }
.pb-cap span { font-size: 12px; letter-spacing: .08em; opacity: .7; }
.pb-tab { position: absolute; top: 50%; width: 46px; height: 92px; margin-top: -46px; border: 0; cursor: pointer; pointer-events: auto;
  background: #f6ecd6; color: #8a4a32; font-size: 24px; box-shadow: 0 1px 0 #fffaf0 inset, 0 3px 10px rgba(58,36,18,.35); transition: transform .18s; }
.pb-tab:focus-visible { outline: 2px solid #b8553e; outline-offset: 2px; }
.pb-prev { left: 0; border-radius: 0 10px 10px 0; } .pb-next { right: 0; border-radius: 10px 0 0 10px; }
.pb-prev:hover { transform: translateX(3px); } .pb-next:hover { transform: translateX(-3px); }
.pb-tab[disabled] { opacity: 0; pointer-events: none; }
.pb-hint { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); font-size: 13px; color: #fff6e4; opacity: .8; letter-spacing: .05em; text-shadow: 0 1px 3px #3a2412; }
.pb-count { position: absolute; right: 16px; bottom: 16px; font-size: 12px; color: #fff6e4; opacity: .75; text-shadow: 0 1px 3px #3a2412; }
`;

export function mountShell({ page, close = () => 0 }) {
  if (new URLSearchParams(location.search).has('capture')) return;      // review frames: the world only
  const i = PAGES.findIndex((p) => p.n === page), P = PAGES[i];
  document.title = `2026 的我们 · ${P.date}`;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const ui = document.createElement('div'); ui.className = 'pb-ui';
  ui.innerHTML = `<div class="pb-hint">点一下 · 合上 / 打开这一页　　拖动 · 四处看看</div>
    <button class="pb-tab pb-prev" aria-label="上一页">‹</button><button class="pb-tab pb-next" aria-label="下一页">›</button>
    <div class="pb-cap"><b>${P.date}</b><span>${P.title}</span></div><div class="pb-count">${i + 1} / ${PAGES.length}</div>`;
  document.body.append(ui);
  let leaving = false;
  const go = (to) => { if (!to || leaving) return; leaving = true; setTimeout(() => { location.search = `?p=${to.n}`; }, close() || 0); };
  const prev = ui.querySelector('.pb-prev'), next = ui.querySelector('.pb-next');
  prev.disabled = i === 0; next.disabled = i === PAGES.length - 1;
  prev.onclick = () => go(PAGES[i - 1]); next.onclick = () => go(PAGES[i + 1]);
  addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(PAGES[i + 1]); if (e.key === 'ArrowLeft') go(PAGES[i - 1]); });
}
