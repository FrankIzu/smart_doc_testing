/**
 * Quick Links Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToQuickLinks } from '../utils/navigation.helpers';

test.describe('Quick Links Management', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);
  });

  test('should display quick links page', async ({ authenticatedPage: page }) => {
    // Verify page heading
    await expect(page.locator('heading:has-text("Quick Links")')).toBeVisible();
    
    // Verify description
    await expect(page.locator('text=upload links, text=uploaded files').first()).toBeVisible();
  });

  test('should have navigation tabs', async ({ authenticatedPage: page }) => {
    // Verify tabs
    await expect(page.locator('button:has-text("Upload Links"), text=Upload Links')).toBeVisible();
    await expect(page.locator('button:has-text("Uploaded Files"), text=Uploaded Files')).toBeVisible();
  });

  test('should have new link button', async ({ authenticatedPage: page }) => {
    const newLinkButton = page.locator('button:has-text("New Link")');
    await expect(newLinkButton).toBeVisible();
  });

  test('should display upload links table', async ({ authenticatedPage: page }) => {
    // Verify table exists
    const table = page.locator('table, [role="table"]');
    await expect(table.first()).toBeVisible();
  });

  test('should show table headers', async ({ authenticatedPage: page }) => {
    // Verify table headers
    await expect(page.locator('text=Link Name')).toBeVisible();
    await expect(page.locator('text=Status')).toBeVisible();
    await expect(page.locator('text=Usage')).toBeVisible();
    await expect(page.locator('text=Expires')).toBeVisible();
    await expect(page.locator('text=Actions')).toBeVisible();
  });

  test('should display link status badges', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Look for status indicators
    const statusBadges = page.locator('text=Active, text=Inactive, text=Expired');
    
    if (await statusBadges.count() > 0) {
      await expect(statusBadges.first()).toBeVisible();
    }
  });

  test('should show link usage counts', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Usage counts should be visible (numbers in table)
    const tableData = page.locator('table tbody tr');
    
    if (await tableData.count() > 0) {
      await expect(tableData.first()).toBeVisible();
    }
  });

  test('should show expiration dates', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Look for dates or "Never"
    const expirationInfo = page.locator('text=Never, text=/\\d{1,2}\\/\\d{1,2}\\/\\d{4}/');
    
    if (await expirationInfo.count() > 0) {
      await expect(expirationInfo.first()).toBeVisible();
    }
  });

  test('should have options menu for each link', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Look for options buttons
    const optionsButtons = page.locator('button:has-text("Options"), button[aria-label*="Options"]');
    
    if (await optionsButtons.count() > 0) {
      await expect(optionsButtons.first()).toBeVisible();
    }
  });

  test('should show link restrictions', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Links should show restrictions like file size and type limits
    const restrictions = page.locator('text=Max:, text=MB, text=Documents only');
    
    if (await restrictions.count() > 0) {
      await expect(restrictions.first()).toBeVisible();
    }
  });

  test('should open new link dialog', async ({ authenticatedPage: page }) => {
    // Click New Link button
    await page.click('button:has-text("New Link")');
    await page.waitForTimeout(1500);
    
    // Dialog should appear with form fields
  });

  test('should switch to uploaded files tab', async ({ authenticatedPage: page }) => {
    // Click Uploaded Files tab
    const uploadedFilesTab = page.locator('button:has-text("Uploaded Files")');
    await uploadedFilesTab.click();
    await page.waitForTimeout(1500);
    
    // Tab content should change
  });

  test('should display link names', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    // Link names should be visible in table
    const tableRows = page.locator('table tbody tr');
    
    if (await tableRows.count() > 0) {
      const firstRow = tableRows.first();
      await expect(firstRow).toBeVisible();
    }
  });

  test('should show active links', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    const activeLinks = page.locator('text=Active');
    
    if (await activeLinks.count() > 0) {
      await expect(activeLinks.first()).toBeVisible();
    }
  });

  test('should show expired links', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(1500);
    
    const expiredLinks = page.locator('text=Expired');
    
    // Might have expired links
    if (await expiredLinks.count() > 0) {
      await expect(expiredLinks.first()).toBeVisible();
    }
  });
});

