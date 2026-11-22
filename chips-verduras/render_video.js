// Renders video.html frame by frame (30 fps) to ./frames/ ; ffmpeg assembles the MP4.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FPS = 30, DURATION = 21;
(async () => {
  const dir = path.join(__dirname, 'frames');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'video.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const only = process.argv[2]; // optional: comma list of seconds for preview stills
  const times = only ? only.split(',').map(Number) : [...Array(FPS * DURATION).keys()].map(i => i / FPS);
  for (let i = 0; i < times.length; i++) {
    await page.evaluate(t => window.seek(t), times[i] * 1000);
    await page.screenshot({ path: path.join(dir, `f${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  await browser.close();
})();
