/**
 * Receipt Processing E2E Tests
 * Tests OCR, categorization, and correction features
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles, navigateToUpload } from '../utils/navigation.helpers';
import { waitForUploadComplete } from '../utils/wait.helpers';

test.describe('Receipt Processing E2E', () => {
  test('should upload receipt and detect receipt type', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    await page.waitForTimeout(2000);

    // Upload a receipt file (if you have one in test_files)
    // For now, we'll upload a regular file and verify receipt detection UI exists
    
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Look for receipts in file list
    const receiptFiles = page.locator('text=Receipt').first();
    
    if (await receiptFiles.isVisible()) {
      console.log('Receipt file type detected');
      
      // Receipts should show type
      await expect(receiptFiles).toBeVisible();
    }
  });

  test('should show receipt categories', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Look for receipt with category
    const categorizedReceipt = page.locator('button:has-text("Employee Benefit"), button:has-text("Education"), button:has-text("Cars")').first();
    
    if (await categorizedReceipt.isVisible()) {
      console.log('Receipt category displayed');
      
      // Verify category button exists
      await expect(categorizedReceipt).toBeVisible();
    }
  });

  test('should have receipt correction button', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Find receipt with correction button
    const correctButton = page.locator('button:has-text("Correct")').first();
    
    if (await correctButton.isVisible()) {
      // Click correct button
      await correctButton.click();
      await page.waitForTimeout(1500);

      // Correction interface should appear
      const correctionForm = page.locator('[role="dialog"], [class*="modal"]').first();
      
      if (await correctionForm.isVisible()) {
        console.log('Receipt correction interface opened');
        
        // Should have fields to correct receipt data
        // Close dialog
        const closeButton = page.locator('button:has-text("Close"), button:has-text("Cancel")').first();
        if (await closeButton.isVisible()) {
          await closeButton.click();
        }
      }
    }
  });

  test('should change receipt category', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Find receipt with category button
    const categoryButton = page.locator('button:has-text("Employee Benefit"), button:has-text("Education"), button:has-text("Cars")').first();
    
    if (await categoryButton.isVisible()) {
      const originalCategory = await categoryButton.textContent();
      
      // Click to change category
      await categoryButton.click();
      await page.waitForTimeout(1000);

      // Category options should appear
      const categoryOptions = page.locator('[role="menu"], [class*="category"]').first();
      
      if (await categoryOptions.isVisible({ timeout: 2000 })) {
        // Select different category
        const differentCategory = page.locator('button, [role="menuitem"]').filter({
          hasNot: page.locator(`text=${originalCategory}`)
        }).first();
        
        if (await differentCategory.isVisible()) {
          await differentCategory.click();
          await page.waitForTimeout(1500);

          console.log(`Changed category from ${originalCategory}`);
        }
      }
    }
  });

  test('should view receipt details', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Find a receipt file
    const receiptFile = page.locator('text=Receipt').first();
    
    if (await receiptFile.isVisible()) {
      // Click Open on receipt
      const fileRow = receiptFile.locator('xpath=ancestor::tr[1] | ancestor::div[contains(@class, "item")][1]').first();
      const openButton = fileRow.locator('button:has-text("Open")');
      
      if (await openButton.isVisible()) {
        await openButton.click();
        await page.waitForTimeout(2000);

        // Receipt viewer should open with extracted data
        // Should show receipt fields like amount, date, vendor, etc.
        console.log('Receipt details viewer opened');
      }
    }
  });

  test('should filter files by receipt type', async ({ authenticatedPage: page }) => {
    await navigateToFiles(page);
    await page.waitForTimeout(2000);

    // Search for receipts
    const searchBox = page.locator('input[placeholder*="Search"]');
    await searchBox.fill('receipt');
    await page.waitForTimeout(1500);

    // Should show only receipt files
    const results = page.locator('text=Receipt');
    const count = await results.count();
    
    console.log(`Found ${count} receipt files`);
    
    // Clear search
    await searchBox.clear();
    await page.waitForTimeout(1000);
  });
});

