// A layout audit of the rendered page: text that overlaps other text, text pushed past a screen edge, Urdu text with lines that are too tight,
// and a sideways scroll. Paste it into the browser console, or pass it to Playwright's `page.evaluate`, on each page at 320 / 390 / 768 / 1280 px,
// light and dark, English and Urdu (`/ur/...`). It returns what it found; an empty list means clean.
// Why "past a screen edge" matters: on a right-to-left page the overflow goes off the LEFT edge, where there is no scrollbar, so text is cut off
// silently and `scrollWidth` says nothing (found in D6: a long email in the wider Nastaliq font stretched a grid column on /ur/contact).
// Skipped on purpose: the fixed bar, decorative `aria-hidden` parts, and the drawn phone (`data-mock`), whose order card overlaps it by design.
(() => {
  const vw = document.documentElement.clientWidth;
  const els = [...document.querySelectorAll('header *, main *, footer *')].filter(
    (e) => !e.closest('[aria-hidden="true"], svg, [data-mock]') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1),
  );
  const boxes = els.map((e) => ({ e, r: e.getBoundingClientRect() })).filter((x) => x.r.width > 0 && x.r.height > 0);
  const overlaps = [];
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const [a, b] = [boxes[i], boxes[j]];
      if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
      const ox = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const oy = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (ox > 3 && oy > 3) overlaps.push(`${a.e.textContent.trim().slice(0, 12)} | ${b.e.textContent.trim().slice(0, 12)}`);
    }
  }
  const pastEdge = boxes.filter((x) => x.r.right > vw + 1 || x.r.left < -1).map((x) => x.e.textContent.trim().slice(0, 16));
  // Urdu that wraps onto several lines needs tall lines (a single-line button or link is fine)
  const tight = els
    .filter((e) => {
      if (e.closest('button, a[class*="rounded-full"]')) return false;
      const cs = getComputedStyle(e);
      const lh = parseFloat(cs.lineHeight);
      return [...e.childNodes].some((n) => n.nodeType === 3 && /[؀-ۿ]/.test(n.textContent)) && lh / parseFloat(cs.fontSize) < 1.7 && e.getBoundingClientRect().height > lh * 1.5;
    })
    .map((e) => e.textContent.trim().slice(0, 14));
  return { textBoxes: boxes.length, overlaps, pastEdge, tooTightUrdu: tight, sidewaysScroll: document.documentElement.scrollWidth > innerWidth };
})();
