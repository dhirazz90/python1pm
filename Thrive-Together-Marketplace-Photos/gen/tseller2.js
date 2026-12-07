const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const base = 'file://' + path.resolve(__dirname, '../site') + '/';
(async () => {
  const b = await chromium.launch(); const out = []; const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }); const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => m.type() === 'error' && !/ERR_TUNNEL/.test(m.text()) && errs.push(m.text()));
  await pg.goto(base + 'seller-login.html?reviewer'); await pg.click('#demo-login'); await pg.waitForURL(/dashboard/); await pg.click('#tab-1');
  const row = t => pg.locator('#l-list li', { hasText: t });
  // quick price: invalid then valid then reduce
  await row('Solid oak coffee table').locator('.seller-price__input').fill('1000'); await row('Solid oak coffee table').getByRole('button', { name: /Update price/ }).click(); out.push('invalid price blocked: ' + await row('Solid oak coffee table').locator('.seller-price__err').isVisible());
  await row('Solid oak coffee table').locator('.seller-price__input').fill('15'); await row('Solid oak coffee table').getByRole('button', { name: /Update price/ }).click();
  out.push('toast: ' + await pg.textContent('#toast-text') + ' | reduced tag: ' + await row('Solid oak coffee table').locator('.seller-tag--offer').count() + ' | was: ' + await row('Solid oak coffee table').locator('.seller-price__was').textContent());
  // marketplace shows reduced price
  const m = await ctx.newPage(); await m.goto(base + 'marketplace.html'); out.push('marketplace card: ' + (await m.locator('.market-card', { hasText: 'Solid oak coffee table' }).locator('.market-card__price').textContent()));
  // single delete + undo
  await row('Ceramic plant pots').getByRole('button', { name: /Delete/ }).click(); await row('Ceramic plant pots').getByRole('button', { name: /Confirm delete/ }).click();
  out.push('after delete: ' + await pg.locator('#l-list > li').count() + ' toast=' + await pg.textContent('#toast-text')); await pg.click('#toast-undo'); out.push('after undo: ' + await pg.locator('#l-list > li').count());
  // bulk: select two, reduce 50%, hide, delete + undo
  await row('Kids').locator('.seller-listing__sel').check(); await row('Crime').locator('.seller-listing__sel').check(); out.push('bulk bar: ' + await pg.textContent('#bulk-count'));
  await pg.selectOption('#bulk-mode', 'pct'); await pg.fill('#bulk-val', '50'); await pg.click('#bulk-price-form button'); out.push('bulk price toast: ' + await pg.textContent('#toast-text') + ' | kids price now ' + await row('Kids').locator('.seller-price__input').inputValue());
  await pg.click('#bulk-hide'); out.push('hidden after bulk: ' + await pg.locator('.seller-tag--hidden').count());
  await pg.click('#bulk-delete'); await pg.click('#bulk-delete'); out.push('after bulk delete: ' + await pg.locator('#l-list > li').count()); await pg.click('#toast-undo'); out.push('after undo: ' + await pg.locator('#l-list > li').count());
  await pg.check('#sel-all'); out.push('select all: ' + await pg.textContent('#bulk-count')); await pg.click('#bulk-clear');
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('#l-export')]); out.push('csv: ' + dl.suggestedFilename());
  await row('Solid oak coffee table').getByRole('button', { name: /^Renew/ }).click(); out.push('renew toast: ' + await pg.textContent('#toast-text'));
  for (const [w, h] of [[390, 844], [834, 1100]]) { await pg.setViewportSize({ width: w, height: h }); await pg.check('#sel-all'); out.push('overflow@' + w + ': ' + await pg.evaluate(() => document.documentElement.scrollWidth > innerWidth)); if (w === 390) await pg.screenshot({ path: '/home/claude/work/shots/listings-390.png', fullPage: true }); }
  await pg.setViewportSize({ width: 1440, height: 900 }); await pg.click('#bulk-clear'); await pg.screenshot({ path: '/home/claude/work/shots/listings-1440.png', fullPage: false });
  out.push('errors: ' + JSON.stringify(errs)); console.log(out.join('\n')); await b.close();
})();
