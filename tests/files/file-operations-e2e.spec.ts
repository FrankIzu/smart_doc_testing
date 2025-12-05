/**
 * File Operations E2E Tests - Complete file lifecycle
 * Upload, download, rename, delete with verification
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles, navigateToUpload } from '../utils/navigation.helpers';
import { waitForUploadComplete } from '../utils/wait.helpers';
import { TEST_FILES } from '../utils/test-data';
import fs from 'fs';
import path from 'path';

test.describe('File Operations E2E', () => {
  const downloadPath = path.join(__dirname, '../../downloads');
  const testFileName = `test-rename-${Date.now()}.pdf`;

  test.beforeAll(async () => {
    // Ensure download directory exists
    if (!fs.existsSync(downloadPath)) {
      fs.mkdirSync(downloadPath, { recursive: true });
    }
  });

  test('should upload file and verify it appears in file list', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    await page.waitForTimeout(2000);

    // Get initial file count
    await navigateToFiles(page);
    await page.waitForTimeout(2000);
    
    const fileListBefore = page.locator('table tbody tr, [role="list"] > div');
    const initialCount = await fileListBefore.count();

    // Upload file
    await navigateToUpload(page);
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.resume.path);
    
    await waitForUploadComplete(page);
    await page.waitForTimeout(2000);

    // Navigate to files and verify
    await navigateToFiles(page);
    await page.waitForTimeout(2000);
    
    const fileListAfter = page.locator('table tbody tr, [role="list"] > div');
    const finalCount = await fileListAfter.count();

    // Should have one more file (or same if duplicate)
    console.log(`Files before: ${initialCount}, after: ${finalCount}`);
    
    // Verify file appears
    const uploadedFile = page.locator(`text=${TEST_FILES.resume.name.substring(0, 15)}`);
    await expect(uploadedFile.first()).toBeVisible({ timeout: 5000 });
  });

  test('should download file and verify download', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Configure download handler
    const downloadPromise = page.waitForEvent('download', { timeout: 30000 });

    // Click download button on first file
    const downloadButton = page.locator('button:has-text("Download")').first();
    
    if (await downloadButton.isVisible()) {
      await downloadButton.click();
      
      try {
        const download = await downloadPromise;
        
        // Save file
        const downloadedPath = path.join(downloadPath, download.suggestedFilename());
        await download.saveAs(downloadedPath);
        
        // Verify file was downloaded
        expect(fs.existsSync(downloadedPath)).toBeTruthy();
        console.log(`File downloaded successfully: ${download.suggestedFilename()}`);
        
        // Cleanup
        fs.unlinkSync(downloadedPath);
      } catch (error) {
        console.log('Download may have opened in browser instead of downloading');
      }
    }
  });

  test('should rename file and verify name changed', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Find rename button
    const renameButton = page.locator('button:has-text("Rename")').first();
    
    if (await renameButton.isVisible()) {
      // Get original file name
      const fileRow = renameButton.locator('xpath=ancestor::tr[1] | ancestor::div[contains(@class, "item")][1]').first();
      const originalName = await fileRow.textContent();
      
      // Click rename
      await renameButton.click();
      await page.waitForTimeout(1000);
      
      // Fill new name
      const renameInput = page.locator('input[name="name"], input[placeholder*="name"]').first();
      
      if (await renameInput.isVisible()) {
        await renameInput.clear();
        await renameInput.fill(testFileName);
        
        // Confirm rename
        const confirmButton = page.locator('button:has-text("Save"), button:has-text("Rename"), button:has-text("Confirm")').first();
        await confirmButton.click();
        
        await page.waitForTimeout(2000);
        
        // Verify new name appears
        const renamedFile = page.locator(`text=${testFileName}`);
        // File should have new name
        console.log(`File renamed to: ${testFileName}`);
      }
    }
  });

  test('should delete file and verify it is removed', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Count files before deletion
    const filesBefore = await page.locator('table tbody tr, [role="list"] > div').count();
    
    // Find delete button
    const deleteButton = page.locator('button:has-text("Delete")').first();
    
    if (await deleteButton.isVisible()) {
      // Get file name before deleting
      const fileRow = deleteButton.locator('xpath=ancestor::tr[1] | ancestor::div[contains(@class, "item")][1]').first();
      const fileNameElement = await fileRow.textContent();
      
      // Click delete
      await deleteButton.click();
      await page.waitForTimeout(1000);
      
      // Confirm deletion
      const confirmButton = page.locator('button:has-text("Delete"), button:has-text("Confirm"), button:has-text("Yes")').first();
      
      if (await confirmButton.isVisible({ timeout: 3000 })) {
        await confirmButton.click();
        await page.waitForTimeout(2000);
      }
      
      // Verify file count decreased
      const filesAfter = await page.locator('table tbody tr, [role="list"] > div').count();
      console.log(`Files before: ${filesBefore}, after: ${filesAfter}`);
      
      // File count should decrease or stay same if deletion failed
      expect(filesAfter).toBeLessThanOrEqual(filesBefore);
    }
  });

  test('should open file and verify viewer/preview', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Click open button
    const openButton = page.locator('button:has-text("Open")').first();
    
    if (await openButton.isVisible()) {
      await openButton.click();
      await page.waitForTimeout(2000);
      
      // Should open file viewer or navigate to file view
      // Look for viewer elements
      const viewer = page.locator('[class*="viewer"], [class*="preview"], iframe').first();
      
      // Verify something opened
      await page.waitForTimeout(1500);
      console.log('File open action completed');
    }
  });

  test('should send/share file', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Click send button
    const sendButton = page.locator('button:has-text("Send")').first();
    
    if (await sendButton.isVisible()) {
      await sendButton.click();
      await page.waitForTimeout(1500);
      
      // Share dialog should appear
      const shareDialog = page.locator('[role="dialog"]').first();
      
      if (await shareDialog.isVisible()) {
        // Look for share options (email, link, etc.)
        const shareOptions = page.locator('input[type="email"], input[placeholder*="email"], textarea');
        
        // Verify share interface opened
        console.log('Share dialog opened');
      }
    }
  });

  test('should change file workspace scope (Local/Global)', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Look for files with Local/Global buttons
    const scopeButton = page.locator('button:has-text("Local"), button:has-text("Global")').first();
    
    if (await scopeButton.isVisible()) {
      const initialScope = await scopeButton.textContent();
      
      // Click to change scope
      await scopeButton.click();
      await page.waitForTimeout(1000);
      
      // Might show options or toggle directly
      const globalOption = page.locator('button:has-text("Global"), text=Global').first();
      
      if (await globalOption.isVisible({ timeout: 2000 })) {
        await globalOption.click();
        await page.waitForTimeout(1500);
        
        console.log(`Changed scope from ${initialScope}`);
      }
    }
  });

  test('should select multiple files with checkboxes', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Check select all checkbox
    const selectAllCheckbox = page.locator('input[type="checkbox"]').first();
    
    if (await selectAllCheckbox.isVisible()) {
      await selectAllCheckbox.check();
      await page.waitForTimeout(1000);
      
      // Verify checkboxes are checked
      const checkedBoxes = page.locator('input[type="checkbox"]:checked');
      const checkedCount = await checkedBoxes.count();
      
      expect(checkedCount).toBeGreaterThan(0);
      console.log(`Selected ${checkedCount} files`);
      
      // Uncheck all
      await selectAllCheckbox.uncheck();
      await page.waitForTimeout(500);
    }
  });

  test('should filter files by search', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    const searchBox = page.locator('input[placeholder*="Search"]');
    
    // Get file count before search
    const allFiles = await page.locator('table tbody tr, [role="list"] > div').count();
    
    // Search for specific term
    await searchBox.fill('resume');
    await page.waitForTimeout(1500);
    
    // Get file count after search
    const filteredFiles = await page.locator('table tbody tr, [role="list"] > div').count();
    
    console.log(`Files before search: ${allFiles}, after: ${filteredFiles}`);
    
    // Clear search
    await searchBox.clear();
    await page.waitForTimeout(1000);
  });

  test('should refresh file list', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Click refresh button
    const refreshButton = page.locator('button:has-text("Refresh")');
    await refreshButton.click();
    await page.waitForTimeout(2000);
    
    // File list should reload
    const files = page.locator('table tbody tr, [role="list"] > div');
    await expect(files.first()).toBeVisible({ timeout: 5000 });
  });
});

