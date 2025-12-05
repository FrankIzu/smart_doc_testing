/**
 * Base Test Fixtures
 * Provides authenticated page context for tests
 */

import { test as base, Page } from '@playwright/test';
import { login, testUsers, User } from '../utils/auth.helpers';

type TestFixtures = {
  authenticatedPage: Page;
  secondUserPage: Page;
};

/**
 * Fixture that provides an authenticated page
 */
export const test = base.extend<TestFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Login before each test
    await login(page, testUsers.primary);
    
    // Use the authenticated page
    await use(page);
    
    // Cleanup happens automatically
  },
  
  secondUserPage: async ({ browser }, use) => {
    // Create a new browser context for second user
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // Login with second user
    await login(page, testUsers.secondary);
    
    // Use the second user's page
    await use(page);
    
    // Cleanup
    await context.close();
  },
});

export { expect } from '@playwright/test';

