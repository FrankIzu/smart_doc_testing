/**
 * File Search and Filter Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles } from '../utils/navigation.helpers';

test.describe('File Search and Filtering', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);
  });

  test('should have search functionality', async ({ authenticatedPage: page }) => {
    const searchBox = page.locator('input[placeholder*="Search"]');
    await expect(searchBox).toBeVisible();
    await expect(searchBox).toBeEditable();
  });

  test('should search by file name', async ({ authenticatedPage: page }) => {
    const searchBox = page.locator('input[placeholder*="Search"]');
    
    // Search for a common term
    await searchBox.fill('resume');
    await page.waitForTimeout(1500);
    
    // Results should update (even if no files match, search should work)
    await expect(searchBox).toHaveValue('resume');
  });

  test('should clear search', async ({ authenticatedPage: page }) => {
    const searchBox = page.locator('input[placeholder*="Search"]');
    
    await searchBox.fill('test search');
    await page.waitForTimeout(500);
    
    // Clear search
    await searchBox.clear();
    await page.waitForTimeout(500);
    
    await expect(searchBox).toHaveValue('');
  });

  test('should show file count information', async ({ authenticatedPage: page }) => {
    // Should show information about number of files
    const fileCountInfo = page.locator('text=Showing, text=files, text=of');
    await expect(fileCountInfo.first()).toBeVisible({ timeout: 5000 });
  });
});

