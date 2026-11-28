import { test, expect } from '@playwright/test';

const SECTIONS = [
  'Selected work',
  'Experience',
  'Earlier projects',
  'Skills',
  'Education',
  'Certifications & awards',
];

test('page loads with name and every section', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Rupali Bhatnagar');
  for (const s of SECTIONS) {
    await expect(page.getByRole('heading', { level: 2, name: s })).toBeVisible();
  }
});

test('résumé PDF link returns 200', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.getByRole('link', { name: 'Résumé (PDF)' }).getAttribute('href');
  expect(href).toBeTruthy();
  const res = await request.get(href!);
  expect(res.status()).toBe(200);
});
