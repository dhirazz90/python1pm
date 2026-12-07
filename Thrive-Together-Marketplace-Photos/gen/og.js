const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const logo = fs.readFileSync(path.resolve(__dirname, '../site/images/logo-light.svg'), 'utf8');
  const html = `<html><body style="margin:0;width:1200px;height:630px;background:linear-gradient(135deg,#08403f,#0b5d5e);font-family:'Open Sans',system-ui,Arial,sans-serif;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box">
  <div style="display:flex;align-items:center;gap:22px"><div style="width:96px">${logo}</div><div style="font-size:44px;font-weight:800">Thrive Together</div></div>
  <div style="font-size:72px;line-height:82px;font-weight:800;margin-top:44px;max-width:980px">You don't have to do it alone</div>
  <div style="font-size:32px;margin-top:26px;color:#f4c542;font-weight:700">Local support · Events · Marketplace</div></body></html>`;
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const b = await chromium.launch(executablePath ? { executablePath } : {}); const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.setContent(html);
  await p.screenshot({ path: path.resolve(__dirname, '../site/images/og-image.png') }); await b.close(); console.log('og ok');
})();
