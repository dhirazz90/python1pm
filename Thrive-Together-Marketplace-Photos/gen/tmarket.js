const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch();
 for (const [w,h] of [[1440,900],[834,1100],[390,844]]) {
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.resolve('site/marketplace.html')); await p.waitForTimeout(500);
  console.log(w,'sw',await p.evaluate(()=>document.documentElement.scrollWidth),'cards',await p.locator('.market-card').count(),errs);
  await p.screenshot({path:`shots/market-${w}.png`,fullPage:true});
  if(w===1440){
   await p.click('.market-cat[data-cat="Furniture"]'); console.log('furniture',await p.locator('.market-card').count());
   await p.click('.market-cat[data-cat="all"]'); await p.selectOption('#m-price','free'); console.log('free',await p.locator('.market-card').count());
   await p.selectOption('#m-price','any'); await p.fill('#m-search','bike'); console.log('search bike',await p.locator('.market-card').count());
   await p.fill('#m-search',''); await p.locator('.market-card__open').first().click(); await p.waitForTimeout(400);
   await p.screenshot({path:'shots/market-dialog-1440.png'});
   await p.click('#msg-text'); await p.fill('#msg-text',''); await p.click('.market-msg .btn'); console.log('err shown',await p.locator('#msg-err').isVisible());
   await p.fill('#msg-text','Hi'); await p.click('.market-msg .btn'); console.log('sent status',await p.locator('.market-msg .form-status').isVisible());
   await p.keyboard.press('Escape'); console.log('dialog closed',!(await p.locator('#item-dialog').evaluate(d=>d.open)));
   await p.locator('.market-heart').first().click(); console.log('saved pressed',await p.locator('.market-heart').first().getAttribute('aria-pressed'));
   await p.check('#m-saved'); console.log('saved only',await p.locator('.market-card').count()); await p.uncheck('#m-saved');
   await p.click('#open-sell'); await p.click('#sell-form button[type=submit]'); console.log('sell errors',await p.locator('#sell-form .field__error:visible').count());
   await p.fill('#s-title','Garden spade'); await p.fill('#s-price','4'); await p.fill('#s-area','Near CV6'); await p.selectOption('#s-cat','Garden'); await p.click('#sell-form button[type=submit]');
   console.log('after post',await p.locator('.market-card').count(),await p.textContent('#m-count'));
  }
  await p.close(); }
 await b.close()})()
