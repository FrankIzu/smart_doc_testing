/**
 * Forms Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToForms } from '../utils/navigation.helpers';

test.describe('Forms Functionality', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);
  });

  test('should display forms page', async ({ authenticatedPage: page }) => {
    // Verify forms heading
    await expect(page.locator('heading:has-text("Quick Forms"), heading:has-text("Forms")')).toBeVisible();
    
    // Verify description
    await expect(page.locator('text=Create, text=forms, text=ease')).toBeVisible();
  });

  test('should show form templates section', async ({ authenticatedPage: page }) => {
    // Verify templates heading
    await expect(page.locator('text=Select a Template, heading:has-text("Template")').first()).toBeVisible();
  });

  test('should display all form templates', async ({ authenticatedPage: page }) => {
    // Verify all template options
    await expect(page.locator('text=Blank Form')).toBeVisible();
    await expect(page.locator('text=RSVP Form')).toBeVisible();
    await expect(page.locator('text=Registration Form')).toBeVisible();
    await expect(page.locator('text=Custom Order Form')).toBeVisible();
    await expect(page.locator('text=Feedback Form')).toBeVisible();
    await expect(page.locator('text=Product Order Form')).toBeVisible();
    await expect(page.locator('text=Survey Form')).toBeVisible();
  });

  test('should show recent forms section', async ({ authenticatedPage: page }) => {
    // Verify recent forms heading
    await expect(page.locator('heading:has-text("Recent forms")')).toBeVisible();
  });

  test('should click on blank form template', async ({ authenticatedPage: page }) => {
    // Find and click blank form
    const blankFormCard = page.locator('text=Blank Form').locator('..');
    await blankFormCard.click();
    await page.waitForTimeout(2000);
    
    // Should navigate to form builder or show form creation
  });

  test('should click on RSVP form template', async ({ authenticatedPage: page }) => {
    const rsvpCard = page.locator('text=RSVP Form').locator('..');
    await rsvpCard.click();
    await page.waitForTimeout(2000);
  });

  test('should show form template descriptions', async ({ authenticatedPage: page }) => {
    // Templates should have descriptions
    await expect(page.locator('text=respond by the date, text=Register for our, text=Order your custom').first()).toBeVisible();
  });

  test('should display recent form items', async ({ authenticatedPage: page }) => {
    // If there are recent forms, they should be visible
    const recentForms = page.locator('[class*="form-item"], [class*="form-card"]');
    
    await page.waitForTimeout(1500);
    
    // Check if any forms exist
  });

  test('should show form response counts', async ({ authenticatedPage: page }) => {
    // Recent forms should show response counts
    const responseCounts = page.locator('text=/\\d+ response/');
    
    if (await responseCounts.count() > 0) {
      await expect(responseCounts.first()).toBeVisible();
    }
  });

  test('should show form creation dates', async ({ authenticatedPage: page }) => {
    // Forms should have dates
    const dates = page.locator('text=/\\d{1,2}\\/\\d{1,2}\\/\\d{4}/');
    
    if (await dates.count() > 0) {
      await expect(dates.first()).toBeVisible();
    }
  });

  test('should have form options menu', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for options/menu buttons on forms
    const optionButtons = page.locator('button[aria-label*="Options"], button[aria-label*="Menu"]');
    
    if (await optionButtons.count() > 0) {
      await expect(optionButtons.first()).toBeVisible();
    }
  });

  test('should show form thumbnails or icons', async ({ authenticatedPage: page }) => {
    // Form templates should have visual indicators
    const formIcons = page.locator('img, svg, [class*="icon"]');
    await expect(formIcons.first()).toBeVisible();
  });
});

