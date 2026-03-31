import { test as base } from '@playwright/test';
import { PageManager } from '../pages/PageManager';
import { ApiManager } from '../services/ApiManager';
import { type User } from '../types/user';

export const test = base.extend<{
  app: PageManager;
  api: ApiManager;
  defaultUser: User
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
});

export { expect } from '@playwright/test';