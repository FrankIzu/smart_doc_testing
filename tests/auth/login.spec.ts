/**
 * Authentication Tests - Login
 */

import { test, expect } from '@playwright/test';
import { login, logout, testUsers } from '../utils/auth.helpers';

test.describe('Login Functionality', () => {
  test('should successfully login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    
    // Fill credentials
    await page.fill('input[type="text"], input[placeholder*="Username"]', testUsers.primary.username);
    await page.fill('input[type="password"]', testUsers.primary.password);
    
    // Submit
    await page.click('button:has-text("Sign in")');
    
    // Verify redirect to upload page
    await page.waitForURL(/\/(upload|calendar)/, { timeout: 15000 });
    
    // Verify user is logged in (profile button visible)
    await expect(page.locator('button:has-text("IF")')).toBeVisible();
  });

  test('should show login page elements', async ({ page }) => {
    await page.goto('/login');
    
    // Verify page title
    await expect(page).toHaveTitle(/Login.*GrabDocs/);
    
    // Verify form elements
    await expect(page.locator('input[type="text"], input[placeholder*="Username"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
    await expect(page.locator('button:has-text("Sign in")')).toBeVisible();
    
    // Verify additional options
    await expect(page.locator('text=Remember me')).toBeVisible();
    await expect(page.locator('a:has-text("Forgot")')).toBeVisible();
    await expect(page.locator('button:has-text("Continue with Google")')).toBeVisible();
    await expect(page.locator('a:has-text("Sign up")')).toBeVisible();
  });

  test('should toggle password visibility', async ({ page }) => {
    await page.goto('/login');
    
    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill('testpassword');
    
    // Password should be hidden initially
    await expect(passwordInput).toHaveAttribute('type', 'password');
    
    // Click eye icon to show password
    const toggleButton = page.locator('button').filter({ has: page.locator('img') }).nth(0);
    await toggleButton.click();
    
    // Password should be visible (type changed to text)
    await expect(page.locator('input[type="text"]').last()).toBeVisible();
  });

  test('should remember me checkbox work', async ({ page }) => {
    await page.goto('/login');
    
    const rememberMeCheckbox = page.locator('input[type="checkbox"]');
    
    // Initially unchecked
    await expect(rememberMeCheckbox).not.toBeChecked();
    
    // Click to check
    await rememberMeCheckbox.check();
    await expect(rememberMeCheckbox).toBeChecked();
  });

  test('should have forgot password link', async ({ page }) => {
    await page.goto('/login');
    
    const forgotLink = page.locator('a:has-text("Forgot")');
    await expect(forgotLink).toBeVisible();
    await expect(forgotLink).toHaveAttribute('href', '/forgot-password');
  });

  test('should have sign up link', async ({ page }) => {
    await page.goto('/login');
    
    const signupLink = page.locator('a:has-text("Sign up")');
    await expect(signupLink).toBeVisible();
    await expect(signupLink).toHaveAttribute('href', '/signup');
  });
});

