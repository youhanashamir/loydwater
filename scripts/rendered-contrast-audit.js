// The RENDERED contrast of every piece of text on a page (not the token pairs: `check-contrast.mjs` does those). Paste it into the browser console, or
// pass it to Playwright's `page.evaluate`, on each page in light and dark. It returns the text that is below WCAG AA (4.5, or 3 for large text), with its ratio.
// Found in D3 what the token check could not: a button whose own class overrode the colour I passed in (white text on a white button).
// Method: every colour is read through a canvas (CSS colours such as oklch come back as sRGB), the background is built by laying each ancestor's
// background over the next one. Text over a gradient or an image is measured against the plain colour under it: check those by eye.
(() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1; const cx = cv.getContext('2d', { willReadFrequently: true });
  const parse = (c) => { // colour -> [r, g, b, alpha], the alpha found by drawing it over white and over black
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#fff'; cx.fillRect(0, 0, 1, 1); cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const w = cx.getImageData(0, 0, 1, 1).data;
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillRect(0, 0, 1, 1); cx.fillStyle = c; cx.fillRect(0, 0, 1, 1); const b = cx.getImageData(0, 0, 1, 1).data;
    const a = 1 - (w[0] - b[0]) / 255;
    return a > 0.001 ? [b[0] / a, b[1] / a, b[2] / a, a] : [0, 0, 0, 0];
  };
  const over = (top, under) => { const a = top[3] + under[3] * (1 - top[3]); return a ? [0, 1, 2].map((i) => (top[i] * top[3] + under[i] * under[3] * (1 - top[3])) / a).concat(a) : [0, 0, 0, 0]; };
  const lum = ([r, g, b]) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const bgOf = (el) => {
    let acc = [0, 0, 0, 0];
    for (let e = el; e; e = e.parentElement) { acc = over(acc, parse(getComputedStyle(e).backgroundColor)); if (acc[3] >= 0.999) break; }
    return over(acc, parse(getComputedStyle(document.body).backgroundColor).map((v, i) => (i < 3 ? v : 1)));
  };
  const bad = [];
  let checked = 0;
  for (const el of document.querySelectorAll('header *, main *, footer *')) {
    if (el.closest('[aria-hidden="true"], svg') || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || +cs.opacity === 0 || !el.getBoundingClientRect().width) continue;
    const bg = bgOf(el);
    const fg = over(parse(cs.color), bg);
    const ratio = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
    const size = parseFloat(cs.fontSize);
    const need = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700) ? 3 : 4.5;
    checked++;
    if (ratio < need) bad.push({ text: el.textContent.trim().slice(0, 30), ratio: +ratio.toFixed(2), need, tag: el.tagName.toLowerCase() });
  }
  return { checked, bad };
})();
