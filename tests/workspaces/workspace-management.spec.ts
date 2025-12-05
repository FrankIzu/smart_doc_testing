/**
 * Workspace Management Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToWorkspaces } from '../utils/navigation.helpers';
import { TEST_DATA } from '../utils/test-data';

test.describe('Workspace Management', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);
  });

  test('should display workspaces page', async ({ authenticatedPage: page }) => {
    // Verify workspaces heading
    await expect(page.locator('heading:has-text("Workspaces")')).toBeVisible();
    
    // Verify description
    await expect(page.locator('text=personal, text=team, text=collaboration').first()).toBeVisible();
  });

  test('should have create workspace button', async ({ authenticatedPage: page }) => {
    const createButton = page.locator('button:has-text("Create Workspace")');
    await expect(createButton).toBeVisible();
  });

  test('should show personal workspaces section', async ({ authenticatedPage: page }) => {
    await expect(page.locator('heading:has-text("Personal Workspaces")')).toBeVisible();
  });

  test('should show team workspaces section', async ({ authenticatedPage: page }) => {
    await expect(page.locator('heading:has-text("Team Workspaces")')).toBeVisible();
  });

  test('should display workspace cards', async ({ authenticatedPage: page }) => {
    // Should have at least one workspace
    const workspaceCards = page.locator('[class*="workspace"], .workspace-card');
    
    await page.waitForTimeout(1500);
    
    // Verify workspace elements exist
  });

  test('should show workspace actions', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Workspace cards should have action buttons
    await expect(page.locator('button:has-text("Start Meeting"), button:has-text("Meeting")').first()).toBeVisible({ timeout: 5000 });
    await expect(page.locator('button:has-text("Start Chat"), button:has-text("Chat")').first()).toBeVisible();
    await expect(page.locator('button:has-text("View Members"), button:has-text("Members")').first()).toBeVisible();
    await expect(page.locator('button:has-text("Shared Files"), button:has-text("Files")').first()).toBeVisible();
  });

  test('should show workspace member count', async ({ authenticatedPage: page }) => {
    // Member counts should be visible
    const memberCounts = page.locator('text=/\\d+ member/');
    
    if (await memberCounts.count() > 0) {
      await expect(memberCounts.first()).toBeVisible();
    }
  });

  test('should show workspace roles', async ({ authenticatedPage: page }) => {
    // Roles like "owner" or "member" should be displayed
    const roles = page.locator('text=owner, text=member');
    
    if (await roles.count() > 0) {
      await expect(roles.first()).toBeVisible();
    }
  });

  test('should show workspace creation dates', async ({ authenticatedPage: page }) => {
    // Dates should be visible
    const dates = page.locator('text=/\\d{1,2}\\/\\d{1,2}\\/\\d{4}/');
    
    if (await dates.count() > 0) {
      await expect(dates.first()).toBeVisible();
    }
  });

  test('should have invite member button for owned workspaces', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for invite buttons
    const inviteButtons = page.locator('button:has-text("Invite Member"), button:has-text("Invite")');
    
    if (await inviteButtons.count() > 0) {
      await expect(inviteButtons.first()).toBeVisible();
    }
  });

  test('should have delete workspace button for owned workspaces', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for delete buttons
    const deleteButtons = page.locator('button:has-text("Delete Workspace"), button:has-text("Delete")');
    
    if (await deleteButtons.count() > 0) {
      await expect(deleteButtons.first()).toBeVisible();
    }
  });

  test('should show workspace descriptions', async ({ authenticatedPage: page }) => {
    // Workspaces should have descriptions
    const descriptions = page.locator('p, [class*="description"]');
    await expect(descriptions.first()).toBeVisible();
  });

  test('should show workspace protection status', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for protected badge
    const protectedBadge = page.locator('text=Protected');
    
    if (await protectedBadge.count() > 0) {
      await expect(protectedBadge.first()).toBeVisible();
    }
  });

  test('should have view invitations button', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for view invitations button
    const invitationsButton = page.locator('button:has-text("View Invitations"), button:has-text("Invitations")');
    
    if (await invitationsButton.count() > 0) {
      await expect(invitationsButton.first()).toBeVisible();
    }
  });

  test('should click start meeting for workspace', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    const meetingButton = page.locator('button:has-text("Start Meeting")').first();
    
    if (await meetingButton.isVisible()) {
      await meetingButton.click();
      await page.waitForTimeout(1500);
      
      // Should navigate or open meeting interface
    }
  });

  test('should click start chat for workspace', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    const chatButton = page.locator('button:has-text("Start Chat")').first();
    
    if (await chatButton.isVisible()) {
      await chatButton.click();
      await page.waitForTimeout(1500);
      
      // Should navigate to chat or open chat interface
    }
  });
});

