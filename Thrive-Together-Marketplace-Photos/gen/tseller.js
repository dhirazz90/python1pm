const { chromium } = require('playwright'); const path = require('path');
const base = 'file://' + path.resolve(__dirname, '../site') + '/'; const SH = '/home/claude/work/shots/'; require('fs').mkdirSync(SH, { recursive: true });
(async () => {
  const b = await chromium.launch(); const out = []; const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push('PAGE ' + e.message)); pg.on('console', m => m.type() === 'error' && !/ERR_TUNNEL/.test(m.text()) && errs.push(m.text()));
  await pg.goto(base + 'seller-dashboard.html'); await pg.waitForURL(/seller-login/); out.push('guard ok');
  out.push('account bar buttons: ' + await pg.locator('#account-actions a').allTextContents());
  await pg.fill('#l-email', 'nobody@example.com'); await pg.fill('#l-pw', 'wrongpass1'); await pg.click('#login-form button[type=submit]'); await pg.waitForSelector('#login-status:not([hidden])'); out.push('bad login msg ok');
  await pg.goto(base + 'seller-register.html'); await pg.click('#reg-form button[type=submit]'); out.push('reg errors: ' + await pg.locator('.field__error:not([hidden])').count());
  await pg.fill('#r-name', 'Asha Patel'); await pg.fill('#r-shop', 'Asha Finds'); await pg.fill('#r-email', 'asha@example.com'); await pg.fill('#r-area', 'Near CV2');
  await pg.fill('#r-pw', 'Sunny2026!x'); out.push('pw meter: ' + await pg.textContent('#pw-text')); await pg.fill('#r-pw2', 'Sunny2026!x');
  await pg.locator('#r-swatches label').nth(2).click(); await pg.check('#r-terms'); await pg.click('#reg-form button[type=submit]');
  await pg.waitForURL(/seller-dashboard/); out.push('registered: ' + await pg.textContent('#d-hello') + '; bar: ' + await pg.textContent('#account-text'));
  await pg.click('#tab-1'); out.push('new account listings (expect 0): ' + await pg.locator('#l-list > li').count());
  out.push('reviewer box hidden without flag: ' + !(await pg.evaluate(() => 1)));
  await pg.evaluate(() => sessionStorage.clear()); await pg.goto(base + 'seller-login.html'); out.push('reviewer box visible w/o flag: ' + await pg.locator('#reviewer-box').isVisible());
  await pg.goto(base + 'seller-login.html?reviewer'); out.push('reviewer box visible with flag: ' + await pg.locator('#reviewer-box').isVisible());
  await pg.click('#demo-login'); await pg.waitForURL(/dashboard/); out.push('reviewer shop: ' + await pg.textContent('#account-text'));
  out.push('sim button visible for reviewer: ' + (await pg.click('#tab-2'), await pg.locator('#m-sim').isVisible())); await pg.click('#tab-1'); out.push('seeded listings: ' + await pg.locator('#l-list > li').count());
  await pg.fill('#l-q', 'coffee'); out.push('search coffee: ' + await pg.locator('#l-list > li').count()); await pg.fill('#l-q', '');
  await pg.selectOption('#l-status', 'hidden'); out.push('hidden filter: ' + await pg.locator('#l-list > li').count()); await pg.selectOption('#l-status', 'all');
  await pg.click('#add-listing'); await pg.fill('#f-title', 'Retro desk lamp'); await pg.fill('#f-price', '12'); await pg.check('#f-offers'); await pg.fill('#f-desc', 'Works well.');
  await pg.click('#l-form button[type=submit]'); out.push('listings now: ' + await pg.locator('#l-list > li').count());
  await pg.locator('#l-list li', { hasText: 'Solid oak coffee table' }).getByRole('button', { name: /Duplicate/ }).click(); out.push('after duplicate: ' + await pg.locator('#l-list > li').count());
  // customise shop
  await pg.click('#tab-3'); await pg.fill('#s-tag', 'Lamps, lights and little finds'); await pg.fill('#s-about', 'Rescuing lovely things.'); await pg.locator('#s-swatches label').nth(1).click();
  await pg.check('#s-del'); await pg.fill('#s-fee', '3'); await pg.check('#s-bank'); await pg.check('#s-showphone'); await pg.fill('#s-phone', '07700 900456');
  out.push('preview name/tag: ' + await pg.textContent('#sp-name') + ' / ' + await pg.textContent('#sp-tag'));
  await pg.click('#s-form button[type=submit]'); out.push('shop saved: ' + await pg.textContent('#s-ok'));
  const shopHref = await pg.getAttribute('#view-shop', 'href'); const sp = await ctx.newPage(); await sp.goto(base + shopHref);
  out.push('shop page: ' + (await sp.textContent('.shop-title')) + ' | items=' + await sp.locator('.shop-card').count() + ' | accent=' + await sp.evaluate(() => getComputedStyle(document.getElementById('shop-root')).getPropertyValue('--shop-accent')) + ' | boxes=' + (await sp.locator('.shop-box li').allTextContents()).join('; '));
  await sp.setViewportSize({ width: 1440, height: 900 }); await sp.screenshot({ path: SH + 'shop-1440.png', fullPage: true });
  // buyer offer in marketplace
  await sp.locator('.shop-card__link', { hasText: 'Retro desk lamp' }).click(); await sp.waitForSelector('#item-dialog[open]'); out.push('opened from shop via ?item');
  await sp.fill('#msg-name', 'Priya T.'); await sp.fill('#msg-offer', '9'); await sp.fill('#msg-text', 'Could you do nine?'); await sp.click('.market-msg button[type=submit]'); out.push('buyer sent: ' + (await sp.textContent('.form-status')).slice(0, 36));
  await pg.reload(); await pg.click('#tab-2'); await pg.locator('.seller-conv', { hasText: 'Priya T.' }).click();
  out.push('offer bubble: ' + await pg.locator('.seller-offer').first().textContent()); await pg.getByRole('button', { name: 'Accept' }).click(); out.push('after accept bubbles: ' + await pg.locator('.seller-bubble').count());
  await pg.click('#m-sold'); await pg.click('#tab-1'); out.push('sold tags: ' + await pg.locator('.seller-tag--sold').count());
  // settings
  await pg.click('#tab-4'); await pg.fill('#t-quick', 'Hello!\nAvailable.'); await pg.check('#t-auto'); await pg.click('#t-form button[type=submit]'); out.push('settings ok: ' + !(await pg.locator('#t-ok').isHidden()));
  await pg.click('#tab-2'); await pg.click('#m-sim'); out.push('conv after sim: ' + await pg.locator('#m-list li').count());
  await pg.click('#tab-4'); await pg.fill('#pw-cur', 'Helen2026!'); await pg.fill('#pw-new', 'Better2026'); await pg.fill('#pw-new2', 'Better2026'); await pg.click('#pw-form button[type=submit]'); await pg.waitForSelector('#pw-status:not([hidden])'); out.push('pw changed');
  // overflow + screenshots
  for (const [w, h] of [[1440, 900], [1024, 800], [834, 1100], [390, 844]]) {
    const c2 = await b.newContext({ viewport: { width: w, height: h } }); const p2 = await c2.newPage(); p2.on('pageerror', e => errs.push('PAGE ' + e.message));
    for (const f of ['seller-register.html', 'seller-login.html', 'marketplace.html', 'index.html']) { await p2.goto(base + f); const o = await p2.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) out.push('OVERFLOW ' + f + ' @' + w); if (f !== 'index.html' && f !== 'marketplace.html' || w === 390) await p2.screenshot({ path: SH + f.replace('.html', '') + '-' + w + '.png', fullPage: f.startsWith('seller') }); }
    await p2.goto(base + 'seller-login.html?reviewer'); await p2.click('#demo-login'); await p2.waitForURL(/dashboard/);
    for (const t of ['#tab-0', '#tab-1', '#tab-2', '#tab-3', '#tab-4']) { await p2.click(t); if (t === '#tab-2') { await p2.locator('.seller-conv').first().click(); } const o = await p2.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) out.push('OVERFLOW dash ' + t + ' @' + w); await p2.screenshot({ path: SH + 'dash' + t.slice(1) + '-' + w + '.png', fullPage: true }); }
    await p2.goto(base + 'seller-shop.html?s=' + (await p2.evaluate(() => JSON.parse(localStorage.getItem('tt-sellers'))[0].id))); if (await p2.evaluate(() => document.documentElement.scrollWidth > innerWidth)) { out.push('OVERFLOW shop @' + w); }
    await p2.screenshot({ path: SH + 'shop-' + w + '.png', fullPage: true }); await c2.close();
  }
  out.push('errors: ' + JSON.stringify(errs)); console.log(out.join('\n')); await b.close();
})();
