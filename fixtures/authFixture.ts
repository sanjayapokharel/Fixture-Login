import { test as base, expect, Page } from '@playwright/test';

type Fixtures = {
  loggedInPage: Page;
};

const authFile = 'playwright/auth/user.json';

export const test = base.extend<Fixtures>({
  loggedInPage: async ({ browser }, use) => {
    const context = await browser.newContext({
      storageState: authFile,
    });

    const page = await context.newPage();
    await page.goto('/', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    // Check if already logged in; if not, perform login
    const logoutLink = page.getByRole('link', { name: 'Logout' });
    if (!(await logoutLink.isVisible({ timeout: 5000 }).catch(() => false))) {
      // Not logged in, perform login
      await page.goto('/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.fill('input[data-qa="login-email"]', process.env.TEST_EMAIL ?? '');
      await page.fill('input[data-qa="login-password"]', process.env.TEST_PASSWORD ?? '');
      await page.click('button[data-qa="login-button"]');
      await logoutLink.waitFor({ state: 'visible', timeout: 15000 });
    }

    await use(page);

    await context.close();
  },
});

export { expect };