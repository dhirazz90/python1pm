const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const pages = ['index','find-support','events','booking','learn','get-involved','contact'];
  for (const [w,h] of [[1440,900],[834,1100],[390,844]]) {
    const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    const p = await ctx.newPage(); const errs=[];
    p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>m.type()==='error'&&errs.push(m.text()));
    for (const n of pages) {
      await p.goto('file://'+path.resolve('site',n+'.html')+(n==='booking'?'?item=carers-coffee':''));
      await p.waitForLoadState('load');
      const m = await p.evaluate(()=>({sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight}));
      console.log(w,n,'scrollW',m.sw,'h',m.h, m.sw>w?'OVERFLOW':'');
      await p.screenshot({path:`shots/${n}-${w}.png`,fullPage:true});
    }
    console.log('errors',w,errs.filter(e=>!/fonts|ERR_|net::/.test(e)));
    await ctx.close();
  }
  // menu test at phone
  const ctx = await b.newContext({ viewport:{width:390,height:844} }); const p = await ctx.newPage();
  await p.goto('file://'+path.resolve('site/index.html'));
  await p.click('.nav-toggle'); await p.waitForTimeout(100);
  console.log('menu open', await p.getAttribute('.nav-toggle','aria-expanded'), await p.textContent('.nav-toggle'));
  await p.screenshot({path:'shots/menu-390.png'});
  await p.keyboard.press('Escape'); console.log('after esc', await p.getAttribute('.nav-toggle','aria-expanded'));
  // booking flow
  await p.goto('file://'+path.resolve('site/booking.html')+'?item=walk-and-talk');
  await p.click('button[type=submit]'); console.log('errors shown', await p.locator('.field__error:visible').count(), await p.locator('#slot-error').isVisible());
  await p.screenshot({path:'shots/booking-errors-390.png',fullPage:true});
  await p.locator('.slot').first().click(); await p.selectOption('#places','2');
  await p.fill('#b-name','Test User'); await p.fill('#b-email','t@example.com'); await p.check('#b-consent');
  await p.click('button[type=submit]');
  console.log('confirm visible', await p.locator('#confirmation').isVisible(), await p.textContent('#conf-ref'), '| rows:', (await p.textContent('#conf-rows')).replace(/\s+/g,' '));
  console.log('my bookings', await p.locator('#my-bookings-list li').count());
  await p.screenshot({path:'shots/booking-confirm-390.png',fullPage:true});
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#add-calendar')]); console.log('ics', dl.suggestedFilename());
  await p.click('#book-another'); await p.click('#my-bookings-list .btn-text'); console.log('after cancel', await p.locator('#my-bookings').isVisible());
  // filters
  await p.goto('file://'+path.resolve('site/events.html')); await p.click('[data-filter=online]');
  console.log('online events visible', await p.locator('.event-card:visible').count());
  await b.close();
})();
