const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch();
 for (const [w,h] of [[1440,900],[834,1100],[390,844]]) {
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.resolve('site/marketplace.html')); await p.waitForTimeout(600);
  console.log(w,'badge',await p.textContent('#inbox-badge'),'img',(await p.locator('.market-card__img').first().getAttribute('src')),errs);
  await p.locator('.market-card__open').nth(1).click(); await p.waitForTimeout(300);
  console.log(' seller',(await p.locator('.market-seller__name').textContent()),'qa rows',await p.locator('.market-qa__row').count());
  await p.screenshot({path:`shots/market2-dialog-${w}.png`});
  await p.keyboard.press('Escape');
  await p.click('#open-inbox'); await p.waitForTimeout(200); console.log(' inbox items',await p.locator('.market-inbox__item').count(),'badge after',JSON.stringify(await p.textContent('#inbox-badge')));
  await p.screenshot({path:`shots/market2-inbox-${w}.png`});
  console.log(' sw',await p.evaluate(()=>document.documentElement.scrollWidth));
  await p.close(); }
 await b.close()})()
