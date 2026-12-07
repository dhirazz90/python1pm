const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 for (const [w,h] of [[1440,900],[834,1100],[390,844]]) {
  const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage(); const errs=[];
  p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>errs.push('fail '+r.url().slice(0,80)));
  await p.goto('file://'+path.resolve('site/our-building.html')); await p.waitForTimeout(6000);
  console.log(w,'defined',await p.evaluate(()=>!!customElements.get('model-viewer')),'sw',await p.evaluate(()=>document.documentElement.scrollWidth),errs);
  await p.click('.viewer-buttons .chip:nth-child(3)').catch(()=>{}); await p.waitForTimeout(1500);
  await p.screenshot({path:`shots/building-${w}.png`,fullPage:true}); }
 await b.close();})();
