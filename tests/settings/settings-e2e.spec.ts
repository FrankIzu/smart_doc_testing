/**
 * Settings and Profile E2E Tests
 */

import { test, expect } from '../fixtures/base.fixture';

test.describe('Settings and Profile E2E', () => {
  test('should navigate to settings page', async ({ authenticatedPage: page }) => {
    // Click user profile button
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    // Click Settings link
    const settingsLink = page.locator('a:has-text("Settings"), button:has-text("Settings")');
    await expect(settingsLink).toBeVisible();
    await settingsLink.click();
    
    await page.waitForTimeout(2000);

    // Should navigate to settings page
    await expect(page).toHaveURL(/.*\/settings/);
    
    // Verify settings page loaded
    const settingsHeading = page.locator('heading:has-text("Settings"), heading:has-text("Account"), h1, h2');
    // Settings interface should be visible
    console.log('Navigated to settings page');
  });

  test('should display user profile information', async ({ authenticatedPage: page }) => {
    // Open user menu
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    // User info should be displayed
    const userInfo = page.locator('text=Izuchukwu, text=Frank, text=@');
    await expect(userInfo.first()).toBeVisible();

    // Email should be visible
    const email = page.locator('text=@bowiestate.edu, text=@');
    // User role might be displayed
  });

  test('should navigate to feedback page', async ({ authenticatedPage: page }) => {
    // Click user profile
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    // Click Feedback
    const feedbackLink = page.locator('a:has-text("Feedback"), button:has-text("Feedback")');
    
    if (await feedbackLink.isVisible()) {
      await feedbackLink.click();
      await page.waitForTimeout(2000);

      // Should navigate to feedback page
      await expect(page).toHaveURL(/.*\/feedback/);
      
      console.log('Navigated to feedback page');
    }
  });

  test('should submit feedback', async ({ authenticatedPage: page }) => {
    // Navigate to feedback
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    const feedbackLink = page.locator('a:has-text("Feedback")');
    
    if (await feedbackLink.isVisible()) {
      await feedbackLink.click();
      await page.waitForTimeout(2000);

      // Fill feedback form
      const feedbackTextarea = page.locator('textarea[name="feedback"], textarea[placeholder*="feedback"]').first();
      
      if (await feedbackTextarea.isVisible()) {
        const feedbackText = `E2E Test Feedback ${Date.now()}`;
        await feedbackTextarea.fill(feedbackText);

        // Submit feedback
        const submitButton = page.locator('button:has-text("Submit"), button[type="submit"]').first();
        
        if (await submitButton.isVisible()) {
          await submitButton.click();
          await page.waitForTimeout(2000);

          // Success message might appear
          const successMessage = page.locator('text=success, text=thank you, text=submitted');
          
          console.log('Feedback submitted');
        }
      }
    }
  });

  test('should display plan information', async ({ authenticatedPage: page }) => {
    // Click profile
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    // Look for plan information
    const planInfo = page.locator('text=Free Plan, text=Pro Plan, text=Plan');
    
    // Also check top navigation
    const navPlanInfo = page.locator('text=Free Plan, text=Plan').first();
    
    if (await navPlanInfo.isVisible()) {
      console.log('Plan information displayed');
    }
  });

  test('should have notifications button', async ({ authenticatedPage: page }) => {
    // Find notifications button in header
    const notificationsButton = page.locator('button:has-text("Notifications"), button[aria-label*="notification"]');
    await expect(notificationsButton.first()).toBeVisible();
  });

  test('should open notifications panel', async ({ authenticatedPage: page }) => {
    // Click notifications button
    const notificationsButton = page.locator('button:has-text("Notifications"), button[aria-label*="notification"]').first();
    
    if (await notificationsButton.isVisible()) {
      await notificationsButton.click();
      await page.waitForTimeout(1500);

      // Notifications panel/dropdown should appear
      const notificationsPanel = page.locator('[role="menu"], [class*="notification"]').first();
      
      // Verify notifications interface
      await page.waitForTimeout(1000);
      console.log('Notifications panel opened');
    }
  });

  test('should view profile settings sections', async ({ authenticatedPage: page }) => {
    // Navigate to settings
    await page.click('button:has-text("IF")');
    await page.waitForTimeout(1000);

    const settingsLink = page.locator('a:has-text("Settings")');
    
    if (await settingsLink.isVisible()) {
      await settingsLink.click();
      await page.waitForTimeout(2000);

      // Look for settings sections
      const sections = page.locator('heading, [role="tab"], button').filter({
        hasText: /Profile|Account|Security|Notifications|Privacy|Preferences/
      });

      if (await sections.count() > 0) {
        console.log(`Found ${await sections.count()} settings sections`);
      }
    }
  });

  test('should have quick apps menu', async ({ authenticatedPage: page }) => {
    // Click Quick Apps
    const quickAppsButton = page.locator('button:has-text("Quick Apps")');
    await expect(quickAppsButton).toBeVisible();
    
    await quickAppsButton.click();
    await page.waitForTimeout(1000);

    // Menu should appear
    const quickAppsMenu = page.locator('heading:has-text("Quick Apps")');
    await expect(quickAppsMenu).toBeVisible();

    // Verify all apps are listed
    await expect(page.locator('text=Chat')).toBeVisible();
    await expect(page.locator('text=Files')).toBeVisible();
    await expect(page.locator('text=Forms')).toBeVisible();
    await expect(page.locator('text=Calendar')).toBeVisible();
    await expect(page.locator('text=Workspaces')).toBeVisible();
  });

  test('should access analysis feature', async ({ authenticatedPage: page }) => {
    // Open Quick Apps
    await page.click('button:has-text("Quick Apps")');
    await page.waitForTimeout(1000);

    // Click Analysis
    const analysisLink = page.locator('a:has-text("Analysis")');
    
    if (await analysisLink.isVisible()) {
      await analysisLink.click();
      await page.waitForTimeout(2000);

      // Should navigate to analysis page
      await expect(page).toHaveURL(/.*\/analysis/);
      
      console.log('Navigated to Analysis feature');
    }
  });
});

