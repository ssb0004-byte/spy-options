// QA + screenshots for the review prototype. Run: node tools/qa_prototype.js
const { chromium } = require('playwright');
const path = require('path');
const pages = [['wellness-collection', 'index.html'], ['sign-in', 'sign-in.html']];
const widths = [320, 375, 390, 430, 768, 1024, 1440];
(async () => {
  const browser = await chromium.launch();
  const report = [];
  for (const [slug, file] of pages) for (const w of widths) {
    const url = 'file://' + path.resolve(__dirname, '../prototype/' + file);
    const h = w < 768 ? 844 : 900;
    const big = (w === 390 || w === 1440);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: big ? 2 : 1 });
    const page = await ctx.newPage();
    await page.goto(url); await page.evaluate(() => document.fonts.ready);
    const r = await page.evaluate(() => {
      const de = document.documentElement;
      const out = { hScroll: de.scrollWidth > de.clientWidth, docW: de.scrollWidth };
      // clipped / overflowing text
      out.clipped = [...document.querySelectorAll('h1,h2,h3,p,a,button,span,li,div')]
        .filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible' && e.clientWidth > 0)
        .map(e => e.className || e.tagName).slice(0, 5);
      out.offscreen = [...document.querySelectorAll('body *')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > de.clientWidth + 0.5 || b.left < -0.5); })
        .map(e => e.className || e.tagName).slice(0, 5);
      // touch targets (primary interactive controls, excluding prototype banner)
      out.smallTargets = [...document.querySelectorAll('main a, main button, main select, header a, header button, footer a')]
        .filter(e => e.offsetParent !== null && e.id !== 'wc-shop').map(e => ({ t: (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 28), h: Math.round(e.getBoundingClientRect().height), w: Math.round(e.getBoundingClientRect().width) }))
        .filter(o => o.h < 44 || o.w < 44);
      // first product visible?
      const el = document.querySelector('.product-list-image-wrapper, .doors'); const img = el.getBoundingClientRect();
      out.firstProductTop = Math.round(img.top);
      out.firstProductVisiblePx = Math.max(0, Math.round(innerHeight - img.top));
      // min font size of visible text
      out.minFont = Math.min(...[...document.querySelectorAll('main *, header *, footer *')].filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).map(e => parseFloat(getComputedStyle(e).fontSize)));
      const grid = document.querySelector('.product-list-container, .doors'); out.columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
      return out;
    });
    report.push({ page: slug, w, ...r });
    const name = big ? `${slug}-${w}px${w===390?'-mobile':'-desktop'}.png` : `qa-${slug}-${w}px.png`;
    await page.screenshot({ path: path.resolve(__dirname, '../screenshots/' + name), fullPage: true });
    if (w === 390) await page.screenshot({ path: path.resolve(__dirname, `../screenshots/${slug}-390px-first-screen.png`) });
    await ctx.close();
  }
  // contrast of key text pairs (WCAG relative luminance)
  const lum = hex => { const c = hex.match(/\w\w/g).map(x => parseInt(x, 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + .05) / (y + .05)).toFixed(2); };
  await browser.close();
  console.table(report.map(r => ({ page: r.page, width: r.w, hScroll: r.hScroll, cols: r.columns, contentTop: r.firstProductTop, contentPxOnScreen1: r.firstProductVisiblePx, minFontPx: r.minFont, clipped: r.clipped.length, offscreen: r.offscreen.length, smallTargets: r.smallTargets.length })));
  for (const r of report) if (r.smallTargets.length || r.offscreen.length || r.clipped.length) console.log(r.page, r.w, JSON.stringify({ s: r.smallTargets, o: r.offscreen, c: r.clipped }));
  console.log('contrast ink/ivory', cr('29261F', 'F7F3EE'), '| muted/ivory', cr('6B6157', 'F7F3EE'), '| muted/offwhite', cr('6B6157', 'EDE7DF'), '| ivory-on-ink button', cr('F7F3EE', '29261F'));
})();
