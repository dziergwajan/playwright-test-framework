import { test as base, type Page } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { ApiManager } from '../services/ApiManager';
import { type User } from '../types/user';

export const test = base.extend<{
  app: PageManager;
  api: ApiManager;
  defaultUser: User;
  authenticatedPage: Page;
}>({
  app: async ({ page }, use) => {
    const app = new PageManager(page);
    await use(app);
  },
  api: async ({}, use) => {
    const api = new ApiManager();
    await api.init();
    await use(api);
    await api.dispose();
  },
  defaultUser: async ({ }, use) => {
    // Constructs the user from environment variables
    const user: User = {
      email: process.env.TEST_USER_EMAIL || 'MISSING_ENV_EMAIL',
      password: process.env.TEST_USER_PASSWORD || 'MISSING_ENV_PASSWORD',
    };
    await use(user);
  },

  /**
   * Provides a browser page that is already authenticated via API login.
   * Use this fixture in hybrid/integration tests to skip UI login entirely.
   */
  authenticatedPage: async ({ page, api, defaultUser }, use) => {
    const token = await api.auth.login(defaultUser);
    await page.goto('/');
    await page.evaluate((t) => {
      window.sessionStorage.setItem('auth-token', t);
      window.localStorage.setItem('auth-token', t);
    }, token);
    await use(page);
  },
});

export { expect } from '@playwright/test';