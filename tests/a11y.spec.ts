import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'];

for (const [name, size] of [
  ['desktop 1280x800', { width: 1280, height: 800 }],
  ['mobile 390x844', { width: 390, height: 844 }],
] as const) {
  test(`axe WCAG 2.2 AA, ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto('/');
    // Open every <details> so hidden content is audited too.
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

test('no horizontal overflow at 390px', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
