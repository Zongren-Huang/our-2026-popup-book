// 《2026 的我们》 the two people: GEORGE'S art (figures/sheet.jpeg), cut out of its white paper here; nothing is redrawn.
// Every scene imports FIG and places the cutouts with the kit's imageCard.
// boxes in sheet pixels (2752 x 1536): x0, y0, x1, y1
const FIG_BOX = {
  georgeFront: [215, 40, 600, 715], george34: [880, 40, 1270, 715], georgeSide: [1560, 40, 1920, 715], georgeBack: [2170, 40, 2560, 715],
  cookieFront: [235, 790, 575, 1462], cookie34: [900, 790, 1250, 1462], cookieSide: [1590, 790, 1905, 1462], cookieBack: [2200, 790, 2540, 1462],
};
// fetch + createImageBitmap, not Image.decode(): decode() can wait for ever while the tab is in the background
const sheetImg = await createImageBitmap(await (await fetch(new URL('./figures/sheet.jpeg', import.meta.url))).blob());
function cutFigure([x0, y0, x1, y1]) {
  const w = x1 - x0, h = y1 - y0, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(sheetImg, x0, y0, w, h, 0, 0, w, h);
  const im = g.getImageData(0, 0, w, h), d = im.data, out = new Uint8Array(w * h), q = [];
  const paper = (i) => d[i * 4] > 226 && d[i * 4 + 1] > 226 && d[i * 4 + 2] > 222;          // the sheet's white
  const push = (i) => { if (!out[i] && paper(i)) { out[i] = 1; q.push(i); } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (q.length) { const i = q.pop(), x = i % w; if (x > 0) push(i - 1); if (x < w - 1) push(i + 1); if (i >= w) push(i - w); if (i < w * (h - 1)) push(i + w); }
  for (let pass = 0; pass < 2; pass++) {            // take the pale halo off the cut: light pixels that touch the outside
    const add = [];
    for (let i = 0; i < w * h; i++) { if (out[i]) continue; const x = i % w;
      const edge = (x > 0 && out[i - 1]) || (x < w - 1 && out[i + 1]) || (i >= w && out[i - w]) || (i < w * (h - 1) && out[i + w]);
      if (edge && d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2] > 470) add.push(i); }
    for (const i of add) out[i] = 1;
  }
  let bx0 = w, bx1 = 0, by0 = h, by1 = 0;
  for (let i = 0; i < w * h; i++) { if (out[i]) { d[i * 4 + 3] = 0; continue; } const x = i % w, y = (i / w) | 0; if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
  g.putImageData(im, 0, 0);
  const t = document.createElement('canvas'); t.width = bx1 - bx0 + 9; t.height = by1 - by0 + 5;      // trimmed: the feet sit on the fold
  t.getContext('2d').drawImage(c, bx0 - 4, by0 - 4, t.width, t.height, 0, 0, t.width, t.height);
  return t;
}
export const FIG = Object.fromEntries(Object.entries(FIG_BOX).map(([k, b]) => [k, cutFigure(b)]));
