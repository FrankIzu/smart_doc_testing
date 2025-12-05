/**
 * Authentication Helper Functions
 * Reusable functions for login/logout operations
 */

import { Page, expect } from '@playwright/test';
import { credentials } from '../../env.config';

export interface User {
  username: string;
  password: string;
}

export const testUsers = {
  primary: {
    username: credentials.username,
    password: credentials.password,
  },
  secondary: {
    username: 'francis',
    password: 'password123',
  },
};

/**
 * Login to the application
 */
export async function login(page: Page, user: User = testUsers.primary) {
  await page.goto('/login');
  
  // Wait for login page to load
  await page.waitForSelector('input[type="text"], input[placeholder*="Username"]', { timeout: 10000 });
  
  // Fill in credentials
  await page.fill('input[type="text"], input[placeholder*="Username"]', user.username);
  await page.fill('input[type="password"]', user.password);
  
  // Click sign in button
  await page.click('button:has-text("Sign in")');
  
  // Wait for navigation to complete (usually redirects to /upload)
  await page.waitForURL(/\/(upload|calendar|files)/, { timeout: 15000 });
  
  // Verify login successful by checking for user profile or logout button
  await expect(page.locator('button:has-text("IF"), button[aria-label*="profile"], button:has-text("' + user.username.substring(0, 2).toUpperCase() + '")')).toBeVisible({ timeout: 10000 });
}

/**
 * Logout from the application
 */
export async function logout(page: Page) {
  // Click user profile button
  await page.click('button:has-text("IF"), button[aria-label*="profile"]');
  
  // Wait for menu to appear
  await page.waitForSelector('button:has-text("Sign out"), a:has-text("Sign out")', { timeout: 5000 });
  
  // Click sign out
  await page.click('button:has-text("Sign out"), a:has-text("Sign out")');
  
  // Wait for redirect to login page
  await page.waitForURL('**/login', { timeout: 10000 });
  
  // Verify on login page
  await expect(page.locator('button:has-text("Sign in")')).toBeVisible();
}

/**
 * Check if user is logged in
 */
export async function isLoggedIn(page: Page): Promise<boolean> {
  try {
    const profileButton = page.locator('button:has-text("IF"), button[aria-label*="profile"]');
    await profileButton.waitFor({ state: 'visible', timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Navigate to home/upload page
 */
export async function goToHome(page: Page) {
  await page.click('a:has-text("Home"), a[href="/upload"]');
  await page.waitForURL('**/upload', { timeout: 5000 });
}

