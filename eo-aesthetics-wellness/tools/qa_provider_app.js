// End-to-end QA for provider-app/index.html. Run: node tools/qa_provider_app.js
const { chromium } = require('playwright');
const path = require('path'); const assert = require('assert');
const url = 'file://' + path.resolve(__dirname, '../provider-app/index.html');
const shots = path.resolve(__dirname, '../screenshots');
(async () => {
  const browser = await chromium.launch(); const errors = [];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message)); page.on('dialog', d => d.accept());
  await page.goto(url);

  // 1. Calculator — arithmetic example
  await page.fill('#c-vial', '5'); await page.fill('#c-dil', '2'); await page.fill('#c-dose', '250');
  const txt = await page.textContent('#c-result');
  assert(txt.includes('2.5 mg/mL') && txt.includes('0.1 mL') && txt.includes('10 units') && txt.includes('20'), 'calc output: ' + txt);
  await page.screenshot({ path: shots + '/provider-calculator-390px-mobile.png', fullPage: true });
  // unit slip → error
  await page.selectOption('#c-dose-u', 'mg'); assert((await page.textContent('#c-result')).includes('larger than the total'), 'unit-slip error');
  assert(await page.isDisabled('#c-to-sheet')); await page.selectOption('#c-dose-u', 'mcg');
  assert(!(await page.isVisible('#c-custom')), 'custom device fields hidden for U-100 syringe');
  await page.selectOption('#c-device', 'custom'); assert(await page.isVisible('#c-custom')); await page.selectOption('#c-device', '0.01|0.5');
  console.log('ok calculator');

  // 2. Formulary — unverified product is not offered for sheets; approve it and it is
  await page.click('#t-form'); await page.click('#f-new');
  await page.fill('[name=name]', 'Test product A'); await page.fill('[name=vialAmount]', '5'); await page.fill('[name=diluentMl]', '2');
  await page.fill('[name=diluent]', 'diluent per label'); await page.fill('[name=incrementMl]', '0.01');
  await page.click('#f-form button[type=submit]');
  let opts = await page.$$eval('#s-product option', o => o.map(x => x.textContent));
  assert(!opts.some(o => o.includes('Test product A')), 'unapproved product must not appear in sheet list');
  await page.click('.fitem:last-child button:has-text("Edit")');
  await page.selectOption('[name=status]', '503a'); await page.fill('[name=approvedBy]', 'Clinical Lead'); await page.fill('[name=approvedOn]', '2026-11-28');
  await page.click('#f-form button[type=submit]');
  opts = await page.$$eval('#s-product option', o => o.map(x => x.textContent));
  assert(opts.some(o => o.includes('Test product A')), 'approved product appears');
  await page.screenshot({ path: shots + '/provider-formulary-390px-mobile.png', fullPage: true });
  console.log('ok formulary approval gate');

  // 3. Patient sheet — required fields enforced, then generated
  await page.click('#t-sheet'); await page.selectOption('#s-product', { label: 'Test product A' });
  await page.fill('#s-dose', '250'); await page.click('#s-make');
  assert((await page.textContent('#s-msgs')).includes('Please complete'), 'required fields');
  await page.fill('#s-freq', 'As written on prescription'); await page.fill('#s-route', 'Subcutaneously'); await page.fill('#s-prescriber', 'Prescriber Name');
  await page.click('#s-make');
  const sheet = await page.textContent('.sheet');
  assert(sheet.includes('10 unit mark') && sheet.includes('0.1 mL') && sheet.includes('Add 2 mL'), 'sheet content');
  assert(!(await page.$('.watermark')), 'real product has no demo watermark');
  await page.screenshot({ path: shots + '/provider-patient-sheet-390px-mobile.png', fullPage: true });
  console.log('ok patient sheet');

  // 4. Injection safety — product names render as text, not HTML
  await page.click('#t-form'); await page.click('#f-new'); await page.fill('[name=name]', '<img src=x onerror=alert(1)>'); await page.click('#f-form button[type=submit]');
  assert(!(await page.$('.fitem img')), 'no HTML injection'); console.log('ok escaping');

  // 5. Layout at all widths
  for (const w of [320, 375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const tab of ['#t-calc', '#t-form', '#t-sheet']) {
      await page.click(tab);
      const r = await page.evaluate(() => ({ h: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        small: [...document.querySelectorAll('button, input, select, a, label.btn')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44 && e.type !== 'file').length }));
      assert(!r.h, `horizontal scroll at ${w} ${tab}`); assert.strictEqual(r.small, 0, `small targets at ${w} ${tab}`);
    }
  }
  console.log('ok layout 320–1440, no horizontal scroll, all controls ≥44px tall');
  await page.click('#t-calc'); await page.screenshot({ path: shots + '/provider-calculator-1440px-desktop.png', fullPage: true });
  // print view contains only the sheet
  await page.click('#t-sheet'); await page.emulateMedia({ media: 'print' });
  for (const sel of ['.tabs', '#tab-calc', '.bar', '.notice', '#s-make', '#s-product', 'footer'])
    assert(!(await page.isVisible(sel)), 'print should hide ' + sel); assert(await page.isVisible('.sheet'), 'print shows sheet');
  await page.pdf({ path: shots + '/provider-patient-sheet-print.pdf', format: 'Letter' });
  console.log('ok print view');
  assert.deepStrictEqual(errors, [], 'page errors: ' + errors.join('; '));
  await browser.close(); console.log('\nall provider-app checks passed');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
