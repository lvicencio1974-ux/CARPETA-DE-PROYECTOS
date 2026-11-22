// Renders each slide of carrusel.html to PNG (1080x1350) in ./carrusel/
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const out = path.join(__dirname, 'carrusel');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 1500 } });
  await page.goto('file://' + path.join(__dirname, 'carrusel.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  for (let i = 1; i <= 6; i++) {
    await page.locator('#s' + i).screenshot({ path: path.join(out, `slide-${i}.png`) });
  }
  await browser.close();
})();
