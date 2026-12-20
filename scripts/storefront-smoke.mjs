import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const target = process.argv[2];
const expectInformation = process.argv.includes('--information');
if (!target) {
  console.error('Usage: pnpm test:storefront <storefront-preview-url> [--information]');
  process.exit(1);
}

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome', headless: true });
try {
  for (const [width, height] of [[390, 844], [768, 1024], [1440, 900]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: width === 390 ? 'reduce' : 'no-preference' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 60000 });
    assert.ok(response?.ok(), `Store returned ${response?.status()}`);
    await page.locator('.shahad-hero').waitFor({ timeout: 30000 });
    const dimensions = await page.evaluate(() => ({
      direction: document.documentElement.dir,
      viewport: innerWidth,
      content: document.documentElement.scrollWidth,
    }));
    assert.ok(dimensions.content <= width + 1, `Horizontal overflow at ${width}px`);
    assert.ok(['ltr', 'rtl'].includes(dimensions.direction));

    const plans = page.locator('.shahad-info-plan');
    if (expectInformation) await plans.first().waitFor({ timeout: 30000 });
    if (await plans.count()) {
      assert.equal(await plans.count(), 3, 'Three information plans are expected');
      const links = await plans.locator('a').all();
      if (expectInformation) assert.equal(links.length, 3, 'Each plan should provide a contact link');
      for (const link of links) {
        assert.match(await link.getAttribute('href') || '', /^(tel:|mailto:|https:\/\/(wa\.me|api\.whatsapp\.com)\/)/);
      }
    }
    await page.locator('.shahad-hero .shahad-cta').click();
    if (await page.locator('#shahad-packages').count()) await page.locator('#shahad-packages').scrollIntoViewIfNeeded();
    assert.equal(errors.length, 0, errors.join('\n'));
    console.log(`${width}px: ${dimensions.direction}, ${await plans.count()} information plans, no page errors`);
    await page.close();
  }
} finally {
  await browser.close();
}
