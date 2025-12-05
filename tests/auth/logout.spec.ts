/**
 * Authentication Tests - Logout
 */

import { test, expect } from '../fixtures/base.fixture';
import { logout } from '../utils/auth.helpers';

test.describe('Logout Functionality', () => {
  test('should successfully logout', async ({ authenticatedPage: page }) => {
    // Verify we're logged in
    await expect(page.locator('button:has-text("IF")')).toBeVisible();
    
    // Logout
    await logout(page);
    
    // Verify we're on login page
    await expect(page).toHaveURL(/.*\/login/);
    await expect(page.locator('button:has-text("Sign in")')).toBeVisible();
  });

  test('should show user menu when clicking profile', async ({ authenticatedPage: page }) => {
    // Click profile button
    await page.click('button:has-text("IF")');
    
    // Verify menu appears with expected items
    await expect(page.locator('a:has-text("Settings"), button:has-text("Settings")')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('a:has-text("Feedback"), button:has-text("Feedback")')).toBeVisible();
    await expect(page.locator('button:has-text("Sign out"), a:has-text("Sign out")')).toBeVisible();
  });

  test('should display user information in profile menu', async ({ authenticatedPage: page }) => {
    // Click profile button
    await page.click('button:has-text("IF")');
    
    // Wait for menu
    await page.waitForTimeout(1000);
    
    // Verify user name or email is displayed
    const userInfo = page.locator('text=Izuchukwu, text=Frank, text=@');
    await expect(userInfo.first()).toBeVisible({ timeout: 5000 });
  });
});

