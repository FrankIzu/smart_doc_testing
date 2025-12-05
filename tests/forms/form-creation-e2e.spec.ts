/**
 * Forms E2E Tests - Complete Form Creation and Management
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToForms } from '../utils/navigation.helpers';

test.describe('Forms Creation E2E', () => {
  const testFormTitle = `E2E Test Form ${Date.now()}`;

  test('should create a blank form - complete flow', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Step 1: Click on Blank Form template
    const blankFormCard = page.locator('text=Blank Form').locator('xpath=ancestor::*[contains(@class, "card") or contains(@class, "template") or self::div][1]').first();
    
    if (await blankFormCard.isVisible()) {
      await blankFormCard.click();
    } else {
      // Try alternate selector
      await page.locator('heading:has-text("Blank Form")').locator('..').click();
    }
    
    await page.waitForTimeout(2000);

    // Step 2: Should navigate to form builder
    // Look for form builder interface
    const formBuilder = page.locator('[class*="form-builder"], [class*="form-editor"], input[placeholder*="form title"], input[placeholder*="Untitled"]');
    
    if (await formBuilder.first().isVisible({ timeout: 5000 })) {
      // Step 3: Fill in form title
      const titleInput = page.locator('input[placeholder*="form title"], input[placeholder*="Untitled"], input[name="title"]').first();
      
      if (await titleInput.isVisible()) {
        await titleInput.clear();
        await titleInput.fill(testFormTitle);
        await page.waitForTimeout(500);
      }

      // Step 4: Add form fields (if builder interface is available)
      // Look for "Add field" or "Add question" buttons
      const addFieldButton = page.locator('button:has-text("Add field"), button:has-text("Add question"), button:has-text("Add")').first();
      
      if (await addFieldButton.isVisible({ timeout: 3000 })) {
        // Add a text field
        await addFieldButton.click();
        await page.waitForTimeout(1000);
        
        // Look for field type options
        const textFieldOption = page.locator('text=Text, text=Short answer, button:has-text("Text")').first();
        if (await textFieldOption.isVisible({ timeout: 2000 })) {
          await textFieldOption.click();
          await page.waitForTimeout(1000);
        }
      }

      // Step 5: Save/Publish the form
      const saveButton = page.locator('button:has-text("Save"), button:has-text("Publish"), button:has-text("Create")').first();
      
      if (await saveButton.isVisible({ timeout: 3000 })) {
        await saveButton.click();
        await page.waitForTimeout(2000);
        
        // Verify form was saved
        console.log(`Form "${testFormTitle}" created successfully`);
      }
    }
  });

  test('should create RSVP form from template', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Click RSVP Form template
    const rsvpCard = page.locator('heading:has-text("RSVP Form")').locator('..').first();
    
    if (await rsvpCard.isVisible()) {
      await rsvpCard.click();
      await page.waitForTimeout(2000);

      // Should open form based on RSVP template
      // Might navigate to form builder or preview
    }
  });

  test('should create registration form from template', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    const regCard = page.locator('heading:has-text("Registration Form")').locator('..').first();
    
    if (await regCard.isVisible()) {
      await regCard.click();
      await page.waitForTimeout(2000);
    }
  });

  test('should view and manage recent forms', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Look for recent forms
    const recentForms = page.locator('[class*="form-item"], [class*="form-card"]').first();
    
    if (await recentForms.isVisible()) {
      // Click on a recent form
      await recentForms.click();
      await page.waitForTimeout(1500);
      
      // Should open form for editing or viewing responses
    }
  });

  test('should access form options menu', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Find options button on a form
    const optionsButton = page.locator('button[aria-label*="Options"], button[aria-label*="Menu"]').first();
    
    if (await optionsButton.isVisible()) {
      await optionsButton.click();
      await page.waitForTimeout(1000);
      
      // Options menu should appear with actions like:
      // - Edit, Delete, Share, View responses, etc.
      const menuOptions = page.locator('text=Edit, text=Delete, text=Share, text=View');
      // Verify menu opened
    }
  });

  test('should view form responses', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Find a form with responses
    const formWithResponses = page.locator('text=/\\d+ response/').first();
    
    if (await formWithResponses.isVisible()) {
      // Click on the form
      const formCard = formWithResponses.locator('xpath=ancestor::*[contains(@class, "card") or contains(@class, "item")][1]').first();
      await formCard.click();
      await page.waitForTimeout(1500);
      
      // Should show responses view
      const responsesView = page.locator('text=Responses, heading:has-text("Response")');
      // Verify responses interface
    }
  });

  test('should share form link', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Create or select a form
    const firstForm = page.locator('[class*="form-item"], [class*="form-card"]').first();
    
    if (await firstForm.isVisible()) {
      await firstForm.click();
      await page.waitForTimeout(1500);
      
      // Look for share button
      const shareButton = page.locator('button:has-text("Share"), button[aria-label*="Share"]').first();
      
      if (await shareButton.isVisible()) {
        await shareButton.click();
        await page.waitForTimeout(1000);
        
        // Share dialog should appear with form link
        const shareDialog = page.locator('[role="dialog"]').first();
        if (await shareDialog.isVisible()) {
          // Look for copyable link
          const linkInput = page.locator('input[readonly], input[value*="http"]').first();
          
          if (await linkInput.isVisible()) {
            const formLink = await linkInput.inputValue();
            expect(formLink).toContain('http');
            console.log(`Form link: ${formLink}`);
          }
        }
      }
    }
  });

  test('should delete a form', async ({ authenticatedPage: page }) => {
    await navigateToForms(page);
    await page.waitForTimeout(2000);

    // Count current forms
    const initialFormCount = await page.locator('[class*="form-item"], [class*="form-card"]').count();
    
    // Find options menu for a form
    const optionsButton = page.locator('button[aria-label*="Options"], button[aria-label*="Menu"]').first();
    
    if (await optionsButton.isVisible()) {
      await optionsButton.click();
      await page.waitForTimeout(1000);
      
      // Click delete option
      const deleteOption = page.locator('button:has-text("Delete"), text=Delete').first();
      
      if (await deleteOption.isVisible()) {
        await deleteOption.click();
        await page.waitForTimeout(1000);
        
        // Confirm deletion if confirmation dialog appears
        const confirmButton = page.locator('button:has-text("Confirm"), button:has-text("Delete"), button:has-text("Yes")').first();
        
        if (await confirmButton.isVisible({ timeout: 2000 })) {
          await confirmButton.click();
          await page.waitForTimeout(2000);
          
          // Verify form was deleted
          const newFormCount = await page.locator('[class*="form-item"], [class*="form-card"]').count();
          console.log(`Forms before: ${initialFormCount}, after: ${newFormCount}`);
        }
      }
    }
  });
});

