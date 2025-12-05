/**
 * File Upload Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles, navigateToUpload } from '../utils/navigation.helpers';
import { waitForUploadComplete } from '../utils/wait.helpers';
import { TEST_FILES } from '../utils/test-data';

test.describe('File Upload', () => {
  test('should upload a PDF file successfully', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Find and click the file input
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.resume.path);
    
    // Wait for upload to complete
    await waitForUploadComplete(page);
    
    // Verify file appears in the list
    await expect(page.locator(`text=${TEST_FILES.resume.name.substring(0, 20)}`)).toBeVisible({ timeout: 10000 });
  });

  test('should upload a spreadsheet file successfully', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.schedule.path);
    
    await waitForUploadComplete(page);
    
    // Verify file appears
    await expect(page.locator(`text=${TEST_FILES.schedule.name.substring(0, 15)}`)).toBeVisible({ timeout: 10000 });
  });

  test('should upload a presentation file successfully', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.report.path);
    
    await waitForUploadComplete(page);
    
    // Verify file appears
    await expect(page.locator(`text=Francis`)).toBeVisible({ timeout: 10000 });
  });

  test('should show upload area on home page', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify upload area elements
    await expect(page.locator('text=Drop files, text=click to browse')).toBeVisible();
    await expect(page.locator('button:has-text("Choose File")')).toBeVisible();
  });

  test('should show cloud storage integration options', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Look for Dropbox and Google Drive buttons
    await expect(page.locator('button:has-text("Dropbox"), text=Dropbox')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('button:has-text("Google Drive"), text=Google Drive')).toBeVisible();
  });

  test('should show upload limits information', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify upload limit text is shown
    await expect(page.locator('text=3 files per upload')).toBeVisible();
    await expect(page.locator('text=Wait for completion')).toBeVisible();
  });
});

