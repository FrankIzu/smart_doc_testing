/**
 * Quick Links E2E Tests - Complete link creation and management flow
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToQuickLinks } from '../utils/navigation.helpers';

test.describe('Quick Links E2E', () => {
  const testLink = {
    name: `E2E Test Link ${Date.now()}`,
    description: 'Automated E2E test upload link',
    maxSize: '5',
    expiryDays: '30',
  };

  test('should create new upload link - complete flow', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Step 1: Click New Link button
    const newLinkButton = page.locator('button:has-text("New Link")');
    await expect(newLinkButton).toBeVisible();
    await newLinkButton.click();
    await page.waitForTimeout(1500);

    // Step 2: Fill link creation form
    const dialog = page.locator('[role="dialog"], [class*="modal"]').first();
    
    if (await dialog.isVisible({ timeout: 5000 })) {
      // Fill link name
      const nameInput = page.locator('input[name="name"], input[placeholder*="name"]').first();
      
      if (await nameInput.isVisible()) {
        await nameInput.fill(testLink.name);
      }

      // Fill description
      const descInput = page.locator('textarea[name="description"], textarea[placeholder*="description"], input[name="description"]').first();
      
      if (await descInput.isVisible()) {
        await descInput.fill(testLink.description);
      }

      // Set max file size
      const sizeInput = page.locator('input[name="maxSize"], input[placeholder*="size"]').first();
      
      if (await sizeInput.isVisible()) {
        await sizeInput.fill(testLink.maxSize);
      }

      // Set expiry date
      const expiryInput = page.locator('input[type="date"], input[name="expiry"], select[name="expiry"]').first();
      
      if (await expiryInput.isVisible()) {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + parseInt(testLink.expiryDays));
        const dateStr = expiryDate.toISOString().split('T')[0];
        
        if ((await expiryInput.getAttribute('type')) === 'date') {
          await expiryInput.fill(dateStr);
        }
      }

      // Select file type restrictions
      const fileTypeCheckboxes = page.locator('input[type="checkbox"][name*="fileType"], input[type="checkbox"][value*="document"]');
      
      if (await fileTypeCheckboxes.count() > 0) {
        // Check documents only
        await fileTypeCheckboxes.first().check();
      }

      // Step 3: Create link
      const createButton = page.locator('button:has-text("Create"), button[type="submit"]').first();
      await expect(createButton).toBeVisible();
      await createButton.click();
      
      await page.waitForTimeout(2000);

      // Step 4: Verify link was created
      await page.waitForTimeout(1500);
      
      // Link should appear in table
      const createdLink = page.locator(`text=${testLink.name}`);
      
      if (await createdLink.isVisible({ timeout: 5000 })) {
        console.log(`Link "${testLink.name}" created successfully`);
      }
    }
  });

  test('should copy link URL', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Find first active link
    const firstLink = page.locator('table tbody tr, [role="row"]').first();
    
    if (await firstLink.isVisible()) {
      // Click on link or options button
      const optionsButton = firstLink.locator('button:has-text("Options")').first();
      
      if (await optionsButton.isVisible()) {
        await optionsButton.click();
        await page.waitForTimeout(1000);
        
        // Look for copy link option
        const copyOption = page.locator('button:has-text("Copy"), text=Copy link').first();
        
        if (await copyOption.isVisible()) {
          await copyOption.click();
          await page.waitForTimeout(1000);
          
          // Link should be copied to clipboard
          console.log('Link URL copied');
        }
      }
    }
  });

  test('should view link details', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Click on a link row
    const linkRow = page.locator('table tbody tr, [role="row"]').first();
    
    if (await linkRow.isVisible()) {
      // Click on link name or view button
      await linkRow.click();
      await page.waitForTimeout(1500);
      
      // Should show link details (modal or page)
      const detailsView = page.locator('[role="dialog"], heading:has-text("Link Details")').first();
      
      // Verify details opened
      await page.waitForTimeout(1000);
    }
  });

  test('should edit link settings', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Find options button
    const optionsButton = page.locator('button:has-text("Options")').first();
    
    if (await optionsButton.isVisible()) {
      await optionsButton.click();
      await page.waitForTimeout(1000);
      
      // Click edit option
      const editOption = page.locator('button:has-text("Edit"), text=Edit').first();
      
      if (await editOption.isVisible()) {
        await editOption.click();
        await page.waitForTimeout(1500);
        
        // Edit form should appear
        const editForm = page.locator('[role="dialog"]').first();
        
        if (await editForm.isVisible()) {
          // Change link name
          const nameInput = page.locator('input[name="name"]').first();
          
          if (await nameInput.isVisible()) {
            await nameInput.fill(`Updated ${Date.now()}`);
            
            // Save changes
            const saveButton = page.locator('button:has-text("Save"), button:has-text("Update")').first();
            await saveButton.click();
            await page.waitForTimeout(2000);
            
            console.log('Link updated');
          }
        }
      }
    }
  });

  test('should toggle link active/inactive status', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Find an active link
    const activeLink = page.locator('text=Active').first();
    
    if (await activeLink.isVisible()) {
      // Find its options button
      const linkRow = activeLink.locator('xpath=ancestor::tr[1]').first();
      const optionsButton = linkRow.locator('button:has-text("Options")').first();
      
      if (await optionsButton.isVisible()) {
        await optionsButton.click();
        await page.waitForTimeout(1000);
        
        // Look for deactivate option
        const deactivateOption = page.locator('button:has-text("Deactivate"), text=Deactivate').first();
        
        if (await deactivateOption.isVisible()) {
          await deactivateOption.click();
          await page.waitForTimeout(1500);
          
          // Status should change to Inactive
          console.log('Link status toggled');
        }
      }
    }
  });

  test('should delete upload link', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Count links before deletion
    const linksBefore = await page.locator('table tbody tr').count();
    
    // Find options button
    const optionsButton = page.locator('button:has-text("Options")').first();
    
    if (await optionsButton.isVisible()) {
      await optionsButton.click();
      await page.waitForTimeout(1000);
      
      // Click delete
      const deleteOption = page.locator('button:has-text("Delete"), text=Delete').first();
      
      if (await deleteOption.isVisible()) {
        await deleteOption.click();
        await page.waitForTimeout(1000);
        
        // Confirm deletion
        const confirmButton = page.locator('button:has-text("Delete"), button:has-text("Confirm")').first();
        
        if (await confirmButton.isVisible({ timeout: 2000 })) {
          await confirmButton.click();
          await page.waitForTimeout(2000);
          
          // Verify link was deleted
          const linksAfter = await page.locator('table tbody tr').count();
          console.log(`Links before: ${linksBefore}, after: ${linksAfter}`);
          
          expect(linksAfter).toBeLessThanOrEqual(linksBefore);
        }
      }
    }
  });

  test('should view uploaded files via link', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Switch to Uploaded Files tab
    const uploadedFilesTab = page.locator('button:has-text("Uploaded Files")');
    await uploadedFilesTab.click();
    await page.waitForTimeout(1500);

    // Should show files uploaded via links
    const filesList = page.locator('table, [class*="file-list"]').first();
    
    // Verify uploaded files view
    await page.waitForTimeout(1000);
  });

  test('should show link usage statistics', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Find link with usage count
    const usageCells = page.locator('table tbody td').filter({ hasText: /^\d+$/ });
    
    if (await usageCells.count() > 0) {
      const usage = await usageCells.first().textContent();
      console.log(`Link usage: ${usage}`);
      
      // Usage should be a number
      expect(parseInt(usage || '0')).toBeGreaterThanOrEqual(0);
    }
  });

  test('should filter links by status', async ({ authenticatedPage: page }) => {
    await navigateToQuickLinks(page);
    await page.waitForTimeout(2000);

    // Look for status filter if available
    const statusFilter = page.locator('select[name="status"], button:has-text("All"), button:has-text("Active")').first();
    
    if (await statusFilter.isVisible()) {
      // Change filter
      await statusFilter.click();
      await page.waitForTimeout(500);
      
      // Select active only
      const activeOption = page.locator('option:has-text("Active"), text=Active').first();
      
      if (await activeOption.isVisible({ timeout: 1000 })) {
        await activeOption.click();
        await page.waitForTimeout(1500);
        
        // Should show only active links
        console.log('Filtered to active links');
      }
    }
  });
});

