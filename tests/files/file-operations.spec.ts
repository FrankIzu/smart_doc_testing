/**
 * File Operations Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles } from '../utils/navigation.helpers';

test.describe('File Operations', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000); // Wait for files to load
  });

  test('should display files page with file list', async ({ authenticatedPage: page }) => {
    // Verify page title
    await expect(page.locator('heading:has-text("Quick Files")')).toBeVisible();
    
    // Verify upload area
    await expect(page.locator('text=Drop files')).toBeVisible();
    
    // Verify search box
    await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
  });

  test('should show file operations buttons for each file', async ({ authenticatedPage: page }) => {
    // Wait for at least one file to be visible
    const firstFile = page.locator('[role="list"] > div, table tbody tr').first();
    await expect(firstFile).toBeVisible({ timeout: 10000 });
    
    // Verify action buttons are present
    await expect(page.locator('button:has-text("Open")')).toBeVisible();
    await expect(page.locator('button:has-text("Download")')).toBeVisible();
  });

  test('should have pagination controls', async ({ authenticatedPage: page }) => {
    // Check for pagination elements
    const pagination = page.locator('text=per page, text=Page');
    await expect(pagination.first()).toBeVisible({ timeout: 5000 });
  });

  test('should have select all checkbox', async ({ authenticatedPage: page }) => {
    // Look for select all checkbox
    await expect(page.locator('text=Select All')).toBeVisible({ timeout: 5000 });
  });

  test('should have refresh button', async ({ authenticatedPage: page }) => {
    const refreshButton = page.locator('button:has-text("Refresh")');
    await expect(refreshButton).toBeVisible();
    
    // Click refresh
    await refreshButton.click();
    await page.waitForTimeout(1000);
    
    // Page should still show files
    await expect(page.locator('heading:has-text("Quick Files")')).toBeVisible();
  });

  test('should allow searching files', async ({ authenticatedPage: page }) => {
    const searchInput = page.locator('input[placeholder*="Search"]');
    await expect(searchInput).toBeVisible();
    
    // Type in search
    await searchInput.fill('resume');
    await page.waitForTimeout(1000);
    
    // Search should filter results (or show no change if no matching files)
  });

  test('should show file metadata', async ({ authenticatedPage: page }) => {
    // Files should show type and date
    const fileItems = page.locator('[role="list"] > div, table tbody tr');
    const firstFile = fileItems.first();
    
    await expect(firstFile).toBeVisible({ timeout: 10000 });
    
    // Should have file type indicators
    await expect(page.locator('text=Document, text=Receipt, text=Spreadsheet, text=Presentation').first()).toBeVisible({ timeout: 5000 });
  });

  test('should have view bookmarks button', async ({ authenticatedPage: page }) => {
    await expect(page.locator('button:has-text("View Bookmarks"), button:has-text("Bookmarks")')).toBeVisible();
  });

  test('should change pagination size', async ({ authenticatedPage: page }) => {
    // Find the per-page selector
    const perPageSelect = page.locator('select, [role="combobox"]').first();
    
    if (await perPageSelect.isVisible()) {
      await perPageSelect.click();
      
      // Options should be visible
      await expect(page.locator('option:has-text("20"), text=20 per page')).toBeVisible({ timeout: 2000 });
    }
  });
});

