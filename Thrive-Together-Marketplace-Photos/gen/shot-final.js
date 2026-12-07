const { chromium } = require('playwright'); const path = require('path');
const base = 'file://' + path.resolve(__dirname, '../site') + '/';
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport:{width:1440,height:900} }); const p = await c.newPage();
 for (const [f,n] of [['seller-login.html','login'],['seller-register.html','register'],['find-support.html','support'],['marketplace.html','market']]) { await p.goto(base+f); await p.waitForTimeout(500); await p.screenshot({path:`shots/final-${n}.png`}); }
 await p.goto(base+'seller-register.html'); await p.fill('#r-name','Asha Patel'); await p.fill('#r-shop','Asha Finds'); await p.fill('#r-email','asha2@example.com'); await p.fill('#r-area','Near CV2'); await p.fill('#r-pw','Sunny2026!x'); await p.fill('#r-pw2','Sunny2026!x'); await p.check('#r-terms'); await p.click('#reg-form button[type=submit]'); await p.waitForURL(/dashboard/); await p.waitForTimeout(600); await p.screenshot({path:'shots/final-newdash.png'});
 await b.close(); })();
