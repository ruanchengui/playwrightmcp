const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://www.baidu.com');
  console.log('页面标题:', await page.title());
  await browser.close();
})();