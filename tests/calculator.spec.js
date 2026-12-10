import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('shows the page title', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Calculator' })).toBeVisible();
});

test('adds two numbers', async ({ page }) => {
  await page.getByLabel('First number').fill('2');
  await page.getByLabel('Second number').fill('3');
  await page.getByRole('button', { name: 'Add' }).click();

  await expect(page.getByRole('status')).toHaveText('Result: 5');
});

test('adds negative numbers', async ({ page }) => {
  await page.getByLabel('First number').fill('-4');
  await page.getByLabel('Second number').fill('1');
  await page.getByRole('button', { name: 'Add' }).click();

  await expect(page.getByRole('status')).toHaveText('Result: -3');
});
