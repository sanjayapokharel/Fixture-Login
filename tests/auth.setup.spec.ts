import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config({ path: 'env/.env' });

if (!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD) {
  throw new Error('Missing TEST_EMAIL or TEST_PASSWORD in env/.env');
}

const authFile = 'playwright/auth/user.json';

setup('authenticate user', async ({ page }) => {
  if (fs.existsSync(authFile)) {
    console.log('Auth file already exists, skipping login');
    return;
  }
  fs.mkdirSync('playwright/auth', { recursive: true });

  await page.goto('/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  await expect(page.locator('input[data-qa="login-email"]')).toBeVisible({ timeout: 10000 });
  await page.fill('input[data-qa="login-email"]', process.env.TEST_EMAIL ?? '');
  await page.fill('input[data-qa="login-password"]', process.env.TEST_PASSWORD ?? '');
  await page.click('button[data-qa="login-button"]');
  await page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  await expect(page.getByRole('link', { name: 'Logout' })).toBeVisible({ timeout: 15000 });

  await page.context().storageState({ path: authFile });
});

